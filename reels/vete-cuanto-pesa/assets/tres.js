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
  if (cy - H / 2 < 205) AVISOS.push(`burbuja de ${per.cfg.nombre} no entra: arriba en ${Math.round(cy - H / 2)} px`);
  if (mx < 70 || mx > 1010 || hy < 0 || my > 1850) AVISOS.push(`${per.cfg.nombre} cortado/afuera mientras habla: boca ${Math.round(mx)},${Math.round(my)}`);

  const cf = Math.max(cy, H / 2 + 290); ponerGlobo(g, hx + dx, cf, s, [hx, Math.max(hy + 6, cf + H / 2 + 52)], orden);   // si no entra arriba, la cola igual baja hasta la frente
}

M.gaz = mat(0x365f28, 0.85); M.acero = mat(0xb9bec4, 0.45, { metalness: 0.35 }); M.goma = mat(0xe4e0d0, 0.95); M.kraft = mat(0xc9a774, 0.85);
M.verde = mat(0x365f28, 0.8); M.maderaC = mat(0xd9b98a, 0.8); M.agua = mat(0xcfe6ea, 0.2); M.toalla = mat(0x5ce611, 0.95); M.vereda = mat(0xc9ccd0, 0.95);
// la espuma: blanca, con un poco de brillo propio (que no se agrise en la sombra ni parezca telgopor)
M.espuma = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45, emissive: 0x9299a3, emissiveIntensity: 0.4 });
const azulejoT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#365f28"; x.fillRect(0, 0, w, h); x.fillStyle = "#2c4f20"; for (let i = 0; i < 8; i++) { x.fillRect(0, i * 64, w, 4); x.fillRect(i * 64, 0, 4, h); } });
azulejoT.wrapS = azulejoT.wrapT = THREE.RepeatWrapping;
const pisoT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#d9d7c9"; x.fillRect(0, 0, w, h); x.fillStyle = "#d2d0c1"; for (let i = 0; i < 4; i++) x.fillRect(0, i * 128, w, 3); });
pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set(5, 5);
const HW = 3.0, AZ = 2.02;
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

// ---- fotos para los avatares ----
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
  if (CAM.suave) return p1.map((v, j) => lerp(v, p2[j], eio(u)));   // sin curva: la catmull se pasaba de largo antes de abrir el plano (P4c)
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
// DOS LUGARES de "Veterinaria Inés". EL RINCÓN DE LA BALANZA (x = 0): la plataforma de acero, la columna con el visor; Inés a la derecha.
// EL MOSTRADOR (x = KB): se ve de punta: Gerardo a la izquierda, Bruno a la derecha, las cajas adelante. Pared verde muy clara, zócalo y
// piso navy, luz de mañana. Solo se dibuja el que se ve.
// =====================================================================================================
M.pared2 = mat(0xcfeebc, 0.92, { emissive: 0xcfeebc, emissiveIntensity: 0.1 }); M.cr = mat(C.cr, 0.75, { emissive: 0xefeee5, emissiveIntensity: 0.1 });
const KB = 20, ZW = -1.75;
const posterT = lienzo(400, 520, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.strokeStyle = "#efeee5"; x.lineWidth = 12; x.strokeRect(24, 24, w - 48, h - 48); x.fillStyle = "#5ce611"; huella(x, w / 2, 215, 1.9); x.fillStyle = "#efeee5"; x.fillRect(60, 420, w - 120, 26); });
function estante(g, x0, x1, z, y, sem = 0) {
  g.add(caja(x1 - x0, 0.04, 0.26, M.navy3, (x0 + x1) / 2, y, z + 0.13, 0.008)); const n = Math.floor((x1 - x0) / 0.33);
  for (let i = 0; i < n; i++) { const k = i + sem, x = x0 + 0.18 + i * 0.33; if (k % 5 === 3) { g.add(mesh(new THREE.SphereGeometry(0.095, 20, 14), k % 2 ? M.g : M.gd, x, y + 0.115, z + 0.13)); continue; } const h = [0.27, 0.2, 0.3, 0.2, 0.24][k % 5]; g.add(caja(0.23, h, 0.16, [M.g, M.navy2, M.edge, M.cr, M.gd][k % 5], x, y + 0.02 + h / 2, z + 0.13, 0.025)); }
}
function banderines(g, x0, x1, z, y) {
  const s = new THREE.Shape(); s.moveTo(-0.11, 0); s.lineTo(0.11, 0); s.lineTo(0, -0.21); s.closePath(); const tg = new THREE.ExtrudeGeometry(s, { depth: 0.008, bevelEnabled: false });
  for (let x = x0, i = 0; x < x1; x += 0.27, i++) g.add(mesh(tg, [M.g, M.navy2, M.gd][i % 3], x, y - 0.06 * Math.sin(((i % 6) / 6) * Math.PI), z));
}
function salon(cx, armar) {
  const g = new THREE.Group(); g.position.x = cx; scene.add(g);
  const piso = mesh(new THREE.PlaneGeometry(9, 9), mat(0x3a5688, 0.85), 0, 0, 2); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; g.add(piso);
  const muro = (x, z, ry, w) => { const m = new THREE.Group(); m.position.set(x, 0, z); m.rotation.y = ry; g.add(m); const p = mesh(new THREE.BoxGeometry(w, 3.6, 0.1), M.pared2, 0, 1.8, -0.05); p.castShadow = false; m.add(p); m.add(caja(w, 0.34, 0.03, M.navy2, 0, 0.17, 0.012, 0.008)); m.add(caja(w, 0.035, 0.045, M.g, 0, 0.355, 0.014, 0.006)); return m; };
  muro(0, ZW, 0, 9); muro(-2.6, 2, Math.PI / 2, 9); muro(2.6, 2, -Math.PI / 2, 9);
  armar(g); sombras(g); fusionar(g); return g;
}
const SAL = salon(0, (g) => {
  estante(g, -0.35, 1.95, ZW, 2.32, 1); banderines(g, -2.4, 2.5, ZW + 0.03, 3.12);
});
const MOS = { alto: 0.94, frente: 0.72, z0: 0.6, z1: 1.18, w: 1.24 };
const MOSG = new THREE.Group(); MOSG.position.x = KB; scene.add(MOSG);
const REC = salon(KB, (g) => {
  estante(g, -1.9, 1.95, ZW, 2.28, 0); banderines(g, -2.4, 2.5, ZW + 0.03, 3.1);
 
});
{ // el mostrador en T: angosto entre los dos, ancho adelante (donde van las cajas). Tapa crema
  const zc = (MOS.z0 + MOS.z1) / 2, d = MOS.z1 - MOS.z0, W = MOS.w, y = MOS.alto, f = MOS.frente;   // el frente, más bajo: las cajas no tapan las caras
  MOSG.add(caja(0.56, 0.055, 1.9, M.cr, 0, y - 0.0276, -0.34, 0.015)); MOSG.add(caja(0.5, y - 0.05, 1.86, M.navy3, 0, (y - 0.05) / 2, -0.34, 0.012));
  MOSG.add(caja(W + 0.08, 0.06, d + 0.08, M.cr, 0, f - 0.03, zc, 0.018)); MOSG.add(caja(W, f - 0.05, d, M.navy3, 0, (f - 0.05) / 2, zc, 0.012)); MOSG.add(caja(W - 0.02, 0.06, 0.02, M.g, 0, f - 0.12, MOS.z1 + 0.005, 0.01));
  sombras(MOSG); fusionar(MOSG);
}
const POSTB = new THREE.Group(); POSTB.position.set(KB, 1.6, ZW); POSTB.add(caja(0.62, 0.79, 0.02, M.navy, 0, 0, 0.01, 0.006)); POSTB.add(plano(0.56, 0.73, posterT, 0, 0, 0.025)); scene.add(POSTB);   // el póster del mostrador (no va en P3: quedaba detrás de la pila)
const POSTA = new THREE.Group(); POSTA.position.set(-0.9, 2.06, ZW); POSTA.add(caja(0.62, 0.79, 0.02, M.navy, 0, 0, 0.01, 0.006)); POSTA.add(plano(0.56, 0.73, posterT, 0, 0, 0.025)); scene.add(POSTA);   // el de la balanza (no va en Q4g ni en el cierre: chocaba con la burbuja)
// =====================================================================================================
// LOS OBJETOS: la balanza (LA protagonista) con su visor, las cajas, la planilla y la birome, la tablet
// =====================================================================================================
const PLAT = 0.076;   // el alto de la plataforma: arriba se paran los que se pesan
const COL = { x: -0.475, z: 0.24, y: 1.08 };   // la columna del visor
const VIST = lienzo(760, 330, () => {});
const BAL = new THREE.Group(); scene.add(BAL); const COLG = new THREE.Group(); BAL.add(COLG);
{
  BAL.add(caja(1.3, 0.062, 0.86, mat(0xb9bec4, 0.4, { metalness: 0.4 }), 0.1, 0.034, 0, 0.022)); BAL.add(caja(1.2, 0.014, 0.76, M.goma, 0.1, 0.069, 0, 0.006));
  for (let i = 0; i < 6; i++) BAL.add(caja(1.1, 0.004, 0.022, mat(0x3a3f4a, 0.9), 0.1, 0.0765, -0.28 + i * 0.112, 0.002));
  BAL.add(caja(0.3, 0.05, 0.3, M.navy, COL.x, 0.026, COL.z, 0.02)); COLG.add(caja(0.09, COL.y, 0.07, M.navy3, COL.x, COL.y / 2, COL.z, 0.02));
}
const VIS = new THREE.Group(); VIS.position.set(COL.x + 0.02, COL.y, COL.z + 0.06); VIS.rotation.set(-0.1, 0.06, 0); COLG.add(VIS);
VIS.scale.setScalar(0.96); VIS.add(caja(0.6, 0.285, 0.07, M.navy, 0, 0, 0, 0.035)); VIS.add(caja(0.6, 0.03, 0.074, M.g, 0, -0.122, 0, 0.012));
{ const p = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.222), new THREE.MeshBasicMaterial({ map: VIST, toneMapped: false })); p.position.set(0, 0.014, 0.0362); VIS.add(p); }
sombras(BAL);
let visTxt = "";
function dibujarVis(num) {
  if (visTxt === num) return; visTxt = num; const x = VIST.userData.x, w = 760, h = 330; x.fillStyle = "#0c2412"; x.fillRect(0, 0, w, h); x.strokeStyle = "#1d4a22"; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10);
  x.fillStyle = "#8dff4a"; x.textBaseline = "middle"; x.textAlign = "right"; x.font = F(800, 238); x.save(); x.translate(566, h / 2 + 14); x.scale(0.86, 1); x.fillText(num, 0, 0); x.restore(); x.font = F(800, 110); x.textAlign = "left"; x.fillText("kg", 586, h / 2 + 52); VIST.needsUpdate = true;
}
// ---- las cajas: crema con franja navy, silueta de perro y el rango. Sin marca. Abiertas: la solapa levantada y el sobre cerrado asomando ----
const CJ = { w: 0.345, h: 0.43, d: 0.15 };
const RANGO = [["hasta 10", 0.62], ["10 a 25", 0.82], ["25 a 40", 1.02]];
const perroSil = (x, cx, cy, k) => { x.save(); x.translate(cx, cy); x.scale(k, k); x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(-78, -40, 132, 58, 26); x.fill(); for (const a of [-70, -42, 22, 40]) { x.beginPath(); x.roundRect(a - 4, 0, 18, 70, 8); x.fill(); } x.beginPath(); x.ellipse(70, -58, 36, 30, 0, 0, 7); x.fill(); x.beginPath(); x.roundRect(80, -64, 44, 28, 13); x.fill(); x.beginPath(); x.moveTo(44, -70); x.lineTo(52, -108); x.lineTo(74, -80); x.closePath(); x.fill(); x.beginPath(); x.moveTo(36, -30); x.lineTo(54, -74); x.lineTo(80, -40); x.closePath(); x.fill(); x.lineWidth = 15; x.lineCap = "round"; x.strokeStyle = "#16243d"; x.beginPath(); x.moveTo(-72, -28); x.quadraticCurveTo(-104, -50, -98, -84); x.stroke(); x.restore(); };
const frenteT = [0, 1, 2].map((i) => lienzo(552, 688, (x, w, h) => {
  x.fillStyle = "#f3f0e2"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, w, 14);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "PERROS", 900, 116, w - 40); x.fillText("PERROS", w / 2, 82);
  perroSil(x, w / 2 - 8, 324, RANGO[i][1] * 1.2);
  x.fillStyle = "#0b1220"; x.textAlign = "center"; ajustar(x, RANGO[i][0], 900, 152, w - 28); x.fillText(RANGO[i][0], w / 2, 506); x.font = F(900, 118); x.fillText("kg", w / 2, 620);
}));
const ladoM = mat(0xe6e2d0, 0.8), navM = mat(0x16243d, 0.75);
function crearCaja(i, abierta = false) {
  const g = new THREE.Group(), { w, h, d } = CJ;
  const fr = new THREE.MeshStandardMaterial({ map: frenteT[i], roughness: 0.75, emissive: 0xffffff, emissiveMap: frenteT[i], emissiveIntensity: 0.12 });
  g.add(caja(w, h, d, ladoM, 0, h / 2, 0, 0.008)); const f = mesh(new THREE.PlaneGeometry(w - 0.006, h - 0.006), fr, 0, h / 2, d / 2 + 0.0012); f.castShadow = false; g.add(f);
  for (const s of [-1, 1]) g.add(caja(0.003, 0.094, d - 0.004, navM, s * (w / 2 + 0.0004), h - 0.05, 0, 0.001));
  if (abierta) {
    g.add(caja(w - 0.03, 0.004, d - 0.03, M.navy, 0, h + 0.0006, 0, 0.001));                                    // la boca oscura
    const sol = new THREE.Group(); sol.position.set(0, h, -d / 2 + 0.004); sol.rotation.x = 0.5; g.add(sol); sol.add(caja(w - 0.004, d + 0.01, 0.007, ladoM, 0, (d + 0.01) / 2, 0, 0.003)); sol.add(caja(w - 0.05, 0.05, 0.007, ladoM, 0, d + 0.03, 0.008, 0.003));   // la solapa
    const so = new THREE.Group(); so.position.set(0.02, h - 0.02, 0.01); so.rotation.z = -0.13; g.add(so); so.add(caja(0.19, 0.22, 0.014, M.g, 0, 0.03, 0, 0.006)); so.add(caja(0.19, 0.024, 0.017, M.gd, 0, 0.126, 0, 0.004)); so.add(caja(0.11, 0.05, 0.0165, M.cr, 0, 0.066, 0, 0.004));   // el sobre, cerrado
  } else g.add(caja(w + 0.004, 0.012, d + 0.004, navM, 0, h + 0.001, 0, 0.004));
  sombras(g); scene.add(g); return g;
}
const CAJ = [0, 1, 2].map((i) => crearCaja(i));          // las tres del mostrador
const CAJV = crearCaja(1, true);                          // la que vuelve (cae en la pila)
const PILA = Array.from({ length: 5 }, () => crearCaja(1, true));   // las otras cinco
{ // tres acostadas abajo, dos arriba: ladrillos con la boca a un costado
  const L = [[-0.355, 0, 0.02, 1], [0.0, 0, -0.01, 1], [0.355, 0, 0.03, -1], [-0.185, 1, 0.0, 1], [0.185, 1, 0.02, -1]];
  L.forEach(([x, n, z, s], i) => { const p = PILA[i]; p.rotation.z = s * Math.PI / 2; p.rotation.y = 0; p.position.set(KB + x + s * CJ.h * 0.4, 0, 0.88 + z); p.scale.setScalar(0.8); });
  for (const o of PILA[1].children) if (o.isGroup) o.visible = false;   // la del medio tiene la boca contra la de al lado
}
// ---- la planilla (parte 1) y la birome; la tablet (parte 2) ----
const PLAN = new THREE.Group(); { PLAN.add(caja(0.27, 0.36, 0.014, M.navy2, 0, 0, 0, 0.01)); PLAN.add(caja(0.235, 0.3, 0.004, M.blanco, 0, -0.012, 0.009, 0.002)); PLAN.add(caja(0.11, 0.032, 0.02, M.metal, 0, 0.165, 0.008, 0.006)); for (let i = 0; i < 6; i++) PLAN.add(caja(0.18, 0.007, 0.002, M.edge, 0, 0.09 - i * 0.04, 0.0118, 0.001)); PLAN.add(caja(0.2, 0.05, 0.004, M.g, 0, 0.03, -0.0085, 0.002)); sombras(PLAN); scene.add(PLAN); }
const BIRO = new THREE.Group(); { BIRO.add(mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.15, 12), M.g, 0, 0.03, 0)); BIRO.add(mesh(new THREE.ConeGeometry(0.011, 0.028, 12).rotateX(Math.PI), M.navy, 0, -0.058, 0)); sombras(BIRO); scene.add(BIRO); }
const pantT = lienzo(900, 1230, () => {});
const TABM = (() => { const g = new THREE.Group(); g.add(caja(0.29, 0.385, 0.018, M.navy, 0, 0, 0, 0.014)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.268, 0.366), new THREE.MeshBasicMaterial({ map: pantT, toneMapped: false })); p.position.z = 0.0098; g.add(p); const hue = plano(0.17, 0.17, lienzo(128, 128, (x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; huella(x, w / 2, h / 2 + 4, 0.62); }), 0, 0, -0.0102); hue.rotation.y = Math.PI; g.add(hue); sombras(g); scene.add(g); return g; })();
const PIE = caja(0.16, 0.02, 0.14, M.navy, KB + 0.13, MOS.alto + 0.01, -0.12, 0.008); scene.add(PIE);   // el pie de la tablet del mostrador
// ---- las sombras de contacto (manchas suaves) ----
const manchaT = lienzo(128, 128, (x, w) => { x.clearRect(0, 0, w, w); const g = x.createRadialGradient(64, 64, 6, 64, 64, 62); g.addColorStop(0, "rgba(3,6,14,0.95)"); g.addColorStop(0.55, "rgba(3,6,14,0.6)"); g.addColorStop(1, "rgba(3,6,14,0)"); x.fillStyle = g; x.fillRect(0, 0, w, w); });
const mancha = (k = 0.85) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: manchaT, transparent: true, opacity: k, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.renderOrder = 2; scene.add(m); return m; };
const SOMB = mancha(0.8);
// =====================================================================================================
// LOS PERSONAJES Y LOS PERROS
// =====================================================================================================
const PJ = (c, extra = {}) => crearPersonaje({ ...c, dedos: true, parpadeoCada: 999, labioContorno: true, ...extra });
const bruno = PJ(ELENCO.bruno), gerardo = PJ(ELENCO.gerardo, { camisa: 0x365f28, cuello: 0x365f28 }), ines = PJ(ELENCO.ines, { sinFlequillo: true }), walter = PJ(ELENCO.walter, { cuello: null, corbata: null });
for (const b of walter.brazos) if (b.puno) b.puno.visible = false;
const TODOS = [bruno, gerardo, ines, walter];
ines.cabeza.traverse((o) => { if (o.isMesh && o.material?.color?.getHex?.() === 0x5a4636) o.position.y -= 0.03; });
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// el estetoscopio navy de Inés (al cuello)
const ESTET = new THREE.Group(); ines.cuerpo.add(ESTET);
{ const pts = [V3(-0.05, 0.31, 0.19), V3(-0.1, 0.44, 0.14), V3(-0.1, 0.53, 0.0), V3(0, 0.55, -0.1), V3(0.1, 0.53, 0.0), V3(0.1, 0.44, 0.14), V3(0.07, 0.36, 0.19)];
  ESTET.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.011, 8), M.navy)); const c = mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.016, 20), M.metal, -0.05, 0.3, 0.2); c.rotation.x = Math.PI / 2 - 0.25; ESTET.add(c); }
const COCO_K = 0.63;
const coco = crearPerro({ ...PERROS.cocoPro, escala: COCO_K }), simon = crearPerro({ ...PERROS.simon });
for (const d of [coco, simon]) { scene.add(d.raiz); d.raiz.traverse((o) => { if (o.isMesh) o.receiveShadow = false; }); }
simon.collar.children[0].scale.set(1.0, 1.17, 1.25); simon.collar.children[0].position.z = 0.012;   // el collar pegado al cuello
{ const pe = simon.raiz.children[0].children[0].children[1]; pe.position.set(0, 0.012, 0.402); pe.scale.set(0.1, 0.125, 0.105); }   // (r2) el pecho crema, más afuera: contorno redondo, sin las dos puntas
function ponerPerro(d, p) { d.poner(p); d.panuelo.visible = false; d.curita.visible = false; d.raiz.updateMatrixWorld(true); }
// ---- FOTOS para los avatares de la ficha ----
const FOTO = {};
const fotoPerro = (d, y, dist, fondo) => fotoRT(256, 256, (esc) => { ponerPerro(d, { sentado: 1, cola: 0.6, orejas: 0.8, jadeo: 0.5, cejas: 0.4, cabeza: { giro: 0.1, asiente: 0, ladea: 0.1 }, t: 0.3 }); return prestar(esc, d.raiz, V3(0, 0, 0), 0); }, [0, y + 0.05, dist], [0, y, 0], fondo, 30);
FOTO.coco = fotoPerro(coco, 0.71 * COCO_K, 1.39 * COCO_K, 0x365f28); FOTO.simon = fotoPerro(simon, 0.98, 1.6, 0xcfeebc);
// ---- (r1) MANOS ABIERTAS: la palma apoyada en una superficie y los dedos que doblan por el borde. Eje +y = los dedos, -z = hacia lo que toca ----
function crearManoAb(piel, manga = null) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  g.add(mesh(rbox(0.112, 0.105, 0.05, 0.023, 4), m, 0, 0, 0.026)); g.userData.dedos = [];
  for (let i = 0; i < 4; i++) { const x = -0.041 + i * 0.0273, piv = new THREE.Group(); piv.position.set(x, 0.045, 0.02); g.add(piv); const l = [0.03, 0.036, 0.034, 0.024][i]; piv.add(mesh(new THREE.CapsuleGeometry(0.0155, l, 5, 12), m, 0, l / 2, 0)); const p2 = new THREE.Group(); p2.position.y = l + 0.002; piv.add(p2); p2.add(mesh(new THREE.CapsuleGeometry(0.0148, 0.03, 5, 12), m, 0, 0.016, 0)); g.userData.dedos.push([piv, p2]); if (i) g.add(caja(0.003, 0.03, 0.005, som, x - 0.0137, 0.032, 0.05, 0.001)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0175, 0.045, 5, 12), m, 0.066, 0.0, 0.016); p.rotation.z = -0.7; g.add(p); g.userData.pulgar = p;
  g.userData.dobla = (a, b) => { for (const [q, r] of g.userData.dedos) { q.rotation.x = -a; r.rotation.x = -b; } };
  scene.add(g); sombras(g); g.visible = false; return g;
}
const MAB = { gerardoI: crearManoAb(gerardo.cfg.piel), gerardoD: crearManoAb(gerardo.cfg.piel), brunoI: crearManoAb(bruno.cfg.piel), brunoD: crearManoAb(bruno.cfg.piel) };
MAB.gerardoI.scale.x = MAB.brunoI.scale.x = -1;
// la mano `lado` de `per` apoyada en el punto w del mundo: f = para dónde van los dedos, n = hacia adentro de lo que toca (mundo). Devuelve la muñeca
const _mx = new THREE.Vector3(), _my = new THREE.Vector3(), _mz = new THREE.Vector3(), _mm = new THREE.Matrix4();
function apoyarMano(per, quien, lado, w, f, n, dobla = [0.7, 0.8], e = 1.08) {
  const g = MAB[quien + lado]; g.visible = true; per.brazos[lado === "I" ? 0 : 1].mano.visible = false; _my.copy(f).normalize(); _mz.copy(n).negate(); _mz.addScaledVector(_my, -_mz.dot(_my)).normalize(); _mx.crossVectors(_my, _mz);
  g.position.copy(w); g.quaternion.setFromRotationMatrix(_mm.makeBasis(_mx, _my, _mz)); g.scale.set(lado === "I" ? -e : e, e, e); g.userData.dobla(...dobla); return w.clone().addScaledVector(_my, -0.055).addScaledVector(_mz, 0.026);
}
// =====================================================================================================
// LA INTERFAZ: la tablet de Inés (Q1t la pregunta "¿Seguro?", Q1u guardado), la ficha en el mostrador (Q2f), el WhatsApp de Walter (Q3).
// Chat genérico, sin colores ni logo de ninguna app.
// =====================================================================================================
const UW = 860, UH = 1400, TW = 900, TH = 1300, AMB = "#ffc23d";
function boton(x, X, Y, w, h, txt, { apretado = 0, px = 60, fondo = VRD, tinta = NAV } = {}) {
  x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(X + 6, Y + 10, w, h, h / 2); x.fill();
  const dy = 8 * apretado; x.fillStyle = fondo; x.strokeStyle = NAV; x.lineWidth = 8; x.beginPath(); x.roundRect(X, Y + dy, w, h, h / 2); x.fill(); x.stroke();
  x.fillStyle = tinta; x.font = F(900, px); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, X + w / 2, Y + h / 2 + 6 + dy);
}
function cabGrande(x, W, titulo, av, sub = null) { x.fillStyle = CRM; x.fillRect(0, 0, W, 3000); x.fillStyle = NAV2; x.fillRect(0, 0, W, 206); x.fillStyle = VRD; x.fillRect(0, 206, W, 10); avatar(x, av, 112, 103, 74); x.fillStyle = CRM; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, titulo, 900, 88, W - 240); x.fillText(titulo, 212, sub ? 72 : 108); if (sub) { x.fillStyle = "#cfeebc"; ajustar(x, sub, 800, 62, W - 240); x.fillText(sub, 214, 152); } }
const texC = (x, txt, X, y, px, col, ancho, peso = 900) => { x.fillStyle = col; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, txt, peso, px, ancho); x.fillText(txt, X, y); };
const texI = (x, txt, X, y, px, col, ancho, peso = 900) => { x.fillStyle = col; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, txt, peso, px, ancho); x.fillText(txt, X, y); };
const panel = (x, X, Y, w, h, fondo, borde = NAV, lw = 8, r = 44) => { x.fillStyle = fondo; x.strokeStyle = borde; x.lineWidth = lw; x.beginPath(); x.roundRect(X, Y, w, h, r); x.fill(); x.stroke(); };
// LA CUENTA: total − persona = animal, con quién es cada número abajo. Una sola función: la tarjeta de las cinco cuentas y la tablet.
// c = { a, b, r, quien, bicho, ok, n: cuántas partes se ven (1 total, 2 persona, 3 resultado), k: pop del resultado }
function cuentaEn(x, W, y, c, { tinta = NAV, k = 1, ancho = W - 44 } = {}) {
  const pa = 142 * k, pr = 186 * k, pk = 84 * k, ps = 54 * k, et = 52 * k, yb = y + 122 * k, med = (t, p) => { x.font = F(900, p); return x.measureText(t).width; };
  const wa = Math.max(med(c.a, pa), med("los dos", et)), wb = Math.max(med(c.b, pa), med(c.quien, et)), wr = med(c.r, pr) + med("kg", pk) + 14 * k, box = wr + 62 * k + (c.ok ? 118 * k : 0), op = med("−", pa * 0.8), g = 20 * k;
  let tot = wa + g + op + g + wb + g + op + 2 * g + box, z = Math.min(1, ancho / tot); x.save(); x.translate(W / 2, 0); x.scale(z, 1); let X = -tot / 2;
  const t = (s, cx, yy, p, col) => { x.fillStyle = col; x.font = F(900, p); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(s, cx, yy); };
  t(c.a, X + wa / 2, y, pa, tinta); t("los dos", X + wa / 2, yb, et, tinta); X += wa + g;
  if (c.n >= 2) { t("−", X + op / 2, y, pa * 0.8, tinta); t(c.b, X + op + g + wb / 2, y, pa, tinta); t(c.quien, X + op + g + wb / 2, yb, et, tinta); } X += op + g + wb + g;
  if (c.n >= 3) { t("=", X + op / 2, y, pa * 0.8, tinta); X += op + 2 * g; x.save(); x.translate(X + box / 2, y - 2); x.scale(c.k ?? 1, c.k ?? 1); x.fillStyle = c.ok ? VRD : AMB; x.strokeStyle = NAV; x.lineWidth = 8 * k; x.beginPath(); x.roundRect(-box / 2, -100 * k, box, 190 * k, 30 * k); x.fill(); x.stroke();
    x.textAlign = "left"; x.fillStyle = NAV; x.font = F(900, pr); x.fillText(c.r, -box / 2 + 31 * k, 4 * k); const wn = x.measureText(c.r).width; x.font = F(900, pk); x.fillText("kg", -box / 2 + 45 * k + wn, 34 * k); if (c.ok) tilde(x, box / 2 - 76 * k, 0, 80 * k, NAV, 20 * k); x.restore(); t(c.bicho, X + box / 2, yb + 6 * k, et, tinta); }
  x.restore();
}
// Q1t · e = { n, seg: "¿Seguro?" }
function dibujarPesada(x, W, H, e) {
  cabGrande(x, W, "Coco", FOTO.coco, "peso de hoy");
  panel(x, 30, 252, W - 60, 332, "#ffffff", NAV2); cuentaEn(x, W, 386, { a: "95", b: "80", r: "15", quien: "Gerardo", bicho: "Coco", n: e.n }, { k: 0.92, ancho: W - 110 });
  panel(x, 30, 624, W - 60, 214, NAV2); texC(x, "La última vez:", W / 2, 686, 68, "#cfeebc", W - 120, 800); texC(x, "5,9 kg", W / 2, 776, 104, CRM, W - 120);
  if (e.seg > 0) { x.save(); x.translate(W / 2, 1066); x.scale(e.seg, e.seg); x.fillStyle = "#050a14"; x.beginPath(); x.roundRect(-W / 2 + 42, -164, W - 60, 352, 60); x.fill(); panel(x, -W / 2 + 30, -178, W - 60, 352, AMB, NAV, 12, 60); texC(x, "¿Seguro?", 0, 4, 184, NAV, W - 110); x.restore(); }
}
// Q1u · e = { ok }
function dibujarGuardado(x, W, H, e) {
  cabGrande(x, W, "Coco", FOTO.coco, "peso de hoy");
  panel(x, 30, 252, W - 60, 332, "#ffffff", NAV2); cuentaEn(x, W, 386, { a: "95", b: "89", r: "6", quien: "Gerardo", bicho: "Coco", n: 3, ok: true }, { k: 0.92, ancho: W - 110 });
  panel(x, 30, 624, W - 60, 366, NAV2); texC(x, "Coco pesa", W / 2, 700, 78, "#cfeebc", W - 120, 800); texC(x, "6,0 kg", W / 2, 856, 232, VRD, W - 100);
  if (e.ok > 0) { x.save(); x.translate(W / 2, 1140); x.scale(e.ok, e.ok); panel(x, -W / 2 + 30, -106, W - 60, 212, VRD, NAV, 10, 60); texC(x, "Guardado hoy", -62, 4, 100, NAV, W - 260); tilde(x, W / 2 - 126, 0, 92, NAV, 24); x.restore(); }
}
// Q2f · la ficha en el mostrador
function dibujarFicha(x, W, H) {
  cabGrande(x, W, "Coco", FOTO.coco, "de Gerardo");
  panel(x, 30, 252, W - 60, 352, "#ffffff", NAV2); texC(x, "Último peso", W / 2, 320, 78, NAV3, W - 100, 800); texC(x, "6,0 kg", W / 2, 432, 156, NAV, W - 100); texC(x, "hace 1 mes", W / 2 - 40, 548, 66, NAV3, W - 200, 800); tilde(x, W / 2 + 200, 546, 54, VERD, 15);
  x.fillStyle = "#050a14"; x.beginPath(); x.roundRect(42, 658, W - 60, 420, 56); x.fill(); panel(x, 30, 644, W - 60, 420, VRD, NAV, 12, 56); texC(x, "Su caja:", W / 2, 734, 104, NAV, W - 120); texC(x, "hasta 10 kg", W / 2, 908, 156, NAV, W - 110);
  texC(x, "Cargado por la Dra. Inés", W / 2, 1182, 64, NAV2, W - 80, 800);
}
// Q3 · el celular de Walter. e = { ap, ok }
function dibujarAviso(x, W, H, e) {
  cabGrande(x, W, "Veterinaria Inés", AV_VET, "WhatsApp automático"); x.fillStyle = BG_CHAT; x.fillRect(0, 216, W, H);
  x.fillStyle = "#ffffff"; x.strokeStyle = NAV2; x.lineWidth = 6; x.beginPath(); x.roundRect(26, 250, W - 74, 748, [10, 44, 44, 44]); x.fill(); x.stroke();
  let y = 346; const r = (t, px, peso, col = NAV) => { texI(x, t, 64, y, px, col, W - 150, peso); };
  r("Hola, Walter.", 92, 800); y += 136; r("El peso de Simón", 84, 700); y += 118; r("es", 84, 700); x.fillStyle = AMB; x.beginPath(); x.roundRect(168, y - 62, W - 248, 124, 24); x.fill(); texI(x, "de hace 14 meses.", 186, y, 84, NAV, W - 286, 900); y += 160; r("¿Pasás por la", 92, 900); y += 112; r("balanza?", 92, 900);
  if (!e.ok) boton(x, 40, 1072, W - 86, 216, "Paso hoy", { px: 118, apretado: e.ap });
  else { panel(x, 40, 1072, W - 80, 216, VRD, NAV, 8, 60); texC(x, "¡Te esperamos!", W / 2 - 50, 1184, 96, NAV, W - 270); tilde(x, W - 122, 1178, 74, NAV, 20); }
}
const INS_I = inserto([0x365f28, 0x2c4f20, 0x2c4f20], TW, TH, 960, 46, { funda: 0x0b1220 });
const INS_W = inserto([0x16243d, 0x1f3254, 0x1f3254], UW, UH, 960, 36, { camara: true, funda: 0x5ce611 });
const INS_T = inserto([0x16243d, 0x1f3254, 0x1f3254], TW, TH, 960, 46, { funda: 0x0b1220 });
const INSERTOS = [INS_I, INS_W, INS_T];
let cI = "", cW = "", cT = "", cM = "";
function upd(tex, W, H, f, e, prev) { const k = f.name + JSON.stringify(e); if (k === prev) return prev; f(tex.userData.x, W, H, e); tex.needsUpdate = true; return k; }
const popE = (t, a) => (t < a ? 0 : r2(0.7 + 0.3 * bk(sg(t, a, a + 0.2))));
function dibujarInterfaz(t) {
  const pa = planoActual, q = (a) => Math.round(sg(t, a - 0.08, a) * 4) / 4;
  if (pa === "Q1t") cI = upd(INS_I.tex, TW, TH, dibujarPesada, { n: 3, seg: popE(t, T.seg) }, cI);
  if (pa === "Q1u") cI = upd(INS_I.tex, TW, TH, dibujarGuardado, { ok: popE(t, T.guarda) }, cI);
  if (pa === "Q2f") cT = upd(INS_T.tex, TW, TH, dibujarFicha, {}, cT);
  if (pa === "Q3") cW = upd(INS_W.tex, UW, UH, dibujarAviso, { ap: q(T.toca), ok: t >= T.toca + 0.12 }, cW);
  pantT.userData.x.save(); pantT.userData.x.scale(1, 1230 / TH);
  if (pa === "Q1m") cM = upd(pantT, TW, TH, dibujarPesada, { n: 3, seg: 1 }, cM); else if (t >= T.q1b && t < T.q2) cM = upd(pantT, TW, TH, dibujarGuardado, { ok: 1 }, cM); else if (t >= T.q2 && t < T.q3) cM = upd(pantT, TW, TH, dibujarFicha, {}, cM);
  pantT.userData.x.restore();
}
// =====================================================================================================
// LAS TARJETAS (globos, chips, rótulos)
// =====================================================================================================
const roj = (h) => crearTarjeta(940, h, () => {}, { fondo: "#16243d", borde: C.red });
const cuentaT = () => crearTarjeta(980, 262, () => {}, { fondo: "#efeee5" });
const CUENTAS = { g: { a: "95", b: "80", r: "15", quien: "Gerardo", bicho: "Coco" }, g2: { a: "95", b: "89", r: "6", quien: "Gerardo", bicho: "Coco", ok: true }, b: { a: "85", b: "70", r: "15", quien: "Bruno", bicho: "Coco" }, w: { a: "127", b: "80", r: "47", quien: "Walter", bicho: "Simón" }, w2: { a: "127", b: "89", r: "38", quien: "Walter", bicho: "Simón", ok: true } };
const GL = {
  h1: chip("Coco no se queda quieto.", 60), h2: chip("Un mes después.", 66), h2b: chip("Un mes después.", 66),
  i1: crearGlobo(["¿Y vos cuánto [pesás?]"], 72), g2: crearGlobo(["[Ochenta.]"], 100), i3a: crearGlobo(["¿Quince?"], 104), i3b: crearGlobo(["¿Quince? [¿Coco?]"], 80), g4: crearGlobo(["Es el [pelo.]"], 96), g5: crearGlobo(["Ochenta [y nueve.]"], 84), i6: crearGlobo(["Bajaste [nueve kilos,]", "Coco."], 72),
  g7: crearGlobo(["La pipeta de [Coco.]"], 70), b8: crearGlobo(["¿Cuánto [pesaba?]"], 76), g9a: crearGlobo(["¿Yo?"], 110), g9b: crearGlobo(["Ah…"], 110), g9c: crearGlobo(["Ah… [Quince.]"], 100),
  plata1: roj(150), plata2: roj(312), plata: roj(520),
  b10: crearGlobo(["[Setenta.]"], 100), i12: crearGlobo(["No te [cree.]"], 96), g13: crearGlobo(["¿Lo mío [también] queda?"], 64), i14: crearGlobo(["Solo [Coco.]"], 88), b15: crearGlobo(["Seis kilos. [Esta.]"], 76),
  rq2: crearTarjeta(940, 232, () => {}, { fondo: "#16243d", borde: 0x5ce611 }),
  w16: crearGlobo(["Solo, [no sube.]"], 80), w17: crearGlobo(["[Ochenta.]"], 100), g18: crearGlobo(["Sumale [nueve.]"], 96), rq4: crearRotulo([["Simón · 38,0 kg", "#efeee5", 80], ["Su caja: 25 a 40 kg ✓", "#5ce611", 66]], 60),
  cta: cuentaT(),
};
// los rótulos que entran por renglón. [texto, px, y, color]
const REN_P = [["El peso quedó en la planilla.", 58, 78, "#efeee5"], ["6 cajas devueltas", 74, 182, ROJO_T], ["este mes", 60, 256, ROJO_T], ["6 × $ 900 =", 72, 352, "#efeee5"], ["$ 5.400", 150, 450, ROJO_T]];
const REN_N = [1, 3, 5];
function renglonesEn(g, lista, clave, extra = null) { if (g.userData.clave === clave) return; g.userData.clave = clave; redibujar(g, (x, W) => { for (const [t, px, y, c] of lista) texC(x, t, W / 2, y, px, c, W - 60); if (extra) extra(x, W); }); }
const flecha = (x, W) => { x.strokeStyle = VRD; x.lineWidth = 22; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(W / 2 - 60, 156); x.lineTo(W / 2 + 56, 156); x.moveTo(W / 2 + 20, 120); x.lineTo(W / 2 + 58, 156); x.lineTo(W / 2 + 20, 192); x.stroke(); };
function ponerCuenta(id, n, k = 1) { const g = GL.cta, clave = `${id}|${n}|${r2(k)}`; if (g.userData.clave === clave) return g; g.userData.clave = clave; redibujar(g, (x, W) => cuentaEn(x, W, 106, { ...CUENTAS[id], n, k })); return g; }
// =====================================================================================================
// LUGARES
// =====================================================================================================
const PE = { x: 0.03, z: -0.02, y: PLAT };                       // el que se pesa
const IN = { x: 0.74, z: -0.38, giro: -0.5 };                    // Inés al lado de la balanza
const OT = { x: -0.86, z: -0.95, giro: 0.5 };                     // el que mira, atrás de la columna (Gerardo en P4 y Q4)
const BQ = { x: -1.56, z: -0.86, giro: 0.6 };                     // Bruno en Q4g
const WQ = { x: -0.02, z: -0.16 }, SQ = { x: 0.36, z: 0.12, giro: -0.12 };   // Walter y Simón arriba de la balanza
const GM = { x: KB - 0.6, z: -0.42, giro: 0.85 }, BM = { x: KB + 0.6, z: -0.42, giro: -0.85 };   // el mostrador
const CAJZ = 0.93, CAJX = [-0.385, 0, 0.385];
// =====================================================================================================
// CÁMARA: PLANOS [nombre, desde, claves | null (inserto)]; clave [t, px, py, pz, mx, my, mz, fov]
// =====================================================================================================
const off = (k, d) => k.map((v, i) => v + (d[i] ?? 0));
const KMA = [0.085, 1.5, 4.62, 0.075, 1.4, 0, 40];                  // EL ENCUADRE MADRE: P1 = P4 = Q1 = Q4 (y Q4f)
const KIN = [0.5, 1.6, 1.62, 0.66, 1.42, -0.42, 40];              // Inés, medio
const KCO = [0.24, 1.22, 1.8, 0.16, 0.88, 0.3, 40];                 // Coco, contraplano
const KGE = [0.14, 1.5, 2.0, 0.09, 1.47, 0.1, 40];                // Gerardo y Coco, primer plano
const KIC = [0.72, 1.58, 1.75, 0.75, 1.36, -0.36, 40];            // Inés a cámara
const KIT = [0.4, 1.56, 3.4, 0.38, 1.44, -0.2, 40];              // Inés le muestra la tablet
const KQB = [0.3, 1.56, 3.55, 0.29, 1.44, -0.2, 40];               // en confianza
const KMO = [KB, 1.78, 4.1, KB, 1.33, 0, 40];                     // EL MOSTRADOR: P2 = Q2
const KMG = [KB - 0.3, 1.6, 1.35, KB - 0.55, 1.44, -0.42, 40];    // Gerardo en el mostrador
const KMC = [KB + 0.1, 1.7, 3.15, KB + 0.09, 1.16, 0.6, 40];     // la mano empuja la caja
const KPI = [KB, 1.85, 4.25, KB + 0.01, 1.655, 0.86, 40];          // la pila
const KOT = [-0.72, 1.56, 1.85, -1.03, 1.4, -0.95, 40];           // Gerardo y Bruno
const KC = [-0.15, 1.5, 3.72, -0.16, 1.04, 0, 40];                    // cierre
const quieto = (k, a, b, dz = -0.05) => [[a, ...k], [b, ...off(k, [0, 0, dz, 0, 0, 0, 0])]];
const PLANOS = [
  ["P1", 0, quieto(KMA, 0, T.p1i, -0.12)],
  ["P1i", T.p1i, quieto(KIN, T.p1i, T.p1k)],
  ["P1k", T.p1k, quieto(KCO, T.p1k, T.p1g, -0.08)],
  ["P1g", T.p1g, quieto(KGE, T.p1g, T.p1f, -0.12)],
  ["P1f", T.p1f, quieto(KMA, T.p1f, T.p2, -0.08)],
  ["P2", T.p2, quieto(KMO, T.p2, T.p2g, -0.1)],
  ["P2g", T.p2g, quieto(KMG, T.p2g, T.p2c, -0.08)],
  ["P2c", T.p2c, quieto(KMC, T.p2c, T.p3)],
  ["P3", T.p3, quieto(KPI, T.p3, T.p4, -0.18)],
  ["P4", T.p4, quieto(KMA, T.p4, T.p4i, -0.01)],
  ["P4i", T.p4i, quieto(KIC, T.p4i, P1, -0.05)],
  // ---- parte 2 ----
  ["Q1", P2, quieto(KMA, P2, T.q1t, -0.06)],
  ["Q1t", T.q1t, null],
  ["Q1m", T.q1m, quieto(KIT, T.q1m, T.q1g)],
  ["Q1g", T.q1g, quieto(KGE, T.q1g, T.q1u, -0.1)],
  ["Q1u", T.q1u, null],
  ["Q1b", T.q1b, quieto(KQB, T.q1b, T.q2, -0.12)],
  ["Q2", T.q2, quieto(KMO, T.q2, T.q2f)],
  ["Q2f", T.q2f, null],
  ["Q2c", T.q2c, quieto(KMO, T.q2c, T.q3, -0.12)],
  ["Q3", T.q3, null],
  ["Q4", T.q4, quieto(KMA, T.q4, T.q4g, -0.03)],
  ["Q4g", T.q4g, quieto(KOT, T.q4g, T.q4f, -0.05)],
  ["Q4f", T.q4f, quieto(KMA, T.q4f, T.c, -0.05)],
  ["C", T.c, quieto(KC, T.c, DUR, -0.14)],
];
// =====================================================================================================
// POSES
// =====================================================================================================
const SECA = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0.1 }, cejas: { alto: 0.05, ang: -0.05 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.9 } };
const RARO = { ...CARA.neutra, ojos: { abiertos: 1 }, cejas: { alto: 0.25, ang: 0.0, asim: 0.55 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.85 } };
const ATENTO = { ...CARA.neutra, ojos: { abiertos: 1 }, cejas: { alto: 0.4, ang: 0.25 }, boca: { sonrisa: 0.3, abierta: 0, ancho: 1 } };
const PERDIDO = { ...CARA.neutra, ojos: { abiertos: 1 }, cejas: { alto: 0.6, ang: 0.5, asim: 0.5 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.85 } };
const SEGURO = { ...CARA.neutra, ojos: { abiertos: 1 }, cejas: { alto: 0.45, ang: 0.0 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1 } };
const VENCIDO = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0.15 }, cejas: { alto: 0.4, ang: 0.8 }, boca: { sonrisa: -0.35, abierta: 0, ancho: 0.85 } };
const HABLA = {
  gerardo: [["g2", T.g2], ["g4", T.g4], ["g5", T.g5], ["g7", T.g7], ["g9", T.g9], ["g2", T.g2b], ["g5", T.g5b], ["g13", T.g13], ["g7", T.g7b], ["g18", T.g18]],
  bruno: [["b8", T.b8], ["b10", T.b10], ["b15", T.b15]],
  walter: [["w16", T.w16], ["w17", T.w17]],
  ines: [["i1", T.i1], ["i3", T.i3], ["i6", T.i6], ["i1", T.i1b], ["i12", T.i12], ["i14", T.i14], ["i1", T.i1d], ["i19", T.i19]],
};
const hablarVoz = (quien, p, t, k) => { for (const [v, t0] of HABLA[quien]) bocaVoz(p, t, t0, ENV[v], k); };
const mira = (x, y) => ({ ojos: { abiertos: 1, x, y } });
// EL GESTO de los tres: miran para arriba y contestan rápido
const ARRIBA = { cabeza: { giro: -0.2, asiente: -0.3, ladea: 0.08 }, ojos: { abiertos: 1, x: -0.5, y: 1 }, cejas: { alto: 0.95, ang: 0.15 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.75 } };
const A_INES = { ...aC(0.42, 0.02) };
// ---- (r1) COCO A UPA: sentado sobre el antebrazo derecho, que pasa horizontal por debajo de la cola; la mano izquierda abierta al costado del pecho.
// Todo en el espacio del cuerpo, por persona: `o` dónde se sienta, `m` la mano de abajo, `c` la del costado ----
const UPA = { gerardo: { o: [0.085, 0.03, 0.4], m: [0.075, -0.006, 0.42], c: [0.2, 0.2, 0.43] }, bruno: { o: [0.085, 0.03, 0.365], m: [0.075, -0.006, 0.385], c: [0.2, 0.2, 0.395] } };
if (window.__UPA) for (const k in UPA) Object.assign(UPA[k], window.__UPA);
const conCoco = () => ({ largo: 1.3, largoI: 1.04, manoD: [0.09, 0.0, 0.4], codoD: [-0.7, -1, -0.1], manoI: [0.26, 0.2, 0.36], codoI: [0.55, -1, -0.2] });
function cocoAUpa(per, n, pose, dp) {   // después de per.poner(pose): el perro sigue al torso (respira con él) y las manos quedan apoyadas en él
  per.raiz.updateMatrixWorld(true); const U = UPA[n], lw = (v) => per.cuerpo.localToWorld(V3(...v)), dw = (x, y, z) => V3(x, y, z).applyQuaternion(per.cuerpo.getWorldQuaternion(new THREE.Quaternion())), c = lw(U.o);
  ponerPerro(coco, { x: c.x, y: c.y, z: c.z, giro: pose.giro + 0.04 + (dp.meneo || 0), sentado: 1, cola: 0, colaAlta: 0.05, orejas: 0.75, cejas: 0.2, jadeo: 0, ojos: { x: 0, y: 0, abiertos: 1 }, cabeza: { giro: 0, asiente: 0, ladea: 0 }, ...dp });
  coco.raiz.rotation.order = "YXZ"; coco.raiz.rotation.x = -0.24; coco.raiz.updateMatrixWorld(true);
  const w1 = apoyarMano(per, n, "D", lw(U.m), dw(1, 0.06, 0.25), dw(0, 1, 0), [0.35, 0.75]), w2 = apoyarMano(per, n, "I", lw(U.c), dw(-0.35, 0.25, 1), dw(-1, 0, -0.1), [0.75, 0.85]);
  const a = per.cuerpo.worldToLocal(w1), b = per.cuerpo.worldToLocal(w2); per.poner({ ...pose, manoD: a.toArray(), manoI: b.toArray() });
}
const parpa = (t, tb) => (t > tb && t < tb + 0.16 ? 1 - Math.sin(((t - tb) / 0.16) * Math.PI) : 1);
function poseCoco(t) {   // lo que hace a upa
  const pa = planoActual, p = { t };
  const inquieto = (k) => { p.paso = 0.9 * k; p.pasoVel = 15; p.meneo = 0.17 * Math.sin(t * 7.1) * k; p.pata = (0.5 + 0.5 * Math.sin(t * 11)) * k; p.pataA = [-0.2, 0.42, 0.34]; p.cabeza = { giro: 0.22 * Math.sin(t * 6.3) * k, asiente: 0.05 * Math.sin(t * 9) * k, ladea: 0.12 * Math.sin(t * 4.7) * k }; p.ojos = { x: 0.6 * Math.sin(t * 6.3) * k, y: 0.1, abiertos: 1 }; p.jadeo = 0.5 * k; };
  if (pa === "P1") inquieto(1 - 0.75 * sg(t, T.g2, T.g2 + 0.5)); else if (pa === "P4" || pa === "Q1") inquieto(0.7);
  else if (pa === "P1k") { p.cabeza = { giro: 0, asiente: 0.04, ladea: 0.22 * eio(sg(t, T.p1k + 0.25, T.p1k + 0.5)) }; p.cejas = 0.8; p.orejas = 0.95; }
  else if (pa === "P1g" || pa === "Q1g") {   // en la pausa gira la cabeza y lo mira a él
    const a = pa === "P1g" ? T.calla + 0.3 : T.q1g + 0.02, u = eio(sg(t, a, a + 0.32)); p.cabeza = { giro: -0.82 * u, asiente: -0.34 * u, ladea: 0.1 * u }; p.ojos = { x: -0.8 * u, y: 0.6 * u, abiertos: 1 }; p.cejas = lerp(0.2, 0.7, u); p.orejas = 0.95;
  } else if (pa === "P1f" || pa === "Q1b" || pa === "Q1m") { const u = eio(sg(t, T.i6 + 0.1, T.i6 + 0.4)); p.cabeza = { giro: 0.45 * u, asiente: -0.12, ladea: 0.14 }; p.ojos = { x: 0.5 * u, y: 0.3, abiertos: 1 }; p.jadeo = 0.5; p.cejas = 0.6; }
  return p;
}
const enBalanza = (giro = 0) => ({ x: PE.x, y: PE.y, z: PE.z, giro });
// la respuesta: a Inés, para arriba, "Ochenta.", a Inés otra vez. t0 = cuando arranca la voz
const respuesta = (base, cara, t0, len) => [[0, { ...base, ...cara, ...A_INES }], [r2(t0 - 0.06), { ...ARRIBA }, 0.16], [r2(t0 + len + 0.22), { ...SEGURO, ...A_INES }, 0.2]];
function poseGerardo(t) {
  const pa = planoActual; let p;
  const upa = { ...enBalanza(0.05), ...conCoco() };
  if (pa === "P1" || pa === "P1i") p = poseEn(t, respuesta(upa, ATENTO, T.g2, LEN.g2));
  else if (pa === "P1k") p = poseEn(t, [[0, { ...upa, ...SEGURO, ...A_INES }]]);
  else if (pa === "P1g") p = poseEn(t, [[0, { ...upa, ...SEGURO, ...aC(0.36, 0.02) }], [r2(T.calla + 0.55), { ...aC(0.12, 0.12), ...SEGURO, ...mira(0.5, -0.8), boca: { sonrisa: 0.15, abierta: 0, ancho: 0.9 } }, 0.25], [r2(T.g5 + 0.02), { ...aC(0.24, 0.03), ...VENCIDO, ...mira(0.4, -0.3) }, 0.25]]);
  else if (pa === "P1f") p = poseEn(t, [[0, { ...upa, ...VENCIDO, ...aC(0.2, 0.18), ...mira(0.3, -0.6) }]]);
  else if (pa === "Q1") p = poseEn(t, respuesta(upa, ATENTO, T.g2b, LEN.g2));
  else if (pa === "Q1m") p = poseEn(t, [[0, { ...upa, ...SEGURO, ...aC(0.55, 0.1), ...mira(0.6, -0.4) }], [r2(T.i12 + 0.4), { ...aC(0.5, 0.05), ...VENCIDO, ...mira(0.6, -0.2) }, 0.2]]);
  else if (pa === "Q1g") p = poseEn(t, [[0, { ...upa, ...aC(0.12, 0.12), ...VENCIDO, ...mira(0.5, -0.8) }], [r2(T.g5b), { ...aC(0.24, 0.03), ...VENCIDO, ...mira(0.4, -0.3) }, 0.2]]);
  else if (pa === "Q1b") p = poseEn(t, [[0, { ...conCoco(), x: -0.1, y: 0, z: 0.02, giro: 0.42, ...aC(0.3, 0.02), ...ATENTO }], [r2(T.g13 - 0.02), { inclina: 0.13, ...aC(0.42, 0.04), ...VENCIDO, cejas: { alto: 0.7, ang: 0.6 } }, 0.25], [r2(T.i14 + LEN.i14 - 0.1), { inclina: 0.0, ...aC(0.1, -0.12), ...SEGURO, ojos: { abiertos: 0.3 }, boca: { sonrisa: 0.5, abierta: 0.12, ancho: 0.9 } }, 0.22]]);
  else if (pa === "P2" || pa === "Q2") p = poseEn(t, [[0, { ...GM, manoI: [0.26, 0.36, 0.3], codoI: [0.9, -0.6, 0], manoD: [-0.24, 0.02, 0.14], ...aC(-0.12, 0.02), ...ATENTO }]]);
  else if (pa === "P2g") p = poseEn(t, [[0, { ...GM, giro: 0.6, manoD: [-0.06, 0.34, 0.36], codoD: [-1, -0.5, 0], manoI: [0.27, -0.04, 0.12], ...aC(-0.2, -0.08), ...VENCIDO, cejas: { alto: 0.95, ang: 0.4 } }], [r2(T.g9b - 0.02), { manoD: [-0.24, 0.0, 0.12], ...aC(-0.12, 0.02), ...ATENTO, cejas: { alto: 0.8, ang: 0.0 } }, 0.2], [r2(T.g9c - 0.08), { ...ARRIBA, ...aC(-0.25, -0.08), ...SEGURO }, 0.18]]);
  else if (pa === "Q2c") p = poseEn(t, [[0, { ...GM, z: -0.1, giro: 0.7, largo: 1.3, manoI: [0.24, 0.26, 0.32], codoI: [0.9, -0.6, 0], manoD: [-0.24, 0.1, 0.22], ...aC(-0.12, 0.1), ...ATENTO }], [r2(T.rq2), { ...aC(-0.15, 0.0), ...BUENA }, 0.25]]);
  else {   // P4, Q4, Q4g y Q4f: atrás de la columna
    const cruz = { ...BRAZOS.costado }, conCaja = { ...BRAZOS.costado };
    if (pa === "P4") p = poseEn(t, [[0, { ...OT, ...cruz, ...aC(0.2, 0.0), ...ATENTO, cejas: { alto: 0.7, ang: 0.1 } }], [r2(T.b10 + 0.45), { ...aC(0.2, 0.2), ...SEGURO }, 0.18], [r2(T.b10 + 0.75), { ...aC(0.2, -0.02), ...SEGURO }, 0.18]]);
    else if (pa === "Q4") p = poseEn(t, [[0, { ...OT, ...conCaja, ...aC(0.2, 0.02), ...ATENTO }]]);
    else if (pa === "Q4g") p = poseEn(t, [[0, { ...OT, ...conCaja, ...aC(-0.55, 0.0), ...ATENTO, cejas: { alto: 0.6, ang: 0.1 } }], [r2(T.g18 - 0.06), { ...aC(-0.05, 0.03), ...SEGURO, ...mira(0.75, 0), cejas: { alto: 0.35, ang: 0.3 } }, 0.24]]);
    else p = poseEn(t, [[0, { ...OT, ...conCaja, ...aC(0.2, 0.02), ...SEGURO }]]);
  }
  p.t = t; p.respira = pa === "P1g" ? 1.6 : 1; hablarVoz("gerardo", p, t, 0.6); return p;
}
function poseBruno(t) {
  const pa = planoActual; let p;
  if (pa === "P4" || pa === "P4i") p = poseEn(t, respuesta({ ...enBalanza(0.05), ...conCoco() }, ATENTO, T.b10, LEN.b10));
  else if (pa === "P2") p = poseEn(t, [[0, { ...BM, manoD: [-0.24, 0.36, 0.3], codoD: [-0.9, -0.6, 0], manoI: [0.27, 0.0, 0.12], ...aC(0.05, 0.02), ...ATENTO }], [r2(T.g7 + 0.7), { ...aC(-0.35, 0.3), ...PERDIDO, ...mira(-0.3, -1) }, 0.25], [r2(T.b8 - 0.04), { ...aC(0.1, 0.0), ...PERDIDO }, 0.2]]);
  else if (pa === "P2c") { p = poseEn(t, [[0, { x: KB + 0.44, z: 0.3, giro: -0.5, inclina: 0.26, largo: 1.45, ...aC(-0.1, 0.24), ...ATENTO, ...mira(-0.2, -0.7), manoI: [0.27, -0.04, 0.12] }]]); p.t = t; }
  else if (pa === "Q2") p = poseEn(t, [[0, { ...BM, manoD: [-0.24, 0.36, 0.3], codoD: [-0.9, -0.6, 0], manoI: [0.27, 0.0, 0.12], ...aC(0.05, 0.02), ...ATENTO }], [r2(T.g7b + 0.75), { ...aC(0.1, 0.34), ...ATENTO, ...mira(0.1, -1) }, 0.25]]);
  else if (pa === "Q2c") { const u = eio(sg(t, T.q2c, T.q2c + 0.34)); p = poseEn(t, [[0, { ...BM, z: -0.1, giro: -0.7, largo: 1.3, ...aC(0.0, 0.06), ...BUENA, manoI: [0.27, lerp(0.0, 0.02, u), 0.12] }]]); }
  else p = poseEn(t, [[0, { ...BQ, giro: 0.4, ...BRAZOS.costado, ...aC(0.2, 0.0), ...PERDIDO, boca: { sonrisa: 0, abierta: 0, ancho: 0.8 } }], [r2(T.g18 + 0.1), { ...aC(0.28, 0.02), cejas: { alto: 0.9, ang: 0.2 } }, 0.2]]);   // Q4g
  p.t = t; p.respira = 1; hablarVoz("bruno", p, t, 0.6); return p;
}
function poseWalter(t) {
  const pa = planoActual, base = { x: WQ.x, y: PLAT, z: WQ.z, giro: 0.05, ...BRAZOS.costado, manoI: [0.3, 0.24, 0.24], codoI: [1, -0.4, -0.1], manoD: [-0.29, -0.06, 0.08] }; let p;
  if (pa === "Q4") p = poseEn(t, [[0, { ...base, ...aC(0.38, 0.0), ...ATENTO }], ...respuesta(base, ATENTO, T.w17, LEN.w17).slice(1)]);
  else { p = poseEn(t, [[0, { ...base, ...SEGURO, ...aC(0.1, 0.06), ...mira(0.1, -0.5) }], [r2(T.rq4 + 0.1), { ...aC(0.36, 0.02), ...BUENA }, 0.25]]); const u = sg(t, T.q4f + 0.08, T.q4f + 0.68); if (u < 1) p.cabeza.asiente += 0.46 * Math.sin(u * Math.PI * 2) ** 2; }   // (r1) dos cabeceos con el 47; recién después cambia
  p.t = t; p.respira = 1; hablarVoz("walter", p, t, 0.6); return p;
}
const poseSimon = (t) => ({ ...SQ, y: PLAT, sentado: 1, cola: 0.35, colaAlta: 0.4, orejas: 0.7, cejas: 0.2, jadeo: 0.7, ojos: { abiertos: 1 }, cabeza: { giro: 0.12 * Math.sin(t * 1.3), asiente: -0.03, ladea: 0.08 }, t });
function poseInes(t) {
  const pa = planoActual, p2 = t >= P2; let p;
  const sost = p2 ? { manoI: [0.16, 0.24, 0.36], codoI: [1, -0.7, 0], manoD: [-0.16, 0.24, 0.36], codoD: [-1, -0.7, 0] } : { manoI: [0.14, 0.2, 0.34], codoI: [1, -0.7, 0], manoD: [-0.13, 0.33, 0.37], codoD: [-1, -0.6, 0] };
  const base = { ...IN, ...sost };
  const leer = { ...aC(0.0, 0.3), ...SECA, ...mira(0, -1) }, aEl = { ...aC(-0.25, 0.0), ...SECA };
  if (pa === "P1") p = poseEn(t, [[0, { ...base, ...aEl }], [r2(T.g2 + 0.2), { ...leer }, 0.25]]);
  else if (pa === "P1i") p = poseEn(t, [[0, { ...base, ...leer }], [r2(T.i3 - 0.02), { ...aC(-0.12, 0.1), ...RARO, ...mira(-0.2, -0.5) }, 0.16], [r2(T.i3 + 0.6), { ...aC(-0.35, 0.12), ...RARO, ...mira(-0.6, -0.4) }, 0.18]]);
  else if (pa === "P1f") p = poseEn(t, [[0, { ...base, ...leer }], [r2(T.i6 - 0.05), { ...aC(-0.3, 0.16), ...SECA, ...mira(-0.5, -0.5) }, 0.18]]);
  else if (pa === "P4") p = poseEn(t, [[0, { ...base, ...aEl }], [r2(T.b10 + 0.15), { ...leer }, 0.25]]);
  else if (pa === "P4i") p = poseEn(t, [[0, { ...base, giro: -0.3, ...aC(0.0, 0.26), ...SECA, ...mira(0, -1) }], [r2(T.p4i + 0.04), { ...aC(0.3, 0.02), ...SECA, ...mira(0, 0.05), cejas: { alto: -0.05, ang: -0.1 } }, 0.16]]);
  else if (pa === "Q1") p = poseEn(t, [[0, { ...base, ...aEl }], [r2(T.g2b + 0.1), { ...leer }, 0.2]]);
  else if (pa === "Q1m") p = poseEn(t, [[0, { ...base, giro: -0.4, manoI: [0.12, 0.22, 0.42], manoD: [-0.2, 0.22, 0.42], ...aC(-0.35, 0.02), ...SECA }]]);
  else if (pa === "Q1b") p = poseEn(t, [[0, { ...base, giro: -0.4, ...leer }]]);
  else if (pa === "Q4") p = poseEn(t, [[0, { ...base, ...aEl }], [r2(T.w17 + 0.15), { ...leer }, 0.22], [r2(T.pau + 0.1), { ...aC(-0.4, 0.0), ...RARO }, 0.2]]);
  else if (pa === "Q4f") p = poseEn(t, [[0, { ...base, ...leer }], [r2(T.rq4 + 0.2), { ...aC(-0.25, 0.02), ...BUENA }, 0.25]]);
  else p = poseEn(t, [[0, { x: 0.1, z: 0.3, giro: -0.05, ...aC(0, 0.02), ...CARA.sonrisa, ...BRAZOS.costado }], [r2(T.i19 + 1.0), { ...aC(0.05, 0, 0.05), ...BUENA }, 0.5], [r2(T.i19 + 2.0), { ...aC(0, 0.02, 0), ...FELIZ }, 0.4]]);
  p.t = t; p.respira = 1; hablarVoz("ines", p, t, 0.55); return p;
}
// =====================================================================================================
// RENDER
// =====================================================================================================
function luces(x0) {   // la luz de la mañana, desde la izquierda
  scene.background.set(0xcfeebc); cielo.color.set(0xfffdf4); cielo.groundColor.set(0x9a9a88); cielo.intensity = 1.8; relleno.intensity = 0.75; sol.intensity = 2.0; sol.color.set(0xfff1d6);
  sol.position.set(x0 - 2.6, 5.2, 4.2); sol.target.position.set(x0 + 0.1, 0.7, -0.2); relleno.position.set(x0 + 1.5, 2.6, 8); relleno.target.position.set(x0, 1.2, 0); rim.position.set(x0 + 3, 4, -6); rim.target.position.set(x0, 1.2, 0);
  for (const l of [sol, relleno, rim]) l.target.updateMatrixWorld();
}
scene.add(rim.target);
function crearManoToque(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  g.add(mesh(rbox(0.12, 0.115, 0.055, 0.024, 4), m, 0, 0.055, 0));
  const ind = mesh(new THREE.CapsuleGeometry(0.0185, 0.1, 6, 14), m, -0.038, 0.16, 0.004); g.add(ind); g.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.012, 0.014, 0.005), un, -0.038, 0.207, 0.0205));
  for (let i = 0; i < 3; i++) { g.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.022, 5, 12).rotateX(0.9), m, 0.0 + i * 0.03, 0.118 - i * 0.005, -0.008)); if (i) g.add(caja(0.0035, 0.03, 0.006, som, -0.015 + i * 0.03, 0.112, 0.022, 0.001)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0185, 0.055, 5, 12), m, -0.078, 0.07, -0.004); p.rotation.z = 0.8; g.add(p);
  if (izq) g.scale.x = -1;
  g.userData.punta = V3(-0.038, 0.228, 0); return sombras(g);
}
// el dedo de Walter sobre la pantalla (capa 1, con su luz; de dist-una-caja)
const DEDO = crearManoToque(ELENCO.walter.piel); DEDO.add(mesh(new THREE.CylinderGeometry(0.05, 0.075, 0.9, 20), mat(ELENCO.walter.campera.color, 0.7), 0.0, -0.47, -0.004)); DEDO.add(mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.05, 20), mat(0xb4b2a3, 0.7), 0, -0.03, -0.004)); camera.add(DEDO); DEDO.traverse((o) => { if (o.isMesh) { o.layers.set(1); o.castShadow = o.receiveShadow = false; o.renderOrder = 50; o.material.transparent = true; } });
const LUZD = [];
{ const h = new THREE.HemisphereLight(0xfdfbf4, 0xa39a88, 2.0), d = new THREE.DirectionalLight(0xfff6ea, 1.2); d.position.set(-0.5, 1, 1.5); camera.add(d, d.target); d.target.position.set(0, 0, -1); scene.add(h); LUZD.push(h, d); }
function ponerDedo(px, py, s) { DEDO.visible = s > 0.01; for (const l of LUZD) l.visible = DEDO.visible; if (!DEDO.visible) return; const z = 0.8, k = halfK() * z; DEDO.rotation.set(-0.25, 0, 0.42); DEDO.updateMatrix(); const pt = DEDO.userData.punta.clone().applyEuler(DEDO.rotation); DEDO.position.set((px - 540 + 260 * (1 - s)) * k - pt.x, (960 - py - 1150 * (1 - s)) * k - pt.y, -z - pt.z); }
const SOMB2 = mancha(0.8), SOMB3 = mancha(0.7);
const _qi = new THREE.Quaternion();
// algo entre las dos manos de alguien. k: corrimiento (en el espacio del cuerpo); rot: [x, y]
function entreManos(o, per, k, rx = 0, ry = 0) { const a = manoMundo(per, "I", _a).clone(), b = manoMundo(per, "D", _b); per.cuerpo.getWorldQuaternion(_qi); o.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(...k).applyQuaternion(_qi)); o.quaternion.copy(_qi); if (ry) o.rotateY(ry); if (rx) o.rotateX(rx); }
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0]; const pa = planoActual, ins = pl[2] === null, p2 = t >= P2;
  const esta = (...l) => l.includes(pa), most = esta("P2", "P2g", "P2c", "P3", "Q2", "Q2c"), bal = !most && !ins;
  luces(most ? KB : 0); dibujarInterfaz(t);
  // ---- dónde y quién ----
  SAL.visible = bal; BAL.visible = bal && !esta("P1i", "P4i", "Q4g"); COLG.visible = !esta("P1k", "P1g", "Q1g", "Q1m", "Q1b"); REC.visible = MOSG.visible = most; POSTA.visible = bal && !LIMPIO && !esta("Q4g", "C"); POSTB.visible = most && pa !== "P3";
  const upa = esta("P1", "P1k", "P1g", "P1f", "Q1", "Q1m", "Q1g", "Q1b") ? "gerardo" : pa === "P4" ? "bruno" : null;
  gerardo.raiz.visible = !!upa || esta("P2", "P2g", "Q2", "Q2c", "Q4", "Q4g", "Q4f"); bruno.raiz.visible = esta("P2", "P2c", "P4", "Q2", "Q2c", "Q4g"); walter.raiz.visible = simon.raiz.visible = esta("Q4", "Q4f");
  ines.raiz.visible = esta("P1", "P1i", "P1f", "P4", "P4i", "Q1", "Q1m", "Q1b", "Q4", "Q4f", "C"); coco.raiz.visible = !!upa;
  if (LIMPIO) ines.raiz.visible = false;   // la portada: Gerardo, Coco y el visor
  for (const k in MAB) MAB[k].visible = false; for (const q of [gerardo, bruno]) for (const z of q.brazos) z.mano.visible = true;
  ESTET.visible = pa !== "Q1m";
  let pg = null, pb = null;
  if (gerardo.raiz.visible) gerardo.poner((pg = poseGerardo(t)));
  if (bruno.raiz.visible) { pb = poseBruno(t); if (pa === "P2c") { const e = empuja(t); manoA(bruno, pb, "D", apoyarMano(bruno, "bruno", "D", V3(e.x + 0.07, e.y + CJ.h + 0.008, e.z - 0.01), V3(-0.12, 0, 1), V3(0, -1, 0), [0.45, 1.05], 1.25), 1, [-0.5, -1, -0.5]); } bruno.poner(pb); if (pa === "Q2c") { const k = daCaja(t); manoA(bruno, pb, "D", apoyarMano(bruno, "bruno", "D", k.clone().add(V3(CJ.w / 2 + 0.004, 0.27, 0.0)), V3(0, 0.12, 1), V3(-1, 0, 0), [0.35, 1.1], 1.15), 1, [-0.3, -1, -0.3]); bruno.poner(pb); const u = sg(t, T.q2c + 0.16, T.q2c + 0.46); if (u > 0) { const w = apoyarMano(gerardo, "gerardo", "I", k.clone().add(V3(-CJ.w / 2 - 0.004 - 0.12 * (1 - eio(u)), 0.25 - 0.42 * (1 - eio(u)), 0.0)), V3(0, 0.12, 1), V3(1, 0, 0), [0.35 * u, 1.1 * u], 1.15); manoA(gerardo, pg, "I", w, 1, [0.3, -1, -0.3]); gerardo.poner(pg); } } }
  if (walter.raiz.visible) { walter.poner(poseWalter(t)); ponerPerro(simon, poseSimon(t)); }
  if (ines.raiz.visible) ines.poner(poseInes(t));
  if (upa) cocoAUpa(upa === "gerardo" ? gerardo : bruno, upa, upa === "gerardo" ? pg : pb, poseCoco(t));
  // ---- el visor ----
  dibujarVis(pa === "C" ? "0,0" : esta("Q4", "Q4f") ? "127,0" : pa === "P4" ? "85,0" : "95,0");
  // ---- la planilla y la birome; la tablet ----
  PLAN.visible = BIRO.visible = ines.raiz.visible && !p2; TABM.visible = (ines.raiz.visible && p2 && pa !== "C") || (pa === "Q2"); PIE.visible = pa === "Q2";
  if (PLAN.visible) { const a = manoMundo(ines, "I", _a).clone(); ines.cuerpo.getWorldQuaternion(_qi); PLAN.position.copy(a).add(V3(-0.13, 0.065, 0.085).applyQuaternion(_qi)); PLAN.quaternion.copy(_qi); PLAN.rotateY(Math.PI); PLAN.rotateX(0.75); const b = manoMundo(ines, "D", _b); BIRO.position.copy(b).add(V3(0.02, 0.03, 0.03).applyQuaternion(_qi)); BIRO.quaternion.copy(_qi); BIRO.rotateZ(0.5); BIRO.rotateX(-0.4); }
  if (TABM.visible) { if (pa === "Q2") { TABM.position.set(KB + 0.13, MOS.alto + 0.19, -0.12); TABM.rotation.set(0, 0, 0); TABM.rotateY(Math.PI - 0.5); TABM.rotateX(-0.25); } else if (pa === "Q1m") entreManos(TABM, ines, [0.035, 0.205, 0.03], -0.12, 0.12); else entreManos(TABM, ines, [0, 0.085, 0.075], 0.7, Math.PI); }
  // ---- las cajas ----
  CAJ.forEach((c, i) => { c.visible = esta("P2", "P2c", "Q2") || (pa === "Q2c" && i > 0); c.position.set(KB + CAJX[i], MOS.frente, CAJZ); c.rotation.set(0, [0.06, 0, -0.06][i], 0); c.scale.setScalar(1); });
  if (pa === "P2c") { const e = empuja(t); CAJ[1].position.set(e.x, e.y, e.z); CAJ[1].rotation.y = e.g; }
  if (pa === "Q2c") { CAJ[0].visible = true; CAJ[0].position.copy(daCaja(t)); CAJ[0].rotation.set(0, 0.04, 0); }
  CAJV.visible = pa === "P3"; for (const p of PILA) p.visible = pa === "P3";
  if (pa === "P3") {
    const u = sg(t, T.p3, T.cae), v = t - T.cae, hl = CJ.w * 0.8, y1 = MOS.frente + 2 * hl + 0.008, reb = v > 0 && v < 0.2 ? 0.05 * 4 * (v / 0.2) * (1 - v / 0.2) : 0;
    CAJV.scale.setScalar(0.92); CAJV.position.set(KB + 0.02, lerp(y1 + 1.0, y1, u * u) + reb, 0.9); CAJV.rotation.set(0, 0, lerp(0.5, 0, eo(u)) + (v > 0 ? 0.05 * Math.sin(v * 22) * Math.exp(-v * 9) : 0));
    PILA.forEach((p, i) => { p.position.y = MOS.frente + hl / 2 + (i > 2 ? hl + 0.004 : 0) + (v > 0 ? -0.01 * Math.sin(sg(v, 0, 0.18) * Math.PI) : 0); });
  }
  // ---- sombra de contacto ----
  SOMB.visible = bal && !ins; { const q = walter.raiz.visible ? walter : upa === "bruno" ? bruno : gerardo; SOMB.visible = SOMB.visible && q.raiz.visible && !esta("Q4g"); SOMB.position.set(q.raiz.position.x, q.raiz.position.y + 0.004, q.raiz.position.z + 0.04); SOMB.scale.set(0.62, 0.5, 1); SOMB2.visible = bal && gerardo.raiz.visible && !upa && pa !== "Q4g"; SOMB2.position.set(OT.x, 0.004, OT.z + 0.03); SOMB2.scale.set(0.7, 0.55, 1); SOMB3.visible = bal && ines.raiz.visible; SOMB3.position.set(ines.raiz.position.x, 0.004, ines.raiz.position.z + 0.03); SOMB3.scale.set(0.6, 0.5, 1); }
  // ---- cámara ----
  if (!ins) ponerCam(catmull(pl[2], t), t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  // ---- insertos ----
  const INS = { Q1t: INS_I, Q1u: INS_I, Q2f: INS_T, Q3: INS_W }[pa];
  for (const I of INSERTOS) I.g.visible = I === INS;
  if (INS) { ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t); camera.updateMatrixWorld(true); const esc = lerp(1.0, 1.03, eo(sg(t, pl[1], pl[1] + 1.4))); INS.g.position.set(0, 0, -1); INS.g.scale.setScalar(halfK() * PXK * esc * (INS === INS_W ? 1.06 : 1.03)); }
  ponerDedo(0, 0, 0); if (pa === "Q3" && t > T.toca - 0.45 && t < T.toca + 0.4) ponerDedo(560, 1500, eio(sg(t, T.toca - 0.4, T.toca - 0.06)) * (1 - eio(sg(t, T.toca + 0.1, T.toca + 0.38))));
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- tarjetas ----
  AVISOS.length = 0; for (const k in GL) GL[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) tarjetas(t);
  renderer.render(scene, camera);
}
// Q2c: la caja que corresponde, de la mano de Bruno a la de Gerardo
function daCaja(t) { const u = eio(sg(t, T.q2c - 0.05, T.q2c + 0.4)); return V3(KB + lerp(0.03, -0.05, u), lerp(1.04, 1.1, u), 0.3); }
// P2c: la caja del medio, empujada por la mano de Bruno hacia Gerardo
function empuja(t) { const u = eio(sg(t, T.p2c + 0.1, T.p2c + 0.5)); return { x: KB + lerp(CAJX[1], -0.12, u), y: MOS.frente, z: lerp(CAJZ, CAJZ + 0.17, u), g: 0.16 * u }; }
const CTAY = 1560;
function tarjetas(t) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const pa = planoActual, X = 540, Y = 340;
  const habla = (g, per, t0, dx = 0, dy = 0) => { if (t >= t0) hablar(g, per, ent(t0), 1, dx, dy); };
  // la cuenta: siempre en el mismo lugar. c = tiempos de los tres números, o null (ya entera)
  const cuenta = (id, c, y = CTAY) => { const n = c ? c.filter((a) => t >= a).length : 3; if (!n) return; const k = c && n === 3 ? 1 + 0.06 * Math.sin(sg(t, c[2], c[2] + 0.2) * Math.PI) : 1; ponerGlobo(ponerCuenta(id, n, k), X, y, c ? ent(c[0]) : 1, null, 2); };
  if (pa === "P1") { if (t >= T.g2 - 0.1) ponerGlobo(GL.h1, X, Y, ent(T.g2 - 0.1), null); if (t < T.g2) habla(GL.i1, ines, -1); else habla(GL.g2, gerardo, T.g2); cuenta("g", T.cu1); }
  if (pa === "P1i") { habla(GL.i3a, ines, T.i3); cuenta("g", null); }
  if (pa === "P1k") { ponerGlobo(GL.i3b, X, 1600, ent(T.i3 + 0.86), null, 1); }
  if (pa === "P1g") { if (t < T.calla + 0.25) habla(GL.g4, gerardo, T.g4); else habla(GL.g5, gerardo, T.g5); }
  if (pa === "P1f") { habla(GL.i6, ines, T.i6); cuenta("g2", [T.cu2, T.cu2, T.cu2]); }
  if (pa === "P2") { ponerGlobo(GL.h2, X, 322, 1, null); if (t < T.b8) habla(GL.g7, gerardo, T.g7); else habla(GL.b8, bruno, T.b8, 0, 26); }
  if (pa === "P2g") { if (t < T.g9b) habla(GL.g9a, gerardo, T.g9); else if (t < T.g9c) habla(GL.g9b, gerardo, T.g9b); else habla(GL.g9c, gerardo, T.g9c); }
  if (pa === "P3") { const n = T.ren.filter((a) => t >= a).length; if (n) { const G = [GL.plata1, GL.plata2, GL.plata][n - 1]; renglonesEn(G, REN_P.slice(0, REN_N[n - 1]), n); const h = G.userData.H; ponerGlobo(G, X, 295 + h / 2, n === 1 ? ent(T.ren[0]) : 1 + 0.05 * Math.sin(sg(t, T.ren[n - 1], T.ren[n - 1] + 0.2) * Math.PI), null, 2); } }
  if (pa === "P4") { if (t < T.b10) habla(GL.i1, ines, T.i1b, 0, -70); else habla(GL.b10, bruno, T.b10); cuenta("b", T.cu3); }
  if (pa === "P4i") cuenta("b", null);
  if (pa === "Q1") { habla(GL.g2, gerardo, T.g2b); }
  if (pa === "Q1m") habla(GL.i12, ines, T.i12);
  if (pa === "Q1g") habla(GL.g5, gerardo, T.g5b);
  if (pa === "Q1b") { if (t < T.i14) habla(GL.g13, gerardo, T.g13); else habla(GL.i14, ines, T.i14); }
  if (pa === "Q2") { ponerGlobo(GL.h2b, X, 322, 1, null); habla(GL.g7, gerardo, T.g7b); }
  if (pa === "Q2c") { habla(GL.b15, bruno, T.q2c - 0.02); if (t >= T.rq2) { const n = t < T.cero ? 0 : 1; renglonesEn(GL.rq2, [["Cajas devueltas este mes:", 62, 50, "#efeee5"], [n ? "6      0" : "6", 160, 158, "#5ce611"]], n, n ? (x, W) => { flecha(x, W); okCirc(x, W / 2 + 340, 156, 54); } : null); ponerGlobo(GL.rq2, X, CTAY, n ? 1 + 0.06 * Math.sin(sg(t, T.cero, T.cero + 0.2) * Math.PI) : ent(T.rq2), null, 2); } }
  if (pa === "Q4") { if (t < T.i1d) habla(GL.w16, walter, T.w16); else if (t < T.w17) habla(GL.i1, ines, T.i1d); else habla(GL.w17, walter, T.w17); cuenta("w", T.cu4); }
  if (pa === "Q4g") { habla(GL.g18, gerardo, T.g18); cuenta("w", null); }
  if (pa === "Q4f") { if (t < T.cu5) cuenta("w", null); else cuenta("w2", [T.cu5 - 0.2, T.cu5, T.cu5]); if (t >= T.rq4) ponerGlobo(GL.rq4, X, 420, ent(T.rq4), null, 1); }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice() }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
