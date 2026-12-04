// Capa 3D de vete-historia (Three.js r170 local). Base técnica: reels/vete-castracion (globos pegados a la cámara en
// píxeles de pantalla, fotos por render target, poses por claves, bocas por envolvente, PLANOS con Catmull-Rom,
// insertos a pantalla completa). renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF,
// Date.now ni azar sin semilla.
// DOS lugares: el consultorio de Veterinaria Inés (x = 0: la mesa de acero, el fichero, la puerta entornada a la sala de
// espera) y la playa de Inés (x = BX: la reposera, la sombrilla, la heladerita, el mar).
//   PARTE 1: sábado 10:15, guardia: "¿Es alérgico a algo?" / "Eso lo sabe Inés." · la ficha de cartón: "¿Esto dice
//            'alérgico' o 'alegre'?" / "Eso lo sabe Inés." · la playa: "¡¿Qué?! ¡Hay viento!" / "¿Toto es alérgico a
//            algo?" / "¡Está en la ficha!" · el aro de mate: "Hay una mancha de mate." · "Le hacemos todo de nuevo."
//   PARTE 2: el mismo sábado con la historia clínica en el celular: "Eso lo sa…" / "Al pollo." · "Y alegre." · la
//            receta: "¡Ay, ya me llegó!" · Inés de vacaciones de verdad · "Bruno. Pollo no." · Inés: "Comentá FICHA…"
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, CARA, BRAZOS, MARCA, PIEL, PELO, poseEn, pegarACamara, crearCelular, crearMate, crearTermo } from "./personajes.js";
import { crearPerro, PERROS, crearCaraGato } from "./perro.js";
import { T, DUR, P1, P2, ENV, LEN, LIMPIO, VER } from "./tiempos3d.js";
await Promise.all([...["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"')), document.fonts.load('700 60px "Caveat"')]);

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
function hablar(g, per, s, orden = 1, dx = 0) {
  const [hx, hy] = coronillaPx(per), [mx, my] = bocaPx(per);
  const { W: Wg, H } = g.userData;
  const cy = hy - 100 - H / 2;
  if (cy - H / 2 < 250) AVISOS.push(`burbuja de ${per.cfg.nombre} no entra: arriba en ${Math.round(cy - H / 2)} px`);
  if (mx < 70 || mx > 1010 || hy < 0 || my > 1850) AVISOS.push(`${per.cfg.nombre} cortado/afuera mientras habla: boca ${Math.round(mx)},${Math.round(my)}`);
  ponerGlobo(g, hx + dx, Math.max(cy, H / 2 + 260), s, [hx, hy + 6], orden);
}
// =====================================================================================================
// LOS SETS: el consultorio de Veterinaria Inés (x = 0, con la sala de espera detrás de la puerta entornada) y la playa
// de Inés (x = BX). La cámara salta de uno a otro con los cortes.
// =====================================================================================================
const BX = 120;
M.gaz = mat(0x365f28, 0.85); M.acero = mat(0xb9bec4, 0.45, { metalness: 0.35 }); M.goma = mat(0xe4e0d0, 0.95); M.kraft = mat(0xc9a774, 0.85);
M.verde = mat(0x365f28, 0.8);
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
const huella = (x, hx, hy, k = 1) => { x.beginPath(); x.ellipse(hx, hy + 30 * k, 52 * k, 42 * k, 0, 0, 7); x.fill(); for (const [dx, dy] of [[-56, -36], [-20, -66], [20, -66], [56, -36]]) { x.beginPath(); x.ellipse(hx + dx * k, hy + dy * k, 20 * k, 25 * k, 0, 0, 7); x.fill(); } };
// ---- EL CONSULTORIO (x = 0): la pared del fondo (z = ZF) con la puerta entornada a la sala de espera (x de PU0 a PU1),
// el estante con el fichero de cartón a la izquierda, la mesa de acero en el medio; detrás de la puerta, la sala ----
const ZF = -2.0, XL = -2.6, XR = 2.6, PU0 = 1.25, PU1 = 2.15, ZS = -3.3;   // (r2) la sala más cerca de la puerta: se ve la gente
const MESA = { x: 0, z: -0.5, alto: 0.86, w: 1.0, d: 0.58 };
const CON = new THREE.Group(); scene.add(CON);
const CARTEL = [];
{
  const piso = mesh(new THREE.PlaneGeometry(14, 10), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.85 }), 0, 0, 2.6); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; CON.add(piso);
  { const g = new THREE.Group(); g.position.z = ZF; CON.add(g); pared(g, XL, PU0); pared(g, PU0, PU1, 2.15, HW); pared(g, PU1, XR); g.add(caja(PU0 - XL, 0.1, 0.03, M.navy3, (XL + PU0) / 2, 0.05, 0.015, 0.01)); g.add(caja(XR - PU1, 0.1, 0.03, M.navy3, (PU1 + XR) / 2, 0.05, 0.015, 0.01)); }
  { const g = new THREE.Group(); g.position.x = XL; g.rotation.y = Math.PI / 2; CON.add(g); pared(g, -7.4, -ZF + 0.01); }
  { const g = new THREE.Group(); g.position.x = XR; g.rotation.y = -Math.PI / 2; CON.add(g); pared(g, ZF - 0.01, 7.4); }
  const techo = mesh(new THREE.PlaneGeometry(14, 10), new THREE.MeshBasicMaterial({ color: 0x0b1220 }), 0, HW, 2.6); techo.rotation.x = Math.PI / 2; techo.castShadow = false; CON.add(techo);
  // el marco de la puerta (navy3)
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
  // la mesada baja con la pileta contra la pared izquierda
  const md = new THREE.Group(); md.position.set(XL + 0.32, 0, -0.9); CON.add(md);
  md.add(caja(0.62, 0.05, 1.4, M.cr, 0, 0.9, 0, 0.012)); md.add(caja(0.58, 0.85, 1.36, M.navy3, 0, 0.43, 0, 0.012));
  md.add(caja(0.42, 0.012, 0.46, M.acero, 0.02, 0.905, -0.2, 0.006));
  // el cartel "VETERINARIA INÉS" (placa crema con la huellita) arriba, en la pared del fondo
  const cartelT = lienzo(1400, 300, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "VETERINARIA INÉS", 800, 150, w - 330); x.fillText("VETERINARIA INÉS", 290, h / 2 + 10); huella(x, 150, h / 2 + 10); x.fillStyle = "#5ce611"; x.fillRect(40, h - 30, w - 80, 12); });
  { const c1 = caja(1.3, 0.3, 0.04, M.navy3, -0.45, 2.45, ZF + 0.02, 0.01), c2 = plano(1.25, 0.267, cartelT, -0.45, 2.45, ZF + 0.045); CON.add(c1); CON.add(c2); CARTEL.push(c1, c2); }
  // el póster de la silueta de un perro (líneas navy sobre crema, sin texto) en el azulejo, a la izquierda del estante
  const posterT = lienzo(400, 520, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 14; x.lineJoin = "round"; x.lineCap = "round"; x.strokeRect(24, 24, w - 48, h - 48);
    x.beginPath(); x.moveTo(90, 330); x.quadraticCurveTo(100, 250, 170, 245); x.lineTo(265, 245); x.quadraticCurveTo(300, 200, 285, 160); x.lineTo(300, 130); x.lineTo(325, 175); x.quadraticCurveTo(345, 215, 320, 260); x.lineTo(320, 400); x.moveTo(110, 300); x.lineTo(110, 400); x.moveTo(170, 330); x.lineTo(170, 400); x.moveTo(270, 330); x.lineTo(270, 400); x.moveTo(90, 300); x.quadraticCurveTo(60, 260, 70, 220); x.stroke();
    x.fillStyle = "#5ce611"; x.fillRect(60, 440, w - 120, 22); });
  CON.add(plano(0.46, 0.6, posterT, -0.45, 1.35, ZF + 0.012));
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
// la hoja de la puerta, entornada hacia el consultorio (bisagra en PU1)
const HOJA = new THREE.Group(); HOJA.position.set(PU1 - 0.04, 0, ZF + 0.04); HOJA.rotation.y = 0.95; scene.add(HOJA);
{ HOJA.add(caja(0.86, 2.08, 0.05, M.navy3, -0.43, 1.04, 0, 0.012)); HOJA.add(caja(0.12, 0.05, 0.05, M.cr2, -0.76, 1.0, 0.04, 0.01)); sombras(HOJA); }

// ---- EL FICHERO DE CARTÓN (sobre el estante): caja kraft abierta con fichas crema y separadores de colores apagados ----
const FICHERO = new THREE.Group(); FICHERO.position.set(-1.55, 1.515, ZF + 0.18); FICHERO.rotation.y = 0.12; scene.add(FICHERO);
{
  const L = 0.5, W = 0.2, H = 0.12, e = 0.008;
  FICHERO.add(caja(L + 2 * e, e, W + 2 * e, M.kraft, 0, e / 2, 0, 0.003));
  for (const s of [-1, 1]) { FICHERO.add(caja(L + 2 * e, H, e, M.kraft, 0, H / 2, s * (W / 2 + e / 2), 0.003)); FICHERO.add(caja(e, H, W + 2 * e, M.kraft, s * (L / 2 + e / 2), H / 2, 0, 0.003)); }
  const sep = [mat(0x8fa56e, 0.8), mat(0xc79a7a, 0.8), mat(0x8aa0b8, 0.8)];
  for (let i = 0; i < 26; i++) { const sp = i % 7 === 3; const f = caja(0.003, sp ? 0.17 : 0.15, W - 0.01, sp ? sep[i % 3] : M.cr, -L / 2 + 0.03 + i * 0.017, (sp ? 0.17 : 0.15) / 2 + 0.006, 0, 0.002); f.rotation.z = -0.12 + (i % 3) * 0.03; FICHERO.add(f); }
  sombras(FICHERO);
}

// ---- LA FICHA DE CARTÓN DE TOTO (el objeto del dolor): membrete impreso, letra de doctora (renglones que se pisan,
// flechas, una fecha tachada), "Alergias:" con un garabato que puede ser "alérgico" o "alegre", y el aro de mate ----
const FW = 0.19, FH = 0.28;
function dibujarFichaCarton(x, W, H) {
  x.fillStyle = "#efe4c8"; x.fillRect(0, 0, W, H);
  // el gastado del cartón: bordes más oscuros
  const gr = x.createRadialGradient(W / 2, H / 2, W * 0.3, W / 2, H / 2, W * 0.85); gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(120,90,40,0.22)"); x.fillStyle = gr; x.fillRect(0, 0, W, H);
  // el membrete impreso
  x.fillStyle = "#16243d"; huella(x, 70, 72, 0.55);
  x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "VETERINARIA INÉS", 800, 58, W - 160); x.fillText("VETERINARIA INÉS", 120, 72);
  x.fillStyle = "#1f3254"; x.fillRect(36, 120, W - 72, 6);
  // los renglones impresos (finos) y las etiquetas
  const rows = [["Paciente:", 230], ["Dueña:", 350], ["Peso:", 470], ["Vacunas:", 590], ["Alergias:", 730], ["Obs.:", 880]];
  x.strokeStyle = "rgba(31,50,84,0.35)"; x.lineWidth = 3; for (let y = 260; y < H - 40; y += 120) { x.beginPath(); x.moveTo(36, y); x.lineTo(W - 36, y); x.stroke(); }
  x.fillStyle = "#1f3254"; for (const [l, y] of rows) { x.font = F(700, 38); x.fillText(l, 40, y); }
  // la letra de doctora (Caveat, inclinada, navy)
  const mano = (txt, X, Y, px, rot = -0.06, color = "#0b1220") => { x.save(); x.translate(X, Y); x.rotate(rot); x.fillStyle = color; x.font = CAV(px); x.fillText(txt, 0, 0); x.restore(); };
  mano("Toto", 250, 228, 96, -0.04);
  mano("Vero  099 4…", 200, 346, 66, -0.09);
  mano("18,4", 170, 468, 74, -0.05); mano("17,9", 360, 452, 60, 0.06); x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.moveTo(352, 462); x.lineTo(470, 430); x.stroke();
  mano("12/3 ✓", 230, 590, 64, -0.07); mano("8/24", 470, 578, 56, -0.02);
  x.lineWidth = 7; x.beginPath(); x.moveTo(462, 585); x.lineTo(590, 560); x.stroke();
  // la flecha que sube de "Obs." y se mete en el renglón de las vacunas
  x.lineWidth = 6; x.beginPath(); x.moveTo(600, 860); x.quadraticCurveTo(680, 700, 640, 610); x.stroke(); x.beginPath(); x.moveTo(622, 628); x.lineTo(640, 600); x.lineTo(662, 628); x.stroke();
  // "Alergias:" y el garabato: "al-é-gr…" que se puede leer "alérgico" o "alegre" (una sola palabra apretada y torcida)
  x.save(); x.translate(232, 742); x.rotate(-0.1); x.fillStyle = "#0b1220"; x.font = CAV(92); x.scale(1.05, 0.92); x.fillText("alégr", 0, 0);
  x.strokeStyle = "#0b1220"; x.lineWidth = 7; x.lineCap = "round"; x.beginPath(); x.moveTo(196, -10); x.bezierCurveTo(215, -48, 232, 10, 250, -22); x.bezierCurveTo(262, -42, 268, 8, 290, -6); x.stroke(); x.restore();
  // "Obs." con renglones que se pisan con el de arriba
  mano("muy bueno,", 170, 872, 66, -0.13); mano("ver estudio 3/11 →", 120, 950, 60, -0.05);
  mano("control", 150, 1040, 58, -0.02); mano("lun.", 420, 1030, 58, 0.08);
  // EL ARO DE MATE: justo después del garabato de "Alergias:" (tapa lo que iba ahí). Un anillo marrón con el borde más
  // oscuro, un poco desparejo, y la mancha clarita adentro
  const cx = W * 0.74, cy = 718, R = 96;
  x.fillStyle = "rgba(122,74,46,0.16)"; x.beginPath(); x.ellipse(cx, cy, R, R * 0.94, 0.2, 0, 7); x.fill();
  x.strokeStyle = "rgba(122,74,46,0.78)"; x.lineWidth = 24; x.beginPath(); x.ellipse(cx, cy, R, R * 0.94, 0.2, 0.15, 6.0); x.stroke();
  x.strokeStyle = "rgba(90,52,32,0.85)"; x.lineWidth = 6; x.beginPath(); x.ellipse(cx, cy, R + 11, R * 0.94 + 11, 0.2, 0.3, 5.7); x.stroke();
  x.strokeStyle = "rgba(122,74,46,0.55)"; x.lineWidth = 14; x.beginPath(); x.arc(cx + 8, cy + 6, R * 0.78, 2.4, 3.6); x.stroke();
}
const fichaT = lienzo(760, 1120, (x, w, h) => dibujarFichaCarton(x, w, h));
const FICHA = new THREE.Group(); scene.add(FICHA);
{
  FICHA.add(mesh(rbox(FW, FH, 0.004, 0.014, 2), mat(0xd8cfb4, 0.9)));
  const fr = new THREE.Mesh(new THREE.PlaneGeometry(FW - 0.004, FH - 0.004), new THREE.MeshStandardMaterial({ map: fichaT, roughness: 0.85, emissive: 0xffffff, emissiveMap: fichaT, emissiveIntensity: 0.18 })); fr.position.z = 0.0022; FICHA.add(fr);
  const dt = lienzo(256, 380, (x, w, h) => { x.fillStyle = "#e6dcc0"; x.fillRect(0, 0, w, h); x.strokeStyle = "rgba(31,50,84,0.25)"; x.lineWidth = 3; for (let y = 60; y < h; y += 44) { x.beginPath(); x.moveTo(20, y); x.lineTo(w - 20, y); x.stroke(); } });
  const dr = new THREE.Mesh(new THREE.PlaneGeometry(FW - 0.004, FH - 0.004), new THREE.MeshStandardMaterial({ map: dt, roughness: 0.9 })); dr.position.z = -0.0022; dr.rotation.y = Math.PI; FICHA.add(dr);
  sombras(FICHA);
}

// ---- LA BOLSITA "PREMIOS · POLLO" (kraft con etiqueta crema y un hueso navy) y el premio (un huesito) ----
const BOLSA = new THREE.Group(); scene.add(BOLSA);
{
  BOLSA.add(caja(0.13, 0.17, 0.065, M.kraft, 0, 0.085, 0, 0.01));
  BOLSA.add(caja(0.13, 0.025, 0.03, M.kraft, 0, 0.18, 0, 0.006));
  const et = lienzo(300, 300, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "PREMIOS", 900, 70, w - 30); x.fillText("PREMIOS", w / 2, 60); ajustar(x, "POLLO", 900, 82, w - 30); x.fillText("POLLO", w / 2, 250);
    x.fillStyle = "#1f3254"; x.fillRect(90, 140, 120, 28); for (const [a, b] of [[90, 140], [90, 168], [210, 140], [210, 168]]) { x.beginPath(); x.arc(a, b, 22, 0, 7); x.fill(); } });
  const p = plano(0.11, 0.11, et, 0, 0.09, 0.0335); BOLSA.add(p);
  sombras(BOLSA);
}
const PREMIO = new THREE.Group(); scene.add(PREMIO);
{ const pm = mat(0xc99a6a, 0.7); PREMIO.add(mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.05, 8).rotateZ(Math.PI / 2), pm)); PREMIO.scale.setScalar(1.8); for (const sx of [-1, 1]) for (const sy of [-1, 1]) PREMIO.add(mesh(new THREE.SphereGeometry(0.01, 8, 6), pm, sx * 0.027, sy * 0.008, 0)); sombras(PREMIO); }

// ---- LA PLAYA (x = BX): arena, el mar navy claro con franjas de espuma planas, el cielo; la sombrilla a gajos, la
// reposera navy, la heladerita crema con el celular encima, el termo navy ----
const PLAYA = new THREE.Group(); PLAYA.position.x = BX; scene.add(PLAYA);
const CIELO = 0xd6e6ec;
const ESPUMA = [];
const SOMB_GAJOS = [];
const REPO = { x: 0, z: 0, asiento: 0.32 };
const HEL = { x: -0.66, z: 0.14, alto: 0.32 };
{
  const ar = mesh(new THREE.PlaneGeometry(40, 30), mat(0xe2d7bb, 0.95), 0, 0, 10); ar.rotation.x = -Math.PI / 2; ar.castShadow = false; PLAYA.add(ar);
  const hu = mesh(new THREE.PlaneGeometry(40, 0.9), mat(0xcdbf9f, 0.9), 0, 0.004, -4.55); hu.rotation.x = -Math.PI / 2; hu.castShadow = false; PLAYA.add(hu);
  const mar = mesh(new THREE.PlaneGeometry(120, 60), new THREE.MeshBasicMaterial({ color: 0x1f3254 }), 0, 0.006, -35); mar.rotation.x = -Math.PI / 2; mar.castShadow = false; PLAYA.add(mar);
  const cie = mesh(new THREE.PlaneGeometry(200, 60), new THREE.MeshBasicMaterial({ color: CIELO }), 0, 25, -64); cie.castShadow = false; PLAYA.add(cie);
  // dos nubes planas crema
  for (const [x, y, s] of [[-6, 7, 1], [9, 9.5, 0.8]]) { const n = mesh(new THREE.CircleGeometry(1, 24), new THREE.MeshBasicMaterial({ color: 0xf3f2ea }), x, y, -60, 3.2 * s, 1.1 * s, 1); n.castShadow = false; PLAYA.add(n); }
  // la sombrilla: el palo navy3 y 8 gajos alternados verde de marca / crema (conos abiertos), con la punta navy
  const so = new THREE.Group(); so.position.set(-0.45, 0, -0.55); so.rotation.z = 0.06; PLAYA.add(so);
  so.add(mesh(new THREE.CylinderGeometry(0.022, 0.022, 2.25, 10), M.navy3, 0, 1.12, 0));
  const tela = [new THREE.MeshStandardMaterial({ color: C.g, roughness: 0.8, side: THREE.DoubleSide }), new THREE.MeshStandardMaterial({ color: C.cr, roughness: 0.8, side: THREE.DoubleSide })];
  for (let i = 0; i < 8; i++) { const gj = new THREE.Group(); gj.position.y = 2.25; gj.rotation.y = (i * Math.PI) / 4; so.add(gj); const m = mesh(new THREE.ConeGeometry(1.15, 0.42, 6, 1, true, 0, Math.PI / 4), tela[i % 2], 0, -0.21, 0); m.castShadow = true; gj.add(m); SOMB_GAJOS.push(gj); }
  so.add(mesh(new THREE.SphereGeometry(0.04, 10, 8), M.navy3, 0, 2.27, 0));
  // la reposera: el marco navy3 bajo, la lona navy con dos franjas crema, el respaldo reclinado
  const re = new THREE.Group(); re.position.set(REPO.x, 0, REPO.z); PLAYA.add(re);
  const lona = mat(0x16243d, 0.85);
  re.add(caja(0.58, 0.04, 0.5, lona, 0, REPO.asiento, 0.05, 0.01));
  const resp = new THREE.Group(); resp.position.set(0, REPO.asiento, -0.2); resp.rotation.x = -0.42; re.add(resp);
  resp.add(caja(0.58, 0.72, 0.04, lona, 0, 0.36, 0, 0.01)); for (const y of [0.2, 0.5]) resp.add(caja(0.58, 0.06, 0.045, M.cr, 0, y, 0.001, 0.008));
  for (const s of [-1, 1]) { re.add(caja(0.03, 0.03, 0.62, M.navy3, s * 0.3, REPO.asiento - 0.02, 0.05, 0.006)); for (const z of [-0.2, 0.3]) re.add(caja(0.03, REPO.asiento, 0.03, M.navy3, s * 0.3, REPO.asiento / 2, z, 0.006)); }
  // la heladerita crema con la tapa navy y la manija
  const he = new THREE.Group(); he.position.set(HEL.x, 0, HEL.z); PLAYA.add(he);
  he.add(caja(0.42, HEL.alto - 0.04, 0.3, M.cr, 0, (HEL.alto - 0.04) / 2, 0, 0.03)); he.add(caja(0.44, 0.045, 0.32, M.navy3, 0, HEL.alto - 0.02, 0, 0.015));
  he.add(caja(0.3, 0.025, 0.04, M.navy3, 0, HEL.alto + 0.01, 0, 0.01)); he.add(caja(0.12, 0.05, 0.005, M.g, 0, HEL.alto * 0.55, 0.153, 0.004));
  // el termo navy en la arena, a la izquierda de Inés
  const te = crearTermo(C.navy3, C.cr); te.position.set(0.52, 0, 0.32); PLAYA.add(te);
  // un balde y una pala de chico, lejos (solo para el plano general)
  sombras(PLAYA);
}
// las franjas de espuma (planos crema, se mueven apenas con el tiempo)
for (const [z, w] of [[-5.0, 0.16], [-6.6, 0.22], [-9.5, 0.3]]) { const e = mesh(new THREE.PlaneGeometry(60, w), new THREE.MeshBasicMaterial({ color: 0xeef0ea }), BX, 0.012, z); e.rotation.x = -Math.PI / 2; e.castShadow = false; e.userData.z0 = z; scene.add(e); ESPUMA.push(e); }
// el mate (lo tiene Inés casi siempre) y el celular de Inés
const MATE = crearMate(); MATE.scale.setScalar(1.15); scene.add(MATE);
const pantI = lienzo(520, 1060, () => {});
const celI = crearCelular(pantI, 0x16243d, 0.08, 0.162); celI.scale.setScalar(1.45); scene.add(celI);
// el celular de Fede (parte 2, en la mano) y el de Vero (Q3v)
const pantF = lienzo(520, 1060, () => {});
const celF = crearCelular(pantF, C.navy2, 0.08, 0.162); celF.scale.setScalar(1.3); scene.add(celF);
const pantV = lienzo(520, 1060, () => {});
const celV = crearCelular(pantV, C.navy2, 0.08, 0.162); celV.scale.setScalar(1.6); scene.add(celV);
// ---- EL INALÁMBRICO de Bruno (de vete-castracion): auricular navy3 con teclado crema y la pantallita verde ----
const nombreTel = { txt: "", k: -1 };
const pantTelT = lienzo(240, 160, () => {});
function dibujarPantTel(txt, brillo) {
  const x = pantTelT.userData.x, w = 240, h = 160;
  x.fillStyle = brillo ? "#8fbf6a" : "#5d7f45"; x.fillRect(0, 0, w, h);
  if (txt) { x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, txt, 900, 64, w - 20); x.fillText(txt, w / 2, h / 2 + 3); }
  pantTelT.needsUpdate = true;
}
const TELK = 1.35;   // el auricular más grande que la vida real: que se lea en el celular
function crearAuricular() {
  const g = new THREE.Group(), h = new THREE.Group(); h.scale.setScalar(TELK); g.add(h);   // origen en el centro; el parlante arriba (+y), el micrófono abajo; mira a +z
  h.add(caja(0.058, 0.19, 0.03, M.navy3, 0, 0, 0, 0.013));
  h.add(mesh(new THREE.CylinderGeometry(0.008, 0.009, 0.05, 10), M.navy, 0.018, 0.115, -0.004));
  h.add(mesh(new THREE.SphereGeometry(0.009, 10, 8), M.navy, 0.018, 0.142, -0.004));
  const p = new THREE.Mesh(new THREE.PlaneGeometry(0.044, 0.03), new THREE.MeshBasicMaterial({ map: pantTelT, toneMapped: false })); p.position.set(0, 0.048, 0.0155); h.add(p);
  for (let i = 0; i < 9; i++) h.add(caja(0.012, 0.008, 0.004, M.cr, -0.015 + (i % 3) * 0.015, 0.012 - Math.floor(i / 3) * 0.016, 0.0155, 0.002));
  for (let i = 0; i < 3; i++) h.add(caja(0.022, 0.003, 0.003, M.navy, 0, 0.082 - i * 0.006, 0.0155, 0.001));
  return sombras(g);
}
const TEL = crearAuricular(); scene.add(TEL); TEL.children.forEach((o) => o.scale.multiplyScalar(1));
// =====================================================================================================
// LOS PERSONAJES, TOTO Y LA SALA DE ESPERA
// =====================================================================================================
const fede = crearPersonaje({ ...ELENCO.fede, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p1b - 0.4), r2(T.p5 + 1.2), r2(T.q1c + 0.4), r2(T.q5 + 0.3)] });
const vero = crearPersonaje({ ...ELENCO.vero, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.v2 + LEN.v2 + 0.2), r2(T.v14 + LEN.v14 + 0.3)] });
if (vero.campera) vero.campera.traverse((o) => { if (o.isMesh && o.geometry.type === "TorusGeometry") o.visible = false; });
const bruno = crearPersonaje({ ...ELENCO.bruno, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p2b + 0.05), r2(T.q5 + 0.2)] });
// Inés de vacaciones: remera crema, short navy, sombrero de ala ancha verde apagado con cinta navy, lentes de sol
const inesP = crearPersonaje({ ...ELENCO.ines, nombre: "Inés", peinado: "coleta", camisa: MARCA.cr, mangas: "cortas", cuello: null, pantalon: MARCA.navy2, zapatos: MARCA.cr, lentes: MARCA.navy, lentesSimples: true, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.c + 2.5)] });
const SALA = [
  crearPersonaje({ ...DEFECTO, nombre: "Señora", piel: PIEL.clara, pelo: PELO.canoso, peinado: "corto", cejasColor: 0xb9b6b0, camisa: MARCA.navy3, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false, pantalon: 0x3a3f4a, nariz: 0.055, alto: 0.95, parpadeoCada: 999 }),
  crearPersonaje({ ...DEFECTO, nombre: "Hombre", piel: PIEL.media, pelo: PELO.gris, peinado: "corto", camisa: MARCA.cr2, mangas: "largas", pantalon: MARCA.navy, parpadeoCada: 999 }),
  crearPersonaje({ ...DEFECTO, nombre: "Chica", piel: PIEL.trigueña, pelo: PELO.castaño, peinado: "coleta", cejaFina: true, camisa: MARCA.gd, mangas: "cortas", pantalon: 0x3a4a66, alto: 0.95, parpadeoCada: 999 }),
  crearPersonaje({ ...DEFECTO, nombre: "Señor", piel: PIEL.clara, pelo: PELO.canoso, peinado: "pelado", bigote: PELO.gris, camisa: MARCA.navy2, mangas: "largas", pantalon: 0x3a3f4a, parpadeoCada: 999 }),
];
const TODOS = [fede, vero, bruno, inesP, ...SALA];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// el estetoscopio navy de Fede (al cuello)
{
  const pts = [V3(-0.05, 0.31, 0.19), V3(-0.1, 0.44, 0.14), V3(-0.1, 0.53, 0.0), V3(0, 0.55, -0.1), V3(0.1, 0.53, 0.0), V3(0.1, 0.44, 0.14), V3(0.07, 0.36, 0.19)];
  fede.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.011, 8), M.navy)); const c = mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.016, 20), M.metal, -0.05, 0.3, 0.2); c.rotation.x = Math.PI / 2 - 0.25; fede.cuerpo.add(c);
}
// los lentes de sol de Inés: los aros navy del personaje con el vidrio oscuro adentro; en el cierre, subidos al sombrero
const LENTES_I = [];
inesP.cabeza.children.forEach((o) => { if (o.isMesh && o.material && o.material.color && o.material.color.getHex() === MARCA.navy) LENTES_I.push(o); });
for (const o of LENTES_I) if (o.geometry.type === "TorusGeometry") { const d = new THREE.Mesh(new THREE.CircleGeometry(0.086, 24), mat(0x0e1626, 0.15)); d.position.z = 0.003; o.add(d); const d2 = d.clone(); d2.rotation.y = Math.PI; d2.position.z = -0.003; o.add(d2); }
// el sombrero de playa: copa verde apagado con la cinta navy y el ala ancha (el viento la levanta)
inesP.cabeza.children.forEach((o) => { if (o.isGroup && o.position.z < -0.1 && o.position.y > 0.3) o.visible = false; if (o.isMesh && o.material && o.material.color && o.material.color.getHex() === MARCA.g) o.visible = false; if (o.isMesh && Math.abs(o.scale.x - 0.17) < 1e-3 && Math.abs(o.scale.y - 0.06) < 1e-3) o.visible = false; });   // (r3) la coleta alta, el nudo y el flequillo atravesaban el sombrero
const SOMBRERO = new THREE.Group(); SOMBRERO.position.set(0, 0.43, -0.03); SOMBRERO.rotation.x = 0.04; inesP.cabeza.add(SOMBRERO);
const ALA = new THREE.Group(); SOMBRERO.add(ALA);
{
  const sm = mat(0x365f28, 0.85);
  SOMBRERO.add(mesh(new THREE.CylinderGeometry(0.27, 0.33, 0.24, 32), sm, 0, 0.09, 0));
  SOMBRERO.add(mesh(new THREE.SphereGeometry(0.27, 28, 8, 0, Math.PI * 2, 0, Math.PI / 2), sm, 0, 0.21, 0, 1, 0.32, 1));
  SOMBRERO.add(mesh(new THREE.CylinderGeometry(0.333, 0.333, 0.05, 32), M.navy3, 0, 0.0, 0));
  const ala = mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.016, 40), sm, 0, 0.0, 0); ALA.add(ala);
  { const borde = mesh(new THREE.TorusGeometry(0.6, 0.012, 6, 48), mat(0x2c4f20, 0.85), 0, 0, 0); borde.rotation.x = Math.PI / 2; ALA.add(borde); }   // (r1) el borde acostado en el plano del ala (antes quedaba parado: el "hula-hoop")
  sombras(SOMBRERO);
}
const LENTES_ARRIBA = new THREE.Group(); SOMBRERO.add(LENTES_ARRIBA); LENTES_ARRIBA.position.set(0, 0.11, 0.285); LENTES_ARRIBA.rotation.x = -0.35;
{ const lm = mat(0x0b1220, 0.3); for (const s of [-1, 1]) { LENTES_ARRIBA.add(mesh(new THREE.TorusGeometry(0.075, 0.012, 8, 24), lm, s * 0.09, 0, 0)); LENTES_ARRIBA.add(mesh(new THREE.CircleGeometry(0.072, 24), mat(0x0e1626, 0.15), s * 0.09, 0, 0.002)); } LENTES_ARRIBA.add(mesh(rbox(0.04, 0.012, 0.01, 0.004), lm, 0, 0.01, 0)); }

const toto = crearPerro({ ...PERROS.toto, escala: 0.9 }); scene.add(toto.raiz);
const coco = crearPerro({ ...PERROS.coco }); scene.add(coco.raiz);
for (const d of [toto, coco]) d.raiz.traverse((o) => { if (o.isMesh) o.receiveShadow = false; });
// el hocico hinchado de Toto (la picadura): el hocico más grande y una roncha rosada arriba
const HOC = toto.cabeza.children[0].children[3];
const RONCHA = mesh(new THREE.SphereGeometry(1, 18, 12), mat(0xe2a194, 0.7), 0, 0.03, 0.08, 0.052, 0.03, 0.05); HOC.add(RONCHA);
function hinchado(on) { HOC.scale.set(on ? 1.18 : 1, on ? 1.3 : 1, on ? 1.28 : 1); RONCHA.visible = on; }
hinchado(true);
// la transportadora de la señora (con la gata Luna asomada)
const TRANS = new THREE.Group();
{
  TRANS.add(caja(0.34, 0.3, 0.48, M.cr, 0, 0.15, 0, 0.05)); TRANS.add(caja(0.36, 0.035, 0.08, M.navy3, 0, 0.31, 0, 0.015));
  const cara = crearCaraGato(); cara.position.set(0, 0.15, 0.17); cara.scale.setScalar(0.95); TRANS.add(cara);
  for (let i = 0; i < 5; i++) TRANS.add(caja(0.016, 0.24, 0.016, M.navy, -0.12 + i * 0.06, 0.15, 0.25, 0.004));
  for (const y of [0.06, 0.24]) TRANS.add(caja(0.28, 0.016, 0.016, M.navy, 0, y, 0.25, 0.004));
  sombras(TRANS); scene.add(TRANS);
}
const SALA_P = [[1.38, ZS + 0.55], [1.78, ZS + 0.55], [2.18, ZS + 0.55], [2.58, ZS + 0.55]];
SALA.forEach((p, i) => p.poner({ x: SALA_P[i][0], y: 0, z: SALA_P[i][1], sentado: 1, giro: 0, ...{ cabeza: { giro: [0.25, -0.2, 0.15, -0.3][i], asiente: 0.05, ladea: 0.04 } }, ...CARA.neutra, ...BRAZOS.costado, manoI: [0.2, 0.25, 0.25], manoD: [-0.2, 0.25, 0.25], t: 0 }));
TRANS.position.set(SALA_P[0][0] - 0.38, 0, SALA_P[0][1] + 0.1); TRANS.rotation.y = 0.3;
coco.poner({ x: SALA_P[1][0] + 0.32, y: 0, z: SALA_P[1][1] + 0.35, giro: -0.3, sentado: 1, orejas: 0.8, cola: 0.3, cabeza: { giro: 0.2, asiente: 0, ladea: 0.1 }, t: 0 });

// ---- FOTO de Toto para la historia clínica (sentado, sin la hinchazón) ----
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
const FOTO = {};
FOTO.toto = fotoRT(480, 480, (esc) => {
  hinchado(false); toto.poner({ sentado: 1, orejas: 0.9, cola: 0.4, cejas: 0.4, jadeo: 0.7, cabeza: { giro: 0.12, asiente: -0.05, ladea: 0.12 }, t: 0.4 });
  const d = prestar(esc, toto.raiz, V3(0, 0, 0), 0.2); return () => { d(); hinchado(true); };
}, [0.15, 0.78, 1.25], [0, 0.66, 0], 0xcfeebc, 32);

// =====================================================================================================
// LA INTERFAZ: la historia clínica en el celular de Fede (inserto), la receta, el chat de Vero, el celular de Inés
// =====================================================================================================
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
  if (sub) { x.font = F(700, 38); x.fillText(sub, tx + 2, 130); }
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
// la franja de la alergia (rojo apagado, siempre arriba de todo)
function alerta(x, W, y, h = 112) {
  x.fillStyle = ROJ; x.fillRect(0, y, W, h);
  x.fillStyle = CRM; x.beginPath(); x.moveTo(78, y + 22); x.lineTo(120, y + h - 22); x.lineTo(36, y + h - 22); x.closePath(); x.fill();
  x.fillStyle = ROJ; x.fillRect(74, y + 44, 8, 24); x.fillRect(74, y + 74, 8, 8);
  x.fillStyle = "#ffffff"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "ALERGIA: POLLO", 900, 72, W - 190); x.fillText("ALERGIA: POLLO", 150, y + h / 2 + 3);
}
// la historia clínica de Toto. e = { scroll (px), alegre 0..1, escribe 0..1 }
function dibujarHC(x, W, H, e) {
  x.fillStyle = CRM; x.fillRect(0, 0, W, H);
  x.save(); x.translate(0, -e.scroll);
  let y = 320;
  foto(x, FOTO.toto, 36, y, 250, 250, 26);
  x.fillStyle = NAV; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 104); x.fillText("Toto", 316, y + 60);
  x.fillStyle = NAV2; x.font = F(700, 44); x.fillText("Perro · mestizo", 318, y + 140); x.fillText("6 años · Dueña: Vero", 318, y + 200);
  y += 290;
  // los chips: peso y vacunas
  x.font = F(800, 44); let cx = 36;
  for (const [txt, ok] of [["Peso 18,4 kg", false], ["Vacunas al día", true]]) { const w = x.measureText(txt).width + (ok ? 110 : 56); x.fillStyle = ok ? "#cfeebc" : "#ffffff"; x.strokeStyle = ok ? VERD : NAV2; x.lineWidth = 5; x.beginPath(); x.roundRect(cx, y, w, 88, 44); x.fill(); x.stroke(); x.fillStyle = NAV; x.textAlign = "left"; x.fillText(txt, cx + 28, y + 46); if (ok) okCirc(x, cx + w - 48, y + 44, 26); cx += w + 20; }
  y += 120;
  // carácter (se prende en verde con "Y alegre.") y medicación
  const a = e.alegre;
  x.fillStyle = a > 0.5 ? VRD : "#ffffff"; x.strokeStyle = a > 0.5 ? NAV : NAV2; x.lineWidth = a > 0.5 ? 8 : 5; x.beginPath(); x.roundRect(30, y, W - 60, 116, 26); x.fill(); x.stroke();
  x.fillStyle = NAV2; x.font = F(700, 46); x.textAlign = "left"; x.fillText("Carácter:", 62, y + 60); x.fillStyle = NAV; x.font = F(900, 56); x.fillText("alegre", 290, y + 60);
  // la carita
  const fx = W - 104, fy = y + 58; x.strokeStyle = NAV; x.lineWidth = 7; x.beginPath(); x.arc(fx, fy, 36, 0, 7); x.stroke(); x.fillStyle = NAV; for (const s of [-1, 1]) { x.beginPath(); x.arc(fx + s * 13, fy - 9, 5.5, 0, 7); x.fill(); } x.beginPath(); x.arc(fx, fy + 4, 19, 0.25, Math.PI - 0.25); x.stroke();
  y += 140;
  fila(x, W, y, "Medicación", "ninguna", { h: 108 }); y += 150;
  // consultas y estudios
  x.fillStyle = NAV; x.font = F(900, 54); x.textAlign = "left"; x.fillText("Consultas y estudios", 36, y + 30); y += 80;
  const reg = (yy, fecha, a1, a2, { ok = false, okTxt = "Normal ✓", pdf = false, nueva = false, k = 1 } = {}) => {
    const h = 196;
    x.fillStyle = nueva ? "#e3f5d6" : "#ffffff"; x.strokeStyle = nueva ? VERD : "#b4b2a3"; x.lineWidth = nueva ? 7 : 4; x.beginPath(); x.roundRect(30, yy, W - 60, h, 24); x.fill(); x.stroke();
    x.fillStyle = NAV2; x.font = F(800, 40); x.textAlign = "left"; x.fillText(fecha, 60, yy + 42);
    x.fillStyle = NAV; x.font = F(900, 48); const t1 = a1.slice(0, Math.round(a1.length * Math.min(1, k * 2))); x.fillText(t1, 60, yy + 98);
    x.fillStyle = "#4a5266"; x.font = F(700, 40); const t2 = a2.slice(0, Math.round(a2.length * cl(k * 2 - 1))); x.fillText(t2, 60, yy + 156);
    if (ok) { x.fillStyle = VRD; x.strokeStyle = NAV; x.lineWidth = 4; x.beginPath(); x.roundRect(W - 268, yy + 66, 200, 60, 30); x.fill(); x.stroke(); x.fillStyle = NAV; x.font = F(900, 38); x.textAlign = "center"; x.fillText(okTxt, W - 168, yy + 97); }
    if (pdf) { x.fillStyle = CRM; x.strokeStyle = NAV; x.lineWidth = 4; x.beginPath(); x.roundRect(W - 190, yy + 132, 122, 50, 10); x.fill(); x.stroke(); x.fillStyle = ROJ; x.font = F(900, 36); x.textAlign = "center"; x.fillText("PDF", W - 129, yy + 158); }
    return h + 18;
  };
  y += reg(y, "Hoy 10:15 · Guardia", "Picadura de abeja", "Dr. Fede · suplente", { nueva: true, k: e.escribe });
  y += reg(y, "3 nov · Estudio de sangre", "Firmado: Dra. Inés", "Resultado adjunto", { ok: true, pdf: true });
  y += reg(y, "12 oct · Control", "Todo bien", "Dra. Inés");
  y += reg(y, "12 mar · Vacunas", "Antirrábica", "Dra. Inés", { ok: true, okTxt: "Aplicada ✓" });
  x.restore();
  // la cabecera y la alergia quedan fijas arriba
  cabecera(x, W, "Historia clínica", "Veterinaria Inés", AV_VET);
  alerta(x, W, 190);
}
// la receta (Q3): el resumen y el botón grande "Enviar receta e indicaciones a Vero" → "Enviada ✓"
function dibujarReceta(x, W, H, toque, enviada) {
  x.fillStyle = CRM; x.fillRect(0, 0, W, H);
  cabecera(x, W, "Receta · Toto", "Dr. Fede · Sábado 10:27", AV_VET);
  alerta(x, W, 190);
  let y = 340;
  const fila2 = (yy, a, b) => { x.fillStyle = "#ffffff"; x.strokeStyle = NAV2; x.lineWidth = 5; x.beginPath(); x.roundRect(30, yy, W - 60, 140, 24); x.fill(); x.stroke(); x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = NAV2; x.font = F(700, 40); x.fillText(a, 60, yy + 42); x.fillStyle = NAV; ajustar(x, b, 900, 54, W - 120); x.fillText(b, 60, yy + 98); return 156; };
  y += fila2(y, "Paciente", "Toto · 18,4 kg");
  y += fila2(y, "Motivo", "Picadura de abeja");
  // las indicaciones: un PDF (sin droga ni dosis a la vista)
  x.fillStyle = "#ffffff"; x.strokeStyle = NAV2; x.lineWidth = 5; x.beginPath(); x.roundRect(30, y, W - 60, 180, 24); x.fill(); x.stroke();
  x.fillStyle = CRM; x.strokeStyle = NAV; x.lineWidth = 5; x.beginPath(); x.roundRect(60, y + 30, 100, 120, 10); x.fill(); x.stroke(); x.fillStyle = ROJ; x.font = F(900, 34); x.textAlign = "center"; x.fillText("PDF", 110, y + 92);
  x.fillStyle = NAV; x.textAlign = "left"; x.font = F(900, 52); x.fillText("Indicaciones", 190, y + 66); x.fillStyle = NAV2; x.font = F(700, 42); x.fillText("receta-toto.pdf", 190, y + 124);
  y += 210;
  y += fila2(y, "Control", "Lunes · Dra. Inés");
  // el botón
  const by = Math.max(y + 10, H - 290), bh = 230;
  if (!enviada) {
    x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(40, by + 12, W - 70, bh, 40); x.fill();
    x.fillStyle = VRD; x.strokeStyle = NAV; x.lineWidth = 8; x.beginPath(); x.roundRect(30, by, W - 70, bh, 40); x.fill(); x.stroke();
    x.fillStyle = NAV; x.textAlign = "center"; x.font = F(900, 60); x.fillText("Enviar receta e", (W - 40) / 2, by + 78); x.fillText("indicaciones a Vero", (W - 40) / 2, by + 152);
    if (toque > 0) { x.fillStyle = `rgba(11,18,32,${0.25 * toque})`; x.beginPath(); x.arc(W * 0.62, by + bh / 2, 80 * (0.6 + 0.4 * toque), 0, 7); x.fill(); }
  } else {
    x.fillStyle = NAV2; x.beginPath(); x.roundRect(30, by, W - 70, bh, 40); x.fill();
    okCirc(x, 130, by + bh / 2, 52); x.fillStyle = CRM; x.textAlign = "left"; x.font = F(900, 62); x.fillText("Enviada a Vero", 210, by + bh / 2 + 4);
  }
}
// el chat de Vero (Q3v): llega la receta
function dibujarChatVero(x, W, H) {
  x.fillStyle = CRM; x.fillRect(0, 0, W, H);
  x.fillStyle = NAV2; x.fillRect(0, 0, W, 150); x.fillStyle = VRD; x.fillRect(0, 150, W, 8);
  avatar(x, AV_VET, 78, 75, 48); x.fillStyle = CRM; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "Veterinaria Inés", 800, 48, W - 170); x.fillText("Veterinaria Inés", 144, 76);
  let y = 200; const bx = 22, bw = W - 44;
  x.fillStyle = "#ffffff"; x.strokeStyle = NAV2; x.lineWidth = 5; x.beginPath(); x.roundRect(bx, y, bw, 560, [8, 30, 30, 30]); x.fill(); x.stroke();
  x.fillStyle = NAV; x.font = F(900, 48); x.fillText("Receta de Toto", bx + 26, y + 56);
  x.fillStyle = NAV2; ajustar(x, "Dr. Fede · Sábado 10:27", 700, 38, bw - 56); x.fillText("Dr. Fede · Sábado 10:27", bx + 26, y + 112);
  // el PDF
  x.fillStyle = CR2; x.strokeStyle = NAV; x.lineWidth = 4; x.beginPath(); x.roundRect(bx + 26, y + 150, bw - 52, 140, 18); x.fill(); x.stroke();
  x.fillStyle = CRM; x.beginPath(); x.roundRect(bx + 46, y + 166, 82, 106, 8); x.fill(); x.stroke(); x.fillStyle = ROJ; x.font = F(900, 30); x.textAlign = "center"; x.fillText("PDF", bx + 87, y + 220);
  x.fillStyle = NAV; x.textAlign = "left"; ajustar(x, "receta-toto.pdf", 800, 40, bw - 200); x.fillText("receta-toto.pdf", bx + 148, y + 220);
  x.fillStyle = NAV; x.font = F(700, 40);
  ["Indicaciones del Dr.", "Fede adentro.", "Control: lunes con", "la Dra. Inés."].forEach((l, i) => x.fillText(l, bx + 26, y + 340 + i * 52));
  x.fillStyle = "#5a6070"; x.font = F(800, 34); x.textAlign = "right"; x.fillText("10:27", bx + bw - 22, y + 530);
}
// el celular de Inés: "BRUNO · llamando" (P3), la notificación muda (Q4) o apagado
function dibujarCelInes(x, W, H, modo, k = 0) {
  x.fillStyle = modo === "off" ? "#06090f" : modo === "reloj" ? "#0f1828" : NAV2; x.fillRect(0, 0, W, H);
  if (modo === "off") return;
  if (modo === "enllamada") { x.fillStyle = CRM; x.fillRect(0, 0, W, H); x.fillStyle = NAV; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(700, 52); x.fillText("En llamada", W / 2, 170); x.fillStyle = NAV3; x.beginPath(); x.arc(W / 2, 400, 130, 0, 7); x.fill(); x.fillStyle = CRM; x.font = F(900, 150); x.fillText("B", W / 2, 410); x.fillStyle = NAV; ajustar(x, "BRUNO", 900, 120, W - 60); x.fillText("BRUNO", W / 2, 640); x.font = F(800, 60); x.fillText("Altavoz", W / 2, 760); x.fillStyle = ROJ; x.beginPath(); x.arc(W / 2, 930, 78, 0, 7); x.fill(); return; }
  if (modo === "reloj") { x.fillStyle = "rgba(239,238,229,0.55)"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 150); x.fillText("10:31", W / 2, 230); x.font = F(700, 44); x.fillText("Sábado", W / 2, 340); return; }
  x.fillStyle = CRM; x.textAlign = "center"; x.textBaseline = "middle";
  if (modo === "llama") {
    x.font = F(700, 44); x.fillText("Llamada entrante", W / 2, 160);
    x.fillStyle = NAV3; x.beginPath(); x.arc(W / 2, 400, 130, 0, 7); x.fill(); x.fillStyle = CRM; x.font = F(900, 150); x.fillText("B", W / 2, 410);
    ajustar(x, "BRUNO", 900, 120, W - 60); x.fillText("BRUNO", W / 2, 640);
    x.font = F(700, 46); x.fillText("Veterinaria", W / 2, 730);
    const p = 0.5 + 0.5 * Math.sin(k * 18);
    x.fillStyle = ROJ; x.beginPath(); x.arc(W * 0.27, 920, 72, 0, 7); x.fill();
    x.fillStyle = VRD; x.beginPath(); x.arc(W * 0.73, 920, 72 + 10 * p, 0, 7); x.fill();
    return;
  }
  // la notificación muda (el teléfono en silencio: la campanita tachada)
  x.font = F(800, 150); x.fillText("10:31", W / 2, 230);
  x.font = F(700, 44); x.fillText("Sábado", W / 2, 340);
  const by = 430, bh = 470;
  x.fillStyle = CRM; x.strokeStyle = VRD; x.lineWidth = 8; x.beginPath(); x.roundRect(24, by, W - 48, bh, 36); x.fill(); x.stroke();
  avatar(x, AV_VET, 92, by + 72, 44); x.fillStyle = NAV; x.textAlign = "left"; x.font = F(800, 38); x.fillText("Veterinaria Inés", 150, by + 72);
  x.fillStyle = NAV; x.font = F(900, 60); x.fillText("Toto", 50, by + 170);
  okCirc(x, W - 90, by + 170, 34);
  x.fillStyle = NAV2; ajustar(x, "Atendido en guardia", 800, 44, W - 120); x.fillText("Atendido en guardia", 50, by + 250); x.font = F(800, 44); x.fillText("Dr. Fede", 50, by + 310);
  x.fillStyle = VERD; x.font = F(900, 48); x.fillText("Ficha al día ✓", 50, by + 396);
  // silencio
  const sx = W / 2, sy = 1000; x.strokeStyle = CRM; x.lineWidth = 8; x.beginPath(); x.arc(sx, sy - 6, 26, Math.PI, 0); x.lineTo(sx + 32, sy + 22); x.lineTo(sx - 32, sy + 22); x.closePath(); x.stroke(); x.beginPath(); x.moveTo(sx - 40, sy - 40); x.lineTo(sx + 40, sy + 40); x.stroke();
}
const INS_HC = inserto([0x0b1220, 0x365f28, 0x365f28], 860, 1420, 1010, 34, { camara: true, funda: 0x16243d });
const INS_V = inserto([0x16243d, 0x1f3254, 0x1f3254], 860, 1420, 1010, 34, { camara: true, funda: 0x16243d });
const INSERTOS = [INS_HC, INS_V];
{ const x = INS_V.tex.userData.x, k = 860 / 520; x.fillStyle = CRM; x.fillRect(0, 0, 860, 1420); x.save(); x.scale(k, k); dibujarChatVero(x, 520, 1420 / k); x.restore(); INS_V.tex.needsUpdate = true; }
let cHC = "", cF = "", cV = "", cI = "";
function dibujarInterfaz(t) {
  // el inserto: la historia clínica (Q2) o la receta (Q3)
  let kH = "";
  if (planoActual === "Q2") { const sc = Math.round(eio(sg(t, T.desliza, T.desliza + 0.45)) * 600), al = t >= T.f13 + 0.25 ? 1 : 0, es = Math.round(sg(t, T.desliza + 0.15, T.desliza + 0.6) * 12) / 12; kH = `hc${sc}|${al}|${es}`; if (kH !== cHC) { cHC = kH; dibujarHC(INS_HC.tex.userData.x, INS_HC.IW, INS_HC.IH, { scroll: sc, alegre: al, escribe: es }); INS_HC.tex.needsUpdate = true; } }
  if (planoActual === "Q3") { const to = Math.round(Math.sin(sg(t, T.toca - 0.15, T.toca + 0.15) * Math.PI) * 4) / 4, en = t >= T.enviada ? 1 : 0; kH = `rc${to}|${en}`; if (kH !== cHC) { cHC = kH; dibujarReceta(INS_HC.tex.userData.x, INS_HC.IW, INS_HC.IH, to, en); INS_HC.tex.needsUpdate = true; } }
  // el celular de Fede (parte 2): la historia clínica en chico
  if (t >= P2 && cF !== "hc") { cF = "hc"; const x = pantF.userData.x; x.save(); x.scale(520 / 860, 1060 / 1420); dibujarHC(x, 860, 1420, { scroll: 0, alegre: 0, escribe: 0 }); x.restore(); pantF.needsUpdate = true; }
  // el de Vero
  if (cV !== "chat") { cV = "chat"; const x = pantV.userData.x; dibujarChatVero(x, 520, 1060); pantV.needsUpdate = true; }
  // el de Inés
  const mI = t < P1 ? (t < T.atiende + 0.1 ? "llama" : "enllamada") : t >= T.ilumina ? "noti" : "reloj";
  const kI = mI === "llama" ? `llama${Math.round(t * 15)}` : mI;
  if (kI !== cI) { cI = kI; dibujarCelInes(pantI.userData.x, 520, 1060, mI, t); pantI.needsUpdate = true; }
  // la pantallita del inalámbrico de Bruno (marca a Inés)
  const nom = t >= T.marca - 0.1 && t < P1 ? "INÉS" : "";
  if (nom !== nombreTel.txt) { nombreTel.txt = nom; dibujarPantTel(nom, nom ? 1 : 0); }
}

// =====================================================================================================
// LAS TARJETAS (globos, chips, rótulos)
// =====================================================================================================
const GL = {
  sab: chip("Sábado, 10:15. Guardia.", 58), vac: chip("La Dra. Inés: de vacaciones.", 50), playa: chip("Inés: de vacaciones.", 58),
  sab2: chip("Sábado, 10:15. Guardia.", 58), vac2: chip("Inés: de vacaciones. De verdad.", 46),
  rPic: crearRotulo([["Picadura de abeja"]], 48),
  rFede: crearRotulo([["Fede"], ["suplente de los sábados", null, 42]], 52),
  f1: crearGlobo(["¿Es [alérgico] a algo?"], 70),
  v2: crearGlobo(["Eso lo sabe [Inés.]"], 72),
  f3a: crearGlobo(["¿Esto dice [\"alérgico\"]"], 66),
  f3: crearGlobo(["¿Esto dice [\"alérgico\"]", "o [\"alegre\"]?"], 66),
  b4: crearGlobo(["Eso lo sabe [Inés.]"], 72),
  i5: crearGlobo(["¡¿Qué?!", "¡Hay [viento!]"], 76),
  b6: crearGlobo(["¿Toto es [alérgico]", "a algo?"], 72),
  i7: crearGlobo(["¡Está en la [ficha!]"], 74),
  f8: crearGlobo(["Hay una mancha", "de [mate.]"], 74),
  f9: crearGlobo(["Le hacemos todo", "de [nuevo.]"], 70),
  r1: crearRotulo([["Consulta: 40 minutos", "#ff9d92", 54]], 54),
  r2: crearRotulo([["Sala de espera: llena", "#ff9d92", 54]], 54),
  rEst: crearRotulo([["El estudio del 3 nov:"], ["en la ficha ✓", "#5ce611", 64]], 50),
  rBolsa: crearRotulo([["Premios de pollo"]], 50),
  guau: crearGlobo(["[¡Guau!]"], 84),
  f1b: crearGlobo(["¿Es [alérgico] a algo?"], 70),
  v11: crearGlobo(["Eso lo sa…"], 72),
  f12: crearGlobo(["Al [pollo.]"], 80),
  f13: crearGlobo(["Y [alegre.]"], 80),
  rHC: crearRotulo([["La historia de Toto,"], ["en el celular de Fede", null, 44]], 48),
  est: crearTarjeta(700, 250, () => {}, { fondo: "#16243d" }),
  rRec: crearRotulo([["La receta sale de la ficha"]], 48),
  rVero: crearRotulo([["Le llega a Vero"]], 52),
  v14: crearGlobo(["¡Ay, ya me [llegó!]"], 72),
  min: crearRotulo([["Consulta:", null, 46], ["40 → 12 minutos", "#5ce611", 66]], 50),
  f15a: crearGlobo(["Bruno…"], 78),
  f15: crearGlobo(["Bruno…", "¡[Pollo], no!"], 78),
};
let estK = -1;
function ponerEstudios(t, cx, cy) {
  const g = Math.round(sg(t, T.gira, T.gira + 0.3) * 10) / 10;
  if (g !== estK) { estK = g; redibujar(GL.est, (x, W, H) => { x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 48); x.fillText("Estudios repetidos", W / 2, 56); const sx = Math.abs(Math.cos(g * Math.PI)); x.save(); x.translate(W / 2, 166); x.scale(Math.max(0.05, sx), 1); x.fillStyle = g < 0.5 ? "#ff9d92" : "#5ce611"; x.font = F(900, 120); x.fillText(g < 0.5 ? "$ 2.800" : "$ 0", 0, 4); x.restore(); }); }
  ponerGlobo(GL.est, cx, cy, t < T.gira - 0.55 ? 0 : 0.75 + 0.25 * bk(sg(t, T.gira - 0.55, T.gira - 0.37)), null, 2);
}
const GUIAS = [crearGuia(), crearGuia(), crearGuia()];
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
const OREJA_D = (() => { const Y = V3(0, 0.55, -0.83).normalize(), Z0 = V3(-1, 0, 0.6), Z = Z0.clone().addScaledVector(Y, -Z0.dot(Y)).normalize(), X = new THREE.Vector3().crossVectors(Y, Z).normalize(); const m = new THREE.Matrix4().makeBasis(X, Y, Z); return { q: new THREE.Quaternion().setFromRotationMatrix(m), c: V3(-0.34, 0.27, 0.04).addScaledVector(Y, -0.07 * TELK) }; })();
const _qh = new THREE.Quaternion();
function enOreja(obj, per, esc = 1) { per.raiz.updateMatrixWorld(true); obj.position.copy(per.cabeza.localToWorld(OREJA_D.c.clone())); per.cabeza.getWorldQuaternion(_qh); obj.quaternion.copy(_qh).multiply(OREJA_D.q); obj.scale.setScalar(esc); }
function enMano(obj, per, lado, inclina = 0.3, dy = 0.06) { const m = manoMundo(per, lado, _a); obj.position.copy(m).add(V3(0, dy, 0)); per.cuerpo.getWorldQuaternion(_qh); obj.quaternion.copy(_qh); obj.rotateX(-inclina); }
const aC = (giro = 0, asiente = 0, ladea = 0.03) => ({ cabeza: { giro, asiente, ladea }, ojos: { x: giro * 0.6, y: -asiente * 0.8, abiertos: 0.95 } });
function alOido(per, p, obj, esc = 1, agarre = -0.035) { per.poner(p); enOreja(obj, per, esc); obj.updateMatrixWorld(true); manoA(per, p, "D", obj.localToWorld(V3(0.0, agarre / esc, 0.0)), 1, [-0.9, -0.45, -0.2]); }

// =====================================================================================================
// LUGARES
// =====================================================================================================
const FEDE_P = { x: -0.42, z: -1.02 }, FEDE_G = 0.12;   // detrás de la mesa, de frente
const VERO_P = { x: 0.58, z: -0.25 }, VERO_G = -1.0;   // adelante a la derecha, mirando a Toto
const TOTO_P = { x: 0.06, y: MESA.alto, z: -0.45 };
const BRUNO_P = { x: -1.25, z: -1.2 };                 // detrás de Fede, junto al estante (P2-P5)
const BRUNO_PUERTA = { x: 1.4, z: ZF - 0.5 };
const BRUNO_Q5 = { x: 0.62, z: -0.82 };              // Q5: detrás de la mesa, a la derecha de Toto
const INES_B = { x: BX + REPO.x, y: REPO.asiento - 0.46, z: REPO.z + 0.08 };
const CEL_HEL = V3(BX + HEL.x - 0.02, HEL.alto + 0.036, HEL.z + 0.03);   // arriba de la manija   // el celular acostado en la heladerita
const MATE_ARENA = V3(BX + 0.36, 0.0, 0.34);

// =====================================================================================================
// CÁMARA: PLANOS [nombre, desde, claves | null (inserto) | "nombre" (cámara calculada)]; clave [t, px, py, pz, mx, my, mz, fov]
// =====================================================================================================
const CK = (globalThis.__CK || {});
const K0 = CK.K0 || [0.03, 1.4, 2.35, 0.0, 1.3, -0.6, 60];
const KVERO = CK.KVERO || [0.24, 1.5, 1.75, 0.68, 1.38, -0.25, 44];   // (r2) desde la derecha de Toto: Toto queda fuera del cuadro
const KTOTO = CK.KTOTO || [0.14, 1.55, 0.5, 0.06, 1.52, -0.45, 40];
const KB = CK.KB || [-0.5, 1.5, 1.4, -0.72, 1.42, -1.1, 54];
const KBT = CK.KBT || [-0.4, 1.45, 0.75, -1.2, 1.4, -1.2, 44];
const KP_CEL = CK.KP_CEL || [BX + HEL.x + 0.02, 0.76, HEL.z + 0.23, BX + HEL.x + 0.02, HEL.alto, HEL.z + 0.03, 40];   // (r2) más cerca: el celular ≥ 60 % del ancho
const KP = CK.KP || [BX + 0.1, 1.05, 2.7, BX - 0.1, 0.9, -0.3, 56];
const KPI = CK.KPI || [BX + 0.05, 1.05, 2.15, BX, 1.02, 0, 46];
const KPI2 = CK.KPI2 || [BX - 0.2, 1.15, 2.3, BX - 0.25, 0.85, 0.0, 48];
const KPM = CK.KPM || [BX + 0.35, 1.05, 2.2, BX + 0.12, 0.7, 0.1, 50];
const K5 = CK.K5 || [-0.3, 1.55, 2.7, 0.45, 1.15, -1.4, 56];
const KQ1C = CK.KQ1C || [-0.15, 1.45, 1.6, -0.15, 1.35, -0.7, 52];
const KQ5 = CK.KQ5 || [-0.05, 1.42, 2.2, 0.08, 1.25, -0.75, 56];
const KC = CK.KC || [BX + 0.02, 1.12, 2.1, BX, 0.95, 0, 46];
const off = (k, d) => k.map((v, i) => v + (d[i] ?? 0));
const PLANOS = [
  ["P1", 0, [[0, ...K0], [T.p1b, ...off(K0, [0, -0.02, -0.25, 0, 0, 0, 0])]]],
  ["P1b", T.p1b, [[T.p1b, ...KVERO], [T.p2, ...off(KVERO, [0, 0, -0.08, 0, 0, 0, -1])]]],
  ["P2", T.p2, [[T.p2, -0.3, 1.42, 2.2, -0.45, 1.32, -0.9, 58], [T.p2f, -0.35, 1.45, 1.9, -0.55, 1.36, -1.0, 56]]],
  ["P2f", T.p2f, "ficha"],
  ["P2t", r2(T.alegre - 0.05), [[r2(T.alegre - 0.05), ...KTOTO], [T.p2b, ...off(KTOTO, [0, 0, -0.06, 0, 0, 0, -1])]]],
  ["P2b", T.p2b, [[T.p2b, ...KB], [T.p3, ...off(KB, [0, 0, -0.1, 0, 0, 0, -1])]]],
  ["P3", T.p3, [[T.p3, ...KP_CEL], [T.atiende, ...off(KP_CEL, [0, 0.04, 0.06, 0, 0.02, 0, 1])], [r2(T.atiende + 0.25), BX - 0.9, 1.45, 2.4, BX - 0.25, 0.8, 0, 52], [r2(T.i5 + 0.3), ...KP], [T.p3b, ...off(KP, [0, 0, -0.15, 0, 0, 0, -1])]]],
  ["P3b", T.p3b, [[T.p3b, ...KBT], [T.p3c, ...off(KBT, [0, 0, -0.08, 0, 0, 0, -1])]]],
  ["P3c", T.p3c, [[T.p3c, ...KPI], [T.p4, ...off(KPI, [0, 0, -0.08, 0, 0, 0, -1])]]],
  ["P4", T.p4, "ficha2"],
  ["P4f", T.p4f, "fedeCara"],
  ["P4b", T.p4b, [[T.p4b, ...KPM], [T.p5, ...off(KPM, [0, 0, -0.06, 0, 0, 0, -1])]]],
  ["P5", T.p5, [[T.p5, ...K5], [P1, ...off(K5, [0, 0, -0.3, 0, 0, 0, -1])]]],
  // ---- parte 2 ----
  ["Q1", P2, [[P2, ...K0], [T.q1b, ...off(K0, [0, -0.02, -0.2, 0, 0, 0, 0])]]],
  ["Q1b", T.q1b, [[T.q1b, ...KVERO], [T.q1c, ...off(KVERO, [0, 0, -0.06, 0, 0, 0, -1])]]],
  ["Q1c", T.q1c, [[T.q1c, ...KQ1C], [T.q2, ...off(KQ1C, [0, 0, -0.15, 0, 0, 0, -1])]]],
  ["Q2", T.q2, null],
  ["Q3", T.q3, null],
  ["Q3i", T.q3i, null],
  ["Q3v", T.q3v, "vero"],
  ["Q4", T.q4, [[T.q4, ...KP_CEL], [r2(T.mira - 0.1), ...off(KP_CEL, [0, 0.04, 0.06, 0, 0.02, 0, 1])], [r2(T.daVuelta - 0.1), ...KPI2], [T.q5, ...off(KPI2, [0, 0, -0.12, 0, 0, 0, -1])]]],
  ["Q5", T.q5, [[T.q5, ...KQ5], [T.c, ...off(KQ5, [0, 0, -0.2, 0, 0, 0, 0])]]],
  ["C", T.c, [[T.c, ...KC], [DUR, ...off(KC, [0, 0, -0.1, 0, 0, 0, 0])]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.3) { console.error(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s), se saca`); PLANOS.splice(i, 1); } }
// las cámaras calculadas (siguen a la ficha o a una cara): se ponen después de las poses
const ejes = (per) => { per.raiz.updateMatrixWorld(true); const g = per.raiz.rotation.y; return { f: V3(Math.sin(g), 0, Math.cos(g)), d: V3(-Math.cos(g), 0, Math.sin(g)), cab: per.cabeza.localToWorld(V3(0, 0.3, 0)) }; };
const CAMF = {
  // la ficha de frente (la cámara en el eje de la ficha, donde están los ojos de Fede: su cabeza se oculta en este plano);
  // push-in a "Alergias:"
  ficha: (t) => { FICHA.updateMatrixWorld(true); const u = eio(sg(t, T.p2f, T.alegre - 0.1)); const x0 = lerp(-0.04, -0.058, u), y0 = lerp(0.01, -0.03, u); const c = FICHA.localToWorld(V3(x0, y0, lerp(0.215, 0.2, u))), o = FICHA.localToWorld(V3(x0, y0, 0)); return [c.x, c.y, c.z, o.x, o.y, o.z, 50]; },   // (r1) la mitad izquierda: el aro de mate queda afuera hasta P4
  // el aro de mate: más cerca, sobre la mancha
  ficha2: (t) => { FICHA.updateMatrixWorld(true); const u = eio(sg(t, T.p4, T.p4f)); const x0 = lerp(0.015, 0.035, u), y0 = lerp(-0.035, -0.04, u); const c = FICHA.localToWorld(V3(x0, y0, lerp(0.265, 0.21, u))), o = FICHA.localToWorld(V3(x0, y0, 0)); return [c.x, c.y, c.z, o.x, o.y, o.z, 44]; },   // (r2) la ficha a sangre (sin franja vacía)
  // de frente a Fede (la ficha de espaldas abajo): "Hay una mancha de mate."
  fedeCara: (t) => { const { f, d, cab } = ejes(fede); const u = sg(t, T.p4f, T.p4b); const c = cab.clone().addScaledVector(f, lerp(2.4, 2.25, u)).addScaledVector(d, -0.12).add(V3(0, -0.12, 0)); const o = cab.clone().add(V3(0, -0.05, 0)); return [c.x, c.y, c.z, o.x, o.y, o.z, 40]; },   // (r2) más aire arriba: la burbuja va sobre la cabeza
  // Vero con el celular: la receta a la vista y la cara arriba
  vero: (t) => { const { f, cab } = ejes(vero); celV.updateMatrixWorld(true); const cp = celV.getWorldPosition(new THREE.Vector3()); const u = sg(t, T.q3v, T.q4); const o = cab.clone().lerp(cp, 0.5); const o2 = o.clone().add(V3(0, 0.12, 0)); const c = o.clone().addScaledVector(f, lerp(2.0, 1.9, u)).add(V3(0, 0.08, 0)); return [c.x, c.y, c.z, o2.x, o2.y, o2.z, 44]; },   // (r2) más aire arriba
};

// =====================================================================================================
// POSES
// =====================================================================================================
// la ficha en las dos manos de alguien, de cara a él (leyendo)
function fichaEnManos(per, inclina = 0.35) { const a = manoMundo(per, "I", _a), b = manoMundo(per, "D", _b); FICHA.position.copy(a).add(b).multiplyScalar(0.5); per.cuerpo.getWorldQuaternion(_q); FICHA.quaternion.copy(_q); FICHA.rotateY(Math.PI); FICHA.rotateX(inclina); FICHA.translateY(-0.105); }   // agarrada de las esquinas de arriba: las manos no tapan los renglones
// Fede · P1 la pregunta; P2 recibe la ficha y la lee; P4 la mancha; P5 la deja; parte 2 con el celular
const LEER = { manoI: [0.1, 0.36, 0.38], manoD: [-0.1, 0.36, 0.38], codoI: [0.8, -0.6, -0.2], codoD: [-0.8, -0.6, -0.2] };
function poseFede(t) {
  const pa = planoActual;
  if (t < P1) {
    const p = poseEn(t, [
      [0, { x: FEDE_P.x, z: FEDE_P.z, giro: FEDE_G, ...aC(0.15, 0.08), ...CARA.neutra, manoI: [0.16, 0.3, 0.3], manoD: [-0.16, 0.3, 0.3] }],
      [T.f1 - 0.15, { ...aC(0.3, 0.12), manoD: [-0.2, 0.3, 0.3], codoD: null }, 0.3],
      [T.v2, { ...aC(0.45, 0.0), ...CARA.neutra, cejas: { alto: 0.25, ang: 0.1 } }, 0.25],
      [T.vac, { ...aC(0.6, 0.22), ...SECO }, 0.2],
      [r2(T.p2 + 0.15), { giro: -0.3, ...aC(-0.5, 0.05), ...CARA.neutra }, 0.3],   // mira a Bruno por encima del hombro
      [r2(T.da + 0.2), { giro: FEDE_G, ...aC(0.05, 0.12), ...LEE, ...LEER }, 0.35],   // la lee
      [T.alegre, { ...aC(0.0, 0.1, -0.08), ...LEE, cejas: { alto: 0.3, ang: 0.35 } }, 0.2],
      [r2(T.b4 - 0.1), { giro: -0.25, ...aC(-0.45, 0.05), ...CARA.neutra, cejas: { alto: 0.35, ang: 0.2 } }, 0.25],   // mira a Bruno
      [T.p3b, { giro: FEDE_G, ...aC(0.05, 0.12), ...LEE, ...LEER }, 0.3],
      [T.p4, { ...aC(0.0, 0.14), ...LEE, ojos: { abiertos: 0.5, y: -0.2 }, ...LEER }, 0.1],
      [r2(T.p4f + 0.25), { ...aC(0.0, 0.05), ...CARA.incredula, ojos: { abiertos: 0.75, tension: 0.1 }, manoI: [0.15, 0.32, 0.33], manoD: [-0.15, 0.32, 0.33] }, 0.25],
      [T.p5, { ...aC(0.3, 0.15), ...CARA.resignado, ojos: { abiertos: 0.55, tension: 0.5 }, manoI: [0.2, 0.3, 0.38], manoD: [-0.05, 0.3, 0.4] }, 0.35],
      [r2(T.f9 + LEN.f9), { ...aC(0.45, 0.05), ...CARA.resignado, ojos: { abiertos: 0.6, tension: 0.5 } }, 0.3],
    ]);
    // recibe la ficha con la derecha, del lado de Bruno (Bruno ya está puesto)
    if (t >= T.da - 0.4 && t < T.da + 0.3) { const m = manoMundo(bruno, "D", _a).clone(); manoA(fede, p, "D", m, Math.sin(sg(t, T.da - 0.4, T.da + 0.3) * Math.PI) * 0.9, [-0.9, -0.3, -0.3]); }
    // la deja sobre la mesa (P5)
    if (t >= T.deja && t < T.deja + 0.6) { const k = Math.sin(sg(t, T.deja, T.deja + 0.6) * Math.PI); manoA(fede, p, "I", V3(-0.2, MESA.alto + 0.03, -0.66), k * 0.9, [0.9, -0.4, -0.2]); manoA(fede, p, "D", V3(-0.38, MESA.alto + 0.03, -0.66), k * 0.9, [-0.9, -0.4, -0.2]); }
    if (pa === "P2f" || pa === "P4") { p.manoI = [0.1, 0.58, 0.38]; p.manoD = [-0.1, 0.58, 0.38]; }   // (r1) en los planos de la ficha (Fede oculto) la ficha sube: no toca la mesa
    p.t = t;
    bocaVoz(p, t, T.f1, ENV.f1, 0.55); bocaVoz(p, t, T.f3, ENV.f3, 0.5); bocaVoz(p, t, T.f8, ENV.f8, 0.5); bocaVoz(p, t, T.f9, ENV.f9, 0.5);
    return p;
  }
  // parte 2: el celular en la derecha, lo mira; "Al pollo." mirando el celular; "Bruno. Pollo no." sin levantar la vista
  const p = poseEn(t, [
    [0, { x: FEDE_P.x, z: FEDE_P.z, giro: FEDE_G, ...aC(0.2, 0.1), ...CARA.neutra, manoI: [0.16, 0.3, 0.3], manoD: [-0.12, 0.44, 0.34], codoD: [-0.8, -0.6, -0.2] }],
    [T.f1b, { ...aC(0.3, 0.1) }, 0.2],
    [T.v11, { ...aC(0.45, 0.0), cejas: { alto: 0.2, ang: 0.0 } }, 0.25],
    [r2(T.f12 - 0.15), { ...aC(0.05, 0.45), ...MEDIA }, 0.15],
    [r2(T.f12 + LEN.f12 + 0.1), { ...aC(0.4, 0.15), ...MEDIA }, 0.3],
    [T.q5, { ...aC(0.0, 0.48), ...CARA.neutra, ojos: { abiertos: 0.8 } }, 0.2],
    [T.pollo, { ...aC(0.0, 0.45), ...SECO, cejas: { alto: 0.15, ang: 0.0 } }, 0.15],
  ]);
  p.t = t; bocaVoz(p, t, T.f1b, ENV.f1, 0.55); bocaVoz(p, t, T.f12, ENV.f12, 0.55); bocaVoz(p, t, T.f13, ENV.f13, 0.55); bocaVoz(p, t, T.f15, ENV.f15, 0.5);
  return p;
}
// Vero: al lado de la mesa, la mano en el lomo de Toto; Q3v con su celular
function poseVero(t) {
  const pa = planoActual;
  if (pa === "Q3v") {
    const p = poseEn(t, [[0, { x: VERO_P.x, z: VERO_P.z, giro: -0.45, ...aC(0.0, 0.42), ...CARA.sorpresa, manoI: [0.08, 0.24, 0.34], manoD: [-0.08, 0.24, 0.34], codoI: [0.6, -0.8, -0.3], codoD: [-0.6, -0.8, -0.3] }],
      [T.v14, { ...aC(0.0, 0.3), ...FELIZ, cejas: { alto: 0.6, ang: 0.0, asim: 0 } }, 0.15]]);
    p.t = t; bocaVoz(p, t, T.v14, ENV.v14, 0.6); return p;
  }
  const p = poseEn(t, [
    [0, { x: VERO_P.x, z: VERO_P.z, giro: VERO_G, ...aC(-0.35, 0.1), ...BUENA, ...BRAZOS.costado }],
    [r2(T.f1 + 0.3), { ...aC(-0.55, 0.0), ...BUENA, cejas: { alto: 0.3, ang: 0.0 } }, 0.25],
    [T.v2, { ...aC(-0.45, 0.0, -0.06), ...CARA.sonrisa, cejas: { alto: 0.55, ang: 0.0 } }, 0.15],
    [T.p2, { ...aC(-0.3, 0.05), ...BUENA }, 0.3],
    // parte 2
    [T.v11, { ...aC(-0.45, 0.0, -0.06), ...CARA.sonrisa, cejas: { alto: 0.55, ang: 0.0 } }, 0.1],
    [r2(T.f12 + 0.1), { ...aC(-0.5, 0.0), ...CARA.sorpresa, boca: { sonrisa: 0.3, abierta: 0.45, ancho: 0.85 } }, 0.15],
    [r2(T.f12 + 0.7), { ...aC(-0.5, 0.12), ...FELIZ, cejas: { alto: 0.5, ang: 0.0 } }, 0.3],
    [T.q5, { ...aC(-0.4, 0.15), ...BUENA, cejas: { alto: 0.3, ang: 0.0 } }, 0.3],
    [T.guarda, { ...aC(-0.35, 0.2), ...FELIZ }, 0.3],
  ]);
  if (pa === "P1b" || pa === "Q1b") p.giro = -0.3;   // (r2) en el contraplano, de 3/4 a cámara (la cámara está a la derecha de Toto)
  // la derecha en el lomo de Toto
  toto.torso.updateMatrixWorld(true); manoA(vero, p, "D", toto.torso.localToWorld(V3(0.0, 0.12, -0.05)), 1, [-0.8, -0.6, 0.1]);
  p.t = t; bocaVoz(p, t, T.v2, ENV.v2, 0.6); bocaVoz(p, t, T.v11, ENV.v11, 0.6); return p;
}
// Bruno: entra con la ficha y el inalámbrico (P2), "Eso lo sabe Inés.", marca, llama (P3b); Q5 la bolsita
function poseBruno(t) {
  if (t < P1) {
    const u = sg(t, T.p1b - 0.1, T.da - 0.15);
    const pts = [V3(BRUNO_PUERTA.x + 0.2, 0, BRUNO_PUERTA.z), V3(0.4, 0, -1.6), V3(BRUNO_P.x, 0, BRUNO_P.z)];
    const cu = new THREE.CatmullRomCurve3(pts); const pos = cu.getPointAt(eio(u)), tg = cu.getTangentAt(Math.min(0.999, eio(u)));
    const anda = u > 0.01 && u < 0.99;
    const gFede = 0.75;   // entre Fede y la cámara
    const p = poseEn(t, [
      [0, { ...aC(0.0, 0.05), ...CARA.neutra, manoI: [0.16, 0.36, 0.3], manoD: [-0.2, 0.4, 0.3], codoI: [0.8, -0.6, -0.2], codoD: [-0.8, -0.6, -0.2] }],
      [r2(T.da - 0.35), { ...aC(0.0, 0.15), manoI: [0.16, 0.36, 0.3], manoD: [-0.16, 0.42, 0.42] }, 0.3],
      [r2(T.da + 0.3), { ...aC(-0.2, 0.15), ...CARA.neutra, manoI: [0.16, 0.36, 0.3], manoD: [-0.2, 0.12, 0.2], codoD: null }, 0.3],
      [T.b4, { ...aC(0.1, 0.0, 0.12), ...CARA.sonrisa, cejas: { alto: 0.6, ang: 0.0 }, manoI: [0.28, 0.42, 0.28], manoD: [-0.3, 0.42, 0.25], codoI: [0.9, -0.2, -0.3], codoD: [-0.9, -0.2, -0.3] }, 0.2],   // se encoge de hombros (el teléfono en la izquierda)
      [r2(T.b4 + LEN.b4 - 0.1), { ...aC(0.05, 0.35), ...CARA.neutra, manoI: [0.06, 0.4, 0.3], manoD: [-0.04, 0.42, 0.33], codoI: [0.7, -0.6, -0.2], codoD: [-0.7, -0.6, -0.2], dedoD: 1 }, 0.2],   // marca
      [T.p3b, { ...aC(0.0, 0.05), ...CARA.sorpresa, cejas: { alto: 0.7, ang: 0.3 }, boca: { sonrisa: 0.2, abierta: 0.3, ancho: 0.9 }, dedoD: 0 }, 0.15],
      [T.p4, { ...aC(0.4, 0.1), ...CARA.neutra }, 0.3],
    ]);
    Object.assign(p, { x: pos.x, z: pos.z, giro: anda ? Math.atan2(tg.x, tg.z) : lerp(Math.atan2(tg.x, tg.z), gFede, sg(t, T.da - 0.3, T.da)), paso: anda ? 1 : 0, inclina: (p.inclina ?? 0) + (t >= T.p3b && t < T.p4 ? 0.12 : 0) });
    // P3b: el inalámbrico en la oreja derecha y la izquierda tapando la otra oreja (gritando por el viento)
    if (t >= T.p3b - 0.1 && t < T.p4) { Object.assign(p, { manoI: [0.3, 0.2, -0.02], codoI: [1, 0, -0.3] }); alOido(bruno, p, TEL, 1, -0.1); }   // la otra mano en la cintura
    p.t = t; bocaVoz(p, t, T.b4, ENV.b4, 0.6); bocaVoz(p, t, T.b6, ENV.b6, 0.7); return p;
  }
  // Q5: detrás de la mesa, la bolsita en la izquierda; le acerca un premio a Toto y lo guarda
  const gT = dirGiro(BRUNO_Q5.x, BRUNO_Q5.z, TOTO_P.x, TOTO_P.z);
  const p = poseEn(t, [
    [0, { x: BRUNO_Q5.x, z: BRUNO_Q5.z, giro: gT + 0.25, ...aC(-0.1, 0.3), ...BUENA, manoI: [0.12, 0.3, 0.32], manoD: [-0.12, 0.2, 0.3], codoI: [0.8, -0.6, -0.2], codoD: [-0.8, -0.6, -0.2] }],
    [T.congela, { ...aC(-0.35, 0.05), ...CARA.sorpresa, cejas: { alto: 0.7, ang: 0.3 }, boca: { sonrisa: 0, abierta: 0.15, ancho: 0.8 } }, 0.12],
    [r2(T.pollo + 0.2), { ...aC(-0.3, 0.1), ...CARA.resignado, ojos: { abiertos: 0.7, tension: 0.3 } }, 0.25],
  ]);
  // la derecha: el premio estirado hacia Toto (en el espacio del cuerpo: abajo de la cara), se congela, vuelve a la bolsita
  // (r1) simple: estira el premio hacia Toto, se congela con "¡Pollo", y lo vuelve a la bolsita
  const base = [-0.12, 0.2, 0.3], ext = [0.02, 0.34, 0.6], bol = [0.06, 0.22, 0.36];
  const k1 = eio(sg(t, T.acerca, T.acerca + 0.4)), k2 = eio(sg(t, T.guarda - 0.45, T.guarda));
  if (t >= T.acerca) { p.manoD = base.map((v, i) => lerp(lerp(v, ext[i], k1), bol[i], k2)); p.codoD = [-0.7, -0.6, 0.1]; }
  p.t = t; return p;
}
// Inés en la reposera
const sentadaI = { x: INES_B.x, y: INES_B.y, z: INES_B.z, giro: 0, sentado: 1, inclina: -0.12 };
function poseInes(t) {
  const pa = planoActual;
  if (pa === "C") {
    const p = poseEn(t, [[0, { ...sentadaI, ...aC(0.0, 0.03), ...CARA.sonrisa, manoI: [0.16, 0.4, 0.32], manoD: [-0.22, 0.12, 0.33], codoI: [0.8, -0.6, -0.2] }], [r2(T.i16 + 1.4), { ...aC(0.06, 0.0, 0.06), ...BUENA }, 0.6]]);
    p.t = t; bocaVoz(p, t, T.i16, ENV.i16, 0.55); return p;
  }
  if (t < P1) {
    const p = poseEn(t, [
      [0, { ...sentadaI, ...aC(-0.15, 0.25), ...CARA.neutra, manoI: [0.18, 0.32, 0.3], manoD: [-0.22, 0.12, 0.33], codoI: [0.8, -0.6, -0.2] }],
      [T.i5, { ...aC(0.0, 0.0, 0.08), ...CARA.feliz, cejas: { alto: 0.7, ang: 0.0 } }, 0.15],
      [T.p3c, { ...aC(0.0, -0.05, -0.05), ...FELIZ, manoI: [0.32, 0.6, 0.26], codoI: [0.9, -0.2, -0.2] }, 0.2],   // señala al aire con el mate
      [r2(T.p4 + 0.2), { manoI: [0.24, 0.3, 0.32] }, 0.2],   // (r1) baja el mate fuera de cuadro (en P4b no arranca con la bombilla en la cara)
      [T.p4b, { ...aC(0.35, 0.3, 0.05), ...BUENA, inclina: 0.1, ladea: 0.12, manoD: [-0.2, 0.14, 0.34] }, 0.2],
    ]);
    // P3: el celular de la heladerita a la oreja; P3c en la oreja
    if (pa === "P3" || pa === "P3c") {
      const u = eio(sg(t, T.atiende, T.atiende + 0.4));
      if (u > 0) { inesP.poner(p); celEnMano(); const q1 = celI.quaternion.clone(), p1 = celI.position.clone(); celHel(); celI.position.lerp(p1, u); celI.position.y += Math.sin(u * Math.PI) * 0.08; celI.quaternion.slerp(q1, u); celI.scale.setScalar(lerp(1.45, 1.8, u)); celI.updateMatrixWorld(true); manoA(inesP, p, "D", celI.localToWorld(V3(0, -0.075, -0.02)), 1, [-0.9, -0.45, -0.2]); }   // (r3) la mano agarra la parte de abajo: la pantalla queda a la vista
      else { celHel(t); celI.updateMatrixWorld(true); manoA(inesP, p, "D", celI.localToWorld(V3(0, -0.02, 0.05)), sg(t, T.atiende - 0.35, T.atiende), [-0.9, -0.45, -0.2]); }
    }
    // P4b: baja el mate a la arena
    if (pa === "P4b") manoA(inesP, p, "I", MATE_ARENA.clone().add(V3(0, 0.11, 0)), sg(t, T.p4b, T.apoya + 0.5));   // (r3) lineal desde el corte, sin cambiar el codo (antes saltaba del pecho a la rodilla)
    p.t = t; bocaVoz(p, t, T.i5, ENV.i5, 0.7); bocaVoz(p, t, T.i7, ENV.i7, 0.7); return p;
  }
  // Q4: el celular se ilumina en la heladerita; lo mira, sonríe, lo da vuelta y toma mate
  const p = poseEn(t, [
    [0, { ...sentadaI, ...aC(0.1, 0.05), ...BUENA, manoI: [0.18, 0.32, 0.3], manoD: [-0.22, 0.12, 0.33], codoI: [0.8, -0.6, -0.2] }],
    [T.mira, { ...aC(-0.42, 0.45), ladea: -0.1, ...CARA.neutra, cejas: { alto: 0.35, ang: 0.0 } }, 0.25],
    [r2(T.mira + 0.35), { ...aC(-0.42, 0.45), ...FELIZ }, 0.2],
    [r2(T.daVuelta + 0.45), { ...aC(0.0, 0.0), ...BUENA, manoI: [0.17, 0.36, 0.32] }, 0.35],
  ]);
  const k = Math.sin(sg(t, T.daVuelta - 0.3, T.daVuelta + 0.5) * Math.PI); celHel(); celI.updateMatrixWorld(true);
  if (k > 0) manoA(inesP, p, "D", celI.getWorldPosition(new THREE.Vector3()).add(V3(0, 0.05, 0)), k, [-0.9, -0.45, -0.2]);
  p.t = t; return p;
}
// (r3) el celular de Inés en altavoz: parado delante de la cara, a su derecha, la pantalla a cámara (se lee como teléfono)
function celEnMano() { inesP.raiz.updateMatrixWorld(true); celI.position.copy(inesP.cabeza.localToWorld(V3(-0.26, 0.12, 0.3))); inesP.cuerpo.getWorldQuaternion(_qh); celI.quaternion.copy(_qh); celI.rotateY(0.25); celI.rotateX(-0.1); celI.scale.setScalar(1.8); }
// el celular de Inés acostado en la heladerita (vibra si suena; en Q4 se da vuelta)
function celHel(t = -1) {
  celI.position.copy(CEL_HEL); celI.quaternion.setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0, "YXZ")); celI.scale.setScalar(1.45);
  if (t >= 0 && t < T.atiende) { celI.position.x += Math.sin(t * 90) * 0.004; celI.rotateZ(Math.sin(t * 70) * 0.03); }
  if (t < 0 && planoActual === "Q4") { const u = eio(sg(gT, T.daVuelta, T.daVuelta + 0.35)); celI.position.y += Math.sin(u * Math.PI) * 0.06; celI.rotateY(u * Math.PI); celI.position.y += u * 0.002; }
}
let gT = 0;
// Toto: sentado en la mesa, contento, el hocico hinchado
function poseToto(t) {
  const pa = planoActual;
  const base = { x: TOTO_P.x, y: TOTO_P.y, z: TOTO_P.z, giro: 0.05, sentado: 1, cola: 0.8, orejas: 0.9, cejas: 0.4, jadeo: 0.5 };
  if (t < P1) {
    const c = poseEn(t, [
      [0, { cab: [-0.3, -0.05, 0.1] }], [T.v2 - 0.1, { cab: [0.35, -0.05, 0.12] }, 0.25], [T.p2, { cab: [-0.3, -0.1, 0.1] }, 0.3],
      [T.alegre, { cab: [-0.2, -0.05, 0.5] }, 0.15], [r2(T.alegre + 0.75), { cab: [-0.25, -0.05, 0.2] }, 0.3],
      [T.ladra, { cab: [-0.05, -0.3, 0.1] }, 0.1],
    ]);
    const lad = t >= T.ladra && t < T.ladra + 0.5 ? Math.sin(sg(t, T.ladra, T.ladra + 0.5) * Math.PI * 2) : 0, boca = t >= T.ladra - 0.04 && t < T.ladra + 0.6;
    return { ...base, cola: pa === "P5" ? 1 : 0.8, jadeo: boca ? 1 : 0.15, cabeza: { giro: c.cab[0], asiente: c.cab[1] - 0.1 * lad, ladea: c.cab[2] }, t };
  }
  const c = poseEn(t, [
    [0, { cab: [-0.3, -0.05, 0.1], or: 0.9, ce: 0.4 }], [T.v11, { cab: [0.35, -0.05, 0.12] }, 0.2], [r2(T.f12 + 0.1), { cab: [-0.3, -0.05, 0.15] }, 0.2],
    [T.q5, { cab: [0.15, 0.05, 0.05], or: 1, ce: 0.6 }, 0.2], [T.acerca, { cab: [0.3, 0.4, 0.05] }, 0.25],   // (r2) mira el premio (abajo, adelante), lejos de la cara de Bruno
    [r2(T.pollo + 0.1), { cab: [-0.75, -0.12, -0.2], or: 0.05, ce: -0.9 }, 0.3],   // (r2) ofendido: se da vuelta hacia el otro lado, orejas atrás
  ]);
  return { ...base, orejas: c.or ?? 0.9, cejas: c.ce ?? 0.4, cola: t >= T.guarda - 0.2 ? 0.1 : 0.8, jadeo: 0, cabeza: { giro: c.cab[0], asiente: c.cab[1], ladea: c.cab[2] }, t };
}

// =====================================================================================================
// RENDER
// =====================================================================================================
const PLAYA_PL = /^P3$|^P3c|^P4b|^Q4|^C$/;
function luces(pa) {
  const playa = PLAYA_PL.test(pa);
  if (playa) {
    scene.background.set(CIELO);
    cielo.color.set(0xe8f2f6); cielo.groundColor.set(0xd8c9a0); cielo.intensity = 1.7; relleno.intensity = 0.7; sol.intensity = 1.9; sol.color.set(0xfff1dc);
    sol.position.set(BX + 2.0, 6.0, 3.0); sol.target.position.set(BX, 0.5, 0);
  } else {
    scene.background.set(0x0b1220);
    cielo.color.set(0xf8faf8); cielo.groundColor.set(0x8a8a80); cielo.intensity = 1.85; relleno.intensity = 0.75; sol.intensity = 1.35; sol.color.set(0xf6f8ff);
    sol.position.set(1.2, 6.5, 1.7); sol.target.position.set(0, 0.5, -0.8);
  }
  sol.target.updateMatrixWorld();
}
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  gT = t;
  const p2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual;
  luces(pa);
  dibujarInterfaz(t);
  const playa = PLAYA_PL.test(pa);
  const cons = !playa && pl[2] !== null;
  const vis = {
    fede: cons, vero: cons && pa !== "Q5", bruno: cons && ((!p2 && t >= T.p1b) || pa === "Q5"),
    ines: playa, sala: cons, toto: cons,
  };
  fede.raiz.visible = vis.fede; vero.raiz.visible = vis.vero; bruno.raiz.visible = vis.bruno; inesP.raiz.visible = vis.ines;
  for (const s of SALA) s.raiz.visible = vis.sala; TRANS.visible = vis.sala; coco.raiz.visible = vis.sala; toto.raiz.visible = vis.toto;
  for (const c of CARTEL) c.visible = false;   // (r1) salía cortado o fantasma debajo del chip
  // los objetos de mano
  FICHA.visible = cons && !p2 && t >= T.p1b; TEL.visible = cons && !p2 && t >= T.p1b; celF.visible = cons && p2; celV.visible = pa === "Q3v";
  celI.visible = playa; MATE.visible = playa; BOLSA.visible = pa === "Q5"; PREMIO.visible = pa === "Q5" && t >= T.acerca - 0.3 && t < T.guarda + 0.05;
  LENTES_ARRIBA.visible = false; for (const o of LENTES_I) { if (!o.userData.s0) o.userData.s0 = o.scale.clone(); if (pa === "C") o.scale.setScalar(1e-4); else o.scale.copy(o.userData.s0); }   // (ojoLejano pisa .visible: se achican)
  // el viento: el ala del sombrero y los gajos de la sombrilla (fuerte en la parte 1, suave en la 2)
  const vto = !p2 ? 1 : 0.3;
  ALA.rotation.x = -vto * (0.1 + 0.07 * Math.sin(t * 13) + 0.04 * Math.sin(t * 29 + 1)) - (pa === "P3" && t > T.atiende && t < T.p3b ? 0.12 * sg(t, T.atiende, T.i5) : 0);
  ALA.rotation.z = vto * 0.04 * Math.sin(t * 9 + 0.5);
  SOMB_GAJOS.forEach((g, i) => { g.rotation.z = vto * 0.04 * Math.sin(t * 11 + i * 1.3); g.rotation.x = vto * 0.03 * Math.sin(t * 8 + i * 0.7); });
  ESPUMA.forEach((e, i) => { e.position.z = e.userData.z0 + 0.25 * Math.sin(t * 0.9 + i * 1.7); });
  // ---- poses ----
  if (vis.toto) { toto.poner(poseToto(t)); toto.panuelo.visible = false; toto.curita.visible = false; toto.raiz.updateMatrixWorld(true); }
  if (vis.bruno) bruno.poner(poseBruno(t));
  if (vis.fede) fede.poner(poseFede(t));
  if (pa === "P2f" || pa === "P4") fede.raiz.visible = false;   // los planos de la ficha de frente: la cámara está donde están los ojos de Fede if (window.__oc) { for (const n of window.__oc.split(",")) ({ fede, bruno, vero, toto: toto, ines: inesP })[n].raiz.visible = false; }
  if (vis.vero) vero.poner(poseVero(t));
  if (vis.ines) inesP.poner(poseInes(t));
  // la ficha: en la mano de Bruno, después en las de Fede (leyendo), después sobre la mesa
  if (FICHA.visible) {
    if (t < T.da) { enMano(FICHA, bruno, "D", -0.2, 0.02); FICHA.rotateY(Math.PI / 2); FICHA.translateY(0.08); }
    else if (t < T.deja + 0.3) { fichaEnManos(fede, t >= T.p4f && t < T.p5 ? 0.15 : 0.35); }
    else { const u = eio(sg(t, T.deja + 0.3, T.deja + 0.5)); FICHA.position.set(-0.29, MESA.alto + 0.012, -0.64); FICHA.quaternion.setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0.3)); }
  }
  // el inalámbrico de Bruno: en la izquierda; en la oreja en P3b (lo pone alOido)
  if (TEL.visible && !(t >= T.p3b - 0.1 && t < T.p4)) { enMano(TEL, bruno, "I", 0.6, 0.08); }
  // el celular de Fede (parte 2) en la derecha, la pantalla hacia él
  if (celF.visible) { enMano(celF, fede, "D", 0.9, 0.06); }
  if (celV.visible) { vero.cuerpo.getWorldQuaternion(_q); const a = manoMundo(vero, "I", _a), b = manoMundo(vero, "D", _b); celV.position.copy(a).add(b).multiplyScalar(0.5).add(V3(0, 0.12, 0)); celV.quaternion.copy(_q); celV.rotateX(-0.25); const vib = t >= T.vibra2 && t < T.vibra2 + 0.4 ? Math.sin(t * 90) * 0.004 : 0; celV.position.x += vib; }
  // el mate (playa): en la mano izquierda de Inés, o en la arena después de P4b
  if (MATE.visible) {
    const m = manoMundo(inesP, "I", _a); MATE.position.copy(m).add(V3(0, -0.07, 0.02)); MATE.rotation.set(0, 0.4, 0);
    if (pa === "P4b") MATE.position.lerp(MATE_ARENA, eio(sg(t, T.apoya + 0.25, T.apoya + 0.5)));   // (r2) se apoya de a poco (sin pop)
  }
  if (playa && !(pa === "P3" && t >= T.atiende) && pa !== "P3c" && pa !== "Q4") celHel(t < P1 ? t : -1);
  if (pa === "P4b" || pa === "C") celHel(-1);
  if (pa === "Q4") celHel();
  if (pa === "Q5") { BOLSA.scale.setScalar(1.9); const m = manoMundo(bruno, "I", _a); BOLSA.position.copy(m).add(V3(0, -0.24, 0.02)); BOLSA.rotation.set(0, Math.atan2(KQ5[0] - BOLSA.position.x, KQ5[2] - BOLSA.position.z), 0); const d = manoMundo(bruno, "D", _b); PREMIO.position.copy(d).add(V3(0, 0.02, 0.03)); }   // (r1) la etiqueta de frente a cámara
  // ---- cámara (después de las poses: algunas siguen a la ficha o a una cara) ----
  if (Array.isArray(pl[2])) ponerCam(catmull(pl[2], t), t);
  else if (typeof pl[2] === "string") ponerCam(CAMF[pl[2]](t), t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  // ---- insertos ----
  const INS = { Q2: INS_HC, Q3: INS_HC, Q3i: INS_V }[pa];
  for (const I of INSERTOS) I.g.visible = I === INS;
  if (INS) {
    ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t); camera.updateMatrixWorld(true);
    const k = sg(t, pl[1], pl[1] + 1.2), kk = halfK();
    INS.g.position.set(INS === INS_V && t >= T.vibra2 && t < T.vibra2 + 0.4 ? Math.sin(t * 90) * 0.004 : 0, 0, -1); INS.g.scale.setScalar(kk * PXK * lerp(1.0, 1.03, eo(k)));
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
  if (pa === "P1") {
    ponerGlobo(GL.sab, 330, 430, 1, null);
    if (t >= 0.6) { const [hx, hy] = objPx(HOC); ponerGlobo(GL.rPic, 790, 1380, ent(0.6), null, 1); ponerGuia(GUIAS[0], 790, 1380 - GL.rPic.userData.H / 2 - 8, hx + 10, hy + 10, eo(sg(t, 0.65, 0.9))); }
    if (t >= 0.9) { const [fx, fy] = objPx(fede.cuerpo, V3(0, 0.5, 0.18)); ponerGlobo(GL.rFede, 290, 1560, ent(0.9), null, 1); ponerGuia(GUIAS[1], 290, 1560 - GL.rFede.userData.H / 2 - 8, fx, fy, eo(sg(t, 0.95, 1.2))); }
    if (t >= T.f1) { const [hx, hy] = coronillaPx(fede); ponerGlobo(GL.f1, hx + 60, Math.max(hy - 100 - GL.f1.userData.H / 2, 580), ent(T.f1), [hx, hy + 6], 2); }
  }
  if (pa === "P1b" && t >= T.v2) hablar(GL.v2, vero, ent(T.v2), 1, -60);
  if ((pa === "P1b" || pa === "P2") && t >= T.vac) ponerGlobo(GL.vac, 540, 1700, ent(T.vac), null, 2);
  if (pa === "P2f" && t >= T.f3) { if (t < T.o) ponerGlobo(GL.f3a, 540, 1770, ent(T.f3), null, 1); else ponerGlobo(GL.f3, 540, 1740, 1, null, 1); }
  if (pa === "P2t") ponerGlobo(GL.f3, 540, 1740, 1, null, 1);
  if (pa === "P2b" && t >= T.b4) hablar(GL.b4, bruno, ent(T.b4), 1, 40);
  if (pa === "P3" && t >= T.atiende) ponerGlobo(GL.playa, 330, 230, ent(T.atiende), null, 1);
  if (pa === "P3" && t >= T.i5) { verGlobo(GL.i5, t >= T.i5 + 0.62 ? 99 : 1); hablar(GL.i5, inesP, ent(T.i5), 2, 0); }
  if (pa === "P3b" && t >= T.b6) hablar(GL.b6, bruno, ent(T.b6), 1, 0);
  if (pa === "P3c" && t >= T.i7) hablar(GL.i7, inesP, ent(T.i7), 1, 0);
  if (pa === "P4f" && t >= T.f8) hablar(GL.f8, fede, ent(T.f8), 1, 0);
  if (pa === "P5") {
    if (t >= T.f9 && t < T.rot[1] - 0.02) hablar(GL.f9, fede, ent(T.f9), 1, 0);   // (r3) se va cuando entra el rótulo de la sala
    ponerGlobo(GL.r1, 300, 1420, ent(T.rot[0]), null, 1);
    if (t >= T.rot[1]) { ponerGlobo(GL.r2, 860, 300, ent(T.rot[1]), null, 1); }   // (r3) el rótulo arriba de la puerta de la sala, sin guía (la guía cruzaba a Vero)
    if (t >= T.ladra) { const [hx, hy] = objPx(toto.cabeza, V3(0, 0.42, 0)); ponerGlobo(GL.guau, hx - 150, hy - 110, ent(T.ladra), [hx, hy - 10], 2); }
  }
  if (pa === "Q1") { ponerGlobo(GL.sab2, 330, 430, 1, null); if (t >= T.f1b) { const [hx, hy] = coronillaPx(fede); ponerGlobo(GL.f1b, hx + 60, Math.max(hy - 100 - GL.f1b.userData.H / 2, 580), ent(T.f1b), [hx, hy + 6], 2); } }
  if (pa === "Q1b" && t >= T.v11) hablar(GL.v11, vero, ent(T.v11), 1, -60);
  if (pa === "Q1c" && t >= T.f12) hablar(GL.f12, fede, ent(T.f12), 1, 0);
  if (pa === "Q2") { if (t >= T.f13 && t < T.desliza + 0.2) ponerGlobo(GL.f13, 540, 150, ent(T.f13), null, 2); else ponerGlobo(GL.rHC, 540, 150, 1, null, 1); if (t >= T.gira - 0.3) ponerGlobo(GL.rEst, 540, 1720, ent(T.gira - 0.3), null, 2); }
  if (pa === "Q3") ponerGlobo(GL.rRec, 540, 150, 1, null, 1);
  if (pa === "Q3i") ponerGlobo(GL.rVero, 540, 150, 1, null, 1);
  if (pa === "Q3v") { if (t >= T.v14) hablar(GL.v14, vero, ent(T.v14), 1, 0); if (t >= T.min) ponerGlobo(GL.min, 540, 1720, ent(T.min), null, 2); }
  if (pa === "Q4" && t >= T.mira) ponerGlobo(GL.vac2, 540, 230, ent(T.mira), null, 1);
  if (pa === "Q5" && t >= T.bolsa) { const [bx, by] = objPx(BOLSA, V3(0.06, 0.2, 0.04)); ponerGlobo(GL.rBolsa, 800, 1560, ent(T.bolsa), null, 1); ponerGuia(GUIAS[1], 800, 1560 - GL.rBolsa.userData.H / 2 - 8, bx, by, eo(sg(t, T.bolsa + 0.05, T.bolsa + 0.3))); }
  if (pa === "Q5" && t >= T.f15) { if (t < T.pollo) hablar(GL.f15a, fede, ent(T.f15), 1, 0); else hablar(GL.f15, fede, 1, 1, 0); }
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice() }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
