import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, CARA, BRAZOS, MARCA, PIEL, PELO, poseEn, pegarACamara, crearCelular, crearTablet, crearMate, crearReloj, crearLapicera } from "./personajes.js";
import { crearPerro, PERROS } from "./perro.js";
import { T, DUR, P1, P2, ENV, LEN, BAJA, LIMPIO, VER } from "./tiempos3d.js";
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
// TRES LUGARES. La RECEPCIÓN (x = 0): el mostrador en z = 0; Inés y Bruno del lado de z < 0, contra la pared del fondo. El CONSULTORIO
// (x = KC): la mesa de acero, la puerta a la sala de espera. El LIVING de Gerardo (x = KL): piso navy, pared verde, el sillón; se ve de
// frente (el encuadre madre) y desde atrás del sillón (el contraplano: se esconde la pared del fondo). Solo se dibuja el que se ve.
// =====================================================================================================
M.pared2 = mat(0xf3eedd, 0.92, { emissive: 0xf3eedd, emissiveIntensity: 0.14 }); M.cr = mat(C.cr, 0.75, { emissive: 0xefeee5, emissiveIntensity: 0.1 });
const KC = 20, KL = 40;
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
  sombras(REC);
  // ---- EL MOSTRADOR ----
  const mo = new THREE.Group(); mo.position.set((MOS.x0 + MOS.x1) / 2, 0, MOS.z); MOSTR.add(mo);
  const W = MOS.x1 - MOS.x0;
  mo.add(caja(W + 0.08, 0.055, MOS.d + 0.08, mat(0x35507e, 0.55), 0, MOS.alto - 0.0275, 0, 0.018));
  mo.add(caja(W, MOS.alto - 0.05, MOS.d, M.navy3, 0, (MOS.alto - 0.05) / 2, 0, 0.012));
  mo.add(caja(W - 0.02, 0.05, 0.02, M.g, 0, 0.1, MOS.d / 2 + 0.005, 0.01));
}
sombras(MOSTR); fusionar(REC); fusionar(MOSTR);
// =====================================================================================================
// EL CONSULTORIO (x = KC), el de vete-control: la mesa de acero (sin la goma: la pastilla cae sobre acero), estante, mesada, puerta
// =====================================================================================================
const MESA = { x: KC, z: -0.5, alto: 0.86, w: 1.04, d: 0.6 };
const PUC = { x0: KC + 0.95, x1: KC + 1.95, z: -2.0 };   // el hueco de la puerta a la sala de espera
const CON = new THREE.Group(); CON.position.x = KC; scene.add(CON);
{
  const ZF = PUC.z, XL = -2.6, XR = 2.6, PU0 = 0.95, PU1 = 1.95, ZS = -3.3;
  const piso = mesh(new THREE.PlaneGeometry(14, 10), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.85 }), 0, 0, 2.6); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; CON.add(piso);
  { const g = new THREE.Group(); g.position.z = ZF; CON.add(g); pared(g, XL, PU0); pared(g, PU0, PU1, 2.15, HW); pared(g, PU1, XR); g.add(caja(PU0 - XL, 0.1, 0.03, M.navy3, (XL + PU0) / 2, 0.05, 0.015, 0.01)); }
  { const g = new THREE.Group(); g.position.x = XL; g.rotation.y = Math.PI / 2; CON.add(g); pared(g, -7.4, -ZF + 0.01); }
  { const g = new THREE.Group(); g.position.x = XR; g.rotation.y = -Math.PI / 2; CON.add(g); pared(g, ZF - 0.01, 7.4); }
  const techo = mesh(new THREE.PlaneGeometry(14, 10), new THREE.MeshBasicMaterial({ color: 0xefeadb }), 0, HW, 2.6); techo.rotation.x = Math.PI / 2; techo.castShadow = false; CON.add(techo);
  for (const x of [PU0, PU1]) CON.add(caja(0.09, 2.15, 0.16, M.navy3, x, 1.075, ZF + 0.02, 0.01));
  CON.add(caja(PU1 - PU0 + 0.09, 0.09, 0.16, M.navy3, (PU0 + PU1) / 2, 2.15, ZF + 0.02, 0.01));
  // la mesa de acero: tapa con reborde, columna y base
  const m = new THREE.Group(); m.position.set(0, 0, MESA.z); CON.add(m); const tapa = mat(0x9aa3ad, 0.38, { metalness: 0.45 }), bord = mat(0xc9ced4, 0.35, { metalness: 0.45 });
  m.add(caja(MESA.w, 0.05, MESA.d, bord, 0, MESA.alto - 0.027, 0, 0.02)); m.add(caja(MESA.w - 0.05, 0.05, MESA.d - 0.05, tapa, 0, MESA.alto - 0.025, 0, 0.015));
  m.add(mesh(new THREE.CylinderGeometry(0.06, 0.07, MESA.alto - 0.08, 18), M.acero, 0, (MESA.alto - 0.05) / 2, 0)); m.add(mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.05, 28), M.acero, 0, 0.025, 0));
  m.add(caja(0.5, 0.34, 0.36, M.navy3, 0, MESA.alto - 0.23, -0.02, 0.03));
  // el estante del fondo con frascos
  estante(CON, -2.3, 0.7, ZF, 2.2, 1);
  // la mesada con la pileta contra la pared izquierda
  const md = new THREE.Group(); md.position.set(XL + 0.32, 0, -0.9); CON.add(md); md.add(caja(0.62, 0.05, 1.4, M.cr, 0, 0.9, 0, 0.012)); md.add(caja(0.58, 0.85, 1.36, M.navy3, 0, 0.43, 0, 0.012));
  CON.add(plano(0.46, 0.6, posterT, -1.35, 1.5, ZF + 0.012));
  // la sala de espera detrás de la puerta
  const ps = mesh(new THREE.PlaneGeometry(4.6, ZF - ZS), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.85 }), 1.6, 0.001, (ZF + ZS) / 2 - 0.1); ps.rotation.x = -Math.PI / 2; ps.castShadow = false; CON.add(ps);
  { const g = new THREE.Group(); g.position.z = ZS; CON.add(g); pared(g, -0.7, 3.9); banderines(g, -0.5, 3.6, 0.03, 2.9); }
  { const g = new THREE.Group(); g.position.x = 3.9; g.rotation.y = -Math.PI / 2; CON.add(g); pared(g, ZS - 0.01, ZF - 0.2); }
  { const g = new THREE.Group(); g.position.x = -0.7; g.rotation.y = Math.PI / 2; CON.add(g); pared(g, 2.2, -ZS + 0.01); }
  const ts = mesh(new THREE.PlaneGeometry(4.6, ZF - ZS), new THREE.MeshBasicMaterial({ color: 0xefeadb }), 1.6, HW, (ZF + ZS) / 2 - 0.1); ts.rotation.x = Math.PI / 2; CON.add(ts);
  sombras(CON);
}
fusionar(CON);
// la balanza de la mesa: el visor en el borde de adelante
const BALT = lienzo(560, 220, () => {});
const BAL = new THREE.Group(); BAL.position.set(KC, MESA.alto - 0.075, MESA.z + MESA.d / 2 + 0.012); BAL.rotation.x = -0.12; scene.add(BAL);
BAL.add(caja(0.4, 0.172, 0.05, M.navy, 0, 0, 0, 0.02)); { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.1414), new THREE.MeshBasicMaterial({ map: BALT, toneMapped: false })); p.position.z = 0.0262; BAL.add(p); } sombras(BAL);
function dibujarBal(txt, alerta) { const x = BALT.userData.x, w = 560, h = 220; x.fillStyle = alerta ? "#3a1a16" : "#12301a"; x.fillRect(0, 0, w, h); x.fillStyle = alerta ? "#ff9d92" : "#8dff4a"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "6,4 kg", 900, 180, w - 30); x.fillText(txt, w / 2, h / 2 + 10); BALT.needsUpdate = true; }
// =====================================================================================================
// EL LIVING DE GERARDO (x = KL): piso navy, pared verde apagada, el sillón (de gym-cupo) en el medio de la sala
// =====================================================================================================
const SI = { x: KL + 0.55, z: -1.5, fondo: -1.5 - 0.43 };   // fondo: la cara de atrás del respaldo
const LIV = new THREE.Group(); LIV.position.x = KL; scene.add(LIV);
const LIVB = new THREE.Group(); LIVB.position.x = KL; scene.add(LIVB);    // la pared del fondo (no se ve en el contraplano)
const LIVF = new THREE.Group(); LIVF.position.x = KL; scene.add(LIVF);    // la de adelante (solo en el contraplano)
{
  const pisoL = lienzo(512, 512, (x, w, h) => { for (let i = 0; i < 4; i++) { x.fillStyle = ["#5d7599", "#546c90", "#627a9e", "#587094"][i]; x.fillRect(0, i * 128, w, 128); x.fillStyle = "#3a4f70"; x.fillRect(0, i * 128, w, 6); x.fillRect(90 + ((i * 197) % 400), i * 128, 5, 128); } }); pisoL.wrapS = pisoL.wrapT = THREE.RepeatWrapping; pisoL.repeat.set(4, 4);
  const p = mesh(new THREE.PlaneGeometry(9, 11), new THREE.MeshStandardMaterial({ map: pisoL, roughness: 0.8 }), 0, 0, -1); p.rotation.x = -Math.PI / 2; p.castShadow = false; LIV.add(p);
  const mp = mat(0x3d6b2e, 0.92), mz = M.cr;
  const cuadro = (g, x, y, w, h, d) => { g.add(caja(w + 0.07, h + 0.07, 0.03, M.navy2, x, y, 0.02, 0.01)); g.add(plano(w, h, d, x, y, 0.037)); };
  const c1 = lienzo(500, 400, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#9fc6dd"; x.fillRect(0, 0, w, 230); x.fillStyle = "#5ce611"; x.beginPath(); x.ellipse(140, 300, 260, 110, 0, 0, 7); x.fill(); x.fillStyle = "#3fa60a"; x.beginPath(); x.ellipse(420, 330, 230, 110, 0, 0, 7); x.fill(); x.fillStyle = "#fffdf0"; x.beginPath(); x.arc(390, 90, 44, 0, 7); x.fill(); });
  const fondo = new THREE.Group(); fondo.position.z = -3.5; LIVB.add(fondo); fondo.add(mesh(new THREE.BoxGeometry(9, HW, 0.2), mp, 0, HW / 2, -0.1)); fondo.add(caja(9, 0.14, 0.03, mz, 0, 0.07, 0.015, 0.01)); cuadro(fondo, -0.95, 1.72, 0.72, 0.56, c1);
  const fr = new THREE.Group(); fr.position.z = 2.9; fr.rotation.y = Math.PI; LIVF.add(fr); fr.add(mesh(new THREE.BoxGeometry(9, HW, 0.2), mp, 0, HW / 2, -0.1)); fr.add(caja(9, 0.14, 0.03, mz, 0, 0.07, 0.015, 0.01)); cuadro(fr, -1.0, 1.65, 0.8, 0.62, c1);
  for (const s of [-1, 1]) { const g = new THREE.Group(); g.position.x = s * 3.2; g.rotation.y = -s * Math.PI / 2; LIV.add(g); g.add(mesh(new THREE.BoxGeometry(11, HW, 0.2), mp, 0, HW / 2, -0.1)); }
  // el sillón: más claro que el piso
  const so = new THREE.Group(); so.position.set(SI.x - KL, 0, SI.z); LIV.add(so); const ms = mat(0x1f3254, 0.9), ms2 = mat(0x2f4a78, 0.9);
  so.add(caja(1.9, 0.34, 0.85, ms, 0, 0.23, 0, 0.06)); so.add(caja(1.9, 0.72, 0.24, ms, 0, 0.56, -0.31, 0.08));
  for (const s of [-1, 1]) so.add(caja(0.2, 0.62, 0.85, ms, s * 0.95, 0.33, 0, 0.08)); for (const s of [-1, 1]) so.add(caja(0.8, 0.15, 0.62, ms2, s * 0.42, 0.45, 0.08, 0.05));
  for (const x of [-0.85, 0.85]) for (const z of [-0.33, 0.33]) so.add(mesh(new THREE.CylinderGeometry(0.03, 0.022, 0.07, 10), M.cr3, x, 0.035, z));
  const al = caja(0.42, 0.38, 0.13, M.cr, 0.55, 0.7, -0.1, 0.06); al.rotation.set(-0.25, -0.2, -0.1); so.add(al);
  // la lámpara de pie
  const la = new THREE.Group(); la.position.set(-1.15, 0, -2.6); LIV.add(la); la.add(mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.04, 20), M.navy, 0, 0.02, 0)); la.add(mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.45, 8), M.navy, 0, 0.75, 0)); la.add(mesh(new THREE.CylinderGeometry(0.17, 0.25, 0.32, 24, 1, true), mat(0xf3eedb, 0.9, { side: THREE.DoubleSide, emissive: 0xf3eedb, emissiveIntensity: 0.5 }), 0, 1.55, 0));
  sombras(LIV); for (const g of [LIVB, LIVF, LIV]) g.traverse((o) => { if (o.isMesh && o.geometry.type === "BoxGeometry") o.castShadow = false; });
}
fusionar(LIV); fusionar(LIVB); fusionar(LIVF);
// =====================================================================================================
// LOS OBJETOS: la pastilla (LA protagonista), la comida, el refuerzo, los teléfonos, la tablet
// =====================================================================================================
// ---- la pastilla: un comprimido redondo con la ranura al medio (dos mitades biseladas sobre un núcleo más oscuro). Un solo modelo ----
const PR = 0.05, PH = 0.036;   // radio y alto: exagerada, como la nariz de Coco
const pasCol = globalThis.__PAS || [0xf0643c, 0x8f2f17];
const pasM = mat(pasCol[0], 0.42), pasO = mat(pasCol[1], 0.6);
const pasGeo = (() => { const g = new THREE.LatheGeometry([[0, 0], [0.8, 0], [0.95, 0.1], [1, 0.26], [1, 0.72], [0.93, 0.9], [0.78, 1], [0, 1]].map(([r, y]) => new THREE.Vector2(r * PR, y * PH)), 22, 0, Math.PI); return g; })();
const pasTap = (() => { const s = new THREE.Shape([[0, 0], [0.8, 0], [0.95, 0.1], [1, 0.26], [1, 0.72], [0.93, 0.9], [0.78, 1], [-0.78, 1], [-0.93, 0.9], [-1, 0.72], [-1, 0.26], [-0.95, 0.1], [-0.8, 0]].map(([r, y]) => new THREE.Vector2(r * PR, y * PH))); return new THREE.ShapeGeometry(s); })();
function crearPastilla() {
  const g = new THREE.Group();
  for (const s of [0, 1]) { const h = new THREE.Group(); h.rotation.y = s * Math.PI; const q = new THREE.Group(); q.position.x = PR * 0.075; h.add(q); q.add(mesh(pasGeo, pasM)); const t = mesh(pasTap, pasO); t.rotation.y = -Math.PI / 2; q.add(t); g.add(h); }
  g.add(mesh(new THREE.CylinderGeometry(PR * 0.9, PR * 0.9, PH * 0.62, 24), pasO, 0, PH * 0.4, 0));
  scene.add(g); return g;
}
const PAS = crearPastilla();                                   // la que se mueve (la boca, el piso, la mesa)
const FILA = Array.from({ length: 13 }, crearPastilla);        // las de atrás del sillón
// el lugar de cada una: siete adelante, seis atrás, en una leve diagonal, vistas desde atrás del sillón
const FX = SI.x - 0.03, FZ = SI.fondo - 0.86;
const lugar = (i) => { const f2 = i >= 7, k = f2 ? i - 7 : i, n = f2 ? 6 : 7; return V3(FX - (k - (n - 1) / 2) * 0.108, 0.002, FZ + (f2 ? 0.165 : 0) + (k - 3) * -0.012); };
FILA.forEach((p, i) => { p.position.copy(lugar(i)); p.rotation.y = 0.5 + ((i * 37) % 9) * 0.012; });
// ---- la feta de jamón que cuelga de la boca (hija del hocico) ----
const jamonT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#fbe3d8"; x.fillRect(0, 0, w, h); x.fillStyle = "#f0787c"; x.beginPath(); x.arc(128, 128, 112, 0, 7); x.fill(); x.strokeStyle = "#f59a9a"; x.lineWidth = 7; x.lineCap = "round"; for (const [a, b, c, d] of [[60, 80, 120, 110], [130, 60, 180, 90], [90, 150, 150, 170], [170, 130, 200, 180], [60, 190, 100, 200]]) { x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo((a + c) / 2 + 14, (b + d) / 2 - 16, c, d); x.stroke(); } });
const jamonM = new THREE.MeshStandardMaterial({ map: jamonT, roughness: 0.6, side: THREE.DoubleSide });
function feta(R, sem = 0) { const g = new THREE.RingGeometry(0.001, 1, 40, 7), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), a = Math.atan2(y, x), r = Math.hypot(x, y), k = 1 + 0.06 * Math.sin(a * 5 + sem) + 0.04 * Math.sin(a * 9 + sem * 2); p.setXYZ(i, x * k * R, y * k * R, 0.16 * R * r * r * Math.sin(a * 6 + sem) + 0.1 * R * Math.sin(x * 5 + sem)); } g.computeVertexNormals(); return mesh(g, jamonM); }
const JAM = new THREE.Group(); { const a = feta(0.085, 0.4); a.position.set(-0.02, -0.062, 0); a.rotation.set(0.12, -0.15, 0.1); JAM.add(a); const b = feta(0.07, 2.1); b.position.set(0.034, -0.045, 0.012); b.rotation.set(0.1, 0.3, 0.7); JAM.add(b); }
// ---- la comida en la mano de Gerardo: el cubito de queso, el pollo, las tres bolitas ----
const quesoT = lienzo(128, 128, (x, w, h) => { x.fillStyle = "#f7cf57"; x.fillRect(0, 0, w, h); x.fillStyle = "#d9a52e"; for (const [a, b, r] of [[36, 40, 15], [88, 30, 9], [92, 86, 17], [38, 96, 10]]) { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); } });
const QUE = mesh(rbox(0.075, 0.065, 0.075, 0.01), new THREE.MeshStandardMaterial({ map: quesoT, roughness: 0.6 })); scene.add(QUE);
const POL = new THREE.Group(); { const m = mat(0xe9c593, 0.8), n = mat(0xb9793b, 0.8); POL.add(mesh(new THREE.IcosahedronGeometry(1, 2), m, 0, 0, 0, 0.05, 0.03, 0.036)); for (const x of [-0.02, 0.004, 0.026]) { const l = caja(0.007, 0.006, 0.05, n, x, 0.0285, 0, 0.002); l.rotation.y = 0.4; POL.add(l); } scene.add(POL); }
const bolaGeo = (() => { const g = new THREE.SphereGeometry(1, 28, 20), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.07 * Math.sin(x * 7 + y * 3) * Math.cos(z * 6 + x * 2) + 0.03 * Math.sin(y * 13 + z * 9); p.setXYZ(i, x * k, y * k, z * k); } g.computeVertexNormals(); return g; })();
const BOL = [0, 1, 2].map((i) => { const b = mesh(bolaGeo, mat([0xa06a3c, 0xa87043, 0x966238][i], 0.8), 0, 0, 0, 0.05); b.rotation.set(i, i * 2, 0); scene.add(b); return b; });
const PLA = new THREE.Group(); { const m = mat(0xf3eedd, 0.5); PLA.add(mesh(new THREE.LatheGeometry([[0, 0], [0.13, 0], [0.2, 0.022], [0.205, 0.028], [0.195, 0.028], [0.13, 0.01], [0, 0.01]].map(([r, y]) => new THREE.Vector2(r, y)), 40), m)); PLA.position.set(KL - 0.1, 0.001, 0.42); sombras(PLA); scene.add(PLA); }   // el platito de Q3m
// ---- el refuerzo: dos mitades de pan; cerrado asoma el jamón, abierto está vacío ----
const crearRefuerzo = () => { const g = new THREE.Group(), cos = mat(0xc98a3e, 0.6), mig = mat(0xf7ecd2, 0.95), W = 0.34, D = 0.15, H = 0.052;
  const mitad = () => { const h = new THREE.Group(); const s = mesh(new THREE.CapsuleGeometry(1, 1.7, 8, 22), cos); s.rotation.z = Math.PI / 2; s.scale.set(D / 2, W / 3.7, H); h.add(s); return h; };
  // cada mitad: una media cápsula (se corta con un plano de miga del mismo contorno)
  const plan = new THREE.PlaneGeometry(1, 1); void plan;
  const cont = new THREE.Shape(); { const r = D / 2 - 0.004, l = W / 2 - r - 0.004; cont.moveTo(-l, -r); cont.lineTo(l, -r); cont.absarc(l, 0, r, -Math.PI / 2, Math.PI / 2, false); cont.lineTo(-l, r); cont.absarc(-l, 0, r, Math.PI / 2, Math.PI * 1.5, false); }
  const mg = new THREE.ExtrudeGeometry(cont, { depth: 0.008, bevelEnabled: false });
  const media = (() => { const geo = new THREE.CapsuleGeometry(1, 2.55, 8, 28); geo.rotateZ(Math.PI / 2); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, Math.max(0, p.getY(i))); geo.scale(W / 4.55, H, D / 2); geo.computeVertexNormals(); return geo; })(); void mitad;
  const una = () => { const h = new THREE.Group(); h.add(mesh(media, cos)); const m = mesh(mg, mig); m.rotation.x = Math.PI / 2; m.position.y = 0.004; h.add(m); for (const [x, z, r] of [[-0.07, 0.02, 0.008], [0.04, -0.025, 0.006], [0.09, 0.02, 0.007], [-0.02, -0.01, 0.005]]) { const a = mesh(new THREE.CylinderGeometry(r, r, 0.002, 12), mat(0xe4d2a8, 0.95), x, -0.0045, z); h.add(a); } return h; };
  const ab = una(); ab.rotation.x = Math.PI; g.add(ab); const biz = new THREE.Group(); biz.position.z = -D / 2; g.add(biz); const ar = una(); ar.position.z = D / 2; biz.add(ar);
  const jm = new THREE.Group(); for (let i = 0; i < 3; i++) { const f = feta(0.075, i); f.rotation.x = -Math.PI / 2 + 0.05; f.position.set(-0.085 + i * 0.085, 0.004, 0.022); f.scale.set(1, 1, 0.6); jm.add(f); } g.add(jm); sombras(g); scene.add(g); return { g, biz, jm, abrir: (u) => { biz.rotation.x = -u * 1.75; jm.visible = u < 0.02; ar.position.y = u < 0.02 ? 0.012 : 0.0; } }; };
const REF = crearRefuerzo();
// la servilleta verde apagada donde Gerardo lo apoyó, sobre la punta de la mesa (parte 2)
const SERV = new THREE.Group(); SERV.position.set(KC + 0.37, MESA.alto + 0.002, -0.4); scene.add(SERV); { const s = caja(0.3, 0.004, 0.22, M.cr, 0, 0, 0, 0.002); s.rotation.y = 0.3; SERV.add(s); for (const [x, z, r] of [[-0.05, 0.03, 0.009], [0.04, -0.02, 0.007], [0.07, 0.05, 0.006]]) SERV.add(mesh(ESF, mat(0xc98a3e, 0.8), x, 0.006, z, r)); }
// ---- el teléfono inalámbrico de la veterinaria (de vete-castracion) ----
const TELK = 1.35;
function crearAuricular() {
  const g = new THREE.Group(), h = new THREE.Group(); h.scale.setScalar(TELK); g.add(h);
  h.add(caja(0.058, 0.19, 0.03, M.cr, 0, 0, 0, 0.013)); h.add(mesh(new THREE.CylinderGeometry(0.008, 0.009, 0.05, 10), M.navy, 0.018, 0.115, -0.004)); h.add(mesh(new THREE.SphereGeometry(0.009, 10, 8), M.navy, 0.018, 0.142, -0.004));
  h.add(caja(0.044, 0.03, 0.004, mat(0x5ce611, 0.4), 0, 0.048, 0.0145, 0.002)); for (let i = 0; i < 9; i++) h.add(caja(0.012, 0.008, 0.004, M.navy3, -0.015 + (i % 3) * 0.015, 0.012 - Math.floor(i / 3) * 0.016, 0.0155, 0.002));
  scene.add(g); return sombras(g);
}
const TEL = crearAuricular();
// ---- la tablet de Inés (en la mano) y la del mostrador; el celular de Gerardo ----
const pantT = lienzo(900, 1230, () => {}), pantW = lienzo(860, 1400, () => {});
const TABM = (() => { const g = new THREE.Group(); g.add(caja(0.27, 0.36, 0.016, M.navy, 0, 0, 0, 0.012)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.248, 0.338), new THREE.MeshBasicMaterial({ map: pantT, toneMapped: false })); p.position.z = 0.009; g.add(p); const hue = plano(0.15, 0.15, lienzo(128, 128, (x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; huella(x, w / 2, h / 2 + 4, 0.62); }), 0, 0, -0.0092); hue.rotation.y = Math.PI; g.add(hue); sombras(g); scene.add(g); return g; })();
const CELG = crearCelular(pantW, 0x5ce611, 0.1, 0.19); scene.add(CELG);
// ---- las sombras de contacto (manchas suaves) ----
const manchaT = lienzo(128, 128, (x, w) => { x.clearRect(0, 0, w, w); const g = x.createRadialGradient(64, 64, 6, 64, 64, 62); g.addColorStop(0, "rgba(3,6,14,0.95)"); g.addColorStop(0.55, "rgba(3,6,14,0.6)"); g.addColorStop(1, "rgba(3,6,14,0)"); x.fillStyle = g; x.fillRect(0, 0, w, w); });
const mancha = (k = 0.85) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: manchaT, transparent: true, opacity: k, depthWrite: false })); m.rotation.order = "YXZ"; m.rotation.x = -Math.PI / 2; m.renderOrder = 2; scene.add(m); return m; };
const SOMB = { coco: mancha(0.9), pas: mancha(0.95), ref: mancha(0.8), ger: mancha(0.8) }, SFILA = FILA.map((p) => { const m = mancha(0.9); m.scale.set(0.17, 0.15, 1); m.position.set(p.position.x + 0.012, 0.0025, p.position.z + 0.008); return m; });
// =====================================================================================================
// LOS PERSONAJES Y LOS PERROS
// =====================================================================================================
const PJ = (c, extra = {}) => crearPersonaje({ ...c, dedos: true, parpadeoCada: 999, labioContorno: true, ...extra });
const bruno = PJ(ELENCO.bruno), gerardo = PJ(ELENCO.gerardo), ines = PJ(ELENCO.ines, { sinFlequillo: true });
const TODOS = [bruno, gerardo, ines];
ines.cabeza.traverse((o) => { if (o.isMesh && o.material?.color?.getHex?.() === 0x5a4636) o.position.y -= 0.03; });
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// el estetoscopio navy de Inés (al cuello)
{ const pts = [V3(-0.05, 0.31, 0.19), V3(-0.1, 0.44, 0.14), V3(-0.1, 0.53, 0.0), V3(0, 0.55, -0.1), V3(0.1, 0.53, 0.0), V3(0.1, 0.44, 0.14), V3(0.07, 0.36, 0.19)];
  ines.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.011, 8), M.navy)); const c = mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.016, 20), M.metal, -0.05, 0.3, 0.2); c.rotation.x = Math.PI / 2 - 0.25; ines.cuerpo.add(c); }
const coco = crearPerro({ ...PERROS.cocoPro }), mora = crearPerro({ ...PERROS.mora, escala: 0.6 }), negro = crearPerro({ ...PERROS.negro, escala: 0.6 });
for (const d of [coco, mora, negro]) { scene.add(d.raiz); d.raiz.traverse((o) => { if (o.isMesh) o.receiveShadow = false; }); }
// el jamón que cuelga de la boca (hijo del hocico)
coco.hoc.add(JAM);
function ponerPerro(d, p) { d.poner(p); d.panuelo.visible = false; d.curita.visible = false; d.raiz.updateMatrixWorld(true); }
// ---- FOTOS para los avatares del panel y de la ficha ----
const FOTO = {};
const fotoPerro = (d, y, dist, fondo) => { const v = d.raiz.scale.x; const cv = fotoRT(256, 256, (esc) => { ponerPerro(d, { sentado: 1, cola: 0.6, orejas: 0.8, jadeo: 0.5, cejas: 0.4, cabeza: { giro: 0.1, asiente: 0, ladea: 0.1 }, t: 0.3 }); return prestar(esc, d.raiz, V3(0, 0, 0), 0); }, [0, y + 0.05, dist], [0, y, 0], fondo, 30); return cv; };
JAM.visible = false; FOTO.coco = fotoPerro(coco, 0.64, 1.25, 0x365f28); FOTO.mora = fotoPerro(mora, 0.46, 0.95, 0xcfeebc); FOTO.negro = fotoPerro(negro, 0.46, 0.95, 0xefeee5);
for (const d of [mora, negro]) scene.remove(d.raiz);   // solo para las fotos del panel
// =====================================================================================================
// LA INTERFAZ: la indicación en la tablet (Q1t), el recordatorio de la toma en el celular (Q2, Q2p), los tratamientos de hoy (Q3). Chat genérico, sin colores ni logo de ninguna app.
// =====================================================================================================
const UW = 860, UH = 1400, TW = 900, TH = 1230;
function boton(x, X, Y, w, h, txt, { apretado = 0, px = 60, fondo = VRD, tinta = NAV } = {}) {
  x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(X + 6, Y + 10, w, h, h / 2); x.fill();
  const dy = 8 * apretado; x.fillStyle = fondo; x.strokeStyle = NAV; x.lineWidth = 8; x.beginPath(); x.roundRect(X, Y + dy, w, h, h / 2); x.fill(); x.stroke();
  x.fillStyle = tinta; x.font = F(900, px); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, X + w / 2, Y + h / 2 + 6 + dy);
}
function cabGrande(x, W, titulo, av, sub = null) { x.fillStyle = CRM; x.fillRect(0, 0, W, 3000); x.fillStyle = NAV2; x.fillRect(0, 0, W, 186); x.fillStyle = VRD; x.fillRect(0, 186, W, 10); avatar(x, av, 100, 93, 62); x.fillStyle = CRM; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, titulo, 900, 68, W - 214); x.fillText(titulo, 184, sub ? 68 : 96); if (sub) { ajustar(x, sub, 900, 68, W - 214); x.fillText(sub, 184, 136); } }
const pastDib = (x, cx, cy, r) => { x.fillStyle = "#0b1220"; x.beginPath(); x.arc(cx + 4, cy + 6, r, 0, 7); x.fill(); x.fillStyle = PASC; x.strokeStyle = NAV; x.lineWidth = Math.max(5, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.stroke(); x.strokeStyle = PASO; x.lineWidth = r * 0.16; x.lineCap = "butt"; x.beginPath(); x.moveTo(cx - r * 0.62, cy + r * 0.62); x.lineTo(cx + r * 0.62, cy - r * 0.62); x.stroke(); };
const PASC = "#" + pasCol[0].toString(16).padStart(6, "0"), PASO = "#" + pasCol[1].toString(16).padStart(6, "0");
const texC = (x, txt, X, y, px, col, ancho, peso = 900) => { x.fillStyle = col; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, txt, peso, px, ancho); x.fillText(txt, X, y); };
const texI = (x, txt, X, y, px, col, ancho, peso = 900) => { x.fillStyle = col; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, txt, peso, px, ancho); x.fillText(txt, X, y); };
// Q1t · la tablet de Inés. e = { ap: aprieta "Cerrar consulta", ok: la indicación salió }
function dibujarIndica(x, W, H, e) {
  cabGrande(x, W, "Indicación", AV_VET);
  avatar(x, FOTO.coco, 136, 322, 92); texI(x, "Coco", 262, 296, 118, NAV, 400); texI(x, "Cargado por: Dra. Inés", 264, 382, 52, NAV3, W - 300, 800);
  x.fillStyle = NAV2; x.beginPath(); x.roundRect(34, 446, W - 68, 356, 44); x.fill(); pastDib(x, 156, 562, 74); texI(x, "1 pastilla", 262, 526, 126, VRD, W - 320); texI(x, "entera", 262, 652, 126, VRD, W - 320); texC(x, "cada 12 horas · con comida", W / 2, 752, 62, CRM, W - 120, 800);
  x.fillStyle = "#ffffff"; x.strokeStyle = NAV2; x.lineWidth = 7; for (const [X, t] of [[34, "7 días"], [W / 2 + 10, "14 tomas"]]) { x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(X, 834, W / 2 - 44, 134, 34); x.fill(); x.stroke(); texC(x, t, X + (W / 2 - 44) / 2, 903, 80, NAV, W / 2 - 90); }
  if (!e.ok) return boton(x, 34, 1002, W - 74, 178, "Cerrar consulta", { px: 92, apretado: e.ap });
  x.fillStyle = VRD; x.strokeStyle = NAV; x.lineWidth = 8; x.beginPath(); x.roundRect(34, 998, W - 68, 206, 44); x.fill(); x.stroke(); texI(x, "Indicación enviada", 74, 1058, 72, NAV, W - 260); texI(x, "a Gerardo", 74, 1142, 72, NAV, W - 260); x.fillStyle = NAV; x.beginPath(); x.arc(W - 122, 1101, 66, 0, 7); x.fill(); tilde(x, W - 121, 1103, 66, VRD, 18);
}
// Q2 y Q2p · el recordatorio en el celular de Gerardo. e = { ap: aprieta "La escupió", ok: ya contestó }
function dibujarToma(x, W, H, e) {
  cabGrande(x, W, "Veterinaria Inés", AV_VET);
  avatar(x, FOTO.coco, 150, 336, 104); texI(x, "Coco", 290, 292, 124, NAV, 500); texI(x, "Toma 1 de 14", 292, 396, 78, NAV3, W - 330);
  if (!e.ok) {
    x.fillStyle = NAV2; x.beginPath(); x.roundRect(34, 462, W - 68, 372, 46); x.fill(); pastDib(x, 150, 582, 78); texI(x, "1 pastilla", 262, 542, 118, VRD, W - 310); texI(x, "entera, ahora,", 262, 656, 86, VRD, W - 310); texI(x, "con comida.", 262, 760, 86, VRD, W - 310); texC(x, "Fijate que la trague.", W / 2, 892, 78, NAV, W - 80);
    boton(x, 34, 950, W - 74, 190, "La tomó", { px: 112 }); boton(x, 34, 1172, W - 74, 190, "La escupió", { px: 116, fondo: e.ap ? "#e9b9b0" : CRM, apretado: e.ap }); return;
  }
  x.fillStyle = ROJ; x.strokeStyle = NAV; x.lineWidth = 8; x.beginPath(); x.roundRect(34, 484, W - 68, 160, 80); x.fill(); x.stroke(); texC(x, "La escupió", W / 2, 568, 100, "#ffffff", W - 160);
  x.fillStyle = NAV2; x.beginPath(); x.roundRect(34, 690, W - 68, 640, 50); x.fill(); texC(x, "Le avisamos", W / 2, 776, 110, VRD, W - 120); texC(x, "a la Dra. Inés.", W / 2, 896, 110, VRD, W - 120);
  x.fillStyle = "#35507e"; x.fillRect(90, 974, W - 180, 7); texC(x, "No le des otra:", W / 2, 1056, 92, CRM, W - 120); texC(x, "ella te dice", W / 2, 1160, 92, CRM, W - 120); texC(x, "cómo seguir.", W / 2, 1262, 92, CRM, W - 120);
}
// Q3 · los tratamientos de hoy
function dibujarPanel(x, W, H, e) {
  cabGrande(x, W, "Tratamientos", AV_VET, "de hoy");
  const fila3 = (y, h, f, n, sub, chipT, fondo, borde, cf, ct, ok) => { x.fillStyle = fondo; x.strokeStyle = borde; x.lineWidth = 9; x.beginPath(); x.roundRect(28, y, W - 56, h, 38); x.fill(); x.stroke(); avatar(x, f, 134, y + 92, 72); texI(x, n, 230, y + 62, 84, NAV, 420); texI(x, sub, 230, y + 138, 68, NAV3, W - 268, 800);
    x.fillStyle = cf; x.beginPath(); x.roundRect(58, y + 184, W - 116, h - 212, (h - 212) / 2); x.fill(); const cy = y + 184 + (h - 212) / 2; texC(x, chipT, ok ? W / 2 - 40 : W / 2, cy + 3, h > 330 ? 100 : 74, ct, W - 190); if (ok) tilde(x, W - 180, cy, 62, NAV, 17); };
  fila3(222, 356, FOTO.coco, "Coco", "toma 1 de 14", "La escupió", "#fbeae6", ROJ, ROJ, "#ffffff");
  fila3(600, 296, FOTO.mora, "Mora", "toma 3 de 10", "La tomó", "#ffffff", NAV2, VRD, NAV, true);
  fila3(918, 296, FOTO.negro, "Negro", "sin respuesta", "Para llamar", "#ffffff", NAV2, NAV2, CRM);
}
const INS_I = inserto([0x365f28, 0x2c4f20, 0x2c4f20], TW, TH, 960, 46, { funda: 0x0b1220 });
const INS_W = inserto([0x16243d, 0x1f3254, 0x1f3254], UW, UH, 960, 36, { camara: true, funda: 0x5ce611 });
const INS_T = inserto([0x0b1220, 0x1f3254, 0x1f3254], TW, TH, 960, 46, { funda: 0x35507e });
const INSERTOS = [INS_I, INS_W, INS_T];
let cI = "", cW = "", cT = "", cP = "", cM = "", cB = "";
function upd(tex, W, H, f, e, prev) { const k = JSON.stringify(e); if (k === prev) return prev; f(tex.userData.x, W, H, e); tex.needsUpdate = true; return k; }
function dibujarInterfaz(t) {
  const pa = planoActual, q = (a) => Math.round(sg(t, a - 0.08, a) * 4) / 4;
  if (pa === "Q1t") cI = upd(INS_I.tex, TW, TH, dibujarIndica, { ap: q(T.cierra), ok: t >= T.env }, cI);
  if (pa === "Q2" || pa === "Q2p") cW = upd(INS_W.tex, UW, UH, dibujarToma, { ap: pa === "Q2p" ? q(T.toca) : 0, ok: t >= T.avisa }, cW);
  if (pa === "Q3") cT = upd(INS_T.tex, TW, TH, dibujarPanel, { a: 1 }, cT);
  cM = upd(pantT, TW, TH, dibujarIndica, { ap: 0, ok: t >= T.env }, cM);
  if (t < P2) cP = upd(pantW, UW, UH, (x, W, H) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, W, H); avatar(x, AV_VET, W / 2, 480, 230); texC(x, "Veterinaria", W / 2, 850, 130, CRM, W - 60); texC(x, "Inés", W / 2, 1000, 130, CRM, W - 60); }, { ll: 1 }, cP); else cP = upd(pantW, UW, UH, dibujarToma, { ap: 0, ok: false }, cP);
  const g = pa === "P4b" ? t >= T.bal : t < P2 && t >= T.bal, b = g ? "6,4 kg" : "6,0 kg"; if (cB !== b) { dibujarBal(b, g); cB = b; }
}
// =====================================================================================================
// LAS TARJETAS (globos, chips, rótulos)
// =====================================================================================================
const AV_TEL = (() => { const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d"); x.fillStyle = VRD; x.fillRect(0, 0, 256, 256); x.translate(128, 128); x.rotate(-0.6); x.strokeStyle = NAV; x.lineWidth = 40; x.lineCap = "round"; x.beginPath(); x.arc(0, -58, 92, 0.75, Math.PI - 0.75); x.stroke(); for (const s of [-1, 1]) { x.fillStyle = NAV; x.beginPath(); x.roundRect(s * 68 - 27, -22, 54, 62, 16); x.fill(); } return c; })();
const VETT = { cv: AV_TEL, nombre: "Veterinaria Inés" };
const mensaje = (txt) => { const med = document.createElement("canvas").getContext("2d"); med.font = F(800, 56); const W = Math.round(med.measureText(txt).width + 160); return crearTarjeta(W, 112, (x, w, h) => { x.fillStyle = VERD; x.beginPath(); x.arc(58, h / 2, 34, 0, 7); x.fill(); x.fillStyle = CRM; huella(x, 58, h / 2 + 2, 0.36); texI(x, txt, 112, h / 2 + 3, 56, NAV, w - 120, 800); }, { fondo: "#ffffff" }); };
const onom = (txt) => crearTarjeta(txt.length * 58 + 60, 128, (x, w, h) => texC(x, txt, w / 2, h / 2 + 2, 92, NAV, w - 20), { fondo: "#efeee5" });
const roj = (h) => crearTarjeta(940, h, () => {}, { fondo: "#16243d", borde: C.red });
const GL = {
  h1: chip("Lunes, 19:00. Primera pastilla.", 52), h1c: chip("Lunes, 19:00.", 62), hj: chip("Jueves, 19:00.", 62), hs: chip("El lunes siguiente, 10:00.", 58), hc: chip("Lunes, 18:00. La consulta.", 58),
  i1: crearGlobo(["¿Tomó la [pastilla?]"], 66, { cab: VETT }), g2: crearGlobo(["El jamón, [sí.]"], 92), g2b: crearGlobo(["El jamón, [sí.]"], 104), g4: crearGlobo(["[¡La tomó!]"], 92), g4c: crearGlobo(["[¡La tomó!]"], 92),
  tac: onom("tac"), tic: onom("tic"), tic2: onom("tic"),
  m1: mensaje("¿Era media o una?"), m2: mensaje("¿Con comida o sin?"), m3: mensaje("¿Cada cuánto era?"), b5: crearGlobo(["¿Media o una [qué?]"], 72), rp3: crearRotulo([["Este mes:", "#efeee5", 60], ["40 llamadas", ROJO_T, 112], ["por pastillas", ROJO_T, 72]], 60),
  i6a: crearGlobo(["La pata, [igual.]"], 76), i6b: crearGlobo(["Coco, [no.]"], 92), i7: crearGlobo(["¿Las tomó [todas?]"], 74), g8: crearGlobo(["[¡Todas!]"], 104), i9: crearGlobo(["Esa es la [de hoy.]"], 76), g10: crearGlobo(["El queso, [sí.]"], 84),
  plata1: roj(150), plata2: roj(312), plata: roj(622),
  g12: crearGlobo(["¿Y si la [escupe?]"], 74), i13: crearGlobo(["Yo me [entero.]"], 84),
  i15a: crearGlobo(["Tres [bolitas.]"], 84), i15b: crearGlobo(["En la [del medio.]"], 68, { cab: VETT }), rq3: crearRotulo([["La Dra. Inés decide cómo seguir", "#5ce611", 54]], 52),
  cont: crearTarjeta(860, 210, () => {}, { fondo: "#5ce611" }),
  i16: crearGlobo(["La pata, [perfecta.]"], 74), rq4: crearTarjeta(940, 244, () => {}, { fondo: "#16243d", borde: VRD }),
  b17: crearGlobo(["¿Y este [pan?]"], 84), i18: crearGlobo(["¿Se lo [comió?]"], 84),
};
// los rótulos que entran por renglón. [texto, px, y, color]
const REN_P = [["Pastillas: 14 · Tomó: 0", 74, 76, "#efeee5"], ["9 consultas repetidas", 66, 184, ROJO_T], ["este mes, sin cobrar", 66, 262, ROJO_T], ["9 × $ 1.500 =", 80, 378, "#efeee5"], ["$ 13.500", 176, 512, ROJO_T]];
const REN_N = [1, 3, 5];
function renglonesEn(g, lista, clave, extra = null) { if (g.userData.clave === clave) return; g.userData.clave = clave; redibujar(g, (x, W) => { for (const [t, px, y, c] of lista) texC(x, t, W / 2, y, px, c, W - 60); if (extra) extra(x, W); }); }
const flecha = (x, W) => { x.strokeStyle = VRD; x.lineWidth = 22; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(W / 2 - 60, 162); x.lineTo(W / 2 + 56, 162); x.moveTo(W / 2 + 20, 126); x.lineTo(W / 2 + 58, 162); x.lineTo(W / 2 + 20, 198); x.stroke(); };
const contador = (n) => { if (GL.cont.userData.clave === n) return; GL.cont.userData.clave = n; redibujar(GL.cont, (x, W, H) => { texI(x, `Toma ${n} de 14`, 46, H / 2 + 4, 104, NAV, W - 254); x.fillStyle = NAV; x.beginPath(); x.arc(W - 106, H / 2, 68, 0, 7); x.fill(); tilde(x, W - 105, H / 2 + 2, 68, VRD, 19); }); };
// =====================================================================================================
// LUGARES
// =====================================================================================================
const CL = { x: KL + 0.2, y: 0, z: 0 };                                // Coco en el living
const GL_ = { x: KL - 0.43, y: -0.46, z: -0.55, giro: 0.42 };             // Gerardo de rodillas al lado
const PILA = V3(KL + 0.22, 0.002, 0.49);                                  // donde queda la pastilla en P1 y en Q2c
const CM = { x: KC, y: MESA.alto, z: -0.64 };                            // Coco sentado en la mesa
const IC = { x: KC - 0.63, z: -1.12, giro: 0.3 }, GC = { x: KC + 0.65, z: -1.12, giro: -0.28 };   // Inés y Gerardo, atrás de la mesa
const PMESA = V3(KC + 0.23, MESA.alto + 0.001, -0.33);                    // donde queda la que cae
const BR = { x: 0.16, z: -0.66, giro: 0.02 }, IR = { x: 0.16, z: -0.66, giro: -0.05 };   // Bruno / Inés en la recepción
const VUELO = 0.26;   // lo que tarda cada bolita en el aire
// =====================================================================================================
// CÁMARA: PLANOS [nombre, desde, claves | null (inserto)]; clave [t, px, py, pz, mx, my, mz, fov]
// =====================================================================================================
const off = (k, d) => k.map((v, i) => v + (d[i] ?? 0));
const KMA = [KL + 0.02, 1.05, 2.34, KL - 0.02, 0.505, 0, 47];              // EL ENCUADRE MADRE: P1 = P2 = P2j = Q2c = Q3b
const KPI = [KL + 0.1, 0.97, 2.0, KL + 0.1, 0.39, 0, 45];           // el push-in: la pastilla adelante, Coco a cámara
const KSI = [SI.x, 1.14, SI.fondo - 3.02, SI.x, 0.40, SI.fondo - 0.5, 44]; // EL CONTRAPLANO: P2s = P2t = P4s = Q3s
const KS1 = [SI.x + 0.16, 1.02, SI.fondo - 2.62, SI.x + 0.16, 0.36, SI.fondo - 0.5, 42], KST = off(KSI, [-0.08, 0, 0, -0.08, 0, 0, 0]);   // la primera, más cerca; la séptima, corrido para que Coco entre entero
const KME = [KL - 0.08, 0.98, 1.02, KL - 0.08, 0.0, 0.44, 41];           // Q3m: el platito
const KSP = [SI.x - 0.03, 1.16, SI.fondo - 2.84, SI.x - 0.03, 0.33, SI.fondo - 0.62, 41];
const KBR = [0.1, 1.56, 1.7, 0.12, 1.25, -0.66, 46];
const KTR = [KC + 0.01, 1.7, 2.62, KC + 0.01, 1.31, -0.7, 47];          // a tres, de frente a la mesa: P4 = Q4
const KBA = [KC - 0.03, 1.46, 1.62, KC - 0.03, 1.33, -0.45, 47];            // la balanza y la panza
const KGE = [KC + 0.52, 1.58, 0.7, KC + 0.6, 1.42, -1.1, 43];          // Gerardo, medio
const KCO = [KC + 0.05, 1.5, 1.08, KC + 0.05, 1.24, -0.5, 43];         // Coco, primer plano en la mesa
const KIG = [KC - 0.45, 1.58, 0.68, KC - 0.56, 1.42, -1.1, 43];          // Inés con la tablet, medio
const KBP = [KC + 0.9, 1.56, -0.12, KC + 1.4, 1.36, -1.95, 46];
const KIN = [KC - 0.09, 1.58, 1.62, KC - 0.09, 1.36, -0.95, 45];
const KFI = [KC + 0.02, 1.62, 1.55, KC + 0.02, 1.12, -0.85, 47];
const quieto = (k, a, b, dz = -0.05) => [[a, ...k], [b, ...off(k, [0, 0, dz, 0, 0, 0, 0])]];
const gesto3 = (t0, baja, tac, fin) => [[t0, ...KMA], [r2(tac - 0.28), ...KMA], [r2(tac + 0.2), ...KPI], [fin, ...off(KPI, [0, 0, -0.05, 0, 0, 0, 0])]];
const PLANOS = [
  ["P1", 0, gesto3(0, T.baja, T.tac1, T.p1g)],
  ["P1g", T.p1g, quieto(KMA, T.p1g, T.p2)],
  ["P2", T.p2, quieto(KMA, T.p2, T.p2s, -0.04)],
  ["P2s", T.p2s, quieto(KS1, T.p2s, T.p2j, -0.04)],
  ["P2j", T.p2j, quieto(KMA, T.p2j, T.p2t, -0.04)],
  ["P2t", T.p2t, quieto(KST, T.p2t, T.p3, -0.04)],
  ["P3", T.p3, quieto(KBR, T.p3, T.p4, -0.06)],
  ["P4", T.p4, quieto(KTR, T.p4, T.p4b)],
  ["P4b", T.p4b, quieto(KBA, T.p4b, T.p4q, -0.05)],
  ["P4q", T.p4q, quieto(KTR, T.p4q, T.p4g)],
  ["P4g", T.p4g, quieto(KGE, T.p4g, T.p4c)],
  ["P4c", T.p4c, quieto(KCO, T.p4c, T.p4i, -0.04)],
  ["P4i", T.p4i, quieto(KTR, T.p4i, T.p4h)],
  ["P4h", T.p4h, quieto(KGE, T.p4h, T.p4s)],
  ["P4s", T.p4s, [[T.p4s, ...KSI], [r2(T.p4s + 0.9), ...KSP], [P1, ...off(KSP, [0, 0, 0.06, 0, 0, 0, 0])]]],
  // ---- parte 2 ----
  ["Q1", P2, quieto(KTR, P2, T.q1t)],
  ["Q1t", T.q1t, null],
  ["Q1m", T.q1m, quieto(KGE, T.q1m, T.q1i)],
  ["Q1i", T.q1i, quieto(KIG, T.q1i, T.q2)],
  ["Q2", T.q2, null],
  ["Q2c", T.q2c, gesto3(T.q2c, T.bajab, T.tac4, T.q2p)],
  ["Q2p", T.q2p, null],
  ["Q3", T.q3, null],
  ["Q3i", T.q3i, quieto(KBR, T.q3i, T.q3b)],
  ["Q3m", T.q3m, quieto(KME, T.q3m, T.q3b, -0.06)],
  ["Q3b", T.q3b, quieto(KMA, T.q3b, T.q3s, -0.06)],
  ["Q3s", T.q3s, quieto(KSI, T.q3s, T.q4, -0.04)],
  ["Q4", T.q4, quieto(KTR, T.q4, T.q5, -0.12)],
  ["Q5", T.q5, quieto(KBP, T.q5, T.q5i)],
  ["Q5i", T.q5i, quieto(KIN, T.q5i, T.q5k)],
  ["Q5k", T.q5k, quieto(KCO, T.q5k, T.c, -0.1)],
  ["C", T.c, quieto(KFI, T.c, DUR, -0.12)],
];
// =====================================================================================================
// POSES
// =====================================================================================================
const ORGULLO = { ...CARA.sonrisa, ojos: { abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.5, ang: 0.0 }, boca: { sonrisa: 0.9, abierta: 0, ancho: 1.15 } };
const SECA = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0.1 }, cejas: { alto: 0.05, ang: -0.05 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.9 } };
const PENITA = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0.15 }, cejas: { alto: 0.55, ang: 0.75 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.85 } };
const ATENTO = { ...CARA.neutra, ojos: { abiertos: 1 }, cejas: { alto: 0.4, ang: 0.4 }, boca: { sonrisa: 0.35, abierta: 0, ancho: 1 } };
const PREOCU = { ...CARA.neutra, ojos: { abiertos: 1 }, cejas: { alto: 0.7, ang: 0.6 }, boca: { sonrisa: -0.25, abierta: 0, ancho: 0.85 } };
const PERDIDO = { ...CARA.neutra, ojos: { abiertos: 1 }, cejas: { alto: 0.6, ang: 0.5, asim: 0.5 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.85 } };
const HABLA = {
  gerardo: [["g2", T.g2], ["g4", T.g4], ["g4", T.g4b], ["g8", T.g8], ["g10", T.g10], ["g12", T.g12], ["g4", T.g4c], ["g8", T.g8b]],
  bruno: [["b5", T.b5], ["b17", T.b17]],
  ines: [["i6a", T.i6a], ["i7", T.i7], ["i9", T.i9], ["i13", T.i13], ["i15a", T.i15a], ["i7", T.i7b], ["i16", T.i16], ["i18", T.i18], ["i19", T.i19]],
};
const hablarVoz = (quien, p, t, k) => { for (const [v, t0] of HABLA[quien]) bocaVoz(p, t, t0, ENV[v], k); };
const mira = (x, y) => ({ ojos: { abiertos: 1, x, y } });
// ---- el teléfono en la oreja derecha (de vete-castracion) ----
const OREJA_D = (() => { const Y = V3(0, 0.55, -0.83).normalize(), Z0 = V3(-1, 0, 0.6), Z = Z0.clone().addScaledVector(Y, -Z0.dot(Y)).normalize(), X = new THREE.Vector3().crossVectors(Y, Z).normalize(); const m = new THREE.Matrix4().makeBasis(X, Y, Z); return { q: new THREE.Quaternion().setFromRotationMatrix(m), c: V3(-0.34, 0.27, 0.04).addScaledVector(Y, -0.07 * TELK) }; })();
function enOreja(obj, per) { per.raiz.updateMatrixWorld(true); obj.position.copy(per.cabeza.localToWorld(OREJA_D.c.clone())); per.cabeza.getWorldQuaternion(_qh); obj.quaternion.copy(_qh).multiply(OREJA_D.q); }
function alOido(per, p, obj) { per.poner(p); enOreja(obj, per); obj.updateMatrixWorld(true); manoA(per, p, "D", obj.localToWorld(V3(0.0, -0.11, 0.0)), 1, [-0.9, -0.45, -0.2]); }
const bocaCoco = () => { coco.raiz.updateMatrixWorld(true); return coco.hoc.localToWorld(V3(0, -0.03, 0.1)).clone(); };
const COMIDA = V3(0, 0, 0);
// Gerardo le acerca algo a la boca con la mano izquierda: u 0 lejos .. 1 en la boca
function ofrecer(p, u) { const b = CL, x = lerp(b.x - 0.46, b.x - 0.36, u), y = lerp(0.4, 0.44, u), z = lerp(0.1, 0.24, u); manoA(gerardo, p, "I", V3(x, y, z), 1, [0.3, -0.9, -0.2]); }
function poseGerardo(t) {
  const pa = planoActual;
  let p;
  if (["P1", "P1g", "P2", "P2j", "Q2c", "Q3b", "Q3m"].includes(pa)) {
    const base = { ...GL_, talones: 1, inclina: 0.36, ...BRAZOS.costado, manoD: [-0.2, 0.22, 0.34], codoD: [-1, -0.5, -0.1], manoI: [0.26, 0.1, 0.24], codoI: [1, -0.4, -0.2] };
    if (pa === "P1") p = poseEn(t, [[0, { ...base, ...aC(0.12, 0.12), ...ORGULLO, ...mira(0.5, -0.4) }], [r2(T.i1 + 0.5), { ...aC(-0.28, 0.16), ...ATENTO, ...mira(-0.5, -0.5) }, 0.3], [r2(T.tac1 + 0.2), { ...aC(0.2, 0.26), ...ATENTO, ...mira(0.6, -0.9), cejas: { alto: 0.8, ang: 0.6 }, boca: { sonrisa: 0, abierta: 0, ancho: 0.85 } }, 0.3]]);
    else if (pa === "P1g") p = poseEn(t, [[0, { ...base, ...aC(0.2, 0.26), ...ATENTO, ...mira(0.6, -0.9) }], [r2(T.g2 + 0.12), { ...aC(-0.1, 0.06), ...PENITA, ...mira(-0.3, -0.3) }, 0.25], [r2(T.g2 + 1.1), { ...aC(-0.08, 0.16), ...PENITA }, 0.3]]);
    else if (pa === "P2" || pa === "P2j") { const g = pa === "P2" ? T.g4 : T.g4b; p = poseEn(t, [[0, { ...base, ...aC(0.3, 0.14), ...ATENTO, ...mira(0.6, -0.4) }], [r2(g + 0.12), { ...aC(0.05, -0.08), ...ORGULLO, cejas: { alto: 0.9, ang: 0.05 } }, 0.2]]); const tr = pa === "P2" ? T.trag1 : T.trag2; ofrecer(p, eo(sg(t, tr - 0.3, tr - 0.04)) * (1 - eio(sg(t, tr + 0.02, tr + 0.3)))); const f = eio(sg(t, g + 0.02, g + 0.24)); if (f > 0) { p.manoD = p.manoD.map((v, i) => lerp(v, [-0.36, 0.62, 0.22][i], f)); } }
    else if (pa === "Q2c") p = poseEn(t, [[0, { ...base, ...aC(0.12, 0.14), ...ATENTO, ...mira(0.5, -0.4) }], [r2(T.tac4 + 0.2), { ...aC(0.2, 0.26), ...ATENTO, ...mira(0.6, -0.9), cejas: { alto: 0.8, ang: 0.6 }, boca: { sonrisa: 0, abierta: 0, ancho: 0.85 } }, 0.3]]);
    else if (pa === "Q3m") { p = poseEn(t, [[0, { ...base, z: -0.3, inclina: 0.7, ...aC(0.25, 0.1), ...ATENTO, ...mira(0.2, -1) }]]); const d = eio(sg(t, T.mete - 0.36, T.mete)), a = eio(sg(t, T.mete + 0.14, T.mete + 0.4)); manoA(gerardo, p, "I", V3(PLA.position.x, lerp(0.3, 0.165, d) + 0.16 * a, PLA.position.z - 0.055 - 0.08 * a), 1, [0.9, 0.2, -0.4]); }
    else { p = poseEn(t, [[0, { ...base, ...aC(0.3, 0.14), ...ATENTO, ...mira(0.6, -0.4) }]]); let u = 0; for (const b of T.bo) u = Math.max(u, sg(t, b - 0.2, b - 0.05) * (1 - sg(t, b + 0.02, b + 0.14))); ofrecer(p, 0.35 + 0.65 * eio(u)); }
    if (LIMPIO && pa === "P1") { p.inclina = 0.8; p.y = -0.48; p.x = KL - 0.4; p.cabeza = { giro: 0.25, asiente: -0.25, ladea: 0 }; p.ojos = { x: 0.6, y: -0.5, abiertos: 1 }; }   // solo la portada: la cara en cuadro
  } else if (pa === "Q3s") {
    const u = eo(sg(t, T.q3s - 0.05, T.q3s + 0.3)); p = poseEn(t, [[0, { x: SI.x - 0.06, z: SI.z + 0.62, y: lerp(-0.62, -0.2, u), giro: Math.PI, inclina: 0.42, ...BRAZOS.apoyado, manoI: [0.36, 0.42, 0.2], manoD: [-0.36, 0.42, 0.2], ...aC(0.2, 0.3), ...ATENTO, ...mira(0.4, -0.8) }], [r2(T.q3s + 0.42), { ...aC(-0.2, 0.24), ...ATENTO, ...mira(-0.4, -0.7), cejas: { alto: 0.9, ang: 0.1 } }, 0.22], [r2(T.g4c + 0.34), { ...aC(0.0, -0.12), ...FELIZ, cejas: { alto: 0.9, ang: 0.0 } }, 0.2]]);
  } else {
    const base = { ...GC, ...BRAZOS.costado, manoI: [0.2, 0.1, 0.3], manoD: [-0.2, 0.1, 0.3] };
    if (pa === "P4" || pa === "P4q" || pa === "Q1") p = poseEn(t, [[0, { ...base, ...aC(-0.2, 0.06), ...ATENTO }], [r2(T.p4q + 0.1), { ...aC(-0.3, 0.0), ...ORGULLO }, 0.2]]);
    else if (pa === "P4g") p = poseEn(t, [[0, { ...base, ...aC(-0.1, 0.0), ...ORGULLO }], [r2(T.g8 + 0.2), { ...aC(0.02, -0.1), ...ORGULLO, cejas: { alto: 0.9, ang: 0 }, manoD: [-0.12, 0.42, 0.26], codoD: [-1, -0.5, 0] }, 0.2]]);
    else if (pa === "P4i") p = poseEn(t, [[0, { ...base, ...aC(-0.3, 0.34), ...PREOCU, ...mira(-0.4, -1) }]]);
    else if (pa === "P4h") p = poseEn(t, [[0, { ...base, ...aC(-0.3, 0.34), ...PREOCU, ...mira(-0.3, -1) }], [r2(T.g10 + 0.06), { ...aC(-0.12, 0.02), ...PENITA, manoI: [0.34, 0.34, 0.3], manoD: [-0.34, 0.34, 0.3], codoI: [0.7, -0.9, 0], codoD: [-0.7, -0.9, 0] }, 0.26]]);
    else if (pa === "Q1m") p = poseEn(t, [[0, { ...base, ...aC(-0.5, 0.0), ...PREOCU }], [r2(T.g12 + 0.3), { ...aC(-0.42, 0.06), ...PREOCU }, 0.2], [r2(T.i13 + 0.5), { ...aC(-0.45, 0.0), ...ATENTO, cejas: { alto: 0.7, ang: 0.1 } }, 0.2]]);
    else if (pa === "Q4") p = poseEn(t, [[0, { ...base, ...aC(-0.3, 0.0), ...ATENTO }], [r2(T.g8b + 0.1), { ...aC(0.0, -0.08), ...ORGULLO }, 0.2], [r2(T.nada + 0.2), { ...aC(-0.3, 0.34), ...ATENTO, ...mira(-0.4, -1) }, 0.2], [r2(T.pata + 0.3), { ...aC(-0.25, 0.08), ...FELIZ }, 0.25]]);
    else p = poseEn(t, [[0, { ...base, ...ATENTO }]]);
  }
  p.t = t; p.respira = 1; hablarVoz("gerardo", p, t, 0.6); return p;
}
function poseBruno(t) {
  const pa = planoActual; let p;
  if (pa === "P3") { p = poseEn(t, [[0, { ...BR, ...BRAZOS.costado, manoI: [0.26, 0.3, 0.34], ...aC(0.08, 0.05), ...PERDIDO, ...mira(0.2, -0.6) }], [r2(T.b5 + 0.1), { ...aC(-0.05, -0.02), ...PERDIDO }, 0.25], [r2(T.b5 + 1.4), { ...aC(0.06, 0.1, 0.1), ...PERDIDO, ...mira(0, -0.7) }, 0.3]]); p.t = t; alOido(bruno, p, TEL); }
  else { p = poseEn(t, [[0, { x: KC + 1.42, z: -1.95, giro: -0.32, ...BRAZOS.ofrece(0.26, 0.36, 0.4), ...aC(0.1, 0.32), ...PERDIDO, ...mira(0, -0.9) }], [r2(T.b17 + 0.2), { ...aC(0.0, 0.02), ...PERDIDO }, 0.2]]); p.t = t; }
  hablarVoz("bruno", p, t, 0.6); return p;
}
function poseInes(t) {
  const pa = planoActual, base = { ...IC, ...BRAZOS.costado, manoI: [0.2, 0.1, 0.3], manoD: [-0.2, 0.1, 0.3] }; let p;
  if (pa === "Q3i") { p = poseEn(t, [[0, { ...IR, ...BRAZOS.costado, manoI: [0.26, 0.3, 0.34], ...aC(0.0, 0.02), ...BUENA }], [r2(T.i15a + 0.6), { ...aC(0.06, 0.04, 0.08), ...MEDIA }, 0.3]]); p.t = t; alOido(ines, p, TEL); }
  else if (pa === "P4") { p = poseEn(t, [[0, { ...base, ...aC(0.32, 0.4), ...SECA, ...mira(0.4, -0.9) }], [r2(T.i6a + 0.7), { ...aC(0.22, 0.12), ...SECA }, 0.25]]); manoA(ines, p, "I", V3(CM.x - 0.2, MESA.alto + 0.14, CM.z + 0.12), 1, [0.6, -0.6, 0]); }
  else if (pa === "P4q") p = poseEn(t, [[0, { ...base, ...aC(0.3, 0.1), ...SECA }], [r2(T.i7 + 0.1), { ...aC(0.55, 0.0), ...SECA, cejas: { alto: 0.4, ang: 0.1 } }, 0.2]]);
  else if (pa === "P4i") p = poseEn(t, [[0, { ...base, ...aC(0.3, 0.36), ...SECA, ...mira(0.4, -1) }], [r2(T.i9 + 0.45), { ...aC(0.3, 0.16), ...SECA, ...mira(0.4, -0.2) }, 0.3]]);
  else if (pa === "Q1" || pa === "Q1i") { p = poseEn(t, [[0, { ...base, ...aC(0.1, 0.34), ...SECA, ...mira(0, -1) }], [r2(T.i13 - 0.1), { ...aC(0.45, 0.0), ...MEDIA }, 0.25], [r2(T.i13 + 0.6), { ...aC(0.36, 0.02, 0.08), ...MEDIA }, 0.3]]); p.manoI = [0.17, 0.3, 0.36]; p.manoD = [-0.17, 0.3, 0.36]; p.codoI = [1, -0.7, -0.1]; p.codoD = [-1, -0.7, -0.1]; }
  else if (pa === "Q4") { p = poseEn(t, [[0, { ...base, ...aC(0.3, 0.1), ...SECA }], [r2(T.i7b + 0.1), { ...aC(0.55, 0.0), ...SECA, cejas: { alto: 0.4, ang: 0.1 } }, 0.2], [r2(T.nada + 0.24), { ...aC(0.3, 0.36), ...SECA, ...mira(0.4, -1) }, 0.2], [r2(T.pata + 0.3), { ...aC(0.25, 0.14), ...BUENA }, 0.25]]); }
  else if (pa === "Q5i") p = poseEn(t, [[0, { ...base, x: KC - 0.5, giro: 0.3, ...aC(0.5, 0.0), ...SECA, ...mira(0.8, 0) }], [r2(T.q5i + 0.3), { ...aC(0.42, 0.18), ...MEDIA, ...mira(0.7, -0.5) }, 0.25]]);
  else p = poseEn(t, [[0, { x: KC - 0.27, z: -1.08, giro: 0.1, ...aC(0, 0.02), ...CARA.sonrisa, ...BRAZOS.costado }], [r2(T.i19 + 1.2), { ...aC(0.05, 0, 0.05), ...BUENA }, 0.5], [r2(T.i19 + 2.4), { ...aC(0, 0.02, 0), ...FELIZ }, 0.5]]);
  p.t = t; hablarVoz("ines", p, t, 0.55); return p;
}
// ---- Coco ----
// la nariz en un punto del mundo: se corre la cabeza (el cuello la sigue). k = 0..1
const _n = new THREE.Vector3(), _o = new THREE.Vector3();
function narizA(p, w, k) {
  p.cabOff = [0, 0, 0]; ponerPerro(coco, p); coco.nariz(_n); _o.copy(w).sub(_n); const g = -(p.giro || 0), s = coco.cfg.escala, c = Math.cos(g), sn = Math.sin(g);
  p.cabOff = [((_o.x * c + _o.z * sn) / s) * k, (_o.y / s) * k, ((-_o.x * sn + _o.z * c) / s) * k];
}
const parpa = (t, tb) => (t > tb && t < tb + 0.16 ? 1 - Math.sin(((t - tb) / 0.16) * Math.PI) : 1);
// EL GESTO: baja la cabeza, apoya la pastilla en `pil` (tac en u = 0), la levanta y mira a cámara. u = segundos desde el tac
function apoyar(p, u, pil) {
  const d = eio(sg(u, -BAJA, -0.05)) * (1 - eio(sg(u, 0.08, 0.38))), g = p.giro || 0;
  p.echado = 0.8 * d; p.cola = 0; p.masca = 0; p.jadeo = 0; p.labio = 0.75 * sg(u, -BAJA - 0.12, -BAJA + 0.05) * (1 - sg(u, 0.1, 0.25));
  const a = eio(sg(u, 0.14, 0.42));
  p.cabeza = { giro: lerp(0, 0.0, a), asiente: lerp(0.04, 0.5, d), ladea: 0.0 + 0.1 * eio(sg(u, 0.42, 0.7)) }; p.ojos = { x: 0, y: lerp(lerp(0, -0.8, sg(u, -BAJA, -0.2)), 0.08, a), abiertos: 1 }; p.orejas = lerp(0.6, 0.95, a); p.cejas = lerp(0.2, 0.85, a);
  if (d > 0.001) narizA(p, V3(pil.x - Math.sin(g) * 0.035, pil.y + 0.098, pil.z - Math.cos(g) * 0.035), d);
  return p;
}
function poseCoco(t) {
  const pa = planoActual, sala = ["P1", "P1g", "P2", "P2j", "Q2c", "Q3b", "Q3m"].includes(pa);
  const p = { ...(sala ? CL : CM), giro: 0, sentado: 1, cola: 0.7, colaAlta: 0.8, orejas: 0.8, cejas: 0.2, jadeo: 0, ojos: { x: 0, y: 0, abiertos: 1 }, cabeza: { giro: 0, asiente: 0.02, ladea: 0.05 }, venda: t < P2 || sala || pa === "Q1" || pa === "Q1m", t };
  if (pa === "P1") {
    if (t < T.baja) { const k = 1 - sg(t, T.i1 + 0.75, T.baja - 0.02); p.masca = k; p.cola = 0.9; p.ojos = { x: 0.1, y: 0.1, abiertos: lerp(1, 0.72, 0.5 + 0.5 * Math.sin(t * 7.5)) }; p.cabeza = { giro: -0.05, asiente: 0.03 * Math.sin(t * 15), ladea: 0.07 * Math.sin(t * 7) }; p.cejas = 0.5; const l = sg(t, T.baja - 0.34, T.baja - 0.02); if (l > 0 && l < 1) { p.masca = 0; p.lame = lerp(-1, 1, eio(l)); p.lameK = Math.sin(l * Math.PI) ** 0.5; } }
    if (t >= T.baja - 0.12) { const m = p.lame; apoyar(p, t - T.tac1, PILA); if (m !== undefined && t < T.baja) { p.lame = m; p.labio = 0; } }
    if (LIMPIO && t > T.tac1) { p.ojos = { x: 0, y: 0.15, abiertos: 1 }; p.cabeza.asiente = 0.08; p.orejas = 0.95; p.cejas = 0.8; p.lame = 0.45; p.lameK = 1; p.labio = 0; }   // solo la portada: se relame a cámara
  } else if (pa === "Q2c") { if (t < T.bajab + 0.001) p.lame = null; apoyar(p, t - T.tac4, PILA); }
  else if (pa === "P1g") { p.cola = 0.35; p.orejas = 0.9; p.cejas = 0.6; const k = eio(sg(t, T.g2 + 0.3, T.g2 + 0.6)); p.cabeza = { giro: lerp(0, -0.12, k), asiente: 0, ladea: lerp(0.1, 0.14, k) }; p.ojos = { x: lerp(0, -0.5, k), y: 0.08, abiertos: parpa(t, T.g2 + 1.0) }; }
  else if (pa === "P2" || pa === "P2j") {
    const tr = pa === "P2" ? T.trag1 : T.trag2, k = sg(t, tr - 0.02, tr + 0.04), v = eio(sg(t, tr + 0.42, tr + 0.72));
    p.cabeza = { giro: lerp(-0.42, lerp(-0.05, 0.62, v), eio(sg(t, tr, tr + 0.25))), asiente: lerp(0.08, lerp(0, -0.1, v), k), ladea: 0.06 }; p.bostezo = 0.41 * sg(t, tr - 0.2, tr - 0.1) * (1 - k); p.masca = k * (1 - 0.85 * v); p.cola = lerp(0.9, 0.2, v); p.ojos = { x: lerp(-0.6 * (1 - k), 0.95, v), y: 0.2 * v, abiertos: 1 }; p.cejas = lerp(0.3, 0.9, v); p.orejas = lerp(0.85, 0.6, v);   // disimula: mira para otro lado con el cachete lleno
  } else if (pa === "P2s" || pa === "P2t") {
    const i = pa === "P2s" ? 0 : 6, q = lugar(i), T0 = pa === "P2s" ? T.tac2 : T.tac3; p.x = q.x; p.y = 0; p.z = q.z + 0.53; p.giro = Math.PI; apoyar(p, t - T0, q);
    if (pa === "P2t") { const k = eio(sg(t, T0 + 0.42, T0 + 0.6)); p.lame = null; p.cejas = lerp(p.cejas, 0.4, k); p.ojos.x = 0; }
  } else if (pa === "Q3m") { p.cabeza = { giro: -0.45, asiente: 0.35, ladea: 0.08 }; p.ojos = { x: -0.7, y: -0.8, abiertos: 1 }; p.jadeo = 0.5; p.cola = 1; p.cejas = 0.7;
  } else if (pa === "Q3b") {
    let o = 0; for (const b of T.bo) o = Math.max(o, sg(t, b - 0.18, b - 0.06) * (1 - sg(t, b - 0.02, b + 0.05))); const n = T.bo.filter((b) => t >= b).length; p.cabeza = { giro: -0.3 + 0.12 * (n ? Math.sin((t - T.bo[n - 1]) * 14) * Math.exp(-(t - T.bo[n - 1]) * 7) : 0), asiente: 0.06 - 0.16 * o, ladea: 0.05 }; p.bostezo = 0.41 * o; p.masca = n && !o ? 0.9 : 0; p.cola = 1; p.ojos = { x: -0.5, y: -0.1, abiertos: 1 }; p.cejas = 0.7; p.orejas = 0.95;
  } else if (pa === "P4b") { p.panza = 1; p.cola = 0.3; }
  else if (pa === "P4" || pa === "P4q" || pa === "P4i" || pa === "P4c") {
    p.panza = 1; p.cola = 0.4; p.orejas = 0.8;
    if (pa === "P4") { p.cabeza = { giro: -0.12, asiente: 0, ladea: 0.05 }; p.ojos = { x: -0.5, y: 0.1, abiertos: 1 }; }
    if (pa === "P4q") { p.cola = 0; p.cabeza = { giro: 0.0, asiente: 0, ladea: 0.05 }; p.ojos = { x: 0.0, y: 0.05, abiertos: parpa(t, T.i7 + 0.5) }; p.cejas = 0.6; }
    if (pa === "P4c") { const k = eio(sg(t, T.tic - 0.06, T.tic + 0.12)), z = eio(sg(t, T.tic + 0.36, T.tic + 0.5)); p.cola = 0; p.orejas = lerp(0.95, 0.5, k); p.cejas = lerp(0.5, 1, k); p.cabeza = { giro: 0, asiente: lerp(0.0, 0.16, k * (1 - 0.6 * z)), ladea: 0 }; p.ojos = { x: lerp(0.6 * sg(t, T.p4c + 0.1, T.p4c + 0.25), 0.1, k) * (1 - z), y: lerp(0.1, -0.9, k) * (1 - z), abiertos: 1 }; }
    if (pa === "P4i") { p.cola = 0; p.orejas = 0.45; p.cejas = 0.9; const k = eio(sg(t, T.i9 + 0.3, T.i9 + 0.55)); p.cabeza = { giro: 0.45 * k, asiente: lerp(0.12, -0.08, k), ladea: 0 }; p.ojos = { x: 0.9 * k, y: lerp(-0.8, 0.3, k), abiertos: 1 }; }   // mira para otro lado
  } else if (pa === "Q1" || pa === "Q1m") { p.jadeo = 0.6; p.cabeza = { giro: -0.05, asiente: 0, ladea: 0.1 }; }
  else if (pa === "Q4") {
    const n = eio(sg(t, T.nada + 0.06, T.nada + 0.22)) * (1 - eio(sg(t, T.pata, T.pata + 0.2))), u = eio(sg(t, T.pata + 0.02, T.pata + 0.3)); p.cola = n > 0.5 ? 0 : 0.9; p.cabeza = { giro: 0, asiente: 0.22 * n, ladea: 0.12 * u }; p.ojos = { x: 0, y: -0.9 * n, abiertos: 1 }; p.jadeo = 0.7 * sg(t, T.pata + 0.1, T.pata + 0.3); p.pata = u; p.pataA = [-0.2, 0.5, 0.52]; p.cejas = 0.3 + 0.4 * n; { const r = eio(sg(t, T.i16 + 0.9, T.i16 + 1.1)); p.ojos.x = 0.95 * r; p.ojos.y -= 0.5 * r; p.cabeza.giro = 0.22 * r; }   // al final relojea el refuerzo
  } else if (pa === "Q5i") { p.x = KC + 0.1; p.cola = 0; p.cabeza = { giro: 0.58, asiente: -0.12, ladea: 0 }; p.ojos = { x: 0.9, y: 0.4, abiertos: 1 }; p.cejas = 0.8; p.orejas = 0.6; }
  else if (pa === "Q5k") {
    const k = eio(sg(t, T.q5k + 0.06, T.q5k + 0.3)); p.cola = 0.25; p.cabeza = { giro: lerp(0.7, 0, k), asiente: lerp(-0.1, 0.0, k), ladea: 0.12 * k }; p.ojos = { x: lerp(0.8, 0, k), y: 0.06, abiertos: 1 }; p.cejas = 0.7; p.orejas = 0.95;
    const l = sg(t, T.q5k + 0.36, T.q5k + 1.15), l2 = sg(t, T.q5k + 1.35, T.q5k + 1.95); const q = l < 1 ? l : l2; if (q > 0 && q < 1) { const s = l < 1 ? 1 : -1; p.lame = s * lerp(-1, 1, eio(q)); p.lameK = Math.min(1, 1.6 * Math.sin(q * Math.PI)); p.ojos.abiertos = 1 - 0.35 * Math.sin(q * Math.PI); }
  } else if (pa === "C") { p.x = KC + 0.24; p.z = -0.62; p.giro = -0.12; p.cola = 0.9; p.jadeo = 0.6; p.cabeza = { giro: 0.02, asiente: 0, ladea: 0.1 }; p.ojos.abiertos = parpa(t, T.c + 1.4); }
  return p;
}
// =====================================================================================================
// RENDER
// =====================================================================================================
function luces(x0, alReves) {
  const sala = x0 === KL; cielo.color.set(0xfffdf4); cielo.groundColor.set(0x8f8d80); cielo.intensity = 1.85; relleno.intensity = 0.8; sol.intensity = sala ? 2.3 : 2.0; sol.color.set(0xfff3dd);
  const z = alReves ? -1 : 1, zc = alReves ? SI.fondo - 0.8 : -0.2; sol.position.set(x0 - 2.4, 5.6, zc + z * 3.4); sol.target.position.set(x0 + 0.1, 0.6, zc); relleno.position.set(x0 + 1.5, 2.6, zc + 8 * z); relleno.target.position.set(x0, 1.2, zc); rim.position.set(x0 - 3, 5, zc - 8 * z); rim.target.position.set(x0, 1, zc);
  for (const l of [sol, relleno, rim]) l.target.updateMatrixWorld();
}
scene.add(rim.target);
// la que cae del hocico en P4c: parte de la barbita, rebota dos veces en el acero y queda
const BARBA = V3(0.142, -0.05, 0.1), BARBA0 = V3(0.095, -0.035, 0.07)   // la pastilla estaba adentro del pelo del cachete: asoma recién en la pausa
const alza = (a) => PR * Math.abs(Math.sin(a)) + (PH / 2) * (Math.abs(Math.cos(a)) - Math.cos(a));   // para que el disco girado apoye en el acero sin hundirse
const _w = new THREE.Vector3();
function pastillaCae(t) {
  coco.raiz.updateMatrixWorld(true); const a = coco.hk.localToWorld(BARBA0.clone().lerp(BARBA, eio(sg(t, T.p4c + 0.1, T.p4c + 0.36)))), b = PMESA, D = T.tic - T.cae;
  if (t < T.cae) return { p: a, r: [0.9, 0.35, 0.25], k: 0 };
  if (t < T.tic) { const u = (t - T.cae) / D; return { p: V3(lerp(a.x, b.x - 0.05, u), lerp(a.y, b.y + alza(3.1), u * u), lerp(a.z, b.z - 0.02, Math.min(1, u * 1.6))), r: [0.9 + u * 2.2, 0.35, 0.25 + u], k: 1 }; }
  const v = t - T.tic; for (const [t0, d, h, x0, x1] of [[0, 0.2, 0.05, -0.05, -0.018], [0.2, 0.11, 0.016, -0.018, 0]]) if (v < t0 + d) { const u = (v - t0) / d; return { p: V3(b.x + lerp(x0, x1, u), b.y + h * 4 * u * (1 - u) + alza(3.1 + 3.18 * sg(v, 0, 0.31)), b.z - 0.02 * (1 - sg(v, 0, 0.3))), r: [3.1 + 3.18 * sg(v, 0, 0.31), 0.6 * sg(v, 0, 0.31), 0.5 * (1 - sg(v, 0, 0.31))], k: 1 }; }
  return { p: b.clone(), r: [0, 0.6, 0], k: 1 };
}
// algo que va de la mano a la boca: por debajo de la nariz, y se achica adentro
function alaBoca(o, desde, u, esc) { o.position.copy(desde); o.scale.setScalar(esc); if (u <= 0) return; const w = coco.hoc.localToWorld(V3(0, -0.062, lerp(0.15, 0.06, sg(u, 0.7, 1)))); o.position.lerp(w, eio(Math.min(1, u / 0.85))); o.position.y -= 0.05 * Math.sin(u * Math.PI); o.position.z += 0.13 * Math.sin(Math.min(1, u / 0.8) * Math.PI); o.scale.setScalar(esc * (1 - 0.6 * sg(u, 0.72, 1))); }
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0]; const pa = planoActual, ins = pl[2] === null, p2 = t >= P2;
  const esta = (...l) => l.includes(pa), madre = esta("P1", "P1g", "P2", "P2j", "Q2c", "Q3b", "Q3m"), contra = esta("P2s", "P2t", "P4s", "Q3s"), recep = esta("P3", "Q3i"), cons = !madre && !contra && !recep && !ins;
  luces(madre || contra ? KL : cons ? KC : 0, contra); dibujarInterfaz(t);
  // ---- dónde y quién ----
  REC.visible = MOSTR.visible = recep; CON.visible = cons; BAL.visible = cons && !esta("P4c", "Q5k", "Q5i", "Q1m", "Q1i", "C") && !(pa === "Q4" && t >= T.rq4); LIV.visible = madre || contra; LIVB.visible = madre; LIVF.visible = contra;
  const V = { gerardo: esta("P1", "P1g", "P2", "P2j", "Q2c", "Q3b", "Q3m", "Q3s", "P4", "P4q", "P4g", "P4i", "P4h", "Q1", "Q1m", "Q4"), bruno: esta("P3", "Q5"), ines: esta("P4", "P4q", "P4i", "Q1", "Q1i", "Q3i", "Q4", "Q5i", "C"), coco: !recep && !ins && !esta("P4g", "P4h", "Q1m", "Q1i", "P4s", "Q3s", "Q5") };
  gerardo.raiz.visible = V.gerardo; bruno.raiz.visible = V.bruno; ines.raiz.visible = V.ines; coco.raiz.visible = V.coco;
  TEL.visible = recep; TABM.visible = esta("Q1", "Q1i"); CELG.visible = madre && !LIMPIO;
  if (V.gerardo) gerardo.poner(poseGerardo(t));
  if (V.bruno) bruno.poner(poseBruno(t));
  if (V.ines) ines.poner(poseInes(t));
  if (V.coco) ponerPerro(coco, poseCoco(t));
  if (recep) enOreja(TEL, pa === "P3" ? bruno : ines);
  if (TABM.visible) { const a = manoMundo(ines, "I", _a).clone(), b = manoMundo(ines, "D", _b), m = a.add(b).multiplyScalar(0.5); TABM.position.copy(m).add(V3(0.02, 0.07, 0.05)); ines.cuerpo.getWorldQuaternion(_qh); TABM.quaternion.copy(_qh); TABM.rotateY(Math.PI); TABM.rotateX(0.5); }
  if (CELG.visible) { enMano(CELG, gerardo, "D", 0.75, 0.05); }
  // ---- la comida ----
  JAM.visible = pa === "P1" && t < T.i1 + 0.6; if (JAM.visible) { const k = 1 - eio(sg(t, 0.12, T.i1 + 0.62)); JAM.scale.setScalar(Math.max(0.3, k)); JAM.position.set(0, -0.014 + 0.012 * (1 - k) - 0.004 * Math.sin(t * 15), lerp(0.05, 0.104, k)); JAM.rotation.set(-0.28, 0, 0.05 * Math.sin(t * 15)); }   // entra a la boca, achicándose, y se apaga adentro
  const mano = V.gerardo && madre ? manoMundo(gerardo, "I", COMIDA).clone().add(V3(0.055, 0.045, 0.03)) : null;
  for (const [o, pl2, tr] of [[QUE, "P2", T.trag1], [POL, "P2j", T.trag2]]) { o.visible = pa === pl2 && t < tr; if (o.visible) { const u = eio(sg(t, tr - 0.15, tr)); alaBoca(o, mano.clone().add(V3(0, 0.035, 0.03)), u, 1); o.rotation.set(0.3, 0.5, 0.15); } }
  // las tres bolitas (la del medio ya lleva la pastilla adentro): las que faltan esperan en la palma; cada una vuela a la boca, por debajo de la nariz
  BOL.forEach((b, i) => {
    if (pa === "Q3m") { b.visible = true; b.scale.setScalar(0.062); b.position.set(PLA.position.x + (i - 1) * 0.118, 0.066, PLA.position.z); if (i === 1) { const q = sg(t, T.mete - 0.1, T.mete) * (1 - sg(t, T.mete + 0.06, T.mete + 0.22)), z = Math.sin(sg(t, T.mete + 0.18, T.mete + 0.42) * Math.PI); b.scale.set(0.062 * (1.04 + 0.2 * q), 0.062 * (1.04 - 0.24 * q + 0.14 * z), 0.062 * (1.04 + 0.2 * q)); b.position.y -= 0.012 * q; } return; }
    b.visible = pa === "Q3b" && t < T.bo[i]; if (!b.visible) return; const n = T.bo.filter((a) => t >= a - VUELO).length, k = Math.max(0, i - n), u = sg(t, T.bo[i] - VUELO, T.bo[i]);
    alaBoca(b, mano.clone().add(V3([0, 0.07, -0.055][k], 0.035 + (k > 0 ? 0 : 0.012), [0.04, -0.01, 0.0][k])), u, 0.05); b.rotation.x = i + u * 4; });
  PLA.visible = pa === "Q3m";
  // ---- la pastilla ----
  PAS.visible = false; let sp = null;
  const enBoca = (u, pil, antes) => {   // u = segundos desde el tac
    if (u < antes) return; PAS.visible = true; if (u >= 0) { PAS.position.copy(pil); PAS.rotation.set(0, 0.55, 0); PAS.scale.setScalar(1 + 0.12 * Math.sin(sg(u, 0, 0.16) * Math.PI)); sp = pil; return; }
    coco.raiz.updateMatrixWorld(true); coco.hoc.getWorldQuaternion(_q); const s = sg(u, antes, antes + 0.16); PAS.position.copy(coco.hoc.localToWorld(V3(0, -0.062, lerp(0.055, 0.106, s)))); PAS.quaternion.copy(_q); PAS.scale.setScalar(1); const k = eio(sg(u, -0.13, 0)); PAS.position.lerp(pil, k); PAS.quaternion.slerp(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.55, 0)), k); };
  if (pa === "P1") enBoca(t - T.tac1, PILA, -BAJA - 0.06); else if (pa === "Q2c") enBoca(t - T.tac4, PILA, -BAJA - 0.02); else if (pa === "P1g") enBoca(1, PILA, 0);
  else if (pa === "P2s") enBoca(t - T.tac2, lugar(0), -9); else if (pa === "P2t") enBoca(t - T.tac3, lugar(6), -9);
  else if (esta("P4c", "P4i")) { const q = pastillaCae(pa === "P4i" ? T.tic + 1 : pa === "P4c" ? t : 0); PAS.visible = true; PAS.position.copy(q.p); if (q.k === 0) { coco.hk.getWorldQuaternion(_q); PAS.quaternion.copy(_q); PAS.rotateZ(-1.0); PAS.rotateX(0.5); } else PAS.rotation.set(...q.r); PAS.scale.setScalar(1); if (t > T.tic - 0.025 && pa !== "P4" && pa !== "P4q") sp = PMESA; }
  if (pa === "Q3m") {   // la MISMA pastilla escupida, en la mano de Gerardo: entra en la bolita del medio y la bolita se cierra
    PAS.visible = t < T.mete + 0.08; const m = manoMundo(gerardo, "I", _a), h = sg(t, T.mete, T.mete + 0.08); PAS.position.set(BOL[1].position.x, Math.max(0.1, m.y - 0.045) - 0.045 * h, BOL[1].position.z + lerp(0.034, 0.012, h)); PAS.rotation.set(0.85, 0, 0.0); PAS.rotateY(0.5); PAS.scale.setScalar(0.92); }
  if (pa === "P1" || pa === "Q2c") sp = PAS.visible && t > (pa === "P1" ? T.tac1 : T.tac4) - 0.1 ? PILA : null;
  SOMB.pas.visible = !!sp; if (sp) { SOMB.pas.position.set(sp.x + 0.014, sp.y + 0.0006, sp.z + 0.004); SOMB.pas.scale.set(0.2, 0.17, 1); }
  const nf = pa === "P2t" ? 6 : pa === "P4s" ? 13 : 0; FILA.forEach((f, i) => { f.visible = i < nf; SFILA[i].visible = i < nf; });
  // ---- el refuerzo y la banqueta ----
  SERV.visible = esta("Q4", "Q5i"); REF.g.visible = esta("Q4", "Q5");
  if (pa === "Q4") { REF.abrir(0); REF.g.position.set(SERV.position.x, MESA.alto + 0.052, SERV.position.z); REF.g.rotation.set(0, 0.3, 0); REF.g.scale.setScalar(0.92); }
  if (pa === "Q5") { REF.abrir(1); const a = manoMundo(bruno, "I", _a).clone(), b = manoMundo(bruno, "D", _b); a.add(b).multiplyScalar(0.5); REF.g.position.copy(a).add(V3(-0.02, 0.05, 0.05)); REF.g.rotation.set(0.75, -0.32, 0); }
  // ---- sombras de contacto ----
  { const c = SOMB.coco; c.visible = V.coco; const e = coco.raiz; c.position.set(e.position.x, e.position.y + 0.0015, e.position.z + (contra ? -0.02 : 0.02)); c.scale.set(cons ? 0.5 : 0.6, cons ? 0.62 : 0.85, 1); const g = SOMB.ger; g.visible = V.gerardo && madre; g.position.set(GL_.x, 0.0014, GL_.z + 0.12); g.scale.set(0.8, 0.8, 1); SOMB.ref.visible = false; }
  // ---- cámara ----
  if (!ins) { if (esta("P1", "Q2c", "P4s")) pl[2].suave = true; ponerCam(catmull(pl[2], t), t); }
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  // ---- insertos ----
  const INS = { Q1t: INS_I, Q2: INS_W, Q2p: INS_W, Q3: INS_T }[pa];
  for (const I of INSERTOS) I.g.visible = I === INS;
  if (INS) { ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t); camera.updateMatrixWorld(true); const esc = lerp(1.0, 1.03, eo(sg(t, pl[1], pl[1] + 1.4))); INS.g.position.set(0, 0, -1); INS.g.scale.setScalar(halfK() * PXK * esc * (INS === INS_W ? 1.06 : 1.06)); }
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- tarjetas ----
  AVISOS.length = 0; for (const k in GL) GL[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) tarjetas(t);
  renderer.render(scene, camera);
}
function tarjetas(t) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const pa = planoActual, X = 540, Y = 340;
  const habla = (g, per, t0, dx = 0, dy = 0) => { if (t >= t0) hablar(g, per, ent(t0), 1, dx, dy); };
  const elTac = (t0, pil, g = GL.tac, dx = 250, dy = -40) => { if (t >= t0) { const [x, y] = enPantalla(pil); ponerGlobo(g, x + dx, y + dy, ent(t0), null, 2); } };
  if (pa === "P1") { if (t < T.tac1 - 0.3) { ponerGlobo(GL.h1, X, 1570, 1, null); if (t >= T.i1) ponerGlobo(GL.i1, 380, 1370, ent(T.i1), objPx(CELG), 1); } elTac(T.tac1, PILA); }
  if (pa === "P1g") habla(GL.g2, gerardo, T.g2);
  if (pa === "P2") habla(GL.g4, gerardo, T.g4);
  if (pa === "P2j") { ponerGlobo(GL.hj, X, 1570, 1, null); habla(GL.g4, gerardo, T.g4b); }
  if (pa === "P2s") elTac(T.tac2, lugar(0), GL.tac, 0, 190);
  if (pa === "P2t") { ponerGlobo(GL.hj, X, Y, 1, null); elTac(T.tac3, lugar(6), GL.tac, 0, 190); }
  if (pa === "P3") { habla(GL.b5, bruno, T.b5); if (t >= T.m1) ponerGlobo(GL.m1, 60, 1085, ent(T.m1), null, 1); if (t >= T.m2) ponerGlobo(GL.m2, 1040, 1205, ent(T.m2), null, 1); if (t >= T.m3) ponerGlobo(GL.m3, 60, 1325, ent(T.m3), null, 1); if (t >= T.rp3) ponerGlobo(GL.rp3, X, 1575, ent(T.rp3), null, 2); }
  if (pa === "P4") { ponerGlobo(GL.hs, X, Y, 1, null); habla(GL.i6a, ines, T.i6a); }
  if (pa === "P4b") { if (t >= T.i6b) ponerGlobo(GL.i6b, 420, 380, ent(T.i6b), [30, 640], 1); }
  if (pa === "P4q") habla(GL.i7, ines, T.i7);
  if (pa === "P4g") habla(GL.g8, gerardo, T.g8);
  if (pa === "P4c") { elTac(T.tic, PMESA, GL.tic, -225, 0); elTac(T.tic + 0.2, PMESA, GL.tic2, 60, -300); }
  if (pa === "P4i") habla(GL.i9, ines, T.i9);
  if (pa === "P4h") habla(GL.g10, gerardo, T.g10);
  if (pa === "P4s") { const n = T.ren.filter((a) => t >= a).length; if (n) { const G = [GL.plata1, GL.plata2, GL.plata][n - 1]; renglonesEn(G, REN_P.slice(0, REN_N[n - 1]), n); const h = G.userData.H; ponerGlobo(G, X, 295 + h / 2, n === 1 ? ent(T.ren[0]) : 1 + 0.05 * Math.sin(sg(t, T.ren[n - 1], T.ren[n - 1] + 0.2) * Math.PI), null, 2); } }
  if (pa === "Q1") ponerGlobo(GL.hc, X, Y, 1, null);
  if (pa === "Q1m") { habla(GL.g12, gerardo, T.g12); }
  if (pa === "Q1i") habla(GL.i13, ines, T.i13);
  if (pa === "Q2c") { if (t < T.tac4 - 0.3) ponerGlobo(GL.h1c, X, 1570, 1, null); elTac(T.tac4, PILA); }
  if (pa === "Q3i") habla(GL.i15a, ines, T.i15a);
  if (pa === "Q3m") { ponerGlobo(GL.i15b, X, 1530, ent(T.i15b), null, 1); ponerGlobo(GL.rq3, X, 335, ent(T.q3m + 0.1), null, 2); }
  if (pa === "Q3b") ponerGlobo(GL.rq3, X, 335, 1, null, 2);
  if (pa === "Q3s") { if (t >= T.g4c) ponerGlobo(GL.g4c, X, 640, ent(T.g4c), bocaPx(gerardo).map((v, i) => v + i * 30), 1); if (t >= T.cont) { contador(1 + Math.round(13 * sg(t, T.cont + 0.1, T.cont + 0.74))); ponerGlobo(GL.cont, X, 1500, t < T.cont + 0.74 ? ent(T.cont) : 1 + 0.06 * Math.sin(sg(t, T.cont + 0.74, T.cont + 0.94) * Math.PI), null, 2); } }
  if (pa === "Q4") { if (t < T.g8b - 0.05) { ponerGlobo(GL.hs, X, Y, 1, null); habla(GL.i7, ines, T.i7b); } else if (t < T.pata) { if (t < T.nada + 0.06) habla(GL.g8, gerardo, T.g8b); } else { habla(GL.i16, ines, T.i16); if (t >= T.rq4) { const n = t < T.rq4 + 0.45 ? 0 : 1; renglonesEn(GL.rq4, [["Consultas repetidas en el mes:", 56, 50, "#efeee5"], [n ? "9      2" : "9", 160, 164, "#5ce611"]], n, n ? flecha : null); ponerGlobo(GL.rq4, X, 1520, n ? 1 + 0.06 * Math.sin(sg(t, T.rq4 + 0.45, T.rq4 + 0.65) * Math.PI) : ent(T.rq4), null, 2); } } }
  if (pa === "Q5") habla(GL.b17, bruno, T.b17);
  if (pa === "Q5i") habla(GL.i18, ines, T.i18);
  if (pa === "Q5k") { if (t >= T.g2b) ponerGlobo(GL.g2b, X, 1530, ent(T.g2b), null, 1); }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice() }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
