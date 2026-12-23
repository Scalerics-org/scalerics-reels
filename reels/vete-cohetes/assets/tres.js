import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, CARA, BRAZOS, MARCA, PIEL, PELO, poseEn, pegarACamara, crearCelular, crearTablet, crearMate, crearReloj, crearLapicera } from "./personajes.js";
import { crearPerro, PERROS } from "./perro.js";
import { T, DUR, P1, P2, ENV, LEN, LIMPIO, VER } from "./tiempos3d.js";
await Promise.all(["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"')));

// ---------- utilidades ----------
const D2R = Math.PI / 180;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sg = (t, a, b) => cl((t - a) / (b - a));
const eo = (x) => 1 - Math.pow(1 - x, 3);
const ei = (x) => x * x * x;
const eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const bk = (x) => { const c1 = 1.7, c3 = c1 + 1; return x <= 0 ? 0 : x >= 1 ? 1 : 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const lerp = (a, b, x) => a + (b - a) * x;
const r2 = (n) => Math.round(n * 100) / 100;
const en = (t, a, b) => t >= a && t < b;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const plata = (n) => "$ " + Math.round(n).toLocaleString("es-UY").replace(/,/g, ".");

// ---------- render ----------
const canvas = document.getElementById("tres");
const renderer = new THREE.WebGLRenderer({ canvas, alpha: false, antialias: true, preserveDrawingBuffer: true, powerPreference: "high-performance" });
renderer.setPixelRatio(1);
renderer.setSize(1080, 1920, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b1220);
const camera = new THREE.PerspectiveCamera(50, 1080 / 1920, 0.03, 140);
camera.layers.enable(1);
scene.add(camera);

function entorno() {
  const env = new THREE.Scene();
  env.background = new THREE.Color(0x6a6a66);
  const tira = (w, h, x, y, z, ry, c, k) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.rotation.y = ry; env.add(m);
  };
  tira(10, 1.2, 0, 7, 0, 0, 0xf4f6f2, 1.4);
  tira(4, 6, 0, 2, -6, 0, 0xf6f6ee, 1.3);
  tira(1.4, 8, -4, 1, 6, 0, 0xe8eeff, 0.6);
  const pm = new THREE.PMREMGenerator(renderer);
  const rt = pm.fromScene(env, 0.035);
  pm.dispose();
  return rt.texture;
}
scene.environment = entorno();
scene.environmentIntensity = 0.5;

// ---------- paleta y materiales ----------
const C = { navy: 0x0b1220, navy2: 0x16243d, navy3: 0x1f3254, edge: 0x2c4268, cr: 0xefeee5, cr2: 0xd9d7c9, cr3: 0xb4b2a3, g: 0x5ce611, gd: 0x3fa60a, gp: 0xcfeebc, red: 0xc7655b, blanco: 0xf8f7f2, metal: 0xc4c8cf };
const mat = (color, rough = 0.6, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, ...extra });
const M = {
  navy: mat(C.navy, 0.5), navy2: mat(C.navy2, 0.75), navy3: mat(C.navy3, 0.6), edge: mat(C.edge, 0.6),
  cr: mat(C.cr, 0.75), cr2: mat(C.cr2, 0.75), cr3: mat(C.cr3, 0.6), g: mat(C.g, 0.5), gd: mat(C.gd, 0.5), red: mat(C.red, 0.55),
  blanco: mat(C.blanco, 0.85), metal: mat(C.metal, 0.3, { metalness: 0.5 }), acero: mat(0x8f969f, 0.35, { metalness: 0.6 }), goma: mat(0x23262c, 0.85),
  madera: mat(0xb98d5e, 0.8), pared: mat(0xece9dc, 0.92), asfalto: mat(0x50545c, 0.95), hormigon: mat(0xd9d7c9, 0.85),
  paragolpe: mat(0x3a3f4a, 0.6),
};
const rbox = (w, h, d, r = 0.03, seg = 3) => new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001));
const mesh = (g, m, x = 0, y = 0, z = 0, sx, sy = sx, sz = sx) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); if (sx !== undefined) o.scale.set(sx, sy, sz); o.castShadow = true; o.receiveShadow = true; return o; };
const caja = (w, h, d, m, x, y, z, r = 0.02) => mesh(rbox(w, h, d, r, 2), m, x, y, z);
const lienzo = (w, h, dibujo) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d");
  dibujo(x, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData = { c, x }; return t;
};
const F = (w, s) => `${w} ${s}px "Lexend", sans-serif`;
const CAV = (s) => `700 ${s}px "Caveat", cursive`;
const ajustar = (x, txt, peso, px, ancho) => { let s = px; x.font = F(peso, s); while (x.measureText(txt).width > ancho && s > 10) { s -= 2; x.font = F(peso, s); } return s; };
const plano = (w, h, tex, x = 0, y = 0, z = 0, basic = false) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), basic ? new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }) : new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 })); m.position.set(x, y, z); m.receiveShadow = true; return m; };
const sombras = (g) => { g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
let semilla = 7;
const az = () => ((semilla = (semilla * 16807) % 2147483647) / 2147483647);
const rr = (x, X, Y, W, H, R) => { x.beginPath(); x.roundRect(X, Y, W, H, R); x.fill(); };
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


// ---------- luces: el tubo del techo (luz fría pareja desde arriba), el cielo, relleno desde adelante ----------
const sol = new THREE.DirectionalLight(0xf6f8ff, 1.35);
sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -0.0006; sol.shadow.radius = 4;
Object.assign(sol.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 0.5, far: 20 });
scene.add(sol, sol.target);
const cielo = new THREE.HemisphereLight(0xf8faf8, 0x8a8a80, 1.85); scene.add(cielo);
const relleno = new THREE.DirectionalLight(0xf4f6ff, 0.75); relleno.position.set(1, 3, 9); relleno.target.position.set(0, 1, 0); scene.add(relleno, relleno.target);
const rim = new THREE.DirectionalLight(0xffffff, 0.35); rim.position.set(-3, 5, -8); scene.add(rim);
function ponerSol(cx, cz) { sol.position.set(cx + 1.2, 6.5, cz + 2.2); sol.target.position.set(cx, 0.5, cz); sol.target.updateMatrixWorld(); }
const _up = V3(0, 1, 0);
function entre(m, a, b, r) { const d = b.clone().sub(a); const L = Math.max(1e-4, d.length()); m.position.copy(a); m.quaternion.setFromUnitVectors(_up, d.normalize()); m.scale.set(r, L, r); }
function avatar(x, cv, cx, cy, r) {
  x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.closePath(); x.clip(); x.drawImage(cv, cx - r, cy - r, 2 * r, 2 * r); x.restore();
  x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
}
const tilde = (x, cx, cy, s, color = "#0b1220", lw = null) => { x.strokeStyle = color; x.lineWidth = lw ?? s * 0.28; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - s * 0.5, cy); x.lineTo(cx - s * 0.12, cy + s * 0.38); x.lineTo(cx + s * 0.55, cy - s * 0.42); x.stroke(); };
// texto partido en renglones que entran en `ancho`
function renglones(x, txt, ancho) { const ws = txt.split(" "), out = []; let l = ""; for (const w of ws) { const p = l ? l + " " + w : w; if (x.measureText(p).width > ancho && l) { out.push(l); l = w; } else l = p; } if (l) out.push(l); return out; }
// =====================================================================================================
// TARJETAS PEGADAS A LA CÁMARA (en píxeles de pantalla): globos de diálogo, audios, chats, rótulos
// =====================================================================================================
const PXK = 1000;
// una tarjeta: cuerpo con borde navy de 8 px y sombra dura; contenido en canvas (W x H px); cola opcional
function crearTarjeta(Wg, H, dibujo, { fondo = "#efeee5", borde = C.navy, sombraC = 0x050a14 } = {}) {
  const tex = lienzo(Wg * 2, H * 2, (x, w, h) => { x.fillStyle = fondo; x.fillRect(0, 0, w, h); x.save(); x.scale(2, 2); dibujo(x, Wg, H); x.restore(); });
  const g = new THREE.Group();
  const bordeM = new THREE.MeshBasicMaterial({ color: borde });
  const cuerpoM = new THREE.MeshBasicMaterial({ color: new THREE.Color(fondo) });
  const sombraM = new THREE.MeshBasicMaterial({ color: sombraC });
  const w = Wg / PXK, h = H / PXK, R = Math.min(h / 2, 40 / PXK), B = 8 / PXK;
  const sombra = new THREE.Mesh(rbox(w + 2 * B, h + 2 * B, 0.02, R + B, 4), sombraM); sombra.position.set(12 / PXK, -14 / PXK, -0.016); g.add(sombra);
  const bord = new THREE.Mesh(rbox(w + 2 * B, h + 2 * B, 0.02, R + B, 4), bordeM); bord.position.z = -0.012; g.add(bord);
  const caja2 = new THREE.Mesh(rbox(w, h, 0.03, R, 4), [cuerpoM, cuerpoM, cuerpoM, cuerpoM, new THREE.MeshBasicMaterial({ map: tex }), cuerpoM]); g.add(caja2);
  const colaG = new THREE.Group(); g.add(colaG);
  const tri = (ancho, largo) => { const s = new THREE.Shape(); s.moveTo(-ancho / 2, 0); s.lineTo(ancho / 2, 0); s.lineTo(0, -largo); s.closePath(); return new THREE.ShapeGeometry(s); };
  const cs = new THREE.Mesh(tri(80 / PXK, 104 / PXK), sombraM); cs.position.set(12 / PXK, -8 / PXK, -0.017); colaG.add(cs);
  const cb = new THREE.Mesh(tri(80 / PXK, 104 / PXK), bordeM); cb.position.z = -0.013; cb.position.y = 6 / PXK; colaG.add(cb);
  const cc = new THREE.Mesh(tri(54 / PXK, 78 / PXK), cuerpoM); cc.position.z = 0.016; cc.position.y = 4 / PXK; colaG.add(cc);
  sombra.userData.orden = 0; cs.userData.orden = 0; bord.userData.orden = 1; cb.userData.orden = 2; cc.userData.orden = 3; caja2.userData.orden = 4;
  g.userData = { W: Wg, H, cola: colaG, tex, dibujo, fondo };
  return pegarACamara(g, camera, 40);
}
function redibujar(g, dibujo) { const { tex, W, H, fondo } = g.userData; const x = tex.userData.x; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = fondo; x.fillRect(0, 0, W * 2, H * 2); x.save(); x.scale(2, 2); dibujo(x, W, H); x.restore(); tex.needsUpdate = true; }
// texto con la palabra [clave] en el recuadro verde de selección
function textoSel(x, l, cx, y, px, tinta = "#0b1220", ver = Infinity) {
  const limpio = (s) => s.replace(/[[\]]/g, "");
  x.font = F(800, px); x.textBaseline = "middle"; x.textAlign = "left";
  // (r1 11:11) cada palabra es una parte, así se puede revelar el remate palabra por palabra sin mover nada
  const partes = l.split(/(\[[^\]]+\])/).filter(Boolean).flatMap((p) => (p.startsWith("[") ? [p] : p.split(/(?<= )/)));
  const anchos = partes.map((p) => x.measureText(limpio(p)).width + (p.startsWith("[") ? px * 0.5 : 0));
  let xx = cx - anchos.reduce((a, b) => a + b, 0) / 2;
  partes.forEach((p, k) => {
    if (k >= ver) return;
    if (p.startsWith("[")) { x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = px * 0.1; x.beginPath(); x.roundRect(xx + px * 0.05, y - px * 0.62, anchos[k] - px * 0.1, px * 1.24, px * 0.12); x.fill(); x.stroke(); x.fillStyle = tinta; x.fillText(limpio(p), xx + px * 0.25, y + px * 0.04); }
    else { x.fillStyle = tinta; x.fillText(p, xx, y + px * 0.04); }
    xx += anchos[k];
  });
}
// globo de diálogo (texto grande), con cabecera opcional (avatar + nombre)
function crearGlobo(lineas, px = 80, { cab = null } = {}) {
  const g = crearGloboV(lineas, px, { cab });
  g.userData.lineas = lineas; g.userData.px = px; g.userData.cab = cab; g.userData.ver = -1;
  return g;
}
// cuántas palabras se ven en total (las de las líneas de arriba primero); redibuja solo si cambia
function verGlobo(g, n) {
  if (g.userData.ver === n) return; g.userData.ver = n;
  const { lineas, px } = g.userData;
  redibujar(g, (x, w, h) => { let resto = n; lineas.forEach((l, i) => { const c = l.split(/(\[[^\]]+\])/).filter(Boolean).flatMap((p) => (p.startsWith("[") ? [p] : p.split(/(?<= )/))).length; textoSel(x, l, w / 2, (h - 0) / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px, "#0b1220", resto); resto -= c; }); });
}
function crearGloboV(lineas, px = 80, { cab = null } = {}) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px);
  const limpio = (l) => l.replace(/[[\]]/g, "");
  const cabH = cab ? Math.round(px * 1.25) : 0, cabF = Math.max(Math.round(px * 0.62), 42);
  med.font = F(700, cabF); const anchoCab = cab ? med.measureText(cab.nombre).width + px * 1.3 : 0; med.font = F(800, px);
  const anchoT = Math.max(anchoCab, ...lineas.map((l) => med.measureText(limpio(l)).width + (l.includes("[") ? px * 0.5 : 0)));
  const Wg = Math.round(anchoT + px * 1.2), H = Math.round(lineas.length * px * 1.22 + px * 0.75 + cabH);
  return crearTarjeta(Wg, H, (x, w, h) => {
    if (cab) { const r = px * 0.48, cy = px * 0.2 + r, cx = px * 0.25 + r; avatar(x, cab.cv, cx, cy, r); x.fillStyle = "#1f3254"; x.font = F(700, cabF); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(cab.nombre, cx + r + px * 0.25, cy + 2); }
    lineas.forEach((l, i) => textoSel(x, l, w / 2, cabH + (h - cabH) / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px));
  });
}
// el rótulo con línea guía: caja navy, texto crema (o rojo apagado)
function crearRotulo(lineas, px = 50) {
  const med = document.createElement("canvas").getContext("2d");
  const ancho = Math.max(...lineas.map(([l, , p]) => { med.font = F(800, p ?? px); return med.measureText(l).width; }));
  const H = Math.round(lineas.reduce((a, [, , p]) => a + (p ?? px) * 1.25, 0) + px * 0.6), Wg = Math.round(ancho + px * 1.0);
  return crearTarjeta(Wg, H, (x, w, h) => {
    let y = px * 0.3; x.textAlign = "center"; x.textBaseline = "middle";
    for (const [l, color, p] of lineas) { const q = p ?? px; x.font = F(800, q); x.fillStyle = color ?? "#efeee5"; x.fillText(l, w / 2, y + q * 0.62); y += q * 1.25; }
  }, { fondo: "#16243d", borde: C.cr });
}
// la línea guía (un plano fino crema con borde navy) y el punto en el objetivo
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
  const Wv = Wg * Math.min(1, s);   // (qa4) el ancho a la escala pedida (para una burbuja más chica)
  cx = Wv + 120 > 1080 ? 540 : cl(cx, Wv / 2 + 50, 1030 - Wv / 2);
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
// (r4) REGLA DE BURBUJAS (todas): la burbuja va arriba del que habla, con su borde de abajo ~100 px sobre la coronilla
// (≥ 40 px de aire) y la cola termina en el pelo, nunca en la cara. Si no entra (o el que habla queda cortado por el
// borde), se anota en AVISOS (prev.mjs lo imprime): ahí hay que abrir la cámara de ese plano.
const AVISOS = [];
const coronillaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.6, 0))); };
function hablar(g, per, s, orden = 1, dx = 0, dy = 0) {
  const [hx, hy] = coronillaPx(per), [mx, my] = bocaPx(per);
  const { W: Wg, H } = g.userData;
  const cy = hy - 100 - H / 2 + dy;
  if (cy - H / 2 < 250) AVISOS.push(`burbuja de ${per.cfg.nombre} no entra: arriba en ${Math.round(cy - H / 2)} px`);
  if (mx < 70 || mx > 1010 || hy < 0 || my > 1850) AVISOS.push(`${per.cfg.nombre} cortado/afuera mientras habla: boca ${Math.round(mx)},${Math.round(my)}`);

  ponerGlobo(g, hx + dx, Math.max(cy, H / 2 + 260), s, [hx, hy + 6], orden);
}

M.gaz = mat(0x365f28, 0.85); M.acero = mat(0xb9bec4, 0.45, { metalness: 0.35 }); M.goma = mat(0xe4e0d0, 0.95); M.kraft = mat(0xc9a774, 0.85);
M.verde = mat(0x365f28, 0.8); M.maderaC = mat(0xd9b98a, 0.8); M.agua = mat(0xcfe6ea, 0.2); M.toalla = mat(0x5ce611, 0.95); M.vereda = mat(0xc9ccd0, 0.95);
// la espuma: blanca, con un poco de brillo propio (que no se agrise en la sombra ni parezca telgopor)
M.espuma = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45, emissive: 0x9299a3, emissiveIntensity: 0.4 });
const azulejoT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#365f28"; x.fillRect(0, 0, w, h); x.fillStyle = "#2c4f20"; for (let i = 0; i < 8; i++) { x.fillRect(0, i * 64, w, 4); x.fillRect(i * 64, 0, 4, h); } });
azulejoT.wrapS = azulejoT.wrapT = THREE.RepeatWrapping;
const pisoT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#d9d7c9"; x.fillRect(0, 0, w, h); x.fillStyle = "#d2d0c1"; for (let i = 0; i < 4; i++) x.fillRect(0, i * 128, w, 3); });
pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set(5, 5);
const HW = 3.0, AZ = 1.8;
function pared(g, x0, x1, y0 = 0, y1 = HW, az = AZ) {
  const w = x1 - x0;
  if (y0 < az) { const hb = Math.min(az, y1) - y0, t = azulejoT.clone(); t.needsUpdate = true; t.repeat.set(w / 0.6, hb / 0.6); t.offset.set(0, (y0 % 0.6) / 0.6); const b = mesh(new THREE.BoxGeometry(w, hb, 0.2), [M.gaz, M.gaz, M.gaz, M.gaz, new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 }), M.gaz], (x0 + x1) / 2, y0 + hb / 2, -0.1); b.castShadow = false; g.add(b); }
  if (y1 > az) { const y = Math.max(az, y0), c = mesh(new THREE.BoxGeometry(w, y1 - y, 0.2), M.pared2, (x0 + x1) / 2, (y + y1) / 2, -0.1); c.castShadow = false; g.add(c); }
}
// azar con semilla propia (la espuma)
const rng = (seed) => { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };
const CIL1 = (() => { const g = new THREE.CylinderGeometry(1, 1, 1, 12, 1); g.translate(0, 0.5, 0); return g; })();
const ESF = new THREE.SphereGeometry(1, 12, 9);
const huella = (x, hx, hy, k = 1) => { x.beginPath(); x.ellipse(hx, hy + 30 * k, 52 * k, 42 * k, 0, 0, 7); x.fill(); for (const [dx, dy] of [[-56, -36], [-20, -66], [20, -66], [56, -36]]) { x.beginPath(); x.ellipse(hx + dx * k, hy + dy * k, 20 * k, 25 * k, 0, 0, 7); x.fill(); } };

// ---- FOTO de Graciela para el avatar de los chats y de los audios ----
function fotoRT(W, H, armar, camPos, mira, fondo, fov = 30) {
  const rt = new THREE.WebGLRenderTarget(W, H); rt.texture.colorSpace = THREE.SRGBColorSpace;
  const esc = new THREE.Scene(); esc.background = new THREE.Color(fondo);
  esc.add(new THREE.HemisphereLight(0xffffff, 0x8a8a80, 2.0)); const dl = new THREE.DirectionalLight(0xffffff, 1.7); dl.position.set(1, 3, 3); esc.add(dl);
  esc.environment = scene.environment;
  const cam = new THREE.PerspectiveCamera(fov, W / H, 0.05, 20); cam.position.set(...camPos); cam.lookAt(...mira);
  const deshacer = armar(esc);
  renderer.setRenderTarget(rt); renderer.render(esc, cam); renderer.setRenderTarget(null);
  const px = new Uint8Array(W * H * 4); renderer.readRenderTargetPixels(rt, 0, 0, W, H, px);
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d");
  const id = x.createImageData(W, H);
  for (let y = 0; y < H; y++) id.data.set(px.subarray((H - 1 - y) * W * 4, (H - y) * W * 4), y * W * 4);
  x.putImageData(id, 0, 0);
  deshacer(); rt.dispose();
  return cv;
}
const prestar = (esc, o, pos, rotY = 0) => { const padre = o.parent, p0 = o.position.clone(), r0 = o.rotation.clone(), v0 = o.visible; esc.add(o); o.position.copy(pos); o.rotation.set(0, rotY, 0); o.visible = true; o.updateMatrixWorld(true); return () => { o.position.copy(p0); o.rotation.copy(r0); o.visible = v0; if (padre) padre.add(o); }; };
const fila = (x, W, y, a, b, { ok = false, color = "#0b1220", h = 104, fondo = "#ffffff" } = {}) => {
  x.fillStyle = fondo; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(30, y, W - 60, h, 22); x.fill(); x.stroke();
  x.fillStyle = "#16243d"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, a, 700, 46, W * 0.55); x.fillText(a, 60, y + h / 2 + 2);
  x.fillStyle = color; x.textAlign = "right"; ajustar(x, b, 900, 50, W * 0.38); x.fillText(b, W - (ok ? 124 : 60), y + h / 2 + 2);
  if (ok) { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(W - 80, y + h / 2, 28, 0, 7); x.fill(); tilde(x, W - 79, y + h / 2 + 1, 28, "#0b1220"); }
};
const cabecera = (x, W, titulo, sub = null, av = null) => {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 180); x.fillStyle = "#5ce611"; x.fillRect(0, 180, W, 10);
  let tx = 40; if (av) { avatar(x, av, 96, 90, 58); tx = 176; }
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, titulo, 800, 56, W - tx - 30); x.fillText(titulo, tx, sub ? 70 : 92);
  if (sub) { ajustar(x, sub, 700, 44, W - tx - 30); x.fillText(sub, tx + 2, 132); }
};
function crearFondoInserto(g, [c1, c2, c3]) {
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ color: c1 })); bg.position.z = -0.06; g.add(bg);
  const pc = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 1300 / PXK), new THREE.MeshBasicMaterial({ color: c2 })); pc.position.set(0, -560 / PXK, -0.058); g.add(pc);
  const pi = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 420 / PXK), new THREE.MeshBasicMaterial({ color: c3 })); pi.position.set(0, -1000 / PXK, -0.057); g.add(pi);
}
function crearCelInserto(IW, IH, cx, cy, marcoR = 30, opc = {}) {
  const tex = lienzo(IW, IH, () => {});
  const g = new THREE.Group();
  const sombra = new THREE.Mesh(rbox((IW + 2 * marcoR) / PXK, (IH + 2 * marcoR) / PXK, 0.01, 80 / PXK, 3), new THREE.MeshBasicMaterial({ color: 0x050a14 })); sombra.position.set((cx - 540 + 18) / PXK, (960 - cy - 22) / PXK, -0.04); g.add(sombra);
  const marco = new THREE.Mesh(rbox((IW + 2 * marcoR) / PXK, (IH + 2 * marcoR) / PXK, 0.01, 80 / PXK, 3), new THREE.MeshBasicMaterial({ color: opc.funda ?? 0x0b1220 })); marco.position.set((cx - 540) / PXK, (960 - cy) / PXK, -0.03); g.add(marco);
  const pan = new THREE.Mesh(new THREE.PlaneGeometry(IW / PXK, IH / PXK), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); pan.position.set((cx - 540) / PXK, (960 - cy) / PXK, -0.02); g.add(pan);
  if (opc.camara) { const cam = new THREE.Mesh(new THREE.CircleGeometry(Math.max(8, marcoR * 0.35) / PXK, 20), new THREE.MeshBasicMaterial({ color: 0x050a14 })); cam.position.set((cx - 540) / PXK, (960 - cy + IH / 2 + marcoR * 0.5) / PXK, -0.019); g.add(cam); }
  return { g, tex, IW, IH };
}
function inserto(fondo, IW, IH, cy, marco, opc = {}) { const I = { g: new THREE.Group() }; crearFondoInserto(I.g, fondo); const c = crearCelInserto(IW, IH, 540, cy, marco, opc); I.g.add(c.g); I.tex = c.tex; I.IW = IW; I.IH = IH; pegarACamara(I.g, camera, 10); I.g.visible = false; return I; }
const chip = (txt, px = 62, fondo = "#16243d", tinta = "#efeee5") => { const med = document.createElement("canvas").getContext("2d"); med.font = F(900, px); const W = Math.round(med.measureText(txt).width + px * 1.1); return crearTarjeta(W, Math.round(px * 1.7), (x, w, h) => { x.fillStyle = tinta; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, px); x.fillText(txt, w / 2, h / 2 + 3); }, { fondo }); };
const NAV = "#0b1220", NAV2 = "#16243d", NAV3 = "#1f3254", CRM = "#efeee5", CR2 = "#d9d7c9", VRD = "#5ce611", VERD = "#3fa60a", ROJ = "#c7655b";
const AV_VET = (() => { const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d"); x.fillStyle = VRD; x.fillRect(0, 0, 256, 256); x.fillStyle = NAV; huella(x, 128, 128, 1.25); return c; })();
function foto(x, cv, X, Y, W, H, R = 22) { x.save(); x.beginPath(); x.roundRect(X, Y, W, H, R); x.clip(); const k = Math.max(W / cv.width, H / cv.height); x.drawImage(cv, X + (W - cv.width * k) / 2, Y + (H - cv.height * k) / 2, cv.width * k, cv.height * k); x.restore(); x.strokeStyle = NAV; x.lineWidth = 6; x.beginPath(); x.roundRect(X, Y, W, H, R); x.stroke(); }
const okCirc = (x, cx, cy, r, fondo = VRD) => { x.fillStyle = fondo; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); tilde(x, cx + 1, cy + 1, r, NAV); };
const BG_CHAT = "#d9d7c9";
// una burbuja de chat. lado "izq" (cliente) / "der" (veterinaria). Devuelve el alto ocupado
function burbuja(x, W, y, lineas, { lado = "izq", px = 50, hora = "", nombre = null, ok = false } = {}) {
  x.font = F(700, px); const ancho = Math.max(...lineas.map((l) => x.measureText(l).width), 150) + 60;
  const hN = nombre ? px * 0.95 : 0, h = lineas.length * px * 1.24 + 34 + (hora ? 48 : 0) + hN, X = lado === "izq" ? 26 : W - 26 - ancho;
  x.fillStyle = lado === "izq" ? CRM : NAV2; x.strokeStyle = lado === "izq" ? NAV2 : NAV; x.lineWidth = 5;
  x.beginPath(); x.roundRect(X, y, ancho, h, lado === "izq" ? [8, 30, 30, 30] : [30, 8, 30, 30]); x.fill(); x.stroke();
  x.textAlign = "left"; x.textBaseline = "middle";
  if (nombre) { x.fillStyle = VERD; x.font = F(800, px * 0.78); x.fillText(nombre, X + 30, y + 16 + hN / 2); }
  x.fillStyle = lado === "izq" ? NAV : CRM; x.font = F(700, px);
  lineas.forEach((l, i) => x.fillText(l, X + 30, y + 17 + hN + px * 0.62 + i * px * 1.24));
  if (hora) { x.fillStyle = lado === "izq" ? "#5a6070" : "#b9c2d4"; x.font = F(700, 42); x.textAlign = "right"; x.fillText(hora, X + ancho - (ok ? 70 : 24), y + h - 28); if (ok) tilde(x, X + ancho - 42, y + h - 29, 24, VRD, 7); }
  return h + 22;
}
const cabChat = (x, W, H, titulo, sub, av) => { x.fillStyle = BG_CHAT; x.fillRect(0, 0, W, H); cabecera(x, W, titulo, sub, av); };
// la barra de escribir de abajo (decorado)
const barra = (x, W, H) => { x.fillStyle = CRM; x.fillRect(0, H - 120, W, 120); x.fillStyle = "#ffffff"; x.strokeStyle = "#b4b2a3"; x.lineWidth = 4; x.beginPath(); x.roundRect(26, H - 98, W - 170, 76, 38); x.fill(); x.stroke(); x.fillStyle = NAV2; x.beginPath(); x.arc(W - 78, H - 60, 40, 0, 7); x.fill(); x.fillStyle = CRM; x.beginPath(); x.moveTo(W - 92, H - 78); x.lineTo(W - 56, H - 60); x.lineTo(W - 92, H - 42); x.closePath(); x.fill(); };
// la onda de un audio (barras) con el triángulo de play
function onda(x, X, y, w, color, k = 0) {
  x.fillStyle = color; x.beginPath(); x.moveTo(X, y - 26); x.lineTo(X + 40, y); x.lineTo(X, y + 26); x.closePath(); x.fill();
  const n = Math.floor((w - 60) / 16); for (let i = 0; i < n; i++) { const h = 10 + 34 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6 + 1)); x.globalAlpha = i / n < k ? 1 : 0.45; x.beginPath(); x.roundRect(X + 60 + i * 16, y - h / 2, 9, h, 4); x.fill(); } x.globalAlpha = 1;
}

const _m = new THREE.Vector3();
let planoActual = "P1";
function catmull(CAM, t) {
  let i = 0; while (i + 1 < CAM.length - 1 && CAM[i + 1][0] <= t) i++;
  const a = CAM[i], b = CAM[i + 1] || a;
  const u = sg(t, a[0], b[0]);
  const p1 = a.slice(1, 8), p2 = b.slice(1, 8);
  const p0 = i > 0 ? CAM[i - 1].slice(1, 8) : p1;
  const p3 = i + 2 < CAM.length ? CAM[i + 2].slice(1, 8) : p2;
  const u2 = u * u, u3 = u2 * u;
  return p1.map((_, j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3));
}
function ponerCam(v, t) {
  const mano = Math.sin(t * 0.9) * 0.003;
  camera.up.set(0, 1, 0);
  camera.position.set(v[0] + mano, v[1] + Math.sin(t * 0.67) * 0.002, v[2]);
  camera.fov = v[6]; camera.updateProjectionMatrix();
  camera.lookAt(_m.set(v[3], v[4], v[5]));
}
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
const bocaVoz = (p, t, t0, env, k = 0.7) => {
  if (!env) return;
  if (t >= t0 && t < t0 + env.length / 30) { const i = Math.floor((t - t0) * 30), f = (t - t0) * 30 - i; const e = lerp(env[i] ?? 0, env[i + 1] ?? 0, f); p.boca.abierta = Math.max(p.boca.abierta, cl(e * 1.1 - 0.05) * k); p.boca.sonrisa = Math.min(p.boca.sonrisa, 0.5); }
  if (t >= t0 - 0.05 && t < t0 + env.length / 30 + 0.05) p.ojos.abiertos = Math.max(p.ojos.abiertos, 0.85);
};
const manoMundo = (per, lado, out = new THREE.Vector3()) => { per.raiz.updateMatrixWorld(true); return per.brazos[lado === "I" ? 0 : 1].mano.getWorldPosition(out); };
function aCuerpo(per, p, w) { per.poner(p); per.raiz.updateMatrixWorld(true); const v = per.cuerpo.worldToLocal(w.clone()); return [v.x, v.y, v.z]; }
const dirGiro = (x0, z0, x1, z1) => Math.atan2(x1 - x0, z1 - z0);
function manoA(per, p, lado, w, k, codo = null) { if (k <= 0) return; const m = aCuerpo(per, p, w); const key = lado === "I" ? "manoI" : "manoD"; p[key] = p[key].map((v, i) => lerp(v, m[i], eio(cl(k)))); if (codo) p[lado === "I" ? "codoI" : "codoD"] = codo; }
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _q = new THREE.Quaternion();
const SECO = { ...CARA.neutra, ojos: { abiertos: 0.88, tension: 0.2, feliz: 0 }, cejas: { alto: -0.05, ang: -0.1 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.9 } };
const BUENA = { ...CARA.sonrisa, ojos: { abiertos: 1, feliz: 0.35 }, boca: { sonrisa: 0.75, abierta: 0, ancho: 1.1 } };
const FELIZ = { ...CARA.sonrisa, ojos: { abiertos: 1, feliz: 0.45 }, boca: { sonrisa: 0.95, abierta: 0.05, ancho: 1.15 } };
const MEDIA = { ...CARA.sonrisa, ojos: { abiertos: 1, feliz: 0.25 }, cejas: { alto: 0.25, ang: 0.0, asim: 0.4 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } };
const LEE = { ...CARA.concentrada, ojos: { abiertos: 0.55, y: 0, tension: 0.1 }, cejas: { alto: -0.2, ang: 0.2 } };
const _qh = new THREE.Quaternion();
function enMano(obj, per, lado, inclina = 0.3, dy = 0.06) { const m = manoMundo(per, lado, _a); obj.position.copy(m).add(V3(0, dy, 0)); per.cuerpo.getWorldQuaternion(_qh); obj.quaternion.copy(_qh); obj.rotateX(-inclina); }
const aC = (giro = 0, asiente = 0, ladea = 0.03) => ({ cabeza: { giro, asiente, ladea }, ojos: { x: giro * 0.6, y: -asiente * 0.8, abiertos: 0.95 } });

// la letra de tiza (Caveat) para las pizarritas y el cuaderno
{ try { const fc = new FontFace("Caveat", "url(assets/fonts/Caveat-var.woff2)", { weight: "400 700" }); await fc.load(); document.fonts.add(fc); } catch (e) { console.error("Caveat", e); } }
const CAVF = (w, s) => `${w} ${s}px "Caveat", cursive`;
const ROJO_T = "#ff9d92";
// =====================================================================================================
// EL LUGAR 1: la recepción de Veterinaria Inés. Al fondo (z = ZF), la vidriera: la ventana, la puerta de vidrio y el
// paño fijo con el cartel ABIERTO / CERRADO; afuera, la vereda y la calle. El mostrador a lo largo, en primer término a
// la derecha: Inés y Bruno del lado de la cámara (z > 0), los clientes del otro. El FRENTE (z = ZD, detrás del
// mostrador) solo se ve en los contraplanos.
// =====================================================================================================
M.pared2 = mat(0x16243d, 0.9);
const ZF = -2.4, ZD = 2.3, XL = -2.3, XR = 2.3;
const VEN = { x0: -2.12, x1: -1.32, y0: 0.72, y1: 2.15 };        // la ventana
const PUE = { x0: -1.14, x1: -0.26, y1: 2.15 };                    // la puerta de vidrio (hoja con bisagra en x0)
const PAN = { x0: -0.08, x1: 0.78, y0: 0.72, y1: 2.15 };            // el paño fijo con el cartel
const MOS = { x0: 0.3, x1: 2.1, z: 0.02, d: 0.55, alto: 1.02 };
const REC = new THREE.Group(); scene.add(REC);
const FRENTE = new THREE.Group(); scene.add(FRENTE);
const MOSTR = new THREE.Group(); scene.add(MOSTR);
const cartelT = lienzo(1400, 300, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "VETERINARIA INÉS", 800, 150, w - 330); x.fillText("VETERINARIA INÉS", 290, h / 2 + 10); huella(x, 150, h / 2 + 10); x.fillStyle = "#5ce611"; x.fillRect(40, h - 30, w - 80, 12); });
const posterT = lienzo(400, 520, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 14; x.lineJoin = "round"; x.lineCap = "round"; x.strokeRect(24, 24, w - 48, h - 48); x.fillStyle = "#0b1220"; huella(x, w / 2, 215, 1.9); x.fillStyle = "#5ce611"; x.fillRect(60, 420, w - 120, 26); });
const CARTEL = [];
// (r3) la franja de arriba de una pared que mira a +z: estante con cajas y banderines
function adorno(g, x0, x1, z, y) {
  g.add(caja(x1 - x0, 0.035, 0.24, M.cr, (x0 + x1) / 2, y, z + 0.12, 0.008)); const n = Math.floor((x1 - x0) / 0.36); for (let i = 0; i < n; i++) { const h = [0.2, 0.26, 0.17, 0.23][i % 4]; g.add(caja(0.24, h, 0.16, [M.cr2, M.g, M.edge, M.cr, M.gd][i % 5], x0 + 0.2 + i * 0.36, y + 0.018 + h / 2, z + 0.12, 0.02)); }
  const s = new THREE.Shape(); s.moveTo(-0.1, 0); s.lineTo(0.1, 0); s.lineTo(0, -0.19); s.closePath(); const tg = new THREE.ExtrudeGeometry(s, { depth: 0.008, bevelEnabled: false });
  for (let x = x0 + 0.05, i = 0; x < x1; x += 0.25, i++) g.add(mesh(tg, [M.g, M.cr, M.edge][i % 3], x, 2.95 - 0.05 * Math.sin(((i % 6) / 6) * Math.PI), z + 0.28));
}
{
  const piso = mesh(new THREE.PlaneGeometry(10, 12), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.85 }), 0, 0, 2.6 + (ZF + 3.4)); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; REC.add(piso);
  { const g = new THREE.Group(); g.position.z = ZF; REC.add(g);
    pared(g, XL - 0.1, VEN.x0); pared(g, VEN.x0, VEN.x1, 0, VEN.y0); pared(g, VEN.x0, VEN.x1, VEN.y1, HW); pared(g, VEN.x1, PUE.x0); pared(g, PUE.x0, PUE.x1, PUE.y1, HW); pared(g, PUE.x1, PAN.x0); pared(g, PAN.x0, PAN.x1, 0, PAN.y0); pared(g, PAN.x0, PAN.x1, PAN.y1, HW); pared(g, PAN.x1, XR + 0.1); }
  const marco = (x0, x1, y0, y1) => { for (const x of [x0, x1]) REC.add(caja(0.07, y1 - y0 + 0.07, 0.24, M.navy3, x, (y0 + y1) / 2, ZF - 0.08, 0.01)); for (const y of y0 > 0 ? [y0, y1] : [y1]) REC.add(caja(x1 - x0 + 0.07, 0.07, 0.24, M.navy3, (x0 + x1) / 2, y, ZF - 0.08, 0.01)); };
  marco(VEN.x0, VEN.x1, VEN.y0, VEN.y1); marco(PUE.x0, PUE.x1, 0, PUE.y1); marco(PAN.x0, PAN.x1, PAN.y0, PAN.y1);
  REC.add(caja(VEN.x1 - VEN.x0 + 0.1, 0.04, 0.2, M.cr, (VEN.x0 + VEN.x1) / 2, VEN.y0 + 0.04, ZF + 0.03, 0.01));   // el alféizar
  { const g = new THREE.Group(); g.position.x = XL; g.rotation.y = Math.PI / 2; REC.add(g); pared(g, -7, -ZF + 0.01); }
  { const g = new THREE.Group(); g.position.x = XR; g.rotation.y = -Math.PI / 2; REC.add(g); pared(g, ZF - 0.01, 7); }
  const techo = mesh(new THREE.PlaneGeometry(10, 12), new THREE.MeshBasicMaterial({ color: 0x0b1220 }), 0, HW, 3.4); techo.rotation.x = Math.PI / 2; techo.castShadow = false; REC.add(techo);
  // el banco de espera contra la pared izquierda y un póster
  const bn = new THREE.Group(); bn.position.set(XL + 0.26, 0, -0.55); bn.rotation.y = Math.PI / 2; REC.add(bn);
  bn.add(caja(1.5, 0.06, 0.42, M.cr, 0, 0.45, 0, 0.02)); for (const x of [-0.65, 0.65]) bn.add(caja(0.06, 0.42, 0.38, M.navy3, x, 0.21, 0, 0.01));
  { const p = plano(0.5, 0.65, posterT, XL + 0.012, 1.5, -0.55); p.rotation.y = Math.PI / 2; REC.add(p); }
  // el estante de juguetes en la pared derecha: pelotas, huesos de goma, correas enrolladas (nada de frascos)
  const st = new THREE.Group(); st.position.set(XR - 0.17, 0, -0.9); st.rotation.y = -Math.PI / 2; REC.add(st);
  for (const y of [1.2, 1.62]) st.add(caja(1.0, 0.03, 0.3, M.cr, 0, y, 0, 0.008));
  [[-0.35, 1.29, M.g], [-0.14, 1.28, M.cr], [0.08, 1.29, M.navy3], [0.3, 1.71, M.g], [-0.3, 1.7, M.navy3]].forEach(([x, y, m]) => st.add(mesh(new THREE.SphereGeometry(0.075, 20, 14), m, x, y, 0)));
  for (const [x, y, m] of [[0.32, 1.25, M.gd], [0.0, 1.67, M.cr2]]) { const c = mesh(new THREE.TorusGeometry(0.06, 0.02, 8, 22), m, x, y + 0.03, 0.02); st.add(c); }
  // ---- EL MOSTRADOR ----
  const mo = new THREE.Group(); mo.position.set((MOS.x0 + MOS.x1) / 2, 0, MOS.z); MOSTR.add(mo);   // (r3) aparte: se esconde cuando la cámara pasa por ahí
  const W = MOS.x1 - MOS.x0;
  mo.add(caja(W + 0.08, 0.05, MOS.d + 0.08, M.cr, 0, MOS.alto - 0.025, 0, 0.012));
  mo.add(caja(W, MOS.alto - 0.05, MOS.d, M.navy3, 0, (MOS.alto - 0.05) / 2, 0, 0.012));
  mo.add(caja(W - 0.1, 0.05, 0.02, M.g, 0, MOS.alto - 0.2, -MOS.d / 2 - 0.005, 0.01));
  const hT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; huella(x, w / 2, h / 2 + 10, 1.3); });
  { const p = plano(0.3, 0.3, hT, -0.55, 0.48, -MOS.d / 2 - 0.004); p.rotation.y = Math.PI; mo.add(p); }
  // el cartel de la pared del fondo, arriba de la ventana
  { const c1 = caja(1.24, 0.28, 0.04, M.navy3, 1.62, 2.02, ZF + 0.02, 0.01), c2 = plano(1.18, 0.253, cartelT, 1.62, 2.02, ZF + 0.045); scene.add(c1, c2); CARTEL.push(c1, c2); }
  REC.add(plano(0.5, 0.65, posterT, 1.62, 1.4, ZF + 0.012));
  // (r3) la pared de la puerta, arriba: un estante con cajas y los banderines (hasta el reloj)
  adorno(REC, -2.2, 0.62, ZF, 2.36);
  { const g = new THREE.Group(); g.position.x = XL; g.rotation.y = Math.PI / 2; REC.add(g); adorno(g, -1.2, 1.85, 0, 2.2); }
  sombras(REC);
  // ---- EL FRENTE (detrás del mostrador): pared, dos estantes con bolsas y juguetes, la cartelera ----
  { const g = new THREE.Group(); g.position.z = ZD; g.rotation.y = Math.PI; FRENTE.add(g); pared(g, -XR - 0.1, -XL + 0.1);
    for (const y of [1.28, 1.72]) g.add(caja(2.0, 0.035, 0.28, M.cr, -0.9, y, 0.14, 0.008));
    for (let i = 0; i < 4; i++) { g.add(caja(0.2, 0.28, 0.13, [M.g, M.cr2, M.navy3, M.cr][i], -1.62 + i * 0.26, 1.44, 0.14, 0.03)); }
    g.add(mesh(new THREE.SphereGeometry(0.085, 20, 14), M.g, -0.35, 1.385, 0.14)); g.add(mesh(new THREE.SphereGeometry(0.085, 20, 14), M.cr2, -0.12, 1.385, 0.14));
    g.add(caja(0.3, 0.2, 0.18, M.navy3, -1.5, 1.84, 0.14, 0.02)); g.add(caja(0.3, 0.2, 0.18, M.cr2, -1.1, 1.84, 0.14, 0.02)); g.add(mesh(new THREE.SphereGeometry(0.1, 20, 14), M.g, -0.5, 1.84, 0.14));
    const p = plano(0.5, 0.65, posterT, 1.0, 1.5, 0.012); g.add(p);
    // (r1) la pared de arriba: un tercer estante con cajas y la guirnalda de banderines (tapa la franja navy vacía)
    g.add(caja(3.9, 0.035, 0.28, M.cr, 0, 2.12, 0.14, 0.008)); [[-1.75, 0.3, M.cr2], [-1.4, 0.22, M.g], [-1.02, 0.34, M.edge], [-0.62, 0.24, M.cr], [-0.2, 0.3, M.gd], [0.25, 0.22, M.cr2], [0.65, 0.32, M.edge], [1.1, 0.24, M.g], [1.55, 0.3, M.cr]].forEach(([x, h, m]) => g.add(caja(0.28, h, 0.18, m, x, 2.14 + h / 2, 0.14, 0.02)));
    const tri = new THREE.Shape(); tri.moveTo(-0.11, 0); tri.lineTo(0.11, 0); tri.lineTo(0, -0.21); tri.closePath(); const tg = new THREE.ExtrudeGeometry(tri, { depth: 0.008, bevelEnabled: false });
    for (let i = 0; i < 17; i++) { const x = -2.1 + i * 0.262, y = 2.86 - 0.07 * Math.sin(((i % 6) / 6) * Math.PI); const b = mesh(tg, [M.g, M.cr, M.edge][i % 3], x, y, 0.05); g.add(b); }
    sombras(FRENTE); }
}
sombras(MOSTR); fusionar(REC); fusionar(FRENTE); fusionar(MOSTR);
// ---- LA CALLE: vereda, cordón, asfalto, las casas de enfrente, un árbol y el cielo (cambia de luz) ----
const CALLE = new THREE.Group(); scene.add(CALLE);
const CIELO = new THREE.Mesh(new THREE.PlaneGeometry(30, 14), new THREE.MeshBasicMaterial({ color: 0xbcd9ea, toneMapped: false })); CIELO.position.set(0, 5, -13); scene.add(CIELO);
{
  const ve = mesh(new THREE.PlaneGeometry(16, 2.4), mat(0xc9ccd0, 0.95), 0, -0.03, ZF - 1.3); ve.rotation.x = -Math.PI / 2; CALLE.add(ve);
  const as = mesh(new THREE.PlaneGeometry(16, 5), M.asfalto, 0, -0.1, ZF - 5.0); as.rotation.x = -Math.PI / 2; CALLE.add(as);
  CALLE.add(caja(16, 0.1, 0.12, M.cr2, 0, -0.05, ZF - 2.5, 0.02));
  const casa = (x, w, h, m, v) => { CALLE.add(caja(w, h, 0.6, m, x, h / 2 - 0.1, ZF - 7.6, 0.03)); for (let i = 0; i < 2; i++) CALLE.add(caja(w * 0.24, 0.9, 0.06, v, x + (i ? 1 : -1) * w * 0.24, h - 1.1, ZF - 7.28, 0.02)); CALLE.add(caja(w * 0.26, 1.5, 0.06, v, x, 0.65, ZF - 7.28, 0.02)); };
  casa(-3.6, 2.4, 2.6, M.cr, M.navy3); casa(-1.1, 2.3, 3.1, mat(0x9fb0c8, 0.9), M.cr); casa(1.3, 2.3, 2.5, mat(0xe3d3b0, 0.9), M.navy3); casa(3.7, 2.3, 3.0, mat(0x8fae84, 0.9), M.cr);
  CALLE.add(mesh(new THREE.CylinderGeometry(0.07, 0.09, 1.8, 10), mat(0x7a5a3c, 0.9), -4.6, 0.85, ZF - 2.6)); for (const [x, y, r] of [[-4.6, 2.1, 0.6], [-4.95, 1.85, 0.42], [-4.25, 1.9, 0.45]]) CALLE.add(mesh(new THREE.SphereGeometry(r, 16, 12), M.gd, x, y, ZF - 2.6));
}
CALLE.traverse((o) => { if (o.isMesh) { o.castShadow = false; } });
fusionar(CALLE);
// los vidrios (celeste tenue) y la hoja de la puerta (marco navy + vidrio), bisagra en PUE.x0, abre hacia adentro
const vidrioM = new THREE.MeshBasicMaterial({ color: 0xe8f2f8, transparent: true, opacity: 0.1, depthWrite: false, toneMapped: false });
for (const v of [VEN, PAN]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(v.x1 - v.x0, v.y1 - v.y0), vidrioM); p.position.set((v.x0 + v.x1) / 2, (v.y0 + v.y1) / 2, ZF - 0.08); p.renderOrder = 5; scene.add(p); }
const HOJA = new THREE.Group(); HOJA.position.set(PUE.x0 + 0.04, 0, ZF - 0.06); scene.add(HOJA);
{ const w = PUE.x1 - PUE.x0 - 0.08, h = PUE.y1 - 0.05; for (const x of [0.035, w - 0.035]) HOJA.add(caja(0.07, h, 0.05, M.edge, x, h / 2 + 0.01, 0, 0.01)); for (const y of [0.08, h - 0.03]) HOJA.add(caja(w, y < 1 ? 0.16 : 0.08, 0.05, M.edge, w / 2, y, 0, 0.01)); HOJA.add(caja(0.035, 0.34, 0.05, M.acero, w - 0.05, 1.05, 0.05, 0.012)); sombras(HOJA); const v = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.1, h - 0.2), vidrioM); v.position.set(w / 2, h / 2 + 0.05, 0); v.renderOrder = 5; HOJA.add(v); }
// la campanita de la puerta (arriba del marco)
const CAMPA = new THREE.Group(); CAMPA.position.set(-0.4, 2.1, ZF + 0.1); scene.add(CAMPA);
{ const c = mesh(new THREE.LatheGeometry([[0.0, 0.07], [0.02, 0.068], [0.032, 0.03], [0.045, 0.0], [0.05, -0.005]].map(([r, y]) => new THREE.Vector2(r, y)), 18), mat(0xd8b45a, 0.3, { metalness: 0.5, side: THREE.DoubleSide }), 0, -0.08, 0); CAMPA.add(c); CAMPA.add(mesh(new THREE.SphereGeometry(0.014, 10, 8), M.navy, 0, -0.085, 0)); sombras(CAMPA); }
// EL CARTEL ABIERTO / CERRADO: cuelga del paño fijo; una cara y la otra (gira sobre su eje vertical)
const cAB = (txt, fondo, tinta) => lienzo(720, 330, (x, w, h) => { x.fillStyle = fondo; x.fillRect(0, 0, w, h); x.strokeStyle = tinta; x.lineWidth = 16; x.beginPath(); x.roundRect(20, 20, w - 40, h - 40, 26); x.stroke(); x.fillStyle = tinta; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, txt, 900, 170, w - 100); x.fillText(txt, w / 2, h / 2 + 10); });
const LETRERO = new THREE.Group(); LETRERO.position.set(0.05, 1.62, ZF + 0.06); scene.add(LETRERO);
const LETG = new THREE.Group(); LETRERO.add(LETG);
{ LETG.add(caja(0.56, 0.26, 0.016, M.navy, 0, 0, 0, 0.007)); LETG.add(plano(0.545, 0.25, cAB("ABIERTO", "#5ce611", "#0b1220"), 0, 0, 0.0095, true)); const b = plano(0.545, 0.25, cAB("CERRADO", "#efeee5", "#0b1220"), 0, 0, -0.0095, true); b.rotation.y = Math.PI; LETG.add(b);
  for (const s of [-1, 1]) { const h = mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.27, 6), M.cr, s * 0.1, 0.225, 0); h.rotation.z = s * 0.85; LETRERO.add(h); } LETRERO.add(mesh(new THREE.SphereGeometry(0.014, 10, 8), M.metal, 0, 0.315, 0)); }
// el reloj grande de pared, arriba del paño del cartel
const RELOJ = crearReloj(0.25); RELOJ.position.set(1.12, 2.55, ZF + 0.04); scene.add(RELOJ);
// ---- EL COHETE: un estallido de puntos en el cielo de la ventana (en función de t) y el destello en el vidrio ----
const FUEGO_GEO = new THREE.SphereGeometry(1, 8, 6);
const FUEGOS = []; const _mx = new THREE.Matrix4(), _pp = new THREE.Vector3();
for (const [color, n, seed, k] of [[0x2f8a08, 44, 11, 1], [0xffffff, 26, 12, 0.55], [0x5ce611, 34, 13, 0.78]]) { const m = new THREE.InstancedMesh(FUEGO_GEO, new THREE.MeshBasicMaterial({ color, toneMapped: false }), n); m.frustumCulled = false; scene.add(m); const a = rng(seed), dirs = []; for (let i = 0; i < n; i++) { const th = (i / n) * 6.283 + a() * 0.12, r = 0.72 + 0.28 * a(); dirs.push([Math.cos(th) * r, Math.sin(th) * r]); } FUEGOS.push({ m, dirs, k }); }
const DESTELLO = new THREE.Mesh(new THREE.PlaneGeometry(PUE.x1 - VEN.x0 + 0.1, 2.3), new THREE.MeshBasicMaterial({ color: 0xe9ffd8, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); DESTELLO.position.set((VEN.x0 + PUE.x1) / 2, 1.15, ZF - 0.12); DESTELLO.renderOrder = 4; scene.add(DESTELLO);
function ponerCohete(t, t0, c, R) {
  const u = (t - t0) / 1.0;
  for (const f of FUEGOS) { f.m.visible = u > 0 && u < 1; if (!f.m.visible) continue; const r = R * f.k * (1 - Math.pow(1 - u, 3)), sz = R * 0.055 * (1 - 0.8 * u * u); f.dirs.forEach(([dx, dy], k) => { _pp.set(c.x + dx * r, c.y + dy * r - 0.3 * R * u * u, c.z); _mx.makeScale(sz, sz, sz).setPosition(_pp); f.m.setMatrixAt(k, _mx); }); f.m.instanceMatrix.needsUpdate = true; }
  DESTELLO.visible = t >= t0 && t < t0 + 0.3; DESTELLO.material.opacity = 0.75 * (1 - sg(t, t0, t0 + 0.3));
}
// =====================================================================================================
// EL LUGAR 2: el consultorio (x = CX), el de vete-control sin el escritorio ni frascos: mesada con la tablet, la mesa de
// acero, el cartel. Q3.
// =====================================================================================================
const CX = 30, CZF = -2.0;
const CON = new THREE.Group(); CON.position.x = CX; scene.add(CON);
const CMD = { x: 0.95, z: CZF + 0.32, alto: 0.92 };     // la mesada (contra el fondo, a la derecha)
{
  const piso = mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.85 }), 0, 0, 2.6); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; CON.add(piso);
  { const g = new THREE.Group(); g.position.z = CZF; CON.add(g); pared(g, -2.6, 2.6); g.add(caja(5.2, 0.1, 0.03, M.navy3, 0, 0.05, 0.015, 0.01)); }
  { const g = new THREE.Group(); g.position.x = -2.4; g.rotation.y = Math.PI / 2; CON.add(g); pared(g, -7, -CZF + 0.01); }
  { const g = new THREE.Group(); g.position.x = 2.4; g.rotation.y = -Math.PI / 2; CON.add(g); pared(g, CZF - 0.01, 7); }
  const te = mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshBasicMaterial({ color: 0x0b1220 }), 0, HW, 2.6); te.rotation.x = Math.PI / 2; te.castShadow = false; CON.add(te);
  // la mesada con la pileta
  CON.add(caja(1.9, 0.05, 0.62, M.cr, CMD.x, CMD.alto - 0.025, CMD.z, 0.012)); CON.add(caja(1.86, 0.84, 0.58, M.navy3, CMD.x, 0.43, CMD.z, 0.012)); for (const s of [-0.62, 0, 0.62]) CON.add(caja(0.16, 0.025, 0.02, M.cr2, CMD.x + s, 0.72, CMD.z + 0.3, 0.008));
  // la mesa de acero (contra la pared izquierda, al fondo)
  const m = new THREE.Group(); m.position.set(-1.45, 0, -1.35); CON.add(m);
  m.add(caja(1.0, 0.05, 0.58, M.acero, 0, 0.835, 0, 0.02)); m.add(caja(0.9, 0.012, 0.48, M.goma, 0, 0.863, 0, 0.005)); m.add(mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.78, 18), M.acero, 0, 0.4, 0)); m.add(mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.05, 28), M.acero, 0, 0.025, 0));
  CON.add(plano(0.5, 0.65, posterT, -1.45, 1.55, CZF + 0.012)); adorno(CON, -2.0, 2.2, CZF, 2.3);
  sombras(CON);
}
fusionar(CON);
// =====================================================================================================
// LOS OBJETOS
// =====================================================================================================
// ---- el fichero metálico navy sobre el mostrador: el cajón sale hacia el lado de Inés y Bruno (+z) ----
const FICHERO = new THREE.Group(); FICHERO.position.set(1.7, MOS.alto, MOS.z - 0.03); scene.add(FICHERO);
const FCAJON = new THREE.Group(); FICHERO.add(FCAJON);
{
  const w = 0.36, h = 0.27, d = 0.4;
  FICHERO.add(caja(w, 0.02, d, M.edge, 0, h - 0.01, 0, 0.006)); FICHERO.add(caja(w, 0.02, d, M.edge, 0, 0.01, 0, 0.006)); for (const s of [-1, 1]) FICHERO.add(caja(0.02, h, d, M.edge, s * (w / 2 - 0.01), h / 2, 0, 0.006)); FICHERO.add(caja(w, h, 0.02, M.edge, 0, h / 2, -d / 2 + 0.01, 0.006));
  const et = lienzo(512, 200, (x, W, H) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 120); x.fillText("FICHAS", W / 2, H / 2 + 8); });
  { const p = plano(0.25, 0.098, et, 0, h / 2, -d / 2 - 0.002); p.rotation.y = Math.PI; FICHERO.add(p); }
  FCAJON.add(caja(w - 0.05, 0.015, d - 0.03, M.navy3, 0, 0.035, 0, 0.004)); for (const s of [-1, 1]) FCAJON.add(caja(0.012, 0.13, d - 0.03, M.navy3, s * (w / 2 - 0.035), 0.1, 0, 0.004)); FCAJON.add(caja(w - 0.045, h - 0.05, 0.02, M.navy3, 0, h / 2, d / 2 - 0.005, 0.006)); FCAJON.add(caja(0.1, 0.025, 0.03, M.acero, 0, h / 2, d / 2 + 0.018, 0.008));
  for (let i = 0; i < 9; i++) { const c = caja(w - 0.09, 0.15 + (i % 3) * 0.008, 0.006, i % 4 === 2 ? M.g : M.cr2, 0, 0.12, -d / 2 + 0.06 + i * 0.036, 0.002); c.rotation.x = -0.12; FCAJON.add(c); }
  sombras(FICHERO);
}
// ---- la ficha de cartón de Simón (la misma hoja del inserto) y la birome ----
const FW = 960, FH = 1180;
const fichaT = lienzo(FW, FH, () => {});
const FICHA = new THREE.Group(); scene.add(FICHA);
{ FICHA.add(caja(0.21, 0.258, 0.005, M.cr, 0, 0, 0, 0.002)); const p = plano(0.208, 0.2557, fichaT, 0, 0, 0.0031); FICHA.add(p); const b = plano(0.208, 0.2557, lienzo(512, 630, (x, w, h) => { x.fillStyle = "#e6dfc6"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, 40); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = CAVF(700, 170); x.fillText("SIMÓN", w / 2, h / 2); }), 0, 0, -0.0031); b.rotation.y = Math.PI; FICHA.add(b); sombras(FICHA); }
// ---- la correa: tramos finos en curva (de la mano, o del piso, al collar) ----
const CORREA_N = 10, CORREAS = []; { const m = mat(0x5ce611, 0.6); for (let i = 0; i < CORREA_N; i++) { const c = mesh(CIL1, m); CORREAS.push(c); scene.add(c); } }
function ponerCorrea(a, b, cuelga, r = 0.0085) { let p = a.clone(); for (let i = 0; i < CORREA_N; i++) { const u = (i + 1) / CORREA_N, q = a.clone().lerp(b, u); q.y = Math.max(0.012, q.y - cuelga * 4 * u * (1 - u)); entre(CORREAS[i], p, q, r); p = q; } }
// ---- el pan dulce: alto, papel crema plisado, la cúpula dorada y el moño verde (origen en la base) ----
const PAN_D = new THREE.Group(); scene.add(PAN_D);
{
  const s = []; for (let i = 0; i <= 64; i++) { const a = (i / 64) * Math.PI * 2, r = 0.108 + 0.004 * Math.cos(a * 32); s.push(new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r)); }
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(s), { depth: 0.2, bevelEnabled: false, curveSegments: 1 }); g.rotateX(-Math.PI / 2); PAN_D.add(mesh(g, mat(0xf3ead2, 0.85)));
  const cup = mesh(new THREE.SphereGeometry(0.122, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xb9732f, 0.6), 0, 0.195, 0); cup.scale.y = 0.8; PAN_D.add(cup);
  const a = rng(9); for (let i = 0; i < 16; i++) { const th = a() * 6.28, ph = a() * 1.15, m = i % 3 === 0 ? M.g : i % 3 === 1 ? mat(0x7a3f22, 0.7) : M.cr; PAN_D.add(mesh(ESF, m, Math.sin(ph) * Math.cos(th) * 0.121, 0.195 + Math.cos(ph) * 0.098, Math.sin(ph) * Math.sin(th) * 0.121, 0.012)); }
  const cinta = mesh(new THREE.CylinderGeometry(0.1145, 0.1145, 0.032, 40), M.g, 0, 0.1, 0); PAN_D.add(cinta);
  for (const sx of [-1, 1]) { const l = mesh(ESF, M.g, sx * 0.05, 0.105, 0.122, 0.05, 0.034, 0.02); l.rotation.z = sx * 0.3; PAN_D.add(l); const c = mesh(ESF, M.gd, sx * 0.026, 0.055, 0.12, 0.014, 0.045, 0.01); c.rotation.z = sx * 0.3; PAN_D.add(c); } PAN_D.add(mesh(ESF, M.gd, 0, 0.103, 0.13, 0.02)); sombras(PAN_D);
}
// ---- la tablet en su atril (la pantalla hacia Inés y Bruno, +z), la del consultorio y el celular de Walter ----
const tabletAtril = (tex) => { const T0 = new THREE.Group(), pv = new THREE.Group(); pv.rotation.x = -0.3; T0.add(pv); pv.add(caja(0.27, 0.36, 0.016, M.navy, 0, 0.2, 0, 0.012)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.248, 0.338), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); p.position.set(0, 0.2, 0.009); pv.add(p); const hue = plano(0.1, 0.1, lienzo(128, 128, (x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; huella(x, w / 2, h / 2 + 4, 0.62); }), 0, 0.22, -0.0092); hue.rotation.y = Math.PI; pv.add(hue); T0.add(caja(0.16, 0.014, 0.16, M.navy3, 0, 0.007, -0.03, 0.005)); const ap = caja(0.05, 0.2, 0.012, M.navy3, 0, 0.1, -0.075, 0.005); ap.rotation.x = 0.2; T0.add(ap); sombras(T0); scene.add(T0); return T0; };
const pantT = lienzo(900, 1230, () => {}), pantC = lienzo(900, 1230, () => {}), pantW = lienzo(520, 1060, () => {});
const TABM = tabletAtril(pantT); TABM.position.set(1.12, MOS.alto, MOS.z + 0.02); TABM.rotation.y = -0.12;
const TABC = tabletAtril(pantC); TABC.position.set(CX + 0.62, CMD.alto, CMD.z + 0.05); TABC.scale.setScalar(1.35);
const CELW = crearCelular(pantW, 0x365f28, 0.08, 0.162); CELW.scale.setScalar(1.5); scene.add(CELW);
const MATE = crearMate(); scene.add(MATE);
const BIROME = crearLapicera(); BIROME.scale.setScalar(1.3); scene.add(BIROME);
// =====================================================================================================
// LOS PERSONAJES Y LOS PERROS
// =====================================================================================================
const PJ = (c, extra = {}) => crearPersonaje({ ...c, dedos: true, parpadeoCada: 999, labioContorno: true, ...extra });
const bruno = PJ(ELENCO.bruno), walter = PJ(ELENCO.walter, { cuello: null }), gerardo = PJ(ELENCO.gerardo), graciela = PJ(ELENCO.clienta, { lentesSimples: true }), ines = PJ(ELENCO.ines, { sinFlequillo: true });
// la fila de la vereda (sin nombre): tres vecinos con su perro en brazos
const f1 = PJ(ELENCO.gerardo, { nombre: "f1", piel: PIEL.trigueña, pelo: PELO.negro, peinado: "corto", bigote: null, cejasColor: 0x221a16, camisa: 0x365f28, cuello: MARCA.cr, pantalon: MARCA.navy2, panza: 1.0 });
const f2 = PJ(ELENCO.ines, { nombre: "f2", pelo: 0x3b2a22, camisa: MARCA.cr, cuello: MARCA.navy, pantalon: MARCA.navy3, sinFlequillo: true });
const f3 = PJ(ELENCO.gerardo, { nombre: "f3", piel: PIEL.clara, pelo: PELO.rubio, peinado: "corto", bigote: null, cejasColor: 0xb8964e, camisa: MARCA.navy3, cuello: MARCA.navy3, panza: 1.02 });
const TODOS = [bruno, walter, gerardo, graciela, ines, f1, f2, f3];
const FILA = [f1, f2, f3];
ines.cabeza.traverse((o) => { if (o.isMesh && o.material?.color?.getHex?.() === 0x5a4636) o.position.y -= 0.03; });
for (const b of walter.brazos) if (b.puno) b.puno.visible = false;
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// el estetoscopio navy de Inés (al cuello) y su cartera (al hombro derecho: correa y bolso verde apagado)
{ const pts = [V3(-0.05, 0.31, 0.19), V3(-0.1, 0.44, 0.14), V3(-0.1, 0.53, 0.0), V3(0, 0.55, -0.1), V3(0.1, 0.53, 0.0), V3(0.1, 0.44, 0.14), V3(0.07, 0.36, 0.19)];
  ines.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.011, 8), M.navy)); const c = mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.016, 20), M.metal, -0.05, 0.3, 0.2); c.rotation.x = Math.PI / 2 - 0.25; ines.cuerpo.add(c); }
const CARTERA = new THREE.Group(); ines.cuerpo.add(CARTERA);
{ const cu = mat(0x8a5a34, 0.6); const s = 1;   // al hombro izquierdo (+x)
  CARTERA.add(caja(0.1, 0.22, 0.27, cu, s * 0.345, -0.02, -0.02, 0.035)); CARTERA.add(caja(0.108, 0.1, 0.275, mat(0x6e4526, 0.6), s * 0.345, 0.05, -0.02, 0.03)); CARTERA.add(caja(0.012, 0.035, 0.05, mat(0xd8b45a, 0.35, { metalness: 0.4 }), s * 0.402, 0.02, -0.02, 0.005));
  CARTERA.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0.335, 0.09, 0.08), V3(0.285, 0.27, 0.155), V3(0.2, 0.42, 0.16), V3(0.15, 0.5, 0.075), V3(0.145, 0.522, 0.0), V3(0.15, 0.5, -0.075), V3(0.2, 0.42, -0.16), V3(0.285, 0.27, -0.155), V3(0.335, 0.09, -0.12)]), 48, 0.013, 8), cu)); sombras(CARTERA); }   // (r1) una sola tira que rodea el hombro
const simon = crearPerro({ ...PERROS.simon }), coco = crearPerro({ ...PERROS.coco, escala: 0.6 }), mora = crearPerro({ ...PERROS.mora, escala: 0.6 });
const lola = crearPerro({ ...PERROS.lola, escala: 0.6 }), pancho = crearPerro({ ...PERROS.pancho, escala: 0.6 }), toto = crearPerro({ ...PERROS.toto, escala: 0.6 });
const PERRITOS = [simon, coco, mora, lola, pancho, toto];
for (const d of PERRITOS) { scene.add(d.raiz); d.raiz.traverse((o) => { if (o.isMesh) o.receiveShadow = false; }); }
simon.collar.children[0].scale.set(1.16, 1.16, 1.25);   // el collar por fuera del cuello crema
function ponerPerro(d, p) { d.poner(p); d.panuelo.visible = false; d.curita.visible = false; d.raiz.updateMatrixWorld(true); }
// ---- FOTOS para los avatares del panel y de la ficha ----
const FOTO = {};
const fotoPerro = (d, y, dist, fondo) => { const v = d.raiz.scale.x; const cv = fotoRT(256, 256, (esc) => { ponerPerro(d, { sentado: 1, cola: 0.6, orejas: 0.8, jadeo: 0.5, cejas: 0.4, cabeza: { giro: 0.1, asiente: 0, ladea: 0.1 }, t: 0.3 }); return prestar(esc, d.raiz, V3(0, 0, 0), 0); }, [0, y + 0.05, dist], [0, y, 0], fondo, 30); return cv; };
FOTO.simon = fotoPerro(simon, 0.98, 1.6, 0xcfeebc); FOTO.coco = fotoPerro(coco, 0.45, 0.85, 0xd9d7c9); FOTO.mora = fotoPerro(mora, 0.46, 0.95, 0xcfeebc); FOTO.lola = fotoPerro(lola, 0.45, 0.85, 0xd9d7c9);
FOTO.bruno = fotoRT(256, 256, (esc) => { bruno.poner({ ...CARA.neutra, cabeza: { giro: -0.1, asiente: 0.0, ladea: -0.04 }, ...BRAZOS.costado, t: 0.5 }); bruno.ojoLejano(V3(0.1, 1.45, 1.5)); return prestar(esc, bruno.raiz, V3(0, 0, 0), 0.0); }, [0.04, 1.52, 1.45], [0, 1.48, 0], 0xcfeebc, 30);
FOTO.walter = fotoRT(320, 320, (esc) => { walter.poner({ ...CARA.sonrisa, cabeza: { giro: -0.1, asiente: 0.0, ladea: -0.04 }, ...BRAZOS.costado, t: 0.5 }); walter.ojoLejano(V3(0.1, 1.45, 1.5)); return prestar(esc, walter.raiz, V3(0, 0, 0), 0.0); }, [0.04, 1.5, 1.45], [0, 1.46, 0], 0xcfeebc, 30);
// =====================================================================================================
// LA INTERFAZ: la ficha de cartón (P2), el panel de avisos (Q1), el chat del celular de Walter (Q2), el panel de
// diciembre (Q4), la ficha nueva (Q5). Chat genérico, sin colores ni logo de ninguna app. Nada de medicamentos.
// =====================================================================================================
function boton(x, X, Y, w, h, txt, { on = false, apretado = 0, px = 60, fondo = VRD, tinta = NAV } = {}) {
  x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(X + 6, Y + 8, w, h, h / 2); x.fill();
  const dy = on ? 6 : 0; x.fillStyle = on ? NAV : fondo; x.strokeStyle = NAV; x.lineWidth = 6; x.beginPath(); x.roundRect(X, Y + dy, w, h, h / 2); x.fill(); x.stroke();
  x.fillStyle = on ? VRD : tinta; ajustar(x, txt, 900, px, w - 40); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, X + w / 2, Y + h / 2 + 4 + dy);
  if (apretado > 0) { x.fillStyle = `rgba(11,18,32,${0.3 * apretado})`; x.beginPath(); x.arc(X + w * 0.6, Y + h / 2 + 8, 70 * (0.5 + 0.5 * apretado), 0, 7); x.fill(); }
}
function tarjetaOk(x, X, Y, w, h, l1, l2) {
  x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(X + 8, Y + 10, w, h, 34); x.fill();
  x.fillStyle = VRD; x.strokeStyle = NAV; x.lineWidth = 8; x.beginPath(); x.roundRect(X, Y, w, h, 34); x.fill(); x.stroke();
  x.fillStyle = NAV; x.beginPath(); x.arc(X + 92, Y + h / 2, 58, 0, 7); x.fill(); tilde(x, X + 93, Y + h / 2 + 2, 54, VRD, 16);
  x.fillStyle = NAV; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 84); x.fillText(l1, X + 178, Y + h * 0.34);
  ajustar(x, l2, 800, 58, w - 200); x.fillText(l2, X + 178, Y + h * 0.71);
}
// P2 · la ficha de cartón. e = { k: 0..1 la tercera línea escribiéndose, bir: la birome a la vista }
const L3 = "31/12 · 17:50 · cohetes";
function dibujarFicha(x, W, H, e) {
  x.fillStyle = "#f3ecd4"; x.fillRect(0, 0, W, H); x.fillStyle = "#5ce611"; x.fillRect(0, 0, W, 26);
  x.strokeStyle = "#b9c8dc"; x.lineWidth = 4; for (let y = 640; y < H - 40; y += 150) { x.beginPath(); x.moveTo(40, y + 36); x.lineTo(W - 40, y + 36); x.stroke(); }
  x.strokeStyle = "#e3a59d"; x.lineWidth = 5; x.beginPath(); x.moveTo(40, 250); x.lineTo(W - 40, 250); x.stroke();
  x.fillStyle = NAV; x.textAlign = "left"; x.textBaseline = "alphabetic";
  x.font = CAVF(700, 165); x.fillText("SIMÓN", 60, 200); const ws = x.measureText("SIMÓN").width; x.font = CAVF(700, 100); x.fillText("· de Walter", 60 + ws + 18, 196);
  x.fillStyle = "#b04a40"; x.font = CAVF(700, 124); x.fillText("Miedo a los cohetes", 60, 410); const wm = x.measureText("Miedo a los cohetes").width;
  x.strokeStyle = "#b04a40"; x.lineWidth = 9; x.lineCap = "round"; x.beginPath(); x.moveTo(64, 446); x.quadraticCurveTo(60 + wm / 2, 434, 60 + wm, 444); x.moveTo(84, 472); x.quadraticCurveTo(60 + wm / 2, 462, 40 + wm, 470); x.stroke();
  x.fillStyle = NAV2; x.font = CAVF(700, 104); x.fillText("31/12 · 18:20 · cohetes", 60, 655); x.fillText("31/12 · 18:00 · cohetes", 60, 805);
  const n = Math.round(L3.length * e.k); x.fillStyle = "#1c4fa0"; x.fillText(L3.slice(0, n), 60, 955);
  if (e.bir) { const px = 60 + x.measureText(L3.slice(0, n)).width + 6, py = 945 + (n % 2 ? -14 : 6); x.save(); x.translate(px, py); x.rotate(2.45); x.fillStyle = "#d9b48a"; x.beginPath(); x.moveTo(0, 0); x.lineTo(-13, -44); x.lineTo(13, -44); x.closePath(); x.fill(); x.fillStyle = NAV; x.beginPath(); x.moveTo(0, 0); x.lineTo(-4, -14); x.lineTo(4, -14); x.closePath(); x.fill(); x.fillStyle = "#5ce611"; x.strokeStyle = NAV; x.lineWidth = 6; x.beginPath(); x.roundRect(-20, -410, 40, 368, 12); x.fill(); x.stroke(); x.fillStyle = NAV; x.fillRect(-20, -330, 40, 26); x.beginPath(); x.roundRect(-13, -442, 26, 34, 8); x.fill(); x.restore(); }
}
const cabTab = (x, W, H, titulo, px = 62) => { x.fillStyle = CRM; x.fillRect(0, 0, W, H); x.fillStyle = NAV2; x.fillRect(0, 0, W, 180); x.fillStyle = VRD; x.fillRect(0, 180, W, 10); avatar(x, AV_VET, 96, 90, 58); x.fillStyle = CRM; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, titulo, 900, px, W - 210); x.fillText(titulo, 176, 92); };
// Q1 · los avisos que salen solos. e = { n: cuántas filas con el tilde }
const PACS = [["Simón", "simon"], ["Coco", "coco"], ["Mora", "mora"], ["Lola", "lola"]];
function dibujarAvisos(x, W, H, e) {
  cabTab(x, W, H, "Miedo a los cohetes", 66);
  x.fillStyle = NAV; x.textAlign = "left"; x.font = F(900, 74); x.fillText("23 pacientes", 44, 262); x.fillStyle = VERD; x.font = F(800, 50); x.textAlign = "right"; x.fillText("16/11", W - 44, 264);
  PACS.forEach(([n, f], i) => {
    const y = 326 + i * 188, ok = i < e.n; x.fillStyle = ok ? "#e4f7d6" : "#ffffff"; x.strokeStyle = ok ? VERD : NAV2; x.lineWidth = 6; x.beginPath(); x.roundRect(30, y, W - 60, 168, 28); x.fill(); x.stroke();
    avatar(x, FOTO[f], 122, y + 84, 62); x.fillStyle = NAV; x.textAlign = "left"; x.font = F(900, 66); x.fillText(n, 210, y + 56); x.fillStyle = ok ? "#2d7a07" : "#5a6070"; x.font = F(800, 50); x.fillText(ok ? "aviso enviado" : "por salir…", 210, y + 122);
    if (ok) okCirc(x, W - 104, y + 84, 46);
  });
  x.fillStyle = NAV2; x.beginPath(); x.roundRect(30, H - 138, W - 60, 108, 54); x.fill(); x.fillStyle = CRM; x.font = F(800, 54); x.textAlign = "center"; x.fillText("Sale solo, todos los años", W / 2, H - 82);
}
// Q2 · el celular de Walter. e = { toque, ok }
function dibujarChat(x, W, H, e) {
  cabChat(x, W, H, "Veterinaria Inés", "16 de noviembre", AV_VET);
  const px = 86, ls = ["Hola, Walter.", "Simón les tiene", "miedo a los", "cohetes.", "¿Te reservo", "consulta?"];
  const w = W - 96, h = ls.length * px * 1.25 + 60; x.fillStyle = NAV2; x.strokeStyle = NAV; x.lineWidth = 5; x.beginPath(); x.roundRect(26, 226, w, h, [8, 34, 34, 34]); x.fill(); x.stroke();
  x.fillStyle = CRM; x.textAlign = "left"; x.textBaseline = "middle"; ls.forEach((l, i) => { x.font = F(i > 3 ? 900 : 700, px); x.fillText(l, 60, 226 + 34 + px * 0.62 + i * px * 1.25); });
  const y = 226 + h + 34;
  if (e.ok) tarjetaOk(x, 26, y + 20, W - 60, 250, "Reservado", "Simón · 24/11 · 10:00");
  else { boton(x, 26, y, W - 60, 156, "24/11 · 10:00", { px: 84, apretado: e.toque }); boton(x, 26, y + 184, W - 60, 124, "Otro día", { px: 60, fondo: CRM }); }
}
// Q4 · el panel de diciembre. e = { n: semanas llenas 0..4 (con fracción), r: 0..3 renglones de abajo }
const SEM = [["23/11", 6], ["30/11", 6], ["7/12", 5], ["14/12", 4]];
function dibujarDiciembre(x, W, H, e) {
  cabTab(x, W, H, "Consultas por cohetes", 66);
  x.fillStyle = NAV2; x.textAlign = "left"; x.font = F(800, 50); x.fillText("Semana del", 40, 238);
  SEM.forEach(([d, n], i) => {
    const y = 268 + i * 136, k = cl(e.n - i); x.fillStyle = NAV; x.textAlign = "left"; x.font = F(900, 60); x.fillText(d, 40, y + 58);
    const X0 = 236, bw = 92; for (let j = 0; j < 6; j++) { const on = j < Math.round(n * k); x.fillStyle = on ? VRD : "#dcd9cb"; x.strokeStyle = on ? NAV : "#b4b2a3"; x.lineWidth = 5; x.beginPath(); x.roundRect(X0 + j * bw, y + 14, bw - 12, 90, 16); x.fill(); x.stroke(); }
    if (k > 0) { x.fillStyle = NAV; x.textAlign = "right"; x.font = F(900, 76); x.fillText(String(Math.round(n * k)), W - 40, y + 62); }
  });
  let y = 824; const ren = (a, b, i) => { if (e.r <= i) { x.fillStyle = "#dcd9cb"; x.beginPath(); x.roundRect(30, y + i * 124, W - 60, 110, 24); x.fill(); return; } x.fillStyle = "#ffffff"; x.strokeStyle = NAV2; x.lineWidth = 5; x.beginPath(); x.roundRect(30, y + i * 124, W - 60, 110, 24); x.fill(); x.stroke(); x.fillStyle = NAV2; x.textAlign = "left"; x.font = F(800, 56); x.fillText(a, 64, y + i * 124 + 57); x.fillStyle = NAV; x.textAlign = "right"; x.font = F(900, 60); x.fillText(b, W - 64, y + i * 124 + 57); };
  ren("Reservaron:", "21 de 23", 0); ren("Para llamar:", "2", 1);
  if (e.r <= 2) { x.fillStyle = "#dcd9cb"; x.beginPath(); x.roundRect(30, y + 250, W - 60, 136, 30); x.fill(); }
  if (e.r > 2) { x.fillStyle = VRD; x.strokeStyle = NAV; x.lineWidth = 7; x.beginPath(); x.roundRect(30, y + 250, W - 60, 136, 30); x.fill(); x.stroke(); x.fillStyle = NAV; x.textAlign = "left"; ajustar(x, "21 × $ 1.500 = $ 31.500", 900, 62, W - 210); x.fillText("21 × $ 1.500 = $ 31.500", 60, y + 321); okCirc(x, W - 88, y + 318, 40, CRM); }
}
// Q5 · la ficha nueva: WALTER. e = { m: tilde de miedo, a: el próximo aviso }
function dibujarNueva(x, W, H, e) {
  cabTab(x, W, H, "Ficha nueva", 76);
  avatar(x, FOTO.walter, W / 2, 400, 170); x.fillStyle = NAV; x.textAlign = "center"; x.font = F(900, 150); x.fillText("WALTER", W / 2, 672);
  x.fillStyle = "#ffffff"; x.strokeStyle = e.m ? VERD : NAV2; x.lineWidth = 7; x.beginPath(); x.roundRect(30, 790, W - 60, 170, 30); x.fill(); x.stroke(); x.fillStyle = NAV; x.textAlign = "left"; ajustar(x, "Miedo a los cohetes", 900, 68, W - 230); x.fillText("Miedo a los cohetes", 64, 877); if (e.m) okCirc(x, W - 104, 875, 48);
  if (e.a) { x.fillStyle = NAV2; x.beginPath(); x.roundRect(30, 996, W - 60, 170, 30); x.fill(); x.fillStyle = VRD; ajustar(x, "Próximo aviso: noviembre", 900, 62, W - 130); x.textAlign = "center"; x.fillText("Próximo aviso: noviembre", W / 2, 1084); }
}
// Q3 · la tablet del consultorio
function dibujarHecha(x, W, H, e) {
  cabTab(x, W, H, "24 de noviembre · 10:00", 60); avatar(x, FOTO.simon, W / 2, 440, 200); x.fillStyle = NAV; x.textAlign = "center"; x.font = F(900, 160); x.fillText("Simón", W / 2, 760);
  x.fillStyle = e.ok ? VRD : "#ffffff"; x.strokeStyle = NAV; x.lineWidth = 8; x.beginPath(); x.roundRect(30, 890, W - 60, 230, 40); x.fill(); x.stroke(); x.fillStyle = NAV; x.textAlign = "left"; x.font = F(900, 78); x.fillText(e.ok ? "Consulta hecha" : "En consulta…", 70, 1008); if (e.ok) okCirc(x, W - 122, 1005, 58, CRM);
}
function dibujarCelW(x, W, H) { x.fillStyle = NAV2; x.fillRect(0, 0, W, H); x.fillStyle = VRD; x.beginPath(); x.roundRect(30, 330, W - 60, 400, 50); x.fill(); x.fillStyle = NAV; x.beginPath(); x.arc(W / 2, 460, 80, 0, 7); x.fill(); tilde(x, W / 2, 462, 76, VRD, 20); x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 110); x.fillText("10:00", W / 2, 640); pantW.needsUpdate = true; }
dibujarCelW(pantW.userData.x, 520, 1060);
const INS_F = (() => { const I = { g: new THREE.Group(), IW: FW, IH: FH }; crearFondoInserto(I.g, [0x16243d, 0x1f3254, 0x1f3254]); const c = crearCelInserto(FW, FH, 540, 1000, 10, { funda: 0xd9d0b4 }); I.g.add(c.g); I.tex = c.tex; pegarACamara(I.g, camera, 10); I.g.visible = false; return I; })();
const INS_T = inserto([0x0b1220, 0x1f3254, 0x1f3254], 900, 1230, 1010, 46, { funda: 0x0b1220 });
const INS_W = inserto([0x16243d, 0x1f3254, 0x1f3254], 860, 1330, 985, 34, { camara: true, funda: 0x365f28 });
const INSERTOS = [INS_F, INS_T, INS_W];
let cF = "", cT = "", cW = "", cM = "", cC = "", c3 = "";
function upd(tex, W, H, f, e, kk, prev) { const k = kk + JSON.stringify(e); if (k === prev) return prev; f(tex.userData.x, W, H, e); tex.needsUpdate = true; return k; }
function dibujarInterfaz(t) {
  const pa = planoActual, tq = (t0) => Math.round(Math.sin(sg(t, t0 - 0.12, t0 + 0.1) * Math.PI) * 4) / 4;
  const k3 = Math.round(sg(t, T.esc3, T.esc3 + 0.85) * 23) / 23;
  if (pa === "P2i") cF = upd(INS_F.tex, FW, FH, dibujarFicha, { k: k3, bir: k3 > 0 && t < T.esc3 + 0.95 }, "f", cF);
  c3 = upd(fichaT, FW, FH, dibujarFicha, { k: t >= T.p2v ? 1 : 0, bir: false }, "g", c3);
  if (pa === "Q1i") cT = upd(INS_T.tex, 900, 1230, dibujarAvisos, { n: T.til.filter((a) => t >= a).length }, "av", cT);
  if (pa === "Q2") cW = upd(INS_W.tex, 860, 1330, dibujarChat, { toque: tq(T.toca), ok: t >= T.reservado }, "ch", cW);
  if (pa === "Q4") cT = upd(INS_T.tex, 900, 1230, dibujarDiciembre, { n: Math.round(T.sem.reduce((a, s) => a + sg(t, s, s + 0.15), 0) * 12) / 12, r: T.ren.filter((a) => t >= a).length }, "di", cT);
  if (pa === "Q5i") cT = upd(INS_T.tex, 900, 1230, dibujarNueva, { m: t >= T.nm, a: t >= T.na }, "nu", cT);
  { const m = t >= T.c ? "di" : t >= T.toca2 ? "nu" : "av"; if (m === "di") cM = upd(pantT, 900, 1230, dibujarDiciembre, { n: 4, r: 3 }, "di", cM); else if (m === "nu") cM = upd(pantT, 900, 1230, dibujarNueva, { m: false, a: false }, "nu", cM); else cM = upd(pantT, 900, 1230, dibujarAvisos, { n: t >= T.q2 ? 4 : t < T.ding ? 0 : 0 }, "av", cM); }
  if (t >= T.q3 && t < T.q4) cC = upd(pantC, 900, 1230, dibujarHecha, { ok: t >= T.hecha }, "he", cC);
}
// =====================================================================================================
// LAS TARJETAS (globos, chips, rótulos)
// =====================================================================================================
const GL = {
  c31: chip("31 de diciembre, 17:50.", 58), c16: chip("16 de noviembre.", 62), c24: chip("24 de noviembre, 10:00.", 58), cdic: chip("Noviembre y diciembre.", 62), c31b: chip("31 de diciembre, 17:50.", 58),
  w1: crearGlobo(["Doctora,", "por los [cohetes.]"], 60), w1b: crearGlobo(["Doctora,", "por los [cohetes.]"], 64),
  i2: crearGlobo(["¿Los de [hoy?]"], 80), w3: crearGlobo(["Los de las [doce.]"], 72), i4: crearGlobo(["Esto se prepara", "[antes.]"], 72), w5: crearGlobo(["¡Vine [antes!]"], 84),
  b6: crearGlobo(["El año pasado", "vino a las [seis.]"], 60, { cab: { cv: FOTO.bruno, nombre: "Bruno" } }), i7: crearGlobo(["Vas [mejorando.]"], 72),
  g1: crearGlobo(["¡Los [cohetes!]"], 62), g2: crearGlobo(["¡Los [cohetes!]"], 62),
  cont: crearTarjeta(900, 124, () => {}, { fondo: "#16243d", borde: C.cr }), contV: crearTarjeta(900, 124, () => {}, { fondo: "#16243d", borde: C.cr }),
  plata: crearRotulo([["23 fichas dicen «cohetes»", null, 56], ["23 × $ 1.500 = $ 34.500", ROJO_T, 70], ["sin agendar", ROJO_T, 60]], 56),
  pum: crearTarjeta(430, 190, (x, w, h) => { x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 130); x.fillText("¡PUM!", w / 2, h / 2 + 8); }, { fondo: "#5ce611" }),
  pum2: crearTarjeta(430, 190, (x, w, h) => { x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 130); x.fillText("¡PUM!", w / 2, h / 2 + 8); }, { fondo: "#5ce611" }),
  i8: crearGlobo(["Walter. ¿Quién", "les tiene [miedo?]"], 70), w9: crearGlobo(["[Simón.]"], 62), i8b: crearGlobo(["Walter. ¿Quién", "les tiene [miedo?]"], 70), w9b: crearGlobo(["[Simón.]"], 62),
  b11: crearGlobo(["¿Ahora? Estamos", "en [noviembre.]"], 66), i12: crearGlobo(["Por [eso.]"], 80),
  rq1: crearRotulo([["La ficha avisa sola,", "#5ce611", 58], ["semanas antes", "#5ce611", 58]], 58), rq2: crearRotulo([["WhatsApp automático:", "#5ce611", 60], ["reserva con un toque", null, 60]], 56), rq4: crearRotulo([["Repartidas,", "#5ce611", 58], ["no todas juntas", "#5ce611", 58]], 58),
  w5b: crearGlobo(["¡Vine [antes!]"], 84), i13: crearGlobo(["Ahora [sí.]"], 80), w14: crearGlobo(["[Gracias.]"], 80), i15: crearGlobo(["Te abro [ficha.]"], 76),
};
let contK = "";
function ponerCont(t, g, pasos, colores, cx, cy) {   // pasos: [[t, texto], ...]
  const n = pasos.filter(([a]) => t >= a).length; if (!n) return; const [tn, txt] = pasos[n - 1];
  if (contK !== txt) { contK = txt; redibujar(g, (x, W, H) => { x.textAlign = "center"; x.textBaseline = "middle"; const full = pasos.at(-1)[1]; ajustar(x, full, 800, 58, W - 60); const w = x.measureText(full).width; x.textAlign = "left"; x.fillStyle = colores; x.fillText(txt, (W - w) / 2, H / 2 + 4); }); }
  ponerGlobo(g, cx, cy, n === 1 ? 0.75 + 0.25 * bk(sg(t, tn, tn + 0.18)) : 1 + 0.05 * Math.sin(sg(t, tn, tn + 0.2) * Math.PI), null, 2);
}
// =====================================================================================================
// LUGARES
// =====================================================================================================
const IN_M = { x: 0.71, z: 0.62 };       // Inés detrás del mostrador
const BR_C = { x: 0.52, z: -2.0 };       // Bruno en el cartel de la puerta
const BR_F = { x: 1.42, z: 0.66 };       // Bruno en el fichero (y con la tablet en Q1)
const WA_P = { x: -0.32, z: -0.75 };     // Walter
const SI_P = { x: -0.86, z: -0.6, giro: 0.32 };   // Simón, sentado
const GE_P = { x: 0.88, z: -0.78 }, GR_P = { x: -1.08, z: -1.5 };   // Gerardo y Graciela (P3)
const FI_P = [{ x: -0.62, z: -3.2 }, { x: -1.12, z: -3.8 }, { x: -0.6, z: -4.6 }];   // la fila de la vereda
const IN_C = { x: 0.45, z: 0.95 };        // Inés a cámara (cierre)
const WA_Q = { x: CX - 0.46, z: -0.62 }, SI_Q = { x: CX + 0.16, z: -0.2, giro: -0.05 }, IN_Q = { x: CX + 0.62, z: -0.7 };   // el consultorio
const giroA = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
const deSimon = (S, x, y, z) => { const c = Math.cos(S.giro), s = Math.sin(S.giro); return V3(S.x + x * c + z * s, y, S.z - x * s + z * c); };
// =====================================================================================================
// CÁMARA: PLANOS [nombre, desde, claves | null (inserto)]; clave [t, px, py, pz, mx, my, mz, fov]
// =====================================================================================================
const CK = (globalThis.__CK || {});
const K0 = CK.K0 || [0.0, 1.85, 4.3, 0.02, 1.27, -1.5, 47], K0b = CK.K0b || [0.0, 1.82, 4.02, 0.0, 1.27, -1.5, 46];
const KI = CK.KI || [-0.25, 1.6, -1.05, 0.72, 1.46, 0.6, 46];
const KW = CK.KW || [0.42, 1.65, 1.85, -0.54, 1.32, -0.75, 46];
const KF = CK.KF || [0.8, 1.75, -2.05, 1.12, 1.42, 0.6, 50];
const K3 = CK.K3 || [0.1, 2.75, 3.5, -0.16, 0.86, -1.5, 57];
const K4 = CK.K4 || [0.15, 2.1, 1.95, -0.68, 1.12, -0.8, 53];
const K4S = CK.K4S || [-0.3, 1.0, 0.95, -0.82, 0.88, -0.6, 40];
const K4I = CK.K4I || [0.42, 1.5, -1.62, 0.63, 1.42, 0.55, 48];
const K4W = CK.K4W || [-0.1, 1.05, 1.55, -0.78, 0.8, -0.75, 42];
const KQ1 = CK.KQ1 || [0.85, 1.75, -2.2, 1.07, 1.5, 0.6, 50];
const KQ3 = CK.KQ3 || [CX - 0.1, 1.65, 3.4, CX - 0.09, 1.2, -0.7, 50];
const KQ3B = CK.KQ3B || [CX + 0.2, 1.55, 2.2, CX + 0.38, 1.18, -0.6, 45];
const KQ3T = CK.KQ3T || [CX + 0.6, 1.4, -0.72, CX + 0.62, 1.2, -1.65, 44];
const KPD = CK.KPD || [0.04, 1.45, -0.88, 0.4, 1.2, 0.12, 42];
const KT = CK.KT || [0.64, 1.65, -1.95, 0.78, 1.42, 0.6, 52];
const KC = CK.KC || [0.05, 1.55, 3.95, 0.1, 0.74, -0.2, 47];
// (r3) el bostezo y el escondite, girados alrededor de Simón (que gira igual): el mismo encuadre, con la pared del banco de
// fondo; la puerta, Graciela y la fila quedan fuera de cuadro
const GIRO_E = 1.02, SI_E = { ...SI_P, giro: SI_P.giro + GIRO_E };
const girar = ([px, py, pz, mx, my, mz, f]) => { const c = Math.cos(GIRO_E), s = Math.sin(GIRO_E), R = (x, z) => [SI_P.x + (x - SI_P.x) * c + (z - SI_P.z) * s, SI_P.z - (x - SI_P.x) * s + (z - SI_P.z) * c], a = R(px, pz), b = R(mx, mz); return [a[0], py, a[1], b[0], my, b[1], f]; };
const off = (k, d) => k.map((v, i) => v + (d[i] ?? 0));
const PLANOS = [
  ["P1", 0, [[0, ...K0], [T.p1b, ...K0b]]],
  ["P1b", T.p1b, [[T.p1b, ...KI], [T.p1c, ...off(KI, [0.04, 0, 0.05, 0, 0, 0, -1])]]],
  ["P1c", T.p1c, [[T.p1c, ...KW], [T.p1d, ...off(KW, [-0.04, 0, -0.08, 0, 0, 0, -1])]]],
  ["P1d", T.p1d, [[T.p1d, ...off(KI, [0.02, 0, 0.03, 0, 0, 0, -1])], [T.p1e, ...off(KI, [0.06, 0, 0.08, 0, 0, 0, -2])]]],
  ["P1e", T.p1e, [[T.p1e, ...off(KW, [-0.04, 0, -0.08, 0, 0, 0, -1])], [T.p1r, ...off(KW, [-0.05, 0, -0.1, 0, 0, 0, -1])]]],
  ["P1r", T.p1r, [[T.p1r, 0.75, 2.1, 0.0, 1.12, 2.57, -2.4, 19], [T.p1f, 0.77, 2.1, -0.1, 1.12, 2.57, -2.4, 18]]],
  ["P1f", T.p1f, [[T.p1f, ...off(KW, [-0.05, 0, -0.1, 0, 0, 0, -1])], [T.p2, ...off(KW, [-0.06, 0, -0.17, 0, 0, 0, -1])]]],
  ["P2", T.p2, [[T.p2, ...KF], [T.p2i, ...off(KF, [0.06, -0.02, 0.1, 0, 0, 0, -2])]]],
  ["P2i", T.p2i, null],
  ["P2v", T.p2v, [[T.p2v, ...KI], [T.p2w, ...off(KI, [0.05, 0, 0.06, 0, 0, 0, -1])]]],
  ["P2w", T.p2w, [[T.p2w, ...KW], [T.p3, ...off(KW, [-0.03, 0, -0.06, 0, 0, 0, -1])]]],
  ["P3", T.p3, [[T.p3, ...K3], [T.rot, ...off(K3, [-0.06, -0.03, -0.18, 0, 0, 0, -1])], [T.p4, ...off(K3, [-0.08, -0.04, -0.22, 0, 0, 0, -1])]]],
  ["P4", T.p4, [[T.p4, ...K4], [T.p4s, ...off(K4, [-0.02, 0, -0.06, 0, 0, 0, -1])]]],
  ["P4s", T.p4s, [[T.p4s, ...girar(K4S)], [T.p4i, ...girar(off(K4S, [-0.02, 0, -0.08, 0, 0, 0, -1]))]]],
  ["P4i", T.p4i, [[T.p4i, ...K4I], [T.p4w, ...off(K4I, [0.05, 0, 0.08, 0, 0, 0, -1])]]],
  ["P4w", T.p4w, [[T.p4w, ...girar(off(K4W, [0, 0.35, 0.1, 0, 0.75, 0, 0]))], [r2(T.p4w + 0.12), ...girar(off(K4W, [0, 0.3, 0.08, 0, 0.66, 0, 0]))], [r2(T.p4w + 0.6), ...girar(K4W)], [P1, ...girar(off(K4W, [-0.03, -0.01, -0.12, 0, 0, 0, -1]))]]],
  // ---- parte 2 ----
  ["Q1", P2, [[P2, ...KQ1], [T.q1i, ...off(KQ1, [0.05, 0, 0.12, 0, 0, 0, -1])]]],
  ["Q1i", T.q1i, null],
  ["Q1c", T.q1c, [[T.q1c, ...off(KQ1, [0.05, 0, 0.12, 0, 0, 0, -1])], [T.q2, ...off(KQ1, [0.1, 0, 0.25, 0, 0, 0, -2])]]],
  ["Q2", T.q2, null],
  ["Q3", T.q3, [[T.q3, ...KQ3], [T.q3b, ...off(KQ3, [0, 0, -0.12, 0, 0, 0, -1])]]],
  ["Q3b", T.q3b, [[T.q3b, ...KQ3B], [T.q3t, ...off(KQ3B, [0.03, 0, -0.08, 0, 0, 0, -1])]]],
  ["Q3t", T.q3t, [[T.q3t, ...KQ3T], [T.q4, ...off(KQ3T, [0, 0, -0.07, 0, 0, 0, 0])]]],
  ["Q4", T.q4, null],
  ["Q5", T.q5, [[T.q5, ...K0], [T.q5g, ...K0b]]],
  ["Q5g", T.q5g, [[T.q5g, ...off(KW, [0, 0, 0.05, 0.05, 0, 0, 1])], [T.q5p, ...off(KW, [-0.05, 0, -0.05, 0.05, 0, 0, 0])]]],
  ["Q5p", T.q5p, [[T.q5p, ...KPD], [T.q5n, ...off(KPD, [0.02, 0, 0.05, 0, 0, 0, -1])]]],
  ["Q5n", T.q5n, [[T.q5n, ...K4I], [T.q5w, ...off(K4I, [0.05, 0, 0.08, 0, 0, 0, -1])]]],
  ["Q5w", T.q5w, [[T.q5w, ...girar(K4W)], [T.q5t, ...girar(off(K4W, [-0.03, -0.01, -0.12, 0, 0, 0, -1]))]]],
  ["Q5t", T.q5t, [[T.q5t, ...KT], [T.q5i, ...off(KT, [0.04, 0, 0.06, 0, 0, 0, -1])]]],
  ["Q5i", T.q5i, null],
  ["C", T.c, [[T.c, ...KC], [DUR, ...off(KC, [0, 0, -0.14, 0, 0, 0, 0])]]],
];
// =====================================================================================================
// POSES
// =====================================================================================================
const G_WI = giroA(WA_P, IN_M), G_IW = giroA(IN_M, WA_P);
const CORRIDO = { ...CARA.neutra, ojos: { abiertos: 1 }, cejas: { alto: 0.6, ang: 0.55 }, boca: { sonrisa: 0.15, abierta: 0.12, ancho: 0.95 } };
const SUSTO = { ...CARA.sorpresa, ojos: { abiertos: 1 }, cejas: { alto: 1, ang: 0.8 }, boca: { sonrisa: -0.3, abierta: 0.45, ancho: 0.8 } };
const ORGULLO = { ...CARA.sonrisa, ojos: { abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.55, ang: 0.0 }, boca: { sonrisa: 0.9, abierta: 0, ancho: 1.15 } };
const SECA = { ...CARA.neutra, ojos: { abiertos: 0.86, tension: 0.15 }, cejas: { alto: 0.05, ang: -0.05 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.9 } };
const CEJA = { ...SECA, cejas: { alto: 0.15, ang: 0, asim: 0.55 } };
// las voces de cada uno: [clave, inicio]
const HABLA = {
  walter: [["w1", T.w1], ["w3", T.w3], ["w5", T.w5], ["w9", T.w9], ["w5", T.w5b], ["w1", T.w1b], ["w14", T.w14], ["w9", T.w9b]],
  ines: [["i2", T.i2], ["i4", T.i4], ["i7", T.i7], ["i8", T.i8], ["i12", T.i12], ["i13", T.i13], ["i8", T.i8b], ["i15", T.i15], ["i16", T.i16]],
  bruno: [["b6", T.b6], ["b11", T.b11]],
};
const hablarVoz = (quien, p, t, k) => { for (const [v, t0] of HABLA[quien]) bocaVoz(p, t, t0, ENV[v], k); };
// Walter de rodillas atrás de Simón (S): u = cuánto se asoma (0 escondido, 1 medio ojo y el pelo)
function walterEscondido(S, t, u, cara) {
  const w = deSimon(S, lerp(0.08, 0.2, u), 0, -0.6), tiembla = Math.sin(t * 38) * 0.004;
  const p = { x: w.x + tiembla, y: -0.46, z: w.z, giro: S.giro, talones: 1, inclina: lerp(0.45, 0.32, u), respira: 1.5, cabeza: { giro: 0.14, asiente: lerp(0.2, 0.04, u), ladea: lerp(0.0, -0.28, u) }, ...cara, t };
  const mI = deSimon(S, 0.235, 0.5, -0.1), mD = deSimon(S, -0.235, 0.46, -0.1);
  p.manoI = aCuerpo(walter, completarP(p), mI); p.manoD = aCuerpo(walter, completarP(p), mD); p.codoI = [1, -0.2, -0.3]; p.codoD = [-1, -0.2, -0.3];
  return p;
}
const completarP = (p) => ({ ...BRAZOS.costado, ...p });
const MIEDITO = { ojos: { abiertos: 1, tension: 0.2, x: 0.2, y: 0.15 }, cejas: { alto: 0.75, ang: 0.85 }, boca: { sonrisa: -0.35, abierta: 0, ancho: 0.75 } };
// (r3) un camino por puntos [t, x, z]: posición y giro según por dónde va; al final, el giro de llegada
function camino(t, P, gFin) {
  let i = 0; while (i < P.length - 2 && t >= P[i + 1][0]) i++; const a = P[i], b = P[i + 1], u = sg(t, a[0], b[0]), g = (q, r) => Math.atan2(r[1] - q[1], r[2] - q[2]);
  const g0 = g(a, b), g1 = i + 2 < P.length ? g(b, P[i + 2]) : gFin, gp = i > 0 ? g(P[i - 1], a) : g0;
  return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), giro: u < 0.3 ? lerp(lerp(gp, g0, 0.5), g0, u / 0.3) : u > 0.7 ? lerp(g0, lerp(g0, g1, i + 2 < P.length ? 0.5 : 1), (u - 0.7) / 0.3) : g0 };
}
function poseWalter(t) {
  const pa = planoActual;
  if (pa === "P4s" || pa === "P4i" || pa === "P4w" || pa === "Q5w" || pa === "Q5n") { const t9 = pa === "Q5w" ? T.w9b : T.w9; const p = walterEscondido(SI_E, t, eio(sg(t, t9 - 0.4, t9 - 0.05)), MIEDITO); hablarVoz("walter", p, t, 0.45); return p; }
  if (pa === "Q3" || pa === "Q3b") {
    const g = giroA(WA_Q, { x: CX + 0.2, z: 1.6 });
    const p = poseEn(t, [[0, { x: WA_Q.x, z: WA_Q.z, giro: g, ...ORGULLO, ...aC(0.15, -0.04), manoI: [0.3, 0.1, 0.12], manoD: [-0.46, 0.84, 0.2], codoD: [-1, -0.6, 0.0], codoI: [0.8, -0.5, -0.3] }], [r2(T.q3b + 0.15), { ...aC(0.35, 0.02), ...FELIZ, manoD: [-0.3, 0.4, 0.3] }, 0.35]]);
    hablarVoz("walter", p, t, 0.6); return p;
  }
  const base = { x: WA_P.x, z: WA_P.z, giro: G_WI, manoD: [-0.3, 0.12, 0.2], codoD: [-0.8, -0.5, -0.4], manoI: [0.27, 0.16, 0.24], codoI: [0.8, -0.5, -0.4] };
  if (t >= P2) {   // Q5: entra por la puerta, agitado; el pan dulce sale de atrás de la espalda
    const atras = { manoI: [0.1, 0.06, -0.3], codoI: [1, -0.1, -0.5] };
    const p = poseEn(t, [[0, { ...base, ...atras, ...CORRIDO, ...aC(0, 0) }], [r2(T.saca), { ...aC(0, 0.02), ...BUENA }, 0.3], [r2(T.saca + 0.14), { manoI: [0.33, 0.16, 0.06], codoI: [1, -0.3, -0.4] }, 0.14], [r2(T.saca + 0.36), { manoI: [0.165, 0.29, 0.37], codoI: [0.9, -0.5, 0], manoD: [-0.165, 0.29, 0.37], codoD: [-0.9, -0.5, 0], ...BUENA, cejas: { alto: 0.5, ang: 0.35 } }, 0.22]]);
    if (t < T.llega) { Object.assign(p, camino(t, [[T.entra - 0.62, -2.75, -3.42], [T.entra + 0.08, -0.62, -3.3], [T.entra + 0.42, -0.48, -2.2], [T.llega, WA_P.x, WA_P.z]], G_WI)); p.paso = 1 - sg(t, T.llega - 0.13, T.llega); p.pasoVel = 14; p.cabeza = { ...p.cabeza, giro: -0.75 * (1 - sg(t, T.entra - 0.05, T.entra + 0.2)) }; }   // (r3) viene por la vereda, desde el costado
    p.respira = 3; hablarVoz("walter", p, t, 0.6); return p;
  }
  if (pa === "P4") {
    const b = T.boom;
    const p = poseEn(t, [[0, { ...base, giro: 0.35, ...aC(0.1, 0), ...BUENA }], [r2(b + 0.1), { ...SUSTO, ...aC(-0.05, -0.05), manoI: [0.3, 0.6, 0.25], codoI: [1, -0.4, 0], aplasta: -0.05 }, 0.08], [r2(b + 0.42), { x: -0.5, z: -1.0, y: -0.17, inclina: 0.35, aplasta: 0.1, talones: 0.6, manoD: [-0.16, 0.42, 0.3], manoI: [0.2, 0.45, 0.28] }, 0.22]]);
    return p;
  }
  const p = poseEn(t, [
    [0, { ...base, ...CORRIDO, ...aC(0, 0) }],
    [r2(T.w3 - 0.05), { ...aC(0.02, 0.02, 0.08), ...CARA.neutra, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.4, abierta: 0, ancho: 1 } }, 0.25],
    [r2(T.p1e + 0.02), { ...CARA.neutra, ...aC(0, 0.02), cejas: { alto: 0.3, ang: 0.3 } }, 0.02],
    [r2(T.p1e + 0.28), { ...aC(0.24, -0.2), torso: 0.06, ojos: { abiertos: 1, x: 1, y: 0.7 }, cejas: { alto: 0.5, ang: 0.1 } }, 0.2],
    [r2(T.p1f + 0.18), { ...aC(0.0, -0.05), torso: 0, ...ORGULLO, manoI: [0.32, 0.5, 0.28], codoI: [0.9, -0.5, 0] }, 0.22],
    [r2(T.p2v), { ...aC(0, -0.06), ...ORGULLO, ojos: { abiertos: 1, feliz: 0.5 }, manoI: [0.27, 0.16, 0.24], codoI: [0.8, -0.5, -0.4] }, 0.1],
    [r2(T.camp[1]), { ...aC(-0.5, 0), ...CARA.neutra, cejas: { alto: 0.4, ang: 0.2 } }, 0.25],
  ]);
  p.respira = t < T.p1c ? 3 : 1.2; hablarVoz("walter", p, t, 0.6); return p;
}
function poseInes(t) {
  const pa = planoActual, base = { x: IN_M.x, z: IN_M.z, giro: G_IW };
  let p;
  if (pa === "C") p = poseEn(t, [[0, { x: IN_C.x, z: IN_C.z, giro: -0.03, ...aC(0, 0.02), ...CARA.sonrisa, manoI: [0.27, 0.02, 0.22], codoI: [0.8, -0.6, -0.1], manoD: [-0.2, 0.12, 0.36], codoD: [-0.8, -0.6, -0.1] }], [r2(T.i16 + 1.2), { ...aC(0.05, 0, 0.05), ...BUENA }, 0.5], [r2(T.i16 + 2.5), { ...aC(0, 0.02, 0), ...FELIZ }, 0.5]]);
  else if (pa === "Q3" || pa === "Q3b") {
    const g = giroA(IN_Q, { x: CX - 0.1, z: 0.9 });
    p = poseEn(t, [[0, { x: IN_Q.x, z: IN_Q.z, giro: g, ...aC(-0.15, 0.02), ...CARA.neutra, ...BRAZOS.costado }], [r2(T.q3b + 0.02), { ...aC(-0.05, 0.12), ...MEDIA, inclina: 0.12 }, 0.02], [r2(T.i13 + 0.7), { ...BUENA }, 0.3]]);
    if (pa === "Q3b") { p.t = t; manoA(ines, p, "D", deSimon(SI_Q, 0.2, 0.74 + Math.sin(t * 7) * 0.015, -0.16), 1, [-0.8, -0.3, 0.2]); }
  } else if (pa === "P4i" || pa === "Q5n") {   // se asoma por el mostrador, buscándolo
    const t0 = pa === "P4i" ? T.p4i : T.q5n;
    p = poseEn(t, [[0, { ...base, z: 0.56, giro: Math.PI + 0.12, inclina: 0.08, ...aC(0.1, 0.05), ...CEJA, ...BRAZOS.costado }], [r2(t0 + 0.75), { inclina: 0.2, ...aC(-0.3, 0.06), ...CEJA, cejas: { alto: 0.45, ang: 0.15, asim: 0.4 }, ojos: { abiertos: 1, y: -0.5, x: -0.4 } }, 0.5]]);
  } else if (pa === "Q1" || pa === "Q1c") {
    p = poseEn(t, [[0, { x: 0.66, z: 0.64, giro: Math.PI - 0.12, ...aC(0.12, 0.16), ...LEE, ojos: { abiertos: 0.75, y: -0.6 }, cejas: { alto: 0.1, ang: 0.1 }, ...BRAZOS.costado }], [r2(T.i12 - 0.05), { ...aC(0.1, 0.12), ...MEDIA, ojos: { abiertos: 0.78, y: -0.4 } }, 0.2]]);
  } else if (pa === "Q5t") {
    p = poseEn(t, [[0, { ...base, x: 0.78, z: 0.66, giro: Math.PI - 0.1, inclina: 0.06, ...aC(0.2, 0.14), ...SECA, ojos: { abiertos: 0.85, y: -0.5 }, ...BRAZOS.costado }], [r2(T.i15 + 0.5), { ...aC(0.1, 0.05), ...MEDIA }, 0.3]]);
    p.t = t; const u = Math.sin(sg(t, T.toca2 - 0.3, T.toca2 + 0.25) * Math.PI); manoA(ines, p, "I", TABM.localToWorld(V3(-0.02, 0.24, 0.2 - 0.09 * u)), 1, [0.8, -0.6, 0.1]); p.dedoI = 1; p.dedoD = 0;
  } else if (t >= P2) {   // Q5: congelada; mira a Bruno; vuelve
    p = poseEn(t, [[0, { ...base, giro: G_IW, ...aC(0, 0.02), ...SECA, ...BRAZOS.costado }], [r2(T.w1b + LEN.w1 + 0.2), { ...aC(0.55, 0), ojos: { abiertos: 1 }, cejas: { alto: 0.4, ang: 0 } }, 0.2]]);
  } else p = poseEn(t, [
    [0, { ...base, ...aC(0, 0.02), ...SECA, ...BRAZOS.costado }],
    [r2(T.i2 + 0.7), { ...aC(0.0, 0.02), ...CEJA }, 0.2],
    [r2(T.p1d), { ...aC(0.0, 0.05, 0.05), ...SECA }, 0.02],
    [r2(T.i4 + 1.0), { ...aC(0.0, 0.08, 0.0), ...SECA, cejas: { alto: 0.25, ang: 0.2 } }, 0.3],
    [r2(T.p2), { ...aC(-0.5, 0.08), ...CEJA, ...BRAZOS.costado }, 0.02],
    [r2(T.p2v + 0.02), { ...aC(0.35, 0.14), ...LEE }, 0.02],
    [r2(T.i7), { ...aC(0.0, 0.0), ...CEJA }, 0.22],
    [r2(T.i7 + 0.8), { ...MEDIA, ...aC(0.02, 0.02, 0.05) }, 0.25],
    [r2(T.p3), { ...aC(0.2, 0.02), ...SECA, ...BRAZOS.costado }, 0.02],
  ]);
  if (p.ojos.abiertos > 0.5) p.ojos.abiertos = Math.max(0.96, p.ojos.abiertos);   // (r3) sin el párpado, que asomaba por el flequillo
  p.t = t; hablarVoz("ines", p, t, 0.55); return p;
}
const MANO_CARTEL = V3(0.37, 1.55, ZF + 0.12);
function poseBruno(t) {
  const pa = planoActual, enCartel = { x: BR_C.x + 0.08, z: BR_C.z, giro: -0.35 };
  let p;
  if (pa === "P2") {
    const a = T.p2;
    p = poseEn(t, [[0, { x: BR_F.x, z: BR_F.z, giro: Math.PI - 0.1, inclina: 0.15, ...aC(-0.3, 0.2), ...LEE, ojos: { abiertos: 0.84, y: -0.8 }, ...BRAZOS.costado, manoI: [0.2, 0.5, 0.35], codoI: [0.8, -0.5, -0.2] }], [r2(a + 0.45), { inclina: 0.03, ...aC(0.35, 0.1), ...LEE, ojos: { abiertos: 0.84, y: -0.8 } }, 0.3]]);
    p.t = t; const u = sg(t, a + 0.08, a + 0.42), c = V3(FICHERO.position.x - 0.08, MOS.alto + 0.36, FICHERO.position.z + 0.33), f = V3(BR_F.x - 0.28, 1.17, BR_F.z - 0.34); c.lerp(f, eio(u)); c.y -= 0.06 * Math.sin(u * Math.PI); manoA(bruno, p, "I", c, 1, [0.6, -1, -0.2]);
    return p;
  }
  if (pa === "Q1" || pa === "Q1c") {
    p = poseEn(t, [[0, { x: 1.42, z: 0.68, giro: Math.PI + 0.1, ...aC(-0.05, 0.08), ...CARA.neutra, manoI: [0.27, 0.1, 0.16], manoD: [-0.1, 0.47, 0.32], codoD: [-0.9, -0.5, 0], codoI: [0.8, -0.5, -0.3] }], [r2(T.ding + 0.25), { ...aC(0.12, 0.2), ojos: { abiertos: 1, y: -0.5 }, cejas: { alto: 0.6, ang: 0.1 } }, 0.22], [r2(T.q1c + 0.02), { ...aC(0.28, 0.04), ...CARA.incredula, ojos: { abiertos: 1 }, cejas: { alto: 0.5, ang: 0.2, asim: 0.4 } }, 0.02], [r2(T.i12 + 0.45), { ...aC(0.0, 0.0), ...CARA.neutra, ojos: { abiertos: 1 }, cejas: { alto: 0.7, ang: 0.1 } }, 0.2]]);
    p.t = t; hablarVoz("bruno", p, t, 0.55); return p;
  }
  // en el cartel: la mano (su derecha) en el borde, por darlo vuelta
  const mira = giroA(BR_C, WA_P) + 0.35;
  if (t >= P2) p = poseEn(t, [[0, { ...enCartel, ...aC(-0.1, 0.02), ...CARA.neutra, ...BRAZOS.costado }], [r2(T.entra + 0.2), { ...aC(-0.55, 0.02), cejas: { alto: 0.5, ang: 0.3 }, ojos: { abiertos: 1 } }, 0.2], [r2(T.w1b + LEN.w1 + 0.2), { ...aC(0.35, 0), cejas: { alto: 0.6, ang: 0.4 } }, 0.2]]);
  else p = poseEn(t, [[0, { ...enCartel, ...aC(-0.35, 0.02), ...CARA.neutra, cejas: { alto: 0.4, ang: 0.4 }, ...BRAZOS.costado }], [r2(T.camp[1] + 0.15), { ...aC(-0.4, 0.0), ...CARA.neutra, cejas: { alto: 0.7, ang: 0.5 }, ojos: { abiertos: 1 } }, 0.15], [r2(T.camp[2] + 0.4), { ...aC(0.0, 0.12), ...CARA.resignado, ojos: { abiertos: 0.84, tension: 0 } }, 0.3]]);
  p.t = t;
  const agarra = t < P2 ? 1 - sg(t, T.camp[2] + 0.1, T.camp[2] + 0.4) : pa === "C" ? 1 - sg(t, T.gira + 0.28, T.gira + 0.6) : 1;
  const giraC = pa === "C" ? Math.sin(sg(t, T.gira, T.gira + 0.5) * Math.PI) : 0;
  if (pa === "C") { p.x = -0.62; p.giro = 0.35; p.cabeza = { giro: 0.15, asiente: 0.0, ladea: 0.03 }; manoA(bruno, p, "I", V3(-0.31 - 0.08 * giraC, 1.5, ZF + 0.14 + 0.1 * giraC), agarra, [0.6, -0.8, 0.1]); return p; }
  manoA(bruno, p, "D", MANO_CARTEL.clone().add(V3(-0.12 * giraC, 0, 0.1 * giraC)), agarra, [-0.6, -0.8, 0.1]);
  return p;
}
const enBrazos = { ...CARA.neutra, manoI: [0.24, 0.14, 0.3], manoD: [-0.04, 0.1, 0.36], codoI: [0.8, -0.6, 0], codoD: [-0.8, -0.6, 0] };
function poseDueno(per, P0, t, t0, k) {   // entra con la campanita (de afuera a su lugar en 0,3 s) y se queda, agitado
  if (per === graciela && t < t0 + 0.42) return { ...enBrazos, ...CORRIDO, ...camino(t, [[t0 - 0.42, -2.75, -3.15], [t0, -0.75, -3.0], [t0 + 0.42, P0.x, P0.z]], giroA(P0, IN_M)), cabeza: { giro: -0.75 * (1 - sg(t, t0 - 0.1, t0 + 0.15)), asiente: 0, ladea: 0 }, paso: 1 - sg(t, t0 + 0.32, t0 + 0.42), pasoVel: 16, respira: 2.5, t: t + k };   // (r3) desde el costado de la vereda
  const v = FILA.includes(per) ? sg(t, t0 - 0.5, t0 + 0.42) : sg(t, t0 - 0.06, t0 + 0.42), u = eio(v) * 0.5 + v * 0.5, g = giroA(P0, IN_M), D = k <= 2 && P0.z > -2.4 ? { x: -0.7, z: -2.95 } : { x: P0.x + 2.6, z: P0.z };   // (r1) entran caminando por la puerta; la fila llega por la vereda
  return { x: lerp(D.x, P0.x, u), z: lerp(D.z, P0.z, u), giro: u < 0.7 ? giroA(D, P0) : lerp(giroA(D, P0), g, (u - 0.7) / 0.3), ...enBrazos, ...CORRIDO, cabeza: { giro: 0.0, asiente: 0.0, ladea: 0.05 * k }, paso: 1 - sg(v, 0.8, 1), pasoVel: 16, respira: 2.5, t: t + k };
}
function poseSimon(t) {
  const pa = planoActual, S = pa === "Q3" || pa === "Q3b" ? SI_Q : pa === "C" ? { x: -0.36, z: 0.45, giro: 0.08 } : pa === "P4s" || pa === "P4w" || pa === "Q5w" ? SI_E : SI_P;
  const p = { ...S, sentado: 1, cola: 0.12, colaAlta: 0.4, orejas: 0.55, cejas: 0.15, jadeo: 0, ojos: { abiertos: 0.9 }, cabeza: { giro: 0.05, asiente: -0.02, ladea: 0.04 }, t };
  if (pa === "Q3" || pa === "Q3b") { p.cola = 0.9; p.colaAlta = 0.9; p.jadeo = 0.6; p.orejas = 0.8; p.cabeza = { giro: -0.05, asiente: -0.05, ladea: 0.1 * Math.sin(t * 2.2) }; p.ojos = { abiertos: 1 }; }
  if (pa === "C") { p.cola = 0.8; p.colaAlta = 0.8; p.jadeo = 0.5; p.cabeza = { giro: 0.1, asiente: -0.04, ladea: 0.12 }; }
  if (pa === "P4s") { const b = Math.sin(sg(t, T.p4s + 0.12, T.p4s + 1.02) * Math.PI), k = Math.pow(b, 0.7); p.bostezo = k; p.ojos.abiertos = lerp(0.85, 0.1, k); p.cabeza = { giro: 0.05, asiente: -0.02 - 0.3 * k, ladea: 0.05 }; p.cola = 0; }
  if (pa === "P4w" || pa === "Q5w") { const a = (pa === "P4w" ? T.w9 : T.w9b) + 0.35, u = eio(sg(t, a, a + 0.3)); p.cola = 0; p.ojos.abiertos = lerp(0.72, 1, u); p.cabeza = { giro: lerp(-0.28, 0.08, u), asiente: lerp(0.04, -0.02, u), ladea: lerp(0, 0.16, u) }; p.cejas = lerp(0, 0.7, u); }
  if (pa === "Q5" && t < T.llega + 0.05) { Object.assign(p, camino(t, [[T.entra - 0.62, -2.2, -2.85], [T.entra - 0.02, -0.82, -2.85], [T.entra + 0.36, -0.9, -1.75], [T.llega, SI_P.x, SI_P.z]], SI_P.giro)); p.sentado = eio(sg(t, T.llega - 0.25, T.llega + 0.05)); p.paso = p.sentado < 0.5 ? 1 : 0; p.pasoVel = 15; }
  return p;
}
// =====================================================================================================
// RENDER
// =====================================================================================================
function luces(tarde, con) {
  scene.background.set(0x0b1220);
  cielo.color.set(0xf8faf8); cielo.groundColor.set(0x8a8a80); cielo.intensity = 1.9; relleno.intensity = 0.8; sol.intensity = tarde ? 1.35 : 1.45; sol.color.set(tarde ? 0xffeed6 : 0xf6f8ff);
  const x = con ? CX : 0; sol.position.set(x + 1.4, 6.5, 2.4); sol.target.position.set(x - 0.2, 0.5, -0.8); relleno.position.set(x + 1, 3, 9); relleno.target.position.set(x, 1, 0); sol.target.updateMatrixWorld(); relleno.target.updateMatrixWorld();
  CIELO.material.color.set(tarde ? 0xf3dcae : 0xbcd9ea);
}
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0]; const pa = planoActual, ins = pl[2] === null, p2 = t >= P2;
  const con = pa === "Q3" || pa === "Q3b" || pa === "Q3t", dia31 = !p2 || t >= T.q5;
  luces(dia31, con); dibujarInterfaz(t);
  REC.visible = CALLE.visible = CIELO.visible = HOJA.visible = CAMPA.visible = LETRERO.visible = RELOJ.visible = !con; for (const o of CARTEL) o.visible = false; CON.visible = con;   // el cartel, cortado por el borde en todos los planos: no se usa
  // ---- quién está ----
  const esta = (...l) => l.includes(pa);
  const escond = esta("P4s", "P4w", "Q5w"); MOSTR.visible = !con && !escond;
  const sala = pa === "P4";   // (r3) los de P3 siguen ahí en el remate; en el bostezo y el escondite se mira hacia el banco
  const V = {
    walter: esta("P1", "P1c", "P1e", "P1f", "P2w", "P3", "P4", "P4w", "Q3", "Q5g", "Q5w") || (pa === "Q5" && t >= T.entra - 0.62),
    ines: esta("P1", "P1b", "P1d", "P2", "P2v", "P4i", "Q1", "Q1c", "Q3", "Q3b", "Q5", "Q5n", "Q5t", "C"),
    bruno: esta("P1", "P2", "P3", "P4", "Q1", "Q1c", "Q5", "C"),
    gerardo: (pa === "P3" && t >= T.camp[0] - 0.06) || (sala && !p2), graciela: (pa === "P3" && t >= T.camp[1] - 0.42) || (sala && !p2), fila: (pa === "P3" && t >= T.camp[2] - 0.5) || (sala && !p2),
  };
  V.simon = V.walter || pa === "C" || pa === "P4s" || pa === "Q3b";
  walter.raiz.visible = V.walter; ines.raiz.visible = V.ines; bruno.raiz.visible = V.bruno; gerardo.raiz.visible = V.gerardo; graciela.raiz.visible = V.graciela; for (const f of FILA) f.raiz.visible = V.fila;
  simon.raiz.visible = V.simon; coco.raiz.visible = V.gerardo; mora.raiz.visible = V.graciela; lola.raiz.visible = pancho.raiz.visible = toto.raiz.visible = V.fila;
  // ---- poses ----
  CARTERA.visible = !p2 || t >= T.q5;
  if (V.simon) ponerPerro(simon, poseSimon(t));
  if (V.walter) walter.poner(poseWalter(t));
  if (V.ines) ines.poner(poseInes(t));
  if (V.bruno) bruno.poner(poseBruno(t));
  const conPerro = (per, d, pose, L, gr) => { per.poner(pose); per.raiz.updateMatrixWorld(true); const c = per.cuerpo.localToWorld(L.clone()); ponerPerro(d, { x: c.x, y: c.y, z: c.z, giro: pose.giro + gr, sentado: 1, cola: 0.05, orejas: 0.6, cejas: 0.1, jadeo: 0, ojos: { abiertos: 0.95 }, cabeza: { giro: 0.1, asiente: 0.02, ladea: 0.06 }, t: 0.4 }); };
  if (V.gerardo) conPerro(gerardo, coco, poseDueno(gerardo, GE_P, t, T.camp[0], 1), V3(0.12, 0.06, 0.25), 0.2);
  if (V.graciela) conPerro(graciela, mora, poseDueno(graciela, GR_P, t, T.camp[1], 2), V3(0.12, 0.06, 0.25), 0.2);
  if (V.fila) FILA.forEach((f, i) => conPerro(f, [lola, pancho, toto][i], { ...poseDueno(f, FI_P[i], t, T.camp[2], i + 1), ...(t > T.camp[2] + 0.42 ? { giro: 0.12 * (i - 1) + 0.15 } : {}) }, V3(0.12, 0.06, 0.25), 0.1));
  // ---- la correa ----
  const cv = V.simon && pa !== "C"; for (const c of CORREAS) c.visible = cv;
  if (cv) { simon.collar.updateMatrixWorld(true); const S = pa === "Q3" || pa === "Q3b" ? SI_Q : escond ? SI_E : SI_P;
    if (pa === "Q3" || pa === "Q3b") ponerCorrea(pa === "Q3b" ? V3(CX - 0.55, 1.0, -0.5) : manoMundo(walter, "I", _a).clone(), simon.collar.localToWorld(V3(-0.09, 0, 0.05)), 0.14);
    else if (pa === "P4s" || pa === "P4w" || pa === "Q5w") ponerCorrea(deSimon(S, -0.5, 0.012, -0.32), simon.collar.localToWorld(V3(-0.1, -0.01, 0.03)), 0.12);
    else ponerCorrea(manoMundo(walter, "D", _a).clone(), simon.collar.localToWorld(V3(0.09, 0, 0.05)), 0.1); }
  // ---- objetos ----
  TABM.visible = p2 && !con && pa !== "Q5n" && !escond; TABC.visible = con; FICHERO.visible = !con && !escond; FCAJON.position.z = pa === "P2" ? 0.24 * eo(sg(t, T.p2, T.p2 + 0.25)) : 0;
  FICHA.visible = pa === "P2" && t > T.p2 + 0.14; if (FICHA.visible) { const m = manoMundo(bruno, "I", _a); bruno.cuerpo.getWorldQuaternion(_q); const u = eio(sg(t, T.p2 + 0.35, T.p2 + 0.75)); FICHA.position.copy(m).add(V3(0.0, 0.03, -0.03)); FICHA.quaternion.copy(_q); FICHA.rotateX(-0.25 * u); FICHA.rotateY(Math.PI); FICHA.translateY(0.125); }
  BIROME.visible = false;
  MATE.visible = !con && !escond; if (pa === "Q1" || pa === "Q1c") { MATE.position.copy(manoMundo(bruno, "D", _a)).add(V3(0.0, -0.06, -0.05)); MATE.rotation.set(0, 2.2, 0); } else { MATE.position.set(1.97, MOS.alto, MOS.z + 0.12); MATE.rotation.set(0, 0, 0); }
  CELW.visible = pa === "Q3" || pa === "Q3b"; if (CELW.visible) { const m = manoMundo(walter, "D", _a); CELW.position.copy(m).add(V3(0.0, 0.1, 0.045)); walter.cuerpo.getWorldQuaternion(_q); CELW.quaternion.copy(_q); CELW.rotateX(-0.1); }
  PAN_D.visible = pa === "Q5g" || esta("Q5p", "Q5n", "Q5t", "C");
  if (pa === "Q5g") { walter.raiz.updateMatrixWorld(true); const a = manoMundo(walter, "I", _a), b = manoMundo(walter, "D", _b), u = eio(sg(t, T.saca + 0.14, T.saca + 0.36)), w = 0.09 * eio(sg(t, T.saca, T.saca + 0.14)), m = a.clone().add(V3(Math.cos(G_WI) * w, -0.08, -Math.sin(G_WI) * w)); PAN_D.position.copy(a).lerp(b, 0.5).add(V3(Math.sin(G_WI) * 0.05, -0.1, Math.cos(G_WI) * 0.05)).lerp(m, 1 - u); PAN_D.rotation.set(0, G_WI, 0); } else { PAN_D.position.set(0.37, MOS.alto, MOS.z + 0.03); PAN_D.rotation.set(0, pa === "C" ? 0.2 : Math.PI + 0.35, 0); }
  // el cartel, la puerta, la campanita, el reloj
  LETG.rotation.y = pa === "C" ? Math.PI * eio(sg(t, T.gira, T.gira + 0.5)) : 0; LETG.position.z = 0.32 * Math.sin(LETG.rotation.y);   // (r1) gira despegado del marco
  { let a = 0; if (pa === "P3" || sala) a = 1; if (pa === "Q5") a = eo(sg(t, T.entra - 0.2, T.entra + 0.12)) * (1 - eio(sg(t, T.llega + 0.05, T.llega + 0.45))); HOJA.rotation.y = -2.6 * a; }   // (r1) del todo abierta, contra la pared: no toca a nadie
  { let s = 0; for (const c of [0, ...T.camp, T.entra]) if (t >= c && t < c + 1) s = Math.sin((t - c) * 26) * 0.5 * (1 - (t - c)); CAMPA.rotation.z = s; }
  RELOJ.userData.poner(...(dia31 ? [5, 50] : [10, 0]), Math.floor(t * 1) % 60);
  // el cohete (en el cielo, por la vidriera)
  if (pa === "P4") ponerCohete(t, T.boom, V3(-2.02, 1.84, ZF - 0.85), 0.42); else ponerCohete(0, 99, V3(0, 0, 0), 1);
  if (pa === "Q5p") { DESTELLO.visible = false; }
  // ---- cámara ----
  if (!ins) ponerCam(catmull(pl[2], t), t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (window.__cam) ponerCam(window.__cam, t);
  FRENTE.visible = !con && camera.position.z < ZD - 0.1;
  const golpe = pa === "P4" ? T.boom : pa === "Q5p" ? T.boom2 : -9; if (t >= golpe && t < golpe + 0.35) { const k = 1 - (t - golpe) / 0.35; camera.position.y += Math.sin((t - golpe) * 70) * 0.012 * k; }
  camera.updateMatrixWorld(true);
  // ---- insertos ----
  const INS = { P2i: INS_F, Q1i: INS_T, Q2: INS_W, Q4: INS_T, Q5i: INS_T }[pa];
  for (const I of INSERTOS) I.g.visible = I === INS;
  if (INS) { ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t); camera.updateMatrixWorld(true); const esc = lerp(1.0, 1.03, eo(sg(t, pl[1], pl[1] + 1.4))); INS.g.position.set(0, 0, -1); INS.g.scale.setScalar(halfK() * PXK * esc); }
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- tarjetas ----
  AVISOS.length = 0; for (const k in GL) GL[k].visible = false; for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) tarjetas(t);
  renderer.render(scene, camera);
}
const GUIAS = [];
function tarjetas(t) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const pa = planoActual;
  const habla = (g, per, t0, dx = 0, dy = 0) => { if (t >= t0) hablar(g, per, ent(t0), 1, dx, dy); };
  if (pa === "P1") { ponerGlobo(GL.c31, 410, 438, 1, null); habla(GL.w1, walter, T.w1); }
  if (pa === "P1b") habla(GL.i2, ines, T.i2);
  if (pa === "P1c") habla(GL.w3, walter, T.w3);
  if (pa === "P1d") habla(GL.i4, ines, T.i4);
  if (pa === "P1f") habla(GL.w5, walter, T.w5);
  if (pa === "P2i" && t >= T.b6) ponerGlobo(GL.b6, 540, 208, ent(T.b6), null, 1);
  if (pa === "P2v") habla(GL.i7, ines, T.i7);
  if (pa === "P3") {
    if (t >= T.camp[0] + 0.1 && t < T.rot) { const [x] = coronillaPx(gerardo); if (t >= T.camp[0] + 0.32) ponerGlobo(GL.g1, 760, 1335, ent(T.camp[0] + 0.32), [x, 1180], 1); }   // abajo, sobre el mostrador: arriba la cola caía en Bruno;
    if (t >= T.camp[1] + 0.1 && t < T.rot) { const [x, y] = coronillaPx(graciela); if (t >= T.camp[1] + 0.32) ponerGlobo(GL.g2, 310, 400, ent(T.camp[1] + 0.32), [x, y + 6], 2); };
    if (t < T.rot) ponerCont(t, GL.cont, [[T.camp[0], "Por los cohetes, hoy: 1"], [T.camp[1], "Por los cohetes, hoy: 1 → 4"], [T.camp[2], "Por los cohetes, hoy: 1 → 4 → 9"]], ROJO_T, 540, 1560);
    if (t >= T.rot) ponerGlobo(GL.plata, 540, 1480, ent(T.rot), null, 2);
  }
  if (pa === "P4" && t >= T.boom) ponerGlobo(GL.pum, 720, 300, 0.8 + 0.25 * bk(sg(t, T.boom, T.boom + 0.12)), null, 1);
  if (pa === "P4i") habla(GL.i8, ines, T.i8);
  if (pa === "P4w" && t >= T.w9) { const [x, y] = coronillaPx(walter); ponerGlobo(GL.w9, 800, 400, ent(T.w9), [x + 40, y + 10], 1); }
  if (pa === "Q1") ponerGlobo(GL.c16, 540, 230, 1, null);
  if (pa === "Q1i") { ponerGlobo(GL.rq1, 540, 190, ent(T.rq1), null, 1); }
  if (pa === "Q1c") { if (t < T.i12) habla(GL.b11, bruno, T.b11 - 0.1); else habla(GL.i12, ines, T.i12); }
  if (pa === "Q2") { if (t >= T.rq2) ponerGlobo(GL.rq2, 540, 160, ent(T.rq2), null, 1); }
  if (pa === "Q3") { ponerGlobo(GL.c24, 540, 230, 1, null); habla(GL.w5b, walter, T.w5b); }
  if (pa === "Q3b") habla(GL.i13, ines, T.i13);
  if (pa === "Q4") { if (t < T.rq4) ponerGlobo(GL.cdic, 540, 190, 1, null); else ponerGlobo(GL.rq4, 540, 190, ent(T.rq4), null, 1); }
  if (pa === "Q5") { ponerGlobo(GL.c31b, 540, 230, 1, null); if (t < T.entra + 0.2) ponerCont(t, GL.contV, [[T.q5, "Por los cohetes, hoy: 9"], [T.cero, "Por los cohetes, hoy: 9 → 0"]], "#5ce611", 540, 1560); habla(GL.w1b, walter, T.w1b); }
  if (pa === "Q5g") habla(GL.w14, walter, T.w14);
  if (pa === "Q5p" && t >= T.boom2) ponerGlobo(GL.pum2, 540, 420, 0.8 + 0.25 * bk(sg(t, T.boom2, T.boom2 + 0.12)), null, 1);
  if (pa === "Q5n") habla(GL.i8b, ines, T.i8b);
  if (pa === "Q5w" && t >= T.w9b) { const [x, y] = coronillaPx(walter); ponerGlobo(GL.w9b, 800, 400, ent(T.w9b), [x + 40, y + 10], 1); }
  if (pa === "Q5t") habla(GL.i15, ines, T.i15);
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice() }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
