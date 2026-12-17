// Capa 3D de vete-guarderia (Three.js r170 local). Base técnica: reels/vete-turno-bano (globos pegados a la cámara en
// píxeles de pantalla, fotos por render target, poses por claves, bocas por envolvente, PLANOS con Catmull-Rom,
// insertos a pantalla completa). renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF,
// Date.now ni azar sin semilla.
// UN lugar: la recepción de Veterinaria Inés (mostrador a lo largo, puerta a la calle a la izquierda, puerta al
// consultorio a la derecha) con la GUARDERÍA al fondo, detrás de una abertura: seis caniles en dos pisos (1-3 arriba,
// 4-6 abajo), cada uno con su pizarrita; arriba, la ventana alta por donde se ven los fuegos.
//   PARTE 1: 24/12 20:10: Walter con Simón, la bolsa y la camita: "Bruno, ¿me lo cuidás? Es una noche nomás." / "¿Hasta
//            cuándo?" / "Hasta el dos." · el cuaderno (LLENO) · "Ese está vacío." / "Es de Coco." / "¿Y Coco?" / "Viene."
//            · "Lleno." · 23:58 el audio de la playa · "¿Me lo guardás para Turismo?" · la tiza: TURISMO · "Reservado." ·
//            00:00, fuegos y los cinco perros aúllan
//   PARTE 2: noviembre, el link · 20/12 el recordatorio y la lista de espera · 24/12: "Nueve. Ya las reservaste." · "¿Y
//            Coco?" / "Avisó." · el panel · 00:00 la reserva de Turismo: "Reservado." · Inés: "Comentá GUARDERÍA…"
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, CARA, BRAZOS, MARCA, PIEL, PELO, poseEn, pegarACamara, crearCelular, crearTablet, crearMate } from "./personajes.js";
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
  const gorro = per === bruno && GORRO.visible;   // (r3) con el gorro, sin cola (partía la punta del gorro)
  ponerGlobo(g, hx + dx, Math.max(cy, H / 2 + 260), s, gorro ? null : [hx, hy + 6], orden);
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
  if (y1 > az) { const y = Math.max(az, y0), c = mesh(new THREE.BoxGeometry(w, y1 - y, 0.2), M.navy, (x0 + x1) / 2, (y + y1) / 2, -0.1); c.castShadow = false; g.add(c); }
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
// EL LUGAR: la recepción (mostrador a lo largo, en primer término a la derecha), la puerta a la calle (pared izquierda), la
// puerta al consultorio (pared derecha) y, al fondo, la abertura a la GUARDERÍA con los seis caniles
// =====================================================================================================
const ZF = -2.2, XL = -2.2, XR = 2.2;                  // la pared del fondo y las laterales
const GX0 = -1.85, GX1 = 0.55, GH = 2.5;              // la abertura a la guardería
const ZG = -3.5;                                       // la pared del fondo de la guardería (la ventana alta)
const PZ0 = -1.75, PZ1 = -0.85;                        // la puerta a la calle (pared izquierda)
const DZ0 = -1.9, DZ1 = -1.1;                          // la puerta al consultorio (pared derecha)
const MOS = { x0: 0.18, x1: 1.6, z: 0.02, d: 0.55, alto: 1.02 };
const CW = 0.66, CX = [-1.29, -0.63, 0.03], ZC = -2.72, CD = 0.6;
const FILA = { arriba: { y: 0.98, h: 0.74 }, abajo: { y: 0.06, h: 0.86 } };
const canil = (n) => { const f = n <= 3 ? FILA.arriba : FILA.abajo; return { x: CX[(n - 1) % 3], y: f.y, h: f.h, z: ZC }; };
const REC = new THREE.Group(); scene.add(REC);
M.reja = mat(0x16243d, 0.45, { metalness: 0.3 }); M.cajon = mat(0xe4e1d3, 0.85); M.bolsa = mat(0xd9c49a, 0.85);
{
  const piso = mesh(new THREE.PlaneGeometry(10, 12), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.85 }), 0, 0, 1.0); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; REC.add(piso);
  // la pared del fondo con la abertura
  { const g = new THREE.Group(); g.position.z = ZF; REC.add(g); pared(g, XL - 0.1, GX0); pared(g, GX0, GX1, GH, HW); pared(g, GX1, XR + 0.1); }
  for (const x of [GX0, GX1]) REC.add(caja(0.1, GH, 0.24, M.navy3, x, GH / 2, ZF - 0.02, 0.012));
  REC.add(caja(GX1 - GX0 + 0.1, 0.1, 0.24, M.navy3, (GX0 + GX1) / 2, GH, ZF - 0.02, 0.012));
  // las laterales (izquierda con la puerta a la calle, derecha con la del consultorio)
  { const g = new THREE.Group(); g.position.x = XL; g.rotation.y = Math.PI / 2; REC.add(g); pared(g, -6, -PZ1); pared(g, -PZ1, -PZ0, 2.2, HW); pared(g, -PZ0, -ZF + 0.01); }
  { const g = new THREE.Group(); g.position.x = XR; g.rotation.y = -Math.PI / 2; REC.add(g); pared(g, ZF - 0.01, DZ0); pared(g, DZ0, DZ1, 2.15, HW); pared(g, DZ1, 6); }
  for (const z of [PZ0, PZ1]) REC.add(caja(0.2, 2.2, 0.08, M.navy3, XL + 0.02, 1.1, z, 0.01));
  REC.add(caja(0.2, 0.08, PZ1 - PZ0 + 0.08, M.navy3, XL + 0.02, 2.2, (PZ0 + PZ1) / 2, 0.01));
  for (const z of [DZ0, DZ1]) REC.add(caja(0.2, 2.15, 0.08, M.navy3, XR - 0.02, 1.075, z, 0.01));
  REC.add(caja(0.2, 0.08, DZ1 - DZ0 + 0.08, M.navy3, XR - 0.02, 2.15, (DZ0 + DZ1) / 2, 0.01));
  // detrás de la puerta del consultorio: azulejo y la mesa de acero asomando
  { const g = new THREE.Group(); g.position.x = XR + 2.2; g.rotation.y = -Math.PI / 2; REC.add(g); pared(g, -4, 1); }
  { const t = new THREE.Group(); t.position.set(XR + 1.2, 0, DZ0 - 0.3); REC.add(t); t.add(caja(0.58, 0.05, 1.0, M.acero, 0, 0.84, 0, 0.02)); t.add(mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.8, 16), M.acero, 0, 0.42, 0)); }
  { const pz = mesh(new THREE.PlaneGeometry(2.4, 3), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.85 }), XR + 1.2, 0.002, (DZ0 + DZ1) / 2); pz.rotation.x = -Math.PI / 2; REC.add(pz); }
  const techo = mesh(new THREE.PlaneGeometry(10, 12), new THREE.MeshBasicMaterial({ color: 0x0b1220 }), 0, HW, 1.0); techo.rotation.x = Math.PI / 2; techo.castShadow = false; REC.add(techo);
  // ---- LA GUARDERÍA (detrás de la abertura): piso, paredes azulejo/navy, la ventana alta del fondo ----
  const pg = mesh(new THREE.PlaneGeometry(GX1 - GX0 + 1, ZF - ZG), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.85 }), (GX0 + GX1) / 2, 0.001, (ZF + ZG) / 2); pg.rotation.x = -Math.PI / 2; pg.castShadow = false; REC.add(pg);
  { const g = new THREE.Group(); g.position.z = ZG; REC.add(g); pared(g, GX0 - 0.6, -1.55); pared(g, -1.55, 0.25, 0, 2.0); pared(g, -1.55, 0.25, 2.78, HW); pared(g, 0.25, GX1 + 0.6); }
  for (const s of [GX0 - 0.05, GX1 + 0.05]) { const g = new THREE.Group(); g.position.x = s; g.rotation.y = s < 0 ? Math.PI / 2 : -Math.PI / 2; REC.add(g); pared(g, s < 0 ? -ZF : ZG - 0.01, s < 0 ? -ZG + 0.01 : ZF); }
  for (const [w, h, x, y] of [[1.9, 0.07, -0.65, 2.0], [1.9, 0.07, -0.65, 2.78], [0.07, 0.85, -1.58, 2.39], [0.07, 0.85, 0.28, 2.39], [0.06, 0.8, -0.65, 2.39]]) REC.add(caja(w, h, 0.08, M.navy3, x, y, ZG + 0.03, 0.01));
  const tg = mesh(new THREE.PlaneGeometry(GX1 - GX0 + 1.2, ZF - ZG), new THREE.MeshBasicMaterial({ color: 0x0b1220 }), (GX0 + GX1) / 2, HW, (ZF + ZG) / 2); tg.rotation.x = Math.PI / 2; REC.add(tg);
  // ---- LOS SEIS CANILES: un mueble de dos pisos (1-3 arriba, 4-6 abajo), laterales y estantes navy, fondo crema; cada uno
  // con su mantita y su cuenco ----
  const x0 = CX[0] - CW / 2, x1 = CX[2] + CW / 2, zb = ZC - CD;
  REC.add(caja(x1 - x0 + 0.06, 1.8, 0.03, M.cr2, (x0 + x1) / 2, 0.9, zb, 0.005));
  for (const f of [FILA.abajo, FILA.arriba]) { REC.add(caja(x1 - x0 + 0.08, 0.05, CD + 0.02, M.navy3, (x0 + x1) / 2, f.y - 0.025, ZC - CD / 2, 0.01)); }
  REC.add(caja(x1 - x0 + 0.08, 0.06, CD + 0.02, M.navy3, (x0 + x1) / 2, FILA.arriba.y + FILA.arriba.h + 0.03, ZC - CD / 2, 0.01));
  for (let i = 0; i <= 3; i++) REC.add(caja(0.045, 1.72, CD, M.navy3, x0 + i * CW, 0.06 + 0.86, ZC - CD / 2, 0.008));
  const mant = [M.g, mat(0xc7655b, 0.95), mat(0x1f3254, 0.95), mat(0xd9d7c9, 0.95), M.gd, mat(0x16243d, 0.95)];
  for (let n = 1; n <= 6; n++) { const c = canil(n); REC.add(caja(CW - 0.14, 0.035, CD - 0.14, mant[n - 1], c.x - 0.02, c.y + 0.018, ZC - CD / 2 - 0.02, 0.015)); const cu = mesh(new THREE.CylinderGeometry(0.06, 0.045, 0.04, 18), M.acero, c.x + CW / 2 - 0.12, c.y + 0.02, ZC - 0.12); REC.add(cu); }
  // ---- EL MOSTRADOR (crema arriba, navy abajo, la franja verde y la huellita del lado de los clientes) ----
  const mo = new THREE.Group(); mo.position.set((MOS.x0 + MOS.x1) / 2, 0, MOS.z); REC.add(mo);
  const W = MOS.x1 - MOS.x0;
  mo.add(caja(W + 0.08, 0.05, MOS.d + 0.08, M.cr, 0, MOS.alto - 0.025, 0, 0.012));
  mo.add(caja(W, MOS.alto - 0.05, MOS.d, M.navy3, 0, (MOS.alto - 0.05) / 2, 0, 0.012));
  mo.add(caja(W - 0.1, 0.05, 0.02, M.g, 0, MOS.alto - 0.2, -MOS.d / 2 - 0.005, 0.01));
  const hT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; huella(x, w / 2, h / 2 + 10, 1.3); });
  { const p = plano(0.26, 0.26, hT, -0.3, 0.5, -MOS.d / 2 - 0.004); p.rotation.y = Math.PI; mo.add(p); }
  // el estante de atrás (frascos de ración y champú) en la pared derecha, y el cartel VETERINARIA INÉS sobre la abertura
  const st = new THREE.Group(); st.position.set(XR - 0.18, 0, -0.4); st.rotation.y = -Math.PI / 2; REC.add(st);
  for (const y of [1.3, 1.75]) st.add(caja(1.0, 0.03, 0.3, M.cr, 0, y, 0, 0.008));
  for (let i = 0; i < 3; i++) for (const y of [1.3, 1.75]) { st.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.18, 18), i % 2 ? M.cr2 : M.navy3, -0.3 + i * 0.3, y + 0.105, 0)); st.add(mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.03, 18), i % 2 ? M.g : M.cr, -0.3 + i * 0.3, y + 0.21, 0)); }
  sombras(REC);
}
fusionar(REC);
// el cartel de la guardería sobre la abertura
const cartelG = lienzo(1200, 240, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "GUARDERÍA", 900, 150, w - 300); x.fillText("GUARDERÍA", 250, h / 2 + 8); huella(x, 130, h / 2 + 8, 1.0); x.fillStyle = "#5ce611"; x.fillRect(30, h - 26, w - 60, 12); });
const CARTEL_G = []; { const c = caja(1.32, 0.29, 0.04, M.navy3, (GX0 + GX1) / 2, GH + 0.25, ZF + 0.03, 0.01); scene.add(c); const p = plano(1.26, 0.252, cartelG, (GX0 + GX1) / 2, GH + 0.25, ZF + 0.055); scene.add(p); CARTEL_G.push(c, p); }
// las rejas de los caniles (una por canil: marco + barrotes), aparte para poder abrir la del 6
const REJAS = [];
for (let n = 1; n <= 6; n++) {
  const c = canil(n), g = new THREE.Group(); g.position.set(c.x - CW / 2 + 0.03, c.y, ZC + 0.015); scene.add(g);
  const w = CW - 0.06, h = c.h - 0.04;
  const piv = new THREE.Group(); g.add(piv);
  for (const [ww, hh, xx, yy] of [[w, 0.035, w / 2, 0.02], [w, 0.035, w / 2, h - 0.02], [0.035, h, 0.02, h / 2], [0.035, h, w - 0.02, h / 2]]) piv.add(caja(ww, hh, 0.03, M.reja, xx, yy, 0, 0.008));
  for (let k = 1; k < 8; k++) piv.add(mesh(new THREE.CylinderGeometry(0.011, 0.011, h - 0.04, 8), M.reja, (k * w) / 8, h / 2, 0));
  piv.add(caja(0.06, 0.03, 0.04, M.acero, w - 0.05, h * 0.52, 0.02, 0.006));
  sombras(g); REJAS.push({ g, piv });
}
// las pizarritas: chicas (1-5, el nombre) y la grande del 6 (RESERVADO · COCO · FIESTAS → TURISMO; en la parte 2, el
// cartel impreso SIMÓN · 24 → 2)
const PIZ = [];
const NOMBRES = ["TOTO", "LOLA", "MORA", "NEGRO", "PANCHO"];
function tizaFondo(x, w, h) { x.fillStyle = "#1d2a24"; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(239,238,229,0.07)"; for (let i = 0; i < 9; i++) x.fillRect(((i * 97) % w), ((i * 53) % h), 60, 10); x.strokeStyle = "#b98d5e"; x.lineWidth = 22; x.strokeRect(11, 11, w - 22, h - 22); }
for (let n = 1; n <= 5; n++) {
  const c = canil(n);
  const tex = lienzo(400, 176, (x, w, h) => { tizaFondo(x, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = CAVF(700, 112); x.fillText(NOMBRES[n - 1], w / 2, h / 2 + 6); });
  const p = plano(0.34, 0.15, tex, c.x, c.y + c.h + 0.0, ZC + 0.05); scene.add(p); PIZ.push(p);   // (r2) colgada del travesaño de arriba
}
const piz6 = lienzo(640, 380, () => {});
const C6 = canil(6);
const PIZ6 = new THREE.Group(); PIZ6.position.set(C6.x, C6.y + C6.h - 0.25, ZC + 0.05); scene.add(PIZ6);
{ PIZ6.add(plano(0.58, 0.344, piz6, 0, 0, 0.004)); const b = caja(0.6, 0.364, 0.012, M.madera, 0, 0, -0.004, 0.006); PIZ6.add(b); for (const s of [-1, 1]) PIZ6.add(mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.09, 6), M.metal, s * 0.18, 0.21, -0.002)); }
// estado de la pizarrita 6: e = { modo: "tiza" | "impreso", borra 0..1 (FIESTAS se borra), escribe 0..1 (TURISMO) }
let cP6 = "";
function dibujarPiz6(e) {
  const k = JSON.stringify(e); if (k === cP6) return; cP6 = k;
  const x = piz6.userData.x, w = 640, h = 380;
  if (e.modo === "impreso") {
    x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 16; x.strokeRect(8, 8, w - 16, h - 16);
    x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 118); x.fillText("SIMÓN", w / 2 - 40, 130);
    x.font = F(800, 96); x.fillText("24 → 2", w / 2 - 40, 270); okCirc(x, w - 92, 200, 62); piz6.needsUpdate = true; return;
  }
  tizaFondo(x, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle";
  x.font = CAVF(700, 92); x.fillText("RESERVADO", w / 2, 82);
  x.font = CAVF(700, 118); x.fillText("COCO", w / 2, 190);
  // FIESTAS (se borra: una mancha de tiza la va tapando) y TURISMO (se escribe letra por letra)
  const y3 = 300; x.font = CAVF(700, 100);
  if (e.borra < 1) { x.globalAlpha = 1 - 0.85 * e.borra; x.fillText("FIESTAS", w / 2, y3); x.globalAlpha = 1; }
  if (e.borra > 0) { x.fillStyle = `rgba(150,160,150,${0.35 * Math.min(1, e.borra * 2) * (1 - 0.6 * e.escribe)})`; for (let i = 0; i < 6; i++) x.fillRect(120 + i * 10, y3 - 52 + ((i * 17) % 30), 400 * e.borra, 46); }
  if (e.escribe > 0) { const s = "TURISMO", n = Math.ceil(s.length * e.escribe); x.fillStyle = "#efeee5"; x.textAlign = "left"; const ww = x.measureText(s).width; x.fillText(s.slice(0, n), w / 2 - ww / 2, y3); }
  piz6.needsUpdate = true;
}
// la tiza en la mano de Bruno
const TIZA = mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.12, 10), new THREE.MeshBasicMaterial({ color: 0xffffff })); scene.add(TIZA);
// ---- la calle detrás de la puerta (de noche: navy con luces; de día: celeste) y el cielo de la ventana alta ----
const CALLE = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.6), new THREE.MeshBasicMaterial({ color: 0x16243d })); CALLE.position.set(XL - 1.2, 1.3, (PZ0 + PZ1) / 2); CALLE.rotation.y = Math.PI / 2; scene.add(CALLE);
const CIELO = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.4), new THREE.MeshBasicMaterial({ color: 0x0f1a30 })); CIELO.position.set(-0.65, 2.4, ZG - 0.6); scene.add(CIELO);
// la puerta de vidrio a la calle (marco navy, vidrio celeste tenue) con la guirnalda verde arriba
const VIDRIO = new THREE.Mesh(new THREE.PlaneGeometry(PZ1 - PZ0 - 0.08, 2.12), new THREE.MeshBasicMaterial({ color: 0xcfe0ea, transparent: true, opacity: 0.18, depthWrite: false, toneMapped: false })); VIDRIO.position.set(XL - 0.03, 1.1, (PZ0 + PZ1) / 2); VIDRIO.rotation.y = Math.PI / 2; VIDRIO.renderOrder = 5; scene.add(VIDRIO);
const GUIRN = new THREE.Group(); scene.add(GUIRN);
{ const a = rng(5); for (let i = 0; i < 26; i++) { const u = i / 25, z = lerp(PZ0 - 0.05, PZ1 + 0.05, u), y = 2.3 - Math.sin(u * Math.PI) * 0.14; GUIRN.add(mesh(ESF, i % 5 === 2 ? M.red : M.gd, XL + 0.06, y + (a() - 0.5) * 0.02, z, 0.045 + 0.015 * a())); } sombras(GUIRN); }
// ---- LOS FUEGOS (por la ventana alta y por la puerta): estallidos de puntos con semilla fija, en función de t ----
const FUEGO_GEO = new THREE.SphereGeometry(1, 6, 4);
const FUEGOS = [];
function crearEstallido(c, color, n, seed, plano) {
  const m = new THREE.InstancedMesh(FUEGO_GEO, new THREE.MeshBasicMaterial({ color, toneMapped: false }), n); m.frustumCulled = false; scene.add(m);
  const a = rng(seed), dirs = []; for (let i = 0; i < n; i++) { const th = a() * 6.283, r = 0.6 + 0.4 * a(); dirs.push([Math.cos(th) * r, Math.sin(th) * r]); }
  FUEGOS.push({ m, c, dirs, plano }); return m;
}
// los estallidos: [centro, color, cantidad, semilla, desfase (s), radio]
const EST = [];
for (const [cx, cy, col, ds, R] of [[-1.15, 2.45, 0x5ce611, 0.0, 0.42], [-0.2, 2.55, 0xefeee5, 0.45, 0.36], [-0.75, 2.3, 0xc7655b, 0.85, 0.3], [-1.3, 2.6, 0xefeee5, 1.2, 0.3]]) { const i = EST.length; crearEstallido(V3(cx, cy, ZG - 0.5), col, 34, 100 + i, "v"); EST.push({ ds, R }); }
for (const [cz, cy, col, ds, R] of [[-1.5, 1.9, 0x5ce611, 0.2, 0.35], [-1.05, 1.6, 0xefeee5, 0.65, 0.3]]) { const i = EST.length; crearEstallido(V3(XL - 1.0, cy, cz), col, 30, 100 + i, "p"); EST.push({ ds, R }); }
function ponerFuegos(t, t0, on) {
  FUEGOS.forEach((f, i) => {
    const e = EST[i], u = on ? ((t - t0 - e.ds) % 1.6) / 1.1 : -1;
    f.m.visible = on && u > 0 && u < 1 && t - t0 - e.ds >= 0;
    if (!f.m.visible) return;
    const r = e.R * 1.35 * (1 - Math.pow(1 - u, 2.5)), sz = 0.04 * (1 - u * 0.6);
    f.dirs.forEach(([dx, dy], k) => {
      const ox = dx * r, oy = dy * r - 0.25 * u * u;
      if (f.plano === "v") _pp.set(f.c.x + ox, f.c.y + oy, f.c.z); else _pp.set(f.c.x, f.c.y + oy, f.c.z + ox);
      _mx.makeScale(sz, sz, sz).setPosition(_pp); f.m.setMatrixAt(k, _mx);
    });
    f.m.instanceMatrix.needsUpdate = true;
  });
}
const _mx = new THREE.Matrix4(), _pp = new THREE.Vector3();

// =====================================================================================================
// LOS OBJETOS
// =====================================================================================================
// el cuaderno de la guardería sobre el mostrador (tapa navy con huellas; se abre: la tapa gira sobre el lomo)
const CUAD = new THREE.Group(); scene.add(CUAD);
const tapaT = lienzo(256, 340, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#2c4268"; for (const [hx, hy] of [[70, 80], [180, 150], [80, 230], [190, 300]]) huella(x, hx, hy, 0.45); x.fillStyle = "#efeee5"; x.fillRect(30, 140, 196, 50); x.fillStyle = "#0b1220"; x.font = CAVF(700, 36); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("GUARDERÍA", w / 2, 166); });
const hojaT = lienzo(512, 680, (x, w, h) => { x.fillStyle = "#f6f3e6"; x.fillRect(0, 0, w, h); x.strokeStyle = "#b9c8dc"; x.lineWidth = 3; for (let y = 90; y < h; y += 52) { x.beginPath(); x.moveTo(20, y); x.lineTo(w - 20, y); x.stroke(); } x.fillStyle = "#16243d"; x.font = CAVF(700, 46); for (let i = 0; i < 9; i++) x.fillText(["Toto 23→27", "Lola ?", "Mora", "Negro 24", "Pancho", "Coco fiestas", "LLENO", "", ""][i], 40, 130 + i * 52); });
const CUAD_TAPA = new THREE.Group(), CUAD_HOJA = new THREE.Group();
{ CUAD.add(caja(0.22, 0.02, 0.3, M.navy2, 0.11, 0.01, 0, 0.006)); CUAD_HOJA.add(plano(0.21, 0.29, hojaT, 0.11, 0, 0)); CUAD_HOJA.children[0].rotation.x = -Math.PI / 2; CUAD_HOJA.position.y = 0.021; CUAD.add(CUAD_HOJA);
  CUAD_TAPA.add(caja(0.22, 0.012, 0.3, M.navy2, 0.11, 0.006, 0, 0.005)); const tp = plano(0.2, 0.28, tapaT, 0.11, 0.0125, 0); tp.rotation.x = -Math.PI / 2; CUAD_TAPA.add(tp); CUAD_TAPA.position.y = 0.022; CUAD.add(CUAD_TAPA);
  for (let i = 0; i < 9; i++) CUAD.add(mesh(new THREE.TorusGeometry(0.012, 0.003, 6, 12), M.metal, 0.0, 0.02, -0.13 + i * 0.032)); sombras(CUAD); }
// el teléfono de mostrador (base navy, tubo crema) y la birome atada con piolín
const TEL = new THREE.Group(); scene.add(TEL);
const CABLE = mesh(CIL1, mat(0x1f3254, 0.6)); scene.add(CABLE);
const TUBO = new THREE.Group(); TEL.add(TUBO);
{ TEL.add(caja(0.2, 0.06, 0.16, M.navy3, 0, 0.03, 0, 0.02)); TEL.add(caja(0.14, 0.012, 0.08, M.cr2, 0.0, 0.062, 0.03, 0.004));
  TUBO.add(caja(0.26, 0.035, 0.05, M.navy3, 0, 0.0, 0, 0.015)); for (const s of [-1, 1]) TUBO.add(caja(0.075, 0.06, 0.075, M.navy3, s * 0.12, -0.02, 0, 0.02)); TUBO.position.set(0, 0.085, -0.04); sombras(TEL); }
// el celular de Bruno (en la mano), el del papá de Coco y la tablet en su atril sobre el mostrador
const pantB = lienzo(520, 1060, () => {});
const celB = crearCelular(pantB, 0x16243d, 0.08, 0.162); celB.scale.setScalar(1.5); scene.add(celB);
const pantT = lienzo(900, 1272, () => {});
const TABM = new THREE.Group(); scene.add(TABM);
{ const pv = new THREE.Group(); pv.rotation.x = -0.3; TABM.add(pv); pv.add(caja(0.25, 0.345, 0.016, M.navy, 0, 0.19, 0, 0.012)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.228, 0.322), new THREE.MeshBasicMaterial({ map: pantT, toneMapped: false })); p.position.set(0, 0.19, 0.009); pv.add(p); TABM.add(caja(0.14, 0.014, 0.14, M.navy3, 0, 0.007, -0.03, 0.005)); const ap = caja(0.1, 0.2, 0.012, M.navy3, 0, 0.1, -0.075, 0.005); ap.rotation.x = 0.2; TABM.add(ap); sombras(TABM); }
// la tablet en la mano de Bruno (Q3)
const pantH = lienzo(900, 1272, () => {});
const TABH = new THREE.Group(); scene.add(TABH);
{ TABH.add(caja(0.25, 0.345, 0.016, M.navy, 0, 0, 0, 0.012)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.228, 0.322), new THREE.MeshBasicMaterial({ map: pantH, toneMapped: false })); p.position.set(0, 0, 0.009); TABH.add(p); sombras(TABH); }
// el mate de Bruno (en el mostrador; a las 00:00 de la parte 2 brinda con él)
const MATE = crearMate(); scene.add(MATE);
// la bolsa de ración de 15 kg (papel crema, la huella navy y "15 kg", sin marca) y la camita redonda de Walter
const bolsaT = lienzo(320, 460, (x, w, h) => { x.fillStyle = "#e8d9b4"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; huella(x, w / 2, 170, 1.3); x.font = F(900, 70); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("15 kg", w / 2, 330); x.fillStyle = "#5ce611"; x.fillRect(0, 395, w, 26); });
const BOLSA = new THREE.Group(); scene.add(BOLSA);
{ BOLSA.add(caja(0.34, 0.5, 0.15, M.bolsa, 0, 0, 0, 0.05)); const f = plano(0.3, 0.43, bolsaT, 0, 0, 0.0755); BOLSA.add(f); const f2 = plano(0.3, 0.43, bolsaT, 0, 0, -0.0755); f2.rotation.y = Math.PI; BOLSA.add(f2); BOLSA.add(caja(0.3, 0.04, 0.12, M.bolsa, 0, 0.25, 0, 0.02)); sombras(BOLSA); }
const CAMITA = new THREE.Group(); scene.add(CAMITA);
{ const t = mesh(new THREE.TorusGeometry(0.19, 0.06, 12, 28), mat(0xc7655b, 0.95)); t.scale.z = 0.6; CAMITA.add(t); const b = mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.06, 28), mat(0xefeee5, 0.95)); b.rotation.x = Math.PI / 2; CAMITA.add(b); sombras(CAMITA); }
// la correa de Simón (de la mano de Walter al collar)
const CORREA = mesh(CIL1, mat(0x365f28, 0.7)); scene.add(CORREA);
// =====================================================================================================
// LOS PERSONAJES Y LOS PERROS
// =====================================================================================================
const bruno = crearPersonaje({ ...ELENCO.bruno, dedos: true, parpadeoCada: 999 });
const walter = crearPersonaje({ ...ELENCO.walter, dedos: true, parpadeoCada: 999 });
const gerardo = crearPersonaje({ ...ELENCO.gerardo, dedos: true, parpadeoCada: 999 });
const ines = crearPersonaje({ ...ELENCO.ines, sinFlequillo: true, dedos: true, parpadeoCada: 999 });   // (r2) sin flequillo: las cejas en la frente, menos casco
const TODOS = [bruno, walter, gerardo, ines];
for (const b of walter.brazos || []) if (b.puno) b.puno.visible = false;   // (r2) sin los puños de la campera (parecían esposas)
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// el estetoscopio navy de Inés (al cuello)
{ const pts = [V3(-0.05, 0.31, 0.19), V3(-0.1, 0.44, 0.14), V3(-0.1, 0.53, 0.0), V3(0, 0.55, -0.1), V3(0.1, 0.53, 0.0), V3(0.1, 0.44, 0.14), V3(0.07, 0.36, 0.19)];
  ines.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.011, 8), M.navy)); const c = mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.016, 20), M.metal, -0.05, 0.3, 0.2); c.rotation.x = Math.PI / 2 - 0.25; ines.cuerpo.add(c); }
// el gorro de Navidad de Bruno (rojo apagado, borde y pompón crema), caído hacia atrás
const GORRO = new THREE.Group(); bruno.cabeza.add(GORRO);
{ const roj = mat(0xb4544b, 0.85), bl = mat(0xf4f1e8, 0.95);
  GORRO.position.set(0, 0.41, -0.02); GORRO.rotation.set(-0.42, 0, 0.12);
  const cono = mesh(new THREE.ConeGeometry(0.315, 0.44, 28, 1, true), roj, 0, 0.21, 0); cono.material.side = THREE.DoubleSide; GORRO.add(cono);
  const tapa = mesh(new THREE.CircleGeometry(0.315, 28), mat(0x8f3f38, 0.9, { side: THREE.DoubleSide }), 0, -0.005, 0); tapa.rotation.x = Math.PI / 2; GORRO.add(tapa);
  const borde = mesh(new THREE.TorusGeometry(0.315, 0.062, 10, 32), bl, 0, 0.0, 0); borde.rotation.x = Math.PI / 2; GORRO.add(borde);
  GORRO.add(mesh(new THREE.SphereGeometry(0.065, 14, 10), bl, 0.02, 0.43, -0.01)); sombras(GORRO); }
// (r1) con el gorro puesto, el pelo de arriba de la cabeza se esconde (atravesaba el cono); quedan las patillas y la nuca
const PELO_ARRIBA = [];
{ bruno.raiz.updateMatrixWorld(true); const inv = bruno.cabeza.matrixWorld.clone().invert(); const box = new THREE.Box3(), c = new THREE.Vector3();
  bruno.cabeza.traverse((o) => { if (!o.isMesh || GORRO.children.includes(o) || !o.material.color || o.material.color.getHex() !== ELENCO.bruno.pelo) return; box.setFromObject(o).getCenter(c); c.applyMatrix4(inv); if (c.y > 0.4) PELO_ARRIBA.push(o); }); }
// los perros: Toto (canil 1), Lola (2), Mora (3), Negro (4), Pancho (5), Simón (de Walter; en la parte 2, canil 6) y Coco
// (en brazos del papá, Q1)
const toto = crearPerro({ ...PERROS.toto, escala: 0.82 });
const lola = crearPerro({ ...PERROS.lola });
const mora = crearPerro({ ...PERROS.mora, escala: 0.62 });
const negro = crearPerro({ ...PERROS.negro, escala: 0.92 });
const pancho = crearPerro({ ...PERROS.pancho, escala: 0.86 });
const simon = crearPerro({ ...PERROS.simon });
const coco = crearPerro({ ...PERROS.coco, escala: 0.6 });
const HUESPED = [toto, lola, mora, negro, pancho];
const PERRITOS = [...HUESPED, simon, coco];
for (const d of PERRITOS) { scene.add(d.raiz); d.raiz.traverse((o) => { if (o.isMesh) o.receiveShadow = false; }); }
// el moño verde de Toto (para el cierre, en el mostrador)
const MONO = new THREE.Group(); toto.collar.add(MONO); MONO.position.set(0.04, 0.0, 0.112); MONO.rotation.set(0.25, 0.2, 0.1);
{ for (const s of [-1, 1]) { const l = mesh(ESF, M.g, s * 0.055, 0, 0, 0.055, 0.04, 0.02); l.rotation.z = s * 0.25; MONO.add(l); const c = mesh(ESF, M.gd, s * 0.03, -0.055, 0.004, 0.018, 0.045, 0.012); c.rotation.z = s * -0.35; MONO.add(c); } MONO.add(mesh(ESF, M.gd, 0, 0, 0.012, 0.024, 0.026, 0.02)); MONO.scale.setScalar(1.25); }
function ponerPerro(d, p) { d.poner(p); d.panuelo.visible = false; d.curita.visible = false; d.raiz.updateMatrixWorld(true); }

// ---- FOTOS para los avatares y la foto de la playa ----
const FOTO = {};
FOTO.gerardo = fotoRT(320, 320, (esc) => { gerardo.poner({ ...CARA.sonrisa, cabeza: { giro: 0.12, asiente: 0.0, ladea: 0.04 }, ...BRAZOS.costado, t: 0.5 }); gerardo.ojoLejano(V3(0.1, 1.45, 1.5)); return prestar(esc, gerardo.raiz, V3(0, 0, 0), 0.0); }, [0.04, 1.47, 1.45], [0, 1.43, 0], 0xcfeebc, 30);
FOTO.walter = fotoRT(320, 320, (esc) => { walter.poner({ ...CARA.sonrisa, cabeza: { giro: -0.1, asiente: 0.0, ladea: -0.04 }, ...BRAZOS.costado, t: 0.5 }); walter.ojoLejano(V3(0.1, 1.45, 1.5)); return prestar(esc, walter.raiz, V3(0, 0, 0), 0.0); }, [0.04, 1.5, 1.45], [0, 1.46, 0], 0xd9d7c9, 30);
// Coco en la playa: arena, el mar, la sombrilla crema y verde, la toalla; Coco sentado con la lengua afuera
FOTO.playa = fotoRT(600, 460, (esc) => {
  const g = new THREE.Group(); esc.add(g);
  const ar = mesh(new THREE.PlaneGeometry(8, 8), mat(0xe9d6a8, 0.95), 0, 0, 0); ar.rotation.x = -Math.PI / 2; g.add(ar);
  const mar = mesh(new THREE.PlaneGeometry(10, 2), mat(0x3f7f9a, 0.4), 0, 0.01, -3.0); mar.rotation.x = -Math.PI / 2; g.add(mar);
  const cielo = mesh(new THREE.PlaneGeometry(12, 4), new THREE.MeshBasicMaterial({ color: 0x9fd0e6 }), 0, 2, -4); g.add(cielo);
  g.add(caja(0.7, 0.01, 1.1, M.g, 0.05, 0.005, 0.1, 0.004));
  g.add(mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.4, 8), M.cr, -0.45, 0.7, -0.3));
  for (let i = 0; i < 8; i++) { const c = mesh(new THREE.ConeGeometry(0.75, 0.3, 8, 1, true, (i * Math.PI) / 4, Math.PI / 4), i % 2 ? M.g : M.cr, -0.45, 1.45, -0.3); c.material.side = THREE.DoubleSide; g.add(c); }
  coco.poner({ x: 0.05, z: 0.15, giro: 0.15, sentado: 1, cola: 0.9, orejas: 1, jadeo: 0.8, cejas: 0.5, cabeza: { giro: 0.1, asiente: -0.1, ladea: 0.2 }, t: 0.4 }); coco.panuelo.visible = false; coco.curita.visible = false;
  const lentes = new THREE.Group(); for (const sx of [-1, 1]) lentes.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.015, 16).rotateX(Math.PI / 2), M.navy, sx * 0.055, 0, 0)); lentes.add(caja(0.06, 0.012, 0.01, M.navy, 0, 0.01, 0, 0.003)); lentes.position.set(0, 0.07, 0.15); coco.cabeza.add(lentes);
  const des = prestar(esc, coco.raiz, V3(0.05, 0.0, 0.15), 0.15);
  return () => { des(); esc.remove(g); coco.cabeza.remove(lentes); };
}, [0.35, 1.05, 2.7], [-0.12, 0.85, -0.2], 0x9fd0e6, 40);
FOTO.simon = fotoRT(320, 320, (esc) => { simon.poner({ sentado: 1, cola: 0.8, orejas: 0.8, jadeo: 0.6, cejas: 0.4, cabeza: { giro: 0.1, asiente: 0.0, ladea: 0.12 }, t: 0.3 }); simon.panuelo.visible = false; simon.curita.visible = false; return prestar(esc, simon.raiz, V3(0, 0, 0), 0.0); }, [0.0, 1.0, 1.9], [0, 0.95, 0], 0xcfeebc, 30);
const letraAv = (l, fondo = "#1f3254") => { const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d"); x.fillStyle = fondo; x.fillRect(0, 0, 256, 256); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 150); x.fillText(l, 128, 138); return c; };
FOTO.lucia = letraAv("L", "#365f28");

// =====================================================================================================
// LA INTERFAZ (chats genéricos: el cliente a la izquierda en crema, la veterinaria a la derecha en navy; el link de reserva;
// el check-in y el panel de la tablet). Sin colores ni logo de ninguna app.
// =====================================================================================================
function audioBurbuja(x, W, y, av, lineas, k, dur = "0:04", hora = "23:58") {
  const h = 190 + lineas.length * 84, w = W - 70; x.fillStyle = CRM; x.strokeStyle = NAV2; x.lineWidth = 5; x.beginPath(); x.roundRect(26, y, w, h, [8, 30, 30, 30]); x.fill(); x.stroke();
  avatar(x, av, 92, y + 76, 46); onda(x, 166, y + 76, w - 290, NAV2, k);
  x.fillStyle = "#5a6070"; x.font = F(700, 40); x.textAlign = "right"; x.textBaseline = "middle"; x.fillText(dur, w + 10, y + 76);
  x.fillStyle = NAV; x.textAlign = "left"; x.font = F(800, 64); lineas.forEach((l, i) => x.fillText(l, 56, y + 182 + i * 84));
  x.fillStyle = "#5a6070"; x.font = F(700, 40); x.textAlign = "right"; x.fillText(hora, w - 6, y + h - 26);
  return h + 22;
}
function boton(x, X, Y, w, h, txt, { on = false, apretado = 0, px = 60, fondo = VRD, tinta = NAV } = {}) {
  x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(X + 6, Y + 8, w, h, h / 2); x.fill();
  const dy = on ? 6 : 0; x.fillStyle = on ? NAV : fondo; x.strokeStyle = NAV; x.lineWidth = 6; x.beginPath(); x.roundRect(X, Y + dy, w, h, h / 2); x.fill(); x.stroke();
  x.fillStyle = on ? VRD : tinta; ajustar(x, txt, 900, px, w - 40); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, X + w / 2, Y + h / 2 + 4 + dy);
  if (apretado > 0) { x.fillStyle = `rgba(11,18,32,${0.3 * apretado})`; x.beginPath(); x.arc(X + w * 0.6, Y + h / 2 + 8, 70 * (0.5 + 0.5 * apretado), 0, 7); x.fill(); }
}
function tarjetaOk(x, X, Y, w, h, l1, l2) {
  x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(X + 8, Y + 10, w, h, 34); x.fill();
  x.fillStyle = VRD; x.strokeStyle = NAV; x.lineWidth = 8; x.beginPath(); x.roundRect(X, Y, w, h, 34); x.fill(); x.stroke();
  x.fillStyle = NAV; x.beginPath(); x.arc(X + 86, Y + h / 2, 54, 0, 7); x.fill(); tilde(x, X + 87, Y + h / 2 + 2, 50, VRD, 15);
  x.fillStyle = NAV; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 74); x.fillText(l1, X + 168, Y + h * 0.34);
  ajustar(x, l2, 800, 48, w - 190); x.fillText(l2, X + 168, Y + h * 0.72);
}
// P2i · la hoja del cuaderno de la guardería (a mano)
function dibujarCuaderno(x, W, H) {
  x.fillStyle = "#f6f3e6"; x.fillRect(0, 0, W, H);
  x.strokeStyle = "#b9c8dc"; x.lineWidth = 4; for (let y = 250; y < H - 40; y += 118) { x.beginPath(); x.moveTo(30, y); x.lineTo(W - 30, y); x.stroke(); }
  x.strokeStyle = "#e3a59d"; x.lineWidth = 5; x.beginPath(); x.moveTo(140, 0); x.lineTo(140, H); x.stroke();
  // el aro de mate
  x.strokeStyle = "rgba(140,110,60,0.45)"; x.lineWidth = 18; x.beginPath(); x.arc(W - 190, 300, 92, 0.3, 5.9); x.stroke();
  x.fillStyle = NAV2; x.textAlign = "left"; x.textBaseline = "alphabetic";
  x.font = CAVF(700, 80); x.fillText("DICIEMBRE · GUARDERÍA", 50, 150);
  const fila = (i, txt, px = 82) => { x.font = CAVF(700, px); x.fillText(txt, 170, 232 + i * 118); };
  x.fillStyle = "#5a6070"; x.font = CAVF(700, 70); ["C1", "C2", "C3", "C4", "C5", "C6"].forEach((c, i) => x.fillText(c, 40, 232 + i * 118));
  x.fillStyle = NAV2; fila(0, "Toto  23 → 27"); fila(1, "Lola  20 → 3");
  fila(2, "Lola / ¿Toto?"); x.strokeStyle = NAV2; x.lineWidth = 9; x.beginPath(); x.moveTo(160, 205 + 2 * 118); x.lineTo(650, 210 + 2 * 118); x.stroke(); x.font = CAVF(700, 74); x.fillText("Mora", 680, 232 + 2 * 118);
  fila(3, "Negro  24 → 1"); fila(4, "Pancho  ¿fiestas?");
  // C6: el renglón del chiste, en un óvalo
  x.fillStyle = NAV; fila(5, "Coco · fiestas", 92); x.font = CAVF(700, 64); x.fillText("(de palabra)", 600, 232 + 5 * 118);
  x.strokeStyle = "#c7655b"; x.lineWidth = 8; x.beginPath(); x.ellipse(470, 205 + 5 * 118, 420, 72, -0.02, 0, 7); x.stroke();
  // LLENO, grande, con dos subrayados
  x.fillStyle = "#c7655b"; x.font = CAVF(700, 200); x.save(); x.translate(W / 2 - 230, H - 110); x.rotate(-0.06); x.fillText("LLENO", 0, 0); x.strokeStyle = "#c7655b"; x.lineWidth = 10; x.beginPath(); x.moveTo(0, 30); x.lineTo(470, 22); x.moveTo(20, 56); x.lineTo(450, 50); x.stroke(); x.restore();
}
// P3i · el chat de Lucía en el celular de la veterinaria: e = { resp }
function dibujarChatLucia(x, W, H, e) {
  cabChat(x, W, H, "Lucía", "Hoy", FOTO.lucia);
  let y = 250;
  y += burbuja(x, W, y, ["Hola, Bruno.", "¿Tenés lugar", "del 24 al 2", "para Lupe?"], { px: 92, hora: "22:40" }) + 50;
  if (e.resp) burbuja(x, W, y, ["Lleno."], { lado: "der", px: 160, hora: "22:41", ok: true });
  barra(x, W, H);
}
// P4i · el chat del papá de Coco: la foto de la playa y el audio. e = { foto, audio, k }
function dibujarChatPapa(x, W, H, e) {
  cabChat(x, W, H, "Papá de Coco", "24 de diciembre", FOTO.gerardo);
  let y = 214;
  if (e.foto) { const fw = W - 100, fh = Math.round(fw * 0.74); x.fillStyle = CRM; x.strokeStyle = NAV2; x.lineWidth = 5; x.beginPath(); x.roundRect(26, y, fw + 40, fh + 80, [8, 30, 30, 30]); x.fill(); x.stroke(); foto(x, FOTO.playa, 46, y + 20, fw, fh, 20); x.fillStyle = "#5a6070"; x.font = F(700, 40); x.textAlign = "right"; x.textBaseline = "middle"; x.fillText("23:57", fw + 50, y + fh + 52); y += fh + 100; }
  if (e.audio) audioBurbuja(x, W, y, FOTO.gerardo, ["¡Felices fiestas, Bruno!", "Al final a Coco lo", "llevamos a la playa."], e.k, "0:04", "23:58");
  if (!e.audio) barra(x, W, H);
}
// Q1i · el link de reserva en el celular del papá de Coco. e = { sel, ficha, pagar 0..1, ok }
function dibujarLink(x, W, H, e) {
  x.fillStyle = CRM; x.fillRect(0, 0, W, H);
  x.fillStyle = NAV2; x.fillRect(0, 0, W, 200); x.fillStyle = VRD; x.fillRect(0, 200, W, 10);
  avatar(x, AV_VET, 96, 100, 60); x.fillStyle = CRM; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "Guardería · Veterinaria Inés", 800, 54, W - 200); x.fillText("Guardería · Veterinaria Inés", 176, 74); x.fillStyle = VRD; x.font = F(800, 50); x.fillText("Reservá tu lugar", 178, 142);
  // el calendario: del 20/12 al 2/1, un punto por noche (verde = hay lugar, naranja = quedan pocos)
  let y = 236; x.fillStyle = NAV; x.font = F(900, 60); x.textAlign = "left"; x.fillText("Diciembre", 40, y + 36);
  const dias = [20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 1, 2], pocos = [23, 24, 25, 31, 1], cw = (W - 60) / 7, ch = 150;
  dias.forEach((d, i) => {
    const cx = 30 + (i % 7) * cw, cy = y + 84 + Math.floor(i / 7) * ch, enR = e.sel && i >= 4, borde = e.sel && (i === 4 || i === 13);
    if (enR) { x.fillStyle = borde ? VRD : "#cfeebc"; x.beginPath(); x.roundRect(cx + 4, cy + 4, cw - 8, ch - 8, 24); x.fill(); if (borde) { x.strokeStyle = NAV; x.lineWidth = 6; x.stroke(); } }
    x.fillStyle = NAV; x.font = F(800, 60); x.textAlign = "center"; x.fillText(String(d), cx + cw / 2, cy + 58);
    if (pocos.includes(d)) { x.fillStyle = CRM; x.strokeStyle = NAV2; x.lineWidth = 5; x.beginPath(); x.arc(cx + cw / 2, cy + 112, 13, 0, 7); x.fill(); x.stroke(); } else { x.fillStyle = VERD; x.beginPath(); x.arc(cx + cw / 2, cy + 112, 13, 0, 7); x.fill(); }
    if (d === 1) { x.fillStyle = "#5a6070"; x.font = F(800, 34); x.fillText("ene", cx + cw / 2, cy + 14); }
  });
  y += 84 + 2 * ch + 12;
  x.fillStyle = "#ffffff"; x.strokeStyle = e.sel ? VERD : NAV2; x.lineWidth = 6; x.beginPath(); x.roundRect(30, y, W - 60, 118, 26); x.fill(); x.stroke();
  x.fillStyle = NAV; x.textAlign = "left"; x.font = F(900, 58);
  x.fillText(e.sel ? "24/12 → 2/1 · 9 noches" : "24/12: quedan 2 de 6", 60, y + 62);
  y += 144;
  // la ficha del perro (se completa)
  x.fillStyle = "#ffffff"; x.strokeStyle = NAV2; x.lineWidth = 5; x.beginPath(); x.roundRect(30, y, W - 60, 360, 26); x.fill(); x.stroke();
  avatar(x, FOTO.playa, 112, y + 72, 52); x.fillStyle = NAV; x.font = F(900, 62); x.textAlign = "left"; x.fillText("Ficha de Coco", 186, y + 74);
  const ren = (i, a, b, ok) => { const yy = y + 168 + i * 72; x.font = F(700, 46); x.fillStyle = NAV2; x.fillText(a, 60, yy); if (e.ficha) { const xa = 60 + x.measureText(a).width + 14; x.fillStyle = NAV; ajustar(x, b, 800, 46, W - xa - (ok ? 140 : 60)); x.fillText(b, xa, yy); if (ok) okCirc(x, W - 96, yy, 28); } else { x.fillStyle = "#c9c7b8"; x.beginPath(); x.roundRect(60 + x.measureText(a).width + 14, yy - 16, 220, 32, 16); x.fill(); } };
  ren(0, "Vacunas:", "al día", true); ren(1, "Comida:", "1 taza, mañana y noche", false); ren(2, "Medicación:", "no", false);
  y += 384;
  if (e.ok) tarjetaOk(x, 30, y, W - 60, 220, "Reservado", "Coco · Canil 6 · 24/12 → 2/1");
  else if (e.ficha) boton(x, 30, y + 20, W - 60, 160, "Seña (3 noches): $ 2.700 · Pagar", { px: 50, apretado: e.pagar });
  else { x.globalAlpha = 0.45; boton(x, 30, y + 20, W - 60, 160, "Seña (3 noches): $ 2.700 · Pagar", { px: 50, fondo: "#c9c7b8" }); x.globalAlpha = 1; }
}
// Q2 · el recordatorio en el celular del papá de Coco. e = { toque, no, liberado }
function dibujarRecordatorio(x, W, H, e) {
  cabChat(x, W, H, "Veterinaria Inés", "Guardería", AV_VET);
  let y = 240;
  y += burbuja(x, W, y, ["Coco ingresa", "el 24/12", "a las 18:00.", "¿Confirmás?"], { lado: "der", px: 80, hora: "20/12 10:00" }) + 10;
  const bw = (W - 90) / 2;
  boton(x, 30, y, bw, 140, "Confirmo", { px: 58 });
  boton(x, 60 + bw, y, bw, 140, "No vamos", { px: 58, fondo: CRM, on: e.no, apretado: e.toque });
  y += 190;
  if (e.no) y += burbuja(x, W, y, ["No vamos:", "nos vamos", "a la playa."], { px: 76, hora: "10:02" }) + 10;
  if (e.liberado) { y = Math.min(y, H - 130); x.fillStyle = NAV2; x.beginPath(); x.roundRect(120, y + 10, W - 240, 100, 50); x.fill(); x.fillStyle = CRM; x.textAlign = "center"; x.font = F(800, 50); x.fillText("Canil 6 liberado", W / 2 - 30, y + 62); okCirc(x, W - 180, y + 60, 30); }
}
// Q2w · la oferta de la lista de espera en el celular de Walter. e = { toque, ok }
function dibujarEspera(x, W, H, e) {
  cabChat(x, W, H, "Veterinaria Inés", "Lista de espera", AV_VET);
  let y = 240;
  y += burbuja(x, W, y, ["Se liberó", "un lugar en", "la guardería:", "24/12 → 2/1.", "¿Lo reservás?"], { lado: "der", px: 80, hora: "20/12 10:02" }) + 20;
  if (e.ok) tarjetaOk(x, 30, y + 10, W - 60, 220, "Reservado", "Simón · Canil 6 · 24/12 → 2/1");
  else boton(x, 30, y, W - 60, 170, "Reservar", { px: 76, apretado: e.toque });
}
// Q3i · el check-in en la tablet. e = { ingreso, toque }
function dibujarCheckin(x, W, H, e) {
  x.fillStyle = CRM; x.fillRect(0, 0, W, H); x.fillStyle = NAV2; x.fillRect(0, 0, W, 180); x.fillStyle = VRD; x.fillRect(0, 180, W, 10);
  avatar(x, AV_VET, 96, 90, 56); x.fillStyle = CRM; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 64); x.fillText("Check-in · Guardería", 176, 92);
  let y = 230;
  x.fillStyle = "#ffffff"; x.strokeStyle = NAV2; x.lineWidth = 6; x.beginPath(); x.roundRect(30, y, W - 60, 250, 28); x.fill(); x.stroke();
  avatar(x, FOTO.simon, 130, y + 125, 80); x.fillStyle = NAV; x.font = F(900, 84); x.fillText("Simón", 240, y + 72); x.fillStyle = NAV2; ajustar(x, "Canil 6 · 24/12 → 2/1", 800, 60, W - 280); x.fillText("Canil 6 · 24/12 → 2/1", 240, y + 152); x.font = F(800, 60); x.fillText("9 noches", 240, y + 216);
  y += 280;
  const ren = (txt) => { x.fillStyle = "#ffffff"; x.strokeStyle = NAV2; x.lineWidth = 5; x.beginPath(); x.roundRect(30, y, W - 60, 132, 22); x.fill(); x.stroke(); x.fillStyle = NAV; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, txt, 800, 60, W - 220); x.fillText(txt, 60, y + 68); okCirc(x, W - 90, y + 66, 38); y += 150; };
  ren("Vacunas al día"); ren("Comida: la trae · 2 tazas"); ren("Seña");
  boton(x, 30, Math.max(y + 10, H - 220), W - 60, 170, e.ingreso ? "Ingresó ✓" : "Ingresó", { px: 84, on: e.ingreso, apretado: e.toque });
}
// Q4t · el panel de ocupación de diciembre. e = { cero }
function dibujarOcupacion(x, W, H, e) {
  x.fillStyle = CRM; x.fillRect(0, 0, W, H); x.fillStyle = NAV2; x.fillRect(0, 0, W, 180); x.fillStyle = VRD; x.fillRect(0, 180, W, 10);
  avatar(x, AV_VET, 96, 90, 56); x.fillStyle = CRM; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "Guardería · diciembre", 900, 64, W - 210); x.fillText("Guardería · diciembre", 176, 92);
  // las barras: una por noche, del 20/12 al 2/1, todas 6 de 6
  const dias = ["20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30", "31", "1", "2"], bw = (W - 80) / dias.length, by = 680, bh = 340;
  x.fillStyle = NAV2; x.font = F(800, 48); x.textAlign = "left"; x.fillText("Ocupación por noche", 40, 250); x.fillStyle = VERD; x.font = F(900, 54); x.textAlign = "right"; x.fillText("6 de 6", W - 40, 250);
  dias.forEach((d, i) => { const X = 40 + i * bw, hb = i >= 4 && i <= 12 ? bh * lerp(5 / 6, 1, e.cero) : bh; x.fillStyle = "#d9d7c9"; x.beginPath(); x.roundRect(X + 6, by - bh, bw - 12, bh, 12); x.fill(); x.fillStyle = VRD; x.strokeStyle = NAV; x.lineWidth = 4; x.beginPath(); x.roundRect(X + 6, by - hb, bw - 12, hb, 12); x.fill(); x.stroke(); x.fillStyle = NAV; x.font = F(800, 30); x.textAlign = "center"; x.fillText(d, X + bw / 2, by + 34); });
  x.save(); x.translate(40 + bw * 4 + bw / 2, by - bh / 2); x.fillStyle = NAV; x.font = F(900, 40); x.textAlign = "center"; x.restore();
  let y = 760;
  // Noches vacías: 9 → 0
  x.fillStyle = "#ffffff"; x.strokeStyle = NAV2; x.lineWidth = 6; x.beginPath(); x.roundRect(30, y, W - 60, 230, 28); x.fill(); x.stroke();
  x.fillStyle = NAV2; x.font = F(800, 62); x.textAlign = "left"; x.fillText("Noches vacías:", 64, y + 115);
  const k = e.cero; x.font = F(900, 150); x.textAlign = "center";
  if (k < 1) { x.globalAlpha = 1 - k; x.fillStyle = "#c7655b"; x.fillText("9", W - 180, y + 120 - 60 * k); x.globalAlpha = 1; }
  if (k > 0) { x.globalAlpha = k; x.fillStyle = VERD; x.fillText("0", W - 180, y + 120 + 60 * (1 - k)); x.globalAlpha = 1; if (k >= 1) okCirc(x, W - 70, y + 60, 34); }
  y += 250;
  const ren2 = (a, b, ok) => { x.fillStyle = "#ffffff"; x.strokeStyle = NAV2; x.lineWidth = 5; x.beginPath(); x.roundRect(30, y, W - 60, 108, 22); x.fill(); x.stroke(); x.fillStyle = NAV2; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, a, 800, 54, W * 0.62); x.fillText(a, 60, y + 56); x.fillStyle = NAV; x.textAlign = "right"; x.font = F(900, 60); x.fillText(b, W - (ok ? 130 : 60), y + 56); if (ok) okCirc(x, W - 82, y + 54, 32); y += 122; };
  ren2("Lista de espera", "2", false); ren2("Cancelaciones avisadas", "1", true);
}
// Q5 · el chat del papá de Coco a las 00:00 (otro audio) con la notificación de la reserva de Turismo. e = { k, nueva }
function dibujarChatPapa2(x, W, H, e) {
  cabChat(x, W, H, "Papá de Coco", "24 de diciembre", FOTO.gerardo);
  let y = 214; const fw = W - 260, fh = Math.round(fw * 0.74);
  x.fillStyle = CRM; x.strokeStyle = NAV2; x.lineWidth = 5; x.beginPath(); x.roundRect(26, y, fw + 40, fh + 70, [8, 30, 30, 30]); x.fill(); x.stroke(); foto(x, FOTO.playa, 46, y + 20, fw, fh, 20); x.fillStyle = "#5a6070"; x.font = F(700, 40); x.textAlign = "right"; x.textBaseline = "middle"; x.fillText("23:57", fw + 50, y + fh + 46); y += fh + 92;
  y += audioBurbuja(x, W, y, FOTO.gerardo, ["¡Felices fiestas!"], 1, "0:04", "23:58");
  audioBurbuja(x, W, y, FOTO.gerardo, ["¿Me lo guardás", "para Turismo?"], e.k, "0:02", "00:00");
  if (e.nueva > 0) {   // (r1) la reserva de Turismo: tarjeta grande, debajo de la cabecera, quieta ≥ 1,4 s
    const y = 230 - 60 * (1 - e.nueva), h = 420; x.globalAlpha = Math.min(1, e.nueva * 1.5);
    x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(34, y + 14, W - 56, h, 40); x.fill();
    x.fillStyle = VRD; x.strokeStyle = NAV; x.lineWidth = 10; x.beginPath(); x.roundRect(24, y, W - 56, h, 40); x.fill(); x.stroke();
    x.fillStyle = NAV; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 84); x.fillText("Nueva reserva", 64, y + 82);
    x.font = F(800, 64); x.fillText("Coco", 64, y + 182); x.fillText("Semana de Turismo", 64, y + 266); x.fillText("Seña", 64, y + 350); okCirc(x, 64 + x.measureText("Seña").width + 60, y + 348, 40);
    x.globalAlpha = 1;
  }
}
// la pantalla del celular de Bruno en 3D (chica): la del chat del papá
function dibujarCelB(x, W, H, modo) {
  x.fillStyle = NAV2; x.fillRect(0, 0, W, H); x.fillStyle = CRM; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 120); x.fillText(modo === "q5" ? "00:00" : modo === "p5" ? "23:58" : "21:30", W / 2, 200);
  x.fillStyle = CRM; x.beginPath(); x.roundRect(26, 380, W - 52, 360, 40); x.fill(); avatar(x, FOTO.gerardo, 110, 470, 60); x.fillStyle = NAV; x.font = F(900, 52); x.textAlign = "left"; x.fillText("Papá de Coco", 190, 470); onda(x, 70, 620, W - 140, NAV2, 0.5);
}
const INS_A = inserto([0x0b1220, 0x16243d, 0x16243d], 860, 1420, 1010, 34, { camara: true, funda: 0x16243d });   // el celular de la veterinaria / de Bruno
const INS_P = inserto([0x16243d, 0x365f28, 0x365f28], 860, 1420, 1010, 34, { camara: true, funda: 0xefeee5 });   // el del papá de Coco
const INS_W = inserto([0x1f3254, 0x16243d, 0x16243d], 860, 1420, 1010, 34, { camara: true, funda: 0x365f28 });   // el de Walter
const INS_T = inserto([0x0b1220, 0x1f3254, 0x1f3254], 900, 1272, 1000, 46, { funda: 0x0b1220 });              // la tablet
// el cuaderno a pantalla (una hoja de papel con sombra dura)
const INS_C = (() => { const I = { g: new THREE.Group() }; crearFondoInserto(I.g, [0x0b1220, 0x16243d, 0x16243d]); const c = crearCelInserto(920, 1300, 540, 990, 16, { funda: 0x16243d }); I.g.add(c.g); I.tex = c.tex; pegarACamara(I.g, camera, 10); I.g.visible = false; dibujarCuaderno(I.tex.userData.x, 920, 1300); I.tex.needsUpdate = true; return I; })();
const INSERTOS = [INS_A, INS_P, INS_W, INS_T, INS_C];
let cA = "", cP = "", cW = "", cT = "", cB = "", cM = "";
function upd(I, W, H, f, e, kk, prev) { const k = kk + JSON.stringify(e); if (k === prev) return prev; f(I.tex.userData.x, W, H, e); I.tex.needsUpdate = true; return k; }
function dibujarInterfaz(t) {
  const pa = planoActual;
  if (pa === "P3i") cA = upd(INS_A, 860, 1420, dibujarChatLucia, { resp: t >= T.lleno2 }, "lu", cA);
  if (pa === "P4i") cA = upd(INS_A, 860, 1420, dibujarChatPapa, { foto: true, audio: t >= T.audio1, k: Math.round(sg(t, T.g8, T.g8 + LEN.g8) * 12) / 12 }, "pa", cA);
  if (pa === "Q5") cA = upd(INS_A, 860, 1420, dibujarChatPapa2, { k: Math.round(sg(t, T.g9b, T.g9b + LEN.g9) * 10) / 10, nueva: Math.round(eo(sg(t, T.nueva, T.nueva + 0.3)) * 8) / 8 }, "p2", cA);
  const tq = (t0) => Math.round(Math.sin(sg(t, t0 - 0.12, t0 + 0.1) * Math.PI) * 4) / 4;
  if (pa === "Q1i") cP = upd(INS_P, 860, 1420, dibujarLink, { sel: t >= T.elige + 0.25, ficha: t >= T.ficha, pagar: tq(T.pagar), ok: t >= T.reservado1 }, "li", cP);
  if (pa === "Q2") cP = upd(INS_P, 860, 1420, dibujarRecordatorio, { toque: tq(T.novamos), no: t >= T.novamos + 0.08, liberado: t >= T.liberado }, "re", cP);
  if (pa === "Q2w") cW = upd(INS_W, 860, 1420, dibujarEspera, { toque: tq(T.reservar), ok: t >= T.reservado2 }, "es", cW);
  if (pa === "Q3i") cT = upd(INS_T, 900, 1272, dibujarCheckin, { ingreso: t >= T.ingreso + 0.08, toque: tq(T.ingreso) }, "ci", cT);
  if (pa === "Q4t") cT = upd(INS_T, 900, 1272, dibujarOcupacion, { cero: Math.round(eio(sg(t, T.cero - 0.15, T.cero + 0.15)) * 8) / 8 }, "oc", cT);
  // las pantallas en 3D: el celular de Bruno, la tablet del mostrador y la de la mano
  { const m = t >= P2 ? "q5" : t >= T.p4i ? "p5" : "p3"; if (m !== cB) { cB = m; dibujarCelB(pantB.userData.x, 520, 1060, m); pantB.needsUpdate = true; } }
  { const m = t >= P2 ? (t >= T.cero ? "m1" : "m0") : ""; if (m && m !== cM) { cM = m; dibujarOcupacion(pantT.userData.x, 900, 1272, { cero: m === "m1" ? 1 : 0 }); pantT.needsUpdate = true; dibujarCheckin(pantH.userData.x, 900, 1272, { ingreso: false, toque: 0 }); pantH.needsUpdate = true; } }
}

// =====================================================================================================
// LAS TARJETAS (globos, chips, rótulos)
// =====================================================================================================
// el globo de un audio del papá de Coco: avatar + play + onda arriba, el texto abajo
function crearGloboAudio(lineas, px = 64) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px);
  const limpio = (l) => l.replace(/[[\]]/g, "");
  const anchoT = Math.max(560, ...lineas.map((l) => med.measureText(limpio(l)).width + (l.includes("[") ? px * 0.5 : 0)));
  const cabH = 120, Wg = Math.round(anchoT + px * 1.2), H = Math.round(lineas.length * px * 1.22 + px * 0.7 + cabH);
  return crearTarjeta(Wg, H, (x, w, h) => {
    avatar(x, FOTO.gerardo, 76, 70, 46); x.fillStyle = "#1f3254"; x.font = F(800, 42); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Papá de Coco", 140, 46);
    onda(x, 144, 92, Math.min(w - 170, 460), "#1f3254", 0.6);
    lineas.forEach((l, i) => textoSel(x, l, w / 2, cabH + (h - cabH) / 2 + (i - (lineas.length - 1) / 2) * px * 1.22 - 4, px));
  });
}
const GL = {
  c2010: chip("24 de diciembre, 20:10.", 54), c2130: chip("21:30.", 62), c2240: chip("22:40.", 62), c2358: chip("23:58.", 62), c0000: chip("00:00.", 62),
  nov: chip("Noviembre.", 62), c20: chip("20 de diciembre.", 58), c2010b: chip("24 de diciembre, 20:10.", 54), c0000b: chip("00:00.", 62),
  w1: crearGlobo(["Bruno, ¿me lo cuidás?", "Es una noche [nomás.]"], 62),
  b2: crearGlobo(["¿Hasta [cuándo?]"], 78),
  w3: crearGlobo(["Hasta el [dos.]"], 80),
  w4: crearGlobo(["Ese está [vacío.]"], 72),
  b5: crearGlobo(["Es de [Coco.]"], 76),
  w6: crearGlobo(["¿Y [Coco?]"], 80),
  b7: crearGlobo(["[Viene.]"], 84),
  ll: crearGlobo(["[Lleno.]"], 84),
  cont: crearTarjeta(860, 112, () => {}, { fondo: "#16243d", borde: C.cr }),
  rPlata: crearRotulo([["Canil 6 vacío: 9 noches × $ 900", null, 50], ["$ 8.100 perdidos", ROJO_T, 74], ["y les dijimos que no a 3", null, 46]], 52),
  g8: crearGloboAudio(["Al final a Coco", "lo llevamos a la [playa.]"], 62),
  g9: crearGloboAudio(["¿Me lo guardás", "para [Turismo?]"], 66),
  b10: crearGlobo(["[Reservado.]"], 80),
  g12: crearGlobo(["Bruno, guardame a Coco", "para las [fiestas.]"], 60),
  b13: crearGlobo(["Te mando el [link.]"], 70),
  rq1: crearRotulo([["Tu cliente ve el cupo", "#5ce611", 52], ["y reserva con seña", "#5ce611", 52]], 52),
  rq2: crearRotulo([["El lugar que se libera", "#5ce611", 52], ["le llega a la lista de espera", "#5ce611", 52]], 52),
  walter20: chip("Walter · 20 de diciembre.", 54),
  w1b: crearGlobo(["Bruno, ¿me lo cuidás?", "Es una noche [nomás.]"], 62),
  b14: crearGlobo(["Nueve. Ya las", "[reservaste.]"], 72),
  i15: crearGlobo(["¿Y [Coco?]"], 80),
  b16: crearGlobo(["[Avisó.]"], 84),
  rq4: crearRotulo([["6 de 6, todas las noches", "#5ce611", 56]], 56),
  b17: crearGlobo(["[Reservado.]"], 80),
};
let contK = -1;
function ponerCont(t, cx, cy, orden = 2) {
  const n = T.cont.filter((c) => t >= c).length; if (!n) return;
  if (n !== contK) { contK = n; redibujar(GL.cont, (x, W, H) => { x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 56); const full = "Dijimos que no: 1 → 2 → 3", w = x.measureText(full).width, X = (W - w) / 2; x.fillStyle = ROJO_T; x.fillText(["Dijimos que no: 1", "Dijimos que no: 1 → 2", full][n - 1], X, H / 2 + 3); }); }
  const tn = T.cont[n - 1];
  ponerGlobo(GL.cont, cx, cy, n === 1 ? 0.75 + 0.25 * bk(sg(t, tn, tn + 0.18)) : 1 + 0.06 * Math.sin(sg(t, tn, tn + 0.2) * Math.PI), null, orden);
}
const GUIAS = [crearGuia(), crearGuia()];

// =====================================================================================================
// LUGARES
// =====================================================================================================
const BR_M = { x: 0.85, z: 0.58 };                     // Bruno detrás del mostrador
const WA_P = { x: -0.4, z: -0.72 };                    // Walter, recién entrado
const SI_P = { x: -0.95, z: -0.5 };                    // Simón, sentado al lado
const GE_P = { x: 0.62, z: -0.55 };                    // el papá de Coco en el mostrador (Q1)
const IN_D = { x: XR - 0.35, z: (DZ0 + DZ1) / 2 };     // Inés en la puerta del consultorio (Q4)
const IN_C = { x: 0.62, z: 0.98 };                     // Inés a cámara (cierre), delante del mostrador
const BR_6 = { x: 0.78, z: -2.42 };   // (r1) más a la derecha: la cabeza queda fuera del detalle de la tiza                    // Bruno frente al canil 6 (la tiza)
const giroA = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
CUAD.position.set(0.55, MOS.alto, MOS.z + 0.05); CUAD.rotation.y = Math.PI + 0.2;
TEL.position.set(1.32, MOS.alto, MOS.z - 0.02); TEL.rotation.y = Math.PI - 0.3;
TABM.position.set(1.15, MOS.alto, MOS.z + 0.05); TABM.rotation.y = Math.PI + 0.35;
MATE.position.set(1.42, MOS.alto, MOS.z + 0.14);
// =====================================================================================================
// CÁMARA: PLANOS [nombre, desde, claves | null (inserto)]; clave [t, px, py, pz, mx, my, mz, fov]
// =====================================================================================================
const CK = (globalThis.__CK || {});
const K0 = CK.K0 || [0.2, 1.72, 2.85, -0.5, 1.36, -1.8, 48];          // el cuadro 0 (y Q3): por encima del hombro de Bruno
const K0b = CK.K0b || [0.18, 1.72, 2.5, -0.5, 1.36, -1.8, 47];
const KB = CK.KB || [-1.05, 1.78, -0.6, 0.85, 1.5, 0.6, 48];      // contraplano: Bruno (por detrás de Walter)
const KW = CK.KW || [0.4, 1.75, 1.4, -0.3, 1.2, -0.72, 48];      // Walter de frente (desde el mostrador)
const KB2 = CK.KB2 || [-0.2, 1.8, -1.3, 0.75, 1.25, 0.35, 42];    // Bruno abre el cuaderno
const KC6 = CK.KC6 || [0.32, 1.0, -0.95, 0.03, 0.62, -2.75, 44];    // el canil 6 vacío
const KTEL = CK.KTEL || [0.05, 1.72, -1.15, 0.85, 1.38, 0.55, 46];    // Bruno con el tubo
const KB3 = CK.KB3 || [0.1, 1.72, -1.4, 0.85, 1.36, 0.55, 46];       // Bruno de cerca con el celular
const KPIZ = CK.KPIZ || [-0.34, 0.9, -1.62, 0.1, 0.66, -2.72, 49]; // la pizarrita del 6
const KG = CK.KG || [-0.25, 1.35, 0.9, -0.63, 1.45, -2.9, 54];      // la guardería entera con la ventana (los aullidos)
const KQ1 = CK.KQ1 || [2.3, 1.75, 1.4, 0.6, 1.3, -0.1, 52];        // el papá de Coco con Coco en brazos
const KQ4 = CK.KQ4 || [1.25, 1.9, 3.2, 1.0, 1.25, -0.6, 50];     // Inés en la puerta, Bruno, los caniles
const KP5R = CK.KP5R || [-0.05, 1.35, -1.55, 0.6, 1.1, -2.55, 44];   // (r2) Bruno de 3/4 escribiendo: "Reservado."
const KSAL = CK.KSAL || [1.0, 1.75, 2.3, -1.45, 1.15, -1.2, 50];   // (r2) Walter sale por la puerta de vidrio
const KQ1B = CK.KQ1B || [-0.2, 1.7, -0.9, 0.85, 1.42, 0.58, 46];   // (r1) contraplano de Bruno en Q1 ("Te mando el link.")
const KQ4B = CK.KQ4B || [1.5, 1.85, -1.1, 0.85, 1.45, 0.58, 44];   // (r1) Bruno de 3/4 para "Avisó."
const KC = CK.KC || [0.55, 1.4, 3.6, 0.5, 1.0, -0.2, 44];        // el cierre
const off = (k, d) => k.map((v, i) => v + (d[i] ?? 0));
const PLANOS = [
  ["P1", 0, [[0, ...K0], [T.p1b, ...K0b]]],
  ["P1b", T.p1b, [[T.p1b, ...KB], [T.p1c, ...off(KB, [0.04, 0, 0.04, 0, 0, 0, -1])]]],
  ["P1c", T.p1c, [[T.p1c, ...KW], [T.p2, ...off(KW, [-0.04, 0, -0.06, 0, 0, 0, -1])]]],
  ["P2", T.p2, [[T.p2, ...KB2], [T.p2i, ...off(KB2, [0.03, -0.05, 0.05, 0, 0, 0, -2])]]],
  ["P2i", T.p2i, null],
  ["P2v", T.p2v, [[T.p2v, ...K0b], [r2(T.w4 + 0.3), ...off(K0b, [-0.1, -0.15, -0.6, 0.15, -0.3, 0, -4])], [r2(T.p2b - 0.35), ...KC6], [T.p2b, ...off(KC6, [0, 0, -0.04, 0, 0, 0, 0])]]],
  ["P2b", T.p2b, [[T.p2b, ...KB], [T.p2c, ...off(KB, [0.04, 0, 0.04, 0, 0, 0, -1])]]],
  ["P2c", T.p2c, [[T.p2c, ...KW], [T.p2d, ...off(KW, [-0.03, 0, -0.05, 0, 0, 0, -1])]]],
  ["P2d", T.p2d, [[T.p2d, ...off(KB, [0.1, 0, 0.12, 0, 0, 0, -4])], [T.p2e, ...off(KB, [0.14, 0, 0.18, 0, 0, 0, -6])]]],
  ["P2e", T.p2e, [[T.p2e, ...KSAL], [T.p3, ...off(KSAL, [0, 0, -0.08, 0, 0, 0, 0])]]],
  ["P3", T.p3, [[T.p3, ...KTEL], [T.p3i, ...off(KTEL, [0.02, 0, 0.06, 0, 0, 0, -1])]]],
  ["P3i", T.p3i, null],
  ["P4i", T.p4i, null],
  ["P4b", T.p4b, [[T.p4b, ...KB3], [T.p4c, ...off(KB3, [0.02, 0, 0.08, 0, 0, 0, -2])]]],
  ["P4c", T.p4c, [[T.p4c, ...off(KC6, [0, 0.1, 0.3, 0, 0, 0, 4])], [T.p5, ...off(KC6, [0, 0.05, 0.12, 0, 0, 0, 2])]]],
  ["P5", T.p5, [[T.p5, ...KB3], [T.p5p, ...off(KB3, [0.02, 0, 0.08, 0, 0, 0, -2])]]],
  ["P5p", T.p5p, [[T.p5p, ...KPIZ], [T.p5g, ...off(KPIZ, [0, 0.02, 0.06, 0, 0, 0, -2])]]],
  ["P5g", T.p5g, [[T.p5g, ...KG], [P1, ...off(KG, [0, 0.03, -0.2, 0, 0, 0, -1])]]],
  // ---- parte 2 ----
  ["Q1", P2, [[P2, ...KQ1], [T.q1i, ...off(KQ1, [-0.04, 0, -0.1, 0, 0, 0, -1])]]],
  ["Q1b", T.q1b, [[T.q1b, ...KQ1B], [T.q1i, ...off(KQ1B, [0.03, 0, 0.04, 0, 0, 0, -1])]]],
  ["Q1i", T.q1i, null],
  ["Q2", T.q2, null],
  ["Q2w", T.q2w, null],
  ["Q3", T.q3, [[T.q3, ...K0], [T.q3b, ...K0b]]],
  ["Q3b", T.q3b, [[T.q3b, ...KB], [T.q3i, ...off(KB, [0.04, 0, 0.04, 0, 0, 0, -1])]]],
  ["Q3i", T.q3i, null],
  ["Q4", T.q4, [[T.q4, ...KQ4], [T.q4t, ...off(KQ4, [0.05, 0, -0.12, 0, 0, 0, -1])]]],
  ["Q4b", T.q4b, [[T.q4b, ...KQ4B], [T.q4t, ...off(KQ4B, [0.03, 0, 0.04, 0, 0, 0, -1])]]],
  ["Q4t", T.q4t, null],
  ["Q5", T.q5, null],
  ["Q5b", T.q5b, [[T.q5b, ...KB3], [r2(T.aulla2 - 0.15), ...off(KB3, [0.0, 0, 0.05, 0, 0, 0, -1])]]],
  ["Q5g", r2(T.aulla2 - 0.15), [[r2(T.aulla2 - 0.15), ...KG], [T.c, ...off(KG, [0, 0.03, -0.15, 0, 0, 0, -1])]]],
  ["C", T.c, [[T.c, ...KC], [DUR, ...off(KC, [0, 0, -0.12, 0, 0, 0, 0])]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.3) { console.error(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s), se saca`); PLANOS.splice(i, 1); } }

// =====================================================================================================
// POSES
// =====================================================================================================
const G_BW = giroA(BR_M, WA_P), G_WB = giroA(WA_P, BR_M), G_BG = giroA(BR_M, GE_P), G_GB = giroA(GE_P, BR_M);
const BOLSA_L = V3(0.0, 0.1, 0.3);                     // la bolsa de 15 kg abrazada adelante (en el cuerpo de Walter)
const CAMITA_L = V3(-0.31, 0.34, -0.06);                 // la camita bajo el brazo derecho (r1: más afuera, se ve)
function poseBruno(t) {
  const pa = planoActual, p2 = t >= P2;
  const base = { x: BR_M.x, z: BR_M.z, giro: G_BW };
  // ---- frente al canil 6: borra y escribe con la tiza (P5p, P5g) ----
  if (pa === "P5p" || pa === "P5r" || pa === "P5g") {
    const p = poseEn(t, [
      [0, { x: BR_6.x, z: BR_6.z, giro: -1.95, inclina: 0.3, ...aC(0.0, 0.35), ...CARA.resignado, ojos: { abiertos: 0.6, tension: 0.4, y: -0.6 }, manoD: [-0.2, 0.2, 0.3], manoI: [0.25, 0.05, 0.12], codoD: [-0.8, -0.5, 0], codoI: [0.8, -0.6, 0] }],
      [r2(T.p5g), { inclina: 0.05, ...aC(-0.4, 0.0), ...CARA.resignado, ojos: { abiertos: 0.55, tension: 0.5 }, manoD: [-0.26, 0.0, 0.1] }, 0.3],
    ]);
    if (pa === "P5p" || pa === "P5r") {   // la mano derecha sobre la pizarrita: primero borra (zigzag), después escribe (avanza)
      const b = sg(t, T.borra, T.escribe - 0.05), e = sg(t, T.escribe, T.escribe + 0.85);
      const cx = C6.x - 0.12 + (t < T.escribe ? 0.3 * b + Math.sin(b * 30) * 0.03 : 0.3 * e), cy = PIZ6.position.y - 0.16 + (t < T.escribe ? Math.cos(b * 30) * 0.015 : Math.sin(e * 40) * 0.008);
      manoA(bruno, p, "D", V3(cx, cy, ZC + 0.13), 1, [-0.8, -0.6, -0.1]);
    }
    p.t = t; bocaVoz(p, t, T.b10, ENV.b10, 0.5); return p;
  }
  // ---- con el celular (P5; Q5b) ----
  if (pa === "P5" || pa === "Q5b" || pa === "P4b") {
    const gC = giroA(BR_M, { x: 0.25, z: -0.95 });
    const t0 = pa === "P5" ? T.p5 : T.q5b;
    const p = poseEn(t, pa === "P5" || pa === "P4b" ? [
      [0, { ...base, giro: gC, ...aC(0.0, 0.32), ...CARA.neutra, ojos: { abiertos: 0.9, y: -0.6 }, cejas: { alto: 0.3, ang: 0.1 }, ...BRAZOS.celular, manoI: [0.075, 0.46, 0.3], manoD: [-0.075, 0.46, 0.3] }],
      [r2(T.g9 + 0.9), { ...aC(0.0, 0.25), ...CARA.incredula, ojos: { abiertos: 0.85, y: -0.3 } }, 0.3],
      [r2(T.g9 + LEN.g9 + 0.15), { ...aC(-0.1, 0.05), ...CARA.resignado, ojos: { abiertos: 0.55, tension: 0.5, y: 0 } }, 0.3],
    ] : [
      [0, { ...base, giro: gC, ...aC(0.0, 0.3), ...BUENA, cejas: { alto: 0.55, ang: 0.4, asim: 0 }, ...BRAZOS.celular }],
      [r2(T.b17 + LEN.b17 + 0.05), { ...aC(-0.1, 0.2), ...FELIZ, cejas: { alto: 0.6, ang: 0.4, asim: 0 } }, 0.3],
    ]);
    p.t = t; bocaVoz(p, t, T.b17, ENV.b17, 0.55); return p;
  }
  // ---- P3: el teléfono del mostrador (el tubo a la oreja): "Lleno." ----
  if (pa === "P3") {
    const p = poseEn(t, [[0, { ...base, giro: giroA(BR_M, { x: 0.05, z: -1.15 }) + 0.15, ...aC(0.15, 0.1), ...CARA.resignado, ojos: { abiertos: 0.65, tension: 0.4 }, manoI: [0.16, 0.62, 0.1], codoI: [0.8, -0.3, 0.1], manoD: [-0.3, 0.3, 0.32] }]]);
    p.t = t; return p;
  }
  // ---- P2: abre el cuaderno ----
  if (pa === "P2") {
    const p = poseEn(t, [[0, { ...base, giro: G_BW + 0.15, inclina: 0.12, ...aC(0.0, 0.3), ...LEE, manoI: [0.12, 0.42, 0.4], manoD: [-0.12, 0.42, 0.42] }]]);
    p.t = t; return p;
  }
  // ---- parte 2 ----
  if (p2 && t < T.q3) {   // Q1 (noviembre): con el papá de Coco
    const p = poseEn(t, [[0, { ...base, giro: G_BG, ...aC(0.0, 0.05), ...BUENA, ...BRAZOS.apoyado }], [T.q1b, { ...aC(0.0, 0.2), ...MEDIA, ...BRAZOS.celular, manoI: [0.075, 0.46, 0.3], manoD: [-0.075, 0.46, 0.3] }, 0.01]]);   // (r3) el gesto arranca después del corte a Q1b
    p.t = t; bocaVoz(p, t, T.b13, ENV.b13, 0.55); return p;
  }
  if (p2 && t >= T.q4) {   // Q4: con la tablet del mostrador, Inés en la puerta
    const p = poseEn(t, [[0, { ...base, giro: giroA(BR_M, IN_D) - 0.5, ...aC(0.0, 0.3), ...BUENA, ojos: { abiertos: 0.9, y: -0.5 }, ...BRAZOS.apoyado }], [r2(T.i15 + 0.3), { ...aC(0.55, 0.15), ...MEDIA }, 0.25], [r2(T.b16 + LEN.b16 + 0.1), { ...aC(0.1, 0.3), ...BUENA }, 0.3]]);
    p.t = t; bocaVoz(p, t, T.b16, ENV.b16, 0.55); return p;
  }
  // ---- P1, P1b, P1c, P2v, P2b (y Q3, Q3b: el mismo 24 a las 20:10) ----
  const q3 = p2;
  const p = poseEn(t, q3 ? [
    [0, { ...base, ...aC(0.0, 0.05), ...BUENA, ...BRAZOS.apoyado }],
    [r2(T.b14 - 0.15), { ...aC(0.0, 0.1), ...MEDIA, manoI: [0.12, 0.36, 0.32], manoD: [-0.12, 0.36, 0.32], codoI: [0.6, -0.8, -0.3], codoD: [-0.6, -0.8, -0.3] }, 0.3],
  ] : [
    [0, { ...base, ...aC(0.0, 0.05), ...CARA.neutra, ...BRAZOS.apoyado }],
    [r2(T.w1 + 1.6), { ...aC(0.0, 0.1), ...CARA.incredula, ojos: { abiertos: 0.85, y: 0.1 }, cejas: { alto: 0.45, ang: 0.2, asim: 0.4 } }, 0.3],   // mira la bolsa
    [r2(T.b2 + LEN.b2 + 0.1), { ...aC(0.0, 0.05), ...SECO }, 0.25],
    [r2(T.w3 + 0.3), { ...aC(0.05, 0.0), ...CARA.incredula, cejas: { alto: 0.6, ang: 0.3, asim: 0 } }, 0.2],
    [r2(T.w4 + 0.3), { ...aC(-0.35, 0.15), ...SECO }, 0.3],
    [r2(T.b5 + LEN.b5), { ...aC(0.0, 0.05), ...SECO }, 0.25],
    [r2(T.b7 - 0.5), { ...aC(-0.45, 0.0), ...CARA.esperanza, ojos: { abiertos: 0.95, x: -0.5 } }, 0.4],   // mira la puerta
  ]);
  p.t = t;
  for (const [v, t0] of [["b2", T.b2], ["b5", T.b5], ["b7", T.b7], ["b14", T.b14]]) bocaVoz(p, t, t0, ENV[v], 0.55);
  return p;
}
function poseWalter(t) {
  const p2 = t >= P2, tt = p2 ? t - T.q3 : t;   // Q3 = P1 (el mismo cuadro, el mismo audio)
  const p = poseEn(tt, [
    [0, { x: WA_P.x, z: WA_P.z, giro: G_WB, ...aC(0.0, 0.0), ...CARA.sonrisa, cejas: { alto: 0.35, ang: 0.15 } }],
    [r2(T.w1 + 1.6), { ...aC(0.05, 0.02, 0.1), ...BUENA, cejas: { alto: 0.55, ang: 0.2, asim: 0.4 } }, 0.3],   // "una noche nomás"
    [r2(T.w3 - 0.1), { ...aC(0.0, 0.0, -0.08), ...MEDIA, aplasta: 0.05 }, 0.2],   // se encoge de hombros
    [r2(T.w4 - 0.15), { ...aC(-0.55, -0.12, 0.05), ...BUENA, cejas: { alto: 0.5, ang: 0.0 } }, 0.3],   // señala con el mentón el canil 6
    [r2(T.w6 - 0.1), { ...aC(-0.2, 0.0, 0.06), ...CARA.neutra, cejas: { alto: 0.4, ang: 0.3 } }, 0.25],
    [r2(T.b7 + 0.3), { ...aC(0.0, 0.05), ...CARA.resignado, boca: { sonrisa: 0.3, abierta: 0, ancho: 1 } }, 0.3],
  ]);
  if (!p2 && t >= T.vase) { const u = sg(t, T.vase, T.vase + 1.0); p.giro = lerp(G_WB, -1.75, eio(sg(u, 0, 0.3))); p.x = lerp(WA_P.x, XL + 0.35, eio(u)); p.z = lerp(WA_P.z, (PZ0 + PZ1) / 2, eio(u)); p.paso = 1; }
  // la bolsa en la mano derecha, la camita bajo el brazo izquierdo (con la correa)
  p.manoD = [-0.2, 0.12, 0.3]; p.codoD = [-0.9, -0.5, 0.0]; p.dedoD = 0;   // (r2) las manos agarran la bolsa por los costados
  p.manoI = [0.2, 0.12, 0.3]; p.codoI = [0.9, -0.5, 0.0]; p.dedoI = 0;
  p.t = t;
  if (!p2) { bocaVoz(p, t, T.w1, ENV.w1, 0.6); bocaVoz(p, t, T.w3, ENV.w3, 0.6); bocaVoz(p, t, T.w4, ENV.w4, 0.6); bocaVoz(p, t, T.w6, ENV.w6, 0.6); }
  else bocaVoz(p, t, T.w1b, ENV.w1, 0.6);
  return p;
}
function poseGerardo(t) {
  const p = poseEn(t, [[0, { x: GE_P.x, z: GE_P.z, giro: G_GB, ...aC(0.0, 0.05), ...BUENA, manoI: [0.3, 0.16, 0.28], manoD: [0.02, 0.14, 0.36], codoI: [0.8, -0.6, 0], codoD: [-0.8, -0.6, 0] }], [r2(T.g12 + LEN.g12), { ...aC(0.15, 0.2, 0.1), ...FELIZ }, 0.3]]);
  p.t = t; bocaVoz(p, t, T.g12, ENV.g12, 0.6); return p;
}
function poseInes(t) {
  if (planoActual === "C") {
    const p = poseEn(t, [[0, { x: IN_C.x, z: IN_C.z, giro: 0.0, ...aC(0.0, 0.02), ...CARA.sonrisa, manoI: [0.24, 0.0, 0.14], codoI: [0.8, -0.6, -0.1], manoD: [-0.2, 0.14, 0.38], dedoD: 1, codoD: [-0.8, -0.6, -0.1] }], [r2(T.i18 + 1.3), { ...aC(0.05, 0.0, 0.06), ...BUENA }, 0.5], [r2(T.i18 + 2.6), { ...aC(0.0, 0.02, 0.0), ...FELIZ }, 0.5]]);   // (r1) señala la tarjeta
    p.t = t; bocaVoz(p, t, T.i18, ENV.i18, 0.55); return p;
  }
  const g = giroA(IN_D, BR_M);
  const p = poseEn(t, [[0, { x: IN_D.x, z: IN_D.z, giro: g, inclina: 0.12, ...aC(0.0, 0.0), ...CARA.neutra, ojos: { abiertos: 1, tension: 0 }, cejas: { alto: 0.55, ang: 0.15 }, ...BRAZOS.costado }], [r2(T.i15 + LEN.i15 + 0.1), { ...aC(-0.25, 0.1), ...CARA.incredula, ojos: { abiertos: 1 } }, 0.25], [r2(T.b16 + 0.3), { ...aC(-0.1, 0.05), ...BUENA }, 0.25]]);
  p.t = t; bocaVoz(p, t, T.i15, ENV.i15, 0.6); return p;
}
// los perros de los caniles: echados, contentos; en el aullido, la cabeza arriba y la boca abierta
function poseHuesped(i, t, aulla) {
  const n = i + 1, c = canil(n);
  const u = aulla >= 0 ? sg(t, aulla + i * 0.07, aulla + 0.25 + i * 0.07) * (1 - sg(t, aulla + 1.35, aulla + 1.6)) : 0;
  const k = eio(u);
  return { x: c.x - 0.02, y: c.y + 0.035, z: ZC - CD / 2 - 0.08, giro: [0.2, -0.25, 0.1, -0.15, 0.25, 0.0][i], echado: 1 - k * 0.6, sentado: k * 0.6,
    cola: 0.35 + 0.3 * ((i * 7) % 3) / 2, orejas: lerp(0.7, 0.25, k), cejas: lerp(0.3, 0.6, k), jadeo: lerp(i % 2 ? 0.3 : 0, 0.75, k), ojos: { abiertos: lerp(1, 0.15, k) },
    cabeza: { giro: lerp([0.25, -0.2, 0.1, -0.3, 0.2, -0.15][i] + 0.06 * Math.sin(t * 1.3 + i), 0, k), asiente: lerp(-0.05, -0.45, k), ladea: lerp(0.1, 0.0, k) }, t: t + i * 0.7 };
}
function poseSimon(t) {
  const p2 = t >= P2, pa = planoActual;
  if (p2 && t >= T.q4) { const p = poseHuesped(5, t, pa === "Q5g" ? T.aulla2 : -1); return { ...p, giro: 0.0, echado: 1, sentado: 0, z: ZC - CD / 2 - 0.08, enCanil: true }; }
  const g = 0.4;
  const p = { x: SI_P.x, z: SI_P.z, giro: g, sentado: 1, cola: 0.7, orejas: 0.6, cejas: 0.3, jadeo: 0.55, cabeza: { giro: 0.25, asiente: -0.1, ladea: 0.12 }, t };
  if (!p2 && t >= T.vase) { const u = sg(t, T.vase + 0.05, T.vase + 1.0); p.x = lerp(SI_P.x, XL + 0.45, eio(u)); p.z = lerp(SI_P.z, (PZ0 + PZ1) / 2 + 0.3, eio(u)); p.sentado = 1 - eio(sg(t, T.vase, T.vase + 0.4)); /* (r3) se para en 0,4 s */ p.paso = p.sentado < 0.5 ? 1 : 0; p.giro = lerp(g, -1.6, eio(sg(u, 0, 0.3))); }
  return p;
}

// =====================================================================================================
// RENDER
// =====================================================================================================
function luces(noche) {
  scene.background.set(0x0b1220);
  cielo.color.set(0xf8faf8); cielo.groundColor.set(0x8a8a80); cielo.intensity = noche ? 1.7 : 1.95; relleno.intensity = 0.75; sol.intensity = noche ? 1.2 : 1.45; sol.color.set(noche ? 0xfff4e6 : 0xf6f8ff);
  sol.position.set(1.4, 6.5, 2.4); sol.target.position.set(-0.2, 0.5, -1.0); relleno.position.set(1, 3, 9); relleno.target.position.set(0, 1, 0);
  sol.target.updateMatrixWorld(); relleno.target.updateMatrixWorld();
  CALLE.material.color.set(noche ? 0x16243d : 0xcfe0ea); CIELO.material.color.set(noche ? 0x0f1a30 : 0xbcd9ea);
}
const coronilla = (per, dy = 0.02, dz = 0) => { per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(0, 0.585 + dy, dz)); };
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const p2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, ins = pl[2] === null;
  const dia = p2 && t < T.q3;                                   // noviembre (Q1) y el 20/12 (Q2): de día
  luces(!dia);
  dibujarInterfaz(t);
  // ---- quién está ----
  const enWalter = (!p2 && t < T.p3) || (p2 && t >= T.q3 && t < T.q4);
  const vis = {
    bruno: !ins && pa !== "P4c" && pa !== "C" && pa !== "P5g" && pa !== "Q5g", walter: !ins && enWalter, gerardo: !ins && (pa === "Q1" || pa === "Q1b"), ines: !ins && (pa === "Q4" || pa === "Q4b" || pa === "C"),
    simon: !ins && (enWalter || (p2 && t >= T.q4)), coco: !ins && (pa === "Q1" || pa === "Q1b"), toto: !ins,
  };
  bruno.raiz.visible = vis.bruno; walter.raiz.visible = vis.walter; gerardo.raiz.visible = vis.gerardo; ines.raiz.visible = vis.ines;
  simon.raiz.visible = vis.simon; coco.raiz.visible = vis.coco;
  for (const d of HUESPED) d.raiz.visible = !ins;
  for (const o of CARTEL_G) o.visible = !(pa === "P1" || pa === "Q3" || pa === "C" || pa === "Q4" || pa === "P2e" || pa === "Q1" || pa === "Q1b" || pa === "P5g" || pa === "Q5g");   // (r1) donde quedaba cortado o debajo de un chip
  GORRO.visible = !dia; for (const o of PELO_ARRIBA) o.visible = dia;
  // ---- los perros de la guardería ----
  const aulla = pa === "P5g" ? T.aulla : pa === "Q5g" ? T.aulla2 : -1;
  HUESPED.forEach((d, i) => { if (false && i === 0 && pa === "C") { ponerPerro(d, { x: -0.12, y: MOS.alto, z: MOS.z, giro: 0.15, sentado: 1, cola: 0.9, orejas: 0.95, cejas: 0.5, jadeo: 0.45, cabeza: { giro: -0.1, asiente: -0.06, ladea: 0.14 + 0.05 * Math.sin(t * 2) }, t }); return; } ponerPerro(d, poseHuesped(i, t, aulla)); });
  MONO.visible = true;
  if (vis.simon) { const ps = poseSimon(t); simon.raiz.scale.setScalar(ps.enCanil ? 0.72 : 1); ponerPerro(simon, ps); }
  // ---- las pizarritas y la reja del 6 ----
  { const imp = t >= P2; PIZ6.scale.setScalar(imp ? 0.6 : 1); PIZ6.position.set(C6.x + (imp ? 0.13 : 0), C6.y + C6.h - (imp ? 0.15 : 0.25), ZC + 0.05); }
  dibujarPiz6(t >= P2 ? { modo: (t >= T.q3 || dia) ? "impreso" : "impreso" } : { modo: "tiza", borra: Math.round(sg(t, T.borra, T.escribe) * 10) / 10, escribe: Math.round(sg(t, T.escribe, T.escribe + 0.85) * 14) / 14 });
  // ---- poses ----
  if (vis.bruno) bruno.poner(poseBruno(t));
  bruno.cabeza.visible = pa !== "P5p";   // (r1) en el detalle de la tiza solo entra el brazo: la cabeza asomaba cortada en la esquina
  if (vis.walter) walter.poner(poseWalter(t));
  if (vis.gerardo) gerardo.poner(poseGerardo(t));
  if (vis.ines) ines.poner(poseInes(t));
  if (window.__oc) { for (const n of window.__oc.split(",")) ({ bruno, walter, gerardo, ines, simon })[n].raiz.visible = false; }
  // ---- los objetos de mano ----
  BOLSA.visible = CAMITA.visible = CORREA.visible = vis.walter;
  if (vis.walter) {
    walter.raiz.updateMatrixWorld(true); walter.cuerpo.getWorldQuaternion(_q);
    BOLSA.position.copy(walter.cuerpo.localToWorld(BOLSA_L.clone())); BOLSA.quaternion.copy(_q); BOLSA.rotateZ(0.06); BOLSA.rotateX(-0.08);
    CAMITA.position.copy(walter.cuerpo.localToWorld(CAMITA_L.clone())); CAMITA.quaternion.copy(_q); CAMITA.rotateY(Math.PI / 2);
    if (vis.simon) { simon.collar.updateMatrixWorld(true); entre(CORREA, manoMundo(walter, "D", _a).add(V3(0, -0.04, 0.0)), simon.collar.localToWorld(V3(0, -0.02, 0.1)), 0.008); } else CORREA.visible = false;
  }
  if (vis.coco) { gerardo.raiz.updateMatrixWorld(true); gerardo.cuerpo.getWorldQuaternion(_q); const c = gerardo.cuerpo.localToWorld(V3(0.17, 0.1, 0.25)); ponerPerro(coco, { x: c.x, y: c.y, z: c.z, giro: G_GB + 0.4, sentado: 1, cola: 0.9, orejas: 1, jadeo: 0.6, cejas: 0.4, cabeza: { giro: -0.3, asiente: -0.05, ladea: 0.15 }, t }); }
  CUAD.visible = !p2; { const u = pa === "P2" ? eio(sg(t, T.abre, T.abre + 0.35)) : t >= T.p2 && !p2 ? 1 : 0; CUAD_TAPA.rotation.z = -u * Math.PI * 0.9; CUAD_TAPA.position.x = 0; }
  TEL.visible = true; TUBO.visible = true;
  if (pa === "P3" && vis.bruno) { bruno.raiz.updateMatrixWorld(true); const w = bruno.cabeza.localToWorld(V3(0.31, 0.2, 0.1)); TEL.updateMatrixWorld(true); bruno.cabeza.getWorldQuaternion(_qh); TUBO.position.copy(TEL.worldToLocal(w)); TUBO.quaternion.copy(TEL.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(_qh)); TUBO.rotateZ(Math.PI / 2 - 0.25); }
  else { TUBO.position.set(0, 0.085, -0.04); TUBO.rotation.set(0, 0, 0); }
  CABLE.visible = TEL.visible; { TEL.updateMatrixWorld(true); const a = TEL.localToWorld(V3(-0.09, 0.04, 0.05)), b = TUBO.localToWorld(V3(-0.15, -0.03, 0)); entre(CABLE, a, b, 0.008); }
  TABM.visible = p2 && !dia;
  TABH.visible = vis.bruno && pa === "Q3b";
  if (TABH.visible) { bruno.cuerpo.getWorldQuaternion(_q); const a = manoMundo(bruno, "I", _a), b = manoMundo(bruno, "D", _b); TABH.position.copy(a).add(b).multiplyScalar(0.5).add(V3(0, 0.1, 0)); TABH.quaternion.copy(_q); TABH.rotateX(-0.5); TABH.rotateY(Math.PI); }
  celB.visible = vis.bruno && (pa === "P5" || pa === "P4b" || pa === "Q5b" || pa === "Q1b");
  if (celB.visible) { bruno.cuerpo.getWorldQuaternion(_q); const a = manoMundo(bruno, "I", _a), b = manoMundo(bruno, "D", _b); celB.position.copy(a).add(b).multiplyScalar(0.5).add(V3(0, 0.05, 0)); celB.quaternion.copy(_q); celB.rotateY(Math.PI); celB.rotateX(0.35);  }
  MATE.visible = pa !== "Q1" && pa !== "Q1b";
  if (pa === "Q5b" && vis.bruno && t >= T.b17 + LEN.b17 + 0.1) { bruno.cuerpo.getWorldQuaternion(_q); MATE.position.copy(manoMundo(bruno, "D", _a)).add(V3(0, -0.06, 0)); MATE.quaternion.identity(); } else { MATE.position.set(1.42, MOS.alto, MOS.z + 0.14); MATE.rotation.set(0, 0, 0); }
  TIZA.visible = (pa === "P5p" || pa === "P5r") && vis.bruno; if (TIZA.visible) { TIZA.position.copy(manoMundo(bruno, "D", _a)).add(V3(-0.07, -0.015, 0.05)); TIZA.rotation.set(0.3, 0, Math.PI / 2 - 0.25); }
  // los fuegos (00:00)
  ponerFuegos(t, pa === "P5g" ? T.fuegos - 0.3 : T.q5 - 0.3, (pa === "P5g") || (p2 && t >= T.q5 && !ins));
  // ---- cámara ----
  if (Array.isArray(pl[2])) ponerCam(catmull(pl[2], t), t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  // ---- insertos ----
  const INS = { P2i: INS_C, P3i: INS_A, P4i: INS_A, Q5: INS_A, Q1i: INS_P, Q2: INS_P, Q2w: INS_W, Q3i: INS_T, Q4t: INS_T }[pa];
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
  if (pa === "P1") { ponerGlobo(GL.c2010, 360, 416, 1, null); habla(GL.w1, walter, T.w1); }
  if (pa === "P1b") habla(GL.b2, bruno, T.b2);
  if (pa === "P1c") habla(GL.w3, walter, T.w3);
  if (pa === "P2v" && t >= T.w4) ponerGlobo(GL.w4, 540, 360, ent(T.w4), null, 1);   // (r2) fijo arriba: no salta durante el travelling
  if (pa === "P2b") habla(GL.b5, bruno, T.b5);
  if (pa === "P2c") habla(GL.w6, walter, T.w6);
  if (pa === "P2d") habla(GL.b7, bruno, T.b7);
  if (pa === "P2e") ponerCont(t, 540, 1560);
  if (pa === "P3") { ponerGlobo(GL.c2130, 230, 230, 1, null); habla(GL.ll, bruno, T.lleno1); ponerCont(t, 540, 1560); }
  if (pa === "P3i") { ponerGlobo(GL.c2240, 230, 150, 1, null); ponerCont(t, 540, 1600); }
  if (pa === "P4i") ponerGlobo(GL.c2358, 230, 150, 1, null);
  if (pa === "P4b") { const [cx, cy] = objPx(celB, V3(0, 0.08, 0)); ponerGlobo(GL.c2358, 230, 230, 1, null); ponerGlobo(GL.g8, 540, 1520, 1, [cx, cy], 1); }
  if (pa === "P4c") { ponerGlobo(GL.c2358, 230, 230, 1, null); ponerGlobo(GL.rPlata, 540, 1520, ent(T.rot), null, 2); }
  if (pa === "P5" && t >= T.g9) { const [cx, cy] = objPx(celB, V3(0, 0.08, 0)); ponerGlobo(GL.g9, 540, 1520, ent(T.g9), [cx, cy], 1); }
  if (pa === "P5p" && t >= T.b10) { const [hx, hy] = objPx(TIZA); ponerGlobo(GL.b10, Math.min(hx - 260, 640), 1500, ent(T.b10), [hx, hy + 30], 1); }   // (r2) el globo abajo, con la cola a la mano con la tiza
  if (pa === "P5g") ponerGlobo(GL.c0000, 230, 560, ent(T.p5g), null);
  if (pa === "Q1") { ponerGlobo(GL.nov, 260, 230, 1, null); habla(GL.g12, gerardo, T.g12); }
  if (pa === "Q1b") { ponerGlobo(GL.nov, 260, 230, 1, null); habla(GL.b13, bruno, T.b13); }
  if (pa === "Q1i" && t >= T.rq1) ponerGlobo(GL.rq1, 540, 150, ent(T.rq1), null, 1);
  if (pa === "Q2") ponerGlobo(GL.c20, 300, 150, 1, null);
  if (pa === "Q2w") { ponerGlobo(GL.walter20, 390, 150, 1, null); if (t >= T.rq2) ponerGlobo(GL.rq2, 540, 1560, ent(T.rq2), null, 1); }
  if (pa === "Q3") { ponerGlobo(GL.c2010b, 360, 416, 1, null); habla(GL.w1b, walter, T.w1b); }
  if (pa === "Q3b") habla(GL.b14, bruno, T.b14);
  if (pa === "Q4") habla(GL.i15, ines, T.i15);
  if (pa === "Q4b") habla(GL.b16, bruno, T.b16);
  if (pa === "Q4t" && t >= T.rq4) ponerGlobo(GL.rq4, 540, 150, ent(T.rq4), null, 1);
  if (pa === "Q5") ponerGlobo(GL.c0000b, 230, 150, 1, null);
  if (pa === "Q5b" && t >= T.b17) habla(GL.b17, bruno, T.b17);
  if (pa === "Q5g") ponerGlobo(GL.c0000b, 230, 560, 1, null);
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice() }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
