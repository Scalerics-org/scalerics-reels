// Capa 3D de dist-los-cajones (Three.js r170 local). Infraestructura de reels/dist-es-urgente; el bar de dist-licencia.
// Se edita en partes/src/0*.js y se arma con ./mk.sh (nunca tocar assets/tres.js). renderAt(t) es una función pura del tiempo.
// 01 utilidades y luces · 02 lugares: el depósito (x = 0), la vereda del súper (x = 100), la rotisería (x = 140), el bar (x = 180) · 03 tarjetas ·
// 04 objetos (EL CAJÓN, la exhibición, la mesa, la barra, la pared, la zorra, celular, mate, manos) · 05 pantallas · 06 personajes y poses · 07 burbujas, cámaras y PLANOS · 08 render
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
const LUCES = { dep: [], cal: [], gra: [], bar: [] };
function juego(k, x0, sol, cielo, relleno, rim) {
  const d = new THREE.DirectionalLight(sol[0], sol[1]); d.position.set(x0 + sol[2], sol[3], sol[4]); d.target.position.set(x0, 0.8, -0.6);
  d.castShadow = true; d.shadow.mapSize.set(2048, 2048); d.shadow.bias = -0.0006; d.shadow.radius = 4; Object.assign(d.shadow.camera, { left: -3.6, right: 3.6, top: 3.6, bottom: -3.6, near: 0.5, far: 20 });
  const h = new THREE.HemisphereLight(cielo[0], cielo[1], cielo[2]);
  const r = new THREE.DirectionalLight(relleno[0], relleno[1]); r.position.set(x0 + relleno[2], relleno[3], relleno[4]); r.target.position.set(x0, 1.1, -0.6);
  const b = new THREE.DirectionalLight(rim[0], rim[1]); b.position.set(x0 + rim[2], rim[3], rim[4]); b.target.position.set(x0, 1.2, -0.6);
  scene.add(d, d.target, h, r, r.target, b, b.target); LUCES[k].push(d, h, r, b);
}
juego("dep", 0, [0xfff3e2, 1.35, 2.6, 7.2, 4.6], [0xfdfbf4, 0xa39a88, 2.1], [0xf0f4ff, 0.6, -3, 2.6, 4], [0xcfe0ff, 1.3, 1.5, 4.5, -5]);
juego("cal", 98.3, [0xfff3e0, 1.5, 3.2, 6.6, 5.0], [0xf6f8fb, 0x9a9484, 2.1], [0xf0f4ff, 0.55, -3, 2.6, 4], [0xffe2b0, 0.3, 1.5, 3.5, -4]);
juego("gra", 140, [0xfff0d8, 1.5, -2.8, 5.6, 6.0], [0xfaf1e4, 0x9a9082, 2.0], [0xe6e9ff, 0.5, 3, 2.6, 5], [0xffd9a0, 0.4, -1.5, 3.5, -4]);
juego("bar", 180, [0xfff3e0, 1.5, 2.8, 5.8, 6.4], [0xf6f8f4, 0x98a08e, 2.05], [0xf0f4ff, 0.5, -3, 2.6, 5], [0xffe2b0, 0.3, 1.5, 3.5, -4]);
for (const k in LUCES) Object.assign(LUCES[k][0].shadow.camera, { left: -5, right: 5, top: 5.5, bottom: -5, far: 26 });
const ponerLuces = (lugar) => { for (const k in LUCES) for (const l of LUCES[k]) l.visible = k === lugar; };
// =====================================================================================================
// EL DEPÓSITO (x = 0): pared gris claro, piso crema. Lo único navy es la pared de cajones (04-objetos)
// =====================================================================================================
const Z_PARED = -6.2, DEP = new THREE.Group(); scene.add(DEP);
const PISO_M = mat(0xd3ccb8, 0.9), PARED_M = mat(0xcfd6de, 0.92);
{
  const piso = mesh(new THREE.PlaneGeometry(26, 22), PISO_M, 0, 0, 0); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; DEP.add(piso);
  DEP.add(cajaS(26, 10, 0.3, PARED_M, 0, 5, Z_PARED)); DEP.add(cajaS(26, 0.3, 0.06, mat(0xaab4c0, 0.9), 0, 0.15, Z_PARED + 0.18));
  for (let x = -12; x <= 12; x += 1.6) DEP.add(cajaS(0.05, 9, 0.03, mat(0xbcc5cf, 0.9), x, 4.8, Z_PARED + 0.16));
  DEP.add(cajaS(26, 0.16, 0.16, mat(0xaab4c0, 0.7), 0, 4.75, Z_PARED + 0.5)); DEP.add(cajaS(26, 0.16, 0.16, mat(0xaab4c0, 0.7), 0, 6.4, Z_PARED + 0.5));
  for (const z of [-1.9]) { const l = mesh(new THREE.PlaneGeometry(20, 0.1), M.g, 0, 0.004, z); l.rotation.x = -Math.PI / 2; l.castShadow = false; DEP.add(l); }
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
// ---- EL SÚPER HÉCTOR: fachada crema, dos vidrieras con góndolas, doble puerta de vidrio, persiana, toldo verde apagado,
// cartel crema "SÚPER HÉCTOR · AUTOSERVICIO" ----
const SUPER = new THREE.Group(); CAL.add(SUPER);
const PUERTA_S = { x0: -0.8, x1: 0.8, alto: 2.3 };
let hojasSuper = [], cartelSuper;
{
  const fm = mat(0xefeee5, 0.9);   // (los-cajones) fachada crema: el navy queda solo en los cajones
  const SW = 8, SH = 4.6;
  const tr = (x0, x1, y0, y1) => SUPER.add(caja(x1 - x0, y1 - y0, 0.3, fm, (x0 + x1) / 2, VER + (y0 + y1) / 2, FZ - 0.15, 0.01));
  tr(-SW / 2, -3.65, 0, SH); tr(3.65, SW / 2, 0, SH); tr(-1.05, -0.8, 0, SH); tr(0.8, 1.05, 0, SH);
  tr(-3.65, -1.05, 0, 0.55); tr(1.05, 3.65, 0, 0.55); tr(-3.65, 3.65, 2.35, SH);
  SUPER.add(caja(SW + 0.2, 0.3, 3.4, M.toldo, 0, VER + SH + 0.15, FZ - 1.6, 0.02));
  // adentro: las góndolas (lienzo plano detrás del vidrio, con productos de colores planos)
  const gond = lienzo(1024, 512, (x, w, h) => {
    x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
    const cols = ["#5ce611", "#c9a46b", "#efeee5", "#b9cde0", "#1f3254", "#d8c9a8", "#c7655b"];
    for (let k = 0; k < 4; k++) { const y = 70 + k * 110; x.fillStyle = "#1f3254"; x.fillRect(0, y + 70, w, 16);
      for (let i = 0; i < 26; i++) { x.fillStyle = cols[(i * 3 + k * 5) % cols.length]; const hh = 40 + ((i * 7 + k) % 3) * 14; x.fillRect(10 + i * 39, y + 70 - hh, 30, hh); } }
    x.fillStyle = "rgba(31,50,84,0.18)"; x.fillRect(0, 0, w, h);
  });
  for (const [x0, x1] of [[-3.65, -1.05], [1.05, 3.65], [-0.8, 0.8]]) {
    const p = plano(x1 - x0, x0 === -0.8 ? 2.3 : 1.8, gond, (x0 + x1) / 2, VER + (x0 === -0.8 ? 1.15 : 1.45), FZ - 0.7); SUPER.add(p);
    if (x0 !== -0.8) { const v = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, 1.8), M.vidrio); v.position.set((x0 + x1) / 2, VER + 1.45, FZ - 0.02); v.renderOrder = 3; SUPER.add(v); SUPER.add(caja(x1 - x0, 0.06, 0.08, M.navy, (x0 + x1) / 2, VER + 0.57, FZ, 0.01)); }
  }
  // el piso de adentro y las paredes del hueco de la puerta (que no se vea el vacío)
  const pa = mesh(new THREE.PlaneGeometry(8, 1.0), mat(0xd9d7c9, 0.8), 0, VER + 0.005, FZ - 0.5); pa.rotation.x = -Math.PI / 2; SUPER.add(pa);
  // la doble puerta de vidrio (dos hojas que se abren hacia adentro)
  for (const s of [-1, 1]) {
    const h = new THREE.Group(); h.position.set(s * 0.8, VER, FZ - 0.05); SUPER.add(h);
    h.add(caja(0.8, 2.28, 0.05, M.navy, -s * 0.4, 1.14, 0, 0.01));
    const vh = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 2.0), mat(0xb9cde0, 0.15, { transparent: true, opacity: 0.35 })); vh.position.set(-s * 0.4, 1.16, 0.03); vh.renderOrder = 4; h.add(vh);
    h.add(caja(0.04, 0.45, 0.06, M.gris, -s * 0.72, 1.05, 0.05, 0.01));
    h.userData.s = s; hojasSuper.push(h);
  }
  // la persiana enrollada arriba
  SUPER.add(caja(7.4, 0.24, 0.32, mat(0x8d97a8, 0.5, { metalness: 0.2 }), 0, VER + 2.48, FZ + 0.05, 0.08));
  // el toldo verde apagado liso (inclinado), con el faldón
  const toldo = caja(7.6, 0.04, 1.35, M.toldo, 0, VER + 2.72, FZ + 0.62, 0.01); toldo.rotation.x = 0.32; SUPER.add(toldo);
  SUPER.add(caja(7.6, 0.24, 0.03, M.toldo, 0, VER + 2.4, FZ + 1.27, 0.01));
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
// LA ROTISERÍA DE GRACIELA (x = 140): el local de dist-una-caja en su vereda
// =====================================================================================================
const GX = 140, GRAL = new THREE.Group(); GRAL.position.x = GX; scene.add(GRAL);
const ANCHO_P = 3.3, ALTO_P = 3.05;
// ---- lo que se ve adentro de un local abierto: pared cálida, estantes, mostrador (un lienzo) ----
const dentroT = (sem, base) => lienzo(1024, 940, (x, w, h) => {
  const d = x.createLinearGradient(0, 0, 0, h); d.addColorStop(0, base[0]); d.addColorStop(1, base[1]); x.fillStyle = d; x.fillRect(0, 0, w, h); semilla = sem;
  const cols = ["#c9743c", "#e2b04a", "#7fa04a", "#efeee5", "#b5563f", "#8fb4d6"];
  for (let k = 0; k < 3; k++) { const y = 250 + k * 150; x.fillStyle = "#8a5f3a"; x.fillRect(70, y, w - 140, 16); let X = 92; while (X < w - 130) { const ww = 40 + az() * 26, hh = 66 + az() * 40; x.fillStyle = cols[Math.floor(az() * 6)]; rr(x, X, y - hh, ww, hh, 9); x.fillStyle = "rgba(255,255,255,0.45)"; x.fillRect(X + 6, y - hh * 0.62, ww - 12, hh * 0.24); X += ww + 12; } }
  x.fillStyle = "#24375c"; x.fillRect(40, 690, w - 80, 250); x.fillStyle = "#efeee5"; x.fillRect(28, 672, w - 56, 26); x.fillStyle = "#5ce611"; x.fillRect(40, 716, w - 80, 12);
});
function crearLocal({ pared, zocalo, letrero, sub, letFondo, letTinta, dentro, W = 6.6, padre = GRAL, letX = 0, letS = 1, letY = 0.72 }) {
  const g = new THREE.Group(), pm = mat(pared, 0.9), zm = mat(zocalo, 0.85), a = ANCHO_P / 2, lado = (W - ANCHO_P) / 2, H = 4.7;
  for (const s of [-1, 1]) { g.add(cajaS(lado, H, 0.34, pm, s * (a + lado / 2), H / 2, -0.17)); g.add(cajaS(lado, 0.55, 0.05, zm, s * (a + lado / 2), 0.275, 0.02)); }
  g.add(cajaS(ANCHO_P, H - ALTO_P, 0.34, pm, 0, ALTO_P + (H - ALTO_P) / 2, -0.17)); g.add(cajaS(W + 0.1, 0.2, 0.5, zm, 0, H + 0.08, -0.12));
  for (const s of [-1, 1]) g.add(caja(0.09, ALTO_P, 0.12, zm, s * (a - 0.02), ALTO_P / 2, -0.02, 0.01));
  g.add(caja(ANCHO_P + 0.1, 0.16, 0.2, zm, 0, ALTO_P + 0.03, 0.0, 0.03)); g.add(cajaS(ANCHO_P, 0.05, 0.5, mat(0xb4b2a3, 0.8), 0, 0.005, -0.2));
  const lt = lienzo(1200, 440, (x, w, h) => { x.fillStyle = letFondo; x.fillRect(0, 0, w, h); x.strokeStyle = letTinta; x.lineWidth = 14; x.strokeRect(18, 18, w - 36, h - 36); x.fillStyle = letTinta; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, letrero, 900, 210, w - 120); x.fillText(letrero, w / 2, h * 0.42); x.font = F(700, 82); x.fillText(sub, w / 2, h * 0.79); });
  g.add(caja(2.62 * letS, 0.98 * letS, 0.1, zm, letX, ALTO_P + letY, 0.05, 0.02)); g.add(plano(2.5 * letS, 0.917 * letS, lt, letX, ALTO_P + letY, 0.106));
  const fo = plano(ANCHO_P + 1.2, ALTO_P + 0.5, dentroT(...dentro), 0, ALTO_P / 2 + 0.1, -1.7, true); fo.receiveShadow = false; g.add(fo);
  const pi = mesh(new THREE.PlaneGeometry(ANCHO_P + 1, 1.6), mat(0xcdb592, 0.8), 0, 0.012, -0.95); pi.rotation.x = -Math.PI / 2; g.add(pi);
  for (const s of [-1, 1]) g.add(cajaS(0.06, ALTO_P, 1.5, mat(0xe9d3ae, 0.9, { emissive: 0xe9d3ae, emissiveIntensity: 0.25 }), s * (a + 0.02), ALTO_P / 2, -1.0)); g.add(cajaS(ANCHO_P, 0.05, 1.5, new THREE.MeshBasicMaterial({ color: 0xe3cfab }), 0, ALTO_P + 0.02, -1.0));
  padre.add(g); return g;
}
const L_GRA = crearLocal({ pared: 0xf1e3c4, zocalo: C.navy3, letrero: "GRACIELA", sub: "ROTISERÍA", letFondo: "#16243d", letTinta: "#efeee5", dentro: [5, ["#f3dcae", "#e2b877"]], letY: 1.12 });
{
  const ve = mesh(new THREE.BoxGeometry(30, 0.14, 8), mat(0xcfccc0, 0.9), 0, -0.07, 3.9); GRAL.add(ve); for (let x = -8; x < 8; x += 0.7) GRAL.add(cajaS(0.02, 0.006, 7.9, mat(0xb3b0a4, 0.9), x, 0.001, 3.9));
  for (const s of [-1, 1]) { GRAL.add(cajaS(6, 4.2, 0.3, mat(s < 0 ? 0xb9cde0 : 0xd8c9a8, 0.9), s * 6.4, 2.1, -0.2)); GRAL.add(cajaS(1.2, 1.3, 0.06, mat(0x2c4268, 0.4), s * 4.8, 1.8, -0.03)); }
  fusionar(GRAL);
}
// =====================================================================================================
// EL BAR DE WALTER (x = 180): fachada verde salvia, un umbral de 18 cm donde se para Walter, la vereda
// =====================================================================================================
const BX = 180, BARL = new THREE.Group(); BARL.position.x = BX; scene.add(BARL);
const UMB = 0.18;                                      // el alto del umbral
{
  crearLocal({ pared: 0xcfdcc4, zocalo: 0x6f8a66, letrero: "WALTER", sub: "BAR", letFondo: "#efeee5", letTinta: "#24472a", dentro: [11, ["#e6edd6", "#c2d1ae"]], padre: BARL, letX: 1.06, letS: 0.37, letY: 0.96 });
  const ve = mesh(new THREE.BoxGeometry(30, 0.14, 10), mat(0xd3d1c5, 0.9), 0, -0.07, 4.9); BARL.add(ve); for (let x = -8; x < 8; x += 0.7) BARL.add(cajaS(0.02, 0.006, 9.9, mat(0xb9b6aa, 0.9), x, 0.001, 4.9));
  BARL.add(caja(3.5, UMB, 1.15, mat(0xb9b6aa, 0.85), 0, UMB / 2, 0.5, 0.015));
  for (const s of [-1, 1]) { BARL.add(cajaS(6, 4.2, 0.3, mat(s < 0 ? 0xd8c9a8 : 0xe6e3d4, 0.9), s * 6.4, 2.1, -0.2)); }
  fusionar(BARL);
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
let PISO_G = 1650;                                     // hasta dónde puede bajar una tarjeta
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
const bocaW = (per) => { per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(0, 0.15, 0.3)); };
const coronillaPx = (per) => { per.raiz.updateMatrixWorld(true); return aPx(per.cabeza.localToWorld(V3(0, 0.62, 0))); };
function hablar(g, per, s, orden = 1, dx = 0, minY = 250, maxY = 1860, sobre = 110) {
  const [hx, hy] = coronillaPx(per), [mx, my] = aPx(bocaW(per));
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
// EL CAJÓN: marco de plástico, borde de arriba grueso, esquinas marcadas, el hueco de las manos a los costados y UNA cara grande y lisa con
// el nombre. Dos colores: navy con letras crema (RUBÉN) y crema con letras navy (SÚPER HÉCTOR). Una geometría por material, instanciada.
// Origen en el centro de la base. La cara del nombre mira a +z; la de atrás es lisa.
// =====================================================================================================
const KJ = { W: 0.6, H: 0.335, D: 0.38 };
const CAJ_T = {
  r: lienzo(1024, 470, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, h - 62, w, 62); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "alphabetic"; const s = ajustar(x, "RUBÉN", 900, 400, w - 44); x.save(); x.translate(w / 2, h - 106); x.scale(1, 1.1); x.fillText("RUBÉN", 0, 0); x.restore(); }),
  h: lienzo(1024, 470, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "alphabetic"; ajustar(x, "SÚPER", 900, 205, w - 60); x.fillText("SÚPER", w / 2, 205); x.font = F(900, 236); ajustar(x, "HÉCTOR", 900, 236, w - 40); x.fillText("HÉCTOR", w / 2, 428); }),
};
const CAJ_M = {
  r: [mat(0x1f3254, 0.55), mat(0x2b4570, 0.5), mat(0x0f1a2e, 0.8), new THREE.MeshStandardMaterial({ map: CAJ_T.r, roughness: 0.6, emissive: 0xffffff, emissiveMap: CAJ_T.r, emissiveIntensity: 0.16 })],
  h: [mat(0xe9e6d8, 0.6), mat(0xd6d2c0, 0.6), mat(0x8f8b7c, 0.85), new THREE.MeshStandardMaterial({ map: CAJ_T.h, roughness: 0.65, emissive: 0xffffff, emissiveMap: CAJ_T.h, emissiveIntensity: 0.12 })],
};
const CAJ_G = (() => {
  const { W, H, D } = KJ, g = new THREE.Group(), a = new THREE.MeshBasicMaterial(), b = new THREE.MeshBasicMaterial(), c = new THREE.MeshBasicMaterial(), d = new THREE.MeshBasicMaterial();
  g.add(mesh(rbox(W - 0.014, H - 0.02, D - 0.014, 0.022, 3), a, 0, (H - 0.02) / 2, 0));                       // el cuerpo
  for (const s of [-1, 1]) { g.add(mesh(rbox(W, 0.052, 0.03, 0.013, 2), b, 0, H - 0.026, s * (D / 2 - 0.015))); g.add(mesh(rbox(0.03, 0.052, D, 0.013, 2), b, s * (W / 2 - 0.015), H - 0.026, 0)); g.add(mesh(rbox(W - 0.004, 0.026, D - 0.004, 0.01, 2), b, 0, 0.014, 0)); }   // el borde grueso y la base
  for (const s of [-1, 1]) for (const z of [-1, 1]) g.add(mesh(rbox(0.034, H - 0.01, 0.034, 0.014, 2), b, s * (W / 2 - 0.017), (H - 0.01) / 2, z * (D / 2 - 0.017)));   // las esquinas
  g.add(mesh(new THREE.BoxGeometry(W - 0.056, 0.004, D - 0.056), c, 0, H - 0.0185, 0));                         // el fondo oscuro
  for (const s of [-1, 1]) g.add(mesh(rbox(0.006, 0.04, 0.13, 0.002, 1), c, s * (W / 2 - 0.006), H * 0.62, 0)); // las ranuras de las manos
  const p = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.066, 0.243), d); p.position.set(0, 0.1505, D / 2 - 0.0045); g.add(p);
  fusionar(g); const o = []; for (const m of g.children) o[[a, b, c, d].indexOf(m.material)] = m.geometry; return o;
})();
const _o3 = new THREE.Object3D();
// un juego de n cajones del mismo color: .pon(i, x, y, z, giro) y .listo()
function crearCajones(n, k = "r", padre = scene, mats = CAJ_M[k]) {
  const g = new THREE.Group(), L = CAJ_G.map((geo, i) => { const m = new THREE.InstancedMesh(geo, mats[i], n); m.castShadow = i < 2; m.receiveShadow = true; m.frustumCulled = false; g.add(m); return m; }); padre.add(g);
  g.pon = (i, x, y, z, ry = 0, rz = 0) => { _o3.position.set(x, y, z); _o3.rotation.set(0, ry, rz, "ZYX"); _o3.updateMatrix(); for (const m of L) m.setMatrixAt(i, _o3.matrix); return g; };
  g.cuantos = (c) => { for (const m of L) m.count = c; return g; };
  g.listo = () => { for (const m of L) m.instanceMatrix.needsUpdate = true; return g; };
  return g;
}
// =====================================================================================================
// LA VEREDA DEL SÚPER: los once que se cuentan (diez de la exhibición en tres columnas de 3, 3 y 4, con la fruta arriba) + el asiento
// =====================================================================================================
const SX = CX - 1.7;                                   // el centro del encuadre madre
const EXH = [];                                        // [x, y, z] de los diez, en el orden en que se cuentan
{ const X = [SX - 2.3, SX - 1.66, SX - 1.02], n = [3, 3, 4]; for (let c = 0; c < 3; c++) for (let k = 0; k < n[c]; k++) EXH.push([X[c], VER + k * KJ.H, -2.45]); }
const EXHI = crearCajones(10); EXH.forEach(([x, y, z], i) => EXHI.pon(i, x, y, z, [0.03, -0.03, 0.02, 0, -0.02][i % 5])); EXHI.listo();
const FRUTA = new THREE.Group(); scene.add(FRUTA);
{
  const geo = new THREE.SphereGeometry(0.056, 14, 10), cols = [mat(0xe08a3a, 0.6), mat(0x8fb35a, 0.6), mat(0xd9764a, 0.6)]; semilla = 19;
  [[SX - 2.3, 3, 0], [SX - 1.66, 3, 1], [SX - 1.02, 4, 2]].forEach(([x, k, c]) => { const y = VER + k * KJ.H, L = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) L.push([x - 0.17 + i * 0.113 + (az() - 0.5) * 0.01, y + 0.025, -2.45 - 0.11 + j * 0.108]); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) L.push([x - 0.113 + i * 0.113, y + 0.11, -2.45 - 0.055 + j * 0.108]); const m = new THREE.InstancedMesh(geo, cols[c], L.length); L.forEach(([a, b, d], i) => { _o3.position.set(a, b, d); _o3.rotation.set(0, 0, 0); _o3.updateMatrix(); m.setMatrixAt(i, _o3.matrix); }); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; FRUTA.add(m); });
}
const ASIENTO = crearCajones(1), LIBRE = crearCajones(1);   // el de Héctor y el que acerca con el pie (el 11)
// los números del conteo: disco blanco con borde navy (el 12, verde). Miran a la cámara
const numT = (n, verde) => lienzo(256, 256, (x) => { x.fillStyle = "#0b1220"; x.beginPath(); x.arc(128, 128, 126, 0, 7); x.fill(); x.fillStyle = verde ? "#5ce611" : "#ffffff"; x.beginPath(); x.arc(128, 128, 108, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, n > 9 ? 138 : 160); x.fillText(String(n), 128, 138); });
const NUMS = Array.from({ length: 12 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: numT(i + 1, i === 11), transparent: true, toneMapped: false, depthTest: false })); m.renderOrder = 20 + i; scene.add(m); return m; });
// =====================================================================================================
// LA MESA DE GRACIELA: ocho cajones (2 x 2 x 2), una tabla y un mantel rígido que tapa la mitad de arriba. La planta también está en uno
// =====================================================================================================
const MESA = new THREE.Group(), TAPA = new THREE.Group(); scene.add(MESA);   // TAPA: la tabla suelta con el mantel y la fuente (r1: se inclina cuando Rubén se apoya)
const MES = { x: GX + 0.16, z: 1.5, top: 2 * KJ.H + 0.03 };
{
  const c = crearCajones(8, "r", MESA); let i = 0; for (const x of [-1, 1]) for (const z of [-1, 1]) for (const k of [0, 1]) c.pon(i++, x * (KJ.W / 2 + 0.004), k * KJ.H, z * (KJ.D / 2 + 0.004), 0); c.listo();
  const W = KJ.W * 2 + 0.07, D = KJ.D * 2 + 0.07, t = lienzo(1024, 256, (x, w, h) => { x.fillStyle = "#fbf7ea"; x.fillRect(0, 0, w, h); x.fillStyle = "#7fae62"; for (let k = 0; k < 12; k += 2) x.fillRect((k * w) / 12, 0, w / 12, h); x.fillStyle = "rgba(95,140,70,0.55)"; for (let k = 0; k < 3; k += 2) x.fillRect(0, (k * h) / 3, w, h / 3); });
  const mm = new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }), cm = mat(0xf3efdf, 0.9), alto = 0.365; MESA.add(TAPA); TAPA.add(caja(W - 0.02, 0.03, D - 0.02, M.madera, 0, 2 * KJ.H + 0.015, 0, 0.008));
  const tp = new THREE.Mesh(rbox(W, 0.022, D, 0.01, 2), mm); tp.position.set(0, MES.top + 0.011, 0); TAPA.add(tp);
  const f = new THREE.Mesh(new THREE.BoxGeometry(W, alto, 0.014), [cm, cm, cm, cm, mm, cm]); f.position.set(0, MES.top + 0.011 - alto / 2, D / 2 - 0.002); TAPA.add(f); const f2 = f.clone(); f2.position.z = -D / 2 + 0.002; TAPA.add(f2);
  for (const s of [-1, 1]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.014, alto, D - 0.02), cm); l.position.set(s * (W / 2 - 0.002), MES.top + 0.011 - alto / 2, 0); TAPA.add(l); }
  for (const o of TAPA.children) if (o.isMesh) { o.castShadow = o.receiveShadow = true; }
  // arriba: una fuente con empanadas y un servilletero
  const fu = new THREE.Group(); fu.position.set(-0.2, MES.top + 0.022, 0.02); TAPA.add(fu); fu.add(mesh(new THREE.CylinderGeometry(0.17, 0.13, 0.025, 32), mat(0xffffff, 0.4), 0, 0.0125, 0)); const em = mat(0xd9a05b, 0.7); for (let k = 0; k < 6; k++) { const a = k * 1.05, e = mesh(new THREE.SphereGeometry(0.055, 16, 10), em, Math.cos(a) * 0.08, 0.043, Math.sin(a) * 0.08); e.scale.set(1.25, 0.62, 0.8); e.rotation.y = -a; fu.add(e); } { const e = mesh(new THREE.SphereGeometry(0.055, 16, 10), em, 0, 0.085, 0); e.scale.set(1.25, 0.62, 0.8); TAPA.add(e); TAPA.userData = { fu, e }; }
}
// la planta (de taller-hoy-paso), sin su cajón de madera: crece en un cajón navy
function crearPlanta(alto, n, ancho, hoja, sem) {
  const g = new THREE.Group(), v = [mat(0x4f8a3a, 0.7), mat(0x3b7030, 0.75), mat(0x6ba34e, 0.7)], tallo = mat(0x4a7a2a, 0.7); for (const m of v) m.side = THREE.DoubleSide;
  g.add(mesh(new THREE.BoxGeometry(KJ.W - 0.07, 0.02, KJ.D - 0.07), mat(0x5a4332, 1), 0, KJ.H - 0.008, 0));
  const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.bezierCurveTo(0.5, -0.28, 0.62, 0.35, 0, 1); sh.bezierCurveTo(-0.62, 0.35, -0.5, -0.28, 0, 0);
  const geo = new THREE.ShapeGeometry(sh, 10); { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const X = p.getX(i), Y = p.getY(i); p.setZ(i, 0.35 * Math.abs(X) - 0.32 * Y * Y); } geo.computeVertexNormals(); }
  semilla = sem;
  for (let i = 0; i < n; i++) {
    const a = i * 2.4 + az() * 0.5, k = 0.35 + 0.65 * ((i + 0.5) / n), h = KJ.H + alto * k, r = ancho * (0.35 + 0.65 * az()) * (1.15 - 0.55 * k), x = Math.cos(a) * r, z = Math.sin(a) * r;
    const b = new THREE.QuadraticBezierCurve3(V3(Math.cos(a) * 0.05, KJ.H, Math.sin(a) * 0.05), V3(x * 0.3, lerp(KJ.H, h, 0.9), z * 0.3), V3(x, h, z)); g.add(new THREE.Mesh(new THREE.TubeGeometry(b, 10, 0.008, 6), tallo));
    const q = new THREE.Mesh(geo, v[i % 3]); q.position.set(x, h, z); q.scale.setScalar(hoja * (0.8 + 0.4 * az())); q.rotation.set(0.75 + 0.3 * az(), Math.PI / 2 - a, 0, "YXZ"); g.add(q);
  }
  return sombras(g);
}
const TIESTO_G = new THREE.Group(); scene.add(TIESTO_G); { const c = crearCajones(1, "r", TIESTO_G); c.pon(0, 0, 0, 0).listo(); TIESTO_G.add(crearPlanta(0.5, 15, 0.26, 0.19, 31)); TIESTO_G.position.set(GX - 0.88, 0, 1.5); TIESTO_G.rotation.y = 0.1; }
// =====================================================================================================
// LA BARRA DE WALTER: 5 columnas de 3 (15) + dos banquetas de dos (4) + el macetero (1) = 20. Por columnas, para poder llevárselas
// =====================================================================================================
const BAR = { z: 1.42, x: [-2, -1, 0, 1, 2].map((i) => i * (KJ.W + 0.012)), top: 3 * KJ.H };
const COLS = BAR.x.map((x) => { const g = new THREE.Group(); scene.add(g); const c = crearCajones(3, "r", g); for (let k = 0; k < 3; k++) c.pon(k, 0, k * KJ.H, 0, 0); c.listo(); g.position.set(BX + x, 0, BAR.z); return g; });
const TABLA = new THREE.Group(); scene.add(TABLA); { const L = 5 * (KJ.W + 0.012) + 0.1; TABLA.add(caja(L, 0.045, 0.42, mat(0xc79a62, 0.6), 0, 0, 0, 0.012)); for (const z of [-0.07, 0.07]) TABLA.add(cajaS(L - 0.02, 0.002, 0.006, mat(0xa87f4c, 0.7), 0, 0.0232, z)); sombras(TABLA); TABLA.userData.L = L; }
const BANQ = [[-0.98, 2.02, 0.12], [-0.28, 2.06, -0.1]].map(([x, z, r]) => { const g = new THREE.Group(); scene.add(g); const c = crearCajones(2, "r", g); c.pon(0, 0, 0, 0).pon(1, 0, KJ.H, 0, 0.06).listo(); const q = mesh(rbox(KJ.W - 0.05, 0.05, KJ.D - 0.05, 0.024, 3), mat(0x9cb58c, 0.9), 0, 2 * KJ.H + 0.018, 0); g.add(q); g.position.set(BX + x, 0, z); g.rotation.y = r; return g; });
const MACETA = new THREE.Group(); scene.add(MACETA); { const c = crearCajones(1, "r", MACETA); c.pon(0, 0, 0, 0).listo(); MACETA.add(crearPlanta(0.34, 13, 0.24, 0.16, 47)); }
// ---- la zorra de dos ruedas: el respaldo en x = 0, la carga hacia -x, las manijas arriba. Con su propia pila de tres ----
const ZORRA = new THREE.Group(); scene.add(ZORRA);
const PILA_Z = crearCajones(3, "r", ZORRA); for (let k = 0; k < 3; k++) PILA_Z.pon(k, -KJ.W / 2 - 0.03, 0.03 + k * KJ.H, 0, 0); PILA_Z.listo();
{
  const gm = mat(0x8fa39a, 0.4, { metalness: 0.3 }), rod = (x, y, z, L, ax) => { const g = new THREE.CylinderGeometry(0.02, 0.02, L, 12); if (ax === "x") g.rotateZ(Math.PI / 2); if (ax === "z") g.rotateX(Math.PI / 2); ZORRA.add(mesh(g, gm, x, y, z)); };
  for (const s of [-1, 1]) rod(0, 0.57, s * 0.17, 1.06, "y"); for (const y of [0.34, 0.68, 1.0]) rod(0, y, 0, 0.34, "z"); ZORRA.add(caja(0.42, 0.018, 0.34, gm, -0.2, 0.018, 0, 0.005));
  rod(0.13, 1.1, 0, 0.36, "z");
  for (const s of [-1, 1]) { rod(0.07, 1.1, s * 0.17, 0.14, "x"); const q = mesh(new THREE.CylinderGeometry(0.027, 0.027, 0.11, 12).rotateZ(Math.PI / 2), M.goma, 0.13, 1.1, s * 0.17); ZORRA.add(q); ZORRA.add(mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.05, 22).rotateX(Math.PI / 2), M.goma, 0.07, 0.11, s * 0.21)); ZORRA.add(mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.056, 16).rotateX(Math.PI / 2), M.cr2, 0.07, 0.11, s * 0.21)); }
  sombras(ZORRA);
}
// =====================================================================================================
// LA PARED DEL DEPÓSITO: 120 cajones, 10 de ancho x 12 de alto. De espaldas (lisos) hasta que giran de a filas. Separados lo justo
// (la diagonal) para que dos vecinos que giran a la vez no se toquen
// =====================================================================================================
const PAR = { nx: 10, ny: 12, z: -4.7, s: 0.715, n: 120 };
const PARED_MATS = [mat(0x3a5688, 0.6), mat(0x4a69a0, 0.55), mat(0x1c2c4a, 0.8), CAJ_M.r[3]];   // más clara que la camisa de Rubén
const PAREDC = crearCajones(PAR.n, "r", scene, PARED_MATS);
const giroFila = (t, k) => eio(sg(t, T.filas + k * 0.035, T.filas + k * 0.035 + 0.26));
function ponerPared(f) { for (let k = 0; k < PAR.ny; k++) for (let i = 0; i < PAR.nx; i++) PAREDC.pon(k * PAR.nx + i, (i - (PAR.nx - 1) / 2) * PAR.s + 0.12, k * KJ.H, PAR.z, Math.PI * (1 - f(k))); PAREDC.listo(); PAREDC.visible = true; }
// los tres que trae Nico: una pila a mano; el de arriba gira bajo la palma
const PILAN = crearCajones(3), PIL = { x: -0.46, z: -0.82 };
// los cajones crema de Héctor: el asiento de Rubén y el que acerca con el pie
const CREMA = crearCajones(1, "h"), CREMA2 = crearCajones(1, "h");
// ---- celulares ----
function crearCel(tex, funda = C.navy) { const g = new THREE.Group(); g.add(caja(0.098, 0.2, 0.014, mat(funda, 0.45), 0, 0, 0, 0.013)); if (tex) { const p = plano(0.088, 0.186, tex, 0, 0, 0.0078, true); p.receiveShadow = false; g.add(p); } g.add(caja(0.03, 0.045, 0.006, M.edge, -0.025, 0.065, -0.009, 0.006)); scene.add(g); return sombras(g); }
const miniT = (a, b, c, dx = 0) => lienzo(440, 930, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, w, 12); x.fillStyle = "#efeee5"; x.textBaseline = "middle"; x.textAlign = "center"; ajustar(x, a, 900, 62, w - 40); x.fillText(a, w / 2, 78); x.fillStyle = "#0b1220"; x.font = F(900, 250); x.fillText(b, w / 2 + dx, 350); x.font = F(900, 72); x.fillText("cajones", w / 2 + dx, 530); x.fillStyle = "#5ce611"; rr(x, 40, 730, w - 80, 120, 40); x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText(c, w / 2, 794); });
const CEL_U = crearCel(miniT("Súper Héctor", "12", "Anotado", 24), C.cr), CEL_W = crearCel(miniT("Distribuidora Rubén", "20", "Aviso", -24), C.cr), CEL_L = crearCel(miniT("Bar Walter", "20", "Se lleva"), C.cr);
const mate = crearMate(); mate.scale.setScalar(1.25); scene.add(mate); mate.traverse((o) => { if (o.isGroup && Math.abs(o.rotation.z + 0.32) < 1e-3) o.scale.setScalar(0.72); });   // la bombilla más corta
// ---- la mano ABIERTA (palma hacia +z, dedos hacia +y): reemplaza el puño ----
function crearManoAbierta(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  g.add(mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0));
  for (let i = 0; i < 4; i++) { const L = [0.058, 0.072, 0.068, 0.05][i]; const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.108, 0); f.rotation.z = 0.16 - i * 0.105; f.rotation.x = 0.16; f.add(mesh(new THREE.CapsuleGeometry(0.0155, L, 5, 12), m, 0, L / 2, 0)); g.add(f); }
  for (let i = 0; i < 3; i++) g.add(caja(0.0035, 0.03, 0.004, som, -0.031 + i * 0.031, 0.1, 0.0225, 0.001));   // los pliegues entre dedos
  const p = new THREE.Group(); p.position.set(0.055, 0.035, 0.006); p.rotation.z = -0.85; p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1;
  return sombras(g);
}
// ---- mano que toca con el índice: +y = hacia donde apunta, +z = el dorso. Origen en la muñeca. El pulgar abierto, los otros tres doblados ----
function crearManoToque(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  g.add(mesh(rbox(0.12, 0.115, 0.055, 0.024, 4), m, 0, 0.055, 0));
  const ind = mesh(new THREE.CapsuleGeometry(0.0185, 0.1, 6, 14), m, -0.038, 0.16, 0.004); g.add(ind); g.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.012, 0.014, 0.005), un, -0.038, 0.207, 0.0205));
  for (let i = 0; i < 3; i++) { g.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.022, 5, 12).rotateX(0.9), m, 0.0 + i * 0.03, 0.118 - i * 0.005, -0.008)); if (i) g.add(caja(0.0035, 0.03, 0.006, som, -0.015 + i * 0.03, 0.112, 0.022, 0.001)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0185, 0.055, 5, 12), m, -0.078, 0.07, -0.004); p.rotation.z = 0.8; g.add(p);
  if (izq) g.scale.x = -1;
  g.userData.punta = V3(-0.038, 0.228, 0); return sombras(g);
}

// la mano que sostiene un celular por atrás: la palma y los cuatro dedos detrás, el pulgar por delante del borde. Origen en el centro del teléfono
function crearSosten(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), cap = (r, a, c) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 6, 16), m); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); g.add(o); };
  const p = mesh(rbox(0.1, 0.12, 0.04, 0.019, 4), m, 0.006, -0.06, -0.034); g.add(p); for (let i = 0; i < 4; i++) cap(0.0145, V3(0.02, 0.005 - i * 0.03, -0.03), V3(-0.056, 0.012 - i * 0.03, -0.012)); cap(0.0165, V3(0.05, -0.08, -0.02), V3(0.058, -0.02, 0.012)); cap(0.0155, V3(0.058, -0.02, 0.012), V3(0.036, 0.012, 0.018));
  if (izq) g.scale.x = -1; scene.add(g); return sombras(g);
}
const SOS_U = crearSosten(ELENCO.ruso.piel, true), SOS_W = crearSosten(ELENCO.walter.piel);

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
const CE = 0.84, OX = 86, OY = 262;
function chico(x, bg) { x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = bg; x.fillRect(0, 0, 1080, 1920); x.setTransform(CE, 0, 0, CE, OX, OY); }
function marco(x, hc, bg = "#2c4268") {
  if (bg) { x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = bg; x.fillRect(0, 0, 1080, 1920); } x.fillStyle = "#0b1220"; rr(x, 34, 144, 1012, 1660, 104); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(37, 147, 1006, 1654, 101); x.stroke();
  x.fillStyle = "#efeee5"; rr(x, 66, 176, 948, 1596, 76); x.save(); x.beginPath(); x.roundRect(66, 176, 948, 1596, 76); x.clip(); x.fillStyle = "#16243d"; x.fillRect(66, 176, 948, hc); x.fillStyle = "#5ce611"; x.fillRect(66, 176 + hc, 948, 12); x.restore(); x.fillStyle = "#0b1220"; rr(x, 430, 192, 220, 38, 19);
}
// el marco de la tablet del depósito: rectangular, bisel ancho, sin muesca, con la cámara chica arriba. Zona útil: x 96..984, y 230..1700
function marcoTab(x, hc) {
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.fillStyle = "#24375c"; x.fillRect(0, 0, 1080, 1920); x.fillStyle = "#0b1220"; rr(x, 22, 156, 1036, 1610, 56); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(25, 159, 1030, 1604, 53); x.stroke(); x.fillStyle = "#3a5688"; x.beginPath(); x.arc(540, 190, 10, 0, 7); x.fill();
  x.fillStyle = "#efeee5"; x.fillRect(76, 226, 928, 1470); x.fillStyle = "#16243d"; x.fillRect(76, 226, 928, hc); x.fillStyle = "#5ce611"; x.fillRect(76, 226 + hc, 928, 12);
}
const txtA = (x, s, X, Y, w, px, ancho, color, al = "left") => { x.textBaseline = "middle"; x.textAlign = al; x.fillStyle = color; ajustar(x, s, w, px, ancho); x.fillText(s, X, Y); x.textAlign = "left"; };
// el dibujito de un cajón (frente), en (X, Y) de ancho w. lleno: verde; si no, apagado
function cajIco(x, X, Y, w, on = 1, color = "#1f3254") { const h = w * 0.58; x.save(); x.translate(X, Y); x.globalAlpha = on ? 1 : 0.22; x.fillStyle = color; rr(x, 0, 0, w, h, w * 0.1); x.fillStyle = "#5ce611"; x.fillRect(w * 0.06, h * 0.78, w * 0.88, h * 0.13); x.fillStyle = "#efeee5"; rr(x, w * 0.3, h * 0.24, w * 0.4, h * 0.2, h * 0.1); x.restore(); }
const grilla = (x, n, cols, y0, w, gap, salto = 0) => { const filas = Math.ceil(n / cols), X0 = 540 - (cols * w + (cols - 1) * gap) / 2; for (let i = 0; i < n; i++) cajIco(x, X0 + (i % cols) * (w + gap), y0 + Math.floor(i / cols) * (w * 0.58 + gap), w); return y0 + filas * (w * 0.58 + gap); };
const cabecera = (x, a, b) => { txtA(x, a, 540, b ? 300 : 340, 900, b ? 76 : 96, 860, "#efeee5", "center"); if (b) txtA(x, b, 540, 384, 800, 62, 850, "#5ce611", "center"); };
// Q1c · el celular de Héctor: "Tenés 12 cajones" · [Confirmar] → "Confirmado ✓"
function dibujarTenes(u, c, p) {
  const k = `ten|${Math.round(u * 12)}|${Math.round(c * 12)}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData; chico(x, "#2c4268"); marco(x, 276, null); cabecera(x, "Distribuidora Rubén", "Súper Héctor");
  txt(x, "Tenés", 540, 566, 900, 120, "#16243d", "center"); const e = 0.82 + 0.18 * bk(u); x.save(); x.translate(540, 846); x.scale(e, e); txt(x, "12", 0, 0, 900, 440, "#0b1220", "center"); x.restore(); txt(x, "cajones", 540, 1104, 900, 198, "#0b1220", "center");
  grilla(x, 12, 6, 1220, 118, 22);
  const on = c > 0, q = on ? 1 + 0.03 * Math.sin(Math.min(1, c) * Math.PI) : 1; x.save(); x.translate(540, 1578); x.scale(q, q); x.fillStyle = on ? "#16243d" : "#5ce611"; rr(x, -424, -106, 848, 212, 60); x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.beginPath(); x.roundRect(-424, -106, 848, 212, 60); x.stroke();
  if (on) { txt(x, "Confirmado", -376, 6, 900, 96, "#5ce611"); const t = bk(c); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(330, 0, 62 * t, 0, 7); x.fill(); if (t > 0.3) tilde(x, 332, 4, 62 * t, "#0b1220", 17 * t); } else txt(x, "Confirmar", 0, 6, 900, 124, "#0b1220", "center"); x.restore();
  pulsoV(x, 540, 1578, p, 2); celT.needsUpdate = true;
}
// Q2 · el celular de Walter: el aviso automático y los 20 cajones
function dibujarAviso(a, u) {
  const k = `avi|${Math.round(a * 12)}|${Math.round(u * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; chico(x, "#5ce611"); marco(x, 214, null); txtA(x, "Bar Walter", 540, 312, 900, 120, 860, "#efeee5", "center");
  x.fillStyle = "#5ce611"; x.fillRect(66, 402, 948, 104); txt(x, "Aviso automático", 540, 458, 900, 72, "#0b1220", "center");
  const e = 0.9 + 0.1 * bk(a); x.save(); x.translate(540, 660); x.scale(e, e); x.fillStyle = "#ffffff"; rr(x, -424, -116, 848, 232, 48); x.strokeStyle = "#c9c6b8"; x.lineWidth = 6; x.beginPath(); x.roundRect(-424, -116, 848, 232, 48); x.stroke(); txt(x, "Hola, Walter.", -378, -46, 800, 74, "#16243d"); txt(x, "El lunes pasa el Ruso.", -378, 50, 800, 64, "#16243d"); x.restore();
  txt(x, "Para devolver:", 540, 862, 900, 96, "#2b4775", "center"); const f = 0.82 + 0.18 * bk(u); x.save(); x.translate(540, 1098); x.scale(f, f); txt(x, "20", 0, 0, 900, 400, "#0b1220", "center"); x.restore(); txt(x, "cajones", 540, 1352, 900, 198, "#0b1220", "center"); grilla(x, 20, 10, 1524, 72, 14); celT.needsUpdate = true;
}
// Q3c · el celular del Ruso: se lleva 20, deja 12, Walter tiene 12 (r1: sin la fila de confirmación)
function dibujarEntrega(u) {
  const k = `ent|${Math.round(u * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marco(x, 214); txtA(x, "Bar Walter", 540, 312, 900, 120, 860, "#efeee5", "center");
  [["Se lleva", "20", "vacíos", 110], ["Deja", "12", "llenos", 552]].forEach(([a, b, d, X]) => { x.fillStyle = "#ffffff"; rr(x, X, 456, 418, 540, 48); x.strokeStyle = "#16243d"; x.lineWidth = 8; x.beginPath(); x.roundRect(X, 456, 418, 540, 48); x.stroke(); txt(x, a, X + 209, 548, 800, 88, "#2b4775", "center"); txt(x, b, X + 209, 730, 900, 250, "#0b1220", "center"); txt(x, d, X + 209, 914, 900, 98, "#0b1220", "center"); });
  const e = 0.9 + 0.1 * bk(u); x.save(); x.translate(540, 1376); x.scale(e, e); x.fillStyle = "#5ce611"; rr(x, -430, -330, 860, 660, 60); x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.beginPath(); x.roundRect(-430, -330, 860, 660, 60); x.stroke(); txt(x, "Walter tiene", 0, -218, 900, 120, "#0b1220", "center"); txt(x, "12", 0, 76, 900, 430, "#0b1220", "center"); x.restore(); celT.needsUpdate = true;
}
// Q4 · la tablet: la semana de los cajones. La última fila entra al final (c)
function dibujarSemana(u, c) {
  const k = `sem|${Math.round(u * 24)}|${Math.round(c * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marcoTab(x, 160); txtA(x, "Cajones · esta semana", 540, 310, 900, 88, 850, "#efeee5", "center");
  x.fillStyle = "#ffffff"; rr(x, 106, 424, 868, 176, 44); txt(x, "Para devolver:", 146, 515, 800, 70, "#2b4775"); txt(x, "140", 934, 517, 900, 116, "#0b1220", "right");
  const v = bk(Math.min(1, u * 1.6)), e = 0.9 + 0.1 * v; x.save(); x.translate(540, 920); x.scale(e, e); x.fillStyle = "#5ce611"; rr(x, -434, -280, 868, 560, 64); x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.beginPath(); x.roundRect(-434, -280, 868, 560, 64); x.stroke(); txt(x, "Volvieron", 0, -178, 900, 136, "#0b1220", "center"); txt(x, "138", 0, 76, 900, 400, "#0b1220", "center"); x.restore();
  x.fillStyle = "#ffffff"; rr(x, 106, 1236, 868, 150, 44); txt(x, "Panadería Rosa: 2", 146, 1314, 900, 60, "#0b1220"); txt(x, "Avisada", 940, 1314, 800, 48, "#3a7d12", "right");
  if (c <= 0) { x.fillStyle = "#dedccf"; rr(x, 106, 1418, 868, 244, 50); }
  if (c > 0) { const g = 0.85 + 0.15 * bk(c); x.save(); x.translate(540, 1540); x.scale(g, g); x.fillStyle = "#16243d"; rr(x, -434, -122, 868, 244, 50); txt(x, "Comprados", -394, -44, 900, 92, "#efeee5"); txt(x, "esta semana", -394, 54, 800, 70, "#b9cde0"); txt(x, "0", 384, 6, 900, 220, "#5ce611", "right"); x.restore(); } celT.needsUpdate = true;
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
const nico = mkP({ ...ELENCO.empleado, camisa: MARCA.g, mangas: "cortas", cuello: null, cuelloBotones: false, pantalon: 0x6d6a5c, mejillasBajas: true, nucaSuave: true });
const ruso = mkP({ ...ELENCO.ruso, mejillasBajas: true, chaleco: null, camisa: 0x2b4775, cuello: 0x2b4775, pantalon: 0x7a7362 });
const ruben = mkP({ ...ELENCO.ruben, pantalon: 0x8b8678 });
const HEC_CAMP = 0xb9cde0;
const hector = mkP({ ...ELENCO.hector, cuello: null, chaleco: null, sinPatillas: true, lentesCerca: 1.05, pantalon: 0xb39b76, campera: { color: HEC_CAMP, cuello: 0x9fb8d4, cierre: 0xefeee5, abierta: true } });
const graciela = mkP({ ...ELENCO.clienta, camisa: MARCA.cr, cuello: MARCA.cr2, cuelloBotones: false, delantal: 0x4f7a3a, delantalBorde: MARCA.cr2, aros: MARCA.red, lentesFinos: true, sinPatillas: true });
{ const m = new THREE.Mesh(rbox(0.225, 0.13, 0.03, 0.012), mat(0x4f7a3a, 0.72)); m.position.set(0, 0.365, 0.192); m.rotation.x = -0.3; graciela.cuerpo.add(m); }   // el delantal: entre la pechera y la falda asomaba la blusa
// Walter, el dueño del bar: camisa crema de manga corta y delantal verde oscuro; sin campera ni corbata
const walter = mkP({ ...ELENCO.walter, ojeras: null, mejillasBajas: true, nucaSuave: true, campera: null, corbata: null, mangas: "cortas", camisa: 0xf2efe2, cuello: 0xf2efe2, cuelloBotones: false, pantalon: 0x6d6a5c, delantal: 0x2f5a34, delantalBorde: MARCA.cr2 });
{ const m = new THREE.Mesh(rbox(0.225, 0.13, 0.03, 0.012), mat(0x2f5a34, 0.72)); m.position.set(0, 0.365, 0.188); m.rotation.x = -0.3; walter.cuerpo.add(m); }
const TODOS = [ruben, nico, ruso, hector, graciela, walter];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
{ // (r2) el chaleco del Ruso: UNA sola pieza a medida del torso, con sisa para los brazos y cerrada bajo el cuello; el borde, un ribete continuo
  const P = ELENCO.ruso.panza, pf = [[0.2 * P, 0], [0.235 * P, 0.1], [0.235 * P, 0.22], [0.215, 0.36], [0.19, 0.44], [0.12, 0.5]], rT = (y) => { if (y <= 0) return pf[0][0]; for (let i = 1; i < pf.length; i++) if (y <= pf[i][1]) return lerp(pf[i - 1][0], pf[i][0], (y - pf[i - 1][1]) / (pf[i][1] - pf[i - 1][1])); return 0.12; };
  const G0 = 0.34, N = 96, F = 20, rv = (y, ex = 0) => rT(y) * lerp(1.07, 1.02, sg(y, 0.36, 0.49)) + 0.008 + ex, pt = (a, y, ex = 0) => V3(Math.sin(a) * rv(y, ex), y, Math.cos(a) * rv(y, ex) * 0.86), ss = (u) => u * u * (3 - 2 * u);
  const top = (a) => { const f = a > Math.PI ? Math.PI * 2 - a : a; return f < 1.57 ? lerp(0.49, 0.29, ss(sg(f, 0.72, 1.5))) : lerp(0.29, 0.43, ss(sg(f, 1.64, 2.36))); }, pos = [], idx = [];
  for (let i = 0; i <= N; i++) { const a = lerp(G0, Math.PI * 2 - G0, i / N), yt = top(a); for (let j = 0; j <= F; j++) { const v = pt(a, lerp(-0.04, yt, j / F)); pos.push(v.x, v.y, v.z); if (i < N && j < F) { const e = i * (F + 1) + j, d = e + F + 1; idx.push(e, d, e + 1, d, d + 1, e + 1); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); const vm = mat(MARCA.g, 0.8, { side: THREE.DoubleSide }); ruso.cuerpo.add(mesh(g, vm));
  const A1 = Math.PI * 2 - G0, B = []; for (let j = 0; j < 12; j++) B.push(pt(G0, lerp(-0.04, 0.485, j / 12), 0.003)); for (let i = 0; i <= N; i++) { const a = lerp(G0, A1, i / N); B.push(pt(a, top(a), 0.003)); } for (let j = 11; j >= 0; j--) B.push(pt(A1, lerp(-0.04, 0.485, j / 12), 0.003)); for (let i = N - 2; i > 1; i -= 2) B.push(pt(lerp(G0, A1, i / N), -0.04, 0.003));
  ruso.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(B, true, "centripetal"), 420, 0.0105, 8, true), mat(MARCA.gd, 0.8)));
  // las dos franjas crema, pegadas a la pieza
  { const fm = mat(C.cr, 0.35, { emissive: 0xefeee5, emissiveIntensity: 0.15, side: THREE.DoubleSide }); for (const y of [0.13, 0.25]) { const q = [], k2 = []; for (let i = 0; i <= 80; i++) { const a = lerp(G0 + 0.03, Math.PI * 2 - G0 - 0.03, i / 80); for (const dy of [-0.024, 0, 0.024]) { const v = pt(a, y + dy, 0.006); q.push(v.x, v.y, v.z); } if (i < 80) for (const c of [0, 1]) { const e = i * 3 + c; k2.push(e, e + 3, e + 1, e + 3, e + 4, e + 1); } } const fg = new THREE.BufferGeometry(); fg.setAttribute("position", new THREE.Float32BufferAttribute(q, 3)); fg.setIndex(k2); fg.computeVertexNormals(); ruso.cuerpo.add(mesh(fg, fm)); } }
  for (const y of [0.19, 0.07]) { const b = mesh(new THREE.SphereGeometry(1, 16, 12), mat(MARCA.cr, 0.45)); b.position.copy(pt(G0 + 0.09, y, 0.006)); b.scale.set(0.016, 0.016, 0.009); b.rotation.y = G0 + 0.09; ruso.cuerpo.add(b); }
}
// (r1) la campera de Héctor, rehecha: una sola pieza del ruedo al cuello, siempre por afuera de la camisa (la de personajes.js terminaba adentro del torso y la camisa la atravesaba)
{
  const g = hector.campera, P = ELENCO.hector.panza, cm = mat(HEC_CAMP, 0.75, { side: THREE.DoubleSide }), so = mat(0x9fb8d4, 0.7, { side: THREE.DoubleSide }); for (const o of [...g.children]) g.remove(o);
  const base = [[0.2 * P, 0], [0.235 * P, 0.1], [0.235 * P, 0.22], [0.215, 0.36], [0.19, 0.44]].map(([r, y]) => [r * 1.1 + 0.008, y]), pf = new THREE.SplineCurve([[base[0][0] + 0.004, -0.05], ...base, [0.183, 0.478], [0.15, 0.505]].map(([r, y]) => new THREE.Vector2(r, y))).getPoints(48), GAP = 0.4;
  const sh = mesh(new THREE.LatheGeometry(pf, 48, GAP, Math.PI * 2 - 2 * GAP), cm); sh.scale.z = 0.88; g.add(sh);
  const cu = mesh(new THREE.LatheGeometry([[0.152, 0.492], [0.15, 0.51], [0.146, 0.535], [0.15, 0.56]].map(([r, y]) => new THREE.Vector2(r, y)), 40, GAP, Math.PI * 2 - 2 * GAP), so); cu.scale.z = 0.88; g.add(cu);
  const en3 = (r, y, s) => V3(s * Math.sin(GAP) * r, y, Math.cos(GAP) * r * 0.88), rad = (y) => { for (let i = 1; i < pf.length; i++) if (pf[i].y >= y) return lerp(pf[i - 1].x, pf[i].x, (y - pf[i - 1].y) / Math.max(1e-6, pf[i].y - pf[i - 1].y)); return 0.15; };
  for (const s of [-1, 1]) g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([-0.05, 0.06, 0.18, 0.3, 0.4, 0.46, 0.5].map((y) => en3(rad(y), y, s)).concat([en3(0.146, 0.535, s), en3(0.15, 0.558, s)])), 48, 0.013, 8), so));
  const ru = []; for (let i = 0; i <= 40; i++) { const a = lerp(GAP, Math.PI * 2 - GAP, i / 40), r = pf[0].x; ru.push(V3(Math.sin(a) * r, -0.05, Math.cos(a) * r * 0.88)); } g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ru), 80, 0.014, 8), so));
  for (const y of [0.34, 0.22, 0.1]) { const a = GAP + 0.13, r = rad(y) + 0.004, b = mesh(new THREE.SphereGeometry(1, 16, 12), mat(MARCA.navy3, 0.45)); b.position.set(Math.sin(a) * r, y, Math.cos(a) * r * 0.88); b.scale.set(0.015, 0.015, 0.008); b.rotation.y = a; g.add(b); }
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } });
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
const E_PICADO = { ojos: { abiertos: 0.85, feliz: 0.1 }, cejas: { alto: 0.1, ang: -0.5, asim: 0.4 }, boca: { sonrisa: 0.4, ancho: 1 } };
const E_HELADO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.75, ang: 0.3 }, boca: { sonrisa: -0.2, ancho: 0.8 } };
const E_CULPA = { ojos: { abiertos: 0.92, feliz: 0 }, cejas: { alto: 0.55, ang: 0.65 }, boca: { sonrisa: -0.25, ancho: 0.72 } };
const parpado = (pr, t, ...ts) => { for (const q of ts) { const u = Math.abs(t - q); if (u < 0.09) pr.ojos.abiertos *= u / 0.09; } return pr; };
const LADO = (pr) => { pr.manoI = [0.29, -0.04, 0.07]; pr.manoD = [-0.29, -0.04, 0.07]; return pr; };
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
const suave = (x) => x * x * (3 - 2 * x);
// la mano de un personaje en un punto del mundo (la pose tiene que estar puesta)
const manoEn = (per, pr, cual, w) => { per.poner({ ...pr }); pr["mano" + cual] = aCuerpo(per, w); return pr; };
// el celular al oído (lado 1 = I, -1 = D): pegado a la cabeza; la mano, detrás
const _q = new THREE.Quaternion();
function alOido(per, cel, lado, sube = 0.17, z = 0.03, gira = -0.08) {
  per.raiz.updateMatrixWorld(true); cel.visible = true; cel.scale.setScalar(1.35); cel.position.copy(per.cabeza.localToWorld(V3(lado * 0.345, sube, z)));
  cel.quaternion.copy(per.cabeza.getWorldQuaternion(_q)); cel.rotateY(-lado * Math.PI * (0.5 - gira)); cel.rotateX(-0.25); cel.updateMatrixWorld(true); return aCuerpo(per, cel.localToWorld(V3(0, -0.045, -0.02)));
}
const E_FIRME = { ojos: { abiertos: 0.9, feliz: 0.1 }, cejas: { alto: 0.12, ang: -0.1 }, boca: { sonrisa: 0.2, ancho: 0.95 } };
const E_INDIGNADO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.2, ang: -0.55 }, boca: { sonrisa: -0.4, ancho: 0.9 } };
const E_PERITO = { ojos: { abiertos: 0.85, feliz: 0 }, cejas: { alto: 0.15, ang: -0.1, asim: 0.4 }, boca: { sonrisa: -0.05, ancho: 0.88 } };
const E_CAE = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.7, ang: 0.6 }, boca: { sonrisa: -0.3, ancho: 0.8 } };
const E_RENDIDO = { ojos: { abiertos: 0.62, feliz: 0 }, cejas: { alto: 0.3, ang: 0.8 }, boca: { sonrisa: -0.5, ancho: 0.88 } };
const E_SERVICIAL = { ojos: { abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.65, ang: 0.35 }, boca: { sonrisa: 0.5, ancho: 1 } };
const E_BUSCA = { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.35, ang: 0.25, asim: 0.4 }, boca: { sonrisa: -0.1, ancho: 0.85 } };
const PALMAS = {}; for (const [k, per] of [["n", nico], ["r", ruben], ["h", hector], ["w", walter], ["g", graciela]]) { PALMAS[k + "D"] = crearManoAbierta(per.cfg.piel); PALMAS[k + "I"] = crearManoAbierta(per.cfg.piel, true); scene.add(PALMAS[k + "D"], PALMAS[k + "I"]); }
// ================= DÓNDE ESTÁ CADA UNO =================
const LX = 0.46;                                      // a cuánto del centro está cada lugar del encuadre madre
const Z_S = -0.7;                                      // el plano de los asientos (vereda)
const AS_V = { x: SX - LX, y: VER, z: Z_S }, AS_V2 = { x: SX + LX, y: VER, z: Z_S };
const AS_D = { x: LX, y: 0, z: -0.6 }, AS_D2 = { x: -LX, y: 0, z: -0.6 };                  // el depósito: Rubén (P4, Q5, C) y Héctor
const PARADO_V = { x: SX + LX, y: VER, z: Z_S - 0.45 };                                     // Rubén (P1) y el Ruso (Q1)
const RUB_G = { x: GX + 0.64, y: 0, z: 0.74 }, GRA = { x: GX - 0.18, y: 0, z: 0.74 };
const WAL = { x: BX - 0.64, y: UMB, z: BAR.z - 0.42 }, RUB_B = { x: BX + 0.84, y: 0, z: 2.5 };
const NIC_D = { x: PIL.x, y: 0, z: PIL.z - 0.6 }, HEC_D = { x: -0.44, y: 0, z: -1.15 };
const vm = (g, a, ox = 0, oy = 0) => ({ cabeza: { giro: g, asiente: a, ladea: 0.02 }, ojos: { x: ox, y: oy } });
// SENTADO en un cajón: la cadera apoyada en el borde, los muslos abiertos hacia los costados, la canilla vertical y los pies en el piso: la cara
// del cajón queda libre. ab = [pierna I, pierna D] (rad hacia afuera); u = 1 sentado, 0 de pie
function sentado(per, as, t, giro, e, ab = [1.3, 1.3], u = 1, dz = 0.03) {
  const al = per.cfg.alto ?? 1, pr = BASE(as.x, as.z + dz, giro, t), hip = KJ.H + 0.055, cae = Math.asin(cl((hip - 0.31 * al) / (0.25 * al), -0.3, 0.9));
  pr.y = as.y + lerp(0, hip - 0.56 * al, u); pr.monta = { I: [ab[0] - giro, cae, 0.4], D: [ab[1] + giro, cae, 0.4], u }; pr.inclina = 0.06 * u + 0.03;
  pr.manoI = [0.26, 0.05, 0.2]; pr.codoI = [1, -0.4, -0.4]; pr.manoD = [-0.26, 0.05, 0.2]; pr.codoD = [-1, -0.4, -0.4]; return cara(pr, e);
}
const MATE_EN = (pr, l, u = 0) => { const s = l === "I" ? 1 : -1; pr["mano" + l] = lerpV([s * 0.13, 0.2, 0.36], [s * 0.11, 0.41, 0.4], u); pr["codo" + l] = [s, -0.5, -0.1]; pr.mate = l; return pr; };
const E_CURIOSO = { ojos: { abiertos: 1, feliz: 0.05 }, cejas: { alto: 0.6, ang: 0.15 }, boca: { sonrisa: 0.15, ancho: 0.92 } };
const E_CANSADO = { ojos: { abiertos: 0.84, feliz: 0 }, cejas: { alto: 0.1, ang: 0.15, asim: 0.3 }, boca: { sonrisa: -0.2, ancho: 0.9 } };
const mezE = (a, b, u) => ({ ojos: { abiertos: lerp(a.ojos.abiertos ?? 1, b.ojos.abiertos ?? 1, u), feliz: lerp(a.ojos.feliz ?? 0, b.ojos.feliz ?? 0, u) }, cejas: { alto: lerp(a.cejas.alto, b.cejas.alto, u), ang: lerp(a.cejas.ang, b.cejas.ang, u), asim: lerp(a.cejas.asim ?? 0, b.cejas.asim ?? 0, u) }, boca: { sonrisa: lerp(a.boca.sonrisa, b.boca.sonrisa, u), ancho: lerp(a.boca.ancho, b.boca.ancho, u) } });
const caraE = (pr, E) => cara(pr, { ojos: { ...pr.ojos, ...E.ojos }, cejas: E.cejas, boca: E.boca });
// los dos sentados, el mate pasa de la mano de uno (da) a la del otro. u = 0..1. M = el punto de encuentro
const pasaMate = (pr, l, M, per, s, u) => { const q = aCuerpo(per, M.clone().add(V3(s * 0.115, -0.01, 0.01))); pr["mano" + l] = lerpV(pr["mano" + l], q, u); pr["codo" + l] = [l === "I" ? 1 : -1, -0.7, -0.1]; };
// ================= RUBÉN =================
function poseRuben(t, pa) {
  const cam = camDe(pa);
  if (pa === "P1") {
    const pr = parado(PARADO_V, t, cam, AC(cam), 0, VC(cam), E_CANSADO, 0.5); pr.giro = -0.42; LADO(pr); const H_ = vm(-0.36, 0.1, -0.7, -0.35), CAJ = vm(-0.36, 0.14, -0.75, -1), FR = vm(-0.1, 0.02, -0.3, 0);
    const a = suave(sg(t, T.r1 + 0.35, T.r1 + 0.8)), f = T.h2 + LEN.h2, b = suave(sg(t, f + 0.1, f + 0.2)) * (1 - suave(sg(t, f + 0.42, f + 0.52)));
    ponMira(pr, mirarMix(mirarMix(FR, H_, a), CAJ, b)); caraE(pr, E_CANSADO); pr.manoI = [0.2, 0.06, 0.2]; pr.manoD = [-0.3, -0.03, 0.06]; return SPKr(parpado(pr, t, T.h2 + 0.5), [T.r1, "r1", 0.85]);
  }
  if (pa === "P1s") { const pr = sentado(ruben, AS_V2, t, -0.12, E_CANSADO); const u = suave(sg(t, T.p1s + 0.3, T.p1s + 0.6)); ponMira(pr, mirarMix(vm(0.05, 0.03, 0, 0), vm(-0.42, 0.14, -0.6, -0.5), suave(sg(t, T.p1s + 0.12, T.p1s + 0.4)))); caraE(pr, E_RENDIDO); pr.ojos.abiertos = 0.8; pr.rec = u; return pr; }
  if (pa === "P2") {
    const pr = parado(RUB_G, t, cam, AC(cam), 0, VC(cam), E_CANSADO, 0.5); pr.giro = -0.3; LADO(pr); const m = T.mueve; ponMira(pr, mirarMix(vm(-0.4, 0.06, -0.6, -0.1), vm(-0.2, 0.34, -0.3, -0.9), suave(sg(t, m - 0.05, m + 0.2)) * (1 - suave(sg(t, T.g4 + 0.5, T.g4 + 0.8))))); caraE(pr, mezE(E_CANSADO, E_HELADO, suave(sg(t, m, m + 0.15)) * (1 - 0.6 * suave(sg(t, T.g4 + 0.5, T.g4 + 0.9)))));
    pr.apoya = sg(t, m - 0.46, m + 0.02); return SPKr(pr, [T.r1b, "r1", 0.85]);
  }
  if (pa === "P3" || pa === "P3r") { const pr = parado(pa === "P3" ? RUB_B : { x: BX + 0.3, y: 0, z: 2.5 }, t, cam, AC(cam), 0, VC(cam), E_SECO, 0.6); pr.giro = pa === "P3" ? -2.25 : -0.5; LADO(pr); if (pa === "P3") { ponMira(pr, vm(0, 0.05, 0, 0)); return pr; } const a = suave(sg(t, T.r6 + LEN.r6 * 0.7, T.r6 + LEN.r6)); ponMira(pr, mirarMix(vm(-0.1, 0.06, -0.55, -0.15), vm(0.3, 0.04, 0.2, 0), a)); caraE(pr, E_SECO); pr.ojos.abiertos = 0.8; return SPKr(pr, [T.r6, "r6", 0.75]); }
  if (pa === "P4" || pa === "Q5") {
    const pr = sentado(ruben, AS_D, t, -0.16, E_CANSADO); const q = pa === "Q5", N = vm(-0.5, -0.03, -0.55, 0.15), FR = vm(0.02, 0.03, 0, 0);
    if (!q) {   // mira a Nico; gira la cabeza hacia la pared y queda quieto, con la bombilla a mitad de camino
      const g = suave(sg(t, T.gira1 + 0.1, T.gira1 + 0.4)), c = suave(sg(t, T.fing - 0.1, T.fing + 0.22)), s = suave(sg(t, T.n9 - 0.1, T.n9 + 0.3)); ponMira(pr, mirarMix(mirarMix(N, vm(-0.46, 0.16, -0.5, -0.5), g), vm(0.06, 0.02, 0, 0), c)); caraE(pr, mezE(E_CANSADO, E_HELADO, c)); MATE_EN(pr, "D", 0.75 * s); return SPKr(parpado(pr, t, T.n7 + 1.3, T.plata + 1.1), [T.r8, "r8", 0.8]);
    }
    const a = suave(sg(t, T.r18 - 0.12, T.r18 + 0.1)), b = suave(sg(t, T.r18 + LEN.r18 + 0.05, T.r18 + LEN.r18 + 0.35)), c = suave(sg(t, T.sube5 + 0.05, T.sube5 + 0.35)); ponMira(pr, mirarMix(mirarMix(mirarMix(N, vm(-0.42, 0.0, -0.5, 0.1), a), vm(0, 0.03, 0, 0), b), N, c)); caraE(pr, mezE(E_CURIOSO, E_AMABLE, c)); MATE_EN(pr, "D", 0);
    pr.patea = Math.sin(Math.PI * sg(t, T.pie5 - 0.1, T.pie5 + 0.4)); return SPKr(parpado(pr, t, T.h17 + 0.9), [T.r18, "r18", 0.85], [T.r19, "r19", 0.8]);
  }
  if (pa === "Q5s") { const pr = sentado(ruben, AS_D, t, -0.12, E_AMABLE); const u = suave(sg(t, T.q5s + 0.12, T.q5s + 0.5)); ponMira(pr, mirarMix(vm(0.02, 0.03, 0, 0), vm(-0.42, 0.1, -0.6, -0.3), suave(sg(t, T.q5s + 0.1, T.q5s + 0.36)))); caraE(pr, E_AMABLE); MATE_EN(pr, "D", 0); pr.da = u; return pr; }
  if (pa === "C") { const pr = sentado(ruben, AS_D, t, 0.0, E_AMABLE); ponMira(pr, vm(0, 0.02, 0, 0)); cara(pr, { ojos: { abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.65, ancho: 1.06 } }); return SPKr(parpado(pr, t, T.r20 + 1.7), [T.r20, "r20", 0.65]); }
  return null;
}
// ================= HÉCTOR =================
function poseHector(t, pa) {
  const cam = camDe(pa);
  if (pa === "P1" || pa === "P1s") {
    const pr = sentado(hector, AS_V, t, 0.12, E_AMABLE), s = pa === "P1s"; const R_ = vm(0.42, -0.14, 0.6, 0.5), FR = vm(0.1, 0.0, 0.3, 0.1);
    if (s) { ponMira(pr, mirarMix(vm(0.05, 0.02, 0.1, 0), vm(0.42, 0.06, 0.6, -0.1), suave(sg(t, T.p1s + 0.1, T.p1s + 0.36)))); caraE(pr, E_AMABLE); MATE_EN(pr, "I", 0); pr.da = suave(sg(t, T.p1s + 0.12, T.p1s + 0.5)); return pr; }
    const a = suave(sg(t, T.pie - 0.15, T.pie + 0.12)) * (1 - suave(sg(t, T.h3 - 0.02, T.h3 + 0.2))); ponMira(pr, mirarMix(mirarMix(FR, R_, suave(sg(t, 0.15, 0.55))), vm(0.34, 0.24, 0.5, -0.8), a)); caraE(pr, mezE(E_CURIOSO, E_AMABLE, suave(sg(t, T.h3 - 0.35, T.h3)))); MATE_EN(pr, "I", 0); pr.manoI = [0.05, 0.19, 0.36];
    pr.patea = Math.sin(Math.PI * sg(t, T.pie - 0.06, T.pie + 0.42)); return SPKr(parpado(pr, t, 1.05, T.h2 + LEN.h2 + 0.3), [T.h2, "h2", 0.85], [T.h3, "h3", 0.8]);
  }
  if (pa === "Q1") {   // sentado, cuenta para atrás con el dedo, contesta, se para
    const uz = suave(sg(t, T.para, T.para + 0.24)), u = suave(sg(t, T.para + 0.13, T.para + 0.46)), pr = sentado(hector, { ...AS_V, z: lerp(AS_V.z, AS_V.z - 0.46, uz) }, t, 0.12, E_AMABLE, [1.3, 1.3], 1 - u); pr.y += 0.03 * Math.sin(Math.PI * u); pr.inclina += 0.22 * Math.sin(Math.PI * u); const R_ = vm(0.42, -0.14, 0.6, 0.5), AT = vm(-1.15, 0.0, -0.7, 0), a = suave(sg(t, T.cuenta - 0.3, T.cuenta)), b = suave(sg(t, T.h12 + 0.3, T.h12 + 0.62)), c = suave(sg(t, T.doce - 0.05, T.doce + 0.2));
    ponMira(pr, mirarMix(mirarMix(mirarMix(R_, AT, a), R_, b), vm(0.1, 0.36, 0.1, -0.95), c)); const n = sg(t, T.cuenta, T.cuenta + 10 * T.pn); if (a > 0 && b < 1) pr.cabeza.asiente += 0.05 * Math.sin(n * 20) * (1 - b); caraE(pr, mezE(mezE(E_CURIOSO, E_AMABLE, b), E_HELADO, c)); pr.boca.sonrisa = lerp(pr.boca.sonrisa, 0.3, c);
    const d = a * (1 - suave(sg(t, T.h12 + 0.1, T.h12 + 0.45))); pr.manoD = lerpV(pr.manoD, [-0.44, 0.52 + 0.03 * Math.sin(n * 34), 0.06], d); pr.dedoD = d; if (d > 0.01) pr.codoD = [-0.7, -0.9, 0.1]; if (u > 0) { pr.manoI = lerpV(pr.manoI, [0.3, -0.04, 0.07], u); pr.manoD = lerpV(pr.manoD, [-0.3, -0.04, 0.07], u); }
    return SPKr(parpado(pr, t, T.h12 + LEN.h12 + 0.3), [T.h12, "h12", 0.85]);
  }
  if (pa === "Q5") {   // entra por la izquierda, muy correcto; en la pausa mira para abajo
    const u = sg(t, T.q5 - 0.25, T.h17 + 0.3), e = 1 - Math.pow(1 - u, 1.7), k = suave(sg(t, T.sube5 - 0.05, T.sube5 + 0.3)), pr = parado({ x: lerp(-1.5, HEC_D.x, e), y: 0, z: HEC_D.z }, t, cam, AC(cam), 0, VC(cam), E_AMABLE, 0.6); pr.giro = lerp(1.1, 0.42, suave(sg(u, 0.6, 1))); pr.paso = 1 - sg(u, 0.85, 1); pr.pasoVel = 11; LADO(pr);
    const R_ = vm(0.34, 0.1, 0.6, -0.3), CJ_ = vm(0.3, 0.3, 0.5, -0.95); ponMira(pr, mirarMix(R_, CJ_, suave(sg(t, T.r18 + 0.5, T.r18 + 0.9)) * (1 - suave(sg(t, T.r19 - 0.1, T.r19 + 0.2))))); caraE(pr, mezE(E_CURIOSO, E_AMABLE, k)); return SPKr(pr, [T.h17, "h17", 0.85]);
  }
  if (pa === "Q5s") { const pr = sentado(hector, AS_D2, t, 0.12, E_AMABLE); ponMira(pr, mirarMix(vm(0.05, 0.02, 0.1, 0), vm(0.42, 0.14, 0.6, -0.5), suave(sg(t, T.q5s + 0.14, T.q5s + 0.4)))); caraE(pr, E_CONTENTO); pr.rec = suave(sg(t, T.q5s + 0.3, T.q5s + 0.6)); return pr; }
  return null;
}
// ================= GRACIELA · NICO =================
function poseGraciela(t, pa) {
  if (pa !== "P2") return null; const cam = camDe(pa), pr = parado(GRA, t, cam, AC(cam), 0, VC(cam), E_AMABLE, 0.5); pr.giro = 0.1; LADO(pr); const PL = vm(-0.5, 0.2, -0.5, -0.5), R_ = vm(0.5, 0.02, 0.6, 0), v = suave(sg(t, T.r1b + 0.5, T.r1b + 0.85)), w = suave(sg(t, T.g4 + CORTE.g4 - 0.15, T.g4 + CORTE.g4 + 0.12));
  ponMira(pr, mirarMix(mirarMix(PL, R_, v), vm(0.36, 0.2, 0.5, -0.6), w * 0.8)); caraE(pr, mezE(E_AMABLE, E_SERVICIAL, w)); pr.planta = 1 - v; pr.avisa = w; return SPKr(parpado(pr, t, T.g4 + 0.9), [T.g4, "g4", 0.8]);
}
function poseNico(t, pa) {
  if (pa !== "P4") return null; const cam = camDe(pa), u = sg(t, T.p4 - 0.1, T.n7 + 0.3), e = 1 - Math.pow(1 - u, 1.7), pr = parado({ x: lerp(-1.25, NIC_D.x, e), y: 0, z: NIC_D.z }, t, cam, AC(cam), 0, VC(cam), E_CONTENTO, 0.6); pr.giro = lerp(0.9, 0.22, suave(sg(u, 0.55, 1))); pr.paso = 1 - sg(u, 0.85, 1); pr.pasoVel = 12; LADO(pr);
  const R_ = vm(0.42, 0.1, 0.6, -0.25), CJ_ = vm(-0.1, 0.34, 0, -0.85), a = suave(sg(t, T.gira1 - 0.2, T.gira1 + 0.05)) * (1 - suave(sg(t, T.gira1 + 0.34, T.gira1 + 0.62))), PA_ = vm(0.1, 0.02, 0.1, 0); ponMira(pr, mirarMix(R_, CJ_, a)); caraE(pr, E_TRIUNFO); pr.boca.sonrisa = 0.8; pr.palma = suave(sg(t, T.n7 + 0.2, T.n7 + 0.5)); return SPKr(parpado(pr, t, T.r8 + 0.3, T.plata + 1.5), [T.n7, "n7", 0.8], [T.n9, "n9", 0.85]);
}
// ================= WALTER =================
// acodado: los antebrazos sobre la barra (y = la tapa), las manos juntas al medio
function poseWalter(t, pa) {
  if (!["P3", "Q2w", "Q3", "Q3r"].includes(pa)) return null; const cam = camDe(pa), pr = parado(WAL, t, cam, AC(cam), 0, VC(cam), E_AMABLE, 0.5); pr.giro = pa === "P3" ? 0.16 : 0.1; pr.inclina = 0.16; pr.acoda = pa === "Q3" ? 1 : 2;
  if (pa === "P3") { const a = suave(sg(t, T.w5 + CORTE.w5 - 0.2, T.w5 + CORTE.w5 + 0.1)); ponMira(pr, mirarMix(vm(0.1, -0.12, 0.25, 0.1), vm(0.28, -0.14, 0.55, 0.1), a)); caraE(pr, E_TRIUNFO); return SPKr(parpado(pr, t, T.w5 + 1.0), [T.w5, "w5", 0.8]); }
  if (pa === "Q2w") { pr.acoda = 3; const a = suave(sg(t, T.w14 + 0.35, T.w14 + 0.6)), b = suave(sg(t, T.w14 + LEN.w14 * 0.62, T.w14 + LEN.w14 * 0.85)), c = suave(sg(t, T.codos, T.codos + 0.2)); ponMira(pr, mirarMix(mirarMix(mirarMix(vm(-0.1, 0.16, -0.2, -0.6), vm(-0.55, -0.06, -0.7, 0), a), vm(0.55, -0.06, 0.7, 0), b), vm(0.14, 0.34, 0.2, -1), c)); caraE(pr, mezE(E_CURIOSO, E_HELADO, c)); return SPKr(pr, [T.w14, "w14", 0.85]); }
  const a = suave(sg(t, T.saca + 0.02, T.saca + 0.3)), b = suave(sg(t, T.saca + 0.42, T.saca + 0.66)); ponMira(pr, mirarMix(vm(0.34, 0.0, 0.6, -0.1), vm(0.5, 0.06, 0.7, -0.15), a)); pr.cabeza.asiente += 0.13 * Math.sin(Math.PI * 2 * sg(t, T.saca + 0.52, T.saca + 1.05)) * b; caraE(pr, mezE(E_PENA, { ojos: { abiertos: 0.97, feliz: 0.2 }, cejas: { alto: 0.6, ang: 0.05 }, boca: { sonrisa: 0.5, ancho: 1 } }, b)); pr.ojos.abiertos = 0.94; return SPKr(parpado(pr, t, T.u16 + 0.5), [T.w15, "w15", 0.85]);
}
// ================= EL RUSO =================
// dónde está el respaldo de la zorra (x del mundo) y si va cargada, en cada estado de Q3
function zorraEn(t) {
  const AF = BX + 2.1, X2 = BX + BAR.x[2] + KJ.W / 2 + 0.03, X1 = BX + BAR.x[1] + KJ.W / 2 + 0.03, va = (a, b, t0, t1, f) => lerp(a, b, f(sg(t, t0, t1))), ac = (x) => x * x * (2 - x), fr = (x) => 1 - Math.pow(1 - x, 1.8);
  if (t < T.z1) return { x: va(BX + 0.86, AF, T.q3 - 0.12, T.z1, (x) => x), carga: 1, inc: 1, anda: 1 };
  if (t < T.z2) return { x: va(AF, X2, T.z1, T.z2 - 0.03, fr), carga: 0, inc: 0, anda: 1 };
  if (t < T.z3) return { x: va(X2, AF, T.z2 + 0.04, T.z3, ac), carga: 1, inc: suave(sg(t, T.z2, T.z2 + 0.12)), anda: 1 };
  if (t < T.saca) return { x: va(AF, X1, T.z3, T.z4, fr), carga: 0, inc: 0, anda: 1 - sg(t, T.z4 - 0.1, T.z4) };
  return { x: va(X1, AF, T.saca + 0.08, T.saca + 1.05, ac), carga: 1, inc: suave(sg(t, T.saca, T.saca + 0.16)), anda: sg(t, T.saca + 0.08, T.saca + 0.2) };
}
function poseRuso(t, pa) {
  const cam = camDe(pa);
  if (pa === "Q1") {
    const pr = parado(PARADO_V, t, cam, AC(cam), 0, VC(cam), E_FIRME, 0.5); pr.giro = -0.4; LADO(pr); pr.cel = 1; pr.manoD = [-0.14, 0.24, 0.4]; pr.codoD = [-1, -0.5, -0.1]; const LEE = vm(-0.16, 0.26, -0.2, -0.75), H_ = vm(-0.36, 0.12, -0.7, -0.4), a = suave(sg(t, T.u11 + LEN.u11 * 0.55, T.u11 + LEN.u11 * 0.9)), b = suave(sg(t, T.h12 + LEN.h12 + 0.12, T.h12 + LEN.h12 + 0.24)) * (1 - suave(sg(t, T.u13 - 0.06, T.u13 + 0.1)));
    ponMira(pr, mirarMix(mirarMix(LEE, H_, a), vm(-0.36, 0.13, -0.75, -1), b)); caraE(pr, E_FIRME); return SPKr(parpado(pr, t, T.u13 + LEN.u13 + 0.2), [T.u11, "u11", 0.8], [T.u13, "u13", 0.8]);
  }
  if (pa === "Q3") { const z = zorraEn(t), pr = parado({ x: z.x + 0.56 + 0.17 * z.inc, y: 0, z: BAR.z + 0.02 }, t, cam, AC(cam), 0, VC(cam), E_FIRME, 0.6); pr.giro = -0.95; pr.paso = z.anda * 0.9; pr.pasoVel = 14; pr.zorra = 1; ponMira(pr, mirarMix(vm(0.2, 0.08, -0.1, -0.2), vm(0.05, -0.03, -0.45, 0.1), suave(sg(t, T.w15 + 0.2, T.w15 + 0.5)) * (1 - suave(sg(t, T.saca, T.saca + 0.3))))); caraE(pr, E_FIRME); return SPKr(pr, [T.u16, "u16", 0.85]); }
  return null;
}
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
// la burbuja del teléfono: con una franja navy arriba que dice quién habla (nadie en cuadro es Héctor)
function globoTel(lineas, px, quien = "Súper Héctor", K = 84, minW = 0) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px); const an = Math.max(...lineas.map((l) => med.measureText(l.replace(/[[\]{}]/g, "")).width + (l.includes("[") ? px * 0.5 : 0))), W = Math.round(Math.max(minW, an + px * 1.2, quien === "Súper Héctor" ? 560 : 420)), H = Math.round(lineas.length * px * 1.22 + px * 0.6 + K);
  return crearTarjeta(W, H, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, K); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(56, K / 2, 17, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 52); x.fillText(quien, 92, K / 2 + 3); lineas.forEach((l, i) => textoSel(x, l, w / 2, K + (h - K) / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px)); });
}
GL.r1 = globoTel(["¿Y mis [cajones?]"], 78, "Rubén", 72, 470);
GL.h2 = crearGlobo(["¿Qué", "[cajones?]"], 88);
GL.h3 = crearGlobo(["Vení, [sentate.]"], 82);
GL.r1b = crearGlobo(["¿Y mis", "[cajones?]"], 88);
G2("g4", ["Ni uno, Rubén.", "[Ojo con la mesa.]"], 74, [1]);
GL.w5a = crearGlobo(["¿Viste", "[la barra?]"], 96);
GL.w5 = crearGlobo(["Es [reciclada.]"], 84);
GL.r6 = crearGlobo(["Ya la", "[conocía.]"], 104);
G2("n7", ["Jefe, conseguí", "cajones. [Usados.]"], 72, []);
GL.n7a = crearGlobo(["Jefe, conseguí", "cajones."], 72);
GL.r8 = crearGlobo(["¿A [cuánto?]"], 88);
GL.n9 = crearGlobo(["¡Y ya vienen con", "[tu nombre!]"], 76);
GL.u11 = crearGlobo(["Tenés [doce] cajones."], 68);
GL.h12 = crearGlobo(["Yo cuento [once.]"], 84);
GL.u13 = crearGlobo(["[Parate,] Héctor."], 78);
GL.w14a = crearGlobo(["[¿Veinte?]"], 110);
GL.w14 = crearGlobo(["¿Veinte? [¿Dónde?]"], 82);
GL.w15 = crearGlobo(["¿Te llevás [la barra?]"], 72);
GL.u16 = crearGlobo(["Es [retornable.]"], 86);
GL.h17 = crearGlobo(["Rubén,", "[¿y mi cajón?]"], 78);
GL.r18 = crearGlobo(["[¿Qué]", "cajón?"], 84);
GL.r19 = crearGlobo(["Vení,", "[sentate.]"], 82);
const ROT_ = { plata: crearRotulo([["120 cajones usados", null, 62], ["$ 48.000", ROJO, 148], ["y ya eran de él", null, 66]], 50) };
// ================= CÁMARAS =================
const CAM_S = [SX, VER + 1.95, Z_S + 3.98, SX, VER + 1.24, Z_S, 46];                      // EL ENCUADRE MADRE: la vereda (P1, P1s, Q1)
const CAM_DS = [0, 1.95, -0.6 + 3.98, 0, 1.24, -0.6, 46];                              // el mismo, en el depósito (Q5s)
const CAM_W = [SX - 1.27, VER + 2.25, 4.25, SX - 1.27, VER + 1.2, -1.6, 46];                // se abre para contar los once (Q1)
const CAM_G = [GX, 1.66, 4.75, GX, 1.68, 1.0, 46], CAM_GB = [GX - 0.15, 0.95, 6.0, GX - 0.15, 1.2, 1.5, 46];   // la rotisería: medio, y abajo
const CAM_P3 = [BX - 0.48, 1.68, 2.9, BX - 0.48, 1.76, 1.0, 46];                         // Walter de pecho: la barra no asoma
const CAM_B = [BX + 0.01, 1.55, 8.35, BX + 0.01, 1.42, 1.6, 46];                          // LA BARRA (P3 y Q3)
const CAM_BQ = [BX - 0.02, 1.55, 6.9, BX - 0.02, 1.4, 1.4, 46];                           // Q3: la barra que se va, con el Ruso entero
const CAM_BC = [BX - 0.06, 1.5, 5.6, BX - 0.06, 1.2, 1.4, 46];                          // la última columna
const CAM_BC0 = [BX, 1.55, 6.4, BX, 1.3, 1.4, 46];
const CAM_RB = [BX + 0.28, 1.55, 4.75, BX + 0.28, 1.5, 2.4, 46];                         // Rubén, la barra atrás (P3r)
const CAM_D = [0, 1.66, 3.05, 0, 1.8, -0.6, 46];                                      // EL DEPÓSITO (P4 y Q5)
const CAM_DB = [0.44, 0.6, 1.0, 0.455, 0.37, -0.42, 46], CAM_DA = [0, 1.8, 3.5, 0, 1.3, -0.6, 46];   // abajo, el cajón crema; y abierto, para el pie
const CAM_2W = [BX - 0.46, 1.68, 3.55, BX - 0.46, 1.5, 1.0, 46];                         // Walter y los codos (Q2w)
const CAM_C = [LX, 1.25, 1.55, LX, 0.8, -0.6, 46];                                       // el cierre
const camDe = (pa) => ({ P1: CAM_S, P1s: CAM_S, Q1: CAM_S, P2: CAM_G, P3: CAM_P3, P3r: CAM_RB, P4: CAM_D, Q5: CAM_D, Q5s: CAM_DS, Q2w: CAM_2W, Q3: CAM_BC, C: CAM_C }[pa] ?? CAM_S);
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_S, T.p1s, 0.045)],
  ["P1s", T.p1s, fijo(T.p1s, CAM_S, T.p2, 0.02)],
  ["P2", T.p2, [[T.p2, ...CAM_G], [T.baja2, ...push(CAM_G, 0.02, 0)], [T.baja2 + 0.42, ...CAM_GB], [T.p3, ...push(CAM_GB, 0.02, 0)]]],
  ["P3", T.p3, [[T.p3, ...CAM_P3], [T.retro, ...push(CAM_P3, 0.02, 0)], [T.retro + 0.62, ...CAM_B], [T.p3r, ...push(CAM_B, 0.01, 0)]]],
  ["P3r", T.p3r, fijo(T.p3r, CAM_RB, T.p4, 0.05)],
  ["P4", T.p4, [[T.p4, ...CAM_D], [T.n9, ...push(CAM_D, 0.02, 0)], [T.fing, ...push(CAM_D, 0.02, 0)], [P1, ...push(CAM_D, 0.05, 0)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_S], [T.cuenta - 0.24, ...CAM_S], [T.cuenta + 0.2, ...CAM_W], [T.vuelve, ...push(CAM_W, 0.02, 0)], [T.vuelve + 0.42, ...CAM_S], [T.q1c, ...push(CAM_S, 0.02, 0)]]],
  ["Q1c", T.q1c, "cel"],
  ["Q2", T.q2, "cel"],
  ["Q2w", T.q2w, fijo(T.q2w, CAM_2W, T.q3, 0.03)],
  ["Q3", T.q3, [[T.q3, ...CAM_BQ], [T.w15 + 0.1, ...CAM_BQ], [T.z4 + 0.2, ...CAM_BC], [T.saca + 0.25, ...push(CAM_BC, 0.02, 0)], [T.q3c, BX - 0.3, 1.5, 5.2, BX - 0.3, 1.2, 1.4, 46]]],
  ["Q3c", T.q3c, "cel"],
  ["Q4", T.q4, "cel"],
  ["Q5", T.q5, [[T.q5, ...CAM_D], [T.baja5, ...push(CAM_D, 0.02, 0)], [T.baja5 + 0.42, ...CAM_DB], [T.sube5, ...push(CAM_DB, 0.02, 0)], [T.sube5 + 0.4, ...CAM_DA], [T.q5s, ...push(CAM_DA, 0.03, 0)]]],
  ["Q5s", T.q5s, fijo(T.q5s, CAM_DS, T.c, 0.03)],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.04)],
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
// la mano que toca la pantalla (capa 1, con su luz): sirve para Graciela y para Héctor (la misma piel), con el puño de cada uno
const MANO_L = crearManoToque(PIEL.clara), PUNO = []; { const p = mat(PIEL.clara, 0.55); MANO_L.add(mesh(new THREE.CylinderGeometry(0.043, 0.047, 0.2, 20), p, 0, -0.09, -0.004)); for (const c of [MARCA.cr, 0xdfe6ee]) { const q = new THREE.Group(), m = mat(c, 0.75); q.add(mesh(new THREE.CylinderGeometry(0.062, 0.078, 1.0, 24), m, 0, -0.66, -0.004)); const a = mesh(new THREE.TorusGeometry(0.056, 0.016, 10, 28), m, 0, -0.17, -0.004); a.rotation.x = Math.PI / 2; q.add(a); MANO_L.add(q); PUNO.push(q); } camera.add(MANO_L); MANO_L.traverse((o) => { if (o.isMesh) { o.layers.set(1); o.castShadow = o.receiveShadow = false; } }); }
{ const h = new THREE.HemisphereLight(0xfdfbf4, 0xa39a88, 2.3), d = new THREE.DirectionalLight(0xfff6ea, 1.3); d.position.set(-0.5, 1, 1.5); camera.add(d, d.target); d.target.position.set(0, 0, -1); scene.add(h); h.layers.set(1); d.layers.set(1); }
const pegar = (o, cy = 960, cx = 540) => { const k = halfK(); o.position.set((cx - 540) * k, (960 - cy) * k, -1); o.scale.setScalar(k); };
const FONDO = { dep: 0xcfd6de, cal: 0xdfe9f0, gra: 0xe9eef0, bar: 0xe3ebe6 };
const SUELTOS = [EXHI, FRUTA, ASIENTO, LIBRE, MESA, TIESTO_G, TABLA, MACETA, ZORRA, PAREDC, PILAN, CREMA, CREMA2, CEL_U, CEL_W, CEL_L, SOS_U, SOS_W, mate, MANO_L, ...COLS, ...BANQ, ...NUMS];
const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); per.raiz.updateMatrixWorld(true); } return pr; };
const cabW = (per, y = 0.27) => per.cabeza.localToWorld(V3(0, y, 0));
// la palma abierta en el lugar de la mano: dir = hacia dónde van los dedos; pal = hacia dónde mira la palma
function palma(k, per, i, dir, pal, e = 1.1) { const o = PALMAS[k]; o.visible = true; o.scale.set((k[1] === "I" ? -1 : 1) * e, e, e); per.brazos[i].mano.visible = false; const f = per.brazos[i].mano; f.updateWorldMatrix(true, false); o.position.copy(f.getWorldPosition(V3(0, 0, 0))); orientar(o, dir, pal); o.updateMatrixWorld(true); return o; }
const enMundo = (per, x, y, z) => V3(x, y, z).transformDirection(per.cuerpo.matrixWorld);

// el mate apoyado en la mano (l = I / D); cuando se pasa, queda entre las dos manos
function ponerMate(per, l, e = 1.2) { const s = l === "I" ? -1 : 1, g = per.raiz.rotation.y; mate.visible = true; mate.scale.setScalar(e); mate.position.copy(manoPos(per, l === "I" ? 0 : 1)).add(V3(s * 0.085 * Math.cos(g), -0.055, 0.03)); mate.rotation.set(0, s > 0 ? 0 : Math.PI, 0); }
// los dos sentados: `da` (mano l1) le pasa el mate a `rec` (mano l2)
function pase(da, pd, l1, rec, pr, l2, M) { const s = l1 === "I" ? -1 : 1; pasaMate(pd, l1, M, da, s, pd.da); da.poner(pd); pasaMate(pr, l2, M, rec, -s, pr.rec); rec.poner(pr); mate.visible = true; mate.scale.setScalar(1.2); mate.position.copy(manoPos(da, l1 === "I" ? 0 : 1)).add(V3(-s * 0.1, -0.06, 0.02)); mate.rotation.set(0, s > 0 ? Math.PI : 0, 0); }
// la patadita: la pierna de adentro (I = Héctor, D = Rubén)
const patear = (pr, l, k) => { pr.monta[l] = [pr.monta[l][0] + 0.18 * k, pr.monta[l][1], pr.monta[l][2] + 0.25 * k, 0.55 * k]; return pr; };
const mirarCam = (o, px) => { const v = o.getWorldPosition(V3(0, 0, 0)).sub(camera.position), z = -v.clone().applyQuaternion(camera.quaternion.clone().invert()).z; o.scale.setScalar(px * z * halfK()); o.quaternion.copy(camera.quaternion); };
// un celular en la mano, con la palma atrás
function ponerCel(per, i, CEL_, SOS, mira, e = 1.5) { const m = manoPos(per, i); CEL_.visible = true; CEL_.scale.setScalar(e); CEL_.position.copy(m).add(V3(0, 0.1, 0.03)); CEL_.lookAt(mira); CEL_.updateMatrixWorld(true); SOS.visible = true; SOS.scale.set(Math.sign(SOS.scale.x) * e * 0.9, e * 0.9, e * 0.9); SOS.position.copy(CEL_.localToWorld(V3(0, -0.035, 0))); SOS.quaternion.copy(CEL_.quaternion); per.brazos[i].mano.visible = false; }
// ---- la vereda del súper ----
function enVereda(t, pa) {
  for (const h of hojasSuper) h.rotation.y = 0; cartelSuper.visible = false; EXHI.visible = FRUTA.visible = ASIENTO.visible = LIBRE.visible = true; ASIENTO.pon(0, AS_V.x, AS_V.y, AS_V.z, 0.0).listo();
  const q = pa === "Q1", u = t > T.pie + 0.18 ? 1 : Math.sin(Math.PI * sg(t, T.pie - 0.06, T.pie + 0.42)); if (q) LIBRE.pon(0, SX - 1.56, VER, -0.45, 0.1).listo(); else if (pa === "P1s") LIBRE.pon(0, AS_V2.x, VER, AS_V2.z, 0).listo(); else LIBRE.pon(0, lerp(SX + 0.285, AS_V2.x, u), VER, Z_S + 0.02, lerp(0.07, -0.03, u)).listo();
  const ph = poseHector(t, pa), pr = q ? null : poseRuben(t, pa), pu = q ? poseRuso(t, pa) : null;
  if (ph.patea > 0) patear(ph, "I", ph.patea); ponerP(hector, ph); if (pr) ponerP(ruben, pr);
  if (pa === "P1") ponerMate(hector, "I"); if (pa === "P1s") pase(hector, ph, "I", ruben, pr, "D", V3(SX + 0.02, VER + 0.72, Z_S + 0.42));
  if (pu) { ponerP(ruso, pu); ponerCel(ruso, 1, CEL_U, SOS_U, cabW(ruso).lerp(camera.position, 0.15)); }
  if (q && !LIMPIO) {
    const sale = 1 - suave(sg(t, T.vuelve - 0.12, T.vuelve)); for (let i = 0; i < 11; i++) { const e = bk(sg(t, T.cuenta + i * T.pn, T.cuenta + i * T.pn + 0.16)) * sale, m = NUMS[i]; if (e < 0.25) continue; m.visible = true; const p = i < 10 ? EXH[i] : [SX - 1.56, VER, -0.45]; m.position.set(p[0] - KJ.W / 2 + 0.06, p[1] + KJ.H - 0.05, p[2] + KJ.D / 2 + 0.02); mirarCam(m, 108 * e); }
    const e = bk(sg(t, T.doce, T.doce + 0.2)); if (e > 0.25) { const m = NUMS[11]; m.visible = true; m.position.set(AS_V.x + 0.52, VER + 0.5, AS_V.z + 0.25); mirarCam(m, 300 * e); }
  }
}
// ---- la rotisería ----
function enRotis(t, pa) {
  // (r1) la tabla está suelta: se hunde del lado de Rubén (~5°), rebota y queda apenas torcida; la fuente se corre y la empanada de arriba se cae
  const m = t - T.mueve, ang = m <= 0 ? 0 : -0.088 * (m < 0.09 ? suave(m / 0.09) : Math.exp(-(m - 0.09) * 3.2) * (0.55 + 0.45 * Math.cos((m - 0.09) * 15))) - 0.012 * suave(sg(m, 0.1, 0.6)), px = 0.24, py = 2 * KJ.H;
  MESA.visible = TIESTO_G.visible = true; MESA.position.set(MES.x, 0, MES.z); TAPA.rotation.z = ang; TAPA.position.set(px - (px * Math.cos(ang) - py * Math.sin(ang)), py - (px * Math.sin(ang) + py * Math.cos(ang)), 0);
  { const { fu, e } = TAPA.userData, c = suave(sg(m, 0.04, 0.3)), k = sg(m, 0.06, 0.42); fu.position.x = -0.2 + 0.09 * c; e.position.set(fu.position.x + 0.24 * suave(k), MES.top + 0.022 + lerp(0.085, 0.034, k * k) + 0.05 * Math.sin(Math.PI * k) * (1 - k), 0.02 + 0.13 * k); e.rotation.z = -Math.PI * suave(k); }
  const pg = ponerP(graciela, poseGraciela(t, pa)), pr = ponerP(ruben, poseRuben(t, pa));
  { TAPA.updateMatrixWorld(true); const w = TAPA.localToWorld(V3(0.43, MES.top + 0.055, -0.1)), q = aCuerpo(ruben, w), a = pr.apoya, sube = suave(sg(a, 0, 0.5)), va = suave(sg(a, 0.3, 0.85)), cae = suave(sg(a, 0.72, 1)); pr.manoI = [lerp(0.29, q[0], va), lerp(lerp(-0.02, q[1] + 0.2, sube), q[1], cae), lerp(0.12, q[2], va)]; pr.codoI = [1, -0.1, -0.4]; ruben.poner(pr); if (a > 0.6) palma("rI", ruben, 0, V3(-0.12, lerp(0.5, -0.1, cae), 1), V3(0, -1, lerp(0.5, -0.1, cae)), 1.05); }
  { const q = aCuerpo(graciela, V3(GX - 0.62, 0.92, 1.2)), r = aCuerpo(graciela, V3(MES.x - 0.08, MES.top + 0.24, MES.z + 0.12)); pg.manoD = lerpV([-0.27, 0.05, 0.14], q, pg.planta); pg.codoD = [-1, -0.3, -0.2]; pg.manoI = lerpV([0.27, 0.05, 0.14], r, pg.avisa); pg.codoI = [1, -0.5, -0.2]; graciela.poner(pg); if (pg.avisa > 0.4) palma("gI", graciela, 0, V3(0.35, 0.25, 0.9), V3(0, -1, 0.3), 1.0); }
}
// ---- el bar ----
function acodar(per, pr, dx = 0) {   // los antebrazos sobre la barra; 1 = solo el izquierdo de la pantalla (D) sobre la última columna; 3 = con el celular
  pr.alza ??= 0; const top = pr.acoda === 1 ? BAR.top : BAR.top + 0.045, y = top + 0.062, z = BAR.z - 0.05; per.poner({ ...pr });
  const I = aCuerpo(per, V3(WAL.x + dx + 0.1, y + 0.01, z + 0.05)), D = aCuerpo(per, V3(WAL.x + dx - 0.1, y + (pr.acoda === 1 ? pr.alza : 0.05), z + 0.02)); pr.codoI = [0.9, -0.25, 0.25]; pr.codoD = [-0.9, -0.25, 0.25];
  if (pr.acoda === 1) { pr.manoD = D; pr.manoI = [0.2, 0.02, -0.16]; pr.codoI = [1, -0.3, -0.5]; } else { pr.manoI = I; pr.manoD = D; } if (pr.acoda === 3) { pr.manoI = [0.13, 0.34, 0.36]; pr.codoI = [0.8, -0.8, 0.3]; } per.poner(pr); return pr;
}
function enBar(t, pa) {
  const q3 = pa === "Q3", queda = (!q3 ? [0, 1, 2, 3, 4] : [1, 2]).filter((i) => !(q3 && ((i === 2 && t >= T.z2) || (i === 1 && t >= T.saca)))); COLS.forEach((c, i) => (c.visible = queda.includes(i)));
  // la tabla: sobre la barra; en Q3, parada en el umbral y recostada contra el dintel (r1)
  TABLA.visible = true; if (!q3) { TABLA.position.set(BX, BAR.top + 0.0225, BAR.z); TABLA.rotation.set(0, 0, 0); } else { const L = TABLA.userData.L, in_ = 0.25; TABLA.position.set(BX - 1.3, UMB + (L / 2) * Math.cos(in_), 0.92 - (L / 2) * Math.sin(in_)); TABLA.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V3(0, Math.cos(in_), -Math.sin(in_)), V3(0, Math.sin(in_), Math.cos(in_)), V3(1, 0, 0))); }
  BANQ.forEach((b) => (b.visible = !q3)); MACETA.visible = !q3; MACETA.position.set(BX + BAR.x[0] - 0.02, BAR.top + 0.045, BAR.z); MACETA.scale.setScalar(1);
  if (pa === "P3r") { ponerP(ruben, poseRuben(t, pa)); const w = poseWalter(t, "P3"); w.x += 0.2; ponerP(walter, w); acodar(walter, w, 0.2); return; }
  const pw = poseWalter(t, pa); if (q3) pw.alza = 0.13 * suave(sg(t, T.saca - 0.06, T.saca + 0.1)); ponerP(walter, pw); acodar(walter, pw); if (pa === "Q2w") ponerCel(walter, 0, CEL_W, SOS_W, cabW(walter).lerp(camera.position, 0.2), 1.45);
  if (pa === "P3" && t > T.retro - 0.05) ponerP(ruben, poseRuben(t, pa));
  if (q3) { const z = zorraEn(t), pu = ponerP(ruso, poseRuso(t, pa)); ZORRA.visible = true; PILA_Z.visible = !!z.carga; ZORRA.position.set(z.x, 0, BAR.z); ZORRA.rotation.set(0, 0, -0.16 * z.inc); ZORRA.updateMatrixWorld(true); const h = (s) => ZORRA.localToWorld(V3(0.13, 1.1, s * 0.11));
    for (let n = 0; n < 2; n++) { for (const [i, sg_] of [[0, 1], [1, -1]]) { const w = h(sg_), f = n ? ruso.brazos[i].mano.localToWorld(V3(0, -0.07, 0.02)).sub(ruso.brazos[i].mano.getWorldPosition(V3(0, 0, 0))) : V3(0, 0, 0); pu[i ? "manoD" : "manoI"] = aCuerpo(ruso, w.sub(f)); } pu.codoI = [0.7, -0.9, -0.1]; pu.codoD = [-0.7, -0.9, -0.1]; ruso.poner(pu); ruso.raiz.updateMatrixWorld(true); } }   // (r1) el puño cierra SOBRE el travesaño, también con la zorra inclinada
}
// ---- el depósito ----
function enDeposito(t, pa) {
  const Q = pa !== "P4"; ponerPared(Q ? () => 1 : (k) => giroFila(t, k));
  CREMA.visible = Q && (pa !== "Q5" || t > T.baja5 - 0.02); CREMA.pon(0, AS_D.x, 0, AS_D.z, 0).listo(); const pr = poseRuben(t, pa);
  if (pa === "P4") { const pn = poseNico(t, pa); ponerP(ruben, pr); ponerMate(ruben, "D"); ponerP(nico, pn); PILAN.visible = true; const g = eio(sg(t, T.gira1, T.gira1 + 0.34)); const g1 = giroFila(t, 1), g0 = giroFila(t, 0); PILAN.pon(0, PIL.x, 0, PIL.z, Math.PI * (1 - g0) + 0.05).pon(1, PIL.x, KJ.H, PIL.z, Math.PI * (1 - g1) - 0.06).pon(2, PIL.x, 2 * KJ.H, PIL.z, Math.PI * (1 - g) + 0.04).listo();
    const w = aCuerpo(nico, V3(PIL.x - 0.02, 3 * KJ.H + 0.075, PIL.z - 0.08)); pn.manoD = lerpV([-0.29, -0.04, 0.07], w, pn.palma); pn.codoD = [-0.55, 0.5, -0.5]; nico.poner(pn); if (pn.palma > 0.6) palma("nD", nico, 1, V3(0.3 - 0.9 * Math.sin(g * Math.PI), -0.08, 1), V3(0, -1, 0), 1.1); return; }
  if (pa === "Q5") { const ph = poseHector(t, pa); if (pr.patea > 0) patear(pr, "D", pr.patea); ponerP(ruben, pr); ponerMate(ruben, "D"); ponerP(hector, ph); const u = t > T.pie5 + 0.15 ? 1 : Math.sin(Math.PI * sg(t, T.pie5 - 0.1, T.pie5 + 0.4)); CREMA2.visible = t > T.baja5 + 0.2; CREMA2.pon(0, lerp(-0.285, AS_D2.x, u), 0, AS_D2.z + 0.02, lerp(-0.07, 0.03, u)).listo(); return; }
  if (pa === "Q5s") { const ph = poseHector(t, pa); ponerP(ruben, pr); ponerP(hector, ph); CREMA2.visible = true; CREMA2.pon(0, AS_D2.x, 0, AS_D2.z, 0).listo(); pase(ruben, pr, "D", hector, ph, "I", V3(-0.02, 0.72, AS_D.z + 0.42)); return; }
  ponerP(ruben, pr);
}
const LUGAR = { cal: enVereda, gra: enRotis, bar: enBar, dep: enDeposito };
const lugarDe = (pa) => (["P1", "P1s", "Q1"].includes(pa) ? "cal" : pa === "P2" ? "gra" : ["P3", "P3r", "Q2w", "Q3"].includes(pa) ? "bar" : "dep");
function verLugar(l) { DEP.visible = l === "dep"; BARL.visible = l === "bar"; CAL.visible = l === "cal"; GRAL.visible = l === "gra"; ponerLuces(l); scene.background.setHex(FONDO[l]); }
const limpiar = () => { for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; } for (const k in PALMAS) PALMAS[k].visible = false; for (const o of SUELTOS) o.visible = false; };
const pasada3D = (cam) => { for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(cam.position); renderer.render(scene, cam); };
// la mano en la pantalla: la yema en (px, py) de la pantalla; s = 0 afuera, 1 apoyada
function tocar(px, py, s, quien) { if (s < 0.01) return; const z = 0.8, k = halfK() * z, e = 1.0; MANO_L.visible = true; PUNO.forEach((p, i) => (p.visible = i === quien)); MANO_L.scale.setScalar(e); MANO_L.rotation.set(-0.25, 0, 0.5); const pt = MANO_L.userData.punta.clone().multiplyScalar(e).applyEuler(MANO_L.rotation); MANO_L.position.set((px - 540 + 260 * (1 - s)) * k - pt.x, (960 - py - 1150 * (1 - s)) * k - pt.y, -z - pt.z); }
function pantallas(t, pa) {
  if (pa === "Q1c") { ponerPant(CELU, true); dibujarTenes(sg(t, T.q1c, T.q1c + 0.2), sg(t, T.toc1, T.toc1 + 0.4), pu(sg(t, T.toc1, T.toc1 + 0.34))); const s = eio(sg(t, T.toc1 - 0.38, T.toc1 - 0.02)) * (1 - eio(sg(t, T.toc1 + 0.1, T.toc1 + 0.34))); if (s > 0.01) tocar(OX + CE * 560, OY + CE * 1600, s, 0); }
  if (pa === "Q2") { ponerPant(CELU, true); dibujarAviso(sg(t, T.aviso, T.aviso + 0.2), sg(t, T.q2 + 0.46, T.q2 + 0.66)); if (t < T.aviso + 0.3) CELU.position.x += Math.sin(t * 90) * 5 * halfK() * (1 - sg(t, T.aviso, T.aviso + 0.3)); }
  if (pa === "Q3c") { ponerPant(CELU, true); dibujarEntrega(sg(t, T.q3c + 0.2, T.q3c + 0.4)); }
  if (pa === "Q4") { ponerPant(CELU, true); dibujarSemana(sg(t, T.q4, T.q4 + 0.4), sg(t, T.cero, T.cero + 0.2)); CELU.scale.multiplyScalar(1 + 0.03 * sg(t, T.q4, T.q5)); }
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
  const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
  const habla = (k, per, t0, { sobre = 60, dual = false, minY = 390, dx = 0, hasta = 99, maxY = 1860, ya = false, gl = k, desde = 0 } = {}) => {
    if ((t < t0 + desde - 0.04 && !ya) || t >= hasta) return; let g = GL[gl], e = ya && t < t0 + 0.2 ? 1 : ent(t0 + desde - 0.04); if (dual) { const tc = t0 + CORTE[k]; if (t < tc) g = GL[k + "a"]; else e = 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18)); }
    hablar(g, per, e, 1, dx, minY, maxY, sobre);
  };
  if (pa === "P1") { habla("r1", ruben, T.r1, { hasta: T.h2 - 0.04, ya: true, minY: 450, sobre: 24 }); habla("h2", hector, T.h2, { hasta: T.h3 - 0.3 }); habla("h3", hector, T.h3); }
  if (pa === "P2") { habla("r1b", ruben, T.r1b, { hasta: T.mueve + 0.06 }); habla("g4", graciela, T.g4, { dual: true, hasta: T.baja2 + 0.06 }); }
  if (pa === "P3") { habla("w5", walter, T.w5, { gl: "w5a", hasta: T.w5 + CORTE.w5 - 0.04 }); habla("w5", walter, T.w5, { desde: CORTE.w5 }); }
  if (pa === "P3r") habla("r6", ruben, T.r6);
  if (pa === "P4") { habla("n7", nico, T.n7, { dual: true, hasta: T.r8 - 0.04 }); habla("r8", ruben, T.r8, { dx: 90, sobre: 90, hasta: T.n9 - 0.04 }); habla("n9", nico, T.n9, { hasta: T.filas + 0.12 }); rot("plata", T.plata, 400); }
  if (pa === "Q1") { habla("u11", ruso, T.u11, { hasta: T.cuenta - 0.24 }); habla("h12", hector, T.h12, { hasta: T.vuelve + 0.1 }); habla("u13", ruso, T.u13, { hasta: T.doce + 0.3 }); }
  if (pa === "Q2w") habla("w14", walter, T.w14, { dual: true });
  if (pa === "Q3") { habla("w15", walter, T.w15, { hasta: T.u16 - 0.04 }); habla("u16", ruso, T.u16, { hasta: T.saca + 0.58 }); }
  if (pa === "Q5") { habla("h17", hector, T.h17, { hasta: T.r18 - 0.04 }); habla("r18", ruben, T.r18, { dx: 60, hasta: T.baja5 + 0.1 }); habla("r19", ruben, T.r19, { dx: 70 }); }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); renderer.getContext().finish(); return { plano: planoActual, avisos: AVISOS.slice(), dibujos: renderer.info.render.calls, ms: Math.round(performance.now() - a) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
