// Capa 3D de vete-control (Three.js r170 local). Base técnica: reels/vete-guarderia (globos pegados a la cámara en
// píxeles de pantalla, poses por claves, bocas por envolvente, PLANOS con Catmull-Rom, insertos a pantalla completa).
// renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// DOS lugares: el consultorio de Veterinaria Inés (el de vete-historia, con el escritorio de Bruno y su cajón) y la cocina
// de Gerardo (la de vete-racion, de noche, con un cajón en la mesada).
//   PARTE 1: jueves de controles: la mesa de acero vacía, "¿Coco?" / "No vino." / "¿Pancho?" / "No vino." / "¿Luna?" /
//            "Tampoco." · tres semanas después Coco vuelve rascándose: "Las dejé. Se le veía bien." / "Se le veía." · el
//            frasco nuevo, "¿Y si se le ve bien, no vengo?" / "Venís." · Bruno anota el control y le pone la cruz
//   PARTE 2: la consulta con el control reservado por WhatsApp · el domingo, "¿Cómo sigue Coco?" · el lunes, el panel
//            "Para llamar" · el jueves: "Llegó." / "Vino el lunes." · "Ahora sí. Está bien." / "Se le veía." · el cierre
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, CARA, BRAZOS, MARCA, PIEL, PELO, poseEn, pegarACamara, crearCelular, crearTablet, crearMate, crearLapicera } from "./personajes.js";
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
// LOS SETS: el consultorio de Veterinaria Inés (x = 0; el de vete-historia: mesa de acero con la goma crema, la mesada con
// la pileta, azulejo verde, pared navy, la puerta a la sala de espera) con el ESCRITORIO de Bruno contra el fondo; y la
// cocina de Gerardo (x = KX; la de vete-racion, de noche). La cámara salta de uno a otro con los cortes.
// =====================================================================================================
M.gaz = mat(0x365f28, 0.85); M.acero = mat(0xb9bec4, 0.45, { metalness: 0.35 }); M.goma = mat(0xe4e0d0, 0.95); M.kraft = mat(0xc9a774, 0.85);
M.pared2 = mat(0x16243d, 0.9); M.negro = mat(0x1a1b20, 0.45); M.frasco = mat(0xf8f7f2, 0.35);
const azulejoT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#365f28"; x.fillRect(0, 0, w, h); x.fillStyle = "#2c4f20"; for (let i = 0; i < 8; i++) { x.fillRect(0, i * 64, w, 4); x.fillRect(i * 64, 0, 4, h); } });
azulejoT.wrapS = azulejoT.wrapT = THREE.RepeatWrapping;
const pisoT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#d9d7c9"; x.fillRect(0, 0, w, h); x.fillStyle = "#d2d0c1"; for (let i = 0; i < 4; i++) x.fillRect(0, i * 128, w, 3); });
pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set(5, 5);
const HW = 3.0, AZ = 1.8;
function pared(g, x0, x1, y0 = 0, y1 = HW) {
  const w = x1 - x0;
  if (y0 < AZ) { const hb = Math.min(AZ, y1) - y0, t = azulejoT.clone(); t.needsUpdate = true; t.repeat.set(w / 0.6, hb / 0.6); t.offset.set(0, (y0 % 0.6) / 0.6); const b = mesh(new THREE.BoxGeometry(w, hb, 0.2), [M.gaz, M.gaz, M.gaz, M.gaz, new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 }), M.gaz], (x0 + x1) / 2, y0 + hb / 2, -0.1); b.castShadow = false; g.add(b); }
  if (y1 > AZ) { const y = Math.max(AZ, y0), c = mesh(new THREE.BoxGeometry(w, y1 - y, 0.2), M.navy, (x0 + x1) / 2, (y + y1) / 2, -0.1); c.castShadow = false; g.add(c); }
}
// ---- EL CONSULTORIO (x = 0) ----
const ZF = -2.0, XL = -2.6, XR = 2.6, PU0 = 1.25, PU1 = 2.15, ZS = -3.3;
const MESA = { x: 0, z: -0.5, alto: 0.86, w: 1.0, d: 0.58 };
const ESC = { x0: 0.12, x1: 1.12, z: ZF + 0.31, d: 0.56, alto: 0.76 };   // el escritorio de Bruno (contra el fondo)
const CJ = { x: 0.89, y: 0.6, w: 0.36, h: 0.15 };                          // el cajón de arriba del escritorio
const CON = new THREE.Group(); scene.add(CON);
const CARTEL = [];
{
  const piso = mesh(new THREE.PlaneGeometry(14, 10), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.85 }), 0, 0, 2.6); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; CON.add(piso);
  { const g = new THREE.Group(); g.position.z = ZF; CON.add(g); pared(g, XL, PU0); pared(g, PU0, PU1, 2.15, HW); pared(g, PU1, XR); g.add(caja(PU0 - XL, 0.1, 0.03, M.navy3, (XL + PU0) / 2, 0.05, 0.015, 0.01)); g.add(caja(XR - PU1, 0.1, 0.03, M.navy3, (PU1 + XR) / 2, 0.05, 0.015, 0.01)); }
  { const g = new THREE.Group(); g.position.x = XL; g.rotation.y = Math.PI / 2; CON.add(g); pared(g, -7.4, -ZF + 0.01); }
  { const g = new THREE.Group(); g.position.x = XR; g.rotation.y = -Math.PI / 2; CON.add(g); pared(g, ZF - 0.01, 7.4); }
  const techo = mesh(new THREE.PlaneGeometry(14, 10), new THREE.MeshBasicMaterial({ color: 0x0b1220 }), 0, HW, 2.6); techo.rotation.x = Math.PI / 2; techo.castShadow = false; CON.add(techo);
  for (const x of [PU0, PU1]) CON.add(caja(0.09, 2.15, 0.16, M.navy3, x, 1.075, ZF + 0.02, 0.01));
  CON.add(caja(PU1 - PU0 + 0.09, 0.09, 0.16, M.navy3, (PU0 + PU1) / 2, 2.15, ZF + 0.02, 0.01));
  // la mesa de consulta de acero: tapa con borde, la goma crema, la columna y la base
  const m = new THREE.Group(); m.position.set(MESA.x, 0, MESA.z); CON.add(m);
  m.add(caja(MESA.w, 0.05, MESA.d, M.acero, 0, MESA.alto - 0.025, 0, 0.02));
  m.add(caja(MESA.w - 0.1, 0.012, MESA.d - 0.1, M.goma, 0, MESA.alto + 0.003, 0, 0.005));
  m.add(mesh(new THREE.CylinderGeometry(0.06, 0.07, MESA.alto - 0.08, 18), M.acero, 0, (MESA.alto - 0.05) / 2, 0));
  m.add(mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.05, 28), M.acero, 0, 0.025, 0));
  // el estante de la pared del fondo (izquierda): dos tablas crema; abajo, frascos; arriba, el fichero de cartón
  const st = new THREE.Group(); st.position.set(-1.55, 0, ZF + 0.18); CON.add(st);
  for (const y of [1.05, 1.5]) st.add(caja(0.95, 0.03, 0.32, M.cr, 0, y, 0, 0.008));
  for (const s of [-1, 1]) st.add(caja(0.03, 0.5, 0.3, M.navy3, s * 0.46, 1.27, 0, 0.006));
  for (let i = 0; i < 3; i++) { st.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.18, 18), M.cr2, -0.3 + i * 0.28, 1.155, 0)); st.add(mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.03, 18), i % 2 ? M.g : M.navy3, -0.3 + i * 0.28, 1.26, 0)); }
  for (let i = 0; i < 4; i++) st.add(caja(0.07, 0.22, 0.2, [M.navy3, M.cr2, M.gd, M.cr][i], -0.3 + i * 0.1, 1.63, 0, 0.01));
  // la mesada baja con la pileta contra la pared izquierda
  const md = new THREE.Group(); md.position.set(XL + 0.32, 0, -0.9); CON.add(md);
  md.add(caja(0.62, 0.05, 1.4, M.cr, 0, 0.9, 0, 0.012)); md.add(caja(0.58, 0.85, 1.36, M.navy3, 0, 0.43, 0, 0.012));
  md.add(caja(0.42, 0.012, 0.46, M.acero, 0.02, 0.905, -0.2, 0.006));
  // el escritorio de Bruno: tapa crema, frente navy3; a la derecha la cajonera (el cajón de arriba es aparte: se abre)
  const e = new THREE.Group(); CON.add(e);
  const ex = (ESC.x0 + ESC.x1) / 2, ez = ESC.z;
  e.add(caja(ESC.x1 - ESC.x0 + 0.04, 0.04, ESC.d + 0.04, M.cr, ex, ESC.alto - 0.02, ez, 0.01));
  e.add(caja(0.04, ESC.alto - 0.04, ESC.d - 0.04, M.navy3, ESC.x0 + 0.04, (ESC.alto - 0.04) / 2, ez, 0.006));
  e.add(caja(ESC.x1 - ESC.x0 - 0.06, 0.32, 0.03, M.navy3, ex, ESC.alto - 0.2, ez - ESC.d / 2 + 0.03, 0.006));
  // la cajonera: el hueco del cajón de arriba (fondo oscuro), el de abajo cerrado
  const cx0 = CJ.x - CJ.w / 2 - 0.03, cx1 = CJ.x + CJ.w / 2 + 0.03;
  e.add(caja(0.03, ESC.alto - 0.04, ESC.d - 0.02, M.navy3, cx0, (ESC.alto - 0.04) / 2, ez, 0.006));
  e.add(caja(0.03, ESC.alto - 0.04, ESC.d - 0.02, M.navy3, cx1, (ESC.alto - 0.04) / 2, ez, 0.006));
  e.add(caja(cx1 - cx0, 0.03, ESC.d - 0.02, M.navy3, CJ.x, CJ.y - CJ.h / 2 - 0.02, ez, 0.006));
  e.add(caja(cx1 - cx0, CJ.y - CJ.h / 2 - 0.05, 0.03, M.navy3, CJ.x, (CJ.y - CJ.h / 2 - 0.05) / 2, ez + ESC.d / 2 - 0.02, 0.006));
  e.add(caja(CJ.w - 0.02, 0.2, 0.02, M.cr2, CJ.x, 0.3, ez + ESC.d / 2 - 0.0, 0.01)); e.add(caja(0.12, 0.025, 0.02, M.navy, CJ.x, 0.34, ez + ESC.d / 2 + 0.015, 0.008));
  e.add(caja(cx1 - cx0 - 0.06, 0.02, ESC.d - 0.06, M.navy, CJ.x, CJ.y - CJ.h / 2 + 0.0, ez, 0.004));
  // el cartel "VETERINARIA INÉS" (placa crema con la huellita) arriba, en la pared del fondo
  const cartelT = lienzo(1400, 300, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "VETERINARIA INÉS", 800, 150, w - 330); x.fillText("VETERINARIA INÉS", 290, h / 2 + 10); huella(x, 150, h / 2 + 10); x.fillStyle = "#5ce611"; x.fillRect(40, h - 30, w - 80, 12); });
  { const c1 = caja(1.3, 0.3, 0.04, M.navy3, -0.45, 2.45, ZF + 0.02, 0.01), c2 = plano(1.25, 0.267, cartelT, -0.45, 2.45, ZF + 0.045); CON.add(c1); CON.add(c2); CARTEL.push(c1, c2); }
  // el póster de la silueta de un perro (líneas navy sobre crema, sin texto) en el azulejo, a la izquierda del estante
  const posterT = lienzo(400, 520, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 14; x.lineJoin = "round"; x.lineCap = "round"; x.strokeRect(24, 24, w - 48, h - 48);
    x.beginPath(); x.moveTo(90, 330); x.quadraticCurveTo(100, 250, 170, 245); x.lineTo(265, 245); x.quadraticCurveTo(300, 200, 285, 160); x.lineTo(300, 130); x.lineTo(325, 175); x.quadraticCurveTo(345, 215, 320, 260); x.lineTo(320, 400); x.moveTo(110, 300); x.lineTo(110, 400); x.moveTo(170, 330); x.lineTo(170, 400); x.moveTo(270, 330); x.lineTo(270, 400); x.moveTo(90, 300); x.quadraticCurveTo(60, 260, 70, 220); x.stroke();
    x.fillStyle = "#5ce611"; x.fillRect(60, 440, w - 120, 22); });
  CON.add(plano(0.46, 0.6, posterT, -2.25, 1.35, ZF + 0.012));
  // ---- LA SALA DE ESPERA (detrás de la puerta): piso, paredes, el banco largo contra el fondo ----
  const ps = mesh(new THREE.PlaneGeometry(4.6, ZF - ZS), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.85 }), 1.6, 0.001, (ZF + ZS) / 2 - 0.1); ps.rotation.x = -Math.PI / 2; ps.castShadow = false; CON.add(ps);
  { const g = new THREE.Group(); g.position.z = ZS; CON.add(g); pared(g, -0.7, 3.9); }
  { const g = new THREE.Group(); g.position.x = 3.9; g.rotation.y = -Math.PI / 2; CON.add(g); pared(g, ZS - 0.01, ZF - 0.2); }
  const ts = mesh(new THREE.PlaneGeometry(4.6, ZF - ZS), new THREE.MeshBasicMaterial({ color: 0x0b1220 }), 1.6, HW, (ZF + ZS) / 2 - 0.1); ts.rotation.x = Math.PI / 2; CON.add(ts);
  const bn = new THREE.Group(); bn.position.set(2.0, 0, ZS + 0.35); CON.add(bn);
  bn.add(caja(2.8, 0.06, 0.44, M.cr, 0, 0.45, 0, 0.02)); for (const x of [-1.3, 0, 1.3]) bn.add(caja(0.06, 0.42, 0.4, M.navy3, x, 0.21, 0, 0.01));
  bn.add(caja(2.8, 0.42, 0.05, M.navy3, 0, 0.72, -0.21, 0.02));
  sombras(CON);
}
fusionar(CON, CARTEL);
// la hoja de la puerta, abierta contra la pared derecha (bisagra en PU1): no se cruza con Bruno ni con Gerardo
const HOJA = new THREE.Group(); HOJA.position.set(PU1 - 0.04, 0, ZF + 0.04); HOJA.rotation.y = 1.5; scene.add(HOJA);
{ HOJA.add(caja(0.86, 2.08, 0.05, M.navy3, -0.43, 1.04, 0, 0.012)); HOJA.add(caja(0.12, 0.05, 0.05, M.cr2, -0.76, 1.0, 0.04, 0.01)); sombras(HOJA); }
// el cajón de arriba del escritorio (se abre en Q4e; la agenda de papel cae adentro)
const CAJON = new THREE.Group(); scene.add(CAJON);
{ const d = ESC.d - 0.08, f = caja(CJ.w, CJ.h, 0.025, M.cr2, 0, 0, 0, 0.008); CAJON.add(f); CAJON.add(caja(0.12, 0.025, 0.02, M.navy, 0, 0.02, 0.02, 0.008));
  CAJON.add(caja(CJ.w - 0.03, 0.012, d, M.cr3, 0, -CJ.h / 2 + 0.015, -d / 2, 0.004));
  for (const s of [-1, 1]) CAJON.add(caja(0.012, CJ.h - 0.03, d, M.cr3, s * (CJ.w / 2 - 0.02), -0.01, -d / 2, 0.004));
  CAJON.add(caja(CJ.w - 0.03, CJ.h - 0.03, 0.012, M.cr3, 0, -0.01, -d + 0.006, 0.004)); sombras(CAJON); }
const ponerCajon = (u) => CAJON.position.set(CJ.x, CJ.y, ESC.z + ESC.d / 2 + 0.0125 + 0.3 * u);

// ---- LA COCINA DE GERARDO (x = KX), de noche: la de vete-racion (pared navy claro, mesada con azulejo crema, damero,
// la lámpara verde) con un CAJÓN en la punta derecha de la mesada que se abre ----
const KX = 40, KZ = -1.8, KXL = -2.6, KXR = 2.6, KH = 2.7;
const COC = new THREE.Group(); COC.position.x = KX; scene.add(COC);
const damero = lienzo(512, 512, (x, w, h) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? "#b9bec4" : "#d9d7c9"; x.fillRect(i * 128, j * 128, 128, 128); } });
damero.wrapS = damero.wrapT = THREE.RepeatWrapping; damero.repeat.set(6, 4.5);
const azuCr = lienzo(512, 256, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#1f3254"; for (let j = 0; j < 4; j++) { x.fillRect(0, j * 64, w, 4); for (let i = 0; i < 4; i++) x.fillRect(i * 128 + (j % 2 ? 64 : 0), j * 64, 4, 64); } });
azuCr.wrapS = azuCr.wrapT = THREE.RepeatWrapping;
const KCJ = { x: 0.32, y: 0.72, w: 0.5, h: 0.16 };   // el cajón de la mesada (local de la cocina)
{
  const piso = mesh(new THREE.PlaneGeometry(KXR - KXL, 4.8), new THREE.MeshStandardMaterial({ map: damero, roughness: 0.85 }), 0, 0, KZ + 2.4); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; COC.add(piso);
  COC.add(mesh(new THREE.BoxGeometry(KXR - KXL, KH, 0.2), M.pared2, 0, KH / 2, KZ - 0.1));
  for (const s of [-1, 1]) { const w = mesh(new THREE.BoxGeometry(0.2, KH, 4.8), M.pared2, s * (KXR + 0.1), KH / 2, KZ + 2.4); COC.add(w); }
  const techo = mesh(new THREE.PlaneGeometry(KXR - KXL, 4.8), new THREE.MeshBasicMaterial({ color: 0x0b1220 }), 0, KH, KZ + 2.4); techo.rotation.x = Math.PI / 2; COC.add(techo);
  const mx0 = -2.4, mx1 = 0.6, mw = mx1 - mx0, mc = (mx0 + mx1) / 2;
  // el frente de la mesada con el hueco del cajón (a la derecha)
  const fz = KZ + 0.3;
  COC.add(caja(KCJ.x - KCJ.w / 2 - mx0, 0.86, 0.58, M.navy3, (mx0 + KCJ.x - KCJ.w / 2) / 2, 0.43, fz, 0.012));
  COC.add(caja(mx1 - (KCJ.x + KCJ.w / 2), 0.86, 0.58, M.navy3, (mx1 + KCJ.x + KCJ.w / 2) / 2, 0.43, fz, 0.012));
  COC.add(caja(KCJ.w, KCJ.y - KCJ.h / 2, 0.58, M.navy3, KCJ.x, (KCJ.y - KCJ.h / 2) / 2, fz, 0.012));
  COC.add(caja(KCJ.w, 0.86 - (KCJ.y + KCJ.h / 2), 0.58, M.navy3, KCJ.x, (0.86 + KCJ.y + KCJ.h / 2) / 2, fz, 0.006));
  COC.add(caja(KCJ.w, KCJ.h, 0.02, M.navy, KCJ.x, KCJ.y, fz - 0.27, 0.004));
  COC.add(caja(mw + 0.04, 0.05, 0.62, M.cr, mc, 0.885, KZ + 0.31, 0.012));
  for (let i = 0; i < 4; i++) COC.add(caja(0.03, 0.12, 0.02, M.cr2, mx0 + 0.3 + i * 0.6, 0.7, KZ + 0.6, 0.008));
  const t = azuCr.clone(); t.needsUpdate = true; t.repeat.set(mw / 0.8, 0.62 / 0.4);
  const az1 = mesh(new THREE.PlaneGeometry(mw, 0.62), new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 }), mc, 0.91 + 0.31, KZ + 0.005); az1.castShadow = false; COC.add(az1);
  COC.add(caja(1.8, 0.7, 0.35, M.navy3, -1.4, 2.0, KZ + 0.18, 0.015)); for (let i = 0; i < 3; i++) COC.add(caja(0.12, 0.025, 0.02, M.cr, -2.0 + i * 0.6, 1.72, KZ + 0.36, 0.008));
  COC.add(caja(0.7, 1.85, 0.66, M.cr, -2.15, 0.925, KZ + 0.95, 0.04)); COC.add(caja(0.03, 0.4, 0.03, M.navy3, -1.83, 1.2, KZ + 1.3, 0.01));
  COC.add(caja(1.1, 1.1, 0.06, M.cr, 1.55, 1.55, KZ + 0.03, 0.01));
  const me = new THREE.Group(); me.position.set(1.7, 0, -0.4); COC.add(me); me.add(caja(0.8, 0.04, 0.6, M.cr, 0, 0.74, 0, 0.012)); for (const [a, b] of [[-0.35, -0.25], [0.35, -0.25], [-0.35, 0.25], [0.35, 0.25]]) me.add(caja(0.04, 0.72, 0.04, M.navy3, a, 0.36, b, 0.008));
  sombras(COC);
}
fusionar(COC);
const VENTANA = mesh(new THREE.PlaneGeometry(0.98, 0.98), new THREE.MeshBasicMaterial({ color: 0x0b1220 }), KX + 1.55, 1.55, KZ + 0.065); scene.add(VENTANA);
{ const lunaT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.beginPath(); x.arc(170, 80, 30, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(184, 72, 28, 0, 7); x.fill(); }); VENTANA.material.map = lunaT; VENTANA.material.color.set(0xffffff); }
const LAMPARA = new THREE.Group(); LAMPARA.position.set(KX - 0.3, KH, -0.6); scene.add(LAMPARA);
{ LAMPARA.add(mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.6, 6), M.navy, 0, -0.3, 0)); const p = mesh(new THREE.CylinderGeometry(0.09, 0.26, 0.22, 28, 1, true), new THREE.MeshStandardMaterial({ color: 0x365f28, roughness: 0.7, side: THREE.DoubleSide }), 0, -0.7, 0); LAMPARA.add(p); LAMPARA.add(mesh(new THREE.SphereGeometry(0.06, 14, 10), new THREE.MeshBasicMaterial({ color: 0xfff6dc }), 0, -0.79, 0)); }
const luzLamp = new THREE.PointLight(0xffe9c2, 0, 6, 1.4); luzLamp.position.set(KX - 0.3, KH - 0.85, -0.6); scene.add(luzLamp);
const KCAJON = new THREE.Group(); scene.add(KCAJON);
{ const d = 0.46; KCAJON.add(caja(KCJ.w - 0.01, KCJ.h - 0.01, 0.025, M.navy3, 0, 0, 0, 0.008)); KCAJON.add(caja(0.16, 0.025, 0.025, M.cr, 0, 0.02, 0.022, 0.008));
  KCAJON.add(caja(KCJ.w - 0.04, 0.012, d, M.cr3, 0, -KCJ.h / 2 + 0.015, -d / 2, 0.004));
  for (const s of [-1, 1]) KCAJON.add(caja(0.012, KCJ.h - 0.03, d, M.cr3, s * (KCJ.w / 2 - 0.025), -0.01, -d / 2, 0.004));
  // adentro: dos repasadores y una cuchara de madera
  KCAJON.add(caja(0.18, 0.025, 0.3, mat(0x365f28, 0.95), -0.1, -KCJ.h / 2 + 0.035, -0.22, 0.01)); KCAJON.add(caja(0.14, 0.025, 0.28, M.cr2, 0.11, -KCJ.h / 2 + 0.035, -0.24, 0.01));
  sombras(KCAJON); }
const ponerKCajon = (u) => KCAJON.position.set(KX + KCJ.x, KCJ.y, KZ + 0.59 + 0.0125 + 0.32 * u);

// =====================================================================================================
// LOS OBJETOS
// =====================================================================================================
// ---- la agenda de papel de controles: tabla navy con clip, hoja crema escrita a mano (textura que cambia con t) ----
const AGW = 768, AGH = 1024;
const agT = lienzo(AGW, AGH, () => {});
const AGENDA = new THREE.Group(); scene.add(AGENDA);
{ AGENDA.add(caja(0.25, 0.335, 0.012, M.navy2, 0, 0, -0.006, 0.01)); const p = plano(0.226, 0.301, agT, 0, -0.008, 0.0015, true); AGENDA.add(p);
  const clip = new THREE.Group(); clip.position.set(0, 0.16, 0.006); AGENDA.add(clip); clip.add(caja(0.1, 0.035, 0.012, M.metal, 0, 0, 0.004, 0.006)); clip.add(caja(0.06, 0.015, 0.02, M.metal, 0, 0.012, 0.01, 0.005)); sombras(AGENDA); }
// e = { modo: "jueves" | "sig", t: [6 tachones 0..1], esc: 0..1 (escribe "Coco · control"), cruz: 0..1 }
const FILAS_J = [["10:00", "Coco · oído"], ["10:20", "Pancho · piel"], ["10:40", "Luna · puntos"], ["11:00", "Negro"], ["11:20", "Lola"], ["11:40", "Kira"]];
const FILAS_S = [["10:00", ""], ["10:20", "Toto · vacuna"], ["10:40", "Mora · puntos"], ["11:00", "Negro · piel"], ["11:20", ""], ["11:40", ""]];
const AG_Y0 = 300, AG_DY = 118, AG_X = 210;
function dibujarAgenda(x, W, H, e) {
  const k = W / AGW; x.save(); x.scale(k, k);
  x.fillStyle = "#f6f3e6"; x.fillRect(0, 0, AGW, AGH);
  x.strokeStyle = "#b9c8dc"; x.lineWidth = 4; for (let y = AG_Y0 + 40; y < AGH - 20; y += AG_DY) { x.beginPath(); x.moveTo(24, y); x.lineTo(AGW - 24, y); x.stroke(); }
  x.strokeStyle = "#e3a59d"; x.lineWidth = 5; x.beginPath(); x.moveTo(190, 150); x.lineTo(190, AGH); x.stroke();
  x.fillStyle = "#16243d"; x.textAlign = "left"; x.textBaseline = "alphabetic";
  x.font = CAVF(700, 92); x.fillText("CONTROLES", 40, 112);
  x.font = CAVF(700, 76); x.fillText(e.modo === "sig" ? "JUEVES (el que viene)" : "JUEVES", 40, 190);
  x.fillStyle = "#16243d"; x.fillRect(36, 214, AGW - 72, 6);
  const filas = e.modo === "sig" ? FILAS_S : FILAS_J;
  filas.forEach(([h, n], i) => {
    const y = AG_Y0 + i * AG_DY;
    x.fillStyle = "#5a6070"; x.font = CAVF(700, 64); x.fillText(h, 30, y + 22);
    x.fillStyle = "#0b1220"; x.font = CAVF(700, 82);
    if (n) x.fillText(n, AG_X, y + 22);
    if (e.modo !== "sig" && (e.t?.[i] ?? 0) > 0) {   // el tachón de birome: una raya gruesa que avanza
      const w = x.measureText(n).width + 30; x.strokeStyle = "#0b1220"; x.lineWidth = 11; x.lineCap = "round";
      x.beginPath(); x.moveTo(AG_X - 14, y - 2); x.lineTo(AG_X - 14 + w * e.t[i], y - 8 - 6 * e.t[i]); x.stroke();
    }
  });
  if (e.modo === "sig") {
    const y = AG_Y0, txt = "Coco · control";
    x.font = CAVF(700, 86); const w = x.measureText(txt).width;
    if (e.esc > 0) { x.save(); x.beginPath(); x.rect(AG_X - 4, y - 90, (w + 8) * e.esc, 130); x.clip(); x.fillStyle = "#0b1220"; x.fillText(txt, AG_X, y + 22); x.restore(); }
    if (e.cruz > 0) {   // la cruz (rojo apagado), en dos trazos rápidos
      x.strokeStyle = "#c7655b"; x.lineWidth = 14; x.lineCap = "round";
      const a = cl(e.cruz * 2), b = cl(e.cruz * 2 - 1), x0 = AG_X - 20, x1 = AG_X + w + 20, y0 = y - 70, y1 = y + 42;
      x.beginPath(); x.moveTo(x0, y0); x.lineTo(lerp(x0, x1, a), lerp(y0, y1, a)); x.stroke();
      if (b > 0) { x.beginPath(); x.moveTo(x1, y0); x.lineTo(lerp(x1, x0, b), lerp(y0, y1, b)); x.stroke(); }
    }
  }
  if (e.rot) { x.fillStyle = "rgba(199,101,91,0.0)"; }
  x.restore();
}
// dónde está la punta de la birome en la hoja (0..1, 0..1), según lo que se está escribiendo
function plumaAgenda(e, fila = 0, avance = 0, modo = "tacha") {
  const y = AG_Y0 + fila * AG_DY;
  if (modo === "cruz") { const a = cl(avance * 2), b = cl(avance * 2 - 1), x0 = AG_X - 20, x1 = AG_X + 560, y0 = y - 70, y1 = y + 42; const [px, py] = avance < 0.5 ? [lerp(x0, x1, a), lerp(y0, y1, a)] : [lerp(x1, x0, b), lerp(y0, y1, b)]; return [px / AGW, py / AGH]; }
  if (modo === "esc") return [(AG_X + 520 * avance) / AGW, (y + 10 + Math.sin(avance * 60) * 18) / AGH];
  return [(AG_X - 14 + 420 * avance) / AGW, (y - 4 - 6 * avance) / AGH];
}
let cAG = "";
function ponerAgenda(e) { const k = JSON.stringify(e); if (k === cAG) return; cAG = k; dibujarAgenda(agT.userData.x, AGW, AGH, e); agT.needsUpdate = true; }
// un punto de la hoja (u, v en 0..1) en el mundo
const enHoja = (u, v, alto = 0.004) => { AGENDA.updateMatrixWorld(true); return AGENDA.localToWorld(V3((u - 0.5) * 0.226, (0.5 - v) * 0.301 - 0.008, alto)); };
// la birome de Bruno
const PUNTA = V3(0, 0, 0), MANOP = V3(0, 0, 0);
const BIROME = crearLapicera(); BIROME.scale.setScalar(1.4); scene.add(BIROME); sombras(BIROME);
// ---- el otoscopio: mango negro con estrías, cabeza crema, el cono negro adelante (origen en el medio del mango) ----
const OTO = new THREE.Group(); scene.add(OTO);
{ OTO.add(mesh(new THREE.CylinderGeometry(0.018, 0.016, 0.12, 16), M.negro, 0, 0, 0));
  for (let i = 0; i < 5; i++) { const r = mesh(new THREE.TorusGeometry(0.018, 0.003, 6, 16), M.negro, 0, -0.04 + i * 0.018, 0); r.rotation.x = Math.PI / 2; OTO.add(r); }
  OTO.add(mesh(new THREE.CylinderGeometry(0.02, 0.018, 0.012, 16), M.metal, 0, 0.065, 0));
  const cab = new THREE.Group(); cab.position.set(0, 0.095, 0); OTO.add(cab);
  cab.add(mesh(new THREE.SphereGeometry(0.03, 18, 14), M.cr, 0, 0, 0, 1, 0.9, 1));
  const cono = mesh(new THREE.CylinderGeometry(0.006, 0.019, 0.045, 16), M.negro, 0, 0, 0.045); cono.rotation.x = Math.PI / 2; cab.add(cono);
  const lente = mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.008, 16), mat(0x8fb0c8, 0.15, { metalness: 0.2 }), 0, 0.004, -0.028); lente.rotation.x = Math.PI / 2; cab.add(lente);
  OTO.scale.setScalar(1.25); sombras(OTO); }
const OTO_PUNTA = V3(0, 0.095, 0.068);   // la punta del cono (local)
// ---- el frasco de gotas para el oído (sin marca): blanco, tapa gotero crema, etiqueta crema con huella verde ----
const etiT = lienzo(512, 256, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, 26); x.fillRect(0, h - 26, w, 26); x.fillStyle = "#3fa60a"; huella(x, 92, 120, 0.75); x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = CAVF(700, 72); x.fillText("COCO · OÍDO", 170, 98); x.font = CAVF(700, 60); x.fillText("2 por día", 176, 172); });
const FRASCO = new THREE.Group(); scene.add(FRASCO);
{ FRASCO.add(mesh(new THREE.CylinderGeometry(0.026, 0.028, 0.07, 24), M.frasco, 0, 0.035, 0));
  FRASCO.add(mesh(new THREE.CylinderGeometry(0.016, 0.026, 0.016, 24), M.frasco, 0, 0.078, 0));
  const tapa = mesh(new THREE.CylinderGeometry(0.014, 0.017, 0.022, 20), M.cr2, 0, 0.096, 0); FRASCO.add(tapa);
  FRASCO.add(mesh(new THREE.CylinderGeometry(0.003, 0.009, 0.03, 14), M.cr, 0, 0.122, 0));
  const et = mesh(new THREE.CylinderGeometry(0.0285, 0.0295, 0.048, 32, 1, true, -Math.PI * 0.75, Math.PI * 1.5), new THREE.MeshStandardMaterial({ map: etiT, roughness: 0.7 }), 0, 0.035, 0); FRASCO.add(et);
  FRASCO.scale.setScalar(1.6); sombras(FRASCO); }
// ---- la tablet de Bruno (en la mano) y la del escritorio (en atril) ----
const pantH = lienzo(900, 1272, () => {});
const TABH = new THREE.Group(); scene.add(TABH);
{ TABH.add(caja(0.25, 0.345, 0.016, M.navy, 0, 0, 0, 0.012)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.228, 0.322), new THREE.MeshBasicMaterial({ map: pantH, toneMapped: false })); p.position.set(0, 0, 0.009); TABH.add(p); sombras(TABH); }
const pantT = lienzo(900, 1272, () => {});
const TABM = new THREE.Group(); scene.add(TABM);
{ const pv = new THREE.Group(); pv.rotation.x = -0.3; TABM.add(pv); pv.add(caja(0.25, 0.345, 0.016, M.navy, 0, 0.19, 0, 0.012)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.228, 0.322), new THREE.MeshBasicMaterial({ map: pantT, toneMapped: false })); p.position.set(0, 0.19, 0.009); pv.add(p); TABM.add(caja(0.14, 0.014, 0.14, M.navy3, 0, 0.007, -0.03, 0.005)); const ap = caja(0.1, 0.2, 0.012, M.navy3, 0, 0.1, -0.075, 0.005); ap.rotation.x = 0.2; TABM.add(ap); sombras(TABM); }
TABM.position.set(0.42, ESC.alto, ESC.z - 0.05); TABM.rotation.y = 0.12;
// ---- el celular de Gerardo (en la mesada de la cocina) y el de Inés (a la oreja, Q3) ----
const pantG = lienzo(520, 1060, () => {});
const celG = crearCelular(pantG, 0xefeee5, 0.08, 0.162); celG.scale.setScalar(1.4); scene.add(celG);
const pantI = lienzo(520, 1060, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); });
const celI = crearCelular(pantI, 0x365f28, 0.08, 0.162); celI.scale.setScalar(1.3); scene.add(celI);
// ---- el mate de Bruno en el escritorio ----
const MATE = crearMate(); MATE.position.set(0.24, ESC.alto, ESC.z + 0.12); scene.add(MATE);

// =====================================================================================================
// LOS PERSONAJES Y COCO
// =====================================================================================================
const bruno = crearPersonaje({ ...ELENCO.bruno, dedos: true, parpadeoCada: 999 });
const gerardo = crearPersonaje({ ...ELENCO.gerardo, dedos: true, parpadeoCada: 999 });
const ines = crearPersonaje({ ...ELENCO.ines, sinFlequillo: true, dedos: true, parpadeoCada: 999 });
// (r1 arte) las cejas de Inés quedaban dibujadas encima del flequillo: más abajo (y en poseInes, alto ≤ 0,1)
ines.cabeza.traverse((o) => { if (o.isMesh && o.material?.color?.getHex?.() === 0x5a4636) o.position.y -= 0.035; });
const TODOS = [bruno, gerardo, ines];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// el estetoscopio navy de Inés (al cuello)
{ const pts = [V3(-0.05, 0.31, 0.19), V3(-0.1, 0.44, 0.14), V3(-0.1, 0.53, 0.0), V3(0, 0.55, -0.1), V3(0.1, 0.53, 0.0), V3(0.1, 0.44, 0.14), V3(0.07, 0.36, 0.19)];
  ines.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.011, 8), M.navy)); const c = mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.016, 20), M.metal, -0.05, 0.3, 0.2); c.rotation.x = Math.PI / 2 - 0.25; ines.cuerpo.add(c); }
const COCO_K = 0.74;
const coco = crearPerro({ ...PERROS.coco, escala: COCO_K });
scene.add(coco.raiz); coco.raiz.traverse((o) => { if (o.isMesh) o.receiveShadow = false; });
function ponerPerro(d, p) { d.poner(p); d.panuelo.visible = false; d.curita.visible = false; d.raiz.updateMatrixWorld(true); }

// =====================================================================================================
// LA INTERFAZ (chat genérico: la veterinaria entra a la izquierda en navy, lo que manda el dueño a la derecha en crema;
// el panel de la tablet). Sin colores ni logo de ninguna app.
// =====================================================================================================
function boton(x, X, Y, w, h, txt, { on = false, apretado = 0, px = 60, fondo = VRD, tinta = NAV } = {}) {
  x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(X + 6, Y + 8, w, h, h / 2); x.fill();
  const dy = on ? 6 : 0; x.fillStyle = on ? NAV : fondo; x.strokeStyle = NAV; x.lineWidth = 6; x.beginPath(); x.roundRect(X, Y + dy, w, h, h / 2); x.fill(); x.stroke();
  x.fillStyle = on ? VRD : tinta; ajustar(x, txt, 900, px, w - 40); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, X + w / 2, Y + h / 2 + 4 + dy);
  if (apretado > 0) { x.fillStyle = `rgba(11,18,32,${0.3 * apretado})`; x.beginPath(); x.arc(X + w * 0.6, Y + h / 2 + 8, 70 * (0.5 + 0.5 * apretado), 0, 7); x.fill(); }
}
// la burbuja de la veterinaria (entrante, a la izquierda, navy con texto crema) o la del dueño (saliente, derecha, crema)
function burbujaV(x, W, y, lineas, { px = 54, hora = "", sale = false, ok = false } = {}) {
  x.font = F(700, px); const ancho = Math.min(W - 60, Math.max(...lineas.map((l) => x.measureText(l).width), 150) + 64);
  const h = lineas.length * px * 1.24 + 36 + (hora ? 58 : 0), X = sale ? W - 26 - ancho : 26;
  x.fillStyle = sale ? CRM : NAV2; x.strokeStyle = NAV; x.lineWidth = 5;
  x.beginPath(); x.roundRect(X, y, ancho, h, sale ? [30, 8, 30, 30] : [8, 30, 30, 30]); x.fill(); x.stroke();
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = sale ? NAV : CRM; x.font = F(700, px);
  lineas.forEach((l, i) => x.fillText(l, X + 32, y + 18 + px * 0.62 + i * px * 1.24));
  if (hora) { x.fillStyle = sale ? "#5a6070" : "#b9c2d4"; x.font = F(700, 50); x.textAlign = "right"; x.fillText(hora, X + ancho - (ok ? 70 : 24), y + h - 32); if (ok) tilde(x, X + ancho - 42, y + h - 29, 24, VRD, 7); }
  return h + 22;
}
function tarjetaOk2(x, X, Y, w, h, l1, l2) {
  x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(X + 8, Y + 10, w, h, 34); x.fill();
  x.fillStyle = VRD; x.strokeStyle = NAV; x.lineWidth = 8; x.beginPath(); x.roundRect(X, Y, w, h, 34); x.fill(); x.stroke();
  x.fillStyle = NAV; x.beginPath(); x.arc(X + 80, Y + h / 2, 50, 0, 7); x.fill(); tilde(x, X + 81, Y + h / 2 + 2, 46, VRD, 14);
  x.fillStyle = NAV; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, l1, 900, 66, w - 180); x.fillText(l1, X + 152, Y + h * 0.34);
  ajustar(x, l2, 800, 54, w - 180); x.fillText(l2, X + 152, Y + h * 0.72);
}
// Q1i · la indicación y el control en el celular de Gerardo. e = { toque, ok }
function dibujarIndicacion(x, W, H, e) {
  cabChat(x, W, H, "Veterinaria Inés", "Jueves 26/11", AV_VET);
  let y = 222;
  y += burbujaV(x, W, y, ["Coco · Gotas en el oído,", "2 veces por día,", "hasta el control", "(aunque lo veas bien)."], { px: 64, hora: "18:12" }) + 10;
  y += burbujaV(x, W, y, ["Control:", "jueves 3/12 · 10:00"], { px: 76 }) + 24;
  if (e.ok) tarjetaOk2(x, 30, y, W - 60, 240, "Control reservado", "Jueves 3/12 · 10:00");
  else { const bw = (W - 90) / 2; boton(x, 30, y + 10, bw, 170, "Reservar", { px: 66, apretado: e.toque }); boton(x, 60 + bw, y + 10, bw, 170, "Otro horario", { px: 50, fondo: CRM }); }
}
// Q2i · "¿Cómo sigue Coco?" con Bien / Igual / Peor; toca Bien y llega la respuesta. e = { toque, bien, resp }
function dibujarSeguimiento(x, W, H, e) {
  cabChat(x, W, H, "Veterinaria Inés", "Domingo 29/11", AV_VET);
  let y = 222;
  y += burbujaV(x, W, y, ["¿Cómo sigue Coco?"], { px: 74, hora: "21:00" }) + 8;
  const bw = (W - 100) / 3;
  if (!e.bien) { ["Bien", "Igual", "Peor"].forEach((b, i) => boton(x, 30 + i * (bw + 20), y + 6, bw, 160, b, { px: 66, fondo: i === 0 ? VRD : CRM, apretado: i === 0 ? e.toque : 0 })); y += 200; }
  else { y += burbujaV(x, W, y, ["Bien"], { px: 76, sale: true, hora: "21:01", ok: true }) + 8; }
  if (e.resp) burbujaV(x, W, y, ["¡Qué bueno! Seguí con", "las gotas hasta el jueves,", "aunque lo veas bien.", "Te esperamos 10:00."], { px: 58, hora: "21:01" });
}
// la tablet de Bruno: Q1 "Enviar indicaciones y control" (toca → Enviado ✓); Q4 los controles de hoy
function dibujarTabBruno(x, W, H, e) {
  x.fillStyle = CRM; x.fillRect(0, 0, W, H); x.fillStyle = NAV2; x.fillRect(0, 0, W, 190); x.fillStyle = VRD; x.fillRect(0, 190, W, 10);
  avatar(x, AV_VET, 100, 95, 60); x.fillStyle = CRM; x.textAlign = "left"; x.textBaseline = "middle";
  if (e.modo === "q1") {
    ajustar(x, "Consulta · Coco", 900, 76, W - 210); x.fillText("Consulta · Coco", 186, 95);
    let y = 250; x.fillStyle = NAV; x.font = F(800, 60); x.fillText("Gotas · 2 por día", 50, y + 30); y += 100; x.fillText("Control: 7 días", 50, y + 30); y += 140;
    if (e.ok) { x.fillStyle = VRD; x.strokeStyle = NAV; x.lineWidth = 8; x.beginPath(); x.roundRect(40, y, W - 80, 330, 40); x.fill(); x.stroke(); okCirc(x, 150, y + 165, 70, NAV); x.fillStyle = NAV; x.font = F(900, 96); x.fillText("Enviado", 250, y + 165); }
    else boton(x, 40, y, W - 80, 330, "Enviar indicaciones y control", { px: 80, apretado: e.toque });
    return;
  }
  ajustar(x, "Controles · hoy", 900, 76, W - 210); x.fillText("Controles · hoy", 186, 95);
  let y = 240;
  const fila = (a, b, ok, col = NAV) => { x.fillStyle = "#ffffff"; x.strokeStyle = NAV2; x.lineWidth = 6; x.beginPath(); x.roundRect(30, y, W - 60, 190, 28); x.fill(); x.stroke(); x.fillStyle = NAV; x.textAlign = "left"; x.font = F(900, 80); x.fillText(a, 66, y + 66); x.fillStyle = col; ajustar(x, b, 800, 58, W - 260); x.fillText(b, 66, y + 142); if (ok) okCirc(x, W - 110, y + 95, 54); y += 214; };
  fila("Coco · 10:00", e.n >= 1 ? "Llegó" : "Reservado", e.n >= 1, VERD);
  fila("Pancho · 10:20", "Vino el lunes", true, VERD);
  fila("Lola · 10:40", "Reservado", true, NAV2);
  fila("Negro · 11:00", "Reservado", true, NAV2);
}
// Q3i · el panel de controles de esta semana en la tablet del escritorio. e = { toque }
function dibujarPanel(x, W, H, e) {
  x.fillStyle = CRM; x.fillRect(0, 0, W, H); x.fillStyle = NAV2; x.fillRect(0, 0, W, 190); x.fillStyle = VRD; x.fillRect(0, 190, W, 10);
  avatar(x, AV_VET, 100, 95, 60); x.fillStyle = CRM; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "Controles · esta semana · 6", 900, 66, W - 210); x.fillText("Controles · esta semana · 6", 186, 95);
  // "Para llamar: 2"
  let y = 228; x.fillStyle = "#f3d9d5"; x.strokeStyle = ROJ; x.lineWidth = 6; x.beginPath(); x.roundRect(30, y, W - 60, 120, 60); x.fill(); x.stroke();
  x.fillStyle = "#8f3f38"; x.font = F(900, 66); x.textAlign = "center"; x.fillText("Para llamar: 2", W / 2, y + 64);
  y += 150;
  const fila = (nombre, estado, col, llamar, apretado = 0, ok = false) => {
    const h = 250; x.fillStyle = "#ffffff"; x.strokeStyle = col === ROJ ? ROJ : NAV2; x.lineWidth = col === ROJ ? 8 : 5; x.beginPath(); x.roundRect(30, y, W - 60, h, 28); x.fill(); x.stroke();
    x.textAlign = "left"; x.fillStyle = NAV; x.font = F(900, 78); x.fillText(nombre, 64, y + 70);
    x.fillStyle = col; ajustar(x, estado, 800, 56, llamar ? W - 400 : W - 140); x.fillText(estado, 64, y + 172);
    if (ok) okCirc(x, W - 100, y + 70, 40);
    if (llamar) boton(x, W - 330, y + 110, 270, 116, "Llamar", { px: 58, fondo: col === ROJ ? VRD : CRM, apretado });
    y += h + 22;
  };
  fila("Coco", "Reservado ✓ · Bien", VERD, false, 0, true);
  fila("Pancho", "Reservado ✓ · Peor", ROJ, true, e.toque);
  fila("Luna", "Sin reservar", "#7a7f8a", true);
}
// P1g · la agenda a pantalla (papel con sombra dura)
const INS_AG = (() => { const I = { g: new THREE.Group() }; crearFondoInserto(I.g, [0x0b1220, 0x16243d, 0x16243d]); const c = crearCelInserto(900, 1200, 540, 1010, 22, { funda: 0x16243d }); I.g.add(c.g); I.tex = c.tex; pegarACamara(I.g, camera, 10); I.g.visible = false; return I; })();
const INS_P = inserto([0x16243d, 0x365f28, 0x365f28], 860, 1180, 1010, 34, { camara: true, funda: 0xefeee5 });   // el celular de Gerardo
const INS_T = inserto([0x0b1220, 0x1f3254, 0x1f3254], 900, 1272, 1000, 46, { funda: 0x0b1220 });              // la tablet del escritorio
const INSERTOS = [INS_AG, INS_P, INS_T];
let cI = "", cPa = "", cTa = "", cTh = "", cG = "", cTm = "";
function upd(I, W, H, f, e, kk, prev) { const k = kk + JSON.stringify(e); if (k === prev) return prev; f(I.tex.userData.x, W, H, e); I.tex.needsUpdate = true; return k; }
const tq = (t, t0) => Math.round(Math.sin(sg(t, t0 - 0.12, t0 + 0.1) * Math.PI) * 4) / 4;
// el estado de la agenda de papel en t
function estadoAgenda(t) {
  if (t >= T.p4d - 0.01 && t < P1) return { modo: "sig", esc: Math.round(sg(t, T.escribe, T.escribe + 0.65) * 16) / 16, cruz: Math.round(sg(t, T.cruz, T.cruz + 0.3) * 8) / 8 };
  if (t >= P2) return { modo: "sig", esc: 1, cruz: 1 };
  const k = (a, d) => Math.round(sg(t, a, a + d) * 8) / 8;
  const r = (i) => k(T.tachaR + i * 0.12, 0.16);
  return { modo: "jueves", t: [k(T.tacha1, 0.3), k(T.tacha2, 0.3), k(T.tacha3, 0.3), r(0), r(1), r(2)] };
}
function dibujarInterfaz(t) {
  const pa = planoActual;
  if (pa === "P1g") cI = upd(INS_AG, 900, 1200, dibujarAgenda, estadoAgenda(t), "ag", cI);
  if (pa === "Q1i") cPa = upd(INS_P, 860, 1180, dibujarIndicacion, { toque: tq(t, T.reservar), ok: t >= T.reservado }, "in", cPa);
  if (pa === "Q2i") cPa = upd(INS_P, 860, 1180, dibujarSeguimiento, { toque: tq(t, T.bien), bien: t >= T.bien + 0.1, resp: t >= T.resp }, "se", cPa);
  if (pa === "Q3i") cTa = upd(INS_T, 900, 1272, dibujarPanel, { toque: tq(t, T.llamar) }, "pa", cTa);
  // las pantallas en 3D
  { const e = t < T.q2 ? { modo: "q1", toque: tq(t, T.toca), ok: t >= T.enviado } : { modo: "q4", n: t >= T.b18 ? 1 : 0 }; const k = JSON.stringify(e); if (k !== cTh) { cTh = k; dibujarTabBruno(pantH.userData.x, 900, 1272, e); pantH.needsUpdate = true; } }
  { const k = t >= T.q3 ? "p" : ""; if (k && k !== cTm) { cTm = k; dibujarPanel(pantT.userData.x, 900, 1272, { toque: 0 }); pantT.needsUpdate = true; } }
  { const k = t >= T.vibra2 ? "on" : "off"; if (k !== cG) { cG = k; const x = pantG.userData.x; x.fillStyle = k === "on" ? "#16243d" : "#0b1220"; x.fillRect(0, 0, 520, 1060); if (k === "on") { x.fillStyle = "#efeee5"; x.font = F(800, 110); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("21:00", 260, 220); x.fillStyle = "#efeee5"; x.beginPath(); x.roundRect(30, 400, 460, 240, 36); x.fill(); avatar(x, AV_VET, 110, 470, 50); x.fillStyle = "#0b1220"; x.font = F(900, 46); x.textAlign = "left"; x.fillText("Veterinaria Inés", 176, 470); x.font = F(700, 42); x.fillText("¿Cómo sigue Coco?", 60, 580); } pantG.needsUpdate = true; } }
}

// =====================================================================================================
// LAS TARJETAS (globos, chips, rótulos)
// =====================================================================================================
const GL = {
  cJue: chip("Jueves, 10:00. Controles.", 56), c3s: chip("Tres semanas después.", 58), cCons: chip("Jueves 26/11, 18:00. Consulta.", 50),
  cDom: chip("Domingo, 21:00.", 62), cLun: chip("Lunes.", 62), cJue2: chip("Jueves, 10:00. Controles.", 56),
  i1: crearGlobo(["¿[Coco?]"], 84), b2: crearGlobo(["No [vino.]"], 84), i3: crearGlobo(["¿[Pancho?]"], 84), b4: crearGlobo(["No [vino.]"], 76),
  i5: crearGlobo(["¿[Luna?]"], 80), b6: crearGlobo(["[Tampoco.]"], 84),
  rot0: crearRotulo([["Vinieron: 0 de 6", ROJO_T, 76]], 76),
  g7: crearGlobo(["Doctora, volvió", "lo del [oído.]"], 70), i8: crearGlobo(["¿Y las [gotas?]"], 76), g9: crearGlobo(["Las dejé.", "Se le veía [bien.]"], 70),
  i10: crearGlobo(["Se le [veía.]"], 84),
  i11a: crearGlobo(["Gotas hasta el", "control del [jueves.]"], 70), i11b: crearGlobo(["Aunque lo", "veas [bien.]"], 76),
  g12: crearGlobo(["¿Y si se le ve bien,", "no [vengo?]"], 68), i13: crearGlobo(["[Venís.]"], 92),
  rotP: crearRotulo([["Este mes: 22 controles", null, 58], ["vinieron 6", null, 58], ["16 × $ 900 = $ 14.400", ROJO_T, 76]], 58),
  g12b: crearGlobo(["¿Y si se le ve bien,", "no [vengo?]"], 68), b15: crearGlobo(["Ya tenés [turno.]"], 76),
  rq1: crearRotulo([["Sale de la consulta", "#5ce611", 54], ["con el control reservado", "#5ce611", 54]], 54),
  rq2: crearRotulo([["A los días", "#5ce611", 56], ["le pregunta cómo sigue", "#5ce611", 56]], 56),
  g16: crearGlobo(["Dale, Coco.", "Hasta el [jueves.]"], 72),
  rq3: crearRotulo([["Los que no reservaron", "#5ce611", 52], ["o están peor, para llamar", "#5ce611", 52]], 52),
  i17: crearGlobo(["Hola. ¿Pancho", "está peor?", "Traelo [hoy.]"], 66),
  i1b: crearGlobo(["¿[Coco?]"], 84), b18: crearGlobo(["[Llegó.]"], 88), i3b: crearGlobo(["¿[Pancho?]"], 84), b19: crearGlobo(["Vino el [lunes.]"], 76),
  i20: crearGlobo(["Ahora sí.", "Está [bien.]"], 76), g21: crearGlobo(["Se le [veía.]"], 84),
  cont: crearTarjeta(900, 150, () => {}, { fondo: "#16243d", borde: C.cr }),
};
let contK = -1;
function ponerCont(t, cx, cy, orden = 2) {
  const u = eio(sg(t, T.cont, T.cont + 0.5)), n = Math.round(lerp(6, 20, u));
  if (n !== contK) { contK = n; redibujar(GL.cont, (x, W, H) => { x.textBaseline = "middle"; x.textAlign = "left"; x.font = F(800, 56); x.fillStyle = "#efeee5"; const a = "Vinieron a control: ", b = String(n), c2 = " de 22"; x.font = F(800, 56); const wa = x.measureText(a).width; x.font = F(900, 96); const wb = x.measureText("20").width; x.font = F(800, 56); const wc = x.measureText(c2).width; let X = (W - wa - wb - wc) / 2; x.fillText(a, X, H / 2 + 4); X += wa; x.font = F(900, 96); x.fillStyle = n >= 20 ? "#5ce611" : "#ff9d92"; x.textAlign = "center"; x.fillText(b, X + wb / 2, H / 2 + 6); X += wb; x.textAlign = "left"; x.font = F(800, 56); x.fillStyle = "#efeee5"; x.fillText(c2, X, H / 2 + 4); }); }
  ponerGlobo(GL.cont, cx, cy, t < T.cont ? 0 : 0.75 + 0.25 * bk(sg(t, T.cont, T.cont + 0.18)), null, orden);
}
const GUIAS = [crearGuia()];

// =====================================================================================================
// LUGARES
// =====================================================================================================
const IN_M = { x: -0.64, z: -0.4 };     // Inés a la izquierda de la mesa
const GE_M = { x: 0.74, z: -0.56 };     // Gerardo a la derecha de la mesa
const BR_P = { x: 1.0, z: -1.18 };      // Bruno delante del escritorio, al lado de la puerta (P1, Q4)
const IN_P = { x: -0.42, z: -1.0 };     // Inés detrás de la mesa, a la izquierda (P1, Q4)
const BR_E = { x: 1.36, z: -1.32 };     // Bruno en la punta del escritorio (escribe; el cajón)
const BR_Q1 = { x: -0.25, z: -1.35 };     // (r1 arte) Bruno con la tablet detrás de la mesa, entre Coco y Gerardo (Q1): se lo ve entero
const IN_E = { x: 0.62, z: -1.08 };     // Inés delante del escritorio, al teléfono (Q3)
const IN_C = { x: -0.42, z: 0.28 };     // Inés a cámara (cierre)
const GE_K = { x: KX + 0.98, z: -0.92 };// Gerardo en la cocina, en la punta de la mesada
const COCO_M = { x: 0.06, y: MESA.alto + 0.006, z: -0.5 };
const giroA = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
const AG_MESA = V3(0.9, ESC.alto + 0.006, ESC.z - 0.04);   // la agenda sobre el escritorio
// =====================================================================================================
// CÁMARA: PLANOS [nombre, desde, claves | null (inserto)]; clave [t, px, py, pz, mx, my, mz, fov]
// =====================================================================================================
const CK = (globalThis.__CK || {});
const K0 = CK.K0 || [-0.35, 1.8, 2.9, 0.25, 1.0, -0.9, 52];          // el cuadro 0 (y Q4): la mesa vacía, Inés, Bruno en la puerta
const KQ4 = CK.KQ4 || [-0.05, 1.8, 3.35, 0.5, 1.0, -0.95, 52];   // (r2) Bruno entero y separado          // Q4: el mismo lugar, más abierto (entra Bruno detrás de Gerardo)
const KB = CK.KB || [-0.1, 1.6, 0.9, 1.0, 1.3, -1.2, 40];        // Bruno en la puerta
const KI = CK.KI || [1.05, 1.55, -0.3, -0.42, 1.35, -1.0, 46];   // (r1 arte) 3/4 de frente           // Inés
const KG = CK.KG || [0.1, 1.55, 1.95, 0.45, 1.1, -0.85, 48];           // Gerardo entra con Coco
const KCO = CK.KCO || [-0.32, 1.5, 0.85, 0.06, 1.3, -0.5, 44];   // (r1 arte) Coco más abajo: el globo va arriba        // Coco de cerca
const KD = CK.KD || [0.05, 1.75, 3.6, 0.05, 1.15, -0.5, 50];   // (r1 arte) más abierto: Gerardo entero            // los dos, de frente
const KF = CK.KF || [0.05, 1.7, 3.4, 0.05, 1.15, -0.5, 50];          // el frasco (por encima del hombro de Inés)
const KOTS = CK.KOTS || [-0.3, 1.5, 1.35, 0.72, 1.1, -0.62, 46];   // (r1) Gerardo recibe el frasco, por encima del hombro de Inés
const KGE = CK.KGE || [-0.45, 1.75, 0.5, 0.84, 1.36, -0.68, 42];   // (r1 arte) 3/4 de frente, desde el lado de Inés       // Gerardo
const KAG = CK.KAG || [0.35, 1.55, -1.2, 0.9, 0.78, -1.75, 34];         // la agenda sobre el escritorio (desde arriba)
const KI2 = CK.KI2 || [0.6, 1.55, 0.45, -0.64, 1.35, -0.4, 46];   // (r1 arte) de frente       // Inés en la mesa (P2f, P4c)
const KI3 = CK.KI3 || [-0.15, 1.75, 2.1, -0.05, 1.25, -0.95, 44];   // Q4f: Inés, Coco y la mesa (de frente; de cerca Coco la tapaba)
const KBE = CK.KBE || [0.2, 1.45, 0.15, 1.36, 1.15, -1.32, 46];   // (r1 arte) Bruno de frente, más cerca        // Bruno en el escritorio
const KQ1C = CK.KQ1C || [-0.55, 1.55, 0.55, -0.27, 1.36, -1.35, 44];   // (r1 arte) Bruno de frente, Gerardo fuera      // Bruno con la tablet (Q1)
const KQ3 = CK.KQ3 || [0.55, 1.55, 0.95, 0.6, 1.38, -1.08, 42];        // Inés al teléfono
const KQ4C = CK.KQ4C || [0.75, 1.45, 1.25, -0.2, 1.2, -0.45, 44];   // (r1 arte) del lado de Coco: Inés le mira el oído      // el otoscopio en la oreja de Coco
const KQ4E = CK.KQ4E || [1.5, 1.35, -0.35, 0.9, 0.6, -1.4, 42];       // el cajón del escritorio
const KC = CK.KC || [-0.3, 1.45, 2.6, -0.2, 1.15, -0.2, 44];           // el cierre
const KK = CK.KK || [KX - 0.6, 1.5, 1.2, KX + 0.6, 0.95, -1.0, 48];  // la cocina
const KKB = CK.KKB || [KX - 0.4, 1.5, 1.6, KX + 0.65, 1.05, -0.9, 46];// la cocina, Gerardo y Coco
const off = (k, d) => k.map((v, i) => v + (d[i] ?? 0));
const PLANOS = [
  ["P1", 0, [[0, ...K0], [T.p1b, ...off(K0, [0.06, 0, -0.12, 0, 0, 0, -1])]]],
  ["P1b", T.p1b, [[T.p1b, ...KB], [T.p1c, ...off(KB, [0.03, 0, 0.05, 0, 0, 0, -1])]]],
  ["P1c", T.p1c, [[T.p1c, ...KI], [T.p1d, ...off(KI, [0.03, 0, 0.05, 0, 0, 0, -1])]]],
  ["P1d", T.p1d, [[T.p1d, ...off(KB, [0.05, 0, 0.08, 0, 0, 0, -2])], [T.p1e, ...off(KB, [0.08, 0, 0.12, 0, 0, 0, -3])]]],
  ["P1e", T.p1e, [[T.p1e, ...off(KI, [0.05, 0, 0.08, 0, 0, 0, -3])], [T.p1f, ...off(KI, [0.08, 0, 0.12, 0, 0, 0, -4])]]],
  ["P1f", T.p1f, [[T.p1f, ...K0], [T.p1g, ...off(K0, [0.05, 0, -0.1, 0, 0, 0, -1])]]],
  ["P1g", T.p1g, null],
  ["P2", T.p2, [[T.p2, ...KG], [T.p2c, ...off(KG, [0.03, 0, -0.1, 0, 0, 0, -1])]]],
  ["P2c", T.p2c, [[T.p2c, ...KCO], [T.p2d, ...off(KCO, [0, 0, -0.06, 0, 0, 0, -1])]]],
  ["P2d", T.p2d, [[T.p2d, ...KD], [T.p2e, ...off(KD, [0, 0, -0.12, 0, 0, 0, -1])]]],
  ["P2e", T.p2e, [[T.p2e, ...off(KCO, [0, 0, 0.03, 0, 0, 0, 0])], [T.p2f, ...off(KCO, [0, 0, -0.05, 0, 0, 0, -1])]]],
  ["P2f", T.p2f, [[T.p2f, ...KI2], [T.p4, ...off(KI2, [0.03, 0, 0.06, 0, 0, 0, -2])]]],
  ["P4", T.p4, [[T.p4, ...KF], [T.p4b, ...off(KF, [0.04, 0, -0.08, 0, 0, 0, -1])]]],
  // (r1 sonido/arte) en el pase del frasco corta a Gerardo por encima del hombro de Inés y empuja hasta su 3/4 de frente
  ["P4b", T.pase, [[T.pase, ...KOTS], [T.p4b, ...off(KGE, [-0.05, 0.02, 0.25, 0.12, 0, 0, 2])], [T.p4c, ...off(KGE, [0.05, 0, -0.05, 0, 0, 0, -1])]]],
  ["P4c", T.p4c, [[T.p4c, 0.66, 1.58, 0.62, -0.58, 1.3, -0.55, 50], [T.p4d, 0.7, 1.58, 0.68, -0.58, 1.3, -0.55, 47]]],   // (r2) Coco (echado) fuera del cuadro
  ["P4d", T.p4d, [[T.p4d, ...KAG], [T.p4e, ...off(KAG, [0, -0.04, 0.0, 0, 0, 0, -2])]]],
  ["P4e", T.p4e, [[T.p4e, ...KBE], [P1, ...off(KBE, [0.03, 0, -0.08, 0, 0, 0, -1])]]],
  // ---- parte 2 ----
  ["Q1", P2, [[P2, ...KD], [T.q1c, ...off(KD, [0, 0, -0.14, 0, 0, 0, -1])]]],   // (ronda 1: sin "Aunque lo veas bien." ni Q1b)
  ["Q1c", T.q1c, [[T.q1c, ...KQ1C], [T.q1i, ...off(KQ1C, [0.03, 0, 0.06, 0, 0, 0, -2])]]],
  ["Q1i", T.q1i, null],
  ["Q2", T.q2, [[T.q2, ...KK], [T.q2i, ...off(KK, [-0.03, 0, -0.1, 0, 0, 0, -1])]]],
  ["Q2i", T.q2i, null],
  ["Q2b", T.q2b, [[T.q2b, ...KKB], [T.q3, ...off(KKB, [0.02, 0, -0.06, 0, 0, 0, -1])]]],
  ["Q3i", T.q3, null],
  ["Q3b", T.q3b, [[T.q3b, ...KQ3], [T.q4, ...off(KQ3, [0.02, 0, -0.1, 0, 0, 0, -1])]]],
  ["Q4", T.q4, [[T.q4, ...KQ4], [T.q4b, ...off(KQ4, [0.06, 0, -0.12, 0, 0, 0, -1])]]],
  ["Q4b", T.q4b, [[T.q4b, ...off(KB, [0.38, 0, -0.27, 0.38, 0, -0.27, 0])], [T.q4f, ...off(KB, [0.41, 0, -0.22, 0.38, 0, -0.27, -1])]]],
  ["Q4f", T.q4f, [[T.q4f, 1.15, 1.55, -0.75, -0.42, 1.33, -1.0, 46], [T.q4g, 1.12, 1.55, -0.78, -0.42, 1.33, -1.0, 44]]],   // (r2 arte) desde más atrás: Coco fuera del cuadro   // (r1 arte) el mismo contraplano de "¿Pancho?" de P1c: Inés de frente
  ["Q4g", T.q4g, [[T.q4g, ...off(KB, [0.43, 0, -0.19, 0.38, 0, -0.27, -2])], [T.q4c, ...off(KB, [0.46, 0, -0.15, 0.38, 0, -0.27, -3])]]],
  ["Q4c", T.q4c, [[T.q4c, ...KQ4C], [T.q4d, ...off(KQ4C, [0.03, 0, -0.06, 0, 0, 0, -1])]]],
  ["Q4d", T.q4d, [[T.q4d, ...KGE], [T.q4e, ...off(KGE, [0.03, 0, 0.05, 0, 0, 0, -1])]]],
  // (ronda 1: sin Q4e, la agenda al cajón)
  ["C", T.c, [[T.c, ...KC], [DUR, ...off(KC, [0, 0, -0.12, 0, 0, 0, 0])]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.3) { console.error(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s), se saca`); PLANOS.splice(i, 1); } }

// =====================================================================================================
// POSES
// =====================================================================================================
const G_IP = giroA(IN_P, BR_P) - 0.35, G_IB = giroA(IN_M, BR_P), G_IG = Math.PI / 2, G_GI = -Math.PI / 2;
// la agenda en las manos de Bruno (P1, Q4): delante del pecho, la hoja hacia él
function agendaEnManos(per) { per.raiz.updateMatrixWorld(true); per.cuerpo.getWorldQuaternion(_q); AGENDA.position.copy(per.cuerpo.localToWorld(V3(-0.02, 0.34, 0.33))); AGENDA.quaternion.copy(_q); AGENDA.rotateY(Math.PI); AGENDA.rotateX(-1.0); }
function poseBruno(t) {
  const pa = planoActual, p2 = t >= P2;
  // ---- P4d, P4e, Q4e: en la punta del escritorio ----
  if (pa === "P4d" || pa === "P4e" || pa === "Q4e") {
    const gE = giroA(BR_E, { x: AG_MESA.x, z: AG_MESA.z }) + 0.25;
    const p = poseEn(t, pa === "Q4e" ? [[0, { x: BR_E.x, z: BR_E.z, giro: gE, inclina: 0.28, ...aC(0.0, 0.4), ...BUENA, ...BRAZOS.costado }]] : [
      [0, { x: BR_E.x, z: BR_E.z, giro: gE, inclina: 0.32, ...aC(0.0, 0.42), ...SECO, ojos: { abiertos: 0.6, y: -0.8 }, ...BRAZOS.costado }],
      [r2(T.p4e + 0.05), { giro: -0.75, inclina: 0.06, ...aC(0.0, 0.05), ...SECO, ojos: { abiertos: 0.95, x: 0.6 }, cejas: { alto: 0.45, ang: 0.0 } }, 0.3],
      [r2(T.hombros + 0.25), { ...aC(0.0, -0.05, 0.15), ...MEDIA, cejas: { alto: 0.75, ang: 0.3 }, manoI: [0.44, 0.4, 0.26], manoD: [-0.44, 0.4, 0.26], codoI: [1, -0.4, 0], codoD: [-1, -0.4, 0], aplasta: 0.1 }, 0.22],
      [r2(T.hombros + 0.75), { ...aC(0.55, 0.0, 0.05), ...MEDIA, ...BRAZOS.costado, aplasta: 0 }, 0.3],
    ]);
    if (pa === "P4d") {   // la mano derecha con la birome sobre la hoja; la izquierda sostiene la tabla
      AGENDA.position.copy(AG_MESA); AGENDA.rotation.set(-Math.PI / 2, 0, 0.12);
      const [u, v] = t < T.cruz ? plumaAgenda(null, 0, sg(t, T.escribe, T.escribe + 0.65), "esc") : plumaAgenda(null, 0, sg(t, T.cruz, T.cruz + 0.3), "cruz");
      const levanta = t < T.escribe ? 0.06 * (1 - sg(t, T.p4d, T.escribe)) : t > T.escribe + 0.65 && t < T.cruz ? 0.025 : 0;
      const va = eio(sg(t, T.cruz + 0.32, T.cruz + 0.5)); PUNTA.copy(enHoja(u + 0.3 * va, v + 0.3 * va, 0.002 + levanta + 0.12 * va)); MANOP.copy(enHoja(u + 0.2 + 0.5 * va, v + 0.36 + 0.3 * va, 0.08 + levanta + 0.15 * va));   // (r1 arte) la mano más abajo: no tapa "Coco · control"
      manoA(bruno, p, "D", MANOP, 1, [-0.8, -0.3, -0.2]);
    }
    if (pa === "Q4e") {   // la agenda va al cajón
      const u = eio(sg(t, T.tira, T.tira + 0.3));
      manoA(bruno, p, "D", V3(lerp(AG_MESA.x, CJ.x, u), lerp(AG_MESA.y + 0.05, CJ.y + 0.12, u) + Math.sin(u * Math.PI) * 0.12, lerp(AG_MESA.z, ESC.z + ESC.d / 2 + 0.12, u)), 1 - sg(t, T.cierra - 0.1, T.cierra + 0.2), [-0.8, -0.4, -0.1]);
    }
    p.t = t; return p;
  }
  // ---- Q1: con la tablet detrás de Gerardo ----
  if (pa === "Q1" || pa === "Q1b" || pa === "Q1c") {
    const p = poseEn(t, [[0, { x: BR_Q1.x, z: BR_Q1.z, giro: giroA(BR_Q1, { x: 0.1, z: 0.6 }), ...aC(0.0, 0.35), ...BUENA, ojos: { abiertos: 0.85, y: -0.6 }, ...BRAZOS.celular, manoI: [0.12, 0.42, 0.32], manoD: [-0.12, 0.42, 0.32] }],
      [r2(T.toca - 0.15), { ...aC(0.0, 0.38), manoD: [-0.03, 0.47, 0.37], dedoD: 1 }, 0.2], [r2(T.toca + 0.25), { ...aC(0.0, 0.2), ...MEDIA, manoD: [-0.12, 0.42, 0.32], dedoD: 0 }, 0.25]]);
    p.t = t; bocaVoz(p, t, T.b15, ENV.b15, 0.55); return p;
  }
  // ---- Q4: en la puerta con la tablet ----
  if (p2) {
    const BQ4 = { x: 1.78, z: -1.7 };   // (r2 arte) separado de Gerardo
    const p = poseEn(t, [[0, { x: BQ4.x, z: BQ4.z, giro: giroA(BQ4, IN_P) - 0.2, ...aC(0.0, 0.32), ...BUENA, ojos: { abiertos: 0.85, y: -0.6 }, ...BRAZOS.celular, manoI: [0.12, 0.42, 0.32], manoD: [-0.12, 0.42, 0.32] }],
      [r2(T.b18 - 0.05), { ...aC(0.15, 0.05), ...FELIZ }, 0.2], [r2(T.b19 + LEN.b19 + 0.1), { ...aC(0.0, 0.3), ...BUENA }, 0.3]]);
    p.t = t; bocaVoz(p, t, T.b18, ENV.b18, 0.55); bocaVoz(p, t, T.b19, ENV.b19, 0.55); return p;
  }
  // ---- P1, P2: en la puerta con la agenda y la birome ----
  const p = poseEn(t, [
    [0, { x: BR_P.x, z: BR_P.z, giro: giroA(BR_P, IN_M) - 0.15, ...aC(0.0, 0.42), ...SECO, ojos: { abiertos: 0.6, y: -0.8 } }],
    [r2(T.b4 - 0.05), { ...aC(0.0, 0.48), ...SECO, ojos: { abiertos: 0.5, y: -0.9 } }, 0.2],
    [r2(T.b6 - 0.05), { ...aC(0.25, 0.3), ...SECO, ojos: { abiertos: 0.75, y: -0.3, x: 0.4 } }, 0.25],
  ]);
  bruno.poner(p); agendaEnManos(bruno);
  // tacha: la birome recorre el renglón
  const fila = t < T.tacha2 - 0.1 ? 0 : t < T.tacha3 - 0.1 ? 1 : 2, t0 = [T.tacha1, T.tacha2, T.tacha3][fila];
  const [u, v] = plumaAgenda(null, fila, sg(t, t0, t0 + 0.3), "tacha");
  const alto = t >= t0 && t < t0 + 0.3 ? 0.0 : 0.035;
  PUNTA.copy(enHoja(u, v, 0.002 + alto)); MANOP.copy(enHoja(u + 0.2, v + 0.14, 0.07 + alto));
  manoA(bruno, p, "D", MANOP, 1, [-0.8, -0.5, -0.1]);
  manoA(bruno, p, "I", enHoja(0.06, 0.62, -0.02), 1, [0.8, -0.6, -0.1]);
  p.t = t;
  for (const [vz, t0b] of [["b2", T.b2], ["b4", T.b4], ["b6", T.b6]]) bocaVoz(p, t, t0b, ENV[vz], 0.55);
  return p;
}
// Gerardo: entra con Coco en brazos (P2), en la mesa (P2-P4, Q1, Q4), en la cocina (Q2)
const COCO_BRAZOS = V3(0.0, 0.12, 0.3);
function poseGerardo(t) {
  const pa = planoActual;
  if (pa === "Q2" || pa === "Q2b") {
    const gK = giroA(GE_K, { x: KX + KCJ.x, z: KZ + 0.6 }) + 0.15;
    const p = poseEn(t, [[0, { x: GE_K.x, z: GE_K.z, giro: gK, inclina: 0.1, ...aC(0.0, 0.25), ...CARA.neutra, manoD: [-0.2, 0.25, 0.4], codoD: [-0.8, -0.6, 0] , manoI: [0.28, 0.0, 0.1] }],
      [r2(T.vibra2 + 0.15), { ...aC(-0.35, 0.3), ...CARA.esperanza }, 0.25],
      [r2(T.q2b), { inclina: 0.04, ...aC(0.0, 0.1), ...CARA.resignado, boca: { sonrisa: 0.45, abierta: 0, ancho: 1 }, manoD: [-0.12, 0.42, 0.38] }, 0.01],
      [r2(T.g16 + 0.6), { ...aC(0.35, 0.55, 0.12), ...BUENA }, 0.35]]);
    // Q2: la mano con el frasco entra al cajón abierto
    if (pa === "Q2") { const u = eio(sg(t, T.cajon + 0.1, T.cajon + 0.55)) * (1 - eio(sg(t, T.vibra2 + 0.05, T.vibra2 + 0.4)) * 0.6); manoA(gerardo, p, "D", V3(KX + KCJ.x + 0.05, KCJ.y + 0.1, KZ + 0.59 + 0.3 - 0.12 * u), 1, [-0.8, -0.4, -0.2]); manoA(gerardo, p, "I", V3(KX + KCJ.x - 0.1, KCJ.y + 0.02, KZ + 0.59 + 0.34), sg(t, T.cajon - 0.2, T.cajon) * (1 - sg(t, T.cajon + 0.35, T.cajon + 0.6)), [0.8, -0.5, -0.1]); }
    p.t = t; bocaVoz(p, t, T.g16, ENV.g16, 0.6); return p;
  }
  const p2 = t >= P2;
  const claves = p2 ? (t >= T.q4 ? [
    [0, { x: GE_M.x, z: GE_M.z, giro: G_GI, ...aC(0.0, 0.15), ...BUENA, ...BRAZOS.apoyado, manoI: [0.24, 0.2, 0.3], manoD: [-0.24, 0.2, 0.3] }],
    [r2(T.q4c + 0.1), { ...aC(0.0, 0.3), ...FELIZ }, 0.3],
    [r2(T.g21 - 0.1), { ...aC(0.1, -0.12, 0.06), ...FELIZ, ojos: { abiertos: 0.7, feliz: 0.6 }, inclina: -0.08, manoI: [0.3, 0.2, 0.06], manoD: [-0.3, 0.2, 0.06], codoI: [1, -0.2, -0.3], codoD: [-1, -0.2, -0.3] }, 0.25],
  ] : [
    [0, { x: GE_M.x, z: GE_M.z, giro: G_GI, ...aC(0.0, 0.1), ...CARA.esperanza, manoI: [0.2, 0.3, 0.3], manoD: [-0.15, 0.38, 0.38] }],
    [r2(T.g12b - 0.1), { ...aC(0.05, 0.0, 0.1), ...CARA.esperanza, cejas: { alto: 0.65, ang: 0.4 } }, 0.25],
    [r2(T.b15 + 0.2), { ...aC(0.6, 0.0, 0.0), ...CARA.sorpresa, boca: { sonrisa: 0.4, abierta: 0.3, ancho: 0.8 } }, 0.2],
  ]) : [
    [0, { x: 1.75, z: -2.55, giro: Math.PI - 0.2, ...aC(0.0, 0.1), ...CARA.neutra, cejas: { alto: 0.4, ang: 0.4 } }],
    [r2(T.apoya + 0.4), { ...aC(0.1, 0.2), ...CARA.esperanza, cejas: { alto: 0.55, ang: 0.6 } }, 0.3],
    [r2(T.g9 - 0.05), { ...aC(0.05, 0.02, 0.08), ...BUENA }, 0.25],
    [r2(T.i10 - 0.05), { ...aC(0.0, 0.05), ...CARA.sonrisa, boca: { sonrisa: 0.55, abierta: 0, ancho: 1 } }, 0.25],
    [r2(T.g12 - 0.1), { ...aC(0.05, 0.05, 0.1), ...CARA.esperanza, cejas: { alto: 0.65, ang: 0.4 } }, 0.25],
    [r2(T.i13 + 0.3), { ...aC(0.0, 0.1, 0.0), ...CARA.resignado, boca: { sonrisa: 0.2, abierta: 0, ancho: 1 } }, 0.25],
  ];
  const p = poseEn(t, claves);
  if (!p2) {   // P2: entra caminando desde la puerta con Coco en brazos y lo apoya en la mesa
    const u = eio(sg(t, T.entra, T.apoya - 0.25));
    p.x = lerp(1.75, GE_M.x, u); p.z = lerp(-2.55, GE_M.z, u); p.giro = t < T.apoya - 0.25 ? lerp(Math.PI - 0.2, G_GI, eio(sg(t, T.apoya - 0.7, T.apoya - 0.25))) : G_GI; p.paso = t < T.apoya - 0.3 ? 1 : 0;
    const k = sg(t, T.apoya - 0.25, T.apoya + 0.1);
    if (t < T.apoya + 0.1) { p.manoI = [0.16, lerp(0.12, 0.15, k), lerp(0.32, 0.5, k)]; p.manoD = [-0.08, lerp(0.1, 0.14, k), lerp(0.34, 0.52, k)]; p.inclina = 0.2 * k; p.codoI = [0.8, -0.6, 0]; p.codoD = [-0.8, -0.6, 0]; }
    else { p.manoI = [0.22, 0.26, 0.3]; p.manoD = [-0.22, 0.26, 0.3]; p.inclina = 0.2 * (1 - sg(t, T.apoya + 0.1, T.apoya + 0.4)); }
  }
  // el frasco: lo recibe (P4 en T.da + 0,5) y lo levanta para mirarlo (P4b); en Q1 lo mismo
  const tDa = p2 ? T.q1 : r2(T.i11 + 1.4);
  if (t >= tDa - 0.45 && t < (p2 ? T.q2 : P1)) { const k = eio(sg(t, tDa - 0.45, tDa)), k2 = eio(sg(t, tDa + 0.35, tDa + 0.75)); p.manoD = [lerp(lerp(-0.22, -0.04, k), -0.08, k2), lerp(lerp(0.26, 0.42, k), p2 ? 0.56 : 0.44, k2), lerp(lerp(0.3, 0.55, k), p2 ? 0.34 : 0.4, k2)]   /* (r2) en P4 el frasco más bajo */; p.codoD = [-0.8, -0.6, 0]; p.dedoD = 0; }
  p.t = t;
  for (const [v, t0] of [["g7", T.g7], ["g9", T.g9], ["g12", T.g12], ["g12", T.g12b], ["g21", T.g21]]) bocaVoz(p, t, t0, ENV[v], 0.6);
  return p;
}
function poseInes(t) { const p = poseInes0(t); if (p.cejas) p.cejas = { ...p.cejas, alto: Math.min(p.cejas.alto ?? 0, 0.1) }; return p; }   // (r1 arte) cejas bajo el flequillo
function poseInes0(t) {
  const pa = planoActual, p2 = t >= P2;
  if (pa === "C") {
    const p = poseEn(t, [[0, { x: IN_C.x, z: IN_C.z, giro: 0.1, ...aC(0.0, 0.02), ...CARA.sonrisa, ...BRAZOS.costado }], [r2(T.i22 + 1.3), { ...aC(0.05, 0.0, 0.06), ...BUENA }, 0.5], [r2(T.i22 + 2.6), { ...aC(0.0, 0.02, 0.0), ...FELIZ }, 0.5]]);
    p.t = t; bocaVoz(p, t, T.i22, ENV.i22, 0.55); return p;
  }
  if (pa === "Q3b" || pa === "Q3i") {
    const p = poseEn(t, [[0, { x: IN_E.x, z: IN_E.z, giro: 0.15, ...aC(-0.1, 0.1, 0.1), ...CARA.concentrada, ojos: { abiertos: 0.9, y: -0.2 }, manoD: [-0.17, 0.72, 0.08], codoD: [-0.9, -0.3, 0.1], dedoD: 0, manoI: [0.26, 0.05, 0.12] }],
      [r2(T.i17 + 1.6), { ...aC(0.05, 0.02, 0.06), ...CARA.esperanza, ojos: { abiertos: 1 } }, 0.3]]);
    ines.poner(p); manoA(ines, p, "D", ines.cabeza.localToWorld(V3(-0.33, -0.06, 0.1)), 1, [-0.9, -0.3, 0.1]); p.t = t; bocaVoz(p, t, T.i17, ENV.i17, 0.55); return p;
  }
  // en la mesa (P1, P2, P4, Q1, Q4)
  let claves;
  if (!p2) claves = [
    [0, { x: IN_P.x, z: IN_P.z, giro: G_IP, ...aC(0.3, -0.05), ...CARA.esperanza, ojos: { abiertos: 1, x: 0.4 }, manoD: [-0.25, 0.4, 0.3], codoD: [-0.9, -0.5, 0], dedoD: 0, manoI: [0.27, 0.02, 0.1] }],
    [r2(T.i3 - 0.1), { ...aC(0.45, 0.0), ...CARA.neutra, ojos: { abiertos: 0.95, x: 0.4 }, cejas: { alto: 0.3, ang: 0.3 } }, 0.25],
    [r2(T.i5 - 0.1), { ...aC(0.45, 0.08), ...CARA.resignado, ojos: { abiertos: 0.55, x: 0.4 }, cejas: { alto: 0.2, ang: 0.6 } }, 0.25],
    [r2(T.baja + 0.35), { ...aC(0.3, 0.2), ...CARA.resignado, manoD: [-0.27, 0.08, 0.12], codoD: [-0.8, -0.6, 0] }, 0.4],
    // P2: mira a Gerardo que entra; a Coco; "Se le veía." plana
    [r2(T.p2 + 0.1), { x: IN_M.x, z: IN_M.z, giro: G_IG, ...aC(0.35, 0.05), ...CARA.neutra, cejas: { alto: 0.35, ang: 0.2 }, manoD: [-0.24, 0.25, 0.32], manoI: [0.24, 0.25, 0.32] }, 0.01],
    [r2(T.apoya + 0.3), { ...aC(0.0, 0.3), ...CARA.concentrada, ojos: { abiertos: 0.85, y: -0.5 } }, 0.3],
    [r2(T.i8 - 0.05), { ...aC(0.1, 0.05), ...CARA.neutra, cejas: { alto: 0.1, ang: 0.0 } }, 0.2],
    [r2(T.g9 + 1.2), { ...aC(0.0, 0.3), ...SECO, ojos: { abiertos: 0.6, y: -0.6 } }, 0.3],
    [r2(T.i10 - 0.05), { ...aC(0.12, 0.05), ...CARA.incredula, ojos: { abiertos: 0.6 }, cejas: { alto: 0.15, ang: 0.0, asim: 0.7 }, boca: { sonrisa: -0.2, abierta: 0, ancho: 0.85 } }, 0.15],
    // P4: le da el frasco (la mano derecha adelante), lo mira a los ojos; "Venís."; mira a Bruno
    [r2(T.p4), { ...aC(0.0, 0.0), ...CARA.concentrada, ojos: { abiertos: 1, y: 0 }, manoD: [-0.12, 0.42, 0.45], codoD: [-0.8, -0.6, -0.1] }, 0.01],
    [r2(T.i11 + 1.75), { manoD: [-0.2, 0.3, 0.34] }, 0.35],
    [r2(T.i13 - 0.05), { ...aC(0.0, 0.05), ...SECO, ojos: { abiertos: 0.95 }, cejas: { alto: -0.1, ang: -0.15 } }, 0.12],
    [r2(T.p4e + 0.2), { ...aC(0.75, 0.0), ...CARA.incredula, ojos: { abiertos: 0.8, x: 0.7 }, cejas: { alto: 0.35, ang: 0.0, asim: 0.8 } }, 0.3],
  ];
  else if (t < T.q4) claves = [
    [0, { x: IN_M.x, z: IN_M.z, giro: G_IG, ...aC(0.0, 0.0), ...CARA.sonrisa, ojos: { abiertos: 1 }, manoD: [-0.12, 0.42, 0.45], codoD: [-0.8, -0.6, -0.1], manoI: [0.24, 0.25, 0.32] }],
    [r2(T.q1 + 0.6), { manoD: [-0.2, 0.3, 0.34] }, 0.35],
    [r2(T.b15 + 0.1), { ...aC(0.55, 0.05), ...BUENA }, 0.3],
  ];
  else claves = [
    [0, { x: IN_P.x, z: IN_P.z, giro: G_IP, ...aC(0.3, -0.05), ...CARA.sonrisa, ojos: { abiertos: 1, x: 0.4 }, manoD: [-0.25, 0.4, 0.3], codoD: [-0.9, -0.5, 0], dedoD: 0, manoI: [0.27, 0.02, 0.1] }],
    [r2(T.q4c), { x: -0.68, z: -0.46, giro: 1.05, manoI: [0.16, 0.42, 0.36], codoI: [0.9, -0.6, 0], ...aC(0.0, 0.32), ...CARA.concentrada, ojos: { abiertos: 0.8, y: -0.4 } }, 0.01],
    [r2(T.i20 - 0.05), { ...aC(0.05, 0.2), ...BUENA }, 0.25],
    [r2(T.g21 + 0.1), { ...aC(0.55, 0.1), ...MEDIA, ojos: { abiertos: 0.85, x: 0.6 } }, 0.3],
  ];
  const p = poseEn(t, claves);
  // Q4c: el otoscopio en la oreja derecha de Coco
  // (r2 arte) Q4c: terminó de revisarlo: la mano derecha sobre el lomo de Coco (del lado de Inés), el otoscopio bajado en la izquierda
  if (p2 && t >= T.q4c && t < T.c) { ponerPerro(coco, poseCoco(t)); const w = coco.raiz.localToWorld(V3(-0.1, 0.27, -0.02)); manoA(ines, p, "D", w, 1, [-0.9, -0.4, 0.1]); window.__dbgX = { w: w.toArray().map(r2) }; }
  p.t = t;
  for (const [v, t0] of [["i1", T.i1], ["i3", T.i3], ["i5", T.i5], ["i8", T.i8], ["i10", T.i10], ["i11", T.i11], ["i13", T.i13], ["i1", T.i1b], ["i3", T.i3b], ["i20", T.i20]]) bocaVoz(p, t, t0, ENV[v], 0.55);
  return p;
}
// Coco: en brazos (P2), en la mesa (rascándose, sacudiendo la cabeza), en la cocina (Q2), quieto con el otoscopio (Q4)
function poseCoco(t) {
  const pa = planoActual, p2 = t >= P2;
  const base = { x: COCO_M.x, y: COCO_M.y, z: COCO_M.z, giro: 0.35, sentado: 1, cola: 0.35, orejas: 0.55, cejas: 0.0, jadeo: 0, cabeza: { giro: -0.2, asiente: 0.0, ladea: 0.0 }, t };
  if (pa === "Q2" || pa === "Q2b") {
    const p = { ...base, x: KX + 0.2, y: 0, z: -0.45, giro: 0.95, cola: 0.7, orejas: 0.9, cejas: 0.4, jadeo: 0.35, cabeza: { giro: 0.25, asiente: -0.28, ladea: 0.18 } };
    if (pa === "Q2b") { const s = eio(sg(t, T.q2b + 0.1, T.q2b + 0.5)); p.sentado = s; p.cola = 0.9; p.paso = 0; p.jadeo = 0.6; p.cabeza = { giro: 0.2, asiente: -0.32, ladea: 0.1 + 0.08 * Math.sin(t * 3) }; }
    return p;
  }
  if (!p2) {
    if (t < T.apoya + 0.05) {   // en brazos de Gerardo, bajando a la mesa
      gerardo.raiz.updateMatrixWorld(true); const c = gerardo.cuerpo.localToWorld(COCO_BRAZOS.clone()); const k = eio(sg(t, T.apoya - 0.25, T.apoya + 0.05));
      return { ...base, x: lerp(c.x, COCO_M.x, k), y: lerp(c.y - 0.12, COCO_M.y, k), z: lerp(c.z, COCO_M.z, k), giro: lerp(gerardo.raiz.rotation.y + 0.5, 0.35, k), orejas: 0.4, cola: 0.2 };
    }
    // los dos rascados (P2c, P2e) y las sacudidas de cabeza; en P3/P4 quieto, las orejas un poco gachas
    const r1 = sg(t, T.rasca1, T.rasca1 + 0.15) * (1 - sg(t, T.rasca1 + 0.95, T.rasca1 + 1.1));
    const r2b = sg(t, T.rasca2 + 0.3, T.rasca2 + 0.42) * (1 - sg(t, T.p2f - 0.05, T.p2f + 0.1));
    const s1 = sg(t, T.rasca1 + 1.1, T.rasca1 + 1.22) * (1 - sg(t, T.rasca1 + 1.45, T.rasca1 + 1.5));
    const s2 = sg(t, T.rasca2, T.rasca2 + 0.12) * (1 - sg(t, T.rasca2 + 0.3, T.rasca2 + 0.4));   // (r2) sin orejas que saltan
    const ras = Math.max(r1, r2b), sac = Math.max(s1, s2);
    if (t >= T.p4) return { ...base, x: COCO_M.x - 0.2, sentado: 0, echado: 1, orejas: 0.35, cola: 0.15, ojos: { abiertos: 0.8 }, cabeza: { giro: -0.15, asiente: 0.1, ladea: 0.05 } };   // (r1 arte) en P4 se echa: no tapa la cara de Gerardo
    // (r1 arte) la pata de adelante llega a la base de la oreja derecha (pataCab, en el espacio de la cabeza) y la cabeza se
    // ladea HACIA la pata; la pata rasca arriba y abajo
    const w = Math.sin(t * 24); return { ...base, pata: ras, pataCab: [-0.15, 0.04 + w * 0.035, 0.0 + w * 0.01], orejas: 0.55 - 0.25 * ras + 0.2 * Math.sin(t * 42) * sac, ojos: { abiertos: lerp(1, 0.35, ras) }, jadeo: 0.25 * ras,
      cabeza: { giro: lerp(-0.2, -0.35, ras), asiente: lerp(0.0, 0.1, ras), ladea: lerp(0, 0.38, ras) + Math.sin(t * 38) * 0.38 * sac }, cola: 0.2 };
  }
  // parte 2: en la mesa, contento; Q4c quieto con el otoscopio, mueve la cola
  if (t >= T.q4c) return { ...base, x: COCO_M.x - 0.14, cola: 0.8,   // (r2) un poco hacia Inés (Q4d: no asoma junto a Gerardo)
    orejas: 0.85, cejas: 0.25, jadeo: t >= T.q4d - 0.15 ? 0.6 : 0.1, cabeza: { giro: -0.1, asiente: -0.05, ladea: 0.12 }, ojos: { abiertos: 0.9 } };
  return { ...base, x: COCO_M.x, cola: 0.85, orejas: 0.85, cejas: 0.3, jadeo: 0.45, cabeza: { giro: -0.25, asiente: -0.05, ladea: 0.1 } };   // (r1 arte) en Q4, más cerca de Inés (el otoscopio llega a la oreja)
}

// =====================================================================================================
// RENDER
// =====================================================================================================
function luces(noche) {
  scene.background.set(0x0b1220);
  if (!noche) {
    cielo.color.set(0xf8faf8); cielo.groundColor.set(0x8a8a80); cielo.intensity = 1.9; relleno.intensity = 0.75; sol.intensity = 1.4; sol.color.set(0xf6f8ff);
    sol.position.set(1.0, 6.5, 2.2); sol.target.position.set(0.2, 0.5, -0.7); luzLamp.intensity = 0;
  } else {
    cielo.color.set(0xe8ecf4); cielo.groundColor.set(0x5a5a60); cielo.intensity = 1.25; relleno.intensity = 0.5; sol.intensity = 0.95; sol.color.set(0xfff0dc);
    sol.position.set(KX + 0.2, 4.5, 1.2); sol.target.position.set(KX + 0.4, 0.5, -0.9); luzLamp.intensity = 2.2;
  }
  relleno.position.set(noche ? KX + 1 : 1, 3, 9); relleno.target.position.set(noche ? KX : 0, 1, 0);
  sol.target.updateMatrixWorld(); relleno.target.updateMatrixWorld();
}
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const p2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, ins = pl[2] === null;
  const cocina = pa === "Q2" || pa === "Q2b";
  luces(cocina);
  dibujarInterfaz(t);
  // ---- quién está ----
  const vis = {
    // (r1 arte) Bruno no está de P2 a P4c (Gerardo entraba atravesándolo; después asomaba pegado a la cabeza de Gerardo) ni
    // en el contraplano final de Gerardo; Gerardo no está en los primeros planos de Coco ni en el de Bruno con la tablet
    bruno: !ins && !cocina && !["C", "P2", "P2c", "P2d", "P2e", "P2f", "P4", "P4b", "P4c", "Q4c", "Q3b", "Q4d"].includes(pa),
    gerardo: !ins && (cocina || (t >= T.entra && !["C", "Q3b", "P4e", "P4d", "Q4e", "Q4b", "Q4g", "P2c", "P2e", "Q1c", "Q4f"].includes(pa))),
    ines: !ins && !cocina && pa !== "P4d" && pa !== "Q4e" && pa !== "P2c" && pa !== "P2e" && pa !== "Q1c",
    coco: !ins && (cocina || (t >= T.entra && pa !== "Q3b" && pa !== "P4d" && pa !== "Q4e" && pa !== "Q4f" && pa !== "Q1c")),   // (r2) en "¿Pancho?" quedaba una masa blanca cortada
  };
  bruno.raiz.visible = vis.bruno; gerardo.raiz.visible = vis.gerardo; ines.raiz.visible = vis.ines; coco.raiz.visible = vis.coco;
  for (const o of CARTEL) o.visible = pa === "C";   // solo en el cierre (en los otros planos quedaba cortado arriba)   // debajo del título / del chip
  // ---- poses ----
  if (vis.gerardo) gerardo.poner(poseGerardo(t));
  if (vis.coco) ponerPerro(coco, poseCoco(t));
  if (vis.bruno) bruno.poner(poseBruno(t));
  if (vis.ines) ines.poner(poseInes(t));
  if (vis.coco) ponerPerro(coco, poseCoco(t));
  // ---- los objetos ----
  // la agenda de papel: en las manos de Bruno (parte 1 hasta P4c), sobre el escritorio (P4d en adelante; en Q4e al cajón)
  ponerAgenda(estadoAgenda(t));
  AGENDA.visible = !cocina && !ins;
  if (!p2 && t < T.p4d && vis.bruno) agendaEnManos(bruno);
  else if (pa === "Q4e" && t >= T.tira) { const u = eio(sg(t, T.tira, T.tira + 0.3)); AGENDA.position.set(lerp(AG_MESA.x, CJ.x, u), lerp(AG_MESA.y, CJ.y + 0.0, u) + Math.sin(u * Math.PI) * 0.14, lerp(AG_MESA.z, ESC.z + ESC.d / 2 + 0.3 - 0.22, u)); AGENDA.rotation.set(-Math.PI / 2, 0, 0.12 + 0.3 * u); if (t >= T.cierra) { const k = eio(sg(t, T.cierra, T.cierra + 0.2)); AGENDA.position.z -= 0.3 * k; } }
  else { AGENDA.position.copy(AG_MESA); AGENDA.rotation.set(-Math.PI / 2, 0, 0.12); }
  ponerCajon(pa === "Q4e" ? (t < T.cierra ? eio(sg(t, T.q4e - 0.1, T.q4e + 0.12)) : 1 - eio(sg(t, T.cierra, T.cierra + 0.2))) : 0);
  ponerKCajon(cocina ? (t < T.cierraC ? eio(sg(t, T.cajon, T.cajon + 0.3)) : 1 - eio(sg(t, T.cierraC, T.cierraC + 0.25))) : 0);
  // la birome en la mano derecha de Bruno (P1, P4d)
  BIROME.visible = vis.bruno && !p2 && pa !== "P4e";
  if (BIROME.visible) { const m = manoMundo(bruno, "D", _a), d = _b.copy(PUNTA).sub(m); const L = d.length(); BIROME.position.copy(m).addScaledVector(d, 0.5); BIROME.quaternion.setFromUnitVectors(V3(0, -1, 0), d.normalize()); BIROME.scale.setScalar(Math.max(1.0, L / 0.15)); }
  // el otoscopio: en la mano de Inés (P1; Q4); en el bolsillo del ambo en el resto (no se ve)
  OTO.visible = vis.ines && ((!p2 && t < T.baja + 1.0) || (p2 && t >= T.q4 && pa !== "C"));
  if (OTO.visible) { const m = manoMundo(ines, "D", _a); ines.cuerpo.getWorldQuaternion(_q); OTO.quaternion.copy(_q);
    if (p2 && t >= T.q4c) { const mi = manoMundo(ines, "I", _b); OTO.position.copy(mi).add(V3(0, 0.03, 0)); OTO.rotateX(1.25); }
    else { OTO.position.copy(m).add(V3(0, 0.05, 0)); OTO.rotateX(-0.25); } }
  // el frasco: en la mano de Inés → en la de Gerardo (P4, Q1); en la cocina, en la mano de Gerardo (y al cajón)
  FRASCO.visible = false;
  { const tDa = p2 ? T.q1 : r2(T.i11 + 1.4), fin = p2 ? T.q1i : T.p4d;
    if (!ins && t >= (p2 ? T.q1 : T.p4) && t < fin && pa !== "P4d") { const de = t < tDa + 0.35; const per = de ? ines : gerardo; FRASCO.visible = per.raiz.visible; const m = manoMundo(per, "D", _a); per.cuerpo.getWorldQuaternion(_q); FRASCO.position.copy(m).add(V3(0, -0.02, 0)); FRASCO.quaternion.copy(_q); }
    if (cocina) { FRASCO.visible = true; const m = manoMundo(gerardo, "D", _a); FRASCO.position.copy(m).add(V3(0, -0.03, 0)); FRASCO.rotation.set(0, 0, 0); } }
  // la tablet de Bruno (Q1, Q4)
  TABH.visible = vis.bruno && p2 && pa !== "Q4e";
  if (TABH.visible) { bruno.cuerpo.getWorldQuaternion(_q); const a = manoMundo(bruno, "I", _a), b = manoMundo(bruno, "D", _b); TABH.position.copy(a).lerp(b, 0.5).add(V3(0, 0.06, 0)); if (pa === "Q1c" || pa === "Q1" || pa === "Q1b") TABH.position.copy(a).add(V3(0, 0.06, 0)).lerp(bruno.cuerpo.localToWorld(V3(0.0, 0.44, 0.34)), 0.6); TABH.quaternion.copy(_q); TABH.rotateX(-0.55); }
  TABM.visible = p2 && !cocina;
  celG.visible = cocina; if (celG.visible) { const v = t >= T.vibra2 && t < T.vibra2 + 0.45 ? Math.sin(t * 90) * 0.004 : 0; celG.position.set(KX + 0.12 + v, 0.92, KZ + 0.42); celG.rotation.set(-Math.PI / 2, 0, 0.4 + v * 5); }
  celI.visible = vis.ines && pa === "Q3b"; if (celI.visible) { ines.raiz.updateMatrixWorld(true); ines.cabeza.getWorldQuaternion(_q); celI.position.copy(ines.cabeza.localToWorld(V3(-0.3, 0.02, 0.06))); celI.quaternion.copy(_q); celI.rotateY(-Math.PI / 2 + 0.35); celI.rotateX(0.1); }
  MATE.visible = !cocina;
  // ---- cámara ----
  if (Array.isArray(pl[2])) ponerCam(catmull(pl[2], t), t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  // ---- insertos ----
  const INS = { P1g: INS_AG, Q1i: INS_P, Q2i: INS_P, Q3i: INS_T }[pa];
  for (const I of INSERTOS) I.g.visible = I === INS;
  if (INS) {
    ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t); camera.updateMatrixWorld(true);
    const k = sg(t, pl[1], pl[1] + 1.2), kk = halfK();
    const esc = lerp(1.0, 1.03, eo(k));
    INS.g.position.set(0, 0, -1); INS.g.scale.setScalar(kk * PXK * esc);
  }
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- tarjetas ----
  AVISOS.length = 0;
  for (const k in GL) GL[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) tarjetas(t);
  renderer.render(scene, camera);
}
function tarjetas(t) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const pa = planoActual;
  const habla = (g, per, t0, dx = 0, dy = 0) => { if (t >= t0) hablar(g, per, ent(t0), 1, dx, dy); };
  const fijo = (g, t0, cx = 540, cy = 360) => { if (t >= t0) ponerGlobo(g, cx, cy, ent(t0), null, 1); };
  if (pa === "P1") { ponerGlobo(GL.cJue, 540, 1760, 1, null); if (t >= T.i1) { const [hx, hy] = coronillaPx(ines); ponerGlobo(GL.i1, 300, 480, ent(T.i1), [hx, hy], 1); } }
  if (pa === "P1b") habla(GL.b2, bruno, T.b2);
  if (pa === "P1c") habla(GL.i3, ines, T.i3);
  if (pa === "P1d") habla(GL.b4, bruno, T.b4);
  if (pa === "P1e") habla(GL.i5, ines, T.i5);
  if (pa === "P1f") habla(GL.b6, bruno, T.b6);
  if (pa === "P1g" && t >= T.rot0) ponerGlobo(GL.rot0, 540, 1700, ent(T.rot0), null, 2);
  if (pa === "P1g" && t >= T.rotP) ponerGlobo(GL.rotP, 540, 215, ent(T.rotP), null, 2);   // la plata del mes, arriba de la agenda
  if (pa === "P2") { ponerGlobo(GL.c3s, 540, 1760, 1, null); if (t >= T.g7) habla(GL.g7, gerardo, T.g7); }
  if (pa === "P2c") fijo(GL.g7, T.g7, 540, 190);
  if (pa === "P2d") { if (t < T.g9) habla(GL.i8, ines, T.i8); else habla(GL.g9, gerardo, T.g9); }
  if (pa === "P2f") habla(GL.i10, ines, T.i10);
  if (pa === "P4") { if (t < T.i11 + 2.2) habla(GL.i11a, ines, T.i11); else habla(GL.i11b, ines, T.i11 + 2.2); }
  if (pa === "P4b") { if (t < T.i11 + 2.2) habla(GL.i11a, ines, T.i11); else if (t < T.g12) habla(GL.i11b, ines, T.i11 + 2.2); else habla(GL.g12, gerardo, T.g12); }
  if (pa === "P4c") habla(GL.i13, ines, T.i13);
  if (pa === "Q1") { ponerGlobo(GL.cCons, 540, 230, 1, null); habla(GL.g12b, gerardo, T.g12b); }
  if (pa === "Q1c") habla(GL.b15, bruno, T.b15);
  if (pa === "Q1i" && t >= T.rq1) ponerGlobo(GL.rq1, 540, 160, ent(T.rq1), null, 1);
  if (pa === "Q2") ponerGlobo(GL.cDom, 540, 230, 1, null);
  if (pa === "Q2i" && t >= T.rq2) ponerGlobo(GL.rq2, 540, 160, ent(T.rq2), null, 1);
  if (pa === "Q2b") habla(GL.g16, gerardo, T.g16);
  if (pa === "Q3i") { ponerGlobo(GL.cLun, 540, 150, 1, null); if (t >= T.rq3) ponerGlobo(GL.rq3, 540, 1770, ent(T.rq3), null, 1); }
  if (pa === "Q3b") habla(GL.i17, ines, T.i17);
  if (pa === "Q4") { ponerGlobo(GL.cJue2, 540, 1760, 1, null); habla(GL.i1b, ines, T.i1b); }
  if (pa === "Q4b") habla(GL.b18, bruno, T.b18);
  if (pa === "Q4f") habla(GL.i3b, ines, T.i3b);
  if (pa === "Q4g") habla(GL.b19, bruno, T.b19);
  if (pa === "Q4c") { ponerCont(t, 540, 1640); if (t >= T.i20) fijo(GL.i20, T.i20, 540, 330); }
  if (pa === "Q4d") habla(GL.g21, gerardo, T.g21);
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), x: window.__dbgX, ines: ines.cabeza.getWorldPosition(V3(0,0,0)).toArray().map(r2), manoI: manoMundo(ines, "D", V3(0,0,0)).toArray().map(r2) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
