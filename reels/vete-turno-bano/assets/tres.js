// Capa 3D de vete-turno-bano (Three.js r170 local). Base técnica: reels/vete-historia (globos pegados a la cámara en
// píxeles de pantalla, fotos por render target, poses por claves, bocas por envolvente, PLANOS con Catmull-Rom,
// insertos a pantalla completa). renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF,
// Date.now ni azar sin semilla.
// TRES lugares: la sala de baño de Veterinaria Inés (x = BX: la bañera de acero elevada con el brazo en L y el lazo, el
// estante con el celular, la mesa de secado, el techo con el plafón), el consultorio (x = 0, el de vete-historia) y la
// recepción (x = VX, la de vete-castracion, para el cierre).
//   PARTE 1: sábado 10:40: "Toto. No te muevas." · la sacudida: "Te moviste." · Inés: "Bruno, ¿contestaste el celular?"
//            / "¿Con qué mano?" · la nariz en la pantalla: "jjjjjnnnn" / "¿Eso es un sí?" · 12:20: "Gracias, Bruno. Ya la
//            bañé yo." · "Una pregunta: ¿cómo saco el jabón del techo?" / "No sale." (y le cae un copo)
//   PARTE 2: el mismo sábado con el agente de IA: el chat se contesta solo y agenda a Mora 12:30 · "No te moviste." ·
//            "Con ninguna." · el panel de la tablet · "A Luna la llamo yo." · "Casi la baño yo." / "El techo lo pongo
//            yo." · Inés: "Comentá AGENTE…"
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, CARA, BRAZOS, MARCA, PIEL, PELO, poseEn, pegarACamara, crearCelular, crearTablet } from "./personajes.js";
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
// =====================================================================================================
// LOS SETS: el consultorio (x = 0), la sala de baño (x = BX) y la recepción (x = VX). La cámara salta con los cortes.
// =====================================================================================================
const BX = 40, VX = 80;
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
// un racimo de espuma: n esferas de varios tamaños fusionadas (una sola malla). R = radio del racimo; sy aplasta
function racimo(n, R, seed, sy = 1, sx = 1, sz = 1) {
  const g = new THREE.Group(), a = rng(seed);
  for (let i = 0; i < n; i++) {
    const r = R * (0.42 + 0.3 * a()), d = i === 0 ? 0 : R * (0.35 + 0.5 * a()), th = a() * 6.283, ph = (a() - 0.3) * 1.6;
    g.add(mesh(ESF, M.espuma, Math.cos(th) * Math.cos(ph) * d * sx, Math.sin(ph) * d * sy, Math.sin(th) * Math.cos(ph) * d * sz, r));
  }
  fusionar(g); g.children.forEach((o) => { o.castShadow = true; o.receiveShadow = false; });
  return g;
}
// la mesa de acero (consultorio de vete-historia)
function mesaAcero(w = 1.0, d = 0.58, alto = 0.86) {
  const m = new THREE.Group();
  m.add(caja(w, 0.05, d, M.acero, 0, alto - 0.025, 0, 0.02));
  m.add(caja(w - 0.1, 0.012, d - 0.1, M.goma, 0, alto + 0.003, 0, 0.005));
  m.add(mesh(new THREE.CylinderGeometry(0.06, 0.07, alto - 0.08, 18), M.acero, 0, (alto - 0.05) / 2, 0));
  m.add(mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.05, 28), M.acero, 0, 0.025, 0));
  return m;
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

// ---- LA SALA DE BAÑO (x = BX): un rincón de la veterinaria. Azulejo verde apagado hasta BAZ y navy arriba, piso crema,
// TECHO crema visible con el plafón (el techo es parte del chiste). En la pared del fondo, la puerta a la recepción (a la
// izquierda); en la pared derecha, la puerta al consultorio (por ahí se asoma Inés). La bañera de peluquería canina al
// medio, el estante con el celular a su derecha, la mesa de secado contra la pared izquierda. ----
const BH = 2.6, BAZ = 1.3, BZ = -1.95, BL = -2.4, BR = 1.0;
const DB0 = -2.2, DB1 = -1.35;            // la puerta a la recepción (pared del fondo), en x
const DR0 = -1.4, DR1 = -0.5;             // la puerta al consultorio (pared derecha), en z
const TUB = { x: -0.1, z: -0.95, w: 1.0, d: 0.6, piso: 0.5, borde: 0.9, frente: 0.74 };
const MSEC = { x: -2.06, z: -0.7, alto: 0.85, w: 0.6, d: 0.9 };   // la mesa de secado
const EST = { x0: 0.42, x1: 0.96, y: 1.16 };                     // el estante del celular
const LAMP = { x: -0.5, z: -0.6 };
const CEL_YAW = -0.45, CELP = { x: 0.59, z: BZ + 0.31 };   // el celular en su soporte, adelante en el estante (la nariz de Bruno llega)
const BAN = new THREE.Group(); BAN.position.x = BX; scene.add(BAN);
{
  const piso = mesh(new THREE.PlaneGeometry(12, 12), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.85 }), 0.5, 0, 0.5); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; BAN.add(piso);
  { const g = new THREE.Group(); g.position.z = BZ; BAN.add(g); pared(g, BL - 0.2, DB0, 0, BH, BAZ); pared(g, DB0, DB1, 2.1, BH, BAZ); pared(g, DB1, BR + 0.2, 0, BH, BAZ); }
  { const g = new THREE.Group(); g.position.x = BL; g.rotation.y = Math.PI / 2; BAN.add(g); pared(g, -6, -BZ + 0.01, 0, BH, BAZ); }
  { const g = new THREE.Group(); g.position.x = BR; g.rotation.y = -Math.PI / 2; BAN.add(g); pared(g, BZ - 0.01, DR0, 0, BH, BAZ); pared(g, DR0, DR1, 2.1, BH, BAZ); pared(g, DR1, 6, 0, BH, BAZ); }
  // los marcos de las dos puertas (navy3)
  for (const x of [DB0, DB1]) BAN.add(caja(0.09, 2.1, 0.26, M.navy3, x, 1.05, BZ - 0.09, 0.01));
  BAN.add(caja(DB1 - DB0 + 0.09, 0.09, 0.26, M.navy3, (DB0 + DB1) / 2, 2.1, BZ - 0.09, 0.01));
  for (const z of [DR0, DR1]) BAN.add(caja(0.26, 2.1, 0.09, M.navy3, BR + 0.09, 1.05, z, 0.01));
  BAN.add(caja(0.26, 0.09, DR1 - DR0 + 0.09, M.navy3, BR + 0.09, 2.1, (DR0 + DR1) / 2, 0.01));
  // detrás de la puerta del fondo: un pedazo de la recepción (pared crema con zócalo navy y la vidriera celeste al fondo)
  BAN.add(caja(4.4, BH, 0.1, M.pared, (DB0 + DB1) / 2, BH / 2, BZ - 2.0, 0.01));
  BAN.add(caja(4.4, 0.5, 0.12, M.navy3, (DB0 + DB1) / 2, 0.25, BZ - 1.99, 0.01));
  { const v = mesh(new THREE.PlaneGeometry(0.9, 1.3), new THREE.MeshBasicMaterial({ color: 0xcfe0ea }), (DB0 + DB1) / 2 + 0.25, 1.45, BZ - 1.94); v.castShadow = false; BAN.add(v);
    for (const [w, h, dx, dy] of [[1.0, 0.07, 0, 0.66], [1.0, 0.07, 0, -0.66], [0.07, 1.36, -0.47, 0], [0.07, 1.36, 0.47, 0]]) BAN.add(caja(w, h, 0.05, M.navy3, (DB0 + DB1) / 2 + 0.25 + dx, 1.45 + dy, BZ - 1.93, 0.01)); }
  for (const s of [-1, 1]) BAN.add(caja(0.1, BH, 1.7, M.pared, (DB0 + DB1) / 2 + s * 2.2, BH / 2, BZ - 1.15, 0.01));
  // detrás de la puerta de la derecha: el consultorio (azulejo, la mesa de acero)
  { const g = new THREE.Group(); g.position.x = BR + 2.5; g.rotation.y = -Math.PI / 2; BAN.add(g); pared(g, -5, 2.5); }
  { const g = new THREE.Group(); g.position.set(0, 0, -3.2); BAN.add(g); pared(g, BR + 0.2, BR + 2.5); }
  { const m = mesaAcero(); m.position.set(BR + 1.55, 0, -1.25); m.rotation.y = Math.PI / 2; BAN.add(m); }
  // ---- LA BAÑERA DE PELUQUERÍA CANINA: de acero, elevada sobre cuatro patas con regatones, frente más bajo, el brazo en
  // L con el lazo de sujeción y la grifería con el duchador (el duchador va aparte) ----
  const tb = new THREE.Group(); tb.position.set(TUB.x, 0, TUB.z); BAN.add(tb);
  { const { w, d, piso: fl, borde, frente } = TUB, e = 0.035, hb = borde - fl + 0.04, hf = frente - fl + 0.04;
    tb.add(caja(w, 0.04, d, M.acero, 0, fl - 0.02, 0, 0.012));
    tb.add(caja(w, hb, e, M.acero, 0, fl - 0.04 + hb / 2, -d / 2 + e / 2, 0.012));
    for (const s of [-1, 1]) tb.add(caja(e, hb, d, M.acero, s * (w / 2 - e / 2), fl - 0.04 + hb / 2, 0, 0.012));
    tb.add(caja(w, hf, e, M.acero, 0, fl - 0.04 + hf / 2, d / 2 - e / 2, 0.012));
    // el borde redondeado
    tb.add(caja(w + 0.03, 0.04, 0.065, M.acero, 0, borde, -d / 2 + e / 2, 0.018));
    for (const s of [-1, 1]) tb.add(caja(0.065, 0.04, d + 0.03, M.acero, s * (w / 2 - e / 2), borde, 0, 0.018));
    tb.add(caja(w - 0.05, 0.04, 0.065, M.acero, 0, frente, d / 2 - e / 2, 0.018));
    // una franja navy en el frente (la marca) y las patas con regatones crema, con travesaños
    tb.add(caja(w - 0.16, 0.05, 0.012, M.navy3, 0, fl + 0.07, d / 2 + 0.004, 0.005));
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { tb.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, fl - 0.04, 12), M.acero, sx * (w / 2 - 0.07), (fl - 0.04) / 2, sz * (d / 2 - 0.07))); tb.add(mesh(new THREE.CylinderGeometry(0.04, 0.042, 0.05, 12), M.goma, sx * (w / 2 - 0.07), 0.025, sz * (d / 2 - 0.07))); }
    tb.add(caja(w - 0.14, 0.03, 0.03, M.acero, 0, 0.2, d / 2 - 0.07, 0.008)); tb.add(caja(w - 0.14, 0.03, 0.03, M.acero, 0, 0.2, -d / 2 + 0.07, 0.008));
    for (const s of [-1, 1]) tb.add(caja(0.03, 0.03, d - 0.14, M.acero, s * (w / 2 - 0.07), 0.2, 0, 0.008));
    // el brazo en L (atrás a la derecha): el poste, el brazo corto y el lazo verde que cuelga
    const px = w / 2 - 0.05, pz = -d / 2 + 0.02;
    tb.add(mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.77, 12), M.acero, px, borde + 0.37, pz));
    tb.add(caja(0.13, 0.034, 0.034, M.acero, px - 0.05, borde + 0.75, pz, 0.012));
    tb.add(mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.26, 8), M.gd, px - 0.1, borde + 0.62, pz));
    { const lz = mesh(new THREE.TorusGeometry(0.075, 0.01, 8, 28), M.gd, px - 0.1, borde + 0.42, pz, 1, 1.15, 1); tb.add(lz); }
    tb.add(mesh(new THREE.SphereGeometry(0.018, 10, 8), M.navy3, px - 0.1, borde + 0.5, pz));
    // la grifería sobre el borde de atrás: el caño curvo y las dos llaves
    const gx = w / 2 - 0.26;
    tb.add(mesh(new THREE.CylinderGeometry(0.016, 0.018, 0.2, 12), M.acero, gx, borde + 0.1, pz));
    { const c = mesh(new THREE.TorusGeometry(0.06, 0.016, 8, 16, Math.PI), M.acero, gx, borde + 0.2, pz + 0.06); c.rotation.y = Math.PI / 2; tb.add(c); }
    for (const s of [-1, 1]) { tb.add(mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.045, 12), M.cr, gx + s * 0.085, borde + 0.045, pz)); }
    // el agua jabonosa hasta media pata, con burbujas chicas y montones de espuma contra los bordes
    const ag = mesh(new THREE.PlaneGeometry(w - 2 * e, d - 2 * e), M.agua, 0, fl + 0.13, 0); ag.rotation.x = -Math.PI / 2; ag.castShadow = false; tb.add(ag);
    const a = rng(31);
    for (let i = 0; i < 54; i++) { const r = 0.012 + 0.022 * a(); tb.add(mesh(ESF, M.espuma, (a() - 0.5) * (w - 0.14), fl + 0.13 + r * 0.25, (a() - 0.5) * (d - 0.14), r, r * 0.8, r)); }
    for (const [x, z, R, sd] of [[-0.36, 0.15, 0.08, 5], [0.38, 0.15, 0.07, 6], [-0.4, -0.2, 0.08, 7], [0.36, -0.19, 0.07, 8], [0.02, 0.17, 0.065, 9], [-0.18, 0.17, 0.055, 10], [0.2, 0.17, 0.055, 12]]) { const r = racimo(7, R, sd, 0.7); r.position.set(x, fl + 0.15, z); tb.add(r); }
  }
  // ---- EL ESTANTE (madera clara) con el soporte del celular, dos champús genéricos (etiqueta con una huella) y un cepillo ----
  const ex = (EST.x0 + EST.x1) / 2, ew = EST.x1 - EST.x0;
  BAN.add(caja(ew, 0.035, 0.4, M.maderaC, ex, EST.y - 0.018, BZ + 0.2, 0.01));
  for (const s of [-1, 1]) BAN.add(caja(0.03, 0.16, 0.26, M.navy3, ex + s * (ew / 2 - 0.05), EST.y - 0.115, BZ + 0.13, 0.008));
  const etiq = (fondo, tinta) => lienzo(128, 128, (x, w, h) => { x.fillStyle = fondo; x.fillRect(0, 0, w, h); x.fillStyle = tinta; huella(x, 64, 64, 0.6); });
  { const cx = 0.79, cz = BZ + 0.15; BAN.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.2, 18), M.cr, cx, EST.y + 0.1, cz)); BAN.add(mesh(new THREE.CylinderGeometry(0.03, 0.036, 0.05, 14), M.g, cx, EST.y + 0.225, cz)); BAN.add(plano(0.07, 0.07, etiq("#efeee5", "#16243d"), cx, EST.y + 0.1, cz + 0.051)); }
  { const cx = 0.9, cz = BZ + 0.17; BAN.add(mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.16, 18), M.navy3, cx, EST.y + 0.08, cz)); BAN.add(mesh(new THREE.CylinderGeometry(0.026, 0.03, 0.04, 14), M.cr, cx, EST.y + 0.18, cz)); BAN.add(plano(0.058, 0.058, etiq("#1f3254", "#efeee5"), cx, EST.y + 0.08, cz + 0.043)); }
  { const b = new THREE.Group(); b.position.set(0.84, EST.y + 0.02, BZ + 0.27); b.rotation.y = 0.3; BAN.add(b); b.add(caja(0.13, 0.025, 0.05, M.madera, 0, 0, 0, 0.01)); b.add(caja(0.11, 0.02, 0.04, M.navy3, 0, 0.02, 0, 0.004)); }
  // el soporte inclinado del celular (base y respaldo navy3)
  { const sp = new THREE.Group(); sp.position.set(CELP.x, EST.y, CELP.z); sp.rotation.y = CEL_YAW; BAN.add(sp); sp.add(caja(0.16, 0.02, 0.11, M.navy3, 0, 0.01, 0, 0.006)); sp.add(caja(0.16, 0.035, 0.018, M.navy3, 0, 0.03, 0.045, 0.006)); const r = caja(0.1, 0.2, 0.014, M.navy3, 0, 0.11, -0.04, 0.006); r.rotation.x = -0.32; sp.add(r); }
  // ---- LA MESA DE SECADO (contra la pared izquierda): tapa de acero con goma navy, cuatro patas; el secador de mano navy ----
  const ms = new THREE.Group(); ms.position.set(MSEC.x, 0, MSEC.z); BAN.add(ms);
  ms.add(caja(MSEC.w, 0.04, MSEC.d, M.acero, 0, MSEC.alto - 0.03, 0, 0.012)); ms.add(caja(MSEC.w - 0.06, 0.014, MSEC.d - 0.06, M.navy3, 0, MSEC.alto - 0.004, 0, 0.005));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) ms.add(mesh(new THREE.CylinderGeometry(0.025, 0.025, MSEC.alto - 0.05, 10), M.acero, sx * (MSEC.w / 2 - 0.05), (MSEC.alto - 0.05) / 2, sz * (MSEC.d / 2 - 0.05)));
  ms.add(caja(MSEC.w - 0.1, 0.025, MSEC.d - 0.1, M.acero, 0, 0.22, 0, 0.008));
  { const se = new THREE.Group(); se.position.set(0.12, MSEC.alto + 0.06, 0.3); se.rotation.set(0, 0.5, 0); ms.add(se);
    const c = mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.17, 18), M.navy3); c.rotation.z = Math.PI / 2; se.add(c);
    const b = mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.07, 16), M.cr, 0.115, 0, 0); b.rotation.z = -Math.PI / 2; se.add(b);
    const m = mesh(new THREE.CylinderGeometry(0.024, 0.026, 0.15, 12), M.navy3, -0.03, -0.02, 0.09); m.rotation.x = Math.PI / 2 - 0.25; se.add(m);
    se.add(mesh(new THREE.CylinderGeometry(0.057, 0.057, 0.02, 18).rotateZ(Math.PI / 2), M.g, -0.08, 0, 0)); }
  sombras(BAN);
}
fusionar(BAN);
// el techo crema (no hace sombra: la luz viene de arriba) y el plafón redondo
{
  const te = new THREE.Mesh(new THREE.PlaneGeometry(BR - BL + 3.2, 9), new THREE.MeshBasicMaterial({ color: 0xcfccb9 })); te.position.set(BX + (BL + BR) / 2 + 1.4, BH, 0.6); te.rotation.x = Math.PI / 2; scene.add(te);
  const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.27, 0.07, 32), new THREE.MeshBasicMaterial({ color: 0xffffff })); pl.position.set(BX + LAMP.x, BH - 0.035, LAMP.z); scene.add(pl);
  const ar = new THREE.Mesh(new THREE.TorusGeometry(0.275, 0.018, 8, 40), new THREE.MeshBasicMaterial({ color: 0x1f3254 })); ar.rotation.x = Math.PI / 2; ar.position.set(BX + LAMP.x, BH - 0.006, LAMP.z); scene.add(ar);
  // la moldura navy del encuentro del techo con las paredes (se lee como techo en el contrapicado)
  const mo = new THREE.MeshBasicMaterial({ color: 0x16243d });
  const m1 = new THREE.Mesh(new THREE.BoxGeometry(BR - BL, 0.07, 0.05), mo); m1.position.set(BX + (BL + BR) / 2, BH - 0.035, BZ + 0.025); scene.add(m1);
  const m2 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.07, 6), mo); m2.position.set(BX + BL + 0.025, BH - 0.035, BZ + 3); scene.add(m2);
  const m3 = m2.clone(); m3.position.x = BX + BR - 0.025; scene.add(m3);
}
// ---- la toalla verde: doblada sobre el costado izquierdo de la bañera (y al hombro de Bruno a las 12:20) ----
const TOALLA_B = new THREE.Group(); TOALLA_B.position.set(BX + TUB.x - TUB.w / 2 + 0.018, TUB.borde, TUB.z + 0.05); scene.add(TOALLA_B);
{ TOALLA_B.add(caja(0.1, 0.035, 0.3, M.toalla, 0, 0.03, 0, 0.014)); TOALLA_B.add(caja(0.03, 0.3, 0.3, M.toalla, -0.05, -0.11, 0, 0.012)); TOALLA_B.add(caja(0.03, 0.2, 0.3, M.toalla, 0.05, -0.06, 0, 0.012)); TOALLA_B.add(caja(0.034, 0.03, 0.3, M.gd, -0.05, -0.2, 0, 0.01)); sombras(TOALLA_B); }
// ---- EL DUCHADOR (colgado del poste; en la mano de Bruno cuando enjuaga): mango crema, cabezal navy, manguera espiralada ----
const DUCHA = new THREE.Group(); scene.add(DUCHA);
{ DUCHA.add(mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.17, 12), M.cr, 0, 0, 0));
  const h = mesh(new THREE.CylinderGeometry(0.05, 0.034, 0.05, 18), M.navy3, 0, 0.1, 0.03); h.rotation.x = Math.PI / 2 - 0.5; DUCHA.add(h);
  const d = mesh(new THREE.CylinderGeometry(0.046, 0.046, 0.008, 18), M.acero, 0, 0.112, 0.052); d.rotation.x = Math.PI / 2 - 0.5; DUCHA.add(d); sombras(DUCHA); }
const DUCHA_P = V3(BX + TUB.x + TUB.w / 2 - 0.05, 1.36, TUB.z - TUB.d / 2 + 0.06);   // colgado del poste
// la manguera espiralada (del pie de la grifería al duchador colgado) y la recta (cuando está en la mano)
const MANG = (() => { const pts = [], a = V3(BX + TUB.x + TUB.w / 2 - 0.26, TUB.borde + 0.02, TUB.z - TUB.d / 2 + 0.07), b = DUCHA_P.clone().add(V3(0, -0.09, 0)); for (let i = 0; i <= 60; i++) { const u = i / 60, p = a.clone().lerp(b, u); p.y -= Math.sin(u * Math.PI) * 0.1; p.x += Math.cos(u * 34) * 0.018; p.z += Math.sin(u * 34) * 0.018; pts.push(p); } const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 120, 0.007, 5), M.navy3); m.castShadow = true; scene.add(m); return m; })();
const MANG2 = mesh(CIL1, M.navy3); scene.add(MANG2);
// el chorro: gotas alargadas crema-celeste en fila (la fase la da el tiempo)
const GOTAS = []; { const gm = new THREE.MeshStandardMaterial({ color: 0xe6f4f7, roughness: 0.2, emissive: 0x9fb8c0, emissiveIntensity: 0.5 }); for (let i = 0; i < 14; i++) { const g = new THREE.Mesh(ESF, gm); scene.add(g); GOTAS.push(g); } }
// ---- EL CELULAR DE LA VETERINARIA en su soporte (vibra) ----
const pantS = lienzo(520, 1060, () => {});
const celS = crearCelular(pantS, 0x16243d, 0.08, 0.162); scene.add(celS);
// el celular en la mano de Bruno (12:20) y el de Inés (Q4b)
const celB = crearCelular(pantS, 0x16243d, 0.08, 0.162); celB.scale.setScalar(1.5); scene.add(celB);
const pantI = lienzo(520, 1060, () => {});
const celI = crearCelular(pantI, C.navy3, 0.08, 0.162); celI.scale.setScalar(1.7); scene.add(celI);
// ---- LA TABLET DE LA PARED (parte 2): arriba del estante, vertical ----
const pantW = lienzo(900, 1272, () => {});
const TABP = V3(BX + 0.57, 1.95, BZ + 0.03);
const TABW = new THREE.Group(); TABW.position.copy(TABP); scene.add(TABW);
{ TABW.add(caja(0.33, 0.455, 0.022, M.navy, 0, 0, 0, 0.016)); TABW.add(caja(0.12, 0.12, 0.03, M.navy3, 0, 0, -0.016, 0.01)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.424), new THREE.MeshBasicMaterial({ map: pantW, toneMapped: false })); p.position.z = 0.0122; TABW.add(p); }
// ---- LA ESPUMA QUE VUELA (la sacudida de Toto): copos instanciados con trayectoria en función de t y semilla fija; cada
// uno termina pegado (pared del fondo, pared izquierda, techo, el celular) o cae fuera de cuadro ----
const COPO_GEO = racimo(5, 0.05, 77).children[0].geometry;
const TECHO_S = V3(BX - 1.3, BH - 0.03, -1.08);   // el copo que se despega sobre Bruno (mesa de secado, P5)
const TECHO_T = V3(BX - 0.4, BH - 0.03, -1.3);     // el copo de Mora (sobre Bruno en la bañera, Q5)
const COPOS_D = (() => {
  const a = rng(2024), L = [];
  const o = () => V3(BX + TUB.x - 0.1 + (a() - 0.5) * 0.5, 1.0 + a() * 0.25, TUB.z + (a() - 0.5) * 0.2);
  const add = (p, n, k = 1, fuera = false) => L.push({ o: o(), p, n, k: k * (0.8 + 0.5 * a()), t0: 0.06 + a() * 0.36, d: 0.24 + a() * 0.14, fuera, g: a() * 6.28 });
  // el techo: alrededor del plafón
  for (const [dx, dz, k] of [[-0.42, 0.1, 1.5], [0.4, -0.12, 1.3], [0.05, 0.45, 1.6], [-0.2, -0.46, 1.2], [0.36, 0.38, 1.0], [-0.52, -0.3, 1.1], [0.62, 0.05, 0.9]]) add(V3(BX + LAMP.x + dx, BH - 0.025, LAMP.z + dz), V3(0, -1, 0), k);
  add(TECHO_T.clone().add(V3(0.5, 0, 0.2)), V3(0, -1, 0), 1.1);
  // la pared del fondo (lejos del estante, del celular y de la cara de Bruno)
  for (const [x, y, k] of [[-0.5, 1.45, 1.5], [-0.42, 2.15, 1.2], [-1.95, 2.2, 1.0], [0.05, 2.25, 1.3], [0.3, 1.72, 1.1], [-0.02, 1.6, 0.8], [0.72, 2.2, 1.0], [-0.95, 1.4, 0.9], [0.86, 1.72, 0.8]]) add(V3(BX + x, y, BZ + 0.02), V3(0, 0, 1), k);
  // la pared izquierda
  for (const [z, y, k] of [[-1.2, 1.9, 1.3], [-0.5, 2.1, 1.1], [-0.1, 1.55, 1.0]]) add(V3(BX + BL + 0.02, y, z), V3(1, 0, 0), k);
  // la pared derecha, arriba de la puerta
  add(V3(BX + BR - 0.02, 2.3, -0.9), V3(-1, 0, 0), 1.1);
  // fuera de cuadro (hacia la cámara y hacia abajo)
  for (let i = 0; i < 9; i++) add(V3(BX + TUB.x + (a() - 0.5) * 3.2, -0.3 + a() * 0.3, 0.6 + a() * 1.6), V3(0, 1, 0), 1.0, true);
  return L;
})();
M.copo = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45, emissive: 0xdde1e6, emissiveIntensity: 0.7 });
const COPOS = new THREE.InstancedMesh(COPO_GEO, M.copo, COPOS_D.length); COPOS.castShadow = false; COPOS.frustumCulled = false; scene.add(COPOS);
const _mx = new THREE.Matrix4(), _qq = new THREE.Quaternion(), _ss = new THREE.Vector3(), _pp = new THREE.Vector3(), _zz = V3(0, 0, 1);
function ponerCopos(t, on) {
  COPOS.visible = on; if (!on) return;
  COPOS_D.forEach((c, i) => {
    const u = cl((t - T.sac - c.t0) / c.d);
    if (u <= 0 || (c.fuera && u >= 1)) { _mx.makeScale(0, 0, 0); COPOS.setMatrixAt(i, _mx); return; }
    const e = c.fuera ? u : 1 - Math.pow(1 - u, 2.2);
    _pp.copy(c.o).lerp(c.p, e); if (c.fuera) _pp.y += Math.sin(u * Math.PI) * 0.7; else if (c.n.y === 0) _pp.y += Math.sin(u * Math.PI) * 0.12;
    _qq.setFromUnitVectors(_zz, c.n);
    const ap = u >= 1 ? 1 : 0;   // pegado: se aplasta contra la superficie
    _ss.set(c.k * (ap ? 1.5 : 0.9), c.k * (ap ? 1.5 : 0.9), c.k * (ap ? 0.45 : 0.9));
    _qq.multiply(new THREE.Quaternion().setFromAxisAngle(_zz, c.g));
    _mx.compose(_pp, _qq, _ss); COPOS.setMatrixAt(i, _mx);
  });
  COPOS.instanceMatrix.needsUpdate = true;
}
// un copo suelto (el que cae en la cabeza de Bruno; en la parte 2, el de Mora que sube al techo y después le cae)
const COPO1 = racimo(6, 0.07, 99); scene.add(COPO1);
// la espuma en el borde del celular (desde la sacudida) y en la nariz de Bruno (desde que toca la pantalla)
const ESP_CEL = racimo(4, 0.03, 41); celS.add(ESP_CEL); ESP_CEL.position.set(-0.03, 0.085, 0.004); ESP_CEL.scale.setScalar(0.5);

// ---- LA RECEPCIÓN (x = VX, la de vete-castracion, para el cierre): azulejo a la izquierda, la vidriera a la vereda a la
// derecha, el mostrador con la huellita ----
const RZF = -2.2, RXL = -2.4, RXR = 2.4, VID0 = 0.3, VID1 = 1.72;
const MOS = { x: -0.25, z: -1.05, w: 1.7, d: 0.55, alto: 1.02 };
const VET = new THREE.Group(); VET.position.x = VX; scene.add(VET);
{
  const piso = mesh(new THREE.PlaneGeometry(14, 10), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.85 }), 0, 0, 2.6); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; VET.add(piso);
  { const g = new THREE.Group(); g.position.z = RZF; VET.add(g); pared(g, RXL, VID0); pared(g, VID0, RXR, 0, 0.5); pared(g, VID0, RXR, 2.4, HW); pared(g, VID1, RXR, 0.5, 2.4); }
  { const g = new THREE.Group(); g.position.x = RXL; g.rotation.y = Math.PI / 2; VET.add(g); pared(g, -7.4, -RZF + 0.01); }
  { const g = new THREE.Group(); g.position.x = RXR; g.rotation.y = -Math.PI / 2; VET.add(g); pared(g, RZF - 0.01, 7.4); }
  const mv = (w, h, x, y) => VET.add(caja(w, h, 0.1, M.navy3, x, y, RZF + 0.01, 0.01));
  mv(VID1 - VID0 + 0.1, 0.09, (VID0 + VID1) / 2, 0.5); mv(VID1 - VID0 + 0.1, 0.09, (VID0 + VID1) / 2, 2.4); mv(0.09, 1.95, VID0, 1.45); mv(0.09, 1.95, VID1, 1.45); mv(0.07, 1.9, 1.0, 1.45);
  const mo = new THREE.Group(); mo.position.set(MOS.x, 0, MOS.z); VET.add(mo);
  mo.add(caja(MOS.w + 0.08, 0.05, MOS.d + 0.08, M.cr, 0, MOS.alto - 0.025, 0, 0.012));
  mo.add(caja(MOS.w, MOS.alto - 0.05, MOS.d, M.navy3, 0, (MOS.alto - 0.05) / 2, 0, 0.012));
  mo.add(caja(MOS.w - 0.1, 0.05, 0.02, M.g, 0, MOS.alto - 0.2, MOS.d / 2 + 0.005, 0.01));
  const hT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; huella(x, w / 2, h / 2 + 10, 1.3); });
  mo.add(plano(0.26, 0.26, hT, 0, 0.5, MOS.d / 2 + 0.004));
  // el estante de atrás (frascos) a la izquierda
  const st = new THREE.Group(); st.position.set(-1.35, 0, RZF + 0.18); VET.add(st);
  for (const y of [1.45, 1.9]) st.add(caja(0.9, 0.03, 0.3, M.cr, 0, y, 0, 0.008));
  for (let i = 0; i < 3; i++) for (const y of [1.45, 1.9]) { st.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.18, 18), i % 2 ? M.cr2 : M.navy3, -0.28 + i * 0.28, y + 0.105, 0)); st.add(mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.03, 18), i % 2 ? M.g : M.cr, -0.28 + i * 0.28, y + 0.21, 0)); }
  // afuera: la vereda, la casa de enfrente crema con ventanas navy
  const ve = mesh(new THREE.PlaneGeometry(9, 2.8), M.vereda, 0.5, 0.0, RZF - 1.4); ve.rotation.x = -Math.PI / 2; ve.castShadow = false; VET.add(ve);
  const fa = mesh(new THREE.PlaneGeometry(10, 4.5), new THREE.MeshBasicMaterial({ color: 0xe9dcc0 }), 0.5, 2.1, RZF - 6.6); fa.castShadow = false; VET.add(fa);
  for (const x of [-1.6, 0.2, 2.0, 3.6]) { VET.add(mesh(new THREE.PlaneGeometry(0.9, 1.1), new THREE.MeshBasicMaterial({ color: 0x1f3254 }), x, 2.0, RZF - 6.58)); VET.add(mesh(new THREE.PlaneGeometry(0.9, 0.1), new THREE.MeshBasicMaterial({ color: 0xefeee5 }), x, 1.4, RZF - 6.57)); }
  sombras(VET);
}
fusionar(VET);
const VIDRIO = new THREE.Mesh(new THREE.PlaneGeometry(VID1 - VID0, 1.9), new THREE.MeshBasicMaterial({ color: 0xcfe0ea, transparent: true, opacity: 0.32, depthWrite: false, toneMapped: false })); VIDRIO.position.set(VX + (VID0 + VID1) / 2, 1.45, RZF + 0.005); VIDRIO.renderOrder = 5; scene.add(VIDRIO);
// la tablet en su atril sobre el mostrador (el cierre)
const pantT = lienzo(900, 1272, () => {});
const TABM = new THREE.Group(); scene.add(TABM);
{ const pv = new THREE.Group(); pv.rotation.x = -0.3; TABM.add(pv); pv.add(caja(0.25, 0.345, 0.016, M.navy, 0, 0.19, 0, 0.012)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.228, 0.322), new THREE.MeshBasicMaterial({ map: pantT, toneMapped: false })); p.position.set(0, 0.19, 0.009); pv.add(p); TABM.add(caja(0.14, 0.014, 0.14, M.navy3, 0, 0.007, -0.03, 0.005)); const ap = caja(0.1, 0.2, 0.012, M.navy3, 0, 0.1, -0.075, 0.005); ap.rotation.x = 0.2; TABM.add(ap); sombras(TABM); }
TABM.position.set(VX - 0.38, MOS.alto, MOS.z + 0.05); TABM.rotation.y = 0.15;

// =====================================================================================================
// LOS PERSONAJES Y LOS PERROS
// =====================================================================================================
// Bruno: recepción y baños. Sobre la chaqueta navy, el delantal impermeable verde apagado con pechera; arremangado
const bruno = crearPersonaje({ ...ELENCO.bruno, mangas: "cortas", delantal: 0x47793a, delantalBorde: MARCA.cr, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.plop + 0.22), r2(T.p1c + 0.62 + LEN.b2 + 0.3)] });
// Inés: ambo verde, estetoscopio, guantes de nitrilo (los pone guantes())
const ines = crearPersonaje({ ...ELENCO.ines, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p2c + 0.1), r2(T.q4b + 0.1), r2(T.c + 2.2)] });
// Graciela: la clienta (Q5)
const graciela = crearPersonaje({ ...ELENCO.clienta, lentesSimples: true, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.q5b + 0.05)] });
const TODOS = [bruno, ines, graciela];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// el estetoscopio navy de Inés (al cuello)
{
  const pts = [V3(-0.05, 0.31, 0.19), V3(-0.1, 0.44, 0.14), V3(-0.1, 0.53, 0.0), V3(0, 0.55, -0.1), V3(0.1, 0.53, 0.0), V3(0.1, 0.44, 0.14), V3(0.07, 0.36, 0.19)];
  ines.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.011, 8), M.navy)); const c = mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.016, 20), M.metal, -0.05, 0.3, 0.2); c.rotation.x = Math.PI / 2 - 0.25; ines.cuerpo.add(c);
}
// los guantes de nitrilo de Inés: color sobre las manos + puño corto. guantes(izq, der) los pone o los saca
const M_GUANTE = mat(0x34507e, 0.4);
const MANOS_I = ines.brazos.map((b) => { const ms = []; b.mano.traverse((o) => { if (o.isMesh) ms.push([o, o.material]); }); const pu = mesh(new THREE.CylinderGeometry(0.052, 0.058, 0.07, 14), M_GUANTE, 0, 0.035, 0); pu.receiveShadow = false; b.mano.add(pu); return { ms, pu }; });
function guantes(izq, der) { [izq, der].forEach((on, i) => { const m = MANOS_I[i]; for (const [o, m0] of m.ms) o.material = on ? M_GUANTE : m0; m.pu.visible = on; }); }
// el guante sacado, colgando de la otra mano (Q4b)
const GUANTE = new THREE.Group(); scene.add(GUANTE);
{ GUANTE.add(mesh(ESF, M_GUANTE, 0, -0.07, 0, 0.045, 0.075, 0.022)); for (let i = 0; i < 4; i++) GUANTE.add(mesh(ESF, M_GUANTE, -0.03 + i * 0.02, -0.16, 0, 0.011, 0.04, 0.011)); GUANTE.add(mesh(ESF, M_GUANTE, 0.048, -0.1, 0, 0.012, 0.035, 0.012)); sombras(GUANTE); }
// la toalla al hombro de Bruno (12:20) y la espuma de sus antebrazos y manos
const TOALLA_H = new THREE.Group(); bruno.cuerpo.add(TOALLA_H);
{ TOALLA_H.add(caja(0.16, 0.035, 0.4, M.toalla, 0.15, 0.495, 0.0, 0.014)); TOALLA_H.add(caja(0.16, 0.3, 0.03, M.toalla, 0.15, 0.36, 0.2, 0.012)); TOALLA_H.add(caja(0.16, 0.24, 0.03, M.toalla, 0.15, 0.39, -0.19, 0.012)); TOALLA_H.add(caja(0.165, 0.03, 0.034, M.gd, 0.15, 0.24, 0.2, 0.01)); sombras(TOALLA_H); }
const ESP_MANOS = bruno.brazos.map((b, i) => { const g = new THREE.Group(); b.mano.add(g); const a = racimo(7, 0.085, 51 + i, 0.9); a.position.set(0, -0.04, 0); g.add(a); const c = racimo(6, 0.07, 61 + i, 1.1); c.position.set(0, 0.09, 0); g.add(c); const d = racimo(4, 0.055, 71 + i, 1.2); d.position.set(0, 0.19, 0); g.add(d); return g; });
// los copos en la cara y el pelo de Bruno después de la sacudida (ni en los ojos ni en la boca) y el de la nariz
const ESP_CARA = new THREE.Group(); bruno.cabeza.add(ESP_CARA);
{ for (const [x, y, z, R, sd] of [[-0.17, 0.52, 0.12, 0.055, 81], [0.12, 0.575, 0.0, 0.05, 82], [0.27, 0.2, 0.1, 0.045, 83], [-0.25, 0.38, 0.12, 0.035, 84]]) { const r = racimo(4, R, sd, 0.8); r.position.set(x, y, z); ESP_CARA.add(r); } }
const ESP_NARIZ = racimo(3, 0.026, 91); bruno.cabeza.add(ESP_NARIZ); ESP_NARIZ.position.set(0.0, 0.27, 0.34);

// Toto (mestizo caramelo) y Mora (cachorra negra)
const toto = crearPerro({ ...PERROS.toto, escala: 0.9 }); scene.add(toto.raiz);
const mora = crearPerro({ ...PERROS.mora, escala: 0.74 }); scene.add(mora.raiz);
for (const d of [toto, mora]) d.raiz.traverse((o) => { if (o.isMesh) o.receiveShadow = false; });
// la espuma de un perro enjabonado: la CRESTA en la cabeza (esferas en fila, la más alta adelante), el collar de espuma y
// los montones del lomo (tapan las manos de Bruno). mojar(k) oscurece el pelo.
function enjabonar(d, sd) {
  const K = d.cfg.cachorro ? 1.18 : 1;
  const cresta = new THREE.Group(); d.cabeza.add(cresta);
  { const g = new THREE.Group(), a = rng(sd + 17);
    // (r1) la cresta: 6 racimos de esferas chicas en fila (la más alta adelante), apilados en 2-3 pisos: espuma, no una cápsula
    [[0.1, 0.05, 3], [0.055, 0.046, 3], [0.012, 0.042, 3], [-0.03, 0.038, 2], [-0.07, 0.034, 2], [-0.105, 0.03, 2]].forEach(([z, r, pisos]) => {
      for (let k = 0; k < pisos; k++) for (let j = 0; j < 3; j++) { const rr = r * (0.55 + 0.3 * a()) * (1 - k * 0.16); g.add(mesh(ESF, M.espuma, (a() - 0.5) * r * 1.1, 0.12 * K + r * 0.4 + k * r * 0.95 + a() * r * 0.3, z * K + (a() - 0.5) * r * 0.8, rr)); }
    }); fusionar(g); g.children.forEach((o) => { o.receiveShadow = false; }); cresta.add(g); }
  const collarE = new THREE.Group(); d.collar.add(collarE);
  { const g = new THREE.Group(), a = rng(sd); for (let i = 0; i < 11; i++) { const th = (i / 11) * 6.283, r = 0.04 + 0.02 * a(); g.add(mesh(ESF, M.espuma, Math.cos(th) * 0.11, (a() - 0.5) * 0.03, Math.sin(th) * 0.11, r)); } fusionar(g); g.children.forEach((o) => { o.receiveShadow = false; }); collarE.add(g); }
  const lomoE = new THREE.Group(); d.torso.add(lomoE);
  for (const [x, y, z, R, s2] of [[0.0, 0.17, 0.04, 0.085, 1], [0.03, 0.185, 0.2, 0.09, 2], [-0.02, 0.17, 0.36, 0.08, 3], [0.13, 0.09, 0.12, 0.06, 4], [-0.13, 0.09, 0.3, 0.06, 5], [0.13, 0.08, 0.36, 0.05, 6], [-0.14, 0.08, 0.1, 0.05, 7]]) { const r = racimo(6, R, sd + s2, 0.75); r.position.set(x, y, z); lomoE.add(r); }
  const mats = new Map(); d.raiz.traverse((o) => { if (o.isMesh && o.material.color && [d.cfg.color, d.cfg.claro, d.cfg.oscuro].includes(o.material.color.getHex())) mats.set(o.material, o.material.color.clone()); });
  const mojar = (k) => { for (const [m, c0] of mats) m.color.copy(c0).multiplyScalar(1 - 0.3 * k); };
  return { cresta, collarE, lomoE, mojar };
}
const E_TOTO = enjabonar(toto, 300), E_MORA = enjabonar(mora, 400);
// el moño verde de Toto (seco y esponjado): dos lazos y el nudo, en el collar, de frente
const MONO = new THREE.Group(); toto.collar.add(MONO); MONO.position.set(0.04, 0.0, 0.112); MONO.rotation.set(0.25, 0.2, 0.1);
{ for (const s of [-1, 1]) { const l = mesh(ESF, M.g, s * 0.055, 0, 0, 0.055, 0.04, 0.02); l.rotation.z = s * 0.25; MONO.add(l); const c = mesh(ESF, M.gd, s * 0.03, -0.055, 0.004, 0.018, 0.045, 0.012); c.rotation.z = s * -0.35; MONO.add(c); } MONO.add(mesh(ESF, M.gd, 0, 0, 0.012, 0.024, 0.026, 0.02)); MONO.scale.setScalar(1.25); }
const ESC_TOTO = toto.raiz.children[0];
// la correa de Graciela (suelta, en la mano): la manija en lazo y la tira que cuelga, rojo apagado como el collar de Mora
const CORREA = new THREE.Group(); scene.add(CORREA);
{ const cm = mat(0xc7655b, 0.7); CORREA.add(mesh(new THREE.TorusGeometry(0.055, 0.011, 8, 22), cm, 0, 0.0, 0)); CORREA.add(mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.42, 8), cm, 0.0, -0.26, 0)); CORREA.add(mesh(new THREE.TorusGeometry(0.02, 0.007, 6, 14), M.metal, 0, -0.48, 0)); sombras(CORREA); }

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

const FOTO = {};
FOTO.graciela = fotoRT(320, 320, (esc) => {
  graciela.poner({ ...CARA.sonrisa, cabeza: { giro: 0.12, asiente: 0.0, ladea: 0.04 }, ...BRAZOS.costado, t: 0.5 }); graciela.ojoLejano(V3(0.1, 1.45, 1.5));
  return prestar(esc, graciela.raiz, V3(0, 0, 0), 0.0);
}, [0.04, 1.47, 1.45], [0, 1.43, 0], 0xcfeebc, 30);
const letraAv = (l, fondo = "#1f3254") => { const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d"); x.fillStyle = fondo; x.fillRect(0, 0, 256, 256); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 150); x.fillText(l, 128, 138); return c; };
FOTO.pablo = letraAv("P"); FOTO.silvia = letraAv("S", "#365f28");

// =====================================================================================================
// LA INTERFAZ: chats genéricos (cliente a la izquierda en crema, la veterinaria a la derecha en navy), el panel de la
// tablet y el "Para vos" de Inés. Sin colores ni logo de ninguna app.
// =====================================================================================================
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
// P3i · el chat de Pablo en el celular de la veterinaria: e = { jj, si }
function dibujarChatPablo(x, W, H, e) {
  cabChat(x, W, H, "Pablo", "Sábado", FOTO.pablo);
  let y = 230;
  y += burbuja(x, W, y, ["¿Tenés turno hoy", "para un baño?"], { px: 74, hora: "11:08" }) + 40;
  if (e.jj) y += burbuja(x, W, y, ["jjjjjnnnn"], { lado: "der", px: 104, hora: "11:10", ok: true }) + 40;
  if (e.si) y += burbuja(x, W, y, ["¿Eso es un sí?"], { px: 96, hora: "11:10" });
  barra(x, W, H);
}
// la onda de un audio (barras) con el triángulo de play
function onda(x, X, y, w, color, k = 0) {
  x.fillStyle = color; x.beginPath(); x.moveTo(X, y - 26); x.lineTo(X + 40, y); x.lineTo(X, y + 26); x.closePath(); x.fill();
  const n = Math.floor((w - 60) / 16); for (let i = 0; i < n; i++) { const h = 10 + 34 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6 + 1)); x.globalAlpha = i / n < k ? 1 : 0.45; x.beginPath(); x.roundRect(X + 60 + i * 16, y - h / 2, 9, h, 4); x.fill(); } x.globalAlpha = 1;
}
// P4i · el chat de Graciela: su mensaje de las 10:40, la respuesta de Bruno (12:21) y el audio. e = { resp, audio, k }
function dibujarChatGraciela(x, W, H, e) {
  cabChat(x, W, H, "Graciela", "Sábado", FOTO.graciela);
  let y = 224;
  y += burbuja(x, W, y, ["¿Cuánto sale el baño?", "¿Tenés turno hoy?"], { px: 60, hora: "10:40" }) + 16;
  if (e.resp) y += burbuja(x, W, y, ["Hola, Graciela. El baño", "sale $ 950. Hoy tengo", "lugar."], { lado: "der", px: 60, hora: "12:21", ok: true }) + 16;
  if (e.audio) {
    const h = 360, w = W - 70; x.fillStyle = CRM; x.strokeStyle = NAV2; x.lineWidth = 5; x.beginPath(); x.roundRect(26, y, w, h, [8, 30, 30, 30]); x.fill(); x.stroke();
    avatar(x, FOTO.graciela, 92, y + 76, 46); onda(x, 166, y + 76, w - 250, NAV2, e.k);
    x.fillStyle = "#5a6070"; x.font = F(700, 40); x.textAlign = "right"; x.textBaseline = "middle"; x.fillText("0:03", w - 6, y + 76);
    x.fillStyle = NAV; x.textAlign = "left"; x.font = F(800, 66); x.fillText("Gracias, Bruno.", 56, y + 190); x.fillText("Ya la bañé yo.", 56, y + 272);
    x.fillStyle = "#5a6070"; x.font = F(700, 42); x.textAlign = "right"; x.fillText("12:21", w - 6, y + h - 28);
  }
  barra(x, W, H);
}
// Q1i / Q2 · el chat del agente de IA. e = { resp, botones, sel (0..1 toque en 12:30), elegido, como, mora, agendado }
function dibujarChatAgente(x, W, H, e) {
  x.fillStyle = BG_CHAT; x.fillRect(0, 0, W, H); x.fillStyle = NAV2; x.fillRect(0, 0, W, 190); x.fillStyle = VRD; x.fillRect(0, 190, W, 10);
  avatar(x, AV_VET, 100, 95, 62); x.fillStyle = CRM; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 58); x.fillText("Veterinaria Inés", 186, 66); x.fillStyle = VRD; x.font = F(800, 46); x.fillText("agente de IA", 188, 134);
  let y = 226;
  y += burbuja(x, W, y, ["¿Cuánto sale el baño?", "¿Tenés turno hoy?"], { px: 54, hora: "10:40" });
  if (e.resp) y += burbuja(x, W, y, ["¡Hola, Graciela! El baño", "sale $ 950. Hoy tengo", "lugar:"], { lado: "der", px: 54, hora: "10:40", ok: true });
  if (e.botones) {
    const BW = [210, 210, 352], bh = 108, gap = 18, X0 = W - 26 - BW.reduce((a, b) => a + b, 0) - 2 * gap;
    ["12:30", "15:00", "Más horarios"].forEach((h, i) => {
      const bw = BW[i], X = X0 + BW.slice(0, i).reduce((a, b) => a + b, 0) + i * gap, el = e.elegido && i === 0;
      x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(X + 6, y + 8, bw, bh, 54); x.fill();
      x.fillStyle = el ? NAV : e.elegido ? "#b9d9a4" : VRD; x.strokeStyle = NAV; x.lineWidth = 6; x.beginPath(); x.roundRect(X, y + (el ? 5 : 0), bw, bh, 54); x.fill(); x.stroke();
      x.fillStyle = el ? VRD : e.elegido ? "#4a5a48" : NAV; ajustar(x, h, 900, 58, bw - 34); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(h, X + bw / 2, y + bh / 2 + 4 + (el ? 5 : 0));
      if (i === 0 && e.sel > 0 && !e.elegido) { x.fillStyle = `rgba(11,18,32,${0.3 * e.sel})`; x.beginPath(); x.arc(X + bw / 2 + 30, y + bh / 2 + 10, 70 * (0.5 + 0.5 * e.sel), 0, 7); x.fill(); }
    });
    y += bh + 30;
  }
  if (e.agendado) {
    const h = 232; x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(34, y + 10, W - 60, h, 34); x.fill();
    x.fillStyle = VRD; x.strokeStyle = NAV; x.lineWidth = 8; x.beginPath(); x.roundRect(26, y, W - 60, h, 34); x.fill(); x.stroke();
    x.fillStyle = NAV; x.beginPath(); x.arc(112, y + h / 2, 56, 0, 7); x.fill(); tilde(x, 113, y + h / 2 + 2, 52, VRD, 16);
    x.fillStyle = NAV; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 78); x.fillText("Agendado", 196, y + 78);
    x.font = F(800, 50); x.fillText("Mora · Baño · Hoy 12:30", 196, y + 164);
  }
  if (!e.agendado) barra(x, W, H);
}
// Q3t · el panel "Hoy · agente de IA" de la tablet de la pared. e = { n (filas a la vista 0..4), pv (0/1/2: Para vos) }
function dibujarPanel(x, W, H, e) {
  x.fillStyle = CRM; x.fillRect(0, 0, W, H);
  x.fillStyle = NAV2; x.fillRect(0, 0, W, 170); x.fillStyle = VRD; x.fillRect(0, 170, W, 10);
  avatar(x, AV_VET, 96, 86, 54); x.fillStyle = CRM; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 66); x.fillText("Hoy · agente de IA", 176, 90);
  let y = 214;
  if (e.espera) {   // (r3) la mañana, antes de que entre nada: tenue, sin pantalla lisa
    x.globalAlpha = 0.55; x.fillStyle = "#ffffff"; x.strokeStyle = NAV2; x.lineWidth = 6; x.beginPath(); x.roundRect(30, y, W - 60, 206, 28); x.fill(); x.stroke();
    x.fillStyle = NAV2; x.font = F(800, 70); x.textAlign = "left"; x.fillText("Contestó:", 64, y + 106); x.font = F(900, 130); x.fillText("0", 440, y + 108);
    x.font = F(700, 60); x.textAlign = "center"; x.fillText("Esperando mensajes…", W / 2, y + 340); x.globalAlpha = 1; return;
  }
  const tarj = (h, on, f) => { if (on) { x.fillStyle = "#ffffff"; x.strokeStyle = NAV2; x.lineWidth = 6; x.beginPath(); x.roundRect(30, y, W - 60, h, 28); x.fill(); x.stroke(); f(y); } y += h + 20; };
  tarj(206, e.n >= 1, (yy) => { x.fillStyle = NAV2; x.font = F(800, 70); x.textAlign = "left"; x.fillText("Contestó:", 64, yy + 106); x.fillStyle = NAV; x.font = F(900, 130); x.fillText("7", 440, yy + 108); okCirc(x, W - 128, yy + 103, 62); });
  tarj(276, e.n >= 2, (yy) => { x.fillStyle = NAV2; x.font = F(800, 66); x.textAlign = "left"; x.fillText("Baños agendados:", 64, yy + 80); x.fillStyle = NAV; x.font = F(900, 112); x.fillText("5", 64, yy + 194); okCirc(x, 190, yy + 190, 48); x.fillStyle = VERD; x.font = F(900, 100); x.textAlign = "right"; x.fillText("$ 4.750", W - 64, yy + 194); });
  const ren = (on, txt) => { if (on) { x.fillStyle = "#e3f5d6"; x.strokeStyle = VERD; x.lineWidth = 5; x.beginPath(); x.roundRect(30, y, W - 60, 136, 24); x.fill(); x.stroke(); x.fillStyle = NAV; x.textAlign = "left"; x.font = F(800, 58); x.fillText(txt, 60, y + 72); okCirc(x, W - 96, y + 68, 38); } y += 136 + 18; };
  ren(e.n >= 3, "Graciela · Mora · 12:30"); ren(e.n >= 4, "Pablo · Rocco · 15:00");
  if (e.pv) { const h = 214; y += 6; x.fillStyle = NAV2; x.strokeStyle = e.pv === 2 ? VRD : CRM; x.lineWidth = 12; x.beginPath(); x.roundRect(34, y, W - 68, h, 30); x.fill(); x.stroke(); x.fillStyle = CRM; x.textAlign = "left"; x.font = F(900, 84); x.fillText("Para vos:", 74, y + h / 2 + 4); x.fillStyle = e.pv === 2 ? VRD : CRM; x.beginPath(); x.arc(W - 130, y + h / 2, 62, 0, 7); x.fill(); x.fillStyle = NAV; x.textAlign = "center"; x.font = F(900, 92); x.fillText("1", W - 130, y + h / 2 + 6); }
}
// Q4 · el "Para vos" en el celular de Inés. e = { resp, boton, toque 0..1, llamando }
function dibujarParaVos(x, W, H, e) {
  cabChat(x, W, H, "Para vos · 1", "Veterinaria Inés · agente de IA", AV_VET);
  let y = 224;
  y += burbuja(x, W, y, ["Luna no come", "desde ayer."], { px: 78, hora: "11:02", nombre: "Silvia" }) + 30;
  if (e.resp) y += burbuja(x, W, y, ["Eso lo ve la Dra. Inés.", "Ya le avisé: te llama", "ella."], { lado: "der", px: 62, hora: "11:02", ok: true }) + 30;
  if (e.boton) {
    const h = 210, by = Math.max(y + 10, H - 300);
    x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(38, by + 12, W - 68, h, 44); x.fill();
    x.fillStyle = e.llamando ? NAV2 : VRD; x.strokeStyle = NAV; x.lineWidth = 8; x.beginPath(); x.roundRect(30, by + (e.llamando ? 6 : 0), W - 68, h, 44); x.fill(); x.stroke();
    x.fillStyle = e.llamando ? VRD : NAV; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, e.llamando ? 68 : 80); x.fillText(e.llamando ? "Llamando a Silvia…" : "Llamar a Silvia", (W - 8) / 2, by + h / 2 + 4 + (e.llamando ? 6 : 0));
    if (e.toque > 0 && !e.llamando) { x.fillStyle = `rgba(11,18,32,${0.28 * e.toque})`; x.beginPath(); x.arc(W * 0.62, by + h / 2, 86 * (0.5 + 0.5 * e.toque), 0, 7); x.fill(); }
  }
}
// la pantalla del celular de la veterinaria en 3D (chica): modo "msg" (notificación), "off", "ok" (el agente contestó)
function dibujarCelS(x, W, H, modo, n = 1) {
  x.fillStyle = modo === "off" ? "#0b1220" : NAV2; x.fillRect(0, 0, W, H);
  x.fillStyle = modo === "off" ? "rgba(239,238,229,0.45)" : CRM; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 130); x.fillText(modo === "p3" ? "11:10" : modo === "p4" ? "12:20" : "10:40", W / 2, 200); x.font = F(700, 46); x.fillText("Sábado", W / 2, 300);
  if (modo === "off") return;
  const ok = modo === "ok";
  const by = 400, bh = 420; x.fillStyle = CRM; x.strokeStyle = ok ? VRD : ROJ; x.lineWidth = 14; x.beginPath(); x.roundRect(26, by, W - 52, bh, 40); x.fill(); x.stroke();
  avatar(x, ok ? AV_VET : FOTO.graciela, 110, by + 96, 62);
  x.fillStyle = NAV; x.textAlign = "left"; x.font = F(900, 60); x.fillText(ok ? "Agente" : "Graciela", 196, by + 98);
  if (ok) { okCirc(x, W / 2, by + 270, 90); }
  else { x.fillStyle = NAV2; for (const [yy, w] of [[200, 0.82], [262, 0.7], [324, 0.5]]) { x.beginPath(); x.roundRect(60, by + yy, (W - 120) * w, 30, 15); x.fill(); } }
  if (!ok) { x.fillStyle = ROJ; x.beginPath(); x.arc(W - 96, by + 6, 62, 0, 7); x.fill(); x.fillStyle = "#ffffff"; x.textAlign = "center"; x.font = F(900, 80); x.fillText(String(n), W - 96, by + 12); }
}
const INS_A = inserto([0x0b1220, 0x365f28, 0x365f28], 860, 1420, 1010, 34, { camara: true, funda: 0x16243d });   // chats
const INS_I = inserto([0x16243d, 0x1f3254, 0x1f3254], 860, 1420, 1010, 34, { camara: true, funda: 0x1f3254 });   // el de Inés
const INSERTOS = [INS_A, INS_I];
let cA = "", cI = "", cS = "", cW = "", cT = "";
function dibujarInterfaz(t) {
  const pa = planoActual;
  let k = "";
  if (pa === "P3i") { k = `pb${+(t >= T.jj)}${+(t >= T.si)}`; if (k !== cA) { cA = k; dibujarChatPablo(INS_A.tex.userData.x, 860, 1420, { jj: t >= T.jj, si: t >= T.si }); INS_A.tex.needsUpdate = true; } }
  if (pa === "P4i") { const kk = Math.round(sg(t, T.g5, T.g5 + LEN.g5) * 12) / 12; k = `gr${+(t >= T.envia)}${+(t >= T.audio1)}${kk}`; if (k !== cA) { cA = k; dibujarChatGraciela(INS_A.tex.userData.x, 860, 1420, { resp: t >= T.envia, audio: t >= T.audio1, k: kk }); INS_A.tex.needsUpdate = true; } }
  if (pa === "Q1i") {
    const e = { resp: t >= T.resp, botones: t >= T.botones, sel: Math.round(Math.sin(sg(t, T.toca - 0.12, T.toca + 0.1) * Math.PI) * 4) / 4, elegido: t >= T.toca + 0.08, agendado: t >= T.agendado };
    k = "ag" + JSON.stringify(e); if (k !== cA) { cA = k; dibujarChatAgente(INS_A.tex.userData.x, 860, 1420, e); INS_A.tex.needsUpdate = true; }
  }
  // el celular de Inés (inserto Q4 y en su mano en Q4b)
  { const e = { resp: t >= T.resp4, boton: t >= T.boton4, toque: Math.round(Math.sin(sg(t, T.toca4 - 0.12, T.toca4 + 0.1) * Math.PI) * 4) / 4, llamando: t >= T.toca4 + 0.08 };
    k = JSON.stringify(e); if (k !== cI && t >= T.q4 - 0.1) { cI = k; dibujarParaVos(INS_I.tex.userData.x, 860, 1420, e); INS_I.tex.needsUpdate = true; const x = pantI.userData.x; x.save(); x.scale(520 / 860, 1060 / 1420); dibujarParaVos(x, 860, 1420, e); x.restore(); pantI.needsUpdate = true; } }
  // el celular de la veterinaria en 3D
  { const n = t < T.cont[1] ? 1 : t < T.cont[2] ? 4 : 7;
    k = t < P1 ? (t < T.p4 ? (t < T.p3 ? "msg1" : "p3" + n) : "p47") : t < T.q1d - 0.02 ? "off" : "ok";
    if (k !== cS) { cS = k; dibujarCelS(pantS.userData.x, 520, 1060, k.startsWith("msg") ? "msg" : k.startsWith("p3") ? "p3" : k === "p47" ? "p4" : k, k === "p47" ? 7 : n); pantS.needsUpdate = true; } }
  // la tablet de la pared (parte 2) y la del mostrador (cierre)
  if (t >= P2) {
    const e = pa === "Q3t" ? { n: T.filas.filter((f) => t >= f).length, pv: t >= T.paravos ? (Math.floor((t - T.paravos) / 0.22) % 2 ? 1 : 2) : 0 } : t < T.q3t ? { n: 0, pv: 0, espera: 1 } : { n: 4, pv: t >= T.q4b ? 0 : 1 };
    k = JSON.stringify(e); if (k !== cW) { cW = k; dibujarPanel(pantW.userData.x, 900, 1272, e); pantW.needsUpdate = true; }
    if (cT !== "c") { cT = "c"; dibujarPanel(pantT.userData.x, 900, 1272, { n: 4, pv: 0 }); pantT.needsUpdate = true; }
  }
}

// =====================================================================================================
// LAS TARJETAS (globos, chips, rótulos)
// =====================================================================================================
// el globo de un audio de Graciela: avatar + play + onda arriba, el texto abajo
function crearGloboAudio(lineas, px = 64) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px);
  const limpio = (l) => l.replace(/[[\]]/g, "");
  const anchoT = Math.max(520, ...lineas.map((l) => med.measureText(limpio(l)).width + (l.includes("[") ? px * 0.5 : 0)));
  const cabH = 120, Wg = Math.round(anchoT + px * 1.2), H = Math.round(lineas.length * px * 1.22 + px * 0.7 + cabH);
  return crearTarjeta(Wg, H, (x, w, h) => {
    avatar(x, FOTO.graciela, 76, 70, 46); x.fillStyle = "#1f3254"; x.font = F(800, 42); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Graciela", 140, 46);
    onda(x, 144, 92, Math.min(w - 170, 460), "#1f3254", 0.6);
    lineas.forEach((l, i) => textoSel(x, l, w / 2, cabH + (h - cabH) / 2 + (i - (lineas.length - 1) / 2) * px * 1.22 - 4, px));
  });
}
const ROJO_T = "#ff9d92";
const GL = {
  sab: chip("Sábado, 10:40.", 58), c1110: chip("11:10.", 62), c1220: chip("12:20.", 62), c1230: chip("12:30.", 62), sab2: chip("Sábado, 10:40.", 58),
  msg: crearGloboV(["¿Cuánto sale el baño?", "¿Tenés turno hoy?"], 50, { cab: { cv: FOTO.graciela, nombre: "Graciela" } }),
  b1: crearGlobo(["Toto. No te [muevas.]"], 62),
  b2: crearGlobo(["Te [moviste.]"], 78),
  i3: crearGlobo(["Bruno, ¿contestaste", "el [celular?]"], 64),
  b4: crearGlobo(["¿Con qué [mano?]"], 78),
  sin: crearTarjeta(800, 112, () => {}, { fondo: "#16243d", borde: C.cr }),
  g5: crearGloboAudio(["Gracias, Bruno.", "Ya la [bañé yo.]"], 62),
  rPlata: crearRotulo([["Sábado de mañana: 7 sin contestar", ROJO_T, 44], ["5 baños que se fueron", null, 50], ["5 × $ 950 = $ 4.750 perdidos", ROJO_T, 56]], 50),
  g6: crearGloboAudio(["Una pregunta: ¿cómo saco", "el jabón del [techo?]"], 56),
  b7: crearGlobo(["No [sale.]"], 84),
  b1b: crearGlobo(["Toto. No te [muevas.]"], 62),
  rQ1: crearRotulo([["Contesta al instante,", "#5ce611", 50], ["con tus precios y tus horarios", null, 46]], 48),
  b9: crearGlobo(["[No] te moviste."], 78),
  i3b: crearGlobo(["Bruno, ¿contestaste", "el [celular?]"], 64),
  b10: crearGlobo(["Con [ninguna.]"], 78),
  r77: crearRotulo([["7 de 7 contestados", "#5ce611", 58]], 58),
  rMed: crearRotulo([["Lo médico te lo pasa a vos", "#5ce611", 52]], 52),
  i11: crearGlobo(["A Luna la llamo [yo.]"], 68),
  g12: crearGlobo(["Casi la baño [yo.]"], 72),
  b13: crearGlobo(["El techo lo", "pongo [yo.]"], 76),
};
let sinK = -1;
function ponerSin(t, cx, cy, orden = 2) {
  const n = T.cont.filter((c) => t >= c).length; if (!n) return;
  if (n !== sinK) { sinK = n; redibujar(GL.sin, (x, W, H) => { x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 56); const full = "Sin contestar: 1 → 4 → 7", w = x.measureText(full).width, X = (W - w) / 2; x.fillStyle = ROJO_T; x.fillText(["Sin contestar: 1", "Sin contestar: 1 → 4", full][n - 1], X, H / 2 + 3); }); }
  const tn = T.cont[n - 1];
  ponerGlobo(GL.sin, cx, cy, t < T.cont[0] ? 0 : (n === 1 ? 0.75 + 0.25 * bk(sg(t, tn, tn + 0.18)) : 1 + 0.06 * Math.sin(sg(t, tn, tn + 0.2) * Math.PI)), null, orden);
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
const _qh = new THREE.Quaternion();
function enMano(obj, per, lado, inclina = 0.3, dy = 0.06) { const m = manoMundo(per, lado, _a); obj.position.copy(m).add(V3(0, dy, 0)); per.cuerpo.getWorldQuaternion(_qh); obj.quaternion.copy(_qh); obj.rotateX(-inclina); }
const aC = (giro = 0, asiente = 0, ladea = 0.03) => ({ cabeza: { giro, asiente, ladea }, ojos: { x: giro * 0.6, y: -asiente * 0.8, abiertos: 0.95 } });

// =====================================================================================================
// LUGARES
// =====================================================================================================
const BR_T = { x: BX - 0.5, z: -1.47 };                 // Bruno detrás de la bañera
const BR_S = { x: BX - 1.33, z: -1.3 };                  // Bruno junto a la mesa de secado (12:20)
const TOTO_B = { x: BX + TUB.x - 0.14, y: TUB.piso, z: TUB.z + 0.02, giro: 1.2 };          // Toto parado en la bañera
const TOTO_S = { x: BX + MSEC.x + 0.03, y: MSEC.alto, z: MSEC.z - 0.02, giro: 0.75 };     // sentado en la mesa de secado
const TOTO_PU = { x: BX - 1.42, y: 0, z: -1.45, giro: 0.35 };                             // junto a la puerta (Q5)
const MORA_B = { x: BX + TUB.x + 0.06, y: TUB.piso + 0.1, z: TUB.z, giro: 0.4 };
const INES_D = { x: BX + BR + 0.02, z: (DR0 + DR1) / 2 - 0.05 };  // asomada a la puerta del consultorio
const INES_C = { x: -0.2, z: -1.02 };                    // en el consultorio, detrás de la mesa
const INES_R = { x: VX + 0.1, z: -0.5 };                 // delante del mostrador, a cámara (cierre)
const TOTO_R = { x: VX + 0.4, y: MOS.alto, z: -0.98 };
const GRA_P = { x: BX + (DB0 + DB1) / 2, z: BZ - 0.12 };   // Graciela en la puerta de la recepción
const CELI_P = V3(0.16, MESA.alto + 0.17, -0.58);        // el celular de Inés en su soporte, sobre la mesa de acero
const SOPI = new THREE.Group(); SOPI.position.set(CELI_P.x, MESA.alto + 0.01, CELI_P.z); SOPI.rotation.y = -1.15; scene.add(SOPI);
{ SOPI.add(caja(0.15, 0.02, 0.1, M.navy3, 0, 0.01, 0, 0.006)); const r = caja(0.1, 0.18, 0.014, M.navy3, 0, 0.1, -0.045, 0.006); r.rotation.x = -0.3; SOPI.add(r); sombras(SOPI); }

// =====================================================================================================
// CÁMARA: PLANOS [nombre, desde, claves | null (inserto)]; clave [t, px, py, pz, mx, my, mz, fov]
// =====================================================================================================
const CK = (globalThis.__CK || {});
const K0 = CK.K0 || [BX - 0.05, 1.66, 1.85, BX + 0.0, 1.3, -1.1, 50];                  // el cuadro 0 (y Q1)
const K0b = CK.K0b || [BX - 0.06, 1.6, 1.72, BX - 0.03, 1.3, -1.1, 50];                // el final del push-in (la mano que sale)
const KS = CK.KS || [BX - 0.22, 1.15, 2.0, BX - 0.25, 1.62, -1.2, 58];                  // la sacudida, plano abierto con el techo
const KBC = CK.KBC || [BX - 0.2, 1.56, 0.95, BX - 0.34, 1.5, -1.45, 44];               // Bruno de cerca ("Te moviste." / "No te moviste.")
const KI = CK.KI || [BX - 0.25, 1.5, 0.7, BX + 0.9, 1.42, -0.95, 46];                 // Inés en la puerta
const KBD = CK.KBD || [BX + 0.85, 1.58, 0.4, BX - 0.36, 1.44, -1.36, 50];               // Bruno desde la puerta ("¿Con qué mano?")
const KN = CK.KN || [BX + 0.98, 1.68, -0.6, BX + 0.4, 1.45, -1.62, 50];                // la nariz en la pantalla
const KP4 = CK.KP4 || [BX - 1.45, 1.45, 1.9, BX - 1.72, 1.18, -1.0, 50];                // la mesa de secado: Toto y Bruno
const KP4C = CK.KP4C || [BX - 1.05, 1.52, 0.8, BX - 1.33, 1.4, -1.3, 42];              // Bruno con el celular
const KT = CK.KT || [BX - 0.6, 0.9, 0.55, BX - 0.5, 2.6, -1.1, 58];                 // contrapicado: el techo
const KP5B = CK.KP5B || [BX - 1.5, 1.6, 1.7, BX - 1.72, 1.45, -1.0, 52];              // "No sale." y el copo
const KQ1D = CK.KQ1D || [BX + 0.4, 1.44, -0.95, BX + 0.59, 1.36, -1.66, 38];           // el celular en el estante
const KQ2B = CK.KQ2B || [BX - 0.05, 1.56, 1.38, BX - 0.18, 1.33, -1.2, 46];
const KTAB0 = CK.KTAB0 || [TABP.x, 1.93, TABP.z + 1.02, TABP.x, 1.94, TABP.z, 40];              // la tablet de la pared
const KTAB1 = CK.KTAB1 || [TABP.x, 1.94, TABP.z + 0.8, TABP.x, 1.94, TABP.z, 40];
const KQ4B = CK.KQ4B || [-1.05, 1.6, 1.55, -0.02, 1.36, -0.85, 46];                    // Inés en el consultorio
const KQ5 = CK.KQ5 || [BX + 0.3, 1.62, 1.45, BX - 0.14, 1.26, -1.1, 50];               // Mora en la bañera
const KQ5B = CK.KQ5B || [BX - 0.95, 1.4, 0.75, BX - 1.68, 1.12, -1.95, 48];            // Graciela en la puerta
const KQ5M = CK.KQ5M || [BX + 0.1, 1.25, 1.7, BX - 0.22, 2.0, -1.25, 54];             // el copo sube al techo
const KC = CK.KC || [VX + 0.05, 1.5, 1.95, VX + 0.05, 1.1, -0.8, 46];                  // el cierre
const off = (k, d) => k.map((v, i) => v + (d[i] ?? 0));
const PLANOS = [
  ["P1", 0, [[0, ...K0], [r2(T.saca + 0.5), ...K0b], [T.p1s, ...off(K0b, [0, 0, -0.05, 0, 0, 0, 0])]]],
  ["P1s", T.p1s, [[T.p1s, ...KS], [T.p1c, ...off(KS, [0, 0, -0.12, 0, 0.03, 0, 0])]]],
  ["P1c", T.p1c, [[T.p1c, ...KBC], [T.p2, ...off(KBC, [0, 0, -0.08, 0, 0, 0, -1])]]],
  ["P2", T.p2, [[T.p2, ...KI], [T.p2b, ...off(KI, [0.04, 0, -0.04, 0, 0, 0, -1])]]],
  ["P2b", T.p2b, [[T.p2b, ...KBD], [T.p2c, ...off(KBD, [-0.04, 0, -0.03, 0, 0, 0, -1])]]],
  ["P2c", T.p2c, [[T.p2c, ...off(KI, [0.04, 0, -0.04, -0.08, 0, 0, -2])], [T.p3, ...off(KI, [0.06, 0, -0.06, -0.08, 0, 0, -3])]]],
  ["P3n", T.p3, [[T.p3, ...KN], [T.p3i, ...off(KN, [0, -0.04, -0.14, 0, 0, 0, -1])]]],
  ["P3i", T.p3i, null],
  ["P4", T.p4, [[T.p4, ...KP4], [T.p4i, ...off(KP4, [0, 0, -0.08, 0, 0, 0, 0])]]],
  ["P4i", T.p4i, null],
  ["P4c", T.p4c, [[T.p4c, ...KP4C], [T.rot, ...off(KP4C, [0, 0, -0.05, 0, 0, 0, -1])]]],
  ["P4m", r2(T.rot - 0.05), [[r2(T.rot - 0.05), ...off(KP4, [0, 0, -0.04, 0, 0, 0, 0])], [T.p5, ...off(KP4, [0, 0, -0.12, 0, 0, 0, 0])]]],
  ["P5", T.p5, [[T.p5, ...KP4C], [T.p5m, ...off(KP4C, [0, 0, -0.1, 0, 0, 0, -1])]]],
  ["P5m", T.p5m, [[T.p5m, ...off(KP4, [0, 0, -0.06, 0, 0, 0, 0])], [T.techo, ...off(KP4, [0.0, 0.02, -0.2, 0, 0.06, 0, 0])]]],
  ["P5t", T.techo, [[T.techo, ...KT], [T.p5b, ...off(KT, [0.02, 0.06, -0.1, 0, 0, 0, -2])]]],
  ["P5b", T.p5b, [[T.p5b, ...KP5B], [T.plop, ...off(KP5B, [0, 0, -0.08, 0, 0, 0, 0])], [P1, ...off(KP5B, [0, 0.03, -0.2, 0, 0.06, 0, -1])]]],
  // ---- parte 2 ----
  ["Q1", P2, [[P2, ...K0], [r2(P2 + T.saca + 0.5), ...K0b]]],
  ["Q1d", T.q1d, [[T.q1d, ...KQ1D], [T.q1i, ...off(KQ1D, [0.01, 0, -0.06, 0, 0, 0, -1])]]],
  ["Q1i", T.q1i, null],
  ["Q2b", T.q2b, [[T.q2b, ...KQ2B], [T.q3, ...off(KQ2B, [0, 0, -0.08, 0, 0, 0, -1])]]],
  ["Q3", T.q3, [[T.q3, ...KI], [T.q3b, ...off(KI, [0.04, 0, -0.04, 0, 0, 0, -1])]]],
  ["Q3b", T.q3b, [[T.q3b, ...KBD], [T.q3t, ...off(KBD, [-0.04, 0, -0.03, 0, 0, 0, -1])]]],
  ["Q3t", T.q3t, [[T.q3t, ...KTAB0], [r2(T.q3t + 0.75), ...KTAB1], [T.q4, ...off(KTAB1, [0, 0, -0.04, 0, 0, 0, 0])]]],
  ["Q4", T.q4, null],
  ["Q4b", T.q4b, [[T.q4b, ...KQ4B], [T.q5, ...off(KQ4B, [0.03, 0, -0.1, 0, 0, 0, -1])]]],
  ["Q5", T.q5, [[T.q5, ...KQ5], [T.q5b, ...off(KQ5, [0, 0, -0.08, 0, 0, 0, 0])]]],
  ["Q5b", T.q5b, [[T.q5b, ...KQ5B], [T.q5m, ...off(KQ5B, [0, 0, -0.08, 0, 0, 0, -1])]]],
  ["Q5m", T.q5m, [[T.q5m, ...KQ5], [r2(T.sac2 + 0.2), ...KQ5], [r2(T.sac2 + 0.6), ...KQ5M], [T.q5c, ...off(KQ5M, [0, 0, 0, 0, 0.03, 0, 0])]]],
  ["Q5c", T.q5c, [[T.q5c, ...off(KBC, [0.06, 0, 0.12, 0.08, 0, 0, 7])], [T.c, ...off(KBC, [0.06, 0, 0.02, 0.08, 0, 0, 6])]]],
  ["C", T.c, [[T.c, ...KC], [DUR, ...off(KC, [0, 0, -0.1, 0, 0, 0, 0])]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.3) { console.error(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s), se saca`); PLANOS.splice(i, 1); } }
const SET_DE = (pa) => (pa === "C" ? "vet" : pa === "Q4b" ? "con" : "ban");

// =====================================================================================================
// POSES
// =====================================================================================================
const ARRIBA = { manoI: [0.36, 0.72, 0.26], manoD: [-0.36, 0.72, 0.26], codoI: [0.9, -0.5, 0.1], codoD: [-0.9, -0.5, 0.1] };
const G_ARRIBA = { manoI: [0.2, 0.54, 0.3], manoD: [-0.2, 0.54, 0.3], codoI: [0.7, -0.8, 0.1], codoD: [-0.7, -0.8, 0.1] };
const lomoDe = (d, v) => { d.torso.updateMatrixWorld(true); return d.torso.localToWorld(v.clone()); };
const narizDe = (per) => { per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(0, 0.27, 0.352)); };
const vidrioCel = () => { celS.updateMatrixWorld(true); return celS.localToWorld(V3(0.0, -0.05, 0.03)); };
const DUCHA_M = V3(BX + TUB.x + 0.16, 1.5, TUB.z - 0.02);   // el duchador en la mano, sobre la cabeza de Toto
function poseBruno(t) {
  const pa = planoActual, p2 = t >= P2;
  // ---- 12:20: junto a la mesa de secado, con la toalla al hombro y el celular ----
  if (!p2 && t >= T.p4) {
    const p = poseEn(t, [
      [0, { x: BR_S.x, z: BR_S.z, giro: 0.2, ...aC(0.0, 0.42), ...CARA.concentrada, ...BRAZOS.celular }],
      [r2(T.p4c + 0.1), { ...aC(0.0, 0.36), ...CARA.neutra, ojos: { abiertos: 0.9, y: -0.6 }, cejas: { alto: 0.3, ang: 0.1 } }, 0.2],
      [r2(T.g5 + 1.5), { ...aC(0.0, 0.08), ...CARA.resignado, ojos: { abiertos: 0.6, tension: 0.4, y: 0 } }, 0.3],
      [r2(T.p5 + 0.1), { ...aC(0.0, 0.36), ...CARA.neutra, ojos: { abiertos: 0.9, y: -0.6 }, cejas: { alto: 0.35, ang: 0.0 } }, 0.2],
      [r2(T.g6 + 1.6), { ...aC(0.0, 0.3), ...CARA.incredula, ojos: { abiertos: 0.8, y: -0.5 } }, 0.3],
      [r2(T.mira + 0.5), { cabeza: { giro: 0.12, asiente: -0.5, ladea: 0.0 }, ojos: { x: 0.1, y: 0.9, abiertos: 1, tension: 0.2 }, cejas: { alto: 0.55, ang: 0.3, asim: 0 }, boca: { sonrisa: -0.2, abierta: 0, ancho: 0.85 } }, 0.5],
      [r2(T.b7 + LEN.b7 + 0.12), { ...CARA.resignado, ojos: { abiertos: 0.7, tension: 0.4, y: 0.9, x: 0.1 } }, 0.2],
      [r2(T.plop + 0.3), { ...aC(0.0, 0.0), ...CARA.resignado, ojos: { abiertos: 0.5, tension: 0.5, x: 0, y: 0 } }, 0.22],
    ]);
    p.t = t; bocaVoz(p, t, T.b7, ENV.b7, 0.55); return p;
  }
  const base = { x: BR_T.x, z: BR_T.z, giro: 0.1, inclina: 0.24 };
  // ---- 12:30: Mora en la bañera, las dos manos en la perra ----
  if (p2 && t >= T.q5) {
    const p = poseEn(t, [
      [0, { ...base, ...aC(0.25, 0.32), ...BUENA }],
      [r2(T.q5b + 0.3), { ...aC(-0.3, 0.05), ...BUENA, cejas: { alto: 0.4, ang: 0.0 } }, 0.3],     // mira a Graciela en la puerta
      [r2(T.sac2 + 0.1), { ...aC(0.2, 0.25), ...SECO, ojos: { abiertos: 1, tension: 0.1 } }, 0.12],  // ni parpadea
      [T.q5c, { ...aC(0.0, 0.05), ...SECO, ojos: { abiertos: 0.95, tension: 0.1, x: 0, y: 0 }, cejas: { alto: 0.1, ang: 0.0 }, inclina: 0.24 }, 0.01],
      [r2(T.plop2 + 0.25), { boca: { sonrisa: 0.35, abierta: 0, ancho: 1 } }, 0.2],
    ]);
    manoA(bruno, p, "I", lomoDe(mora, V3(0.1, 0.12, 0.2)), 1, [0.7, -0.6, -0.2]); manoA(bruno, p, "D", lomoDe(mora, V3(-0.11, 0.1, 0.12)), 1, [-0.7, -0.6, -0.2]);
    p.t = t; bocaVoz(p, t, T.b13, ENV.b13, 0.55); return p;
  }
  // ---- parte 2: el enjuague, "No te moviste.", "Con ninguna." ----
  if (p2 && t >= T.q1d) {
    const p = poseEn(t, [
      [0, { ...base, ...aC(0.22, 0.34), ...BUENA, ojos: { abiertos: 0.9, feliz: 0.2, y: -0.4, x: 0.15 } }],
      [r2(T.b9 + 0.1), { ...aC(0.25, 0.3), ...BUENA, cejas: { alto: 0.65, ang: 0.0 } }, 0.2],
      [T.q3b, { giro: 0.62, inclina: 0.06, ...aC(-0.55, 0.5), ...BUENA, ojos: { abiertos: 1, feliz: 0.3, x: -0.6, y: -0.5 }, cejas: { alto: 0.45, ang: 0.0 }, ...ARRIBA }, 0.01],
      [r2(T.b10 - 0.06), { ...aC(0.3, 0.0), ojos: { abiertos: 1, feliz: 0.3, x: 0.2, y: 0 } }, 0.12],
      [r2(T.b10 + LEN.b10 + 0.12), { ...aC(-0.35, -0.14), ...MEDIA }, 0.25],   // señala la tablet con el mentón
    ]);
    if (t < T.q3b) {
      manoA(bruno, p, "D", lomoDe(toto, V3(0.0, 0.17, 0.12)), 1, [-0.7, -0.6, -0.2]);
      manoA(bruno, p, "I", DUCHA_M.clone().add(V3(0.0, Math.sin(t * 5) * 0.012, 0)), 1, [0.9, -0.4, -0.1]);
    }
    p.t = t; bocaVoz(p, t, T.b9, ENV.b9, 0.55); bocaVoz(p, t, T.b10, ENV.b10, 0.55); return p;
  }
  // ---- parte 1 (y Q1, el mismo cuadro): los dos brazos en la espuma; saca UNA mano; la sacudida; "¿Con qué mano?"; la nariz ----
  const tt = p2 ? t - P2 : t;
  const p = poseEn(tt, [
    [0, { ...base, ...aC(0.3, 0.24), ...CARA.concentrada, ojos: { abiertos: 0.92, y: -0.45, x: 0.3, tension: 0 }, cejas: { alto: 0.15, ang: 0.3 } }],
    [r2(T.saca + 0.65), { ...aC(0.2, 0.22), ojos: { abiertos: 0.95, y: -0.45, x: 0.25 }, cejas: { alto: 0.45, ang: 0.45 } }, 0.65],
    [r2(T.sac + 0.12), { cabeza: { giro: 0.0, asiente: -0.12, ladea: 0.05 }, ojos: { abiertos: 0.0 }, cejas: { alto: -0.3, ang: 0.3 }, boca: { sonrisa: -0.5, abierta: 0, ancho: 0.8 }, inclina: 0.16 }, 0.1],
    [r2(T.sac + 0.98), { ...aC(0.2, 0.2), ...CARA.resignado, ojos: { abiertos: 0.5, tension: 0.5, x: 0.2, y: -0.35 }, inclina: 0.26 }, 0.22],
    [T.p2b, { giro: 0.62, inclina: 0.06, ...aC(-0.55, 0.5), ...CARA.incredula, cejas: { alto: 0.45, ang: 0.2, asim: 0.5 }, ojos: { abiertos: 0.85, x: -0.6, y: -0.5, tension: 0 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.9 }, ...ARRIBA }, 0.01],
    [r2(T.b4 - 0.06), { ...aC(0.3, 0.0), ojos: { abiertos: 0.85, x: 0.2, y: 0, tension: 0 } }, 0.12],
    [T.p3, { x: BX - 0.06, z: -1.6, giro: 1.4, inclina: 0.12, ...aC(0.12, 0.05), ...CARA.concentrada, ojos: { abiertos: 0.8, x: 0.3, y: -0.1 }, cejas: { alto: 0.3, ang: 0.3, asim: 0 }, manoI: [0.34, 0.52, 0.22], manoD: [-0.4, 0.4, 0.1], codoI: [0.9, -0.5, 0.0], codoD: null }, 0.01],
    [T.nariz, { inclina: 0.36, ...aC(0.14, 0.0), ojos: { abiertos: 0.45, x: 0.5, y: -0.2 }, cejas: { alto: 0.5, ang: 0.4 } }, 0.5],
    [r2(T.nariz + 0.3), { inclina: 0.3, ojos: { abiertos: 0.9, x: 0.5, y: -0.1 }, cejas: { alto: 0.7, ang: 0.2 } }, 0.15],
  ]);
  if (tt < T.p2b) {
    const cruz = lomoDe(toto, V3(0.0, 0.165, 0.34)), lomo = lomoDe(toto, V3(0.0, 0.17, 0.08));
    const k = 0.92 * eio(sg(tt, T.saca, T.saca + 0.65)) * (1 - eio(sg(tt, T.sac + 0.02, T.sac + 0.25)));
    const toalla = V3(BX + TUB.x - TUB.w / 2 + 0.04, TUB.borde + 0.2, TUB.z + 0.08);
    const md = lomo.clone().lerp(toalla, k); md.y += Math.sin(cl(k / 0.92) * Math.PI) * 0.08;
    manoA(bruno, p, "I", cruz, 1, [0.7, -0.6, -0.2]); manoA(bruno, p, "D", md, 1, [-0.7, -0.6, -0.2]);
  } else if (tt >= T.p3 && tt < T.p4) {
    // la nariz: sin soltar a Toto (la derecha queda en el lomo) estira el cuello hasta el vidrio del celular
    manoA(bruno, p, "D", lomoDe(toto, V3(0.02, 0.17, 0.1)), 1, [-0.9, -0.3, -0.3]);
    const k = eio(sg(tt, T.nariz - 0.5, T.nariz)) * (1 - 0.1 * eio(sg(tt, T.nariz + 0.18, T.nariz + 0.32)));
    bruno.poner({ ...p, t: tt }); const d = vidrioCel().sub(narizDe(bruno));
    DBG.nariz = [r2(d.x), r2(d.y), r2(d.z)];
    p.x += d.x * k; p.z += d.z * k; p.y = (p.y || 0) + d.y * k;
    manoA(bruno, p, "D", lomoDe(toto, V3(0.02, 0.17, 0.1)), 1, [-0.9, -0.3, -0.3]);
  }
  p.t = tt; bocaVoz(p, tt, T.b1, ENV.b1, 0.5); if (!p2) { bocaVoz(p, tt, T.b2, ENV.b2, 0.5); bocaVoz(p, tt, T.b4, ENV.b4, 0.6); }
  return p;
}
const DBG = {};
// Inés: asomada a la puerta con los guantes en alto (P2 = Q3); en el consultorio se saca un guante (Q4b); a cámara (C)
function poseInes(t) {
  const pa = planoActual;
  if (pa === "C") {
    const p = poseEn(t, [[0, { x: INES_R.x, z: INES_R.z, giro: 0.0, ...aC(0.0, 0.02), ...CARA.sonrisa, manoI: [0.2, 0.3, 0.3], codoI: [0.8, -0.6, -0.1], manoD: [-0.24, 0.42, 0.3], codoD: [-0.8, -0.6, -0.1] }], [r2(T.i14 + 1.5), { ...aC(0.05, 0.0, 0.06), ...BUENA, manoD: [-0.3, 0.5, 0.3] }, 0.5], [r2(T.i14 + 2.6), { ...aC(0.0, 0.02, 0.0), ...FELIZ, manoD: [-0.24, 0.42, 0.3] }, 0.5]]);
    p.t = t; bocaVoz(p, t, T.i14, ENV.i14, 0.55); return p;
  }
  if (pa === "Q4b") {
    const p = poseEn(t, [
      [0, { x: INES_C.x, z: INES_C.z, giro: 0.0, ...aC(0.1, 0.2), ...CARA.concentrada, ojos: { abiertos: 0.95, y: -0.5, x: 0.2 }, manoI: [0.05, 0.42, 0.34], manoD: [-0.06, 0.44, 0.36], codoI: [0.8, -0.6, -0.1], codoD: [-0.8, -0.6, -0.1] }],
      [r2(T.q4b + 0.5), { manoI: [0.27, 0.34, 0.3], manoD: [-0.14, 0.46, 0.38], ...aC(0.2, 0.14), ...CARA.neutra, ojos: { abiertos: 1, y: -0.4, x: 0.25 }, cejas: { alto: 0.15, ang: -0.1 }, boca: { sonrisa: 0.3, abierta: 0, ancho: 1 } }, 0.3],
      [r2(T.toca4 + 0.3), { ...aC(0.15, 0.1), ...BUENA }, 0.3],
    ]);
    const k = eio(sg(t, T.toca4 - 0.4, T.toca4)) * (1 - 0.25 * eio(sg(t, T.toca4 + 0.1, T.toca4 + 0.35)));
    if (k > 0) { celI.updateMatrixWorld(true); manoA(ines, p, "D", celI.localToWorld(V3(0.0, 0.0, 0.085)), k, [-0.8, -0.6, -0.1]); p.dedoD = cl(k * 1.5); }
    p.t = t; bocaVoz(p, t, T.i11, ENV.i11, 0.55); return p;
  }
  const tt = t >= P2 ? t - T.q3 + T.p2 : t;   // Q3 = P2 (el mismo cuadro, el mismo audio)
  const p = poseEn(tt, [
    [0, { x: INES_D.x, z: INES_D.z, giro: -0.95, inclina: 0.2, ...aC(-0.2, 0.0), ...CARA.neutra, cejas: { alto: 0.4, ang: 0.1 }, ...G_ARRIBA }],
    [r2(T.i3 + LEN.i3 + 0.1), { ...aC(-0.2, 0.02), cejas: { alto: 0.6, ang: 0.15 } }, 0.2],
    [r2(T.p2c + 0.14), { inclina: 0.12, ...aC(0.0, 0.42), ...CARA.incredula, cejas: { alto: 0.5, ang: 0.25, asim: 0 }, ojos: { abiertos: 0.8, y: -0.7, x: 0 }, manoI: [0.17, 0.5, 0.38], manoD: [-0.17, 0.5, 0.38] }, 0.14],
    [r2(T.p2c + 0.5), { ...aC(0.0, 0.36), ...CARA.resignado, ojos: { abiertos: 0.6, tension: 0.3, y: -0.6 } }, 0.2],
  ]);
  p.t = tt; bocaVoz(p, tt, T.i3, ENV.i3, 0.6); return p;
}
// Graciela en la puerta, con la correa suelta en la mano
function poseGraciela(t) {
  const p = poseEn(t, [
    [0, { x: GRA_P.x, z: GRA_P.z, giro: 0.5, ...aC(0.22, 0.0), ...CARA.sonrisa, manoI: [0.16, 0.44, 0.3], manoD: [-0.3, 0.14, 0.14], codoI: [0.8, -0.6, -0.1] }],
    [r2(T.g12 + 0.1), { ...aC(0.15, 0.03, 0.08), ...FELIZ, cejas: { alto: 0.6, ang: 0.3 } }, 0.2],
    [r2(T.plop2 + 0.2), { ...aC(0.2, -0.05, 0.05), ...CARA.feliz }, 0.25],
  ]);
  p.t = t; bocaVoz(p, t, T.g12, ENV.g12, 0.6); return p;
}
// la sacudida de un perro: 0..1 → { rol (giro del cuerpo en su eje), cab [giro, asiente, ladea], or (orejas) }
function sacudida(u, f = 5.5) {
  if (u <= 0 || u >= 1) return null;
  const a = Math.pow(Math.sin(u * Math.PI), 0.6), w = u * Math.PI * 2 * f;
  return { rol: 0.26 * a * Math.sin(w), cab: [0.35 * a * Math.sin(w + 0.9), -0.05, 0.55 * a * Math.sin(w + 0.5)], or: 0.5 + 0.5 * Math.sin(w * 1.3) };
}
// Toto: parado en la bañera (enjabonado), sentado en la mesa de secado (seco, de moño), junto a la puerta (Q5), en el mostrador (C)
function poseToto(t) {
  const pa = planoActual, p2 = t >= P2;
  if (pa === "C") return { x: TOTO_R.x, y: TOTO_R.y, z: TOTO_R.z, giro: -0.2, sentado: 1, cola: 0.9, orejas: 0.95, cejas: 0.5, jadeo: 0.45, cabeza: { giro: -0.1, asiente: -0.06, ladea: 0.14 + 0.05 * Math.sin(t * 2) }, t };
  if (p2 && t >= T.q5) return { ...TOTO_PU, sentado: 1, cola: 1, orejas: 0.95, cejas: 0.5, jadeo: 0.6, cabeza: { giro: -0.35, asiente: -0.25, ladea: 0.12 }, t };
  if (!p2 && t >= T.p4) {
    const c = poseEn(t, [[0, { cab: [0.1, -0.05, 0.1] }], [r2(T.g5 + 0.4), { cab: [0.22, -0.1, 0.3] }, 0.25], [r2(T.g6 + 1.6), { cab: [0.18, -0.12, 0.5] }, 0.25], [r2(T.mira + 0.6), { cab: [0.1, -0.45, 0.1] }, 0.4], [r2(T.plop + 0.1), { cab: [0.3, -0.2, 0.25] }, 0.15]]);
    return { ...TOTO_S, sentado: 1, cola: t >= T.plop ? 1 : 0.75, orejas: 0.95, cejas: 0.5, jadeo: t >= T.plop ? 0.8 : 0.3, cabeza: { giro: c.cab[0], asiente: c.cab[1], ladea: c.cab[2] }, t };
  }
  if (p2 && t >= T.q1d) {   // el enjuague: quieto, contento, los ojos entrecerrados bajo el agua
    const ag = t < T.q3;
    return { ...TOTO_B, cola: 0.55, colaAlta: 0.7, orejas: ag ? 0.35 : 0.8, cejas: 0.4, jadeo: ag ? 0.2 : 0.6, ojos: { abiertos: ag ? 0.4 : 1 }, cabeza: { giro: -0.45, asiente: ag ? 0.08 : -0.06, ladea: 0.08 }, t };
  }
  const tt = p2 ? t - P2 : t;
  const c = poseEn(tt, [
    [0, { cab: [-0.55, -0.06, 0.1], ox: 0 }], [r2(T.saca + 0.55), { cab: [-0.25, -0.08, -0.06], ox: 1 }, 0.3],   // lo mira de reojo
    [r2(T.sac + 1.0), { cab: [-0.5, -0.1, 0.22], ox: 0 }, 0.2], [T.p3, { cab: [0.5, -0.12, 0.3], ox: 0.4 }, 0.3],
  ]);
  const s = sacudida(sg(tt, T.sac, T.sac + 0.7));
  const dsp = tt >= T.sac + 0.7;
  const p = { ...TOTO_B, cola: dsp ? 1 : 0.45, colaAlta: 0.75, orejas: s ? s.or : 0.75, cejas: 0.4, jadeo: s ? 0 : dsp ? 0.85 : 0.3, ojos: { x: c.ox, abiertos: s ? 0.15 : 1 }, cabeza: { giro: s ? c.cab[0] + s.cab[0] : c.cab[0], asiente: c.cab[1], ladea: s ? s.cab[2] : c.cab[2] }, t: tt };
  p.rol = s ? s.rol : 0;
  return p;
}
function poseMora(t) {
  const s = sacudida(sg(t, T.sac2, T.sac2 + 0.5), 6);
  return { ...MORA_B, sentado: 1, cola: 0.8, orejas: s ? s.or : 0.7, cejas: 0.5, jadeo: s ? 0 : 0.5, ojos: { abiertos: s ? 0.15 : 1 }, cabeza: { giro: s ? -0.2 + s.cab[0] : -0.2, asiente: -0.05, ladea: s ? s.cab[2] : 0.1 }, rol: s ? s.rol : 0, t };
}

// =====================================================================================================
// RENDER
// =====================================================================================================
function luces(set) {
  scene.background.set(0x0b1220);
  cielo.color.set(0xf8faf8); cielo.groundColor.set(0x8a8a80); cielo.intensity = 1.85; relleno.intensity = 0.75; sol.intensity = 1.35; sol.color.set(0xf6f8ff);
  if (set === "ban") { sol.position.set(BX - 1.0, 6.5, 2.0); sol.target.position.set(BX - 0.5, 0.5, -0.9); relleno.position.set(BX + 0.5, 3, 9); relleno.target.position.set(BX, 1, 0); }
  else if (set === "vet") { sol.position.set(VX + 1.2, 6.5, 2.0); sol.target.position.set(VX, 0.5, -1.0); relleno.position.set(VX + 1, 3, 9); relleno.target.position.set(VX, 1, 0); }
  else { sol.position.set(1.2, 6.5, 1.7); sol.target.position.set(0, 0.5, -0.8); relleno.position.set(1, 3, 9); relleno.target.position.set(0, 1, 0); }
  sol.target.updateMatrixWorld(); relleno.target.updateMatrixWorld();
}
const coronilla = (per, dy = 0.02, dz = 0) => { per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(0, 0.585 + dy, dz)); };
function ponerPerro(d, p) { d.poner(p); if (p.rol) d.raiz.rotateZ(p.rol); d.panuelo.visible = false; d.curita.visible = false; d.raiz.updateMatrixWorld(true); }
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const p2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, set = SET_DE(pa), ban = set === "ban" && pl[2] !== null;
  luces(set);
  for (const c of CARTEL) c.visible = false;   // el cartel del consultorio quedaba cortado arriba
  dibujarInterfaz(t);
  const q5 = p2 && t >= T.q5 && ban;
  const seco = (!p2 && t >= T.p4) || q5 || pa === "C";            // Toto seco, esponjado y de moño
  const vis = {
    bruno: ban, ines: (ban && (pa === "P2" || pa === "P2c" || pa === "Q3")) || pa === "Q4b" || pa === "C",
    graciela: q5, toto: (ban && pa !== "Q5b") || pa === "C", mora: q5,
  };
  bruno.raiz.visible = vis.bruno; ines.raiz.visible = vis.ines; graciela.raiz.visible = vis.graciela; toto.raiz.visible = vis.toto; mora.raiz.visible = vis.mora;
  // ---- los estados de la espuma (continuidad) ----
  const enTina = !seco;
  { // Toto: la cresta derecha hasta la sacudida, torcida después; en la parte 2 se le va con el enjuague
    const E = E_TOTO; let cr = 0, torc = 0, lomo = 0;
    if (enTina && !p2) { cr = 1; torc = t >= T.sac + 0.4 ? 1 : 0; lomo = t >= T.sac + 0.3 ? 0.85 : 1; }
    if (enTina && p2) { const k = 1 - eio(sg(t, T.q2b + 0.05, T.q2b + 0.95)); cr = t < T.q2b ? 1 : k; lomo = t < T.q2b ? 1 : k; if (t >= T.q3) cr = lomo = 0; }
    E.cresta.visible = cr > 0.03; E.cresta.scale.set(1, cr, 1); E.cresta.rotation.set(torc ? -0.55 : 0, 0, torc ? 0.22 : 0); E.cresta.position.set(torc ? -0.01 : 0, torc ? -0.03 : -0.03 * (1 - cr), torc ? -0.05 : 0);
    const sk = sacudida(sg(p2 ? -1 : t, T.sac, T.sac + 0.7)); if (sk) E.cresta.rotation.z = 0.5 * Math.sin(sg(t, T.sac, T.sac + 0.7) * 40);
    E.lomoE.visible = E.collarE.visible = lomo > 0.03; E.lomoE.scale.setScalar(Math.max(0.05, lomo)); E.collarE.scale.setScalar(Math.max(0.05, lomo));
    E.mojar(enTina ? 1 : 0); ESC_TOTO.scale.setScalar(0.9 * (seco ? 1.07 : 1)); MONO.visible = seco;
  }
  E_MORA.mojar(1);
  ESP_MANOS.forEach((g) => { g.visible = (!p2 && t < T.p4) || (p2 && t < T.q2b) || q5; });
  ESP_CARA.visible = !p2 && t >= T.sac + 0.42 && t < T.p4; ESP_NARIZ.visible = !p2 && t >= T.nariz + 0.1 && t < T.p4;
  TOALLA_B.visible = ban && (p2 || t < T.p4); TOALLA_H.visible = !p2 && t >= T.p4;
  TABW.visible = p2 && pa !== "Q2b"; ESP_CEL.visible = !p2 && t >= T.sac + 0.45;
  guantes(pa !== "C", pa !== "C" && !(pa === "Q4b" && t >= T.q4b + 0.32));
  // ---- poses (primero los perros: las manos de Bruno van al lomo) ----
  if (vis.toto) ponerPerro(toto, poseToto(t));
  if (vis.mora) ponerPerro(mora, poseMora(t));
  // el celular de la veterinaria en su soporte (vibra cuando entra un mensaje)
  { const tv = p2 ? -1 : t;
    const vib = (!p2 && (t < 0.6 || en(t, T.vib2, T.vib2 + 0.5) || T.cont.some((c) => en(t, c, c + 0.25)))) || (p2 && en(t, T.q1d, T.q1d + 0.3));
    celS.visible = ban && (p2 || t < T.p4); celS.scale.setScalar(2.0);
    celS.position.set(BX + CELP.x + (vib ? Math.sin(t * 90) * 0.004 : 0), EST.y + 0.035 + 0.166, CELP.z); celS.rotation.set(-0.3, CEL_YAW, vib ? Math.sin(t * 70) * 0.03 : 0, "YXZ"); celS.updateMatrixWorld(true); }
  if (vis.bruno) bruno.poner(poseBruno(t));
  if (vis.ines) ines.poner(poseInes(t));
  if (vis.graciela) graciela.poner(poseGraciela(t));
  if (window.__oc) { for (const n of window.__oc.split(",")) ({ bruno, ines, graciela, toto, mora })[n].raiz.visible = false; }
  // ---- los objetos de mano ----
  celB.visible = ban && !p2 && t >= T.p4;
  if (celB.visible) { bruno.cuerpo.getWorldQuaternion(_q); const a = manoMundo(bruno, "I", _a), b = manoMundo(bruno, "D", _b); celB.position.copy(a).add(b).multiplyScalar(0.5).add(V3(0, 0.05, 0)); celB.quaternion.copy(_q); celB.rotateY(Math.PI); celB.rotateX(0.35); }
  celI.visible = SOPI.visible = pa === "Q4b"; celI.position.copy(CELI_P); celI.rotation.set(-0.28, -1.15, 0, "YXZ");
  GUANTE.visible = pa === "Q4b" && t >= T.q4b + 0.32; if (GUANTE.visible) { GUANTE.position.copy(manoMundo(ines, "I", _a)).add(V3(0, -0.03, 0.04)); GUANTE.rotation.set(0, 0.4, 0.15 * Math.sin(t * 6)); }
  CORREA.visible = vis.graciela; if (CORREA.visible) { CORREA.position.copy(manoMundo(graciela, "D", _a)).add(V3(0, -0.1, 0.03)); CORREA.rotation.set(0, 0.5, 0.06 * Math.sin(t * 4)); }
  // el duchador: colgado del poste, o en la mano de Bruno sobre Toto (Q2b) con el chorro
  { const mano = ban && p2 && t >= T.q1d && t < T.q3b;
    DUCHA.visible = MANG.visible = ban; MANG2.visible = false; for (const g of GOTAS) g.visible = false;
    if (mano) {
      const m = manoMundo(bruno, "I", _a), cab = toto.cabeza.getWorldPosition(_b).add(V3(0, 0.12, 0));
      DUCHA.position.copy(m).add(V3(0, 0.02, 0.02)); const h0 = DUCHA.position.clone().add(V3(0, -0.02, 0.0));
      const dir = cab.clone().sub(h0).normalize(); DUCHA.quaternion.setFromUnitVectors(V3(0, 0.479, 0.878).normalize(), dir); DUCHA.updateMatrixWorld(true);
      const boca = DUCHA.localToWorld(V3(0, 0.115, 0.058));
      MANG.visible = false; MANG2.visible = true; entre(MANG2, V3(BX + TUB.x + TUB.w / 2 - 0.26, TUB.borde + 0.02, TUB.z - TUB.d / 2 + 0.07), DUCHA.localToWorld(V3(0, -0.085, 0)), 0.007);
      GOTAS.forEach((g, i) => { const u = (i / GOTAS.length + t * 2.4) % 1; g.visible = true; g.position.copy(boca).lerp(cab, u); g.position.x += Math.sin(i * 2.4) * 0.035 * u; g.position.z += Math.cos(i * 1.7) * 0.03 * u; g.position.y -= 0.03 * u * u; g.scale.set(0.011, 0.034, 0.011); g.quaternion.setFromUnitVectors(_up, dir); });
    } else { DUCHA.position.copy(DUCHA_P); DUCHA.rotation.set(0, -0.4, 0); }
  }
  // la espuma que voló (parte 1, desde la sacudida) y el copo suelto
  ponerCopos(t, ban && !p2 && t >= T.sac);
  { let on = false; const c = COPO1;
    if (ban && !p2 && t >= T.sac + 0.45) { on = true; const u = sg(t, T.cae, T.plop), top = coronilla(bruno, 0.065, 0.05); if (t < T.cae) { c.position.copy(TECHO_S); c.position.y -= 0.04; c.position.x += Math.sin(sg(t, T.cae - 0.35, T.cae) * 14) * 0.006; c.scale.setScalar(1.25); } else if (u < 1) { c.position.copy(TECHO_S).lerp(top, u * u); c.scale.setScalar(1.25); } else { c.position.copy(top); c.position.y += 0.025 * Math.exp(-(t - T.plop) * 8) * Math.abs(Math.sin((t - T.plop) * 18)); c.scale.setScalar(1.25); } }
    if (q5 && t >= T.sac2 + 0.18) { on = true; const u = sg(t, T.sac2 + 0.18, T.sac2 + 0.6), v = sg(t, T.cae2, T.plop2); mora.cabeza.getWorldPosition(_a); const top = coronilla(bruno, 0.065, 0.05);
      if (u < 1) { c.position.copy(_a).lerp(TECHO_T, 1 - Math.pow(1 - u, 2)); c.scale.setScalar(1.6); } else if (t < T.cae2) { c.position.copy(TECHO_T); c.position.y -= 0.05; c.scale.setScalar(1.6); } else if (v < 1) { c.position.copy(TECHO_T).lerp(top, v * v); c.scale.setScalar(1.25); } else { c.position.copy(top); c.position.y += 0.025 * Math.exp(-(t - T.plop2) * 8) * Math.abs(Math.sin((t - T.plop2) * 18)); c.scale.setScalar(1.25); } }
    c.visible = on; if (on) { c.updateMatrixWorld(true); DBG.copo = enPantalla(c.position).map(Math.round); } }
  // ---- cámara ----
  if (Array.isArray(pl[2])) ponerCam(catmull(pl[2], t), t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  // ---- insertos ----
  const INS = { P3i: INS_A, P4i: INS_A, Q1i: INS_A, Q4: INS_I }[pa];
  for (const I of INSERTOS) I.g.visible = I === INS;
  if (INS) {
    ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t); camera.updateMatrixWorld(true);
    const k = sg(t, pl[1], pl[1] + 1.2), kk = halfK();
    let esc = lerp(1.0, 1.03, eo(k)), dy = 0;
    if (pa === "Q1i") { const z = eio(sg(t, T.q2 - 0.35, T.q2 + 0.05)); esc = lerp(esc, 1.1, z); dy = -0.03 * z; }   // push-in a los botones
    INS.g.position.set(0, dy, -1); INS.g.scale.setScalar(kk * PXK * esc);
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
  const sal = (tf) => (t >= tf ? 0 : 1);
  const pa = planoActual, p2 = t >= P2, tt = p2 ? t - P2 : t;
  // el globo de Bruno en el cuadro 0: a la izquierda, debajo del título
  const b1 = (g) => { const [hx, hy] = coronillaPx(bruno); ponerGlobo(g, hx + 60, Math.max(hy - 96 - g.userData.H / 2, 496 + g.userData.H / 2), ent(T.b1) * sal(T.saca + 0.55), [hx, hy + 6], 2); };
  if (pa === "P1") {
    ponerGlobo(GL.sab, 300, 416, 1, null);
    if (t >= T.msg && t < T.saca + 0.3) { const [cx, cy] = objPx(celS, V3(0, 0, 0.01)), H = GL.msg.userData.H; ponerGlobo(GL.msg, 700, 1590, ent(T.msg), null, 1); ponerGuia(GUIAS[0], 880, 1590 - H / 2 - 8, cx + 6, cy + 70, eo(sg(t, T.msg + 0.05, T.msg + 0.3))); }
    if (t >= T.b1) b1(GL.b1);
  }
  if (pa === "P1c" && t >= T.b2) hablar(GL.b2, bruno, ent(T.b2), 1, 0);
  if (pa === "P2" && t >= T.i3) hablar(GL.i3, ines, ent(T.i3), 1, -40);
  if (pa === "P2b" && t >= T.b4) hablar(GL.b4, bruno, ent(T.b4), 1, 0);
  if (pa === "P3n") { ponerGlobo(GL.c1110, 230, 230, 1, null); ponerSin(t, 540, 1690); }
  if (pa === "P3i") ponerSin(t, 540, 150);
  if (pa === "P4" || pa === "P4c" || pa === "P4m") ponerGlobo(GL.c1220, 230, 230, 1, null);
  const audio = (g, t0) => { const [cx, cy] = objPx(celB, V3(0, 0.08, 0)); ponerGlobo(g, 540, 1600, ent(t0), [cx, cy], 1); };
  if (pa === "P4c" && t >= T.g5) audio(GL.g5, T.g5);
  if (pa === "P4m") ponerGlobo(GL.rPlata, 540, 1620, ent(T.rot), null, 2);
  if ((pa === "P5" || pa === "P5m") && t >= T.g6) audio(GL.g6, T.g6);
  if (pa === "P5b" && t >= T.b7 && t < T.cae + 0.1) hablar(GL.b7, bruno, ent(T.b7), 1, 0);
  if (pa === "Q1") { ponerGlobo(GL.sab2, 300, 416, 1, null); if (t >= T.b1b) { const [hx, hy] = coronillaPx(bruno), g = GL.b1b; ponerGlobo(g, hx + 60, Math.max(hy - 96 - g.userData.H / 2, 496 + g.userData.H / 2), ent(T.b1b), [hx, hy + 6], 2); } }
  if (pa === "Q1i" && t >= T.rq1) ponerGlobo(GL.rQ1, 540, 150, ent(T.rq1), null, 1);
  if (pa === "Q2b" && t >= T.b9) hablar(GL.b9, bruno, ent(T.b9), 1, 0);
  if (pa === "Q3" && t >= T.i3b) hablar(GL.i3b, ines, ent(T.i3b), 1, -40);
  if (pa === "Q3b" && t >= T.b10) hablar(GL.b10, bruno, ent(T.b10), 1, 0);
  if (pa === "Q3t" && t >= T.r77) ponerGlobo(GL.r77, 540, 1720, ent(T.r77), null, 1);
  if (pa === "Q4" && t >= T.rmed) ponerGlobo(GL.rMed, 540, 150, ent(T.rmed), null, 1);
  if (pa === "Q4b" && t >= T.i11) hablar(GL.i11, ines, ent(T.i11), 1, 0);
  if (pa === "Q5" || pa === "Q5b") ponerGlobo(GL.c1230, 230, 230, 1, null);
  if (pa === "Q5b" && t >= T.g12) hablar(GL.g12, graciela, ent(T.g12), 1, 0);
  if (pa === "Q5c" && t >= T.b13 && t < T.cae2 + 0.2) hablar(GL.b13, bruno, ent(T.b13), 1, 0, -70);   // (r1) se va cuando cae el copo: que no lo pise
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), dbg: DBG }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
