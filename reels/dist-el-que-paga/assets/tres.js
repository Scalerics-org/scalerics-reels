// Capa 3D de dist-el-que-paga (Three.js r170 local). Base: reels/dist-los-cajones; camión y cajas de dist-una-caja.
// Se edita en partes/src/0*.js y se arma con ./mk.sh (nunca tocar assets/tres.js). renderAt(t) es una función pura del tiempo.
// 01 utilidades y luces · 02 lugares: el depósito (x = 0), la vereda del súper (x = 100), el camión (x = 200), EL CARTEL DEL DUEÑO · 03 tarjetas ·
// 04 objetos (la pila de cajas, el bolsillo, celulares, manos) · 05 pantallas · 06 personajes y poses · 07 burbujas, cámaras y PLANOS · 08 render
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearMate } from "./personajes.js";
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
scene.background = new THREE.Color(0xe9ece6);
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

// ---------- luces: un juego por lugar (se prende solo el del lugar que se dibuja) ----------
const LUCES = { dep: [], cal: [], cam: [] };
function juego(k, x0, sol, cielo, relleno, rim) {
  const d = new THREE.DirectionalLight(sol[0], sol[1]); d.position.set(x0 + sol[2], sol[3], sol[4]); d.target.position.set(x0, 0.8, -0.6);
  d.castShadow = true; d.shadow.mapSize.set(2048, 2048); d.shadow.bias = -0.0006; d.shadow.radius = 4; Object.assign(d.shadow.camera, { left: -3.6, right: 3.6, top: 3.6, bottom: -3.6, near: 0.5, far: 20 });
  const h = new THREE.HemisphereLight(cielo[0], cielo[1], cielo[2]);
  const r = new THREE.DirectionalLight(relleno[0], relleno[1]); r.position.set(x0 + relleno[2], relleno[3], relleno[4]); r.target.position.set(x0, 1.1, -0.6);
  const b = new THREE.DirectionalLight(rim[0], rim[1]); b.position.set(x0 + rim[2], rim[3], rim[4]); b.target.position.set(x0, 1.2, -0.6);
  scene.add(d, d.target, h, r, r.target, b, b.target); LUCES[k].push(d, h, r, b);
}
juego("dep", 0, [0xfff3e2, 1.5, 2.6, 6.2, 5.0], [0xfdfbf4, 0xa39a88, 2.1], [0xf0f4ff, 0.6, -3, 2.6, 4], [0xe4ecff, 1.5, 1.5, 4.5, -2.6]);
juego("cal", 100, [0xfff3e0, 1.5, 2.6, 6.2, 5.4], [0xf6f8fb, 0x9a9484, 2.1], [0xf0f4ff, 0.55, -3, 2.6, 4], [0xffe2b0, 0.3, 1.5, 3.5, -2.6]);
juego("cam", 200, [0xfff3e0, 1.5, 2.6, 6.2, 5.4], [0xf6f8fb, 0x9a9484, 2.0], [0xf0f4ff, 0.5, -3, 2.6, 4], [0xffe2b0, 0.3, 1.5, 3.5, -4]);
for (const k in LUCES) Object.assign(LUCES[k][0].shadow.camera, { left: -5, right: 5, top: 5.5, bottom: -5, far: 26 });
const ponerLuces = (lugar) => { for (const k in LUCES) for (const l of LUCES[k]) l.visible = k === lugar; };
// =====================================================================================================
// EL CARTEL DEL DUEÑO: chapa crema con borde navy, "ATENDIDO POR / SU DUEÑO" y un retrato plano. h = Héctor (boina, lentes), r = Rubén (pelado,
// bigote). El mismo lienzo se ve de lejos en el encuadre madre y de cerca en el inserto de P2
// =====================================================================================================
const CD = { w: 0.7, h: 0.945 };
function retrato(x, cx, cy, k, quien) {   // k = radio de la cabeza
  const E = (a, b, rx, ry, c, r = 0) => { x.fillStyle = c; x.beginPath(); x.ellipse(cx + a * k, cy + b * k, rx * k, ry * k, r, 0, 7); x.fill(); };
  const L = (w, c) => { x.lineWidth = w * k; x.strokeStyle = c; x.lineCap = "round"; x.lineJoin = "round"; };
  const h = quien === "h", piel = h ? "#f2c9a8" : "#d9976c", pelo = h ? "#d3cfc6" : "#a9a6a0";
  x.save(); x.beginPath(); x.rect(cx - 2.2 * k, cy - 2 * k, 4.4 * k, 3.28 * k); x.clip();
  E(0, 1.98, 1.5, 0.98, h ? "#efeee5" : "#1f3254"); if (h) { L(0.07, "#16243d"); x.beginPath(); x.ellipse(cx, cy + 1.98 * k, 1.5 * k, 0.98 * k, 0, 0, 7); x.stroke(); }
  E(0, 1.02, 0.42, 0.34, piel); x.fillStyle = h ? "#16243d" : "#efeee5"; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(cx + s * 0.06 * k, cy + 1.34 * k); x.lineTo(cx + s * 0.62 * k, cy + 1.02 * k); x.lineTo(cx + s * 0.66 * k, cy + 1.5 * k); x.closePath(); x.fill(); } x.restore();
  for (const s of [-1, 1]) { E(s * 0.98, 0.02, 0.2, 0.25, piel); E(s * 0.93, h ? -0.16 : -0.05, 0.17, h ? 0.3 : 0.42, pelo, s * 0.1); } E(0, 0, 1, 1, piel);
  for (const s of [-1, 1]) E(s * 0.6, 0.3, 0.17, 0.12, h ? "#dc8a78" : "#c8705a");
  for (const s of [-1, 1]) E(s * 0.36, -0.08, 0.105, 0.125, "#0b1220");
  L(0.13, h ? "#f4f1e8" : "#3f3630"); for (const s of [-1, 1]) { x.beginPath(); x.moveTo(cx + s * 0.2 * k, cy - (h ? 0.44 : 0.4) * k); x.quadraticCurveTo(cx + s * 0.38 * k, cy - (h ? 0.54 : 0.52) * k, cx + s * 0.58 * k, cy - (h ? 0.42 : 0.38) * k); x.stroke(); }
  E(0, 0.2, 0.15, 0.13, h ? "#e3a888" : "#c9845a");
  if (h) {   // lentes redondos, boina navy inclinada, sonrisa
    L(0.075, "#16243d"); for (const s of [-1, 1]) { x.beginPath(); x.arc(cx + s * 0.37 * k, cy - 0.06 * k, 0.29 * k, 0, 7); x.stroke(); x.beginPath(); x.moveTo(cx + s * 0.66 * k, cy - 0.1 * k); x.lineTo(cx + s * 0.97 * k, cy - 0.16 * k); x.stroke(); } x.beginPath(); x.moveTo(cx - 0.09 * k, cy - 0.1 * k); x.quadraticCurveTo(cx, cy - 0.17 * k, cx + 0.09 * k, cy - 0.1 * k); x.stroke();
    L(0.085, "#7a3a34"); x.beginPath(); x.arc(cx, cy + 0.3 * k, 0.37 * k, 0.5, Math.PI - 0.5); x.stroke();
    x.save(); x.translate(cx - 0.05 * k, cy - 0.78 * k); x.rotate(-0.14); x.fillStyle = "#1f3254"; x.beginPath(); x.ellipse(-0.08 * k, -0.1 * k, 1.24 * k, 0.45 * k, 0, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.beginPath(); x.ellipse(0.02 * k, 0.18 * k, 0.98 * k, 0.17 * k, 0, 0, 7); x.fill(); L(0.1, "#0b1220"); x.beginPath(); x.moveTo(-0.06 * k, -0.52 * k); x.lineTo(-0.02 * k, -0.68 * k); x.stroke(); x.restore();
  } else {   // pelado con brillo y bigote ancho
    x.globalAlpha = 0.5; E(-0.36, -0.68, 0.26, 0.11, "#ffffff", -0.5); x.globalAlpha = 1;
    x.fillStyle = "#625e59"; x.beginPath(); x.moveTo(cx, cy + 0.3 * k); x.bezierCurveTo(cx + 0.3 * k, cy + 0.18 * k, cx + 0.62 * k, cy + 0.34 * k, cx + 0.68 * k, cy + 0.6 * k); x.bezierCurveTo(cx + 0.4 * k, cy + 0.66 * k, cx + 0.16 * k, cy + 0.6 * k, cx, cy + 0.5 * k); x.bezierCurveTo(cx - 0.16 * k, cy + 0.6 * k, cx - 0.4 * k, cy + 0.66 * k, cx - 0.68 * k, cy + 0.6 * k); x.bezierCurveTo(cx - 0.62 * k, cy + 0.34 * k, cx - 0.3 * k, cy + 0.18 * k, cx, cy + 0.3 * k); x.fill();
    L(0.07, "#7a3a34"); x.beginPath(); x.moveTo(cx - 0.17 * k, cy + 0.72 * k); x.quadraticCurveTo(cx, cy + 0.79 * k, cx + 0.17 * k, cy + 0.72 * k); x.stroke();
  }
}
const cartT = (q) => lienzo(1480, 2000, (x, w, h) => {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 56; x.strokeRect(28, 28, w - 56, h - 56);
  x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "ATENDIDO POR", 900, 220, w - 270); x.fillText("ATENDIDO POR", w / 2, 270); ajustar(x, "SU DUEÑO", 900, 330, w - 270); x.fillText("SU DUEÑO", w / 2, 540);
  x.fillStyle = q === "h" ? "#b9cde0" : "#cfe6bd"; x.fillRect(56, 740, w - 112, h - 796); x.fillStyle = "#16243d"; x.fillRect(56, 728, w - 112, 20);
  retrato(x, w / 2, 1330, 400, q);
});
function crearCartelD(q) {
  const g = new THREE.Group(), t = cartT(q); g.add(caja(CD.w, CD.h, 0.03, M.cr, 0, 0, 0, 0.008)); const p = plano(CD.w, CD.h, t, 0, 0, 0.0165); p.material.emissive = new THREE.Color(0xffffff); p.material.emissiveMap = t; p.material.emissiveIntensity = 0.16; g.add(p);
  for (const a of [-1, 1]) for (const b of [-1, 1]) { const c = mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.008, 12).rotateX(Math.PI / 2), M.gris, a * (CD.w / 2 - 0.016), b * (CD.h / 2 - 0.016), 0.02); g.add(c); }
  scene.add(g); return g;
}
const CART_H = crearCartelD("h"), CART_R = crearCartelD("r");
// =====================================================================================================
// EL DEPÓSITO (x = 0): la pared a la misma distancia que el frente del súper, para que el encuadre sea el mismo. Pared azul, piso crema
// =====================================================================================================
const DEP = new THREE.Group(); scene.add(DEP);
const PISO_M = mat(0xcbc5b0, 0.9), PARED_M = mat(0x5f7eab, 0.92);
{
  const piso = mesh(new THREE.PlaneGeometry(26, 22), PISO_M, 0, 0, 0); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; DEP.add(piso);
  DEP.add(cajaS(26, 10, 0.3, PARED_M, 0, 5, -3.15)); for (let x = -12; x <= 12; x += 0.8) DEP.add(cajaS(0.03, 10, 0.02, mat(0x54729c, 0.9), x, 5, -2.99));
  // la puerta corrediza de chapa clara, con su riel, donde cuelga el cartel
  DEP.add(cajaS(1.7, 2.5, 0.06, mat(0xcfd6de, 0.7), 0, 1.25, -2.95)); for (let i = 0; i < 6; i++) DEP.add(cajaS(1.7, 0.02, 0.02, mat(0xaab4c0, 0.7), 0, 0.3 + i * 0.42, -2.915)); DEP.add(cajaS(3.0, 0.1, 0.12, M.navy3, 0, 2.56, -2.92)); for (const s of [-1, 1]) DEP.add(cajaS(0.06, 2.5, 0.08, M.navy3, s * 0.85, 1.25, -2.94));
  // las estanterías a los costados, con cajas lisas
  for (const s of [-1, 1]) { const X = s * 1.95; for (const dx of [-0.85, 0.85]) DEP.add(cajaS(0.08, 4.6, 0.08, M.navy3, X + dx, 2.3, -2.45)); for (let k = 0; k < 4; k++) { DEP.add(cajaS(1.8, 0.08, 0.7, mat(C.gd, 0.6), X, 0.42 + k * 1.05, -2.65)); for (let i = 0; i < 3; i++) DEP.add(caja(0.5, 0.42 + 0.1 * ((i + k) % 2), 0.45, (i + k) % 3 ? M.kraft : M.cr2, X - 0.56 + i * 0.56, 0.46 + k * 1.05 + 0.21 + 0.05 * ((i + k) % 2), -2.6, 0.012)); } }
  for (let z = -2.6; z < 4; z += 1.3) DEP.add(cajaS(12, 0.004, 0.012, mat(0xb5af9a, 0.9), 0, 0.002, z)); for (let x = -3.9; x < 4; x += 1.3) DEP.add(cajaS(0.012, 0.004, 9, mat(0xb5af9a, 0.9), x, 0.002, 1)); { const l = mesh(new THREE.PlaneGeometry(12, 0.12), M.g, 0, 0.005, 0.35); l.rotation.x = -Math.PI / 2; l.castShadow = false; DEP.add(l); }
  fusionar(DEP);
}
// =====================================================================================================
// LA CALLE (x = 100): vereda de baldosas de 9 panes, el SÚPER HÉCTOR (de dist-cliente-grande, en x local 0) y CAFETERÍA
// MARTA (x local -9, con la persiana que baja); los vecinos; la calle hacia +z. El camión se estaciona en el cordón.
// =====================================================================================================
const CX = 100;
const CAL = new THREE.Group(); CAL.position.x = CX; scene.add(CAL);
const VER = 0.14;                                  // el alto de la vereda
const FZ = -3.0;                                   // el frente de las casas
const CAFX = -90;                                   // la cafetería (x local)
let persiana, cartelBanco, cartelBancoT;
{
  const calle = mesh(new THREE.PlaneGeometry(80, 14), M.asfalto, 0, 0, 6.5); calle.rotation.x = -Math.PI / 2; calle.castShadow = false; CAL.add(calle);
  for (let x = -38; x < 38; x += 3) { const r = mesh(new THREE.PlaneGeometry(1.4, 0.12), mat(0xe6e2cf, 0.8), x, 0.005, 6.4); r.rotation.x = -Math.PI / 2; r.castShadow = false; CAL.add(r); }
  const bal = lienzo(512, 512, (x, w, h) => {
    x.fillStyle = "#cfccc0"; x.fillRect(0, 0, w, h);
    x.strokeStyle = "#b3b0a4"; x.lineWidth = 14; x.strokeRect(0, 0, w, h);
    x.lineWidth = 8; x.strokeStyle = "#bdbaae";
    for (let i = 1; i < 3; i++) { x.beginPath(); x.moveTo((i * w) / 3, 10); x.lineTo((i * w) / 3, h - 10); x.stroke(); x.beginPath(); x.moveTo(10, (i * h) / 3); x.lineTo(w - 10, (i * h) / 3); x.stroke(); }
  });
  bal.wrapS = bal.wrapT = THREE.RepeatWrapping; bal.repeat.set(80 / 0.6, 3 / 0.6);
  CAL.add(mesh(new THREE.BoxGeometry(80, VER, 3.0), [M.cr3, M.cr3, new THREE.MeshStandardMaterial({ map: bal, roughness: 0.85 }), M.cr3, M.cr3, M.cr3], 0, VER / 2, FZ / 2));
  CAL.add(caja(80, VER + 0.02, 0.2, mat(0xa9a69a, 0.8), 0, VER / 2, 0.05, 0.03));   // el cordón
  CAL.add(mesh(new THREE.BoxGeometry(80, VER, 3.0), mat(0xc4c1b5, 0.9), 0, VER / 2, 14.5));
  // los vecinos (casas bajas de colores de la paleta): menos en el lugar del súper y de la cafetería
  const colores = [0xd9d7c9, 0xb9cde0, 0xd8c9a8, 0xe6e3d4, 0x9fb3c9, 0xd9d7c9, 0xc9b99a];
  const vecinos = (z0, cara, libres) => {
    let i = 0;
    for (let x = -38; x < 38; i++) {
      const w = 5 + (i % 3) * 1.5, h = 3.6 + ((i * 7) % 4) * 0.7;
      const choca = libres.find(([a, b]) => x + w > a && x < b);
      if (choca) { x = choca[1]; continue; }
      const cx = x + w / 2, m = mat(colores[i % colores.length], 0.9);
      CAL.add(caja(w - 0.1, h, 3, m, cx, h / 2, z0 + cara * -1.5, 0.02));
      CAL.add(caja(w - 0.05, 0.25, 3.1, M.navy3, cx, h + 0.1, z0 + cara * -1.5, 0.02));
      const vm = mat(0x2c4268, 0.3);
      for (const dx of [-w / 4, w / 4]) CAL.add(caja(1.0, 1.2, 0.05, vm, cx + dx, 1.7, z0 + cara * 0.03, 0.01));
      CAL.add(caja(0.9, 2.1, 0.05, M.navy3, cx, 1.05, z0 + cara * 0.035, 0.01));
      x += w;
    }
  };
  vecinos(FZ, 1, [[-4.2, 4.2], [CAFX - 3.2, CAFX + 3.2]]); vecinos(16.0, -1, []);
  const copaG = new THREE.IcosahedronGeometry(1, 0);
  for (const [x, z] of [[5.2, -0.55], [-13.8, -0.55], [14, -0.55], [-10, 14.0], [6, 14.0]]) {
    CAL.add(mesh(new THREE.CylinderGeometry(0.09, 0.12, 2.6, 8), mat(0x6b4f3a, 0.9), x, 1.3, z));
    const c = mesh(copaG, M.hoja, x, 3.1, z); c.scale.set(1.15, 1.0, 1.15); CAL.add(c);
    const c2 = mesh(copaG, mat(0x5d8846, 0.85), x + 0.4, 3.6, z - 0.2); c2.scale.setScalar(0.75); CAL.add(c2);
  }
}
// ---- EL SÚPER HÉCTOR: frente celeste, dos vidrieras con góndolas, doble puerta de vidrio, persiana, toldo a rayas,
// cartel crema "SÚPER HÉCTOR · AUTOSERVICIO" ----
const SUPER = new THREE.Group(); CAL.add(SUPER);
const PUERTA_S = { x0: -0.8, x1: 0.8, alto: 2.3 };
let hojasSuper = [], cartelSuper;
{
  const fm = mat(0xb9cde0, 0.9), zo = mat(C.navy3, 0.85);   // frente celeste pálido, zócalo navy
  const SW = 8, SH = 4.6;
  const tr = (x0, x1, y0, y1) => SUPER.add(caja(x1 - x0, y1 - y0, 0.3, fm, (x0 + x1) / 2, VER + (y0 + y1) / 2, FZ - 0.15, 0.01));
  tr(-SW / 2, -3.65, 0, SH); tr(3.65, SW / 2, 0, SH); tr(-1.05, -0.8, 0, SH); tr(0.8, 1.05, 0, SH);
  tr(-3.65, -1.05, 0, 0.55); tr(1.05, 3.65, 0, 0.55); for (const s of [-1, 1]) SUPER.add(cajaS(3.2, 0.5, 0.05, zo, s * 2.42, VER + 0.25, FZ + 0.02)); tr(-3.65, 3.65, 2.35, SH);
  SUPER.add(caja(SW + 0.2, 0.3, 3.4, M.navy3, 0, VER + SH + 0.15, FZ - 1.6, 0.02));
  // adentro: las góndolas (lienzo plano detrás del vidrio, con productos de colores planos)
  const gond = lienzo(1024, 512, (x, w, h) => {
    x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
    const cols = ["#5ce611", "#c9a46b", "#efeee5", "#b9cde0", "#1f3254", "#d8c9a8", "#c7655b"];
    for (let k = 0; k < 4; k++) { const y = 70 + k * 110; x.fillStyle = "#1f3254"; x.fillRect(0, y + 70, w, 16);
      for (let i = 0; i < 26; i++) { x.fillStyle = cols[(i * 3 + k * 5) % cols.length]; const hh = 40 + ((i * 7 + k) % 3) * 14; x.fillRect(10 + i * 39, y + 70 - hh, 30, hh); } }
    x.fillStyle = "rgba(31,50,84,0.18)"; x.fillRect(0, 0, w, h);
  });
  for (const [x0, x1] of [[-3.65, -1.05], [1.05, 3.65], [-0.8, 0.8]]) {
    const p = plano(x1 - x0, x0 === -0.8 ? 2.3 : 1.8, gond, (x0 + x1) / 2, VER + (x0 === -0.8 ? 1.15 : 1.45), FZ - 0.7); p.material.emissive = new THREE.Color(0xffffff); p.material.emissiveMap = gond; p.material.emissiveIntensity = 0.5; SUPER.add(p);
    if (x0 !== -0.8) { const v = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, 1.8), M.vidrio); v.position.set((x0 + x1) / 2, VER + 1.45, FZ - 0.02); v.renderOrder = 3; SUPER.add(v); SUPER.add(caja(x1 - x0, 0.06, 0.08, M.navy, (x0 + x1) / 2, VER + 0.57, FZ, 0.01)); }
  }
  // el piso de adentro y las paredes del hueco de la puerta (que no se vea el vacío)
  const pa = mesh(new THREE.PlaneGeometry(8, 1.0), mat(0xd9d7c9, 0.8), 0, VER + 0.005, FZ - 0.5); pa.rotation.x = -Math.PI / 2; SUPER.add(pa);
  // la doble puerta de vidrio (dos hojas que se abren hacia adentro)
  for (const s of [-1, 1]) {
    const h = new THREE.Group(); h.position.set(s * 0.8, VER, FZ - 0.05); SUPER.add(h);
    h.add(caja(0.8, 2.28, 0.05, M.edge, -s * 0.4, 1.14, 0, 0.01));
    const vh = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 2.0), mat(0xb9cde0, 0.15, { transparent: true, opacity: 0.35 })); vh.position.set(-s * 0.4, 1.16, 0.03); vh.renderOrder = 4; h.add(vh);
    h.add(caja(0.04, 0.45, 0.06, M.gris, -s * 0.72, 1.05, 0.05, 0.01));
    h.userData.s = s; hojasSuper.push(h);
  }
  // la persiana enrollada arriba
  SUPER.add(caja(7.4, 0.24, 0.32, mat(0x8d97a8, 0.5, { metalness: 0.2 }), 0, VER + 2.48, FZ + 0.05, 0.08));
  // el toldo a rayas navy y crema (inclinado), con el faldón
  for (let i = 0; i < 20; i++) { const w = 7.6 / 20, x = -3.8 + w * (i + 0.5), m = i % 2 ? M.cr : M.navy3; const q = cajaS(w, 0.04, 1.35, m, x, VER + 2.72, FZ + 0.62); q.rotation.x = 0.32; SUPER.add(q); SUPER.add(cajaS(w, 0.24, 0.03, m, x, VER + 2.4, FZ + 1.27)); }
  for (const s of [-1, 1]) { const b = mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.4, 6), M.navy, s * 3.7, VER + 2.68, FZ + 0.62); b.rotation.x = Math.PI / 2 - 0.32; SUPER.add(b); }
  // el cartel crema
  const cart = lienzo(1400, 260, (x, w, h) => {
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 16; x.strokeRect(8, 8, w - 16, h - 16);
    x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "SÚPER HÉCTOR", 900, 138, w - 140); x.fillText("SÚPER HÉCTOR", w / 2, h * 0.4); x.font = F(800, 66); x.fillStyle = "#3a5a2c"; x.fillText("AUTOSERVICIO", w / 2, h * 0.83);
  });
  const cp = plano(3.9, 0.72, cart, 0, VER + 3.85, FZ + 0.02); /* (r1) más angosto: entra entero en el plano general */ cp.material.emissive = new THREE.Color(0xffffff); cp.material.emissiveMap = cart; cp.material.emissiveIntensity = 0.2; cp.renderOrder = 2; SUPER.add(cp); cartelSuper = cp;
  sombras(SUPER);
  SUPER.traverse((o) => { if (o.isMesh && o.material.transparent) { o.castShadow = false; o.receiveShadow = false; } });
}

// =====================================================================================================
// EL CAMIÓN (x = 200): solo el costado crema, quieto, atrás de Rubén y el Ruso. Letras navy
// =====================================================================================================
const KX = 200, CAMG = new THREE.Group(); CAMG.position.x = KX; scene.add(CAMG);
{
  const pi = mesh(new THREE.PlaneGeometry(40, 30), mat(0xc4c1b5, 0.92), 0, 0, 0); pi.rotation.x = -Math.PI / 2; pi.castShadow = false; CAMG.add(pi);
  const Z = -1.7, L = 7.0, P = 0.86, H = 3.6; CAMG.add(caja(L, H, 0.3, mat(0xefeee5, 0.7), 0, P + H / 2, Z - 0.15, 0.03)); CAMG.add(cajaS(L, 0.14, 0.34, M.navy3, 0, P - 0.05, Z - 0.15)); CAMG.add(cajaS(L - 0.1, 0.13, 0.02, M.g, 0, P + 0.24, Z + 0.01));
  for (const x of [-1.9, 1.9]) { CAMG.add(mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.3, 28).rotateX(Math.PI / 2), M.goma, x, 0.48, Z - 0.1)); CAMG.add(mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.32, 20).rotateX(Math.PI / 2), M.cr3, x, 0.48, Z - 0.1)); }
  CAMG.add(cajaS(L, 0.5, 0.1, M.navy2, 0, 0.55, Z - 0.6));
  const t = lienzo(1400, 620, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "DISTRIBUIDORA", 900, 260, w - 40); x.fillText("DISTRIBUIDORA", w / 2, 150); ajustar(x, "RUBÉN", 900, 400, w - 120); x.fillText("RUBÉN", w / 2, 430); });
  const p = plano(1.62, 0.717, t, 0, 2.33, Z + 0.012); CAMG.add(p); for (const x of [-2.4, -1.15, 1.15, 2.4]) CAMG.add(cajaS(0.02, H - 0.2, 0.012, M.cr2, x, P + H / 2, Z + 0.004)); sombras(CAMG);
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
  const cs = new THREE.Mesh(tri(76 / PXK, 78 / PXK), sombraM); cs.position.set(12 / PXK, -8 / PXK, -0.017); colaG.add(cs);
  const cb = new THREE.Mesh(tri(76 / PXK, 78 / PXK), bordeM); cb.position.z = -0.013; cb.position.y = 6 / PXK; colaG.add(cb);
  const cc = new THREE.Mesh(tri(48 / PXK, 52 / PXK), cuerpoM); cc.position.z = 0.016; cc.position.y = 4 / PXK; colaG.add(cc);
  sombra.userData.orden = 0; cs.userData.orden = 0; bord.userData.orden = 1; cb.userData.orden = 2; cc.userData.orden = 3; caja2.userData.orden = 4;
  g.userData = { cuerpoCola: cc, W: Wg, H, cola: colaG, tex, dibujo, fondo };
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
  return crearTarjeta(Wg, H, (x, w, h) => { lineas.forEach((l, i) => textoSel(x, l, w / 2, h / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px)); });
}
// "texto|resto": el resto, en rojo
const ROJO = "#f0a094", VERDE = "#5ce611";
function crearRotulo(lineas, px = 50) {
  const med = document.createElement("canvas").getContext("2d");
  const ancho = Math.max(...lineas.map(([l, , p]) => { med.font = F(800, p ?? px); return med.measureText(l.replace("|", "")).width; }));
  const H = Math.round(lineas.reduce((a, [, , p]) => a + (p ?? px) * 1.25, 0) + px * 0.6), Wg = Math.round(ancho + px * 1.0);
  return crearTarjeta(Wg, H, (x, w, h) => {
    let y = px * 0.3; x.textAlign = "center"; x.textBaseline = "middle";
    for (const [l, color, p] of lineas) { const q = p ?? px; x.font = F(800, q); const [a, b] = l.split("|"), wa = x.measureText(a).width, wb = b ? x.measureText(b).width : 0; x.textAlign = "left"; x.fillStyle = color ?? "#efeee5"; x.fillText(a, w / 2 - (wa + wb) / 2, y + q * 0.62); if (b) { x.fillStyle = ROJO; x.fillText(b, w / 2 - (wa + wb) / 2 + wa, y + q * 0.62); } y += q * 1.25; }
  }, { fondo: "#16243d", borde: C.cr });
}
let PISO_G = 1690;                                     // hasta dónde puede bajar una tarjeta
const halfK = () => (2 * Math.tan((camera.fov * D2R) / 2)) / 1920;
function ponerGlobo(g, cx, cy, s, objetivo, orden = 0) {
  g.visible = s > 0.03;
  const op = cl(s / 0.85); s = Math.max(s, 0.85);
  g.traverse((o) => { if (o.isMesh) [].concat(o.material).forEach((m) => (m.opacity = op)); });
  if (!g.visible) return;
  const k = halfK();
  const { W: Wg, H, cola } = g.userData;
  cx = Wg + 120 > 1080 ? 540 : cl(cx, Wg / 2 + 50, 1030 - Wg / 2);
  cy = cl(cy, H / 2 + 200, PISO_G - H / 2);   // zona segura: toda tarjeta entre y 200 e y 1650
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
// en la pantalla partida se proyecta con la cámara de esa mitad: PROY = [cámara, 0 arriba | 1 abajo]
let PROY = null;
const aPx = (v) => { if (!PROY) return enPantalla(v); _v.copy(v).project(PROY[0]); return [(_v.x + 1) * 540, PROY[1] * 960 + (1 - _v.y) * 480]; };
const bocaW = (per) => { per.raiz.updateMatrixWorld(true); return per.cuerpo.localToWorld(V3(0, 0.69, 0.2)); };
const coronillaPx = (per) => { per.raiz.updateMatrixWorld(true); return aPx(per.cuerpo.localToWorld(V3(0, 1.15, 0))); };
function hablar(g, per, s, orden = 1, dx = 0, minY = 250, maxY = 1860, sobre = 110) {
  const [hx, hy] = coronillaPx(per), [mx, my] = aPx(bocaW(per));   // (r1) los dos puntos salen del cuerpo: la punta no barre cuando gira la cabeza
  const { H } = g.userData;
  let cy = hy - sobre - H / 2;
  if (cy - H / 2 < minY - 10) AVISOS.push(`burbuja de ${per.cfg.nombre} no entra: arriba en ${Math.round(cy - H / 2)} px`);
  cy = cl(cy, H / 2 + minY, maxY - H / 2);
  if (mx < 70 || mx > 1010 || hy < 0 || my > 1850) AVISOS.push(`${per.cfg.nombre} cortado/afuera mientras habla: boca ${Math.round(mx)},${Math.round(my)}`);
  ponerGlobo(g, hx + dx, cy, s, mx < 10 || mx > 1070 ? null : [mx, my], orden);   // sin cola si el que habla ya salió de cuadro
}
function globo2(lineas, px, vacias) { const g = crearGlobo(lineas, px); const a = crearGlobo(lineas.filter((l, i) => !vacias.includes(i)), px); return [a, g]; }
const tick = (x, cx, cy, r) => { x.save(); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); tilde(x, cx + r * 0.04, cy + r * 0.06, r * 1.02, "#0b1220", r * 0.26); x.restore(); };   // (quien-autorizo) save/restore: el texto de después del tilde salía verde sobre verde
// =====================================================================================================
// LA PILA: cajas kraft, "FIDEOS" sin marca; la del depósito, otra (lisas)
// =====================================================================================================
const KB = { x: 0.19, y: 0.165, z: 0.24 };   // (r1) una sola fila de fondo: las cajas que se ven son las que dice la etiqueta
const fidT = lienzo(740, 570, (x, w, h) => { x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.fillStyle = "#b8935a"; x.fillRect(0, 0, w, 22); x.fillRect(0, h - 22, w, 22); x.fillRect(w / 2 - 44, 0, 88, 90); x.fillStyle = "#f7f4e6"; rr(x, 30, 120, w - 60, h - 180, 26); x.strokeStyle = "#16243d"; x.lineWidth = 14; x.beginPath(); x.roundRect(30, 120, w - 60, h - 180, 26); x.stroke(); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; const px = ajustar(x, "FIDEOS", 900, 240, w - 110); x.save(); x.translate(w / 2, 322); x.scale(1, 1.35); x.fillText("FIDEOS", 0, 0); x.restore(); });
const lisaT = lienzo(740, 570, (x, w, h) => { x.fillStyle = "#d6cfb8"; x.fillRect(0, 0, w, h); x.fillStyle = "#c3bb9f"; x.fillRect(0, 0, w, 22); x.fillRect(0, h - 22, w, 22); x.fillStyle = "#5ce611"; x.fillRect(w / 2 - 44, 0, 88, h); });
const arrT = (a, b) => lienzo(512, 400, (x, w, h) => { x.fillStyle = a; x.fillRect(0, 0, w, h); x.fillStyle = b; x.fillRect(w / 2 - 30, 0, 60, h); x.fillStyle = "rgba(90,60,25,0.35)"; x.fillRect(0, h / 2 - 2, w, 4); });
const kGeo = rbox(KB.x - 0.006, KB.y - 0.004, KB.z - 0.006, 0.012, 2), kMats = (t, top, lado) => { const m = (q) => new THREE.MeshStandardMaterial({ map: q, roughness: 0.85 }), l = mat(lado, 0.85), f = m(t); return [l, l, m(top), l, f, f]; };
const CAJ_F = kMats(fidT, arrT("#d1ad74", "#b8935a"), C.kraft), CAJ_L = kMats(lisaT, arrT("#ddd7c2", "#5ce611"), 0xcfc8b0);
const PILA = Array.from({ length: 12 }, () => { const c = new THREE.Mesh(kGeo, CAJ_F); c.castShadow = c.receiveShadow = true; scene.add(c); return c; });
// n cajas de frente, de a tres por fila (12 = 3 x 4, 6 = 3 x 2), en (x, y, z)
function ponerPila(n, x, y, z, liso = false) { PILA.forEach((c, i) => { c.visible = i < n; if (i >= n) return; const k = Math.floor(i / 3), a = i % 3 - 1; c.material = LIMPIO && k < 3 ? M.kraft : liso ? CAJ_L : CAJ_F; c.position.set(x + a * (KB.x + 0.003) + [0.004, -0.005, 0.003, -0.002][k], y + KB.y / 2 + k * KB.y, z); c.rotation.y = [0.02, -0.025, 0.015][(i + k) % 3]; }); }
// ---- el bolsillo de Héctor: el celular asoma 2 cm, verde, y vibra; el halo y las rayitas miran a la cámara ----
const BOLS = new THREE.Group(), BOL_L = new THREE.Mesh(rbox(0.074, 0.11, 0.012, 0.006, 2), new THREE.MeshBasicMaterial({ color: C.g, toneMapped: false }));
const haloT = lienzo(256, 256, (x) => { const d = x.createRadialGradient(128, 128, 10, 128, 128, 126); d.addColorStop(0, "rgba(92,230,17,0.95)"); d.addColorStop(0.45, "rgba(92,230,17,0.5)"); d.addColorStop(1, "rgba(92,230,17,0)"); x.fillStyle = d; x.fillRect(0, 0, 256, 256); });
const rayT = lienzo(512, 512, (x) => { x.lineCap = "round"; for (const s of [-1, 1]) for (const [r, w] of [[128, 30], [190, 30]]) for (const [c, lw] of [["#16243d", w + 16], ["#5ce611", w]]) { x.strokeStyle = c; x.lineWidth = lw; x.beginPath(); if (s > 0) x.arc(256, 256, r, -0.5, 0.5); else x.arc(256, 256, r, Math.PI - 0.5, Math.PI + 0.5); x.stroke(); } });
const mkSpr = (t, o) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, depthTest: false, toneMapped: false })); m.renderOrder = o; scene.add(m); return m; };
const HALO = mkSpr(haloT, 12), RAYAS = mkSpr(rayT, 13);
// ---- celulares ----
function crearCel(tex, funda = C.navy) { const g = new THREE.Group(); g.add(caja(0.098, 0.2, 0.014, mat(funda, 0.45), 0, 0, 0, 0.013)); if (tex) { const p = plano(0.088, 0.186, tex, 0, 0, 0.0078, true); p.receiveShadow = false; g.add(p); } g.add(caja(0.03, 0.045, 0.006, M.edge, -0.025, 0.065, -0.009, 0.006)); scene.add(g); return sombras(g); }
const miniT = (a, b, c, dx = 0) => lienzo(440, 930, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, w, 12); x.fillStyle = "#efeee5"; x.textBaseline = "middle"; x.textAlign = "center"; ajustar(x, a, 900, 62, w - 40); x.fillText(a, w / 2, 78); x.fillStyle = "#16243d"; x.font = F(800, 62); x.fillText(b, w / 2 + dx, 300); x.fillStyle = "#ffffff"; rr(x, 30, 370, w - 60, 130, 30); x.fillStyle = "#5ce611"; rr(x, 40, 730, w - 80, 120, 40); x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText(c, w / 2, 794); });
const CEL_U = crearCel(miniT("Súper Héctor", "El que paga", "Mandar"), C.cr), CEL_H = crearCel(null, C.navy);
// ---- mano que toca con el índice: +y = hacia donde apunta, +z = el dorso. Origen en la muñeca. El pulgar abierto, los otros tres doblados ----
function crearManoToque(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  g.add(mesh(rbox(0.12, 0.115, 0.055, 0.024, 4), m, 0, 0.055, 0));
  const ind = mesh(new THREE.CapsuleGeometry(0.0185, 0.1, 6, 14), m, -0.038, 0.16, 0.004); g.add(ind); g.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.012, 0.014, 0.005), un, -0.038, 0.207, 0.0205));
  for (let i = 0; i < 3; i++) { g.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.022, 5, 12).rotateX(0.9), m, 0.0 + i * 0.03, 0.118 - i * 0.005, -0.008)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0185, 0.055, 5, 12), m, -0.078, 0.07, -0.004); p.rotation.z = 0.8; g.add(p);
  if (izq) g.scale.x = -1;
  g.userData.punta = V3(-0.038, 0.228, 0); return sombras(g);
}

// la mano que sostiene un celular por atrás: la palma y los cuatro dedos detrás, el pulgar por delante del borde. Origen en el centro del teléfono
function crearSosten(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55);
  const tubo = (r, ...ps) => { const q = new THREE.CatmullRomCurve3(ps); g.add(mesh(new THREE.TubeGeometry(q, 18, r, 12), m)); for (const e of [ps[0], ps[ps.length - 1]]) g.add(mesh(new THREE.SphereGeometry(r, 14, 10), m, e.x, e.y, e.z)); };   // (r1) dedos curvos sobre el borde, sin segmentos quebrados
  g.add(mesh(rbox(0.1, 0.125, 0.042, 0.02, 4), m, 0.006, -0.058, -0.034)); for (let i = 0; i < 4; i++) { const y = 0.0 - i * 0.031; tubo(0.0158, V3(0.03, y - 0.008, -0.034), V3(-0.022, y, -0.03), V3(-0.056, y + 0.005, -0.014), V3(-0.056, y + 0.008, 0.012)); }
  tubo(0.0175, V3(0.045, -0.085, -0.026), V3(0.066, -0.05, -0.004), V3(0.06, -0.01, 0.014), V3(0.034, 0.018, 0.02));
  if (izq) g.scale.x = -1; scene.add(g); return sombras(g);
}
const SOS_U = crearSosten(ELENCO.ruso.piel, true), SOS_H = crearSosten(ELENCO.hector.piel);
// la muñeca: une el puño de la manga con la mano que sostiene
const TAPM = mesh(new THREE.SphereGeometry(0.062, 20, 14), mat(ELENCO.ruso.piel, 0.55)); scene.add(TAPM);   // tapa el hueco del puño
const MUN = mesh(new THREE.CylinderGeometry(0.046, 0.052, 1, 20), mat(ELENCO.ruso.piel, 0.55)); scene.add(MUN);

// =====================================================================================================
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir)
// =====================================================================================================
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
function pulsoV(x, cx, cy, u, k = 1) {   // el toque: un anillo verde que se abre y se va
  if (u < 0 || u >= 1) return;
  x.save(); x.globalAlpha = 0.55 * (1 - u); x.fillStyle = "#ffffff"; x.beginPath(); x.arc(cx, cy, k * (24 + 40 * u), 0, 7); x.fill();
  x.globalAlpha = 1 - u * u; x.strokeStyle = "#0b1220"; x.lineWidth = 15 * k; x.beginPath(); x.arc(cx, cy, k * (30 + 34 * u), 0, 7); x.stroke();
  x.strokeStyle = "#5ce611"; x.lineWidth = 8 * k; x.stroke(); x.restore();
}
const pu = (v) => (v <= 0 || v >= 1 ? -1 : Math.round(v * 14) / 14);
const txt = (x, s, X, Y, w, px, color = "#0b1220", al = "left") => { x.fillStyle = color; x.textAlign = al; x.textBaseline = "middle"; x.font = F(w, px); x.fillText(s, X, Y); x.textAlign = "left"; };
// ---- el celular a pantalla llena (1080 x 1920): dos planos opacos pegados a la cámara ; la mano va por delante ----
const mkPant = (tex) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); p.renderOrder = 30; p.layers.set(1); camera.add(p); return p; };
const celT = lienzo(1080, 1920, () => {}), celT2 = lienzo(1080, 1920, () => {}), CELU = mkPant(celT), CELU2 = mkPant(celT2);
const ponerPant = (p, on, dx = 0) => { p.visible = on; if (!on) return; const k = halfK(); p.position.set(dx * k, 0, -1); p.scale.set(1080 * k, 1920 * k, 1); };
// el marco: fondo navy claro, cuerpo negro, pantalla crema con cabecera navy. Zona útil: x 66..1014, y 176..1770
// el celular más chico y más abajo, para que entre el chip arriba (r1): escala CE, corrido OY; bg = el fondo
const CE = 0.9, OX = 54, OY = 228;
function chico(x, bg) { x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = bg; x.fillRect(0, 0, 1080, 1920); x.setTransform(CE, 0, 0, CE, OX, OY); }
function marco(x, hc, bg = "#2c4268") {
  if (bg) { x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = bg; x.fillRect(0, 0, 1080, 1920); } x.fillStyle = "#0b1220"; rr(x, 34, 144, 1012, 1660, 104); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(37, 147, 1006, 1654, 101); x.stroke();
  x.fillStyle = "#efeee5"; rr(x, 66, 176, 948, 1596, 76); x.save(); x.beginPath(); x.roundRect(66, 176, 948, 1596, 76); x.clip(); x.fillStyle = "#16243d"; x.fillRect(66, 176, 948, hc); x.fillStyle = "#5ce611"; x.fillRect(66, 176 + hc, 948, 12); x.restore(); x.fillStyle = "#0b1220"; rr(x, 430, 192, 220, 38, 19);
}
// el marco de la tablet del depósito: rectangular, bisel ancho, sin muesca, con la cámara chica arriba. Zona útil: x 96..984, y 230..1700
function marcoTab(x, hc) {
  x.fillStyle = "#0b1220"; rr(x, 22, 156, 1036, 1610, 56); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(25, 159, 1030, 1604, 53); x.stroke(); x.fillStyle = "#3a5688"; x.beginPath(); x.arc(540, 190, 10, 0, 7); x.fill();
  x.fillStyle = "#efeee5"; x.fillRect(76, 226, 928, 1470); x.fillStyle = "#16243d"; x.fillRect(76, 226, 928, hc); x.fillStyle = "#5ce611"; x.fillRect(76, 226 + hc, 928, 12);
}
const esp_ = (x, px, f) => { x.letterSpacing = px + "px"; f(); x.letterSpacing = "0px"; };
const txtA = (x, s, X, Y, w, px, ancho, color, al = "left") => { x.textBaseline = "middle"; x.textAlign = al; x.fillStyle = color; ajustar(x, s, w, px, ancho); x.fillText(s, X, Y); x.textAlign = "left"; };
const cabecera = (x, a) => txtA(x, a, 540, 318, 900, 92, 840, "#efeee5", "center");
const borde = (x, X, Y, W, H, R, c = "#0b1220", lw = 10) => { x.strokeStyle = c; x.lineWidth = lw; x.beginPath(); x.roundRect(X, Y, W, H, R); x.stroke(); };
const boton = (x, cy, h, s, px, { fondo = "#5ce611", tinta = "#0b1220", tic = false, e = 1 } = {}) => { x.save(); x.translate(540, cy); x.scale(e, e); x.fillStyle = fondo; rr(x, -410, -h / 2, 820, h, 54); borde(x, -410, -h / 2, 820, h, 54); x.font = F(900, px); const w = x.measureText(s).width, r = px * 0.44, t = tic ? r * 2 + 36 : 0; txt(x, s, -(w + t) / 2, 6, 900, px, tinta); if (tic) { x.fillStyle = "#5ce611"; x.beginPath(); x.arc((w + t) / 2 - r, 0, r, 0, 7); x.fill(); tilde(x, (w + t) / 2 - r + 2, 3, r, "#0b1220", r * 0.28); } x.restore(); };
// Q1 · el celular del Ruso: quién recibe, quién paga (el número se escribe solo) · [Mandar prueba] → "Enviada ✓"
const NUM = "09• ••• •14";
function dibujarQuien(n, c, p) {
  const k = `qui|${n}|${Math.round(c * 12)}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData; chico(x, "#2c4268"); marco(x, 236, null); cabecera(x, "Súper Héctor");
  x.fillStyle = "#ffffff"; rr(x, 106, 466, 868, 300, 48); txt(x, "El que recibe", 154, 542, 800, 74, "#3d5a8c"); txt(x, "Héctor", 154, 666, 900, 124, "#0b1220"); tick(x, 888, 660, 50);
  x.fillStyle = "#ffffff"; rr(x, 106, 812, 868, 400, 48); borde(x, 106, 812, 868, 400, 48, "#5ce611", 14); txt(x, "El que paga", 154, 910, 900, 104, "#16243d"); x.fillStyle = "#efeee5"; rr(x, 146, 1000, 788, 168, 34); const s = NUM.slice(0, n); txt(x, s, 186, 1088, 900, 118, "#0b1220"); x.font = F(900, 118); if (n < NUM.length || c <= 0) { x.fillStyle = "#3fa60a"; const X = 196 + x.measureText(s).width; if (X < 916) x.fillRect(X, 1026, 9, 116); }
  const on = c > 0, e = on ? 1 + 0.03 * Math.sin(Math.min(1, c) * Math.PI) : 1; if (on) boton(x, 1400, 216, "Enviada", 128, { fondo: "#16243d", tinta: "#5ce611", tic: true, e }); else boton(x, 1400, 216, "Mandar prueba", 88, { e });
  pulsoV(x, 540, 1400, p, 2); celT.needsUpdate = true;
}
// Q2 · el celular de Héctor: el total, el día antes · [Pagar ahora] [Ya transferí] → "Pagado ✓"
function dibujarTotal(a, p, ok) {
  const k = `tot|${Math.round(a * 12)}|${p}|${Math.round(ok * 14)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; chico(x, "#3fa60a"); marco(x, 236, null); cabecera(x, "Distribuidora Rubén");
  if (ok <= 0) {
    txtA(x, "Tu pedido sale mañana", 540, 522, 900, 78, 820, "#16243d", "center"); txt(x, "12 cajas de fideos", 540, 630, 800, 74, "#3d5a8c", "center");
    x.fillStyle = "#ffffff"; x.fillRect(66, 712, 948, 320); x.fillStyle = "#16243d"; x.fillRect(66, 704, 948, 10); x.fillRect(66, 1030, 948, 10); const e = 0.9 + 0.1 * bk(a); x.save(); x.translate(540, 872); x.scale(e, e); esp_(x, -9, () => txt(x, "$ 26.400", -4, 12, 900, 200, "#0b1220", "center")); x.restore();
    boton(x, 1208, 214, "Pagar ahora", 104); boton(x, 1448, 176, "Ya transferí", 82, { fondo: "#ffffff", tinta: "#16243d" }); pulsoV(x, 540, 1208, p, 2);
  } else {
    const v = bk(Math.min(1, ok * 1.3)), r = 196 * v; x.fillStyle = "#5ce611"; x.beginPath(); x.arc(540, 744, Math.max(1, r), 0, 7); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 14; x.stroke(); if (v > 0.3) tilde(x, 546, 756, 196 * v, "#0b1220", 54 * v);
    const e = 0.86 + 0.14 * v; x.save(); x.translate(540, 1124); x.scale(e, e); esp_(x, -6, () => txt(x, "Pagado", -3, 0, 900, 212, "#2f7d0a", "center")); x.restore(); txt(x, "$ 26.400", 540, 1320, 900, 116, "#0b1220", "center"); txt(x, "Lunes, 18:04", 540, 1452, 800, 72, "#3d5a8c", "center");
  }
  celT.needsUpdate = true;
}
// Q3 · la tablet del depósito: quién ya pagó, antes de cargar
function dibujarReparto(u, f) {
  const k = `rep|${Math.round(u * 20)}|${Math.round(f * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; chico(x, "#24375c"); marcoTab(x, 236); txtA(x, "Reparto del martes", 540, 306, 900, 76, 860, "#efeee5", "center"); txt(x, "16 pedidos", 540, 402, 800, 68, "#5ce611", "center");
  const v = bk(Math.min(1, u * 1.5)), e = 0.9 + 0.1 * v; x.save(); x.translate(540, 796); x.scale(e, e); x.fillStyle = "#5ce611"; rr(x, -434, -268, 868, 536, 60); borde(x, -434, -268, 868, 536, 60, "#0b1220", 12); txt(x, "14", 0, -112, 900, 268, "#0b1220", "center"); txt(x, "pagados", 0, 72, 900, 164, "#0b1220", "center"); txt(x, "antes de salir", 0, 206, 800, 74, "#0b1220", "center"); x.restore();
  x.fillStyle = "#ffffff"; rr(x, 106, 1112, 868, 186, 44); if (f > 0) { borde(x, 106, 1112, 868, 186, 44, "#5ce611", 12); } txt(x, "Súper Héctor", 146, 1208, 900, 58, "#0b1220"); const g = 0.9 + 0.1 * bk(f); x.save(); x.translate(926, 1206); x.scale(g, g); tick(x, -32, 0, 32); txt(x, "Pagado", -78, 3, 900, 58, "#2f7d0a", "right"); x.restore();
  x.fillStyle = "#16243d"; rr(x, 106, 1340, 868, 176, 44); txt(x, "Pagan al recibir:", 146, 1431, 800, 72, "#efeee5"); txt(x, "2", 924, 1431, 900, 120, "#efeee5", "right"); celT.needsUpdate = true;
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
function lineal(CAM, t) { let i = 0; while (i + 1 < CAM.length - 1 && CAM[i + 1][0] <= t) i++; const a = CAM[i], b = CAM[i + 1]; return lerpV(a.slice(1), b.slice(1), eio(sg(t, a[0], b[0]))); }
function ponerCam(v, t, quieta = false) {
  const mano = quieta ? 0 : Math.sin(t * 0.9) * 0.003;
  camera.up.set(0, 1, 0);
  camera.position.set(v[0] + mano, v[1] + (quieta ? 0 : Math.sin(t * 0.67) * 0.002), v[2]);
  camera.fov = v[6]; camera.updateProjectionMatrix();
  camera.lookAt(_m.set(v[3], v[4], v[5]));
}
const push = (c, k, dfov = 1) => [lerp(c[0], c[3], k), lerp(c[1], c[4], k), lerp(c[2], c[5], k), c[3], c[4], c[5], c[6] - dfov];   // acerca la cámara una fracción k hacia el punto que mira
// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const ruso = mkP({ ...ELENCO.ruso, barbaBigote: false, peloRapado: 0xd3ad66, bocaEl: -0.37, bocaK: 1.02, mejillasBajas: true, chaleco: null, camisa: 0x2b4775, cuello: 0x2b4775, pantalon: 0x7a7362 });
const ruben = mkP({ ...ELENCO.ruben, pantalon: 0x8b8678, bocaFina: 0.008, cejaK: 1.03 });
const HEC_CAMP = 0xefeee5, HEC_CUE = C.navy3;   // campera crema con cuello navy (celeste se perdía contra el frente)
const hector = mkP({ ...ELENCO.hector, cuello: null, chaleco: null, sinPatillas: true, lentesCerca: 1.13, lentesR: 0.082, pantalon: 0x6d7f9c, campera: { color: HEC_CAMP, cuello: HEC_CUE, cierre: HEC_CUE, abierta: true } });
// el proveedor de Rubén: canoso de costados, SIN bigote, chaleco verde apagado y camisa blanca
const prove = mkP({ ...ELENCO.hugo, nombre: "Proveedor", bigote: null, camisa: 0xf7f6ef, cuello: 0xf7f6ef, cuelloBotones: false, pantalon: 0x6d6a5c, panza: 0.96, chaleco: { color: 0x5f8a4c, botones: MARCA.cr }, chalecoHombro: true });
const TODOS = [ruben, ruso, hector, prove];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
{ // (r2) el chaleco del Ruso: UNA sola pieza a medida del torso, con sisa para los brazos y cerrada bajo el cuello; el borde, un ribete continuo
  const P = ELENCO.ruso.panza, pf = [[0.2 * P, 0], [0.235 * P, 0.1], [0.235 * P, 0.22], [0.215, 0.36], [0.19, 0.44], [0.12, 0.5]], rT = (y) => { if (y <= 0) return pf[0][0]; for (let i = 1; i < pf.length; i++) if (y <= pf[i][1]) return lerp(pf[i - 1][0], pf[i][0], (y - pf[i - 1][1]) / (pf[i][1] - pf[i - 1][1])); return 0.12; };
  const G0 = 0.34, N = 96, F = 20, rv = (y, ex = 0) => rT(y) * lerp(1.07, 1.02, sg(y, 0.36, 0.49)) + 0.008 + ex, pt = (a, y, ex = 0) => V3(Math.sin(a) * rv(y, ex), y, Math.cos(a) * rv(y, ex) * 0.86), ss = (u) => u * u * (3 - 2 * u);
  const top = (a) => { const f = a > Math.PI ? Math.PI * 2 - a : a; return f < 1.57 ? lerp(0.49, 0.29, ss(sg(f, 0.72, 1.5))) : lerp(0.29, 0.43, ss(sg(f, 1.64, 2.36))); }, pos = [], idx = [];
  for (let i = 0; i <= N; i++) { const a = lerp(G0, Math.PI * 2 - G0, i / N), yt = top(a); for (let j = 0; j <= F; j++) { const v = pt(a, lerp(-0.04, yt, j / F)); pos.push(v.x, v.y, v.z); if (i < N && j < F) { const e = i * (F + 1) + j, d = e + F + 1; idx.push(e, d, e + 1, d, d + 1, e + 1); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); const vm = new THREE.MeshLambertMaterial({ color: MARCA.g, side: THREE.DoubleSide, emissive: MARCA.g, emissiveIntensity: 0.17 }); ruso.cuerpo.add(mesh(g, vm));   // (r2) Lambert: sin el mapa de entorno, que dejaba una rayita negra vertical en la costura de sus caras
  const A1 = Math.PI * 2 - G0, B = []; for (let j = 0; j < 12; j++) B.push(pt(G0, lerp(-0.04, 0.485, j / 12), 0.003)); for (let i = 0; i <= N; i++) { const a = lerp(G0, A1, i / N); B.push(pt(a, top(a), 0.003)); } for (let j = 11; j >= 0; j--) B.push(pt(A1, lerp(-0.04, 0.485, j / 12), 0.003)); for (let i = N - 2; i > 1; i -= 2) B.push(pt(lerp(G0, A1, i / N), -0.04, 0.003));
  ruso.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(B, true, "centripetal"), 420, 0.0105, 8, true), mat(MARCA.gd, 0.8)));
  // las dos franjas crema, pegadas a la pieza
  { const fm = new THREE.MeshLambertMaterial({ color: C.cr, emissive: 0xefeee5, emissiveIntensity: 0.3, side: THREE.DoubleSide }); for (const y of [0.13, 0.25]) { const q = [], k2 = []; for (let i = 0; i <= 80; i++) { const a = lerp(G0 + 0.03, Math.PI * 2 - G0 - 0.03, i / 80); for (const dy of [-0.024, 0, 0.024]) { const v = pt(a, y + dy, 0.006); q.push(v.x, v.y, v.z); } if (i < 80) for (const c of [0, 1]) { const e = i * 3 + c; k2.push(e, e + 3, e + 1, e + 3, e + 4, e + 1); } } const fg = new THREE.BufferGeometry(); fg.setAttribute("position", new THREE.Float32BufferAttribute(q, 3)); fg.setIndex(k2); fg.computeVertexNormals(); ruso.cuerpo.add(mesh(fg, fm)); } }
  for (const y of [0.19, 0.07]) { const b = mesh(new THREE.SphereGeometry(1, 16, 12), mat(MARCA.cr, 0.45)); b.position.copy(pt(G0 + 0.09, y, 0.006)); b.scale.set(0.016, 0.016, 0.009); b.rotation.y = G0 + 0.09; ruso.cuerpo.add(b); }
}
// (r1) la campera de Héctor, rehecha: una sola pieza del ruedo al cuello, siempre por afuera de la camisa (la de personajes.js terminaba adentro del torso y la camisa la atravesaba)
{
  const g = hector.campera, P = ELENCO.hector.panza, cm = mat(HEC_CAMP, 0.75, { side: THREE.DoubleSide }), so = mat(HEC_CUE, 0.7, { side: THREE.DoubleSide }); for (const o of [...g.children]) g.remove(o);
  const base = [[0.2 * P, 0], [0.235 * P, 0.1], [0.235 * P, 0.22], [0.215, 0.36], [0.19, 0.44]].map(([r, y]) => [r * 1.1 + 0.008, y]), pf = new THREE.SplineCurve([[base[0][0] + 0.004, -0.05], ...base, [0.183, 0.478], [0.15, 0.505]].map(([r, y]) => new THREE.Vector2(r, y))).getPoints(48), GAP = 0.4;
  const sh = mesh(new THREE.LatheGeometry(pf, 48, GAP, Math.PI * 2 - 2 * GAP), cm); sh.scale.z = 0.88; g.add(sh);
  const cu = mesh(new THREE.LatheGeometry([[0.152, 0.492], [0.15, 0.51], [0.146, 0.535], [0.15, 0.56]].map(([r, y]) => new THREE.Vector2(r, y)), 40, GAP, Math.PI * 2 - 2 * GAP), so); cu.scale.z = 0.88; g.add(cu);
  const en3 = (r, y, s) => V3(s * Math.sin(GAP) * r, y, Math.cos(GAP) * r * 0.88), rad = (y) => { for (let i = 1; i < pf.length; i++) if (pf[i].y >= y) return lerp(pf[i - 1].x, pf[i].x, (y - pf[i - 1].y) / Math.max(1e-6, pf[i].y - pf[i - 1].y)); return 0.15; };
  for (const s of [-1, 1]) g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([-0.05, 0.06, 0.18, 0.3, 0.4, 0.46, 0.5].map((y) => en3(rad(y), y, s)).concat([en3(0.146, 0.535, s), en3(0.15, 0.558, s)])), 48, 0.013, 8), so));
  const ru = []; for (let i = 0; i <= 40; i++) { const a = lerp(GAP, Math.PI * 2 - GAP, i / 40), r = pf[0].x; ru.push(V3(Math.sin(a) * r, -0.05, Math.cos(a) * r * 0.88)); } g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ru), 80, 0.014, 8), so));
  for (const y of [0.34, 0.22, 0.1]) { const a = GAP + 0.13, r = rad(y) + 0.004, b = mesh(new THREE.SphereGeometry(1, 16, 12), mat(MARCA.navy3, 0.45)); b.position.set(Math.sin(a) * r, y, Math.cos(a) * r * 0.88); b.scale.set(0.015, 0.015, 0.008); b.rotation.y = a; g.add(b); }
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } });
}
// el bolsillo de la campera de Héctor (pecho, del lado de la cámara): BOLP es el punto donde asoma el celular
const BOLP = new THREE.Group();
{
  const a = -0.62, y = 0.285, r = 0.2625, g = new THREE.Group(); g.position.set(Math.sin(a) * r, y, Math.cos(a) * r * 0.88); g.rotation.y = Math.atan2(Math.sin(a) / 1, Math.cos(a) / 0.88); g.rotation.x = -0.02; hector.cuerpo.add(g);
  const k = mat(0xdcd9c8, 0.8), q = mesh(rbox(0.105, 0.115, 0.016, 0.01, 3), k); q.castShadow = false; g.add(q); const t = mesh(rbox(0.109, 0.02, 0.02, 0.006, 2), mat(HEC_CUE, 0.7), 0, 0.052, 0.001); t.castShadow = false; g.add(t); BOLP.position.set(0, 0.033, -0.001); g.add(BOLP);
}
// el pelo de Rubén: la herradura de bolitas canosas (de dist-comisiones, vía dist-descuento)
{
  const corona = ruben.cabeza.children.find((o) => o.isMesh && o.geometry.type === "SphereGeometry" && Math.abs((o.geometry.parameters.phiLength || 0) - Math.PI * 1.14) < 1e-3);
  if (corona) {
    corona.visible = false; const pm = mat(PELO.canoso, 0.85), pm2 = mat(0xa9a6a0, 0.85), R0 = 0.3, CC0 = R0 * 0.92, bola = new THREE.SphereGeometry(1, 16, 12); semilla = 21;
    const fila = (n, a0, a1, e0, eK, s0, sK, h) => { for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, w = Math.sin(Math.PI * u), a2 = lerp(a0, a1, u) + (az() - 0.5) * 0.07, e2 = e0 + eK * w + (az() - 0.5) * 0.09, sz = s0 + sK * w + 0.008 * az(), k = 0.975; const m = mesh(bola, (i + n) % 4 ? pm : pm2, R0 * k * Math.sin(a2) * Math.cos(e2), CC0 + R0 * 0.97 * k * Math.sin(e2), R0 * 0.95 * k * Math.cos(a2) * Math.cos(e2)); m.scale.set(sz, sz * h, sz); ruben.cabeza.add(m); } };
    fila(26, 1.5, Math.PI * 2 - 1.5, -0.1, 0.0, 0.02, 0.017, 1.3); fila(9, 2.4, Math.PI * 2 - 2.4, -0.25, -0.02, 0.019, 0.01, 1.15);
  }
}
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const SPKr = (pr, ...ks) => { for (const [t0, k, f = 0.75] of ks) if (t0 !== undefined) bocaVoz(pr, pr.t, t0, ENV[k], f); return pr; };
const AC = (c) => ({ x: c[0], z: c[2] }), VC = (c) => V3(c[0], c[1], c[2]);
const W2 = (p, y = 1.4) => V3(p.x, y, p.z);
const mirarA = (pr, m, lim = 0.4, alto = 1.4) => mirar(pr.x, pr.z, pr.giro, m, alto, lim);
const ponMira = (pr, m) => { pr.cabeza = { ...pr.cabeza, ...m.cabeza }; pr.ojos = { ...pr.ojos, ...m.ojos }; return pr; };
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
function parado(pos, t, cam, a, k, m, extra = {}, lim = 0.34) { const pr = BASE(pos.x, pos.z, 0, t); pr.y = pos.y ?? 0; pr.giro = cheat(pos.x, pos.z, a.x, a.z, cam, k); ponMira(pr, mirarA(pr, m, lim)); return cara(pr, extra); }
const E_NEUTRA = { cejas: { alto: 0.3, ang: 0.2 }, boca: { sonrisa: 0.05, ancho: 0.95 } };
const E_CONTENTO = { ojos: { abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.5, ang: 0.05 }, boca: { sonrisa: 0.75, ancho: 1.08 } };
const E_AMABLE = { ojos: { abiertos: 0.95, feliz: 0.25 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.5, ancho: 1 } };
const E_ALARMA = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.65, ang: 0.5 }, boca: { sonrisa: -0.25, ancho: 0.88 } };
const E_TRIUNFO = { ojos: { abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.85, ang: 0.0 }, boca: { sonrisa: 0.95, ancho: 1.15 } };
const E_PENA = { ojos: { abiertos: 0.82, feliz: 0 }, cejas: { alto: 0.4, ang: 0.8 }, boca: { sonrisa: -0.5, ancho: 0.85 } };
const E_SECO = { ojos: { abiertos: 0.7, feliz: 0 }, cejas: { alto: 0.0, ang: -0.05, asim: 0.35 }, boca: { sonrisa: -0.18, ancho: 0.88 } };
const mezE = (a, b, u) => ({ ojos: { abiertos: lerp(a.ojos.abiertos ?? 1, b.ojos.abiertos ?? 1, u), feliz: lerp(a.ojos.feliz ?? 0, b.ojos.feliz ?? 0, u) }, cejas: { alto: lerp(a.cejas.alto, b.cejas.alto, u), ang: lerp(a.cejas.ang, b.cejas.ang, u), asim: lerp(a.cejas.asim ?? 0, b.cejas.asim ?? 0, u) }, boca: { sonrisa: lerp(a.boca.sonrisa, b.boca.sonrisa, u), ancho: lerp(a.boca.ancho, b.boca.ancho, u) } });
const caraE = (pr, E) => cara(pr, { ojos: { ...pr.ojos, ...E.ojos }, cejas: E.cejas, boca: E.boca });
const E_HELADO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.75, ang: 0.3 }, boca: { sonrisa: -0.2, ancho: 0.8 } };
const parpado = (pr, t, ...ts) => { for (const q of ts) { const u = Math.abs(t - q); if (u < 0.09) pr.ojos.abiertos *= u / 0.09; } return pr; };
const LADO = (pr) => { pr.manoI = [0.29, -0.04, 0.07]; pr.manoD = [-0.29, -0.04, 0.07]; return pr; };
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
const suave = (x) => x * x * (3 - 2 * x);
// la mano de un personaje en un punto del mundo (la pose tiene que estar puesta)
const manoEn = (per, pr, cual, w) => { per.poner({ ...pr }); pr["mano" + cual] = aCuerpo(per, w); return pr; };
const E_FIRME = { ojos: { abiertos: 0.9, feliz: 0.1 }, cejas: { alto: 0.12, ang: -0.1 }, boca: { sonrisa: 0.2, ancho: 0.95 } };
const E_CURIOSO = { ojos: { abiertos: 1, feliz: 0.05 }, cejas: { alto: 0.6, ang: 0.15 }, boca: { sonrisa: 0.15, ancho: 0.92 } };
const E_CANSADO = { ojos: { abiertos: 0.84, feliz: 0 }, cejas: { alto: 0.1, ang: 0.15, asim: 0.3 }, boca: { sonrisa: -0.2, ancho: 0.9 } };
const E_HONESTO = { ojos: { abiertos: 1, feliz: 0.12 }, cejas: { alto: 0.32, ang: 0.12 }, boca: { sonrisa: 0.3, ancho: 0.96 } };   // Héctor en "No está.": cara abierta, cejas neutras, cero picardía
const E_ORGULLO = { ojos: { abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.55, ang: 0 }, boca: { sonrisa: 0.7, ancho: 1.06 } };
const E_OBVIO = { ojos: { abiertos: 0.92, feliz: 0 }, cejas: { alto: 0.35, ang: 0 }, boca: { sonrisa: 0, ancho: 0.9 } };
// ================= DÓNDE ESTÁ CADA UNO =================
// EL ENCUADRE: dos lugares (L = izquierda, el que atiende; R = derecha, el que llega), iguales en la vereda y en el depósito
const LX = 0.56, Z_S = -1.1, VX = CX, KXR = KX;
const LUG = { cal: [VX, VER], dep: [0, 0], cam: [KXR, 0] };
const vm = (g, a, ox = 0, oy = 0) => ({ cabeza: { giro: g, asiente: a, ladea: 0.02 }, ojos: { x: ox, y: oy } });
const esp = (m) => ({ cabeza: { ...m.cabeza, giro: -m.cabeza.giro }, ojos: { x: -m.ojos.x, y: m.ojos.y } });
const GIRO = 0.34;
function puesto(t, lug, l, E) { const [x0, y0] = LUG[lug], s = l === "L" ? -1 : 1, pr = BASE(x0 + s * LX, Z_S, -s * GIRO, t); pr.y = y0; LADO(pr); pr["mano" + (s < 0 ? "I" : "D")] = [-s * 0.25, -0.03, -0.04]; /* la mano de adentro, apenas atrás: no toca la pila */ return caraE(pr, E); }
// miradas de L (las de R, en espejo con esp)
const M_OTRO = vm(0.26, 0.03, 0.62, 0), M_ADENTRO = vm(-1.05, 0.0, -0.6, 0), M_CARTEL = vm(1.02, -0.02, 0.6, 0.05), M_FR = vm(0.0, 0.03, 0.1, 0);
const pulso = (t, a, b, c, d) => suave(sg(t, a, b)) * (1 - suave(sg(t, c, d)));
// "No está.": mira para adentro mientras le preguntan y vuelve justo para contestar
const adentro = (t, t0) => pulso(t, t0 - 0.5, t0 - 0.26, t0 - 0.06, t0 + 0.16);
// ================= EL QUE ATIENDE (Héctor; en el depósito, Rubén hace exactamente lo mismo) =================
function poseHector(t, pa) {
  const pr = puesto(t, "cal", "L", E_HONESTO);
  if (pa === "P1" || pa === "Q4") {
    const q = pa === "Q4", h = q ? T.h2d : T.h2, r = q ? T.h13 : T.h4, u = q ? T.u3d : T.u3, o = q ? suave(sg(t, r - 0.5, r - 0.12)) : 0; ponMira(pr, mirarMix(M_OTRO, M_ADENTRO, adentro(t, h)));
    caraE(pr, mezE(E_HONESTO, q ? E_ORGULLO : E_AMABLE, suave(sg(t, r - 0.35, r + 0.1)))); if (q) { pr.inclina = lerp(0.03, -0.09, o); pr.cabeza.asiente -= 0.09 * o; pr.manoI = lerpV(pr.manoI, [0.31, -0.02, -0.02], o); pr.manoD = lerpV(pr.manoD, [-0.31, -0.02, -0.02], o); }
    return SPKr(parpado(pr, t, u + 0.5), [h, "h2", 0.8], [r, q ? "h13" : "h4", 0.8]);
  }
  if (pa === "P2" || pa === "P2b") {
    const b = pa === "P2b"; if (!b) { ponMira(pr, mirarMix(M_OTRO, M_ADENTRO, adentro(t, T.h2b))); return SPKr(pr, [T.h2b, "h2", 0.8]); }
    const c = pulso(t, T.v2 + 0.2, T.v2 + 0.42, T.h5 - 0.2, T.h5 + 0.02); ponMira(pr, mirarMix(M_OTRO, M_CARTEL, c)); caraE(pr, mezE(E_HONESTO, { ojos: { abiertos: 0.95, feliz: 0.05 }, cejas: { alto: 0.5, ang: 0.35 }, boca: { sonrisa: 0.1, ancho: 0.92 } }, suave(sg(t, T.h5 - 0.2, T.h5)))); return SPKr(parpado(pr, t, T.h5 + LEN.h5 + 0.25), [T.h5, "h5", 0.8]);
  }
  if (pa === "P3") {   // no se mueve: solo los ojos, a un lado y al otro
    const f = T.r6 + LEN.r6, D = T.h2c - f, a = suave(sg(t, f + 0.1 * D, f + 0.24 * D)), b = suave(sg(t, f + 0.44 * D, f + 0.58 * D)), c = suave(sg(t, f + 0.8 * D, f + 0.95 * D)), m = vm(0.26, 0.03, 0.62, 0), ox = lerp(lerp(lerp(0.62, -1.45, a), 1.45, b), 0.62, c); m.ojos.x = ox; ponMira(pr, m); caraE(pr, mezE(mezE(E_HONESTO, { ...E_HONESTO, ojos: { abiertos: 1, feliz: 0 }, boca: { sonrisa: 0.12, ancho: 0.86 } }, a * (1 - c)), E_CONTENTO, 0.75 * suave(sg(t, T.h8 - 0.3, T.h8 + 0.1)))); pr.ojos.x = ox;
    return SPKr(parpado(pr, t, T.r7 + 0.5), [T.h2c, "h2", 0.8], [T.h8, "h8", 0.8]);
  }
  if (pa === "Q1" || pa === "Q1v") {
    if (pa === "Q1") { ponMira(pr, M_OTRO); return pr; } const b = pulso(t, T.baja, T.baja + 0.2, T.h11 - 0.34, T.h11 - 0.12); ponMira(pr, mirarMix(M_OTRO, vm(-0.2, 0.34, -0.35, -1), b)); caraE(pr, mezE(E_HONESTO, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.6, ang: 0.2 }, boca: { sonrisa: 0.05, ancho: 0.9 } }, b)); return SPKr(parpado(pr, t, T.h11 + LEN.h11 + 0.3), [T.h11, "h11", 0.8]);
  }
  if (pa === "Q2") {   // solo, con el celular: mira a un lado, al otro, nadie
    pr.x = VX + 0.0; pr.giro = 0.08; const L = T.q2c - T.q2, a = suave(sg(t, T.q2 + 0.08 * L, T.q2 + 0.24 * L)), b = suave(sg(t, T.q2 + 0.42 * L, T.q2 + 0.6 * L)), c = suave(sg(t, T.q2 + 0.8 * L, T.q2 + 0.95 * L)); ponMira(pr, mirarMix(mirarMix(mirarMix(vm(0, 0.16, 0, -0.6), vm(-0.5, 0.0, -0.8, 0), a), vm(0.5, 0.0, 0.8, 0), b), vm(0, 0.2, 0, -0.7), c)); caraE(pr, { ojos: { abiertos: 1, feliz: 0.05 }, cejas: { alto: 0.45, ang: 0.15 }, boca: { sonrisa: 0.18, ancho: 0.9 } }); pr.manoI = [0.17, 0.36, 0.25]; pr.codoI = [0.9, -0.9, 0.0]; return pr;
  }
  return pr;
}
// ================= EL RUSO =================
function poseRuso(t, pa) {
  const pr = puesto(t, "cal", "R", E_FIRME), OTRO = esp(M_OTRO);
  if (pa === "P1" || pa === "Q4") { const q = pa === "Q4", r = q ? T.h13 : T.h4; ponMira(pr, OTRO); caraE(pr, mezE(E_FIRME, E_CURIOSO, suave(sg(t, (q ? T.u3d : T.u3) - 0.2, (q ? T.u3d : T.u3) + 0.05)) * (q ? 1 : 0.8))); if (q) caraE(pr, mezE({ ojos: pr.ojos, cejas: pr.cejas, boca: pr.boca }, E_AMABLE, suave(sg(t, r + 0.4, r + 0.8)))); return SPKr(parpado(pr, t, r + LEN.h13 + 0.3), [q ? T.u12 : T.u1, q ? "u12" : "u1", 0.85], [q ? T.u3d : T.u3, "u3", 0.85]); }
  if (pa === "P2") { ponMira(pr, OTRO); return SPKr(pr, [T.u1b, "u1", 0.85]); }
  if (pa === "P2b") { const c = pulso(t, T.v2 - 1, T.v2 - 0.5, T.v2 + 0.14, T.v2 + 0.38); ponMira(pr, mirarMix(OTRO, esp(M_CARTEL), c)); caraE(pr, mezE(E_FIRME, E_CURIOSO, 0.9)); return parpado(pr, t, T.h5 + 0.5); }
  if (pa === "Q1" || pa === "Q1v") {
    pr.cel = 1; pr.manoD = [-0.1, 0.22, 0.4]; pr.codoD = [-1, -0.6, -0.1]; const LEE = vm(-0.1, 0.26, -0.15, -0.8); if (pa === "Q1") { ponMira(pr, mirarMix(OTRO, LEE, suave(sg(t, T.q1c - 0.36, T.q1c - 0.1)))); return SPKr(pr, [T.u10, "u10", 0.85]); }
    const b = pulso(t, T.baja + 0.06, T.baja + 0.28, T.h11 - 0.42, T.h11 - 0.2), c = suave(sg(t, T.h11 + LEN.h11 + 0.3, T.h11 + LEN.h11 + 0.5)); ponMira(pr, mirarMix(OTRO, vm(-0.34, 0.2, -0.85, -0.75), b)); caraE(pr, mezE(E_FIRME, E_CURIOSO, 0.9 * (1 - c))); pr.cabeza.asiente += 0.1 * Math.sin(Math.PI * c); return parpado(pr, t, T.h11 + 0.3);
  }
  if (pa === "P4") { const pr2 = puesto(t, "cam", "L", E_OBVIO); pr2.x = KXR - 0.37; pr2.giro = 0.05; const a = pulso(t, T.p4 + 0.75, T.p4 + 1.0, T.p4 + 1.75, T.p4 + 2.0); ponMira(pr2, mirarMix(vm(0, 0.02, 0, 0), vm(0.34, 0.03, 0.8, 0), a)); return parpado(pr2, t, T.p4 + 2.2); }
  return pr;
}
// ================= RUBÉN =================
function poseRuben(t, pa) {
  if (pa === "P3") {
    const pr = puesto(t, "cal", "R", E_CANSADO), OTRO = esp(M_OTRO), a = sg(t, T.asi, T.asi + 0.42); ponMira(pr, OTRO); caraE(pr, mezE(E_CANSADO, E_SECO, suave(sg(t, T.h2c + 0.3, T.h2c + 0.6)))); pr.ojos.abiertos = 0.86; pr.cabeza.asiente += 0.2 * Math.sin(Math.PI * a); return SPKr(parpado(pr, t, T.h2c - 0.12, T.h8 + 0.6), [T.r6, "r6", 0.8], [T.r7, "r7", 0.75]);
  }
  if (pa === "P4") { const pr = puesto(t, "cam", "R", E_SECO); pr.x = KXR + 0.37; pr.giro = -0.05; const b = suave(sg(t, T.sting - 0.06, T.sting + 0.2)); ponMira(pr, vm(0, 0.02 + 0.15 * b, 0, -0.3 * b)); caraE(pr, E_SECO); pr.ojos.abiertos = 0.8 * (1 - b); /* (r1) con el golpe baja la cabeza y cierra los ojos */ const r = Math.sin(Math.PI * sg(t, T.p4 + 1.15, T.p4 + 2.1)); pr.aplasta = -0.022 * r; return parpado(pr, t, T.p4 + 0.45); }
  if (pa === "Q5") {   // copia a Héctor; en la pausa, los ojos y la cabeza van al cartel y vuelven
    const pr = puesto(t, "dep", "L", E_OBVIO), c = pulso(t, T.r17 - 0.86, T.r17 - 0.6, T.r17 - 0.3, T.r17 - 0.06); ponMira(pr, mirarMix(mirarMix(M_OTRO, M_ADENTRO, adentro(t, T.r15)), M_CARTEL, c)); caraE(pr, mezE(E_OBVIO, E_SECO, suave(sg(t, T.r17 - 0.1, T.r17 + 0.1)))); pr.ojos.abiertos = Math.max(0.84, pr.ojos.abiertos); return SPKr(parpado(pr, t, T.p16 + 0.6, T.r17 + LEN.r17 + 0.3), [T.r15, "r15", 0.8], [T.r17, "r17", 0.8]);
  }
  if (pa === "C") { const pr = puesto(t, "dep", "L", E_AMABLE); pr.giro = 0.02; ponMira(pr, vm(0, 0.02, 0, 0)); caraE(pr, { ojos: { abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.65, ancho: 1.06 } }); return SPKr(parpado(pr, t, T.r18 + 1.7), [T.r18, "r18", 0.65]); }
  return null;
}
// ================= EL PROVEEDOR =================
function poseProve(t) { const pr = puesto(t, "dep", "R", E_FIRME); ponMira(pr, esp(M_OTRO)); caraE(pr, mezE(E_FIRME, E_CURIOSO, 0.8 * suave(sg(t, T.p16 - 0.2, T.p16 + 0.05)))); return SPKr(parpado(pr, t, T.r15 + 0.3, T.r17 + 0.4), [T.p14, "p14", 0.85], [T.p16, "p16", 0.85]); }
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
GL.u1 = crearGlobo(["¿Está [el que paga?]"], 74); GL.h2 = crearGlobo(["No está."], 96); GL.u3 = crearGlobo(["¿Y vos [quién sos?]"], 78); GL.h4 = crearGlobo(["[El que recibe.]"], 88);
GL.h5 = crearGlobo(["[Hoy no.]"], 104);
GL.r6 = crearGlobo(["Héctor."], 104); GL.r7 = crearGlobo(["Decile [que vine.]"], 82); GL.h8 = crearGlobo(["Se va a [alegrar.]"], 82);
GL.u10 = crearGlobo(["¿El celular", "[del que paga?]"], 68); GL.h11 = crearGlobo(["Me lo [dejó.]"], 94);
GL.u12 = crearGlobo(["¿Está [el que recibe?]"], 70); GL.h13 = crearGlobo(["[El que paga.]"], 88);
GL.r17 = crearGlobo(["[El que cobra.]"], 92);
const ROT_ = {
  c12: crearRotulo([["12 cajas", null, 60]], 64), c6: crearRotulo([["Quedan 6", null, 60]], 64), c0: crearRotulo([["Quedan 0", ROJO, 64]], 64),
  plata: crearRotulo([["6 días sin cobrar", null, 64], ["$ 26.400", ROJO, 156], ["y 2 vueltas de más: |$ 8.400", null, 50]], 88),
  cobrado: crearRotulo([["$ 26.400 cobrado ✓", VERDE, 62], ["Vueltas de más: 0", null, 48]], 42),
  prov: crearRotulo([["Su proveedor", null, 54]], 62),
};
// ================= CÁMARAS =================
const encuadre = ([x, y]) => [x, y + 1.44, Z_S + 4.55, x, y + 1.06, Z_S, 46];
const CAM_E = encuadre(LUG.cal), CAM_ED = encuadre(LUG.dep);                              // EL ENCUADRE MADRE (P1, P2, P3, Q1, Q4) y el mismo en el depósito (Q5)
const SG_Y = 1.46, SG_Z = FZ + 0.045;                                                 // el cartel: a la altura de las cabezas
const CAM_I = [VX, VER + SG_Y - 0.02, SG_Z + 1.72, VX, VER + SG_Y - 0.03, SG_Z, 46];            // el cartel de la puerta a pantalla llena (P2i)
const CAM_T = [KXR, 1.5, Z_S + 3.35, KXR, 1.42, Z_S, 46];                                 // P4: Rubén y el Ruso, el camión atrás
const CAM_2 = [VX + 0.02, VER + 1.42, Z_S + 2.3, VX + 0.02, VER + 1.22, Z_S, 46];               // Q2: Héctor de pecho
const CAM_C = [-LX + 0.15, 1.3, Z_S + 2.35, -LX + 0.15, 0.9, Z_S, 46];                       // el cierre
// (r1) push-in corto hacia el que remata: la cámara y el punto que mira van hacia su cabeza
const hacia = (C, x, y, k) => { const P = [x, y, Z_S, x, y, Z_S]; return [...P.map((p, i) => lerp(C[i], p, i < 3 ? k : k)), C[6]]; };
const baja = (C, k) => C.map((v, i) => (i === 4 ? v + k : v));   // mira un poco más arriba: las cabezas bajan y dejan lugar al rótulo
const camDe = (pa) => ({ P2i: CAM_I, P4: CAM_T, Q2: CAM_2, Q5: CAM_ED, C: CAM_C }[pa] ?? CAM_E);
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k, 0)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_E, T.p2, 0.03)],
  ["P2", T.p2, fijo(T.p2, CAM_E, T.ins, 0.015)],
  ["P2i", T.ins, fijo(T.ins, CAM_I, T.v2, 0.05)],
  ["P2b", T.v2, fijo(T.v2, push(CAM_E, 0.015, 0), T.p3, 0.01)],
  ["P3", T.p3, fijo(T.p3, CAM_E, T.p4, 0.035)],
  ["P4", T.p4, fijo(T.p4, CAM_T, P1, 0.05)],
  // ---- parte 2 ----
  ["Q1", T.q1, fijo(T.q1, CAM_E, T.q1c, 0.01)],
  ["Q1c", T.q1c, "cel"],
  ["Q1v", T.q1v, [[T.q1v, ...CAM_E], [T.q1v + 0.02, ...CAM_E], [T.q1v + 0.5, ...push(CAM_E, 0.055, 0)], [T.q2, ...push(CAM_E, 0.06, 0)]]],
  ["Q2", T.q2, fijo(T.q2, CAM_2, T.q2c, 0.04)],
  ["Q2c", T.q2c, "cel"],
  ["Q3", T.q3, "cel"],
  ["Q4", T.q4, [[T.q4, ...CAM_E], [T.h13 - 0.1, ...push(CAM_E, 0.02, 0)], [T.h13 + 0.4, ...baja(hacia(push(CAM_E, 0.02, 0), VX - LX * 0.62, VER + 1.3, 0.035), 0.07)], [T.q5, ...baja(hacia(push(CAM_E, 0.02, 0), VX - LX * 0.62, VER + 1.3, 0.038), 0.07)]]],
  ["Q5", T.q5, [[T.q5, ...CAM_ED], [T.r17 - 0.1, ...push(CAM_ED, 0.02, 0)], [T.r17 + 0.4, ...hacia(push(CAM_ED, 0.02, 0), -LX * 0.4, 1.25, 0.055)], [T.c, ...hacia(push(CAM_ED, 0.02, 0), -LX * 0.4, 1.25, 0.065)]]],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.03)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
let planoActual = "P1";
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
// ================= RENDER =================
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
// la mano que toca la pantalla (capa 1, con su luz): 0 = el Ruso (brazo desnudo), 1 = Héctor (manga crema, puño navy)
const MANO_L = crearManoToque(PIEL.clara), PUNO = []; { MANO_L.add(mesh(new THREE.CylinderGeometry(0.043, 0.047, 0.2, 20), mat(PIEL.clara, 0.55), 0, -0.09, -0.004)); for (const [c, a_] of [[PIEL.clara, null], [HEC_CAMP, HEC_CUE]]) { const q = new THREE.Group(), m = mat(c, 0.65); q.add(mesh(new THREE.CylinderGeometry(a_ === null ? 0.047 : 0.062, 0.078, 1.0, 24), m, 0, -0.66, -0.004)); if (a_ !== null) { const a = mesh(new THREE.TorusGeometry(0.056, 0.016, 10, 28), mat(a_, 0.7), 0, -0.17, -0.004); a.rotation.x = Math.PI / 2; q.add(a); } MANO_L.add(q); PUNO.push(q); } camera.add(MANO_L); MANO_L.traverse((o) => { if (o.isMesh) { o.layers.set(1); o.castShadow = o.receiveShadow = false; } }); }
{ const h = new THREE.HemisphereLight(0xfdfbf4, 0xa39a88, 2.3), d = new THREE.DirectionalLight(0xfff6ea, 1.3); d.position.set(-0.5, 1, 1.5); camera.add(d, d.target); d.target.position.set(0, 0, -1); scene.add(h); h.layers.set(1); d.layers.set(1); }
const pegar = (o, cy = 960, cx = 540) => { const k = halfK(); o.position.set((cx - 540) * k, (960 - cy) * k, -1); o.scale.setScalar(k); };
const FONDO = { dep: 0x5f7eab, cal: 0xdfe9f0, cam: 0xdfe9f0 };
const SUELTOS = [...PILA, CART_H, CART_R, BOL_L, HALO, RAYAS, CEL_U, CEL_H, SOS_U, SOS_H, MUN, TAPM, MANO_L]; scene.add(BOL_L);
const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); per.raiz.updateMatrixWorld(true); } return pr; };
const cabW = (per, y = 0.27) => per.cabeza.localToWorld(V3(0, y, 0));
const mirarCam = (o, px) => { const v = o.getWorldPosition(V3(0, 0, 0)).sub(camera.position), z = -v.clone().applyQuaternion(camera.quaternion.clone().invert()).z; o.scale.setScalar(px * z * halfK()); o.quaternion.copy(camera.quaternion); };
// un celular en la mano, con la palma atrás
function ponerCel(per, i, CEL_, SOS, mira, e = 1.5) { const m = manoPos(per, i); CEL_.visible = true; CEL_.scale.setScalar(e); CEL_.position.copy(m).add(V3(0, 0.1, 0.03)); CEL_.lookAt(mira); CEL_.updateMatrixWorld(true); SOS.visible = true; SOS.scale.set(Math.sign(SOS.scale.x) * e * 0.9, e * 0.9, e * 0.9); SOS.position.copy(CEL_.localToWorld(V3(0, -0.035, 0))); SOS.quaternion.copy(CEL_.quaternion); SOS.updateMatrixWorld(true); per.brazos[i].mano.visible = false;
  { const a = per.brazos[i].puno.getWorldPosition(V3(0, 0, 0)), b = SOS.localToWorld(V3(0.006, -0.075, -0.034)), L = a.distanceTo(b); MUN.visible = TAPM.visible = true; TAPM.position.copy(a); TAPM.scale.setScalar(per === hector ? 1 : 0.84); MUN.position.copy(a).lerp(b, 0.5); MUN.scale.set(1, Math.max(0.05, L), 1); MUN.quaternion.setFromUnitVectors(V3(0, 1, 0), b.clone().sub(a).normalize()); } }
const PZ = Z_S + 0.3;                                  // la pila, siempre en el mismo lugar
const CAJAS = { P1: 12, P2: 6, P2b: 6, P2i: 6, P3: 0, Q1: 0, Q1v: 0, Q2: 0, Q4: 12 };
// ---- la vereda del súper ----
function enVereda(t, pa) {
  for (const h of hojasSuper) h.rotation.y = 0; cartelSuper.visible = false; CART_H.visible = !LIMPIO; CART_H.position.set(VX, VER + SG_Y, SG_Z);
  ponerPila(CAJAS[pa] ?? 0, VX, VER, PZ); if (pa === "P2i") return;
  const ph = ponerP(hector, poseHector(t, pa)); if (pa === "P3") ponerP(ruben, poseRuben(t, pa)); else if (pa !== "Q2") ponerP(ruso, poseRuso(t, pa));
  if (pa === "Q1" || pa === "Q1v") ponerCel(ruso, 1, CEL_U, SOS_U, cabW(ruso).lerp(camera.position, 0.3));
  if (pa === "Q2") ponerCel(hector, 0, CEL_H, SOS_H, cabW(hector), 1.5);
  if (pa === "Q1v" && t >= T.vib) {   // el bolsillo: asoma, vibra (onda fija en t) y se prende
    const u = bk(sg(t, T.vib, T.vib + 0.16)), fin = 1 - suave(sg(t, T.h11 - 0.3, T.h11)), on = t < T.vib + 1.15 ? 1 : 0, v = on * Math.sin(t * 95) * 0.0045; BOLP.updateWorldMatrix(true, false); BOL_L.visible = fin > 0.02; BOL_L.position.copy(BOLP.localToWorld(V3(v, lerp(-0.035, 0.0, u * fin), 0))); BOLP.getWorldQuaternion(BOL_L.quaternion); BOL_L.rotateZ(v * 9); BOL_L.scale.setScalar(1.03);
    const c = BOLP.localToWorld(V3(0, 0.02, 0.03)), lat = 0.75 + 0.25 * Math.sin((t - T.vib) * 16); HALO.visible = fin > 0.02; HALO.position.copy(c); mirarCam(HALO, 230 * u * fin); HALO.material.opacity = 0.85 * lat * fin; RAYAS.visible = on === 1 && fin > 0.5; RAYAS.position.copy(c); mirarCam(RAYAS, (250 + 26 * Math.sin(t * 40)) * u); RAYAS.material.opacity = 1;
  }
}
function enDeposito(t, pa) { CART_R.visible = true; CART_R.position.set(pa === "C" ? 0.13 : 0, SG_Y, -2.9 + 0.02); ponerPila(6, 0, 0, PZ, true); if (pa === "C") PILA.forEach((c) => (c.visible = false)); ponerP(ruben, poseRuben(t, pa)); if (pa === "Q5") ponerP(prove, poseProve(t)); }
function enCamion(t, pa) { ponerP(ruben, poseRuben(t, pa)); ponerP(ruso, poseRuso(t, pa)); }
const LUGAR = { cal: enVereda, dep: enDeposito, cam: enCamion };
const lugarDe = (pa) => (pa === "P4" ? "cam" : pa === "Q5" || pa === "C" ? "dep" : "cal");
function verLugar(l) { DEP.visible = l === "dep"; CAL.visible = l === "cal"; CAMG.visible = l === "cam"; ponerLuces(l); scene.background.setHex(FONDO[l]); }
const limpiar = () => { for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; } for (const o of SUELTOS) o.visible = false; };
const pasada3D = (cam) => { for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(cam.position); renderer.render(scene, cam); };
// la mano en la pantalla: la yema en (px, py) de la pantalla; s = 0 afuera, 1 apoyada
function tocar(px, py, s, quien) { if (s < 0.01) return; const z = 0.8, k = halfK() * z, e = 1.0; MANO_L.visible = true; PUNO.forEach((p, i) => (p.visible = i === quien)); MANO_L.scale.setScalar(e); MANO_L.rotation.set(-0.25, 0, 0.5); const pt = MANO_L.userData.punta.clone().multiplyScalar(e).applyEuler(MANO_L.rotation); MANO_L.position.set((px - 540 + 260 * (1 - s)) * k - pt.x, (960 - py - 1150 * (1 - s)) * k - pt.y, -z - pt.z); }
const toqueEn = (t, tt, y, quien) => { const s = eio(sg(t, tt - 0.34, tt - 0.02)) * (1 - eio(sg(t, tt + 0.1, tt + 0.34))); if (s > 0.01) tocar(OX + CE * 560, OY + CE * y, s, quien); };
function pantallas(t, pa) {
  ponerPant(CELU, true);
  if (pa === "Q1c") { dibujarQuien(Math.round(NUM.length * sg(t, T.tipea, T.tipea + 0.5)), sg(t, T.toc1, T.toc1 + 0.35), pu(sg(t, T.toc1, T.toc1 + 0.34))); toqueEn(t, T.toc1, 1424, 0); }
  if (pa === "Q2c") { dibujarTotal(sg(t, T.q2c + 0.06, T.q2c + 0.26), pu(sg(t, T.toc2, T.toc2 + 0.3)), sg(t, T.pago, T.pago + 0.3)); if (t < T.q2c + 0.3) CELU.position.x += Math.sin(t * 90) * 5 * halfK() * (1 - sg(t, T.q2c, T.q2c + 0.3)); toqueEn(t, T.toc2, 1232, 1); }
  if (pa === "Q3") { dibujarReparto(sg(t, T.q3, T.q3 + 0.4), sg(t, T.fila, T.fila + 0.25)); const e = 1 + 0.035 * sg(t, T.q3, T.q4); CELU.scale.x *= e; CELU.scale.y *= e; }
}
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034); AVISOS.length = 0; PROY = null;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0], q = pl[2], cel = q === "cel"; planoActual = pa; limpiar();
  camera.aspect = 1080 / 1920;
  if (cel) ponerCam([0, 0, 0, 0, 0, -1, 50], t, true); else ponerCam(lineal(q, t), t, true);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  const lugar = lugarDe(pa); if (!cel) LUGAR[lugar](t, pa);
  ponerPant(CELU, false); ponerPant(CELU2, false); if (cel) pantallas(t, pa);
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  camera.updateMatrixWorld(true);
  // ---- pasadas: la escena (capa 0) y las tarjetas pegadas a la cámara (capa 1) ----
  camera.layers.set(0); if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa); if (!cel) { verLugar(lugar); pasada3D(camera); }
  const bg = scene.background; if (!cel) scene.background = null; renderer.autoClear = cel; if (cel) renderer.clear(); else renderer.clearDepth();
  camera.layers.set(1); renderer.render(scene, camera); camera.layers.enableAll(); renderer.autoClear = true; scene.background = bg;
}
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const rot = (k, ti, cy, cx = 540, guia = null) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), guia, 3); };
  const habla = (k, per, t0, { hasta = 99, ya = false, dx = 0, sobre = per === ruben ? 74 : 56, minY = 368 } = {}) => { if ((t < t0 - 0.04 && !ya) || t >= hasta) return; hablar(GL[k], per, ya && t < t0 + 0.2 ? 1 : ent(t0 - 0.04), 1, dx, minY, 1860, sobre); };
  const piso = (x0, y0) => enPantalla(V3(x0, y0 + 0.02, PZ + KB.z));
  const cajas = (k, ti) => { const [x, y] = piso(...LUG.cal); rot(k, ti, y + 78, x); };
  if (pa === "P1") { habla("u1", ruso, T.u1, { hasta: T.h2 - 0.04, ya: true, minY: 430 }); habla("h2", hector, T.h2, { hasta: T.u3 - 0.04 }); habla("u3", ruso, T.u3, { hasta: T.h4 - 0.04 }); habla("h4", hector, T.h4); cajas("c12", T.tit + 0.1); }
  if (pa === "P2") { habla("u1", ruso, T.u1b, { hasta: T.h2b - 0.04 }); habla("h2", hector, T.h2b); cajas("c6", T.p2 + 0.1); }
  if (pa === "P2b") { habla("h5", hector, T.h5); cajas("c6", T.p2 + 0.1); }
  if (pa === "P3") { habla("r6", ruben, T.r6, { hasta: T.h2c - 0.3 }); habla("h2", hector, T.h2c, { hasta: T.r7 - 0.04 }); habla("r7", ruben, T.r7, { hasta: T.h8 - 0.04 }); habla("h8", hector, T.h8); cajas("c0", T.p3 + 0.1); }
  if (pa === "P4") rot("plata", T.plata, 1420);
  if (pa === "Q1") habla("u10", ruso, T.u10);
  if (pa === "Q1v") habla("h11", hector, T.h11);
  if (pa === "Q4") { habla("u12", ruso, T.u12, { hasta: T.h2d - 0.04 }); habla("h2", hector, T.h2d, { hasta: T.u3d - 0.04 }); habla("u3", ruso, T.u3d, { hasta: T.h13 - 0.04 }); habla("h13", hector, T.h13, { minY: 398 }); rot("cobrado", T.rotv, 190); }
  if (pa === "Q5") { habla("u1", prove, T.p14, { hasta: T.r15 - 0.04 }); habla("h2", ruben, T.r15, { hasta: T.p16 - 0.04 }); habla("u3", prove, T.p16, { hasta: T.r17 - 0.3 }); habla("r17", ruben, T.r17); if (t < T.q5 + 2.2) { const [x, y] = objPx(prove.cuerpo, V3(0, 0.24, 0.3)); rot("prov", T.q5 + 0.2, y, x); } }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); renderer.getContext().finish(); return { plano: planoActual, avisos: AVISOS.slice(), dibujos: renderer.info.render.calls, ms: Math.round(performance.now() - a) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
