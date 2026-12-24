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
// LA RECEPCIÓN (de mañana). El mostrador en z = 0; Inés y Bruno del lado de z < 0, contra la pared del fondo (z = ZB: azulejo verde
// abajo, crema arriba, así Coco, que es blanco, siempre queda sobre verde); los clientes y la cámara del lado de z > 0. A la derecha
// (x = XR) el banco de espera; de frente (z = ZP) la puerta de vidrio y la calle: solo se ve en el plano de Graciela.
// =====================================================================================================
M.pared2 = mat(0xf3eedd, 0.92, { emissive: 0xf3eedd, emissiveIntensity: 0.14 }); M.cr = mat(C.cr, 0.75, { emissive: 0xefeee5, emissiveIntensity: 0.1 });
const ZB = -1.7, ZP = 3.6, XL = -2.6, XR = 2.7;
const MOS = { x0: -0.4, x1: 1.9, z: 0, d: 0.62, alto: 0.94 };
const REC = new THREE.Group(); scene.add(REC);
const MOSTR = new THREE.Group(); scene.add(MOSTR);
const posterT = lienzo(400, 520, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.strokeStyle = "#efeee5"; x.lineWidth = 12; x.strokeRect(24, 24, w - 48, h - 48); x.fillStyle = "#5ce611"; huella(x, w / 2, 215, 1.9); x.fillStyle = "#efeee5"; x.fillRect(60, 420, w - 120, 26); });
function banderines(g, x0, x1, z, y) {
  const s = new THREE.Shape(); s.moveTo(-0.11, 0); s.lineTo(0.11, 0); s.lineTo(0, -0.21); s.closePath(); const tg = new THREE.ExtrudeGeometry(s, { depth: 0.008, bevelEnabled: false });
  for (let x = x0, i = 0; x < x1; x += 0.27, i++) g.add(mesh(tg, [M.g, M.navy2, M.gd][i % 3], x, y - 0.06 * Math.sin(((i % 6) / 6) * Math.PI), z));
}
function estante(g, x0, x1, z, y, sem = 0) {
  g.add(caja(x1 - x0, 0.035, 0.26, M.navy3, (x0 + x1) / 2, y, z + 0.13, 0.008)); const n = Math.floor((x1 - x0) / 0.33);
  for (let i = 0; i < n; i++) { const k = i + sem, x = x0 + 0.18 + i * 0.33; if (k % 5 === 3) { g.add(mesh(new THREE.SphereGeometry(0.095, 20, 14), k % 2 ? M.g : M.gd, x, y + 0.112, z + 0.13)); continue; } const h = [0.27, 0.2, 0.3, 0.2, 0.24][k % 5]; g.add(caja(0.23, h, 0.16, [M.g, M.cr2, M.edge, M.cr, M.gd][k % 5], x, y + 0.018 + h / 2, z + 0.13, 0.025)); }
}
{
  const piso = mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.85 }), 0, 0, 1.2); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; REC.add(piso);
  const lado = (x, z, ry, a, b, f) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; REC.add(g); pared(g, a, b); g.add(caja(b - a, 0.14, 0.03, M.navy3, (a + b) / 2, 0.07, 0.015, 0.01)); g.add(caja(b - a, 0.05, 0.03, M.navy3, (a + b) / 2, AZ, 0.012, 0.01)); if (f) f(g); };
  lado(0, ZB, 0, XL - 0.1, XR + 0.1, (g) => { estante(g, -2.2, 2.4, 0, 2.2); banderines(g, -2.5, 2.7, 0.03, 2.95); });
  lado(XL, 0, Math.PI / 2, -ZP - 0.1, -ZB + 0.1, (g) => { estante(g, -2.6, 1.2, 0, 2.2, 2); banderines(g, -3.4, 1.6, 0.03, 2.95); });
  // la pared del banco de espera (el eje x de este grupo es el z del mundo)
  lado(XR, 0, -Math.PI / 2, ZB - 0.1, ZP + 0.1, (g) => {
    banderines(g, -1.6, 3.5, 0.03, 2.95); estante(g, -1.4, 0.2, 0, 2.2, 1);
    const p = plano(0.56, 0.73, posterT, 0.36, 1.6, 0.014); g.add(p); g.add(caja(0.62, 0.79, 0.016, M.navy, 0.36, 1.6, 0.003, 0.006));
  });
  const techo = mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshBasicMaterial({ color: 0xefeadb }), 0, HW, 1.2); techo.rotation.x = Math.PI / 2; techo.castShadow = false; REC.add(techo);
  // el banco: tabla crema, patas navy, respaldo
  const bn = new THREE.Group(); bn.position.set(XR - 0.3, 0, 1.45); bn.rotation.y = -Math.PI / 2; REC.add(bn);
  bn.add(caja(1.75, 0.07, 0.46, M.cr, 0, 0.47, 0, 0.025)); bn.add(caja(1.75, 0.3, 0.05, M.cr, 0, 0.82, -0.22, 0.025)); for (const x of [-0.75, 0.75]) { bn.add(caja(0.07, 0.44, 0.4, M.navy3, x, 0.22, 0, 0.012)); bn.add(caja(0.06, 0.5, 0.05, M.navy3, x, 0.7, -0.24, 0.012)); }
  // el gancho y la correa roja apagada de Mora, colgada sobre el banco
  const gc = new THREE.Group(); gc.position.set(XR, 1.62, 1.62); gc.rotation.y = -Math.PI / 2; REC.add(gc);
  gc.add(caja(0.16, 0.16, 0.03, M.navy2, 0, 0, 0.015, 0.02)); { const p = mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.12, 12), M.metal, 0, 0, 0.08); p.rotation.x = Math.PI / 2; gc.add(p); gc.add(mesh(ESF, M.metal, 0, 0, 0.14, 0.028)); }
  sombras(REC);
  // ---- EL MOSTRADOR ----
  const mo = new THREE.Group(); mo.position.set((MOS.x0 + MOS.x1) / 2, 0, MOS.z); MOSTR.add(mo);
  const W = MOS.x1 - MOS.x0;
  mo.add(caja(W + 0.08, 0.055, MOS.d + 0.08, mat(0x35507e, 0.55), 0, MOS.alto - 0.0275, 0, 0.018));
  mo.add(caja(W, MOS.alto - 0.05, MOS.d, M.navy3, 0, (MOS.alto - 0.05) / 2, 0, 0.012));
  mo.add(caja(W - 0.02, 0.05, 0.02, M.g, 0, 0.1, MOS.d / 2 + 0.005, 0.01));
}
// la correa de Mora, colgada del gancho: grupo aparte, se balancea
const LAZO = new THREE.Group(); LAZO.position.set(XR - 0.1, 1.64, 1.62); LAZO.rotation.y = -Math.PI / 2; scene.add(LAZO); const LAZOG = new THREE.Group(); LAZO.add(LAZOG);
{ const tubo = (pts, r, m) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, r, 8), m);
  LAZOG.add(tubo([V3(0.0, 0.0, 0.0), V3(-0.07, -0.1, -0.01), V3(-0.1, -0.32, -0.04), V3(-0.03, -0.52, -0.045), V3(0.06, -0.4, -0.04), V3(0.08, -0.14, -0.02), V3(0.0, 0.0, 0.0)], 0.018, M.red));
  LAZOG.add(tubo([V3(0.0, 0.0, -0.01), V3(0.1, -0.12, -0.03), V3(0.14, -0.38, -0.045), V3(0.1, -0.62, -0.045), V3(0.14, -0.72, -0.045)], 0.018, M.red)); LAZOG.add(mesh(ESF, M.metal, 0.145, -0.75, -0.045, 0.024, 0.036, 0.02)); sombras(LAZO); }
sombras(MOSTR); fusionar(REC); fusionar(MOSTR);
// ---- el cartel del frente del mostrador: dos textos (parte 1 y parte 2) ----
const filaHuellas = (x, w, y, n, k, claro = "#5ce611") => { for (let i = 0; i < n; i++) { x.fillStyle = "#0b1220"; const cx = w / 2 + (i - (n - 1) / 2) * (w - 130) / n; huella(x, cx + 3, y + 4, k); x.fillStyle = claro; huella(x, cx, y, k); } };
const cartelM = (l1, l2, l3) => lienzo(1400, 640, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, l1, 900, 176, w - 110); x.fillText(l1, w / 2, 140); ajustar(x, l2, 900, 176, w - 110); x.fillText(l2, w / 2, 326); if (!l3) return filaHuellas(x, w, 516, 10, 0.82); x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(90, 436, w - 180, 152, 76); x.fill(); x.fillStyle = "#5ce611"; ajustar(x, l3, 900, 96, w - 460); x.fillText(l3, w / 2 + 60, 516); huella(x, 186, 512, 0.74); });
const CART1 = cartelM("EL DÉCIMO BAÑO", "ES GRATIS"), CART2 = cartelM("SUMÁ PUNTOS", "CON CADA BAÑO", "1 baño = 100 puntos");
const CARTELM = new THREE.Group(); CARTELM.position.set(0.09, 0.6, MOS.d / 2); scene.add(CARTELM);
CARTELM.add(caja(0.96, 0.45, 0.016, M.g, 0, 0, 0.006, 0.02)); const cartelP = plano(0.92, 0.42, CART1, 0, 0, 0.0155); CARTELM.add(cartelP);
// ---- la fachada: la pared de la puerta, la hoja de vidrio (abierta), la calle. Coordenadas propias, girada media vuelta ----
const FAC = new THREE.Group(); FAC.position.set(0, 0, ZP); FAC.rotation.y = Math.PI; scene.add(FAC);
const PUE = { x0: -1.2, x1: -0.2, y1: 2.2 };
{
  const g = new THREE.Group(); FAC.add(g); pared(g, -XR - 0.1, PUE.x0); pared(g, PUE.x0, PUE.x1, PUE.y1, HW); pared(g, PUE.x1, -XL + 0.1);
  for (const x of [PUE.x0, PUE.x1]) FAC.add(caja(0.08, PUE.y1 + 0.04, 0.26, M.navy3, x, PUE.y1 / 2, -0.09, 0.01)); FAC.add(caja(PUE.x1 - PUE.x0 + 0.08, 0.08, 0.26, M.navy3, (PUE.x0 + PUE.x1) / 2, PUE.y1, -0.09, 0.01));
  banderines(FAC, -2.6, 2.5, 0.03, 2.9); { const p = plano(0.56, 0.73, posterT, 0.32, 1.5, 0.014); FAC.add(p); }
  const ve = mesh(new THREE.PlaneGeometry(16, 2.4), mat(0xc9ccd0, 0.95), 0, -0.03, -1.4); ve.rotation.x = -Math.PI / 2; FAC.add(ve);
  const as = mesh(new THREE.PlaneGeometry(16, 5), M.asfalto, 0, -0.1, -5.0); as.rotation.x = -Math.PI / 2; FAC.add(as); FAC.add(caja(16, 0.1, 0.12, M.cr2, 0, -0.05, -2.6, 0.02));
  const casa = (x, w, h, m, v) => { FAC.add(caja(w, h, 0.6, m, x, h / 2 - 0.1, -7.6, 0.03)); for (let i = 0; i < 2; i++) FAC.add(caja(w * 0.24, 0.9, 0.06, v, x + (i ? 1 : -1) * w * 0.24, h - 1.1, -7.28, 0.02)); FAC.add(caja(w * 0.26, 1.5, 0.06, v, x, 0.65, -7.28, 0.02)); };
  casa(-3.6, 2.4, 2.6, M.cr, M.navy3); casa(-1.1, 2.3, 3.1, mat(0x9fb0c8, 0.9), M.cr); casa(1.3, 2.3, 2.5, mat(0xe3d3b0, 0.9), M.navy3);
  const ci = new THREE.Mesh(new THREE.PlaneGeometry(30, 14), new THREE.MeshBasicMaterial({ color: 0xbcd9ea, toneMapped: false })); ci.position.set(0, 5, -12); FAC.add(ci);
  sombras(FAC); fusionar(FAC);
  const vidrioM = new THREE.MeshBasicMaterial({ color: 0xe8f2f8, transparent: true, opacity: 0.12, depthWrite: false, toneMapped: false });
  const H = new THREE.Group(); H.position.set(PUE.x0 + 0.05, 0, 0.0); H.rotation.y = -1.75; FAC.add(H); const w = PUE.x1 - PUE.x0 - 0.1, h = PUE.y1 - 0.06;
  for (const x of [0.035, w - 0.035]) H.add(caja(0.07, h, 0.05, M.edge, x, h / 2 + 0.01, 0, 0.01)); for (const y of [0.08, h - 0.03]) H.add(caja(w, y < 1 ? 0.16 : 0.08, 0.05, M.edge, w / 2, y, 0, 0.01)); H.add(caja(0.035, 0.34, 0.05, M.acero, w - 0.05, 1.05, 0.05, 0.012)); sombras(H); const v = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.1, h - 0.2), vidrioM); v.position.set(w / 2, h / 2 + 0.05, 0); v.renderOrder = 5; H.add(v);
}
const CAMPA = new THREE.Group(); CAMPA.position.set(-0.45, 2.14, 0.12); FAC.add(CAMPA);
{ CAMPA.add(mesh(new THREE.LatheGeometry([[0.0, 0.07], [0.02, 0.068], [0.032, 0.03], [0.045, 0.0], [0.05, -0.005]].map(([r, y]) => new THREE.Vector2(r, y)), 18), mat(0xd8b45a, 0.3, { metalness: 0.5, side: THREE.DoubleSide }), 0, -0.08, 0)); CAMPA.scale.setScalar(1.5); sombras(CAMPA); }
// =====================================================================================================
// LOS OBJETOS
// =====================================================================================================
// ---- la tarjeta de cartón de diez casilleros. n: cuántos sellos ----
const KW = 1000, KH = 620;
const HU_K = 0.86;
function selloEn(i) { return [130 + (i % 5) * 185, 285 + Math.floor(i / 5) * 200]; }   // el centro de cada casillero, en px del lienzo
function dibujarCarton(x, W, H, e) {
  x.fillStyle = "#f3ecd4"; x.fillRect(0, 0, W, H); x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.beginPath(); x.roundRect(14, 14, W - 28, H - 28, 30); x.stroke();
  x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(14, 14, W - 28, 140, [30, 30, 0, 0]); x.fill(); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 86); x.fillText("Veterinaria Inés", W / 2, 90);
  for (let i = 0; i < 10; i++) { const [cx, cy] = selloEn(i); x.fillStyle = i === 9 ? "#16243d" : "#fffdf6"; x.strokeStyle = "#0b1220"; x.lineWidth = 7; x.beginPath(); x.arc(cx, cy, 80, 0, 7); x.fill(); x.stroke();
    if (i === 9) { x.fillStyle = "#5ce611"; x.font = F(900, 37); x.fillText("GRATIS", cx, cy + 3); }
    else if (i < e.n) { x.save(); x.translate(cx, cy); x.rotate(((i * 37) % 7 - 3) * 0.06); x.fillStyle = "#3fa60a"; huella(x, 0, 0, HU_K); x.restore(); } }
}
const cartonT = lienzo(KW, KH, () => {}), cartonBT = lienzo(KW, KH, (x, w, h) => dibujarCarton(x, w, h, { n: 9 }));
const cartonDorso = lienzo(400, 248, (x, w, h) => { x.fillStyle = "#e6d9b8"; x.fillRect(0, 0, w, h); x.strokeStyle = "#cbb98d"; x.lineWidth = 6; x.strokeRect(12, 12, w - 24, h - 24); x.fillStyle = "#5ce611"; huella(x, w / 2, h / 2, 0.8); });
const CAR_W = 0.36, CAR_H = CAR_W * KH / KW;
function carton(tex) { const g = new THREE.Group(); g.add(caja(CAR_W, CAR_H, 0.006, mat(0xe0cfa4, 0.9), 0, 0, 0, 0.0025)); g.add(plano(CAR_W - 0.002, CAR_H - 0.002, tex, 0, 0, 0.0036)); const d = plano(CAR_W - 0.002, CAR_H - 0.002, cartonDorso, 0, 0, -0.0036); d.rotation.y = Math.PI; g.add(d); sombras(g); scene.add(g); return g; }
const CARTON = carton(cartonT);
// la que termina en la boca: con un mordisco de verdad (abajo a la izquierda), el cartón a la vista en el borde
const CARTONB = (() => {
  const w = CAR_W, h = CAR_H, P = [], arco = (cx, cy, r, a0, a1, n) => { for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * (i / n), q = r * (i % 2 ? 1 : 0.84); P.push([cx + Math.cos(a) * q, cy + Math.sin(a) * q]); } };
  P.push([-w / 2 + 0.102, -h / 2], [w / 2 - 0.01, -h / 2], [w / 2, -h / 2 + 0.01]); P.push([w / 2, h / 2 - 0.01], [w / 2 - 0.01, h / 2], [-w / 2 + 0.01, h / 2], [-w / 2, h / 2 - 0.01]); arco(-w / 2 + 0.004, -h / 2 + 0.002, 0.1, Math.PI * 0.5, 0, 9);
  const s = new THREE.Shape(P.map(([x, y]) => new THREE.Vector2(x, y))), g = new THREE.Group(), e = new THREE.ExtrudeGeometry(s, { depth: 0.007, bevelEnabled: false }); e.translate(0, 0, -0.0035); g.add(mesh(e, mat(0xc99b5b, 0.95)));
  const sh = new THREE.ShapeGeometry(s), p = sh.attributes.position; for (let i = 0; i < p.count; i++) sh.attributes.uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5); const f = new THREE.Mesh(sh, new THREE.MeshStandardMaterial({ map: cartonBT, roughness: 0.8 })); f.position.z = 0.0038; g.add(f); scene.add(g); return g; })();
// ---- el pedacito que quedó: una esquina de la tarjeta con UN sello y el borde mordido (dos caras: el dorso no dice nada) ----
const PED = new THREE.Group(); scene.add(PED);
const PED_W = 0.17, PED_H = 0.165;
{
  // el contorno en unidades 0..1 (la esquina de abajo a la izquierda es la de la tarjeta; el resto, tres mordiscos)
  const pts = [[0, 0], [0.86, 0]]; const mord = (cx, cy, r, a0, a1, n) => { for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * (i / n), rr2 = r * (i % 2 ? 1 : 0.88); pts.push([cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2]); } };
  mord(1.06, 0.3, 0.25, -2.2, -4.0, 6); mord(0.98, 0.86, 0.3, -1.95, -3.75, 7); mord(0.42, 1.12, 0.24, -0.55, -2.75, 6); pts.push([0.12, 1.0], [0, 0.97]);
  const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2((x - 0.45) * PED_W, (y - 0.45) * PED_H)));
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.006, bevelEnabled: false }); g.translate(0, 0, -0.003); PED.add(mesh(g, mat(0xcaa873, 0.95)));
  const cara = lienzo(620, 600, (x, w, h) => { x.fillStyle = "#f3ecd4"; x.fillRect(0, 0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 16; x.beginPath(); x.moveTo(w, h - 26); x.lineTo(60, h - 26); x.quadraticCurveTo(26, h - 26, 26, h - 70); x.lineTo(26, 0); x.stroke(); x.fillStyle = "#fffdf6"; x.lineWidth = 12; x.beginPath(); x.arc(262, 318, 190, 0, 7); x.fill(); x.stroke(); x.fillStyle = "#3fa60a"; huella(x, 262, 318, 2.05); });
  const dor = lienzo(64, 64, (x) => { x.fillStyle = "#e6d9b8"; x.fillRect(0, 0, 64, 64); });
  for (const [tex, z, gira] of [[cara, 0.0034, 0], [dor, -0.0034, 1]]) { const sg2 = new THREE.ShapeGeometry(s), p = sg2.attributes.position, uv = sg2.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / PED_W + 0.45, p.getY(i) / PED_H + 0.45); const m = new THREE.Mesh(sg2, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85, side: gira ? THREE.BackSide : THREE.FrontSide })); m.position.z = z; m.receiveShadow = true; PED.add(m); }
}
// las migas sueltas sobre el mostrador
const MIGAS = new THREE.Group(); scene.add(MIGAS);
const migaGeo = (() => { const s = new THREE.Shape([[-1, -0.5], [-0.35, -0.95], [0.3, -0.6], [0.95, -0.7], [0.8, 0.1], [1, 0.65], [0.25, 0.6], [-0.2, 1], [-0.75, 0.55]].map(([x, y]) => new THREE.Vector2(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth: 0.45, bevelEnabled: false }); g.translate(0, 0, -0.22); return g; })();
const migaM = mat(0xc99b5b, 0.95), migaCr = mat(0xf3ecd4, 0.9);
for (const [x, z, r, a] of [[0.2, 0.2, 0.013, 0.5], [0.24, 0.12, 0.009, 1.4], [0.43, 0.23, 0.011, 2.2], [0.17, 0.26, 0.008, 0.1]]) { const m = mesh(migaGeo, r > 0.01 ? migaM : migaCr, x, MOS.alto + 0.004, z, r); m.rotation.set(-Math.PI / 2, 0, a); MIGAS.add(m); }
// ---- el sello de madera: mango torneado, base navy con la goma verde ----
const SELLO = new THREE.Group(); scene.add(SELLO);
{ const ma = mat(0xb0763f, 0.55); SELLO.add(mesh(new THREE.LatheGeometry([[0, 0.2], [0.022, 0.198], [0.032, 0.178], [0.03, 0.155], [0.017, 0.13], [0.015, 0.09], [0.022, 0.06], [0.036, 0.045], [0.036, 0.03], [0, 0.03]].map(([r, y]) => new THREE.Vector2(r, y)), 26), ma)); SELLO.add(mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.024, 26), M.navy2, 0, 0.02, 0)); SELLO.add(mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.009, 26), M.g, 0, 0.0045, 0)); sombras(SELLO); }
// ---- la tablet en su atril (del lado de Inés y Bruno) y el celular de Gerardo en su soporte ----
const tabletAtril = (tex) => { const T0 = new THREE.Group(), pv = new THREE.Group(); pv.rotation.x = -0.3; T0.add(pv); pv.add(caja(0.27, 0.36, 0.016, M.navy, 0, 0.2, 0, 0.012)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.248, 0.338), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); p.position.set(0, 0.2, 0.009); pv.add(p); const hue = plano(0.13, 0.13, lienzo(128, 128, (x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; huella(x, w / 2, h / 2 + 4, 0.62); }), 0, 0.22, -0.0092); hue.rotation.y = Math.PI; pv.add(hue); T0.add(caja(0.16, 0.014, 0.16, M.navy3, 0, 0.007, -0.03, 0.005)); const ap = caja(0.05, 0.2, 0.012, M.navy3, 0, 0.1, -0.075, 0.005); ap.rotation.x = 0.2; T0.add(ap); sombras(T0); scene.add(T0); return T0; };
const pantT = lienzo(900, 1230, () => {}), pantW = lienzo(860, 1400, () => {});
const TABM = tabletAtril(pantT); TABM.position.set(0.98, MOS.alto, -0.08); TABM.rotation.y = Math.PI + 0.25;
// el soporte: el celular (origen en el centro de la pantalla) apoyado en una cuña; mira hacia Coco y la cámara
const CEL_W = 0.17, CEL_H = 0.277;
const SOP = new THREE.Group(); SOP.position.set(0.45, MOS.alto + 0.1, 0.12); SOP.rotation.y = -0.62; scene.add(SOP);
const CELG = new THREE.Group(); CELG.position.set(0, 0.045 + CEL_H / 2 * Math.cos(0.22), 0.0); CELG.rotation.x = -0.22; SOP.add(CELG);
{ const c = crearCelular(pantW, 0x365f28, CEL_W, CEL_H); CELG.add(c); SOP.add(caja(0.2, 0.03, 0.17, M.cr, 0, 0.015, -0.01, 0.012));  SOP.add(caja(0.2, 0.03, 0.025, M.navy2, 0, 0.042, 0.065, 0.01)); const ap = caja(0.12, 0.24, 0.018, M.navy2, 0, 0.13, -0.045, 0.008); ap.rotation.x = -0.22; SOP.add(ap); sombras(SOP); }
// ---- las sombras de contacto sobre la mesada (manchas suaves): Coco, el celular, la tarjeta, el pedacito ----
const manchaT = lienzo(128, 128, (x, w) => { x.clearRect(0, 0, w, w); const g = x.createRadialGradient(64, 64, 6, 64, 64, 62); g.addColorStop(0, "rgba(3,6,14,0.95)"); g.addColorStop(0.55, "rgba(3,6,14,0.6)"); g.addColorStop(1, "rgba(3,6,14,0)"); x.fillStyle = g; x.fillRect(0, 0, w, w); });
const mancha = (k = 0.85) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: manchaT, transparent: true, opacity: k, depthWrite: false })); m.rotation.order = "YXZ"; m.rotation.x = -Math.PI / 2; m.position.y = MOS.alto + 0.0022; m.renderOrder = 2; scene.add(m); return m; };
const SOMB = { coco: mancha(0.9), sop: mancha(0.9), ped: mancha(0.75), car: mancha(0.7) };
// =====================================================================================================
// LOS PERSONAJES Y LOS PERROS
// =====================================================================================================
const PJ = (c, extra = {}) => crearPersonaje({ ...c, dedos: true, parpadeoCada: 999, labioContorno: true, ...extra });
const bruno = PJ(ELENCO.bruno), gerardo = PJ(ELENCO.gerardo), graciela = PJ(ELENCO.clienta, { lentesSimples: true }), ines = PJ(ELENCO.ines, { sinFlequillo: true });
const TODOS = [bruno, gerardo, graciela, ines];
ines.cabeza.traverse((o) => { if (o.isMesh && o.material?.color?.getHex?.() === 0x5a4636) o.position.y -= 0.03; });
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// el estetoscopio navy de Inés (al cuello) y su cartera (al hombro derecho: correa y bolso verde apagado)
{ const pts = [V3(-0.05, 0.31, 0.19), V3(-0.1, 0.44, 0.14), V3(-0.1, 0.53, 0.0), V3(0, 0.55, -0.1), V3(0.1, 0.53, 0.0), V3(0.1, 0.44, 0.14), V3(0.07, 0.36, 0.19)];
  ines.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.011, 8), M.navy)); const c = mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.016, 20), M.metal, -0.05, 0.3, 0.2); c.rotation.x = Math.PI / 2 - 0.25; ines.cuerpo.add(c); }
const coco = crearPerro({ ...PERROS.cocoPro }), mora = crearPerro({ ...PERROS.mora, escala: 0.6 });
for (const d of [coco, mora]) { scene.add(d.raiz); d.raiz.traverse((o) => { if (o.isMesh) o.receiveShadow = false; }); }
// la miga de cartón pegada en el hocico (hija del hocico: gira con la cabeza) y otra más chica en la barbita
const MIGA = new THREE.Group(); coco.hoc.add(MIGA);
{ const a = mesh(migaGeo, migaM, -0.063, -0.022, 0.094, 0.021); a.rotation.set(-0.1, -0.62, 0.4); MIGA.add(a); const b = mesh(migaGeo, migaCr, -0.063, -0.021, 0.1, 0.0125); b.rotation.copy(a.rotation); MIGA.add(b); const c = mesh(migaGeo, migaM, 0.046, -0.05, 0.096, 0.012); c.rotation.set(0.2, 0.5, 1.2); MIGA.add(c); }
// la tarjeta nueva en la boca: cuelga de los dientes, hija del hocico
coco.hoc.add(CARTONB); CARTONB.scale.setScalar(0.82);
// los dientes de arriba, por delante de la tarjeta (solo con algo en la boca)
const DIENTES = new THREE.Group(); coco.hoc.add(DIENTES);
{ const d = mat(0xffffff, 0.25, { emissive: 0xffffff, emissiveIntensity: 0.15 }); for (const [x, w, h] of [[-0.044, 0.0115, 0.036], [-0.018, 0.0095, 0.02], [0, 0.0095, 0.018], [0.018, 0.0095, 0.02], [0.044, 0.0115, 0.036]]) { const c = mesh(new THREE.ConeGeometry(w, h, 10), d, x, -0.036 - h / 2 + 0.006, 0.113 - Math.abs(x) * 0.42); c.rotation.x = Math.PI; DIENTES.add(c); } }
function ponerPerro(d, p) { d.poner(p); d.panuelo.visible = false; d.curita.visible = false; d.raiz.updateMatrixWorld(true); }
// ---- FOTOS para los avatares del panel y de la ficha ----
const FOTO = {};
const fotoPerro = (d, y, dist, fondo) => { const v = d.raiz.scale.x; const cv = fotoRT(256, 256, (esc) => { ponerPerro(d, { sentado: 1, cola: 0.6, orejas: 0.8, jadeo: 0.5, cejas: 0.4, cabeza: { giro: 0.1, asiente: 0, ladea: 0.1 }, t: 0.3 }); return prestar(esc, d.raiz, V3(0, 0, 0), 0); }, [0, y + 0.05, dist], [0, y, 0], fondo, 30); return cv; };
MIGA.visible = CARTONB.visible = DIENTES.visible = false; FOTO.coco = fotoPerro(coco, 0.64, 1.25, 0x365f28); FOTO.mora = fotoPerro(mora, 0.46, 0.95, 0xcfeebc);
// =====================================================================================================
// LA INTERFAZ: la tarjeta de puntos en el celular (Q1, Q2), quién vuelve y cada cuánto (Q3, tablet), el mensaje a Graciela
// (Q4). Chat genérico, sin colores ni logo de ninguna app.
// =====================================================================================================
const UW = 860, UH = 1400, TW = 900, TH = 1230;
const BOT = { x: 40, y: 1128, w: 780, h: 206 };
function boton(x, X, Y, w, h, txt, { apretado = 0, px = 60, fondo = VRD, tinta = NAV } = {}) {
  x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(X + 6, Y + 10, w, h, h / 2); x.fill();
  const dy = 8 * apretado; x.fillStyle = fondo; x.strokeStyle = NAV; x.lineWidth = 8; x.beginPath(); x.roundRect(X, Y + dy, w, h, h / 2); x.fill(); x.stroke();
  x.fillStyle = tinta; x.font = F(900, px); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, X + w / 2, Y + h / 2 + 6 + dy);
}
function cabGrande(x, W, titulo, av, sub = null) { x.fillStyle = CRM; x.fillRect(0, 0, W, 3000); x.fillStyle = NAV2; x.fillRect(0, 0, W, 186); x.fillStyle = VRD; x.fillRect(0, 186, W, 10); avatar(x, av, 100, 93, 62); x.fillStyle = CRM; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, titulo, 900, 68, W - 214); x.fillText(titulo, 184, sub ? 68 : 96); if (sub) { ajustar(x, sub, 900, 68, W - 214); x.fillText(sub, 184, 136); } }
// el celular de Gerardo. e = { ok: canjeado, toque: 0..1, n: huellitas dibujadas }
function dibujarPuntos(x, W, H, e) {
  cabGrande(x, W, "Veterinaria Inés", AV_VET);
  avatar(x, FOTO.coco, 168, 350, 118); x.fillStyle = NAV; x.textAlign = "left"; x.font = F(900, 150); x.fillText("Coco", 322, 322); x.fillStyle = NAV3; x.font = F(800, 72); x.fillText(e.ok ? "¡a bañarse!" : "9 baños", 328, 428);
  if (e.ok) {
    x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(48, 536, W - 80, 770, 60); x.fill(); x.fillStyle = VRD; x.strokeStyle = NAV; x.lineWidth = 12; x.beginPath(); x.roundRect(40, 522, W - 80, 770, 60); x.fill(); x.stroke();
    x.fillStyle = NAV; x.beginPath(); x.arc(W / 2, 742, 142, 0, 7); x.fill(); tilde(x, W / 2, 748, 140, VRD, 38);
    x.fillStyle = NAV; x.textAlign = "center"; x.font = F(900, 106); x.fillText("Baño gratis", W / 2, 1000); x.font = F(900, 132); x.fillText("Canjeado", W / 2, 1160); return;
  }
  x.fillStyle = NAV2; x.beginPath(); x.roundRect(40, 506, W - 80, 356, 46); x.fill(); x.fillStyle = VRD; x.textAlign = "center"; ajustar(x, "900 puntos", 900, 138, W - 150); x.fillText(`${e.n * 100} puntos`, W / 2, 606);
  for (let i = 0; i < 9; i++) { x.fillStyle = i < e.n ? VRD : "#2c4268"; huella(x, 104 + i * 81.5, 760, 0.52); }
  x.fillStyle = "#ffffff"; x.strokeStyle = NAV2; x.lineWidth = 7; x.beginPath(); x.roundRect(40, 896, W - 80, 196, 40); x.fill(); x.stroke(); x.fillStyle = NAV3; x.font = F(800, 58); x.fillText("Premio", W / 2, 946); x.fillStyle = NAV; x.font = F(900, 100); x.fillText("baño gratis", W / 2, 1034);
  boton(x, BOT.x, BOT.y, BOT.w, BOT.h, "Canjear", { px: 126, apretado: e.toque });
}
// la tablet: quién vuelve. e = { m: se ve la fila de Mora, a: aviso enviado, t: el total }
function dibujarVuelve(x, W, H, e) {
  cabGrande(x, W, "Quién vuelve", AV_VET, "y cada cuánto");
  const fila2 = (y, h, f, n, sub, col, fondo, borde) => { x.fillStyle = fondo; x.strokeStyle = borde; x.lineWidth = 8; x.beginPath(); x.roundRect(30, y, W - 60, h, 36); x.fill(); x.stroke(); avatar(x, f, 140, y + 118, 84); x.fillStyle = NAV; x.textAlign = "left"; x.font = F(900, 96); x.fillText(n, 256, y + 78); x.fillStyle = col; ajustar(x, sub, 900, 64, W - 60 - 258); x.fillText(sub, 258, y + 172); };
  fila2(232, 236, FOTO.coco, "Coco", "cada 5 semanas", "#2d7a07", "#ffffff", NAV2); okCirc(x, W - 112, 310, 50);
  fila2(500, 372, FOTO.mora, "Mora", "no viene hace 3 meses", e.a ? NAV3 : "#a8483d", e.a ? "#e4f7d6" : "#fbeae6", e.a ? VERD : ROJ);
  if (e.a) { x.fillStyle = VRD; x.strokeStyle = NAV; x.lineWidth = 7; x.beginPath(); x.roundRect(62, 736, W - 124, 112, 56); x.fill(); x.stroke(); x.fillStyle = NAV; x.textAlign = "left"; x.font = F(900, 70); x.fillText("Aviso enviado", 116, 795); tilde(x, W - 142, 793, 62, NAV, 17); }
  else { x.fillStyle = "#efd2cb"; x.beginPath(); x.roundRect(62, 736, W - 124, 112, 56); x.fill(); x.fillStyle = "#a8483d"; x.textAlign = "center"; x.font = F(900, 62); x.fillText("Aviso: saliendo", W / 2, 795); }
  x.fillStyle = NAV2; x.beginPath(); x.roundRect(30, 906, W - 60, 290, 40); x.fill(); x.textAlign = "left"; x.fillStyle = CRM; x.font = F(900, 68); x.fillText("No vinieron", 70, 984); x.textAlign = "right"; x.font = F(900, 92); x.fillText("12", W - 80, 984);
  x.textAlign = "left"; x.fillStyle = e.t ? VRD : "#9fb0cc"; x.font = F(900, 53); x.fillText("Avisos de este mes", 70, 1112); x.textAlign = "right"; x.font = F(900, 92); x.fillText(e.t ? "12" : "11", e.t ? W - 160 : W - 80, 1112); if (e.t) okCirc(x, W - 106, 1110, 44);
}
// el celular de Graciela. e = { n: renglones a la vista }
function dibujarChat(x, W, H, e) {
  cabChat(x, W, H, "Veterinaria Inés", null, AV_VET);
  const px = 98, ls = ["Hola, Graciela.", "Extrañamos", "a Mora.", "Tiene 300 puntos", "esperándola."], h = 340 + ls.length * px * 1.26 + 60;
  x.fillStyle = NAV2; x.strokeStyle = NAV; x.lineWidth = 6; x.beginPath(); x.roundRect(28, 236, W - 56, h + 40, [10, 44, 44, 44]); x.fill(); x.stroke(); foto(x, FOTO.moraG, 60, 270, W - 120, 350, 30);
  x.textAlign = "left"; x.textBaseline = "middle"; ls.forEach((l, i) => { const v = i === 3; x.fillStyle = v ? VRD : CRM; ajustar(x, l, v || i === 0 ? 900 : 800, px, W - 130); x.fillText(l, 64, 688 + px * 0.5 + i * px * 1.26); });
}
const INS_W = inserto([0x16243d, 0x1f3254, 0x1f3254], UW, UH, 1020, 36, { camara: true, funda: 0x365f28 });
const INS_T = inserto([0x0b1220, 0x1f3254, 0x1f3254], TW, TH, 960, 46, { funda: 0x0b1220 });
const INS_G = inserto([0x365f28, 0x2c4f20, 0x2c4f20], UW, UH, 960, 36, { camara: true, funda: 0x16243d });
const INSERTOS = [INS_W, INS_T, INS_G];
FOTO.moraG = fotoRT(740, 350, (esc) => { ponerPerro(mora, { sentado: 1, cola: 0.6, orejas: 0.8, jadeo: 0.5, cejas: 0.4, cabeza: { giro: -0.1, asiente: 0, ladea: 0.12 }, t: 0.3 }); return prestar(esc, mora.raiz, V3(0, 0, 0), 0); }, [0, 0.48, 0.92], [0, 0.4, 0], 0xcfeebc, 28);
let cW = "", cT = "", cG = "", cP = "", cM = "", cK = "";
function upd(tex, W, H, f, e, prev) { const k = JSON.stringify(e); if (k === prev) return prev; f(tex.userData.x, W, H, e); tex.needsUpdate = true; return k; }
function dibujarInterfaz(t) {
  const pa = planoActual;
  if (pa === "Q1i") cW = upd(INS_W.tex, UW, UH, dibujarPuntos, { ok: false, toque: 0, n: Math.min(9, Math.max(1, Math.floor((t - T.q1i - 0.05) / 0.055))) }, cW);
  if (pa === "Q2p") cW = upd(INS_W.tex, UW, UH, dibujarPuntos, t >= T.canje ? { ok: true, n: 9 } : { ok: false, toque: 1, n: 9 }, cW);
  if (pa === "Q3t") cT = upd(INS_T.tex, TW, TH, dibujarVuelve, { a: t >= T.avi, t: t >= T.tot }, cT);
  if (pa === "Q4") cG = upd(INS_G.tex, UW, UH, dibujarChat, {}, cG);
  cP = upd(pantW, UW, UH, dibujarPuntos, t >= T.nariz && t < P2 + 999 ? (t >= T.canje ? { ok: true } : { ok: false, toque: 1, n: 9 }) : { ok: false, toque: 0, n: 9 }, cP);
  cM = upd(pantT, TW, TH, dibujarVuelve, { a: t >= T.avi, t: t >= T.tot }, cM);
  { const n = pa === "P4s" ? T.tac.filter((a) => t >= a).length : t >= T.p4s ? 9 : 0; cK = upd(cartonT, KW, KH, dibujarCarton, { n }, cK); }
}
// =====================================================================================================
// LAS TARJETAS (globos, chips, rótulos)
// =====================================================================================================
const nam = () => crearTarjeta(470, 210, (x, w, h) => { x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 146); x.fillText("¡ÑAM!", w / 2, h / 2 + 10); }, { fondo: "#5ce611" });
const GL = {
  hora: chip("Martes, 10:15.", 54), hora2: chip("Martes, 10:15.", 62),
  g1: crearGlobo(["El décimo es", "[gratis,] ¿no?"], 62), g1b: crearGlobo(["El décimo es", "[gratis,] ¿no?"], 66), b2: crearGlobo(["¿Y la [tarjeta?]"], 70), b2b: crearGlobo(["¿Y la [tarjeta?]"], 70),
  g3: crearGlobo(["Se la [comió.]"], 76), b4: crearGlobo(["[¿Quién?]"], 104), b4b: crearGlobo(["[¿Quién?]"], 104),
  b5: crearGlobo(["Acá queda", "un [sello.]"], 78), eti: crearRotulo([["1 sello", "#5ce611", 78]], 60), g6: crearGlobo(["Tenía [nueve.]"], 78),
  i7: crearGlobo(["Está [perfecto.]"], 76), i8: crearGlobo(["Los otros ocho,", "[mañana.]"], 74), i8a: crearGlobo(["Los otros ocho,"], 74),
  i9a: crearGlobo(["¿Y [Mora?]"], 84), i9b: crearGlobo(["¿Hace cuánto", "no [viene?]"], 76), i9a2: crearGlobo(["¿Y [Mora?]"], 84), i9b2: crearGlobo(["¿Hace cuánto", "no [viene?]"], 76),
  b10: crearGlobo(["La tarjeta", "[no dice.]"], 76),
  plata: crearTarjeta(920, 480, () => {}, { fondo: "#16243d", borde: C.cr }),
  b11: crearGlobo(["Te hago [otra.]"], 78), nam: nam(), g12: crearGlobo(["[¿Vieron?]"], 92),
  g14: crearGlobo(["Esta no se la [come.]"], 64), rq1: crearRotulo([["Suma con cada baño,", "#5ce611", 62], ["en el celular", "#5ce611", 62]], 58),
  gr17: crearGlobo(["¿Quién extraña", "a [Mora?]"], 72), rq4: crearTarjeta(900, 440, () => {}, { fondo: "#16243d", borde: VRD }),
  g18: crearGlobo(["¿Y si se come", "el [celular?]"], 72), i19: crearGlobo(["Los puntos", "[quedan.]"], 76), i20: crearGlobo(["El celular,", "[mañana.]"], 74), i20a: crearGlobo(["El celular,"], 74),
};
// los rótulos que entran por renglón. [texto, px, y, color]
const REN_P = [["Este mes no vinieron: 12", 64, 78, "#efeee5"], ["× $ 950 el baño", 68, 176, ROJO_T], ["= $ 11.400", 168, 340, ROJO_T]];
const REN_V = (n) => [["Volvieron este mes:", 62, 74, "#efeee5"], [`${n} de 12`, 158, 208, "#5ce611"], [n === 7 ? "7 × $ 950 = $ 6.650" : "6 × $ 950 = $ 5.700", 74, 362, "#5ce611"]];
function renglonesEn(g, lista, clave) { if (g.userData.clave === clave) return; g.userData.clave = clave; redibujar(g, (x, W) => { x.textAlign = "center"; x.textBaseline = "middle"; for (const [t, px, y, c] of lista) { ajustar(x, t, 900, px, W - 60); x.fillStyle = c; x.fillText(t, W / 2, y); } }); }
// =====================================================================================================
// LUGARES
// =====================================================================================================
const CO = { x: -0.02, y: MOS.alto, z: 0.05 };                 // Coco, sentado en el mostrador
const GE = { x: -0.55, z: -0.3, giro: 0.4 };                 // Gerardo, en la punta izquierda
const BR = { x: 0.53, z: -0.68, giro: -0.2 };                  // Bruno, del otro lado
const IN = { x: 0.52, z: -0.62, giro: -0.42 };                  // Inés frente a Coco (P2i, Q5i) y en "¿Y Mora?"
const GR = { x: 0.7, z: 2.55, giro: Math.PI + 0.12 };          // Graciela en la puerta
const PEDP = V3(0.34, MOS.alto + 0.055, 0.19), PEDI = 0.92;    // el pedacito, apoyado inclinado: PEDI es cuánto se acuesta
const TAR = V3(0.0, MOS.alto + 0.005, 0.19);                    // la tarjeta nueva, acostada
const giroA = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
// =====================================================================================================
// CÁMARA: PLANOS [nombre, desde, claves | null (inserto)]; clave [t, px, py, pz, mx, my, mz, fov]
// =====================================================================================================
const CK = (globalThis.__CK || {});
const off = (k, d) => k.map((v, i) => v + (d[i] ?? 0));
const K0 = [0.06, 1.62, 2.8, -0.02, 1.27, -0.1, 47], K0b = [0.02, 1.6, 2.62, -0.02, 1.29, -0.1, 47];   // el cuadro 0 (y Q1)
const KBR = [0.32, 1.55, 1.15, 0.54, 1.47, -0.68, 44];           // Bruno "¿Quién?"
const KCO = [0.02, 1.5, 1.52, 0.0, 1.42, 0.05, 40];              // Coco en primer plano (P1k y Q2k)
const KPE = [PEDP.x, PEDP.y + 0.6 * Math.sin(PEDI), PEDP.z + 0.6 * Math.cos(PEDI), PEDP.x, PEDP.y, PEDP.z, 38];
const KGE = [-0.2, 1.52, 2.1, -0.25, 1.32, -0.15, 46];
const KIN = [0.02, 1.58, 2.42, 0.13, 1.29, -0.3, 45], KINP = [0.1, 1.57, 1.98, 0.24, 1.33, -0.3, 45];   // KINP: el push-in de "mañana."           // Inés y Coco (P2i y Q5i: idénticos)
const KMO = [0.15, 1.6, 1.55, 0.6, 1.46, -0.62, 46], KBA = [0.15, 1.6, 1.55, 2.6, 1.0, 1.6, 50];   // el paneo de Inés al banco
const KPL = [-0.45, 1.42, 1.62, 2.7, 0.88, 1.62, 46];
const KB3 = [0.38, 1.52, 1.52, 0.54, 1.41, -0.68, 46];
const KTA = [TAR.x, 1.83, 1.12, TAR.x - 0.01, 1.19, 0.02, 47];
const K3P = [0.05, 1.56, 2.95, 0.07, 1.27, -0.5, 47];
const KNA = [0.16, 1.27, 1.55, 0.27, 1.2, 0.1, 42];
const KGR = [0.3, 1.62, 0.25, 0.68, 1.3, 2.55, 48];
const KMA = [0.03, 1.62, 3.0, 0.03, 1.2, -0.4, 50];
const KSN = [0.03, 1.55, 2.5, 0.0, 1.25, -0.05, 48];
const KFI = [0.2, 1.62, 2.5, 0.2, 1.1, -0.2, 46];
const paneo = (t0, tp, tf) => [[t0, ...KMO], [r2(tp - 0.05), ...off(KMO, [0, 0, -0.05, 0, 0, 0, 0])], [r2(tp + 0.1), 0.15, 1.6, 1.53, 1.9, 1.3, 0.3, 48], [r2(tp + 0.27), ...KBA], [tf, ...off(KBA, [0.08, 0, 0, 0, 0, 0, -1])]];
const conMañana = (a, m, b) => [[a, ...KIN], [r2(m - 0.02), ...off(KIN, [0, 0, -0.06, 0, 0, 0, 0])], [r2(m + 0.22), ...KINP], [b, ...off(KINP, [0, 0, -0.04, 0, 0, 0, 0])]];
const PLANOS = [
  ["P1", 0, [[0, ...K0], [T.p1q, ...K0b]]],
  ["P1q", T.p1q, [[T.p1q, ...KBR], [T.p1k, ...off(KBR, [0, 0, -0.04, 0, 0, 0, 0])]]],
  ["P1k", T.p1k, [[T.p1k, ...KCO], [T.p2n, ...off(KCO, [0, 0, -0.1, 0, 0, 0, 0])]]],
  ["P2n", T.p2n, [[T.p2n, ...KPE], [T.p2g, ...off(KPE, [0, -0.06, -0.04, 0, 0, 0, 0])]]],
  ["P2g", T.p2g, [[T.p2g, ...KGE], [T.p2i, ...off(KGE, [0.02, 0, -0.08, 0, 0, 0, 0])]]],
  ["P2i", T.p2i, conMañana(T.p2i, T.i8 + 1.24, T.p2r)],
  ["P2r", T.p2r, [[T.p2r, ...K0b], [T.p3, ...off(K0b, [0, 0, -0.08, 0, 0, 0, 0])]]],
  ["P3", T.p3, paneo(T.p3, T.pan, T.p3b)],
  ["P3b", T.p3b, [[T.p3b, ...KB3], [T.p3c, ...off(KB3, [0, 0, -0.06, 0, 0, 0, 0])]]],
  ["P3c", T.p3c, [[T.p3c, ...KPL], [T.p4, ...off(KPL, [0.6, -0.02, 0, 0, 0.02, 0, 0])]]],
  ["P4", T.p4, [[T.p4, ...KB3], [T.p4s, ...off(KB3, [0, 0, -0.06, 0, 0, 0, 0])]]],
  ["P4s", T.p4s, [[T.p4s, ...KTA], [T.p4t, ...off(KTA, [0, -0.05, -0.08, 0, 0, 0, 0])]]],
  ["P4t", T.p4t, [[T.p4t, ...K3P], [T.p4c, ...off(K3P, [0, 0, -0.04, 0, 0, 0, 0])]]],
  ["P4c", T.p4c, [[T.p4c, ...KCO], [r2(T.g12 - 0.12), ...off(KCO, [0, 0, -0.05, 0, 0, 0, 0])], [r2(T.g12 + 0.2), -0.1, 1.52, 2.4, -0.2, 1.32, -0.05, 45], [P1, -0.1, 1.52, 2.32, -0.2, 1.32, -0.05, 45]]],
  // ---- parte 2 ----
  ["Q1", P2, [[P2, ...K0], [r2(P2 + T.p1q), ...K0b]]],
  ["Q1i", T.q1i, null],
  ["Q2", T.q2, [[T.q2, ...KNA], [T.nariz, ...off(KNA, [0.06, 0.0, -0.22, 0.05, -0.02, 0, 0])], [T.q2p, ...off(KNA, [0.06, 0.0, -0.24, 0.05, -0.02, 0, 0])]]],
  ["Q2p", T.q2p, null],
  ["Q2b", T.q2b, [[T.q2b, ...KBR], [T.q2k, ...off(KBR, [0, 0, -0.04, 0, 0, 0, 0])]]],
  ["Q2k", T.q2k, [[T.q2k, ...KCO], [T.q3, ...off(KCO, [0, 0, -0.1, 0, 0, 0, 0])]]],
  ["Q3", T.q3, paneo(T.q3, T.panb, T.q3t)],
  ["Q3t", T.q3t, null],
  ["Q4", T.q4, null],
  ["Q4g", T.q4g, [[T.q4g, ...KGR], [T.q4m, ...off(KGR, [0.02, 0, 0.1, 0, 0, 0, 0])]]],
  ["Q4m", T.q4m, [[T.q4m, ...KMA], [T.q5, ...off(KMA, [0, 0, -0.1, 0, 0, 0, 0])]]],
  ["Q5", T.q5, [[T.q5, ...KSN], [T.q5i, ...off(KSN, [0, 0, -0.1, 0, 0, 0, 0])]]],
  ["Q5i", T.q5i, conMañana(T.q5i, T.i20 + 1.12, T.q5k)],
  ["Q5k", T.q5k, [[T.q5k, ...KCO], [T.c, ...off(KCO, [0, 0, -0.08, 0, 0, 0, 0])]]],
  ["C", T.c, [[T.c, ...KFI], [DUR, ...off(KFI, [0, 0, -0.12, 0, 0, 0, 0])]]],
];
// =====================================================================================================
// POSES
// =====================================================================================================
const ORGULLO = { ...CARA.sonrisa, ojos: { abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.5, ang: 0.0 }, boca: { sonrisa: 0.9, abierta: 0, ancho: 1.15 } };
const SECA = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0.1 }, cejas: { alto: 0.05, ang: -0.05 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.9 } };
const PENITA = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0.15 }, cejas: { alto: 0.55, ang: 0.75 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.85 } };
const ATENTO = { ...CARA.neutra, ojos: { abiertos: 1 }, cejas: { alto: 0.3, ang: 0.05 }, boca: { sonrisa: 0.35, abierta: 0, ancho: 1 } };
const PREOCU = { ...CARA.neutra, ojos: { abiertos: 1 }, cejas: { alto: 0.7, ang: 0.6 }, boca: { sonrisa: -0.25, abierta: 0, ancho: 0.85 } };
const HABLA = {
  gerardo: [["g1", T.g1], ["g3", T.g3], ["g6", T.g6], ["g12", T.g12], ["g1", T.g1b], ["g14", T.g14], ["g18", T.g18]],
  bruno: [["b2", T.b2], ["b4", T.b4], ["b10", T.b10], ["b11", T.b11], ["b2", T.b2b], ["b4", T.b4b]],
  ines: [["i7", T.i7], ["i8", T.i8], ["i9", T.i9], ["i9", T.i9b], ["i19", T.i19], ["i20", T.i20], ["i21", T.i21]],
  graciela: [["gr17", T.gr17]],
};
const hablarVoz = (quien, p, t, k) => { for (const [v, t0] of HABLA[quien]) bocaVoz(p, t, t0, ENV[v], k); };
const LOMO = V3(0, 0, 0);
function poseGerardo(t) {
  const pa = planoActual;
  const base = { x: GE.x, z: GE.z, giro: GE.giro, ...BRAZOS.costado };
  let p;
  if (pa === "P4t") p = poseEn(t, [[0, { ...base, x: -0.5, giro: 0.15, ...aC(0.38, 0.12), ...ATENTO, ojos: { abiertos: 1, x: 1, y: -0.4 } }], [r2(T.nam + 0.12), { ...aC(0.38, 0.05), cejas: { alto: 1, ang: 0.2 } }, 0.1]]);
  else if (pa === "P4c") p = poseEn(t, [[0, { ...base, ...aC(0.35, 0.1), ...ORGULLO }], [r2(T.g12 + 0.1), { ...aC(-0.05, -0.04), ...ORGULLO, cejas: { alto: 0.9, ang: 0.1 } }, 0.25]]);
  else if (pa === "P2g") p = poseEn(t, [[0, { ...base, ...aC(-0.12, 0.0), ...PENITA, cejas: { alto: 0.4, ang: 0.35 }, boca: { sonrisa: 0, abierta: 0, ancho: 0.9 } }]]);
  else if (pa === "P2r") p = poseEn(t, [[0, { ...base, ...aC(0.1, 0.0), ...ATENTO }], [r2(T.p2r + 0.52), { ...aC(-0.02, -0.03), ...PREOCU, cejas: { alto: 1, ang: 0.4 }, boca: { sonrisa: -0.1, abierta: 0.25, ancho: 0.75 } }, 0.16]]);
  else if (pa === "Q5") p = poseEn(t, [[0, { ...base, ...aC(0.5, 0.16), ...PREOCU }], [r2(T.g18 + 0.15), { ...aC(0.15, 0.04), ...PREOCU }, 0.2]]);
  else {   // P1 y Q1: el mismo arranque
    const q = t >= P2, t1 = q ? T.g1b : T.g1, b = q ? T.b2b : T.b2;
    const k = [[-9, { ...base, ...aC(0.12, 0.0), ...ORGULLO }], [r2(b + 0.2), { ...aC(0.3, 0.02), ...ATENTO }, 0.25]];
    if (q) k.push([r2(T.g14 + 0.02), { ...aC(0.22, 0.02), ...ORGULLO, ojos: { abiertos: 1, feliz: 0.35 } }, 0.2], [r2(T.g14 + 0.5), { ...aC(0.42, 0.14, 0.1) }, 0.25], [r2(T.g14 + 0.85), { ...aC(0.2, -0.02) }, 0.25]);
    else k.push([r2(T.g3 - 0.02), { ...aC(0.36, 0.14), ...PENITA }, 0.25], [r2(T.g3 + 0.5), { ...aC(0.25, 0.02), ...PENITA }, 0.25]);
    p = poseEn(t, k); void t1;
  }
  p.t = t; p.respira = 1;
  if (pa !== "P4t") manoA(gerardo, p, "I", V3(CO.x - 0.15, MOS.alto + (pa === "P4c" ? 0.12 : 0.2), CO.z - (pa === "P4c" ? 0.2 : 0.13)), 1, [0.5, -0.8, -0.3]);   // la mano en el lomo de Coco
  hablarVoz("gerardo", p, t, 0.6); return p;
}
const PEDM = V3(0, 0, 0);
function poseBruno(t) {
  const pa = planoActual, base = { x: BR.x, z: BR.z, giro: BR.giro, ...BRAZOS.costado };
  let p;
  if (pa === "P1q" || pa === "Q2b") { const t0 = pa === "P1q" ? T.p1q : T.q2b; p = poseEn(t - t0, [[-9, { ...base, ...aC(-0.12, 0.02), ...ATENTO, boca: { sonrisa: 0, abierta: 0, ancho: 0.9 }, cejas: { alto: 0.6, ang: 0.15, asim: 0.5 } }]]); p.t = t; }
  else if (pa === "P2r") p = poseEn(t, [[0, { ...base, ...aC(-0.35, 0.05), ...ATENTO }], [r2(T.p2r + 0.42), { ...aC(0.12, 0.0), ...SECA, cejas: { alto: 0.5, ang: 0 } }, 0.2]]);
  else if (pa === "P3b") {
    p = poseEn(t, [[0, { ...base, giro: -0.12, ...aC(0.1, 0.2), ...ATENTO, boca: { sonrisa: 0, abierta: 0, ancho: 0.9 }, ojos: { abiertos: 1, x: 0.4, y: -0.8 } }], [r2(T.b10 + 0.45), { ...aC(0.0, 0.02), ...SECA, cejas: { alto: 0.45, ang: 0.25 } }, 0.25]]);
    p.manoI = [0.2, 0.44, 0.44]; p.codoI = [0.9, -0.7, -0.1];
  } else if (pa === "P4") {
    p = poseEn(t, [[0, { ...base, giro: -0.12, ...aC(-0.05, 0.02), ...CARA.sonrisa }]]); const u = eio(sg(t, T.p4 - 0.02, T.p4 + 0.3));
    p.manoI = [0.15, lerp(0.1, 0.4, u), 0.44]; p.codoI = [0.9, -0.7, -0.1];
  } else if (pa === "P4t") p = poseEn(t, [[0, { ...base, x: 0.03, giro: 0.1, ...aC(0.42, 0.16), ...ATENTO, ojos: { abiertos: 1, x: 1, y: -0.4 } }], [r2(T.nam + 0.14), { ...aC(0.42, 0.06), ...CARA.sorpresa, boca: { sonrisa: 0, abierta: 0.35, ancho: 0.75 }, ojos: { abiertos: 1, x: 1, y: -0.4 } }, 0.1]]);
  else if (pa === "Q4m") { p = poseEn(t, [[0, { ...base, x: 0.5, giro: -0.08, ...aC(-0.05, 0), ...ORGULLO }]]); alzar(p, t, T.q4m, 1); }
  else {
    const q = t >= P2, b = q ? T.b2b : T.b2;
    const k = [[-9, { ...base, ...aC(-0.2, 0.02), ...ATENTO }], [r2(b + 0.05), { ...aC(-0.1, 0.02), ...ATENTO, cejas: { alto: 0.45, ang: 0 } }, 0.2]];
    if (q) k.push([r2(T.g14 + 0.75), { ...aC(-0.1, 0.18), ...CARA.sonrisa }, 0.3]); else k.push([r2(T.g3 + 0.55), { ...aC(-0.25, 0.04), cejas: { alto: 0.6, ang: 0.1, asim: 0.5 }, boca: { sonrisa: 0, abierta: 0, ancho: 0.9 } }, 0.3]);
    p = poseEn(t, k);
  }
  p.t = t; hablarVoz("bruno", p, t, 0.6); return p;
}
// levantan la mano, los dos a la vez
function alzar(p, t, t0, s) { const u = eio(sg(t, t0 + 0.02, t0 + 0.3)), m = [s * lerp(0.29, 0.3, u), lerp(0.2, 1.0, u), lerp(0.2, 0.1, u)], c = [s, -0.5, -0.1]; if (s > 0) { p.manoI = m; p.codoI = c; } else { p.manoD = m; p.codoD = c; } }
function poseInes(t) {
  const pa = planoActual, base = { x: IN.x, z: IN.z, giro: IN.giro, ...BRAZOS.costado };
  let p;
  if (pa === "C") p = poseEn(t, [[0, { x: 0.5, z: -0.6, giro: -0.1, ...aC(0, 0.02), ...CARA.sonrisa, ...BRAZOS.costado }], [r2(T.i21 + 1.2), { ...aC(0.05, 0, 0.05), ...BUENA }, 0.5], [r2(T.i21 + 2.4), { ...aC(0, 0.02, 0), ...FELIZ }, 0.5]]);
  else if (pa === "Q4m") { p = poseEn(t, [[0, { ...base, x: -0.44, giro: 0.08, ...aC(0.05, 0), ...FELIZ }]]); alzar(p, t, T.q4m, -1); }
  else if (pa === "P4t") p = poseEn(t, [[0, { ...base, x: 0.56, giro: 0.02, ...aC(0.42, 0.16), ...SECA, ojos: { abiertos: 1, x: 1, y: -0.4 } }], [r2(T.nam + 0.16), { ...aC(0.42, 0.08), ...SECA, cejas: { alto: 0.8, ang: 0.05 }, ojos: { abiertos: 1, x: 1, y: -0.4 } }, 0.1]]);
  else if (pa === "P2i" || pa === "Q5i") {   // el callback: el mismo encuadre y la misma quietud
    const a = pa === "P2i", t1 = a ? T.i7 : T.i19, t2 = a ? T.i8 : T.i20, l1 = a ? LEN.i7 : LEN.i19;
    p = poseEn(t, [[0, { ...base, inclina: 0.16, ...aC(-0.15, 0.16), ...SECA, ojos: { abiertos: 1, x: -0.3, y: -0.4 } }], [r2(t1 + 0.1), { inclina: 0.05, ...aC(0.0, 0.02), ...SECA }, 0.28], [r2(t1 + l1 + 0.3), { ...aC(-0.14, 0.12), ...SECA, ojos: { abiertos: 1, x: -0.3, y: -0.4 } }, 0.22], [r2(t2 + 0.05), { ...aC(0.0, 0.02), ...SECA }, 0.22]]);
  } else if (pa === "P3" || pa === "Q3") { const t1 = pa === "P3" ? T.i9 : T.i9b; p = poseEn(t, [[0, { ...base, giro: -0.1, ...aC(0.0, 0.02), ...SECA, cejas: { alto: 0.6, ang: 0.3 } }], [r2(t1 + 0.72), { ...aC(0.75, 0.02), ...PREOCU, ojos: { abiertos: 1, x: 0.8 } }, 0.3]]); }
  else p = poseEn(t, [[0, { ...base, ...SECA }]]);
  p.t = t; hablarVoz("ines", p, t, 0.55); return p;
}
function poseGraciela(t) {
  const p = poseEn(t, [[0, { x: GR.x, z: GR.z, giro: GR.giro, ...CARA.neutra, manoI: [0.17, 0.36, 0.42], manoD: [0.15, 0.15, 0.43], codoI: [1, -0.5, 0], codoD: [-0.8, -0.7, 0], ...FELIZ, ...aC(0.08, -0.02, 0.06) }], [r2(T.gr17 + 0.9), { ...aC(-0.08, -0.03, -0.05) }, 0.3]]);
  const u = eo(sg(t, T.q4g - 0.35, T.q4g + 0.3)); p.z = lerp(3.5, GR.z, u); p.paso = 1 - sg(u, 0.85, 1); p.pasoVel = 14; p.t = t; hablarVoz("graciela", p, t, 0.6); return p;
}
// EL GIRO: Coco, mirando a cámara, gira la cabeza despacio y mira para otro lado. u = segundos desde el corte. Es la MISMA función (y el
// mismo encuadre) en P1k y en Q2k: es el callback
function giroCoco(u) {
  const a = eio(sg(u, 0.22, 0.72)), o = eio(sg(u, 0.12, 0.4));
  return { giro: 0.0, sentado: 1, cola: 0.0, colaAlta: 0.5, orejas: lerp(0.95, 0.6, a), cejas: lerp(0.1, 0.75, a), jadeo: 0, ojos: { x: lerp(0, 1, o), y: lerp(0, 0.45, a), abiertos: 1 }, cabeza: { giro: lerp(0.02, 0.72, a), asiente: lerp(0.02, -0.14, a), ladea: lerp(0, -0.05, a) }, t: 0.6 + u * 0.4 };
}
// la nariz en un punto del mundo: se corre la cabeza (el cuello la sigue). k = 0..1
const _n = new THREE.Vector3(), _o = new THREE.Vector3();
function narizA(p, w, k) {
  p.cabOff = [0, 0, 0]; ponerPerro(coco, p); coco.nariz(_n); _o.copy(w).sub(_n); const g = -(p.giro || 0), s = coco.cfg.escala, c = Math.cos(g), sn = Math.sin(g);
  p.cabOff = [((_o.x * c + _o.z * sn) / s) * k, (_o.y / s) * k, ((-_o.x * sn + _o.z * c) / s) * k];
}
const BOTL = V3(0, (0.5 - (BOT.y + BOT.h / 2 - 34) / UH) * (CEL_H - 0.006), 0.0075), BOTN = new THREE.Vector3();   // el botón "Canjear" en el celular
function puntoBoton(sep) { CELG.updateMatrixWorld(true); return CELG.localToWorld(BOTN.copy(BOTL).add(V3(0, 0, sep))).clone(); }
const HUELE = { sinCurvas: true, giro: 1.12, sentado: 1, echado: 0.62, orejas: 0.85, cejas: 0.35, ojos: { x: 0.2, y: -0.6, abiertos: 1 } };
function poseCoco(t) {
  const pa = planoActual, p2 = t >= P2;
  const p = { ...CO, giro: 0.12, sentado: 1, cola: 0.7, colaAlta: 0.8, orejas: 0.8, cejas: 0.2, jadeo: 0, ojos: { x: 0, y: 0, abiertos: 1 }, cabeza: { giro: 0, asiente: 0.02, ladea: 0.05 }, t };
  const parp = (tb) => (t > tb && t < tb + 0.16 ? 1 - Math.sin(((t - tb) / 0.16) * Math.PI) : 1);
  if (pa === "P1" || pa === "Q1") {
    const T0 = p2 ? P2 : 0, u = t - T0; p.cabeza = { giro: -0.12 + 0.3 * eio(sg(u, 1.45, 1.75)), asiente: 0.0, ladea: 0.05 + 0.05 * Math.sin(u * 2.2) }; p.ojos.abiertos = parp(T0 + 1.0); p.jadeo = 0.55 * (1 - sg(u, T.g3 - 0.05, T.g3 + 0.1));
    if (!p2) { const k = eio(sg(t, T.g3 + 0.35, T.g3 + 0.6)); p.cola = 0.7 * (1 - k); p.orejas = lerp(0.8, 0.45, k); p.cejas = lerp(0.2, 0.7, k); p.ojos.x = 0.9 * k; p.cabeza.giro = lerp(p.cabeza.giro, 0.02, k); p.cabeza.ladea *= 1 - k; }
    else p.jadeo = 0.55;
  } else if (pa === "P1k" || pa === "Q2k") Object.assign(p, CO, giroCoco(t - (pa === "P1k" ? T.p1k : T.q2k)));
  else if (pa === "P2g") { p.cabeza = { giro: -0.35, asiente: -0.05, ladea: 0.08 }; p.orejas = 0.6; p.cejas = 0.6; }
  else if (pa === "P2i") { p.x = -0.33; p.giro = 1.2; p.cola = 1; p.colaAlta = 1; p.jadeo = 0; p.cabeza = { giro: 0.28, asiente: -0.16, ladea: 0.08 * Math.sin(t * 3) }; p.ojos = { x: 0.2, y: 0.3, abiertos: parp(T.i8 + 0.2) }; }
  else if (pa === "P2r") { p.cola = 1; p.jadeo = 0.7; p.cabeza = { giro: 0.05, asiente: 0, ladea: 0.14 }; }
  else if (pa === "P4t") { p.x = 1.03; p.z = 0.02; p.giro = 1.35; p.cola = 1; p.colaAlta = 0.55; const u = sg(t, T.nam, T.nam + 0.12); p.x += 0.05 * Math.sin(u * Math.PI); }   // se va de cuadro con la tarjeta: queda la cola
  else if (pa === "P4s") {   // mira cómo cae el sello y lo sigue con los ojos: acá ya se ve lo que va a pasar
    p.z = -0.2; p.giro = 0; p.cola = 0.8; p.orejas = 0.95; p.cejas = 0.5; const i = T.tac.filter((a) => t >= a - 0.08).length, sx = i > 8 ? 0 : ((Math.min(i, 8) % 5) - 2) / 2;
    p.cabeza = { giro: 0.16 * sx, asiente: 0.3, ladea: 0.05 }; p.ojos = { x: 0.8 * sx, y: -0.75, abiertos: 1 }; p.jadeo = 0.3 * sg(t, T.tac[7], T.p4t); }
  else if (pa === "P4c") { const u = t - T.p4c; p.giro = 0; p.muerde = 1; p.cola = u > 0.45 ? 0.9 : 0; p.orejas = 0.95; p.cejas = 0.75; p.cabeza = { giro: -0.06, asiente: -0.02, ladea: lerp(0, 0.13, eio(sg(u, 0.5, 0.8))) }; p.ojos = { x: 0, y: 0.05, abiertos: parp(T.g12 + 0.55) }; }
  else if (pa === "Q2") {
    Object.assign(p, HUELE); const u = t - T.q2, w = eio(sg(t, T.q2 + 0.02, T.q2 + 0.4)), z = eio(sg(t, T.nariz - 0.2, T.nariz)); p.cola = 0.5; const sn = Math.sin(u * 26) * 0.006 * (1 - z);
    p.cabeza = { giro: 0.12, asiente: 0.38, ladea: 0.0 }; const w0 = puntoBoton(lerp(lerp(0.22, 0.075, w), -0.002 + 0.0 * z, z)); w0.y += sn + 0.1 * (1 - z) * (1 - 0.5 * w); narizA(p, w0, 1);
  } else if (pa === "Q5") { Object.assign(p, HUELE); p.cola = 0.5; const u = t - T.q5; p.cabeza = { giro: 0.12, asiente: 0.34, ladea: 0.05 * Math.sin(u * 4) }; const w0 = puntoBoton(0.055 + 0.02 * Math.sin(u * 5)); w0.y += 0.085 + 0.05 * Math.sin(u * 2.4) + 0.005 * Math.sin(u * 28); narizA(p, w0, 1); }
  else if (pa === "Q5i") { p.x = -0.33; p.giro = 1.2; p.cola = 0.6; p.colaAlta = 0.9; p.jadeo = 0; const k = eio(sg(t, T.i20 - 0.3, T.i20)); p.cabeza = { giro: 0.28, asiente: lerp(-0.1, 0.12, 1 - sg(t, T.i19, T.i19 + 0.3)), ladea: 0.1 * k }; p.ojos = { x: 0.2, y: 0.3, abiertos: 1 }; }
  else if (pa === "Q5k") { const u = eio(sg(t, T.q5k + 0.05, T.q5k + 0.3)); p.giro = 0.2 * (1 - u); p.cola = 0; p.orejas = lerp(0.95, 0.55, u); p.cejas = lerp(0.3, 0.8, u); p.cabeza = { giro: lerp(0.75, 0.02, u), asiente: lerp(0.3, 0.03, u), ladea: 0.12 * u }; p.ojos = { x: lerp(0.4, 0, u), y: lerp(-0.5, 0.1, u), abiertos: 1 }; }
  else if (pa === "Q4m") { const u = eio(sg(t, T.q4m + 0.42, T.q4m + 0.68)); p.x = 0.02; p.giro = 0; p.pata = u; p.pataA = [-0.17, 0.52, 0.56]; p.jadeo = 0.7; p.cola = 1; p.cabeza = { giro: 0.08, asiente: -0.05, ladea: 0.12 * u }; }
  else if (pa === "C") { p.x = -0.1; p.giro = 0.18; p.cola = 0.9; p.jadeo = 0.6; p.cabeza = { giro: -0.05, asiente: 0, ladea: 0.1 }; p.ojos.abiertos = parp(T.c + 1.4); }
  return p;
}
// =====================================================================================================
// RENDER
// =====================================================================================================
function luces(alReves) {
  cielo.color.set(0xfffdf4); cielo.groundColor.set(0x8f8d80); cielo.intensity = 1.85; relleno.intensity = 0.8; sol.intensity = 2.0; sol.color.set(0xfff3dd);
  const z = alReves ? -1 : 1; sol.position.set(-2.4, 5.6, alReves ? -1.6 : 3.4); sol.target.position.set(0.1, 0.9, alReves ? 2.4 : -0.2); relleno.position.set(1.5, 2.6, 8 * z); relleno.target.position.set(0, 1.2, 0); sol.target.updateMatrixWorld(); relleno.target.updateMatrixWorld();
}
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0]; const pa = planoActual, ins = pl[2] === null, p2 = t >= P2;
  const esta = (...l) => l.includes(pa), puerta = pa === "Q4g";
  luces(puerta); dibujarInterfaz(t);
  // ---- quién está ----
  const V = {
    gerardo: esta("P1", "P2g", "P2r", "P4t", "P4c", "Q1", "Q5"),
    bruno: !LIMPIO && esta("P1", "P1q", "P2r", "P3b", "P4", "P4t", "Q1", "Q2b", "Q4m"),
    ines: esta("P2i", "P3", "P4t", "Q3", "Q4m", "Q5i", "C"), graciela: puerta,
    coco: !esta("P1q", "P2n", "P3", "P3b", "P3c", "P4", "Q2b", "Q3", "Q4g") && !ins,
  };
  gerardo.raiz.visible = V.gerardo; bruno.raiz.visible = V.bruno; ines.raiz.visible = V.ines; graciela.raiz.visible = mora.raiz.visible = V.graciela; coco.raiz.visible = V.coco;
  FAC.visible = puerta; MOSTR.visible = !puerta; CARTELM.visible = !LIMPIO && !puerta && !esta("Q2", "C"); { let s = 0; for (const [a, b] of [[T.p3, T.p4], [T.q3, T.q3t]]) if (t >= a && t < b) s = 0.13 * Math.sin((t - a) * 3.1) * Math.exp(-(t - a) * 0.12); LAZOG.rotation.z = s; }
  // ---- poses ----
  SOP.visible = p2 && !puerta && !esta("Q3", "C", "Q2b"); { const b = esta("Q1", "Q5i", "Q4m"); SOP.position.set(pa === "Q5i" ? 0.2 : b ? 0.36 : 0.45, MOS.alto, b ? 0.2 : 0.14); } TABM.visible = p2 && !puerta && !esta("Q2b", "Q3", "Q5i", "C"); SOP.updateMatrixWorld(true);   // en Q1 y Q5i, apoyado en la mesada: no tapa la boca de nadie
  if (V.gerardo) gerardo.poner(poseGerardo(t));
  if (V.bruno) bruno.poner(poseBruno(t));
  if (V.ines) ines.poner(poseInes(t));
  if (V.coco) ponerPerro(coco, poseCoco(t));
  if (V.graciela) { const pose = poseGraciela(t); graciela.poner(pose); graciela.raiz.updateMatrixWorld(true); const c = graciela.cuerpo.localToWorld(V3(0.1, 0.12, 0.29)); ponerPerro(mora, { x: c.x, y: c.y, z: c.z, giro: pose.giro + 0.15, sentado: 1, cola: 0.8, orejas: 0.7, cejas: 0.4, jadeo: 0.6, ojos: { abiertos: 1 }, cabeza: { giro: 0.05, asiente: -0.02, ladea: 0.1 * Math.sin(t * 3) }, t }); }
  // ---- objetos ----
  cartelP.material.map = p2 ? CART2 : CART1;
  MIGA.visible = !p2 && pa !== "P4c" && pa !== "P4s"; MIGAS.visible = !LIMPIO && !p2 && !esta("P1k", "P4s", "P4c", "P4t");
  PED.visible = !LIMPIO && esta("P1", "P2n", "P2g", "P2i", "P2r", "P3b"); PED.scale.setScalar(1);
  if (pa === "P3b") { const m = manoMundo(bruno, "I", _a), g = Math.PI * eio(sg(t, T.p3b + 0.12, T.p3b + 0.5)); PED.position.copy(m).add(V3(-0.035, 0.115, 0.035)); PED.rotation.set(-0.12, g - 0.12, 0); PED.scale.setScalar(1.12); }
  else { PED.position.copy(PEDP); PED.rotation.set(-PEDI, 0, 0.12); }
  CARTON.visible = esta("P4", "P4s"); if (pa === "P4") { const m = manoMundo(bruno, "I", _a); CARTON.position.copy(m).add(V3(-0.13, 0.1, 0.03)); CARTON.rotation.set(-0.12, -0.05, 0.04); } else { CARTON.position.copy(TAR); CARTON.rotation.set(-Math.PI / 2, 0, 0.05); }
  SELLO.visible = pa === "P4s"; if (SELLO.visible) {
    CARTON.updateMatrixWorld(true); const sl = (i) => { const [cx, cy] = selloEn(Math.max(0, Math.min(8, i))); return CARTON.localToWorld(V3((cx / KW - 0.5) * CAR_W, (0.5 - cy / KH) * CAR_H, 0.004)).clone(); };
    let i = T.tac.filter((a) => t >= a).length;   // va hacia el casillero i
    const t0 = i === 0 ? T.p4s - 0.05 : T.tac[i - 1], t1 = i > 8 ? T.p4t : T.tac[i], u = sg(t, t0, t1), a = i === 0 ? sl(0).add(V3(-0.05, 0.16, 0.12)) : sl(i - 1), b = i > 8 ? sl(8).add(V3(0.12, 0.13, 0.12)) : sl(i);
    SELLO.position.copy(a).lerp(b, i > 8 ? eio(sg(u, 0.12, 0.9)) : eio(sg(u, 0.18, 0.86))); if (i > 0 && i < 9) SELLO.position.y += Math.min(0.085, 0.35 * (t1 - t0)) * Math.sin(Math.min(1, u * 1.02) * Math.PI); SELLO.rotation.set(0.0, 0, 0);
  }
  CARTONB.visible = DIENTES.visible = pa === "P4c"; CARTONB.position.set(0.012, -0.122, 0.082); CARTONB.rotation.set(-0.12, 0, 0.07);
  {
    const c = SOMB.coco, L = V.coco && !esta("P4t"); c.visible = L; if (L) { const ech = esta("Q2", "Q5"); c.position.x = coco.raiz.position.x + (ech ? 0.05 : 0); c.position.z = coco.raiz.position.z + 0.02; c.rotation.y = coco.raiz.rotation.y; c.scale.set(0.46, ech ? 0.95 : 0.74, 1); }
    const q = SOMB.sop; q.visible = SOP.visible; q.position.x = SOP.position.x + 0.015; q.position.z = SOP.position.z + 0.01; q.rotation.y = SOP.rotation.y; q.scale.set(0.34, 0.3, 1);
    SOMB.ped.visible = PED.visible && pa !== "P3b"; SOMB.ped.position.x = PEDP.x + 0.01; SOMB.ped.position.z = PEDP.z; SOMB.ped.scale.set(0.27, 0.22, 1);
    SOMB.car.visible = pa === "P4s"; SOMB.car.position.x = TAR.x; SOMB.car.position.z = TAR.z + 0.008; SOMB.car.scale.set(0.5, 0.34, 1);
  }
  { let s = 0; if (t >= T.q4g && t < T.q4g + 1) s = Math.sin((t - T.q4g) * 26) * 0.5 * (1 - (t - T.q4g)); CAMPA.rotation.z = s; }
  // ---- cámara ----
  if (pa === "P4c" || pa === "P3" || pa === "Q3") pl[2].suave = true;
  if (!ins) ponerCam(catmull(pl[2], t), t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  // ---- insertos ----
  const INS = { Q1i: INS_W, Q2p: INS_W, Q3t: INS_T, Q4: INS_G }[pa];
  for (const I of INSERTOS) I.g.visible = I === INS;
  if (INS) { ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t); camera.updateMatrixWorld(true); const esc = lerp(1.0, 1.03, eo(sg(t, pl[1], pl[1] + 1.4))); INS.g.position.set(0, 0, -1); INS.g.scale.setScalar(halfK() * PXK * esc); }
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- tarjetas ----
  AVISOS.length = 0; for (const k in GL) GL[k].visible = false; for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) tarjetas(t);
  renderer.render(scene, camera);
}
const GUIA1 = crearGuia(), GUIAS = [GUIA1];
function tarjetas(t) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const pa = planoActual;
  const habla = (g, per, t0, dx = 0, dy = 0) => { if (t >= t0) hablar(g, per, ent(t0), 1, dx, dy); };
  if (pa === "P1") { if (t < T.b2 - 0.04) ponerGlobo(GL.hora, 800, 450, 1, null); else ponerGlobo(GL.hora, 350, 230, 1, null); if (t < T.b2 - 0.04) { if (t >= T.g1) { const [x, y] = coronillaPx(gerardo); ponerGlobo(GL.g1, 290, 505, ent(T.g1), [x, y + 6], 1); } } else if (t < T.g3 - 0.1) habla(GL.b2, bruno, T.b2); else habla(GL.g3, gerardo, T.g3); }
  if (pa === "P1q") habla(GL.b4, bruno, T.b4);
  if (pa === "P2n") { ponerGlobo(GL.b5, 540, 330, ent(T.b5), null, 1); const tl = T.p2n + 0.5; if (t >= tl) { const [hx, hy] = objPx(PED, V3(0.03, -0.035, 0.004)); ponerGuia(GUIA1, 700, 1440, hx, hy, eo(sg(t, tl, tl + 0.18))); ponerGlobo(GL.eti, 700, 1510, ent(tl + 0.06), null, 2); } }
  if (pa === "P2g") habla(GL.g6, gerardo, T.g6);
  if (pa === "P2i") { if (t < T.i7 + LEN.i7 + 0.22) habla(GL.i7, ines, T.i7); else if (t >= T.i8) { const m = T.i8 + 1.24; if (t < m) habla(GL.i8a, ines, T.i8); else hablar(GL.i8, ines, 0.9 + 0.1 * bk(sg(t, m, m + 0.16))); } }
  for (const [pl, t0, tp, a, b] of [["P3", T.i9, T.pan, GL.i9a, GL.i9b], ["Q3", T.i9b, T.panb, GL.i9a2, GL.i9b2]]) if (pa === pl) { if (t < tp - 0.05) habla(a, ines, t0); else if (t >= tp + 0.1) ponerGlobo(b, 540, 1560, ent(tp + 0.1), null, 1); }
  if (pa === "P3b") habla(GL.b10, bruno, T.b10);
  if (pa === "P3c") { const n = T.ren.filter((a) => t >= a).length, g = T.ren[2]; if (n) { renglonesEn(GL.plata, REN_P.slice(0, n), n); ponerGlobo(GL.plata, 540, 1470, n === 3 ? 1 + 0.06 * Math.sin(sg(t, g, g + 0.22) * Math.PI) : ent(T.ren[0]), null, 2); } }
  if (pa === "P4") habla(GL.b11, bruno, T.b11);
  if (pa === "P4t" && t >= T.nam) ponerGlobo(GL.nam, 780, 420, 0.8 + 0.25 * bk(sg(t, T.nam, T.nam + 0.12)), null, 1);
  if (pa === "P4c") habla(GL.g12, gerardo, T.g12, -40, -50);
  if (pa === "Q1") { ponerGlobo(GL.hora2, 540, 230, 1, null); const [gx, gy] = coronillaPx(gerardo); if (t < T.b2b - 0.04) { if (t >= T.g1b) ponerGlobo(GL.g1b, 290, 405, ent(T.g1b), [gx, gy + 6], 1); } else if (t < T.g14 - 0.04) habla(GL.b2b, bruno, T.b2b); else ponerGlobo(GL.g14, 340, 372, ent(T.g14), [gx, gy + 6], 1); }
  if (pa === "Q1i") ponerGlobo(GL.rq1, 540, 160, ent(T.rq1), null, 1);
  if (pa === "Q2b") habla(GL.b4b, bruno, T.b4b);
  if (pa === "Q4g") habla(GL.gr17, graciela, T.gr17);
  if (pa === "Q4m") { if (t >= T.rq4) { const n = t < T.siete ? 6 : 7, [cx, cy] = objPx(CARTELM); renglonesEn(GL.rq4, REN_V(n), n); ponerGlobo(GL.rq4, cx, cy, n === 6 ? ent(T.rq4) : 1 + 0.06 * Math.sin(sg(t, T.siete, T.siete + 0.22) * Math.PI), null, 2); } }
  if (pa === "Q5") habla(GL.g18, gerardo, T.g18);
  if (pa === "Q5i") { if (t < T.i19 + LEN.i19 + 0.18) habla(GL.i19, ines, T.i19); else if (t >= T.i20) { const m = T.i20 + 1.12; if (t < m) habla(GL.i20a, ines, T.i20); else hablar(GL.i20, ines, 0.9 + 0.1 * bk(sg(t, m, m + 0.16))); } }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice() }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
