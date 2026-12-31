import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, CARA, BRAZOS, MARCA, PIEL, PELO, poseEn, pegarACamara, crearCelular, crearTablet, crearMate, crearReloj, crearLapicera } from "./personajes.js";
import { crearPerro, PERROS } from "./perro.js";
import { crearVaca } from "./vaca.js";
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
let PROY = null;   // en la videollamada partida: [cámara, y donde empieza su mitad]
function enPantalla(v) { if (PROY) { _v.copy(v).project(PROY[0]); return [(_v.x + 1) * 540, PROY[1] + (1 - _v.y) * 480]; } _v.copy(v).project(camera); return [(_v.x + 1) * 540, (1 - _v.y) * 960]; }
const bocaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.181, 0.3))); };
const objPx = (o, local = V3(0, 0, 0)) => { o.updateMatrixWorld(true); return enPantalla(o.localToWorld(local.clone())); };
// (r4) REGLA DE BURBUJAS (todas): la burbuja va arriba del que habla, con su borde de abajo ~100 px sobre la coronilla
// (≥ 40 px de aire) y la cola termina en el pelo, nunca en la cara. Si no entra (o el que habla queda cortado por el
// borde), se anota en AVISOS (prev.mjs lo imprime): ahí hay que abrir la cámara de ese plano.
const AVISOS = [];
const coronillaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.6, 0))); };
function hablar(g, per, s, orden = 1, dx = 0, dy = 0, largo = false) {   // largo: la cola se estira hasta el pelo (burbujas subidas a la pared)
  const [hx, hy] = coronillaPx(per), [mx, my] = bocaPx(per);
  const { W: Wg, H } = g.userData;
  const cy = hy - 100 - H / 2 + dy;
  if (cy - H / 2 < 205) AVISOS.push(`burbuja de ${per.cfg.nombre} no entra: arriba en ${Math.round(cy - H / 2)} px`);
  if (mx < 70 || mx > 1010 || hy < 0 || my > 1850) AVISOS.push(`${per.cfg.nombre} cortado/afuera mientras habla: boca ${Math.round(mx)},${Math.round(my)}`);

  const cf = Math.max(cy, H / 2 + (PROY ? PROY[1] + (PROY[1] ? 95 : 290) : 290)); ponerGlobo(g, hx + dx, cf, s, [hx, Math.max(hy + 6, cf + H / 2 + 52)], orden); if (largo) { const c = g.userData.cola, kx = hx - (540 + (g.position.x / g.scale.x) * PXK * s + c.position.x * PXK), ky = hy + 6 - (cf + H / 2); c.rotation.z = Math.atan2(kx, ky); c.scale.y = Math.max(1, Math.hypot(kx, ky) / 96); }   // si no entra arriba, la cola igual baja hasta la frente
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
// "VETERINARIA INÉS": LA RECEPCIÓN (x = 0). El mostrador a lo largo de x (Inés del lado +z, los clientes del lado -z). La puerta, abierta, en la
// pared del fondo (z = ZF), a la derecha; más allá del mostrador, contra la pared derecha, espera Graciela. Pared crema, zócalo y piso navy claro.
// EL CONSULTORIO (x = CX) y EL LIVING de Gerardo (x = KL): las dos mitades de la videollamada. Solo se dibuja lo que se ve.
// =====================================================================================================
const PARED = 0xefe0bd, CX = 30, KL = 50;
M.pared2 = mat(PARED, 0.92, { emissive: PARED, emissiveIntensity: 0.06 }); M.cr = mat(C.cr, 0.75, { emissive: 0xefeee5, emissiveIntensity: 0.1 }); M.zoc = mat(0x2c4a7c, 0.85);
const ZF = -2.4, ZD = 2.7, XI = -3.4, XD = 3.25;
const PUE = { x0: 0.86, x1: 2.1, y1: 2.24 }; PUE.cx = (PUE.x0 + PUE.x1) / 2;
const VEN = { x0: -0.55, x1: 0.42, y0: 0.95, y1: 2.05 };
const MOS = { x0: -0.35, x1: 1.02, z: 0, d: 0.46, alto: 0.92 };
const posterT = lienzo(400, 520, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.strokeStyle = "#efeee5"; x.lineWidth = 12; x.strokeRect(24, 24, w - 48, h - 48); x.fillStyle = "#5ce611"; huella(x, w / 2, 215, 1.9); x.fillStyle = "#efeee5"; x.fillRect(60, 420, w - 120, 26); });
function estante(g, x0, x1, z, y, sem = 0) {
  g.add(caja(x1 - x0, 0.04, 0.26, M.navy3, (x0 + x1) / 2, y, z + 0.13, 0.008)); const n = Math.floor((x1 - x0) / 0.33);
  for (let i = 0; i < n; i++) { const k = i + sem, x = x0 + 0.18 + i * 0.33; if (k % 5 === 3) { g.add(mesh(new THREE.SphereGeometry(0.095, 20, 14), k % 2 ? M.g : M.gd, x, y + 0.115, z + 0.13)); continue; } const h = [0.27, 0.2, 0.3, 0.2, 0.24][k % 5]; g.add(caja(0.23, h, 0.16, [M.g, M.navy2, M.edge, M.cr, M.gd][k % 5], x, y + 0.02 + h / 2, z + 0.13, 0.025)); }
}
function banderines(g, x0, x1, z, y) {
  const s = new THREE.Shape(); s.moveTo(-0.11, 0); s.lineTo(0.11, 0); s.lineTo(0, -0.21); s.closePath(); const tg = new THREE.ExtrudeGeometry(s, { depth: 0.008, bevelEnabled: false });
  for (let x = x0, i = 0; x < x1; x += 0.27, i++) g.add(mesh(tg, [M.g, M.navy2, M.gd][i % 3], x, y - 0.06 * Math.sin(((i % 6) / 6) * Math.PI), z));
}
const HP = 3.7;
// un tramo de pared que mira a +z local, con su zócalo
function tramo(g, x0, x1, y0 = 0, y1 = HP, m = M.pared2, zoc = M.zoc) { const w = x1 - x0, cx = (x0 + x1) / 2, p = mesh(new THREE.BoxGeometry(w + 0.02, y1 - y0 + 0.02, 0.16), m, cx, (y0 + y1) / 2, -0.08); p.castShadow = false; g.add(p); if (y0 === 0 && zoc) { const h = Math.min(0.62, y1); g.add(caja(w, h, 0.03, zoc, cx, h / 2, 0.012, 0.004)); if (h > 0.6) g.add(caja(w, 0.035, 0.045, M.g, cx, h + 0.012, 0.014, 0.006)); } }
const muroG = (g, x, z, ry) => { const m = new THREE.Group(); m.position.set(x, 0, z); m.rotation.y = ry; g.add(m); return m; };
const grupo = (x = 0) => { const g = new THREE.Group(); g.position.x = x; scene.add(g); return g; };
const pisoDe = (g, w, d, z, c = 0x4a6a9e) => { const p = mesh(new THREE.PlaneGeometry(w, d), mat(c, 0.85), 0, 0, z); p.rotation.x = -Math.PI / 2; p.castShadow = false; g.add(p); };
const cerrar = (...L) => { for (const g of L) { sombras(g); fusionar(g); } };
const RECE = grupo(), FONDO = grupo(), DERE = grupo(), FRENTE = grupo(), MOSG = grupo(), CALLE = grupo(), MARCO = grupo(); MARCO.position.z = ZF;   // MARCO: el de la puerta, que se sacude con el TOC
{
  pisoDe(RECE, 9, 5.12, 0.15);
  // la pared del fondo: ventana, puerta
  { const m = muroG(FONDO, 0, ZF, 0); // una sola pieza con los dos huecos: sin costuras a la vista
    const sh = new THREE.Shape(); sh.moveTo(XI, 0); const h_ = 0.04; sh.lineTo(PUE.x0 - h_, 0); sh.lineTo(PUE.x0 - h_, PUE.y1 + h_); sh.lineTo(PUE.x1 + h_, PUE.y1 + h_); sh.lineTo(PUE.x1 + h_, 0);   // (r2) los huecos, más grandes que el marco por dentro: el canto de la pared coincidía con el del marco y titilaba
     sh.lineTo(XD + 0.1, 0); sh.lineTo(XD + 0.1, HP); sh.lineTo(XI, HP); sh.closePath(); const hu = new THREE.Path(); hu.moveTo(VEN.x0 - h_, VEN.y0 - h_); hu.lineTo(VEN.x1 + h_, VEN.y0 - h_); hu.lineTo(VEN.x1 + h_, VEN.y1 + h_); hu.lineTo(VEN.x0 - h_, VEN.y1 + h_); hu.closePath(); sh.holes.push(hu);
    m.add(mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.16, bevelEnabled: false }), M.pared2, 0, 0, -0.16)); const zo = (a, b) => { m.add(caja(b - a, 0.62, 0.03, M.zoc, (a + b) / 2, 0.31, 0.012, 0.004)); m.add(caja(b - a, 0.035, 0.045, M.g, (a + b) / 2, 0.632, 0.014, 0.006)); }; zo(XI, PUE.x0 - 0.05); zo(PUE.x1 + 0.05, XD + 0.1); m.add(caja(PUE.x1 - PUE.x0 + 0.1, 0.05, 0.42, M.navy2, PUE.cx, -0.018, -0.1, 0.006));
    const mar = (m, x0, x1, y0, y1, a) => { for (const x of [x0 - a / 2, x1 + a / 2]) m.add(caja(a, y1 - y0 + a, 0.26, M.navy2, x, (y0 + y1 + a) / 2, -0.08, 0.012)); m.add(caja(x1 - x0 + 2 * a, a, 0.26, M.navy2, (x0 + x1) / 2, y1 + a / 2, -0.08, 0.012)); if (y0 > 0) m.add(caja(x1 - x0 + 2 * a, a, 0.28, M.navy2, (x0 + x1) / 2, y0 - a / 2, -0.07, 0.012)); };
    mar(m, VEN.x0, VEN.x1, VEN.y0, VEN.y1, 0.07); mar(MARCO, PUE.x0, PUE.x1, 0, PUE.y1, 0.1);
    estante(m, -0.7, 0.62, 0, 2.42, 1); banderines(m, -0.8, 3.2, 0.03, 3.3); }
  // la derecha: el banco, el póster, el estante
  { const m = muroG(DERE, XD, 0, -Math.PI / 2); tramo(m, ZF - 0.1, ZD + 0.1); estante(m, -1.5, 1.6, 0, 2.3, 0); banderines(m, -1.9, 2.2, 0.03, 3.12); }
  { const m = muroG(FRENTE, 0, ZD, Math.PI); tramo(m, -XD - 0.1, -XI); estante(m, -2.5, 2.4, 0, 2.2, 2); banderines(m, -2.8, 2.8, 0.03, 3.05); m.add(caja(0.62, 0.79, 0.02, M.navy, -1.5, 1.5, 0.01, 0.006)); m.add(plano(0.56, 0.73, posterT, -1.5, 1.5, 0.025)); }
  // el mostrador: navy con tapa crema, filete verde del lado del cliente
  const W = MOS.x1 - MOS.x0, cx = (MOS.x0 + MOS.x1) / 2;
  MOSG.add(caja(W + 0.08, 0.055, MOS.d + 0.08, M.cr, cx, MOS.alto - 0.0275, 0, 0.014)); MOSG.add(caja(W, MOS.alto - 0.05, MOS.d, M.navy3, cx, (MOS.alto - 0.05) / 2, 0, 0.012)); MOSG.add(caja(W - 0.06, 0.05, 0.02, M.g, cx, MOS.alto - 0.16, -MOS.d / 2 - 0.004, 0.008)); MOSG.add(caja(0.02, 0.05, MOS.d - 0.06, M.g, MOS.x0 - 0.004, MOS.alto - 0.16, 0, 0.008));
  { const p = plano(0.3, 0.3, lienzo(256, 256, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; huella(x, w / 2, h / 2 + 10, 1.3); }), MOS.x0 - 0.003, 0.52, 0); p.rotation.y = -Math.PI / 2; MOSG.add(p); }
  // la calle: vereda, cordón, asfalto, casas de enfrente, un árbol; día de sol
  const ve = mesh(new THREE.PlaneGeometry(16, 3.0), mat(0xd6d3c6, 0.95), 0, -0.02, ZF - 1.6); ve.rotation.x = -Math.PI / 2; CALLE.add(ve); CALLE.add(caja(16, 0.1, 0.12, M.cr3, 0, -0.05, ZF - 3.1, 0.02));
  const as = mesh(new THREE.PlaneGeometry(16, 5), M.asfalto, 0, -0.1, ZF - 5.6); as.rotation.x = -Math.PI / 2; CALLE.add(as);
  const casa = (x, w, h, m, v) => { CALLE.add(caja(w, h, 0.6, m, x, h / 2 - 0.1, ZF - 8.2, 0.03)); for (const s of [-1, 1]) CALLE.add(caja(w * 0.24, 0.9, 0.06, v, x + s * w * 0.27, h - 1.1, ZF - 7.88, 0.02)); CALLE.add(caja(w * 0.26, 1.5, 0.06, v, x, 0.65, ZF - 7.88, 0.02)); };
  casa(-3.1, 2.4, 2.8, M.cr2, M.navy3); casa(-0.6, 2.3, 3.3, mat(0x8fa4c4, 0.9), M.cr); casa(1.8, 2.3, 2.7, mat(0x7fa06f, 0.9), M.cr); casa(4.2, 2.3, 3.1, mat(0xd9c49a, 0.9), M.navy3);
  CALLE.add(mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.8, 10), mat(0x7a5a3c, 0.9), 0.0, 0.85, ZF - 2.8)); for (const [x, y, r] of [[0.0, 2.2, 0.62], [-0.38, 1.95, 0.44], [0.4, 2.0, 0.46]]) CALLE.add(mesh(new THREE.SphereGeometry(r, 18, 14), M.gd, x, y, ZF - 2.8));
  cerrar(RECE, MARCO, FONDO, DERE, FRENTE, MOSG, CALLE); CALLE.traverse((o) => { if (o.isMesh) o.castShadow = false; });
}
// la hoja de vidrio, abierta hacia la calle; el vidrio de la ventana; la campanita
const vidrioM = new THREE.MeshBasicMaterial({ color: 0xe8f2f8, transparent: true, opacity: 0.16, depthWrite: false, toneMapped: false });
{ const p = new THREE.Mesh(new THREE.PlaneGeometry(VEN.x1 - VEN.x0, VEN.y1 - VEN.y0), vidrioM); p.position.set((VEN.x0 + VEN.x1) / 2, (VEN.y0 + VEN.y1) / 2, ZF - 0.08); p.renderOrder = 5; FONDO.add(p); }
const CAMPA = new THREE.Group(); CAMPA.position.set(PUE.x1 - 0.16, PUE.y1 + 0.02, 0.14); MARCO.add(CAMPA);
{ CAMPA.add(mesh(new THREE.LatheGeometry([[0.0, 0.1], [0.03, 0.098], [0.045, 0.045], [0.066, 0.0], [0.072, -0.008]].map(([r, y]) => new THREE.Vector2(r, y)), 20), mat(0xd8b45a, 0.3, { metalness: 0.5, side: THREE.DoubleSide }), 0, -0.13, 0)); CAMPA.add(mesh(new THREE.SphereGeometry(0.02, 10, 8), M.navy, 0, -0.135, 0)); CAMPA.add(mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.05, 6), M.navy, 0, -0.01, 0)); sombras(CAMPA); }
// ---- el consultorio: pared verde muy clara, la camilla de acero atrás, el escritorio de Inés adelante ----
const CONS = grupo(CX); M.pv = mat(0xcfeebc, 0.92, { emissive: 0xcfeebc, emissiveIntensity: 0.08 });
{
  pisoDe(CONS, 8, 8, 1); const m = muroG(CONS, 0, -1.35, 0); tramo(m, -4, 4, 0, HP, M.pv); estante(m, -1.25, 0.3, 0, 1.78, 1); m.add(caja(0.46, 0.59, 0.02, M.navy, 0.86, 1.72, 0.01, 0.006)); m.add(plano(0.41, 0.54, posterT, 0.86, 1.72, 0.025));
  CONS.add(caja(1.9, 0.05, 0.62, M.cr, 0, 0.75, 0.52, 0.014)); CONS.add(caja(1.8, 0.7, 0.5, M.navy3, 0, 0.36, 0.52, 0.012)); CONS.add(caja(0.5, 0.6, 0.09, M.navy2, 0, 0.92, -0.3, 0.05)); cerrar(CONS);
}
// ---- el living de Gerardo: pared azul apagada, el sillón navy, un almohadón y un cuadro ----
const LIV = grupo(KL);
{
  pisoDe(LIV, 8, 8, 1, 0x3a5688); const m = muroG(LIV, 0, -1.3, 0); tramo(m, -4, 4, 0, HP, mat(0xe3d3b0, 0.92), null);
  const c1 = lienzo(500, 400, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#9fc6dd"; x.fillRect(0, 0, w, 230); x.fillStyle = "#5ce611"; x.beginPath(); x.ellipse(140, 300, 260, 110, 0, 0, 7); x.fill(); x.fillStyle = "#3fa60a"; x.beginPath(); x.ellipse(420, 330, 230, 110, 0, 0, 7); x.fill(); x.fillStyle = "#fffdf0"; x.beginPath(); x.arc(390, 90, 44, 0, 7); x.fill(); });
  m.add(caja(0.7, 0.57, 0.03, M.navy2, -0.62, 1.66, 0.02, 0.01)); m.add(plano(0.63, 0.5, c1, -0.62, 1.66, 0.037));
  const ms = mat(0x1f3254, 0.9), ms2 = mat(0x2f4a78, 0.9); LIV.add(caja(1.9, 0.34, 0.85, ms, 0, 0.23, 0, 0.06)); LIV.add(caja(1.9, 0.78, 0.24, ms, 0, 0.68, -0.36, 0.09)); for (const s of [-1, 1]) { LIV.add(caja(0.22, 0.62, 0.85, ms, s * 0.96, 0.37, 0, 0.08)); LIV.add(caja(0.8, 0.15, 0.62, ms2, s * 0.42, 0.42, 0.08, 0.05)); }
  { const al = caja(0.4, 0.36, 0.13, M.g, 0.58, 0.8, -0.14, 0.06); al.rotation.set(-0.25, -0.2, -0.1); LIV.add(al); }
  { const la = new THREE.Group(); la.position.set(0.78, 0, -0.95); LIV.add(la); la.add(mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.45, 8), M.navy, 0, 0.75, 0)); la.add(mesh(new THREE.CylinderGeometry(0.17, 0.25, 0.32, 24, 1, true), mat(0xf3eedb, 0.9, { side: THREE.DoubleSide, emissive: 0xf3eedb, emissiveIntensity: 0.5 }), 0, 1.6, 0)); }
  cerrar(LIV);
}
// =====================================================================================================
// LOS OBJETOS: la vaca, el papelito del turno, los celulares, la tablet, el mate
// =====================================================================================================
const vaca = crearVaca(); scene.add(vaca.raiz); vaca.raiz.scale.setScalar(1.12);
// ---- el papelito "TURNO 10:00" ----
const PAP = new THREE.Group(); scene.add(PAP);
{ const t = lienzo(560, 440, (x, w, h) => { x.fillStyle = "#fbf6e4"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, 44); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "TURNO", 900, 140, w - 50); x.fillText("TURNO", w / 2, 150); ajustar(x, "10:00", 900, 210, w - 40); x.fillText("10:00", w / 2, 318); });
  PAP.add(caja(0.28, 0.22, 0.004, M.cr, 0, 0, -0.0025, 0.0015)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.278, 0.218), new THREE.MeshStandardMaterial({ map: t, roughness: 0.8, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.22 })); p.castShadow = false; PAP.add(p); }
// ---- los celulares: el de Bruno (Q1, la pantalla de reservar) y el de Walter (Q5, "Jueves, 10:00 ✓") ----
const celB = lienzo(520, 1060, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 74); x.fillText("Consulta", w / 2, 190); x.fillText("corta", w / 2, 276); x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(30, 380, w - 60, 330, 46); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 190); x.fillText("10", w / 2, 510); x.font = F(900, 84); x.fillText("minutos", w / 2, 640); x.fillStyle = "#efeee5"; x.beginPath(); x.roundRect(30, 790, w - 60, 150, 75); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 84); x.fillText("Reservar", w / 2, 868); });
const celW = lienzo(1060, 520, (x, w, h) => { x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 268); ajustar(x, "10:00", 900, 268, 740); x.fillText("10:00", 40, h / 2 + 14); tilde(x, 915, h / 2 + 4, 170, "#0b1220", 46); });   // (r1) acostado: solo la hora, bien grande
const CELB = crearCelular(celB, 0xefeee5, 0.08, 0.162), CELW = crearCelular(celW, 0x0b1220, 0.162, 0.08); CELB.scale.setScalar(1.75); CELW.scale.setScalar(3.4); scene.add(CELB, CELW);
const MATE = crearMate(); scene.add(MATE);
// ---- las sombras de contacto (manchas suaves) ----
const manchaT = lienzo(128, 128, (x, w) => { x.clearRect(0, 0, w, w); const g = x.createRadialGradient(64, 64, 6, 64, 64, 62); g.addColorStop(0, "rgba(3,6,14,0.95)"); g.addColorStop(0.55, "rgba(3,6,14,0.6)"); g.addColorStop(1, "rgba(3,6,14,0)"); x.fillStyle = g; x.fillRect(0, 0, w, w); });
const MANCHAS = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: manchaT, transparent: true, opacity: 0.7, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.renderOrder = 2; scene.add(m); return m; });
// =====================================================================================================
// LOS PERSONAJES Y LOS PERROS
// =====================================================================================================
const PJ = (c, extra = {}) => crearPersonaje({ ...c, dedos: true, parpadeoCada: 999, labioContorno: true, ...extra });
const bruno = PJ(ELENCO.bruno), gerardo = PJ(ELENCO.gerardo, { camisa: 0x365f28, cuello: 0x365f28, cuelloBotones: false }), ines = PJ(ELENCO.ines, { sinFlequillo: true }), walter = PJ(ELENCO.walter, { cuello: null, corbata: null }), graciela = PJ(ELENCO.clienta, { lentesSimples: true });
for (const b of walter.brazos) if (b.puno) { b.puno.visible = true; b.puno.material = M.navy2; }
const TODOS = [bruno, gerardo, ines, walter, graciela];
ines.cabeza.traverse((o) => { if (o.isMesh && o.material?.color?.getHex?.() === 0x5a4636) o.position.y -= 0.03; });
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// el estetoscopio navy de Inés (al cuello)
const ESTET = new THREE.Group(); ines.cuerpo.add(ESTET);
{ const pts = [V3(0.0, 0.24, 0.225), V3(-0.05, 0.31, 0.2), V3(-0.1, 0.44, 0.14), V3(-0.1, 0.53, 0.0), V3(0, 0.55, -0.1), V3(0.1, 0.53, 0.0), V3(0.1, 0.44, 0.14), V3(0.05, 0.31, 0.2), V3(0.0, 0.24, 0.225)];
  ESTET.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.011, 8), M.navy)); const c = mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.016, 20), M.metal, 0.0, 0.225, 0.232); c.rotation.x = Math.PI / 2 - 0.25; ESTET.add(c); }
const COCO_K = 0.74;
const coco = crearPerro({ ...PERROS.cocoPro, escala: COCO_K }), simon = crearPerro({ ...PERROS.simon, escala: 1.4, ojosClaros: true }), mora = crearPerro({ ...PERROS.mora, escala: 0.62 });
simon.hk.children.forEach((o) => { if (o.isMesh && Math.abs(o.position.y - 0.075) < 1e-6 && Math.abs(o.position.z - 0.118) < 1e-6) o.visible = false; });   // (r1) la franja de la frente, afuera (r2): de perfil era una astilla
simon.hk.children.forEach((o) => { if (o.isGroup && Math.abs(Math.abs(o.position.x) - 0.06) < 1e-6 && Math.abs(o.position.y - 0.088) < 0.02 && Math.abs(o.position.z - 0.128) < 1e-6) o.visible = false; });   // las cejas crema, de perfil, eran dos bolitas sueltas
for (const d of [coco, simon, mora]) { scene.add(d.raiz); d.raiz.traverse((o) => { if (o.isMesh) o.receiveShadow = false; }); }
simon.collar.children[0].scale.set(0.94, 1.0, 1.15); simon.collar.children[0].position.z = 0.012;   // el collar pegado al cuello
{ const pe = simon.raiz.children[0].children[0].children[1]; pe.position.set(0, 0.012, 0.402); pe.scale.set(0.1, 0.125, 0.105); }   // (r2) el pecho crema, más afuera: contorno redondo, sin las dos puntas
function ponerPerro(d, p) { d.poner(p); d.panuelo.visible = false; d.curita.visible = false; d.raiz.updateMatrixWorld(true); }
const fotoPerro = (d, y, dist, fondo) => fotoRT(256, 256, (esc) => { ponerPerro(d, { sentado: 1, cola: 0.6, orejas: 0.8, jadeo: 0.5, cejas: 0.4, cabeza: { giro: 0.1, asiente: 0, ladea: 0.1 }, t: 0.3 }); return prestar(esc, d.raiz, V3(0, 0, 0), 0); }, [0, y + 0.05, dist], [0, y, 0], fondo, 30);
const FOTO = { coco: fotoPerro(coco, 0.71 * COCO_K, 1.39 * COCO_K, 0x365f28) };
// ---- (r1) MANOS ABIERTAS: la palma apoyada en una superficie y los dedos que doblan por el borde. Eje +y = los dedos, -z = hacia lo que toca ----
function crearManoAb(piel, manga = null) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  g.add(mesh(rbox(0.112, 0.105, 0.05, 0.023, 4), m, 0, 0, 0.026)); g.userData.dedos = [];
  for (let i = 0; i < 4; i++) { const x = -0.041 + i * 0.0273, piv = new THREE.Group(); piv.position.set(x, 0.045, 0.02); g.add(piv); const l = [0.03, 0.036, 0.034, 0.024][i]; piv.add(mesh(new THREE.CapsuleGeometry(0.0155, l, 5, 12), m, 0, l / 2, 0)); const p2 = new THREE.Group(); p2.position.y = l + 0.002; piv.add(p2); p2.add(mesh(new THREE.CapsuleGeometry(0.0148, 0.03, 5, 12), m, 0, 0.016, 0)); g.userData.dedos.push([piv, p2]); if (i) g.add(caja(0.003, 0.03, 0.005, som, x - 0.0137, 0.032, 0.05, 0.001)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0175, 0.045, 5, 12), m, 0.066, 0.0, 0.016); p.rotation.z = -0.7; g.add(p); g.userData.pulgar = p;
  g.userData.dobla = (a, b) => { for (const [q, r] of g.userData.dedos) { q.rotation.x = -a; r.rotation.x = -b; } };
  scene.add(g); sombras(g); g.visible = false; return g;
}
const MAB = {}; for (const [n, p] of [["gerardo", gerardo], ["bruno", bruno], ["ines", ines], ["walter", walter], ["graciela", graciela]]) for (const l of "ID") { MAB[n + l] = crearManoAb(p.cfg.piel); }
// la mano `lado` de `per` apoyada en el punto w del mundo: f = para dónde van los dedos, n = hacia adentro de lo que toca (mundo). Devuelve la muñeca
const _mx = new THREE.Vector3(), _my = new THREE.Vector3(), _mz = new THREE.Vector3(), _mm = new THREE.Matrix4();
function apoyarMano(per, quien, lado, w, f, n, dobla = [0.7, 0.8], e = 1.08) {
  const g = MAB[quien + lado]; g.visible = true; per.brazos[lado === "I" ? 0 : 1].mano.visible = false; _my.copy(f).normalize(); _mz.copy(n).negate(); _mz.addScaledVector(_my, -_mz.dot(_my)).normalize(); _mx.crossVectors(_my, _mz);
  g.position.copy(w); g.quaternion.setFromRotationMatrix(_mm.makeBasis(_mx, _my, _mz)); g.scale.set(lado === "I" ? -e : e, e, e); g.userData.dobla(...dobla); return w.clone().addScaledVector(_my, -0.055).addScaledVector(_mz, 0.026);
}
// =====================================================================================================
// LA INTERFAZ: el chat de la veterinaria (P3), la reserva en el celular de Gerardo (Q2), la tablet de Inés (Q3t las tres preguntas, Q4 lo cobrado).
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
// P3 · e = { n: cuántos mensajes, k: 0..1 la entrada del último }
const CHATS = [["Majo", "10:20"], ["Fede", "10:30"], ["Vero", "10:40"]];
function dibujarChat3(x, W, H, e) {
  cabGrande(x, W, "Veterinaria Inés", AV_VET); x.fillStyle = BG_CHAT; x.fillRect(0, 216, W, H);
  for (let i = 0; i < e.n; i++) {
    const k = i === e.n - 1 ? e.k : 1, y = 252 + i * 374, h = 344, w = W - 78; x.save(); x.translate(28, y + h); x.scale(k, k); x.translate(0, -h);
    x.fillStyle = "#ffffff"; x.strokeStyle = NAV2; x.lineWidth = 6; x.beginPath(); x.roundRect(0, 0, w, h, [10, 44, 44, 44]); x.fill(); x.stroke();
    texI(x, CHATS[i][0], 40, 62, 70, "#2d7a07", 400, 900); x.fillStyle = NAV3; x.textAlign = "right"; x.font = F(900, 70); x.fillText(CHATS[i][1], w - 36, 62); texI(x, "Doctora,", 40, 160, 96, NAV, w - 70, 800); texI(x, "una preguntita", 40, 268, 96, NAV, w - 70, 800); x.restore();
  }
}
// Q2 · la reserva. e = { ap: botón apretado, ok }
function dibujarReserva(x, W, H, e) {
  cabGrande(x, W, "Veterinaria Inés", AV_VET);
  if (!e.ok) {
    texC(x, "Consulta corta", W / 2, 274, 82, NAV, W - 60, 900); texC(x, "por videollamada", W / 2, 362, 82, NAV, W - 60, 900);
    panel(x, 26, 420, W - 52, 372, NAV2); texC(x, "10 minutos", W / 2, 516, 130, CRM, W - 100); texC(x, "$ 500", W / 2, 682, 206, VRD, W - 100);
    if (e.h > 0) { x.save(); x.translate(W / 2, 886); x.scale(e.h, e.h); x.translate(-W / 2, -886); panel(x, 26, 816, W - 52, 140, VRD, NAV, 8, 40); texC(x, "Hoy, 18:10", W / 2 - 46, 890, 98, NAV, W - 220); tilde(x, W - 116, 886, 64, NAV, 18); x.restore(); } else { panel(x, 26, 816, W - 52, 140, "#ffffff", NAV2, 6, 40); texC(x, "Hoy, 18:10", W / 2 - 46, 890, 98, "#5a6070", W - 220); }
    texC(x, "Para dudas.", W / 2, 1006, 60, NAV, W - 60, 900); texC(x, "Si hay que revisarlo,", W / 2, 1074, 60, NAV, W - 60, 800); texC(x, "turno presencial.", W / 2, 1142, 60, NAV, W - 60, 800);
    boton(x, 26, 1202, W - 58, 164, "Reservar y pagar", { px: 80, apretado: e.ap });
  } else {
    x.fillStyle = VRD; x.strokeStyle = NAV; x.lineWidth = 14; x.beginPath(); x.arc(W / 2, 476, 180, 0, 7); x.fill(); x.stroke(); tilde(x, W / 2, 480, 190, NAV, 44);
    texC(x, "Reservada", W / 2, 776, 136, NAV, W - 60); texC(x, "y pagada", W / 2, 922, 136, NAV, W - 60);
    panel(x, 26, 1050, W - 52, 250, NAV2); texC(x, "Hoy, 18:10", W / 2, 1140, 128, VRD, W - 100); texC(x, "10 minutos", W / 2, 1246, 70, CRM, W - 100, 800);
  }
}
// Q3t · las tres de Coco. e = { n: contestadas (0..2), v: "Hay que verlo" }
function dibujarTres(x, W, H, e) {
  cabGrande(x, W, "Las de Coco", FOTO.coco);
  const ren = (y, l1, l2, on, amb) => { panel(x, 28, y, W - 56, 316, amb ? AMB : on ? "#dff6cf" : "#ffffff", NAV2, 8, 44); texI(x, l1, 66, y + 100, 88, NAV, W - (amb ? 130 : 280), 900); texI(x, l2, 66, y + 216, amb ? 76 : 88, NAV, W - (amb ? 130 : 280), amb ? 800 : 900); if (on) okCirc(x, W - 126, y + 158, 66); };
  ren(252, "¿Cada cuánto", "lo baño?", e.n > 0); ren(596, "¿Puede ir", "a la playa?", e.n > 1);
  if (e.v) ren(940, "Se rasca mucho", "Hay que verlo", false, true); else { panel(x, 28, 940, W - 56, 316, "#ffffff", NAV2, 8, 44); texI(x, "Se rasca", 66, 1040, 88, NAV, W - 130, 900); texI(x, "mucho", 66, 1156, 88, NAV, W - 130, 900); }
}
// Q4 · lo del martes. e = { c: "Cobrado" (pop 0..1), u: la última fila }
function dibujarCobrado(x, W, H, e) {
  cabGrande(x, W, "Consultas cortas", AV_VET, "martes");
  texC(x, "6 en 1 hora", W / 2, 312, 118, NAV, W - 80);
  if (e.c > 0) { x.save(); x.translate(W / 2, 610); x.scale(e.c, e.c); panel(x, -W / 2 + 26, -206, W - 52, 412, VRD, NAV, 12, 60); texC(x, "Cobrado:", 0, -112, 98, NAV, W - 120); texC(x, "$ 3.000", -84, 66, 172, NAV, W - 270); tilde(x, W / 2 - 128, 62, 112, NAV, 30); x.restore(); }
  panel(x, 26, 862, W - 52, 396, NAV2); texC(x, "18:50 · Walter · una vaca", W / 2, 944, 72, CRM, W - 110, 800);
  if (e.u) { texC(x, "Turno presencial", W / 2, 1056, 88, AMB, W - 110); texC(x, "jueves, 10:00", W / 2, 1172, 100, AMB, W - 110); }
}
const INS_W = inserto([0x16243d, 0x1f3254, 0x1f3254], UW, UH, 960, 36, { camara: true, funda: 0x0b1220 });
const INS_G = inserto([0x365f28, 0x2c4f20, 0x2c4f20], UW, UH, 960, 36, { camara: true, funda: 0x0b1220 });
const INS_T = inserto([0x16243d, 0x1f3254, 0x1f3254], TW, TH, 960, 46, { funda: 0x0b1220 });
const INSERTOS = [INS_W, INS_G, INS_T];
let cW = "", cG = "", cT = "";
function upd(tex, W, H, f, e, prev) { const k = f.name + JSON.stringify(e); if (k === prev) return prev; f(tex.userData.x, W, H, e); tex.needsUpdate = true; return k; }
const popE = (t, a) => (t < a ? 0 : r2(0.7 + 0.3 * bk(sg(t, a, a + 0.2))));
function dibujarInterfaz(t) {
  const pa = planoActual, q = (a) => Math.round(sg(t, a - 0.08, a) * 4) / 4;
  if (pa === "P3") { const n = T.men.filter((a) => t >= a).length; cW = upd(INS_W.tex, UW, UH, dibujarChat3, { n, k: n ? popE(t, T.men[n - 1]) : 0 }, cW); }
  if (pa === "Q2") cG = upd(INS_G.tex, UW, UH, dibujarReserva, { ap: q(T.toca), ok: t >= T.ok, h: t < T.hoy ? 0 : t < T.hoy + 0.2 ? popE(t, T.hoy) : 1 }, cG);
  if (pa === "Q3t") cT = upd(INS_T.tex, TW, TH, dibujarTres, { n: [0.16, 0.42].filter((d) => t >= T.q3t + d).length, v: t >= T.q3t + 0.78 }, cT);
  if (pa === "Q4") cT = upd(INS_T.tex, TW, TH, dibujarCobrado, { c: popE(t, T.cob), u: t >= T.ult }, cT);
}
// =====================================================================================================
// LAS TARJETAS (globos, chips, rótulos)
// =====================================================================================================
const roj = (h) => crearTarjeta(960, h, () => {}, { fondo: "#16243d", borde: C.red });
// el chip de la llamada: la camarita verde + "Videollamada · 18:10"
const chipVideo = () => crearTarjeta(700, 104, (x, w, h) => { x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(26, 26, 60, 52, 12); x.fill(); x.beginPath(); x.moveTo(90, 52); x.lineTo(116, 32); x.lineTo(116, 72); x.closePath(); x.fill(); x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 48); x.fillText("Videollamada · 18:10", 134, h / 2 + 3); }, { fondo: "#5ce611" });
const ABOCA = { cab: { cv: AV_VET, nombre: "Inés" } };
const GL = {
  h1: chip("Martes, 10:00.", 70, "#efeee5", "#0b1220"), h2: chip("Martes, 10:10.", 70, "#efeee5", "#0b1220"), h4: chip("Martes, 10:50.", 70, "#efeee5", "#0b1220"), h5: chip("Martes, 11:00.", 70, "#efeee5", "#0b1220"), hq1: chip("Otro martes, 10:00.", 70, "#efeee5", "#0b1220"), hq3: chipVideo(), hya: chip("10:00.", 84, "#efeee5", "#0b1220"), hq5: chip("Jueves, 10:00.", 70, "#efeee5", "#0b1220"),
  g1: crearGlobo(["Doctora,", "una [preguntita.]"], 72), i2: crearGlobo(["[¿Una?]"], 104), g3: crearGlobo(["Por [ahora.]"], 96), w4: crearGlobo(["Doctora,", "una [preguntita.]"], 72), w4p: crearGlobo(["Doctora, una [preguntita.]"], 58), i5: crearGlobo(["[Grandecita.]"], 84), w6: crearGlobo(["Come [bien.]"], 88),
  mu: crearGlobo(["[¡MUUU!]"], 130), mu2: crearGlobo(["[¡MUUU!]"], 96), i7: crearGlobo(["Walter.", "Es una [vaca.]"], 88), w8: crearGlobo(["Es de mi [cuñado.]"], 76), gr9: crearGlobo(["Yo tenía [turno.]"], 84),
  plata1: roj(140), plata2: roj(236), plata: roj(440),
  b11: crearGlobo(["Para eso hay [turno.]"], 64), gr12: crearGlobo(["[¿Ya?]"], 120), g13: crearGlobo(["En diez minutos", "entran [tres.]"], 72), i14: crearGlobo(["Esa la quiero ver.", "Traelo [mañana.]"], 66),
  pre: crearRotulo([["Turno presencial", "#efeee5", 74], ["mañana, 9:30 ✓", "#5ce611", 90]], 60),
  gr15: crearGlobo(["Walter,", "es una [vaca.]"], 80), w16: crearGlobo(["Tiene [turno.]"], 84), i17: crearGlobo(["Que [pase.]"], 84, ABOCA), toc: crearTarjeta(470, 200, (x, w, h) => { x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 140); x.fillText("¡TOC!", w / 2, h / 2 + 8); }, { fondo: "#5ce611" }), b18: crearGlobo(["No [pasa.]"], 104),
};
const REN_P = [["6 preguntitas = 1 hora", 74, 72, "#efeee5"], ["2 consultas que no entraron:", 60, 176, ROJO_T], ["$ 3.000", 190, 320, ROJO_T]];
function renglonesEn(g, lista, clave) { if (g.userData.clave === clave) return; g.userData.clave = clave; redibujar(g, (x, W) => { for (const [t, px, y, c] of lista) texC(x, t, W / 2, y, px, c, W - 60); }); }
// el chip con la hora que corre (P1)
function horaEn(g, txt) { if (g.userData.clave === txt) return; g.userData.clave = txt; redibujar(g, (x, w, h) => { x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 70); x.fillText(txt, w / 2, h / 2 + 3); }); }
// =====================================================================================================
// LUGARES
// =====================================================================================================
const GE = { x: 0.3, z: -0.54, giro: -0.1 };                    // Gerardo del lado del cliente
const WM = { x: 2.25, z: -0.78, giro: -1.0 };                    // Walter en P2, atrás de Simón
const SM = { x: 0.2, z: -0.37, giro: 0.0 };                    // Simón parado contra el mostrador
const IM = { x: 0.66, z: 0.62, giro: Math.PI + 0.25 };              // Inés detrás del mostrador
const GRE = { x: 2.66, z: 0.0, giro: -1.5 }, GRQ = { x: 2.19, z: -0.8, giro: -0.55 };                  // Graciela, esperando
const BM = { x: 2.2, z: -0.72, giro: -1.35 };                    // Bruno en Q1
const WV = { x: 0.7, z: -0.95, giro: 0.24 };                     // Walter en P4 y Q5
const GR5 = { x: 2.2, z: -0.35, giro: -0.62 };                   // Graciela en P5: la cámara la toma con la puerta y la vaca atrás
const VA = { x: PUE.cx, z: -2.98 }, VQ0 = -4.75, VQ1 = -3.69;                  // la vaca: asomada / con los hombros contra el marco
const BQ = { x: 2.4, z: -1.66, giro: -0.35 };                   // Bruno en Q5b
const IC = { x: 1.04, z: 0.6, giro: 0.1 };                     // Inés a cámara
// =====================================================================================================
// CÁMARA: PLANOS [nombre, desde, claves | null (inserto) | "partida"]; clave [t, px, py, pz, mx, my, mz, fov]
// =====================================================================================================
const off = (k, d) => k.map((v, i) => v + (d[i] ?? 0));
const KM = [-2.62, 2.42, -0.07, 0.6, 1.2, -0.07, 50];              // CAM_M: P1 = P2 = Q1
const KV = [1.38, 1.72, 2.95, 1.4, 1.38, -1.2, 49.5];                 // CAM_V: P4 = Q5
const KI = [1.2, 1.58, -1.75, 0.54, 1.5, 0.6, 40];               // Inés, contraplano
const KG = [1.3, 1.62, 1.55, 1.9, 1.27, -0.45, 53];                // Graciela, primer plano (P5)
const KGQ = [0.85, 1.55, 0.03, 2.6, 1.34, 0.03, 45];              // Graciela, medio (Q1g)
const KB = [1.82, 1.95, 1.75, 1.95, 1.3, -1.7, 48];                   // Bruno, el marco y la vaca
const KC = [1.56, 1.56, 3.8, 1.31, 1.14, 0, 44];                   // cierre
const KS1 = [CX, 1.5, 2.35, CX, 1.48, 0, 37], KS2 = [KL, 1.45, 2.35, KL, 1.27, 0, 30];   // las dos mitades de la videollamada (1080 x 960)
const quieto = (k, a, b, dz = -0.05) => { const v = V3(k[3] - k[0], k[4] - k[1], k[5] - k[2]).normalize().multiplyScalar(-dz); return [[a, ...k], [b, ...off(k, [v.x, v.y, v.z, 0, 0, 0, 0])]]; };
const PLANOS = [
  ["P1", 0, quieto(KM, 0, T.p2, -0.1)],
  ["P2", T.p2, quieto(KM, T.p2, T.p3, -0.1)],
  ["P3", T.p3, null],
  ["P4", T.p4, quieto(KV, T.p4, T.p4i, -0.32)],
  ["P4i", T.p4i, quieto(KI, T.p4i, T.p4w, -0.08)],
  ["P4w", T.p4w, quieto(off(KV, [0, -0.02, -0.32]), T.p4w, T.p5, -0.08)],
  ["P5", T.p5, quieto(KG, T.p5, P1, -0.06)],
  // ---- parte 2 ----
  ["Q1", P2, quieto(KM, P2, T.q1g, -0.1)],
  ["Q1g", T.q1g, quieto(KGQ, T.q1g, T.q2, -0.06)],
  ["Q2", T.q2, null],
  ["Q3", T.q3, "partida"],
  ["Q3t", T.q3t, null],
  ["Q3b", T.q3b, "partida"],
  ["Q4", T.q4, null],
  ["Q5", T.q5, quieto(KV, T.q5, T.q5b, -0.2)],
  ["Q5b", T.q5b, quieto(KB, T.q5b, T.c, -0.06)],
  ["C", T.c, quieto(KC, T.c, DUR, -0.12)],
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
  gerardo: [["g1", T.g1], ["g3", T.g3], ["g1", T.g1b], ["g13", T.g13]], bruno: [["b11", T.b11], ["b18", T.b18]], walter: [["w4", T.w4], ["w6", T.w6], ["w4", T.w4b], ["w8", T.w8], ["w16", T.w16]],
  ines: [["i2", T.i2], ["i5", T.i5], ["i7", T.i7], ["i2", T.i2b], ["i14", T.i14], ["i19", T.i19]], graciela: [["gr9", T.gr9], ["gr12", T.gr12], ["gr15", T.gr15]],
};
const hablarVoz = (quien, p, t, k) => { for (const [v, t0] of HABLA[quien]) bocaVoz(p, t, t0, ENV[v], k); };
const mira = (x, y, ab = 1) => ({ ojos: { abiertos: ab, x, y } });
const parpa = (t, ...L) => { let k = 1; for (const tb of L) if (t > tb && t < tb + 0.16) k = Math.min(k, 1 - Math.sin(((t - tb) / 0.16) * Math.PI)); return k; };
const lw = (per, v) => per.cuerpo.localToWorld(V3(...v)), dw = (per, x, y, z) => V3(x, y, z).applyQuaternion(per.cuerpo.getWorldQuaternion(new THREE.Quaternion()));
// ---- COCO EN ALTO: las dos manos abiertas a los costados del pecho, por debajo de las patas de adelante; el perro mira para el mismo lado que él ----
const ALTO = { o: [-0.02, 0.5, 0.68], hx: 0.125 };
function perroEnAlto(per, n, pose, dp, o = ALTO.o, rx = -0.1) {   // o: dónde va la base del perro (espacio del cuerpo)
  per.raiz.updateMatrixWorld(true); const c = lw(per, o);
  ponerPerro(coco, { x: c.x, y: c.y, z: c.z, sentado: 1, erguido: 0.12, cola: 0.8, colaAlta: 0.7, orejas: 0.8, cejas: 0.4, jadeo: 0.6, ...dp, giro: pose.giro + (dp.giro ?? 0) });
  coco.raiz.rotation.order = "YXZ"; coco.raiz.rotation.x = rx; coco.raiz.updateMatrixWorld(true);
  const h = coco.estado.hombro, K = COCO_K, P = (s) => coco.raiz.localToWorld(V3(s * ALTO.hx, h.y * K - 0.075, h.z * K - 0.03)), q = coco.raiz.getWorldQuaternion(new THREE.Quaternion()), D = (x, y, z) => V3(x, y, z).applyQuaternion(q);
  if (planoActual === "Q3" || planoActual === "Q3b") {   // (r1) de frente a la cámara: las palmas sobre el pecho, los dedos hacia adentro
    const Q = (s) => coco.raiz.localToWorld(V3(s * 0.105, h.y * K - 0.07, h.z * K + 0.075)), w1 = apoyarMano(per, n, "I", Q(1), D(-1, 0.12, 0.25), D(-0.45, 0, -1), [0.5, 0.5]), w2 = apoyarMano(per, n, "D", Q(-1), D(1, 0.12, 0.25), D(0.45, 0, -1), [0.5, 0.5]);
    per.poner({ ...pose, manoI: per.cuerpo.worldToLocal(w1).toArray(), manoD: per.cuerpo.worldToLocal(w2).toArray() }); return;
  }
  const w1 = apoyarMano(per, n, "I", P(1), D(0, 0.35, 1), D(-1, 0, 0), [0.35, 0.5]), w2 = apoyarMano(per, n, "D", P(-1), D(0, 0.35, 1), D(1, 0, 0), [0.35, 0.5]);
  const a = per.cuerpo.worldToLocal(w1), b = per.cuerpo.worldToLocal(w2); per.poner({ ...pose, manoI: a.toArray(), manoD: b.toArray() });
}
// ---- MORA A UPA de Graciela: sentada sobre el antebrazo derecho (la izquierda queda libre: el papelito o el celular) ----
function moraAUpa(pose, dp) {
  graciela.raiz.updateMatrixWorld(true); const c = lw(graciela, [-0.13, 0.05, 0.33]);
  ponerPerro(mora, { x: c.x, y: c.y, z: c.z, sentado: 1, cola: 0.1, colaAlta: 0.1, orejas: 0.5, cejas: 0.1, jadeo: 0, ...dp, giro: pose.giro + 0.18 });
  mora.raiz.rotation.order = "YXZ"; mora.raiz.rotation.x = -0.2; mora.raiz.updateMatrixWorld(true);
  const w = apoyarMano(graciela, "graciela", "D", lw(graciela, [-0.1, 0.048, 0.37]), dw(graciela, 1, 0.1, 0.15), dw(graciela, 0, 1, 0), [0.45, 0.9]); w.y -= 0.03; graciela.poner({ ...pose, manoD: graciela.cuerpo.worldToLocal(w).toArray() });
}
// ---- lo que hace cada uno ----
function poseGerardo(t) {
  const pa = planoActual; let p;
  const alto = { ...GE, inclina: 0.06, largo: 1.42, largoI: 1.42, codoI: [0.5, -0.4, -0.3], codoD: [-1, -0.12, -0.1], manoI: [0.12, 0.5, 0.6], manoD: [-0.12, 0.5, 0.6] };
  if (pa === "P1") p = poseEn(t, [[0, { ...alto, ...BUENA, ...aC(-0.1, -0.02) }], [r2(T.i2 + 0.3), { ...aC(-0.1, 0.0), ...ATENTO, cejas: { alto: 0.7, ang: 0.2 } }, 0.2], [r2(T.g3 - 0.02), { ...SEGURO, ...aC(-0.1, 0.06) }, 0.2]]);
  else if (pa === "Q1") p = poseEn(t, [[0, { ...alto, ...BUENA, ...aC(-0.1, -0.02) }], [r2(T.b11 + 0.2), { ...aC(0.08, 0.02), ...ATENTO, ...mira(0.6, 0), cejas: { alto: 0.8, ang: 0.1 } }, 0.25], [r2(T.b11 + LEN.b11 + 0.05), { ...BUENA }, 0.25]]);
  else {   // el living: Coco le tapa media cara
    const s = { x: KL - 0.02, y: -0.36, z: -0.06, giro: 0.0, sentado: 1, largo: 1.12, largoI: 1.12, codoI: [1, -0.8, -0.1], codoD: [-1, -0.8, -0.1], manoI: [0.2, 0.36, 0.4], manoD: [0, 0.36, 0.4] };
    if (pa === "Q3") p = poseEn(t, [[0, { ...s, ...ATENTO, ...aC(-0.08, 0.0) }], [r2(T.g13 - 0.06), { ...BUENA, ...aC(-0.12, -0.03) }, 0.2], [r2(T.g13 + 1.3), { ...FELIZ, ...aC(-0.1, 0.05) }, 0.2]]);
    else p = poseEn(t, [[0, { ...s, ...ATENTO, ...aC(-0.08, 0.0) }], [r2(T.i14 + LEN.i14 - 0.25), { ...aC(-0.08, 0.16), ...BUENA }, 0.16], [r2(T.i14 + LEN.i14 + 0.05), { ...aC(-0.08, -0.02), ...BUENA }, 0.16]]);
  }
  p.ojos.abiertos *= parpa(t, 0.9, P2 + 0.9, T.q3 + 0.5); p.t = t; p.respira = 1; hablarVoz("gerardo", p, t, 0.6); return p;
}
function perroCoco(t) {
  const pa = planoActual, p = { t };
  if (pa === "P1" || pa === "Q1") { const t0 = pa === "P1" ? 0 : P2, u = eio(sg(t, (pa === "P1" ? T.asoma : T.pasa) - 0.1, (pa === "P1" ? T.asoma : T.pasa) + 0.25)); p.cabeza = { giro: 0.1 * Math.sin((t - t0) * 2.6), asiente: 0.06 - 0.22 * u * (pa === "P1" ? 1 : 0), ladea: 0.16 * Math.sin((t - t0) * 1.7 + 0.6) }; p.ojos = { x: 0, y: 0.6 * u, abiertos: parpa(t, t0 + 1.3) }; }
  else { p.jadeo = 0.7; p.cabeza = { giro: -0.05, asiente: 0.0, ladea: 0.14 + 0.05 * Math.sin(t * 2) }; p.ojos = { x: 0, y: 0, abiertos: parpa(t, T.q3 + 1.4, T.q3b + 0.9) }; }
  return p;
}
function poseWalter(t) {
  const pa = planoActual; let p;
  if (pa === "P2") p = poseEn(t, [[0, { ...WM, ...BRAZOS.costado, ...BUENA, ...aC(0.05, 0.0) }], [r2(T.i5 + 0.3), { ...ATENTO, ...aC(-0.05, 0.0) }, 0.2], [r2(T.w6 - 0.05), { ...SEGURO, boca: { sonrisa: 0.7, abierta: 0, ancho: 1 }, ...aC(-0.12, -0.1), cejas: { alto: 0.7, ang: 0.1 } }, 0.2]]);
  else if (pa === "P4" || pa === "P4w") {
    const b = { ...WV, ...BRAZOS.costado, manoD: [-0.24, 0.34, 0.3], codoD: [-0.9, -0.7, 0] };
    p = pa === "P4" ? poseEn(t, [[0, { ...b, ...BUENA, ...aC(0.12, 0.0) }], [r2(T.ent + 0.2), { ...BRAZOS.costado, ...ATENTO, ...aC(0.12, 0.0) }, 0.3]])
      : poseEn(t, [[0, { ...b, ...BRAZOS.costado, ...ATENTO, ...aC(0.12, 0.0) }], [r2(T.p4w + 0.02), { giro: 0.75, ...aC(0.95, -0.02), ...ATENTO, ...mira(0.7, 0) }, 0.24], [r2(T.w8 - 0.1), { giro: 0.3, ...aC(0.1, 0.02), ...SEGURO, cejas: { alto: 0.55, ang: 0.15 }, manoD: [-0.24, 0.3, 0.32], codoD: [-0.9, -0.7, 0] }, 0.22]]);
  } else {   // Q5: muy digno, muestra el celular
    p = poseEn(t, [[0, { ...WV, ...BRAZOS.costado, ...ATENTO, ...aC(0.3, 0.0) }], [r2(T.w16 - 0.24), { giro: 0.3, largoI: 1.25, manoI: [0.27, 0.38, 0.55], codoI: [1, -0.7, 0], ...SEGURO, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.95 }, ...aC(0.12, -0.12), cejas: { alto: 0.45, ang: -0.05 } }, 0.26], [r2(T.toc + 0.12), { giro: 0.6, ...aC(0.95, 0.0), ...PERDIDO, ...mira(0.7, 0) }, 0.2]]);
  }
  p.ojos.abiertos *= parpa(t, T.p2 + 0.5, T.p4 + 0.4, T.q5 + 0.5); p.t = t; p.respira = 1; hablarVoz("walter", p, t, 0.6); return p;
}
const poseSimon = (t) => ({ ...SM, y: 0, erguido: 1, apoyo: [0.1, (MOS.alto + 0.05) / 1.4, 0.36], pata: 1, pataA: [-0.1, (MOS.alto + 0.05) / 1.4, 0.36], cola: 0.6, colaAlta: 0.6, orejas: 0.5, cejas: 0.4, jadeo: 0.75, ojos: { abiertos: parpa(t, T.p2 + 1.1, T.w6 + 0.2) }, cabeza: { giro: -0.4 + 0.05 * Math.sin(t * 2.1), asiente: 0.12, ladea: 0.06 + 0.05 * Math.sin(t * 1.4) }, t });
function poseGraciela(t) {
  const pa = planoActual, pap = { manoI: [0.2, 0.27, 0.4], codoI: [0.9, -0.8, 0] }, base = { ...GRE, ...BRAZOS.costado, largo: 1.3, manoD: [-0.1, 0.02, 0.34], codoD: [-0.7, -1, -0.1], ...pap }; let p;
  if (pa === "P5") p = poseEn(t, [[0, { ...base, manoI: [0.13, 0.27, 0.42], x: GR5.x, z: GR5.z, giro: GR5.giro, ...aC(0.05, 0.02), ...SECA, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.85 }, ...mira(0, 0) }], [r2(T.ren[1]), { ...aC(-0.24, 0.0), ...mira(-0.9, 0) }, 0.3], [r2(T.ren[2] + 0.35), { ...aC(0.03, 0.02), ...SECA, ...mira(0, 0), boca: { sonrisa: -0.15, abierta: 0, ancho: 0.85 } }, 0.3]]);
  else if (pa === "Q1g") p = poseEn(t, [[0, { ...base, manoI: [0.12, 0.27, 0.42], giro: -1.6, ...aC(0.12, 0.17), ...ATENTO, ...mira(0.3, -1) }], [r2(T.gr12 - 0.1), { ...aC(-0.04, -0.03), ...CARA.sorpresa, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.8 }, ...mira(0, 0.1) }, 0.16]]);
  else if (pa === "Q5") p = poseEn(t, [[0, { ...base, ...GRQ, manoI: [0.03, 0.16, 0.44], ...aC(-0.12, 0.0), ...SECA, ...mira(-0.8, 0) }], [r2(T.w16 + 0.2), { ...aC(-0.12, 0.02), ...ATENTO, cejas: { alto: 0.7, ang: 0.0 } }, 0.2], [r2(T.toc + 0.12), { giro: -0.62, ...aC(-0.14, -0.06), ...PERDIDO, ...mira(-1, 0) }, 0.2]]);
  else p = poseEn(t, [[0, { ...base, ...SECA, ...aC(pa === "P2" ? 0.25 : 0.05, 0.03), ...mira(pa === "P2" ? 0.4 : 0.1, 0) }]]);
  if (pa === "Q1" && t > T.pasa) p = poseEn(t, [[0, p], [r2(T.pasa + 0.1), { ...aC(0.2, 0), ...ATENTO, cejas: { alto: 0.8, ang: 0.1 } }, 0.2]]);
  p.ojos.abiertos *= parpa(t, 1.2, T.p2 + 2.2, T.p5 + 0.3, P2 + 1.4); p.t = t; p.respira = 1; hablarVoz("graciela", p, t, 0.55); return p;
}
const poseMora = (t) => { const pa = planoActual, v = pa === "P5" || pa === "Q5"; return { t, cabeza: { giro: v ? -0.35 : 0.05, asiente: 0, ladea: 0.12 }, ojos: { x: v ? -0.5 : 0, y: 0.1, abiertos: parpa(t, 2.6, T.p5 + 0.8, T.q1g + 0.5) } }; };
function poseInes(t) {
  const pa = planoActual; let p;
  const abajo = { manoI: [0.26, 0.22, 0.32], manoD: [-0.26, 0.22, 0.32], codoI: [0.9, -0.6, -0.2], codoD: [-0.9, -0.6, -0.2] }, m = { ...IM, ...abajo };
  if (pa === "P1") p = poseEn(t, [[0, { ...m, ...ATENTO, ...aC(0, 0.0) }], [r2(T.asoma), { y: 0.17, x: IM.x - 0.06, inclina: 0.02, ...aC(0.12, 0.16), ...RARO, ...mira(0.1, -0.3) }, 0.26], [r2(T.hora - 0.1), { ...aC(0.1, 0.12), ...SECA, ...mira(0.1, -0.4) }, 0.2]]);
  else if (pa === "P2") p = poseEn(t, [[0, { ...m, ...SECA, ...aC(0.0, 0.3), ...mira(0, -0.9) }], [r2(T.sube), { ...aC(0.05, -0.32), ...ATENTO, ...mira(0, 0.9), cejas: { alto: 0.7, ang: 0 } }, 0.4], [r2(T.i5 + LEN.i5 + 0.1), { ...aC(0.05, -0.05), ...SECA }, 0.25]]);
  else if (pa === "P4i") p = poseEn(t, [[0, { ...m, giro: Math.PI - 0.32, ...aC(0.0, -0.04), ...SECA, ...mira(0.05, 0.1) }], [r2(T.i7 - 0.16), { ...aC(-0.38, 0.0), ...SECA, ...mira(-0.4, 0) }, 0.2], [r2(T.i7 + 1.02), { ...aC(-0.26, 0.05), ...SECA, ...mira(-0.3, -0.05), cejas: { alto: 0.4, ang: 0.0 } }, 0.2]]);
  else if (pa === "Q1") p = poseEn(t, [[0, { ...m, ...ATENTO, ...aC(0, 0.0) }], [r2(T.b11 + 0.25), { ...aC(-0.3, 0), ...BUENA }, 0.25], [r2(T.pasa), { ...aC(-0.62, -0.04), ...FELIZ, ...mira(-0.5, 0) }, 0.3]]);
  else if (pa === "Q3") p = poseEn(t, [[0, { x: CX - 0.05, y: -0.2, z: 0, giro: 0, sentado: 1, manoD: [-0.27, 0.32, 0.36], codoD: [-1, -0.6, 0], manoI: [0.24, 0.5, 0.36], codoI: [1, -0.8, 0], ...SEGURO, ...aC(0, 0.0) }], [r2(T.i2b + LEN.i2 + 0.1), { ...ATENTO, ...aC(0.04, 0.02) }, 0.2], [r2(T.g13 + 1.35), { ...BUENA, ...aC(0.02, 0.03) }, 0.2]]);
  else if (pa === "Q3b") p = poseEn(t, [[0, { x: CX - 0.05, y: -0.2, z: 0, giro: 0, sentado: 1, manoD: [-0.27, 0.32, 0.36], codoD: [-1, -0.6, 0], manoI: [0.24, 0.5, 0.36], codoI: [1, -0.8, 0], ...ATENTO, ...aC(0, 0.05) }], [r2(T.i14 + 1.1), { ...BUENA, ...aC(0.04, 0.0) }, 0.2]]);
  else p = poseEn(t, [[0, { ...IC, ...aC(0, 0.02), ...CARA.sonrisa, ...BRAZOS.costado }], [r2(T.i19 + 1.0), { ...aC(0.05, 0, 0.05), ...BUENA }, 0.5], [r2(T.i19 + 2.0), { ...aC(0, 0.02, 0), ...FELIZ }, 0.4]]);
  p.ojos.abiertos *= parpa(t, T.p2 + 1.4, T.p4i + 0.25, T.q3 + 1.9, T.c + 1.3); p.t = t; p.respira = 1; hablarVoz("ines", p, t, 0.55); return p;
}
function poseBruno(t) {
  const pa = planoActual; let p;
  if (pa === "Q1") p = poseEn(t, [[0, { ...BM, ...BRAZOS.costado, ...ATENTO, ...aC(0.0, 0.0) }], [r2(T.b11 - 0.24), { largo: 1.25, largoI: 1.25, manoI: [0.35, 0.6, 0.4], codoI: [1, -0.7, 0], ...BUENA, ...aC(0.0, 0.0) }, 0.3]]);
  else p = poseEn(t, [[0, { ...BQ, ...BRAZOS.costado, ...PERDIDO, ...aC(-0.7, -0.38), ...mira(-0.5, 0.9) }], [r2(T.q5b + 0.2), { ...aC(-0.85, 0.02), ...PERDIDO, ...mira(-0.8, 0) }, 0.2], [r2(T.b18 - 0.06), { ...aC(0.1, 0.02), ...SECA, cejas: { alto: 0.4, ang: 0.15 } }, 0.2]]);
  if (pa === "Q1") { const u = eio(sg(t, T.b11 - 0.36, T.b11 + 0.08)); p.z = lerp(BM.z - 1.7, BM.z, u); p.paso = u > 0 && u < 1 ? 0.6 : 0; }   // (r1) entra desde la izquierda, justo antes de hablar
  p.t = t; p.respira = 1; hablarVoz("bruno", p, t, 0.6); return p;
}
// ---- LA VACA ----
const VCAB = [0, 1.42, 0.86];
function poseVaca(t) {
  const pa = planoActual, p = { x: VA.x, z: VA.z, giro: 0, cab: VCAB.slice(), cabeza: { giro: 0.04 * Math.sin(t * 0.9), asiente: 0.1, ladea: 0 }, orejas: [0.1, 0.1], ojos: { x: 0, y: 0, abiertos: 0.95 }, t };
  const muge = (t0, len, sube = -0.2) => { const u = Math.min(sg(t, t0, t0 + 0.14), 1 - sg(t, t0 + len - 0.22, t0 + len)); if (u > 0) { p.mandi = eio(u); p.cabeza.asiente = lerp(p.cabeza.asiente, sube, eio(u)); p.orejas = [-0.25 * u, -0.25 * u]; p.ojos.abiertos = 1; } };
  if (pa === "P4") {   // viene por la vereda, desde la derecha, y mete la cabeza por la puerta
    const ux = eo(sg(t, T.ent - 0.1, T.ent + 0.66)), uz = eio(sg(t, T.ent + 0.3, T.ent + 1.0)); p.paso = sg(t, T.ent - 0.2, T.ent) * (1 - sg(t, T.ent + 0.85, T.ent + 1.0)); p.x = lerp(VA.x + 2.3, VA.x, ux); p.z = lerp(-4.35, VA.z, uz); p.giro = -0.75 * (1 - ux); p.orejas = [lerp(-0.75, 0.1, bk(sg(t, T.ent + 0.88, T.ent + 1.08))), lerp(-0.75, 0.1, bk(sg(t, T.ent + 0.94, T.ent + 1.14)))]; p.cab[1] += 0.03 * Math.abs(Math.sin(t * 6)) * (1 - uz); p.ojos.abiertos = 0.95; muge(T.mu, 1.24);
  } else if (pa === "P4w") { p.ojos.x = -0.3; p.masca = 1; p.cabeza.giro = -0.12 * eio(sg(t, T.p4w + 0.2, T.p4w + 0.6)); p.ojos.abiertos = 0.95; }
  else if (pa === "P5") { const u = eio(sg(t, T.ren[0] + 0.5, T.ren[0] + 1.0)); p.cab = [-0.07, 1.2, 1.1]; p.z = -2.86; p.cabeza = { giro: lerp(-0.05, 0.12, u), asiente: 0.06, ladea: 0.07 * u }; p.ojos = { x: 0.3 * u, y: 0, abiertos: 0.95 }; p.masca = 1; }   // estira el cuello por atrás de Graciela y la mira
  else if (pa === "Q5" || pa === "Q5b") {
    // (r1) arranca en la vereda, da un paso, y los cuernos chocan contra el dintel: el marco y la campanita se sacuden (t-render.js)
    const u = sg(t, T.av, T.toc), w = u * u * (3 - 2 * u) * 0.55 + u * 0.45, v = t - T.toc, reb = v > 0 ? Math.exp(-v * 8) * Math.sin(v * 30) : 0; p.paso = pa === "Q5" ? sg(t, T.av, T.av + 0.1) * (1 - sg(t, T.toc - 0.08, T.toc)) : 0; p.z = lerp(VQ0, VQ1, v >= 0 ? 1 : w) - 0.09 * Math.max(0, reb); p.cab = [0, 1.55 + 0.02 * Math.sin(u * Math.PI * 4) * (u < 1 ? 1 : 0), 0.86]; p.cab[1] -= v > 0 ? 0.09 * Math.exp(-v * 5) * Math.abs(Math.sin(v * 14)) : 0;
    p.cabeza = { giro: 0.03 * Math.sin(t * 0.9), asiente: 0.06 + (v > 0 ? 0.2 * Math.exp(-v * 5) * Math.cos(v * 15) : 0), ladea: v > 0 ? 0.09 * Math.exp(-v * 4) * Math.sin(v * 19) : 0 }; p.orejas = v > 0 ? [0.1 + 0.6 * Math.exp(-v * 3) * Math.cos(v * 20), 0.1 - 0.6 * Math.exp(-v * 3) * Math.cos(v * 20)] : [0.1, 0.1]; p.ojos = { x: 0, y: v > 0.35 ? 0.7 : 0, abiertos: 0.95 }; if (pa === "Q5b") { p.masca = t < T.mu2 ? 1 : 0; p.ojos.y = 0; } muge(T.mu2, 0.62, 0.0);
  } else if (pa === "C") { p.z = VQ1; p.cab = [0.1, 1.5, 0.95]; p.masca = 1; p.cabeza = { giro: -0.12, asiente: 0.08, ladea: 0.03 }; p.ojos.abiertos = 0.95; }
  return p;
}
// =====================================================================================================
// RENDER
// =====================================================================================================
const LUZ = { rece: [0xe9f3f8, 0xfffdf4, 0x9a9a88, 1.75, 2.0], cons: [0xcfeebc, 0xfdfffa, 0x8f9c88, 1.85, 1.6], liv: [0xe3d3b0, 0xfff6e6, 0x9a8a78, 1.6, 1.7] };
function luces(x0, L, sx = -2.6, sz = 4.2) {   // día de sol, desde la izquierda de la cámara
  scene.background.set(L[0]); cielo.color.set(L[1]); cielo.groundColor.set(L[2]); cielo.intensity = L[3]; relleno.intensity = 0.75; sol.intensity = L[4]; sol.color.set(0xfff1d6);
  sol.position.set(x0 + sx, 5.4, sz); sol.target.position.set(x0 + 0.1, 0.7, -0.4); relleno.position.set(x0 - sx * 0.6, 2.6, sz > 0 ? 8 : -8); relleno.target.position.set(x0, 1.2, 0); rim.position.set(x0 - sx, 4, -6); rim.target.position.set(x0, 1.2, 0);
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
// el dedo de Gerardo sobre la pantalla (capa 1, con su luz; de dist-una-caja)
const DEDO = crearManoToque(ELENCO.gerardo.piel); DEDO.add(mesh(new THREE.CylinderGeometry(0.05, 0.075, 0.9, 20), mat(0x365f28, 0.7), 0.0, -0.47, -0.004)); DEDO.add(mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.05, 20), mat(0x2c4f20, 0.7), 0, -0.03, -0.004)); camera.add(DEDO); DEDO.traverse((o) => { if (o.isMesh) { o.layers.set(1); o.castShadow = o.receiveShadow = false; o.renderOrder = 50; o.material.transparent = true; } });
const LUZD = [];
{ const h = new THREE.HemisphereLight(0xfdfbf4, 0xa39a88, 2.0), d = new THREE.DirectionalLight(0xfff6ea, 1.2); d.position.set(-0.5, 1, 1.5); camera.add(d, d.target); d.target.position.set(0, 0, -1); scene.add(h); LUZD.push(h, d); }
function ponerDedo(px, py, s) { DEDO.visible = s > 0.01; for (const l of LUZD) l.visible = DEDO.visible; if (!DEDO.visible) return; const z = 0.8, k = halfK() * z; DEDO.rotation.set(-0.25, 0, 0.42); DEDO.updateMatrix(); const pt = DEDO.userData.punta.clone().applyEuler(DEDO.rotation); DEDO.position.set((px - 540 + 260 * (1 - s)) * k - pt.x, (960 - py - 1150 * (1 - s)) * k - pt.y, -z - pt.z); }
const _qi = new THREE.Quaternion(), _qc = new THREE.Quaternion();
// un objeto sostenido por el borde de abajo, de cara a la cámara `cam` (rot = giro propio), con la mano `lado` abierta por detrás y el pulgar adelante
function sostener(o, per, n, lado, abajo, cam, incl = 0) {
  per.raiz.updateMatrixWorld(true); const m = manoMundo(per, lado, _a).clone(); o.visible = true; o.position.copy(m); o.lookAt(cam.x, m.y + incl, cam.z); o.updateMatrixWorld(true); const up = V3(0, 1, 0).applyQuaternion(o.quaternion), fr = V3(0, 0, 1).applyQuaternion(o.quaternion);
  o.position.addScaledVector(up, abajo + 0.02).addScaledVector(fr, 0.03);
  const g = MAB[n + lado]; g.visible = true; per.brazos[lado === "I" ? 0 : 1].mano.visible = false; _my.copy(up); _mz.copy(fr); _mx.crossVectors(_my, _mz); g.position.copy(m).addScaledVector(fr, -0.03).addScaledVector(up, 0.01); g.quaternion.setFromRotationMatrix(_mm.makeBasis(_mx, _my, _mz)); g.scale.set(lado === "I" ? -1.05 : 1.05, 1.05, 1.05); g.userData.dobla(0.0, 0.1);
}
const camA = new THREE.PerspectiveCamera(40, 1080 / 960, 0.05, 60), camB = camA.clone(); scene.add(camA, camB);
function ponerCamX(cam, v, dz) { cam.position.set(v[0], v[1], v[2] - dz); cam.up.set(0, 1, 0); cam.fov = v[6]; cam.updateProjectionMatrix(); cam.lookAt(v[3], v[4], v[5]); cam.updateMatrixWorld(true); }
const COSTURA = new THREE.Group(); { for (const [h, c, o] of [[24, C.navy, 34], [9, C.g, 35]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1100, h), new THREE.MeshBasicMaterial({ color: c, depthTest: false, transparent: true, toneMapped: false })); m.renderOrder = o; m.layers.set(1); COSTURA.add(m); } camera.add(COSTURA); }
let camPos = V3(0, 0, 0);
function sombraEn(i, x, z, sx, sy) { const m = MANCHAS[i]; m.visible = true; m.position.set(x, 0.006, z); m.scale.set(sx, sy, 1); }
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0]; const pa = planoActual, ins = pl[2] === null, par = pl[2] === "partida", esta = (...l) => l.includes(pa);
  dibujarInterfaz(t);
  const M_ = esta("P1", "P2", "Q1"), V_ = esta("P4", "P4w", "Q5", "Q5b", "C"), G_ = esta("P5", "Q1g");
  if (!par) luces(M_ || G_ ? 0.6 : 1.3, LUZ.rece, M_ || G_ ? -3.6 : -2.2, M_ || G_ ? 2.6 : pa === "P4i" ? -3.4 : 4.4);
  // ---- lugares ----
  const rec = !ins && !par; RECE.visible = MOSG.visible = rec; MARCO.visible = FONDO.visible = CALLE.visible = rec && !esta("P4i"); DERE.visible = rec; FRENTE.visible = rec && !V_; CONS.visible = LIV.visible = par;
  if (V_ || G_) MOSG.visible = !esta("Q5b", "C") && !G_;
  // ---- cámara ----
  if (rec) ponerCam(catmull(pl[2], t), t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true); camPos.copy(camera.position);
  // ---- quién ----
  gerardo.raiz.visible = esta("P1", "Q1") || par; coco.raiz.visible = gerardo.raiz.visible; walter.raiz.visible = esta("P2", "P4", "P4w", "Q5"); simon.raiz.visible = pa === "P2"; ines.raiz.visible = esta("P1", "P2", "P4i", "Q1", "C") || par;
  graciela.raiz.visible = esta("P1", "P2", "P5", "Q1", "Q1g", "Q5") && !LIMPIO; mora.raiz.visible = graciela.raiz.visible; bruno.raiz.visible = esta("Q1", "Q5b"); vaca.raiz.visible = esta("P4", "P4w", "P5", "Q5", "Q5b", "C");
  for (const k in MAB) MAB[k].visible = false; for (const p of TODOS) for (const z of p.brazos) z.mano.visible = true; for (const m of MANCHAS) m.visible = false;
  PAP.visible = CELB.visible = CELW.visible = MATE.visible = false; CAMPA.rotation.z = 0; MARCO.position.y = MARCO.rotation.z = 0;
  if (gerardo.raiz.visible) { const p = poseGerardo(t); gerardo.poner(p); if (par) perroEnAlto(gerardo, "gerardo", p, { ...perroCoco(t), giro: -0.1 }, [0.15, 0.25, 0.44], 0.0); else { const ta = pa === "Q1" ? T.b11 - 0.3 : T.asoma, u = (pa === "Q1" ? 1 : 1.35) * eio(sg(t, ta, ta + 0.42)); perroEnAlto(gerardo, "gerardo", p, perroCoco(t), [ALTO.o[0], ALTO.o[1] - 0.12 * u, ALTO.o[2] - 0.05 * u]); } if (!par) sombraEn(0, p.x, p.z, 0.7, 0.6); }
  if (walter.raiz.visible) { const p = poseWalter(t); walter.poner(p); if (pa === "Q5") { { const u = sg(t, T.w16 - 0.22, T.w16 + 0.02); if (u > 0) { const k = lerp(0.3, 1, eo(u)); CELW.scale.setScalar(3.4 * k); sostener(CELW, walter, "walter", "I", 0.16 * k, camPos, 0.1); } } } sombraEn(0, p.x, p.z, 0.7, 0.6); }
  if (simon.raiz.visible) { ponerPerro(simon, poseSimon(t)); sombraEn(1, SM.x, SM.z - 0.1, 0.75, 0.6); }
  if (graciela.raiz.visible) {
    const p = poseGraciela(t); graciela.poner(p); moraAUpa(p, poseMora(t)); sombraEn(2, p.x, p.z, 0.65, 0.6);
    if (pa !== "Q5") { sostener(PAP, graciela, "graciela", "I", 0.11, camPos, pa === "Q1g" ? 0.35 : 0.1); if (M_) PAP.scale.setScalar(1.25); else PAP.scale.setScalar(1); }
  }
  if (ines.raiz.visible) { const p = poseInes(t); ines.poner(p); if (par) { MATE.visible = true; MATE.position.copy(manoMundo(ines, "I", _a)).add(V3(0.06, -0.06, 0.045)); MATE.rotation.set(0, 0.3, 0); } else sombraEn(3, p.x, p.z, 0.6, 0.5); }
  if (bruno.raiz.visible) { const p = poseBruno(t); bruno.poner(p); if (pa === "Q1") sostener(CELB, bruno, "bruno", "I", 0.1, V3(-1.6, 0, -0.5), 0.1); sombraEn(4, p.x, p.z, 0.6, 0.5); }
  if (vaca.raiz.visible) vaca.poner(poseVaca(t));
  // el TOC: la recepción tiembla y la campanita queda sonando
  if (esta("Q5", "Q5b")) { const v = t - T.toc; if (v > 0) { const k = Math.exp(-v * 8); camera.position.y += 0.035 * k * Math.sin(v * 60); camera.position.x += 0.012 * k * Math.sin(v * 47); camera.updateMatrixWorld(true); MARCO.position.y = 0.06 * Math.exp(-v * 9) * Math.abs(Math.sin(v * 34)); MARCO.rotation.z = 0.02 * Math.exp(-v * 7) * Math.sin(v * 38); CAMPA.rotation.z = 0.55 * Math.exp(-v * 1.8) * Math.sin(v * 17); } }
  // ---- insertos ----
  const INS = { P3: INS_W, Q2: INS_G, Q3t: INS_T, Q4: INS_T }[pa];
  for (const I of INSERTOS) I.g.visible = I === INS;
  if (ins || par) { ponerCam([0, 1.5, 300, 0, 1.5, 290, 50], 0); camera.updateMatrixWorld(true); }
  if (INS) { const esc = lerp(1.0, 1.03, eo(sg(t, pl[1], pl[1] + 1.4))); INS.g.position.set(0, 0, -1); INS.g.scale.setScalar(halfK() * PXK * esc * (INS === INS_T ? 1.03 : 1.06)); }
  ponerDedo(0, 0, 0); if (pa === "Q2" && t > T.toca - 0.5 && t < T.toca + 0.4) ponerDedo(640, 1610, eio(sg(t, T.toca - 0.45, T.toca - 0.06)) * (1 - eio(sg(t, T.toca + 0.1, T.toca + 0.38))));
  if (!par) for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- tarjetas ----
  AVISOS.length = 0; for (const k in GL) GL[k].visible = false; COSTURA.visible = par;
  const cartas = !LIMPIO && !en(tIn, P1, P2);
  if (!par) { if (cartas) tarjetas(t); renderer.render(scene, camera); return; }
  // ---- la videollamada: dos mitades (capa 0) y encima lo pegado a la cámara (capa 1) ----
  const k = halfK(); COSTURA.position.set(0, 0, -1); COSTURA.scale.setScalar(k); const dz = 0.05 * sg(t, pl[1], pl[1] + 2.6);
  ponerCamX(camA, KS1, dz); ponerCamX(camB, KS2, dz); ines.ojoLejano(camA.position); gerardo.ojoLejano(camB.position);
  renderer.setScissorTest(true);
  [[camA, CX, LUZ.cons, 960], [camB, KL, LUZ.liv, 0]].forEach(([cam, x0, L, y]) => { luces(x0, L); renderer.setViewport(0, y, 1080, 960); renderer.setScissor(0, y, 1080, 960); renderer.render(scene, cam); });
  renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920);
  if (cartas) tarjetas(t);
  const bg = scene.background; scene.background = null; renderer.autoClear = false; renderer.clearDepth(); camera.layers.set(1); renderer.render(scene, camera); camera.layers.enable(0); renderer.autoClear = true; scene.background = bg;
}
const CHY = 1570;   // el chip con la hora: siempre abajo, donde no pisa burbujas ni caras
function tarjetas(t) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const pa = planoActual, X = 540;
  const habla = (g, per, t0, dx = 0, dy = 0, largo = false) => { if (t >= t0) hablar(g, per, ent(t0), 1, dx, dy, largo); };
  const chipEn = (g, t0 = -1, y = CHY) => { if (t >= t0) ponerGlobo(g, X, y, t0 < 0 ? 1 : ent(t0), null); };
  if (pa === "P1") { const m = Math.round(sg(t, T.hora, T.hora + 0.36) * 10); horaEn(GL.h1, `Martes, 10:${String(m).padStart(2, "0")}.`); chipEn(GL.h1, 1.44); if (t < T.i2 - 0.04) habla(GL.g1, gerardo, -1, 150, -95); else if (t < T.g3 - 0.04) habla(GL.i2, ines, T.i2, -20); else habla(GL.g3, gerardo, T.g3, 60, -85); }
  if (pa === "P2") { chipEn(GL.h2); if (t < T.sube) habla(GL.w4p, walter, T.w4, 200); else if (t < T.w6 - 0.05) habla(GL.i5, ines, T.i5, -60); else habla(GL.w6, walter, T.w6, 60); }
  if (pa === "P4") { if (t < T.ent) chipEn(GL.h4); if (t < T.ent + 0.05) habla(GL.w4, walter, T.w4b, 80); if (t >= T.mu) { const [x, y] = enPantalla(vaca.nariz(_b)); ponerGlobo(GL.mu, 560, 400, ent(T.mu) * (1 + 0.02 * Math.sin(t * 40)), [x, 640], 1); } }
  if (pa === "P4i") habla(GL.i7, ines, T.i7);
  if (pa === "P4w") habla(GL.w8, walter, T.w8, 120);
  if (pa === "P5") { if (t < T.ren[0]) chipEn(GL.h5, -1, 1600); habla(GL.gr9, graciela, T.gr9); const n = T.ren.filter((a) => t >= a).length; if (n) { const G = [GL.plata1, GL.plata2, GL.plata][n - 1]; renglonesEn(G, REN_P.slice(0, n), n); const h = G.userData.H; ponerGlobo(G, X, 1185 + h / 2, n === 1 ? ent(T.ren[0]) : 1 + 0.04 * Math.sin(sg(t, T.ren[n - 1], T.ren[n - 1] + 0.2) * Math.PI), null, 2); } }
  if (pa === "Q1") { chipEn(GL.hq1); if (t < T.b11 - 0.14) habla(GL.g1, gerardo, T.g1b, 150, -95); else habla(GL.b11, bruno, T.b11, 0); }
  if (pa === "Q1g") { ponerGlobo(GL.hya, 200, 345, 1, null); habla(GL.gr12, graciela, T.gr12, 255); }
  if (pa === "Q3" || pa === "Q3b") {
    ponerGlobo(GL.hq3, 385, 905, 1, null, 1);
    const A = [camA, 0], B = [camB, 960];
    if (pa === "Q3") { if (t < T.g13 - 0.04) { PROY = A; habla(GL.i2, ines, T.i2b); } else { PROY = B; habla(GL.g13, gerardo, T.g13); } } else { PROY = A; habla(GL.i14, ines, T.i14); PROY = null; if (t >= T.pre) ponerGlobo(GL.pre, 690, 1125, ent(T.pre), null, 3); }
    PROY = null;
  }
  if (pa === "Q5") { chipEn(GL.hq5); if (t < T.w16 - 0.1) habla(GL.gr15, graciela, T.gr15, 0, -240, true); else if (t < T.i17) habla(GL.w16, walter, T.w16, 80, -240, true); else if (t < T.toc) ponerGlobo(GL.i17, 250, 430, ent(T.i17), [-60, 760], 2); else if (t < T.toc + 0.6) ponerGlobo(GL.toc, X, 375, ent(T.toc) * (1 + 0.03 * Math.exp(-(t - T.toc) * 6) * Math.sin((t - T.toc) * 60)), null, 2); }
  if (pa === "Q5b") { if (t < T.mu2) habla(GL.b18, bruno, T.b18); else { const [x, y] = enPantalla(vaca.nariz(_b)); ponerGlobo(GL.mu2, x, y + 440, ent(T.mu2), [x, y + 190], 2); } }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice() }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
