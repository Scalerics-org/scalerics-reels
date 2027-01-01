// Capa 3D de taller-mi-cunado (Three.js r170 local). Base: reels/taller-salgo-manana.
// Se edita en partes/src/0*.js y se arma con ./mk.sh (nunca tocar assets/tres.js). renderAt(t) es una función pura del tiempo.
// 01 utilidades y luces · 02 auto (con el baúl hueco) y manos · 03 tarjetas · 04-mundo taller, EL PARLANTE, las piezas, el vano, la cocina · 04b manos y cámara ·
// 05 pantallas (tablet, celular) · 06 poses · 07 burbujas, cámaras y PLANOS · 08 render
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearTablet, crearReloj, crearMate } from "./personajes.js";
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
const C = { navy: 0x0b1220, navy2: 0x16243d, navy3: 0x1f3254, edge: 0x2c4268, cr: 0xefeee5, cr2: 0xd9d7c9, cr3: 0xb4b2a3, g: 0x5ce611, gd: 0x3fa60a, red: 0xc7655b, blanco: 0xf6f5f0, kraft: 0xc9a46b };
const mat = (color, rough = 0.6, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, ...extra });
const M = {
  navy: mat(C.navy, 0.5), navy2: mat(C.navy2, 0.75), navy3: mat(C.navy3, 0.6), edge: mat(C.edge, 0.6),
  cr: mat(C.cr, 0.75), cr2: mat(C.cr2, 0.75), cr3: mat(C.cr3, 0.6), g: mat(C.g, 0.5), gd: mat(C.gd, 0.5), red: mat(C.red, 0.55),
  acero: mat(0x8f969f, 0.35, { metalness: 0.6 }), goma: mat(0x23262c, 0.85), madera: mat(0xb98d5e, 0.8), pared: mat(0xf3f0e2, 0.92, { emissive: 0xefeee5, emissiveIntensity: 0.16 }), zocalo: mat(0x0b1220, 0.85),
  asfalto: mat(0x50545c, 0.95), hormigon: mat(0xd9d7c9, 0.85), paragolpe: mat(0x3a3f4a, 0.6), kraft: mat(C.kraft, 0.85), chasis: mat(0x2e3238, 0.6, { metalness: 0.2 }),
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

// ---------- luces: de frente y de arriba a la derecha (por el lado de la cámara), para que el auto en alto no tape las caras ----------
const sol = new THREE.DirectionalLight(0xfff3e0, 1.5);
sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -0.0006; sol.shadow.normalBias = 0.02; sol.shadow.radius = 4;
Object.assign(sol.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 0.5, far: 40 });
scene.add(sol, sol.target);
const cielo = new THREE.HemisphereLight(0xf8faf6, 0x8a8678, 1.6); scene.add(cielo);
const relleno = new THREE.DirectionalLight(0xf4f6ff, 0.8); scene.add(relleno, relleno.target);
const rim = new THREE.DirectionalLight(0xfff6e6, 0.5); rim.position.set(-4, 5, -8); scene.add(rim);
// =====================================================================================================
// EL AUTO: el de juguete de los talleres, ahora también hatchback (Walter: blanco, sin marca), con la puerta del conductor
// que se abre. Mira hacia +z; su izquierda (el lado del conductor) es +x. Origen en el piso, en el centro.
// =====================================================================================================
const llantaT = lienzo(256, 256, (x, w) => { x.fillStyle = "#23262c"; x.fillRect(0, 0, w, w); x.fillStyle = "#efeee5"; x.beginPath(); x.arc(w / 2, w / 2, w * 0.3, 0, 7); x.fill(); x.fillStyle = "#b4b2a3"; for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; x.beginPath(); x.arc(w / 2 + Math.cos(a) * w * 0.17, w / 2 + Math.sin(a) * w * 0.17, w * 0.045, 0, 7); x.fill(); } x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w / 2, w / 2, w * 0.07, 0, 7); x.fill(); });
const ML = { vidrio: mat(0x3a5480, 0.3, { metalness: 0.2, transparent: true, opacity: 0.6, depthWrite: false }), interior: mat(0x1f3254, 0.9), faro: new THREE.MeshStandardMaterial({ color: 0xfffbea, emissive: 0xfff4d0, emissiveIntensity: 0.6, roughness: 0.2 }), llanta: new THREE.MeshStandardMaterial({ map: llantaT, roughness: 0.6 }) };
function crearRueda() { const r = new THREE.Group(); const cub = mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.22, 28), [M.goma, ML.llanta, ML.llanta]); cub.rotation.z = Math.PI / 2; r.add(cub); return sombras(r); }
const BAUL_D = 0.95;
function crearAuto(color, patente, { hatch = false, puerta = false, util = false, vano = false, limpia = false, piloto = null, suelto = false, baul = false } = {}) {
  const carro = mat(color, 0.42);
  const patenteT = lienzo(512, 150, (x, w, h) => { x.fillStyle = "#f8f7f2"; x.fillRect(0, 0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, patente, 800, 104, w - 50); x.fillText(patente, w / 2, h / 2 + 4); });
  const g = new THREE.Group();
  const L = hatch ? 3.05 : 3.3, W = 1.5;
  let porton = null, pisoF = null, vl = null;
  if (!baul) g.add(caja(W, 0.5, L, carro, 0, 0.53, 0, 0.16));
  else {
    // (salgo-manana) EL BAÚL DE VERDAD: la cola es hueca. Atrás (-z) quedan el piso, dos costados, el zócalo, el respaldo y el portón con bisagra arriba
    const D = BAUL_D, zr = -L / 2, IN = mat(0x6d7f9c, 0.9), IN2 = mat(0x55667f, 0.9);
    g.add(caja(W, 0.5, L - D + 0.02, carro, 0, 0.53, D / 2 + 0.01, 0.16));
    for (const sx of [-1, 1]) {
      g.add(caja(0.1, 0.5, D + 0.3, carro, sx * (W / 2 - 0.05), 0.53, zr + (D + 0.3) / 2, 0.045));
      g.add(caja(0.012, 0.9, D - 0.03, IN, sx * (W / 2 - 0.106), 0.97, zr + D / 2 + 0.015, 0.004));   // el tapizado de adentro
      g.add(caja(0.1, 0.76, 0.1, carro, sx * (W / 2 - 0.06), 1.11, zr + 0.06, 0.03));                  // el parante de atrás
      g.add(caja(0.1, 0.27, 0.05, M.red, sx * (W / 2 - 0.055), 0.66, zr - 0.012, 0.02));               // el faro vertical
    }
    g.add(caja(W - 0.12, 0.2, D, M.navy3, 0, 0.39, zr + D / 2, 0.02)); g.add(caja(W - 0.2, 0.012, D - 0.04, IN2, 0, 0.496, zr + D / 2, 0.004));
    g.add(caja(W - 0.02, 0.23, 0.08, carro, 0, 0.415, zr + 0.03, 0.035)); g.add(caja(W - 0.22, 0.02, 0.1, M.paragolpe, 0, 0.525, zr + 0.05, 0.008));   // el zócalo y su goma
    g.add(caja(W - 0.22, 0.62, 0.07, IN, 0, 0.8, zr + D, 0.03));                                       // el respaldo de atrás
    // el pozo de la rueda de auxilio (disco oscuro con borde) y el piso falso que se levanta
    const pz = new THREE.Group(); pz.position.set(0, 0.504, zr + 0.5); g.add(pz); pz.add(mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.006, 44), M.navy)); { const ar = mesh(new THREE.TorusGeometry(0.345, 0.014, 8, 44), M.cr3, 0, 0.004, 0); ar.rotation.x = Math.PI / 2; pz.add(ar); }
    pisoF = new THREE.Group(); pisoF.position.set(0, 0.512, zr + D - 0.05); g.add(pisoF); pisoF.add(caja(W - 0.24, 0.022, D - 0.1, IN2, 0, 0, -(D - 0.1) / 2, 0.008)); pisoF.add(caja(0.2, 0.012, 0.05, M.edge, 0, 0.012, -(D - 0.18), 0.005));
    // el portón: luneta + chapa, bisagra en el borde de atrás del techo
    porton = new THREE.Group(); porton.position.set(0, 1.5, zr + 0.06); g.add(porton);
    porton.add(caja(W - 0.1, 0.55, 0.07, carro, 0, -0.695, 0, 0.03)); porton.add(caja(W - 0.3, 0.42, 0.02, IN, 0, -0.68, 0.042, 0.02));
    for (const sx of [-1, 1]) porton.add(caja(0.09, 0.46, 0.06, carro, sx * (W / 2 - 0.095), -0.22, 0, 0.025)); porton.add(caja(W - 0.1, 0.08, 0.06, carro, 0, -0.03, 0, 0.025));
    vl = ML.vidrio.clone(); porton.add(caja(W - 0.26, 0.38, 0.02, vl, 0, -0.24, 0, 0.01));   // (mi-cunado) la luneta tiene su vidrio: se aclara en el apagón
    porton.add(caja(0.2, 0.04, 0.03, M.navy3, 0, -0.9, 0.045, 0.01)); porton.add(caja(0.3, 0.05, 0.04, M.navy3, -0.24, -0.84, -0.062, 0.016));
  }
  const capot = new THREE.Group(); capot.position.set(0, 0.77, L / 2 - 1.09); g.add(capot);
  capot.add(caja(W - 0.04, 0.08, 1.05, carro, 0, 0, 0.52, 0.04));
  const cab = new THREE.Group(); g.add(cab);
  if (baul) { cab.scale.y = 1.5; cab.position.y = -0.4; }   // (r1) el techo sube a 1,49: la pila de carga se ve por encima de las cabezas
  const zA = L / 2 - 1.07;   // el pie del parabrisas
  let para;
  if (hatch) {
    // techo largo hasta atrás, luneta casi vertical, sin baúl
    cab.add(caja(W - 0.06, 0.13, 1.78, M.navy3, 0, 1.26, zA - 0.97, 0.06));
    for (const sx of [-1, 1]) for (const [z, inc] of [[zA, -0.35], [zA - 0.72, 0], [-L / 2 + 0.22, 0.12]]) { const p = caja(0.07, 0.44, 0.09, carro, sx * (W / 2 - 0.08), 1.02, z, 0.02); p.rotation.x = inc; cab.add(p); }
    para = caja(W - 0.18, 0.46, 0.03, ML.vidrio, 0, 1.02, zA + 0.04, 0.02); para.rotation.x = -0.6; cab.add(para);
    if (!baul) { const luneta = caja(W - 0.18, 0.44, 0.03, ML.vidrio, 0, 1.02, -L / 2 + 0.2, 0.02); luneta.rotation.x = 0.12; cab.add(luneta); }
    for (const sx of [-1, 1]) { cab.add(caja(0.03, 0.36, 0.64, ML.vidrio, sx * (W / 2 - 0.08), 1.02, zA - 0.38, 0.02)); cab.add(caja(0.03, 0.36, 0.78, ML.vidrio, sx * (W / 2 - 0.08), 1.02, zA - 1.14, 0.02)); }
    if (!baul) g.add(caja(W - 0.3, 0.06, 0.03, M.navy3, 0, 0.92, -L / 2 + 0.02, 0.01));   // el labio del portón trasero
  } else {
    cab.add(caja(W - 0.06, 0.13, 1.5, M.navy3, 0, 1.26, -0.15, 0.06));
    for (const sx of [-1, 1]) for (const [z, inc] of [[0.58, -0.35], [-0.12, 0], [-0.88, 0.3]]) { const p = caja(0.07, 0.44, 0.08, carro, sx * (W / 2 - 0.08), 1.02, z, 0.02); p.rotation.x = inc; cab.add(p); }
    para = caja(W - 0.18, 0.46, 0.03, ML.vidrio, 0, 1.02, 0.62, 0.02); para.rotation.x = -0.6; cab.add(para);
    const luneta = caja(W - 0.18, 0.44, 0.03, ML.vidrio, 0, 1.02, -0.92, 0.02); luneta.rotation.x = 0.5; cab.add(luneta);
    for (const sx of [-1, 1]) { cab.add(caja(0.03, 0.36, 0.66, ML.vidrio, sx * (W / 2 - 0.08), 1.02, -0.5, 0.02)); cab.add(caja(0.03, 0.36, 0.6, ML.vidrio, sx * (W / 2 - 0.08), 1.02, 0.24, 0.02)); }
    g.add(caja(W - 0.04, 0.1, 0.75, carro, 0, 0.79, -1.22, 0.05));
  }
  for (const z of baul ? [zA - 0.3] : [zA - 0.3, zA - 1.0]) cab.add(caja(W - 0.3, 0.42, 0.42, ML.interior, 0, 0.9, z, 0.06));
  if (!limpia) for (const sx of [-1, 1]) { const lp = caja(0.5, 0.025, 0.025, M.navy, sx * 0.3, 0.84, zA + 0.2, 0.008); lp.rotation.z = sx * 0.12; g.add(lp); }   // (r2) los limpiaparabrisas
  { const vo = mesh(new THREE.TorusGeometry(0.16, 0.022, 8, 24), M.navy, 0.35, 1.0, zA - 0.2); vo.rotation.x = -0.9; cab.add(vo); }   // (r2) el volante (se ve por el vidrio)
  for (const sx of [-1, 1]) { const f = mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.04, 56), ML.faro, sx * 0.5, 0.64, L / 2 + 0.01); f.rotation.x = Math.PI / 2; g.add(f); if (baul) {} else if (!piloto) g.add(caja(0.26, 0.1, 0.04, M.red, sx * 0.52, 0.66, -L / 2 - 0.005, 0.02)); else { const pm = piloto[sx > 0 ? 1 : 0]; g.add(caja(0.38, 0.25, 0.05, M.navy3, sx * (W / 2 - 0.175), 0.66, -L / 2 + 0.004, 0.02)); g.add(caja(0.05, 0.25, 0.4, M.navy3, sx * (W / 2 - 0.013), 0.66, -L / 2 + 0.18, 0.02)); g.add(caja(0.33, 0.18, 0.07, pm, sx * (W / 2 - 0.145), 0.66, -L / 2 + 0.0, 0.03)); g.add(caja(0.07, 0.18, 0.34, pm, sx * (W / 2 - 0.015), 0.66, -L / 2 + 0.135, 0.03)); } }   // piloto: [derecho, izquierdo], con su marco
  for (let i = 0; i < 3; i++) g.add(caja(0.52, 0.035, 0.03, M.navy3, 0, 0.58 + i * 0.07, L / 2 + 0.01, 0.01));
  for (const sz of [-1, 1]) {
    if (sz > 0 && suelto) continue;   // el paragolpes suelto de Graciela va aparte (04-mundo)
    g.add(caja(W + 0.04, 0.16, 0.14, M.paragolpe, 0, 0.36, sz * (L / 2 + 0.02), 0.05));
    const pat = plano(0.42, 0.123, patenteT, 0, 0.37, sz * (L / 2 + 0.095)); if (sz < 0) pat.rotation.y = Math.PI; g.add(pat);
  }
  for (const sx of [-1, 1]) g.add(caja(0.1, 0.07, 0.12, carro, sx * (W / 2 + 0.04), 0.9, zA - 0.03, 0.02));   // espejos
  // la panza (se ve desde abajo en el elevador)
  g.add(caja(W - 0.2, 0.03, L - 0.5, M.navy3, 0, 0.27, 0, 0.01));
  g.add(caja(0.34, 0.09, 0.62, M.chasis, 0, 0.24, L / 2 - 0.75, 0.03)); g.add(caja(0.2, 0.09, 0.5, M.acero, 0, 0.235, L / 2 - 1.3, 0.03));   // motor y caja
  { const e = mesh(new THREE.CylinderGeometry(0.035, 0.035, L - 1.3, 12), M.acero, 0.28, 0.225, -0.25); e.rotation.x = Math.PI / 2; g.add(e); e.name = "escape"; const s2 = mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.5, 18), M.cr3, 0.28, 0.22, -L / 2 + 0.75); s2.rotation.x = Math.PI / 2; s2.name = "escape"; g.add(s2); }   // el escape
  for (const sz of [-1, 1]) { const ej = mesh(new THREE.CylinderGeometry(0.03, 0.03, W - 0.2, 10), M.chasis, 0, 0.27, sz * (L / 2 - 0.58)); ej.rotation.z = Math.PI / 2; g.add(ej); }
  const ruedas = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const r = crearRueda(); r.position.set(sx * (W / 2 - 0.08), 0.3, sz * (L / 2 - 0.58)); g.add(r); r.userData = { sx, sz }; ruedas.push(r); }
  // la puerta del conductor (+x): bisagra adelante, se abre hacia afuera
  let puertaG = null;
  if (puerta) {
    puertaG = new THREE.Group(); puertaG.position.set(W / 2 + 0.012, 0, zA - 0.02); g.add(puertaG);
    puertaG.add(caja(0.04, 0.5, 0.92, carro, 0, 0.55, -0.46, 0.03));
    puertaG.add(caja(0.03, 0.36, 0.84, ML.vidrio, -0.005, 1.0, -0.48, 0.02));
    puertaG.add(caja(0.035, 0.06, 0.88, carro, 0, 1.2, -0.46, 0.02));
    puertaG.add(caja(0.03, 0.03, 0.14, M.paragolpe, 0.025, 0.72, -0.76, 0.01));   // la manija
  } else {
    for (const sx of [-1, 1]) for (const z of [zA - 0.4, zA - 1.1]) g.add(caja(0.02, 0.03, 0.12, M.paragolpe, sx * (W / 2 + 0.005), 0.72, z, 0.01));
  }
  // el utilitario: la caja de carga cerrada atrás (sin vidrios)
  if (util) { g.add(caja(W - 0.02, 0.82, 1.62, carro, 0, 1.0, -L / 2 + 0.84, 0.08)); g.add(caja(0.02, 0.62, 0.02, M.cr3, 0, 1.0, -L / 2 + 0.025, 0.005)); }
  // el vano motor (se ve con el capó abierto): block con la tapa de válvulas, batería, depósito, filtro de aire, radiador,
  // la polea del cigüeñal con la correa que sube al alternador (el alternador va aparte: se cambia)
  let vanoG = null, varilla = null;
  if (vano) {
    vanoG = new THREE.Group(); vanoG.position.set(0, 0.785, L / 2 - 0.57); g.add(vanoG);
    vanoG.add(caja(W - 0.14, 0.02, 0.92, mat(0x44536e, 0.8), 0, 0.002, 0, 0.008));
    vanoG.add(caja(0.52, 0.14, 0.44, M.chasis, -0.12, 0.08, -0.04, 0.03));
    vanoG.add(caja(0.46, 0.06, 0.24, M.navy3, -0.12, 0.175, -0.04, 0.025));
    for (let i = 0; i < 4; i++) vanoG.add(caja(0.03, 0.02, 0.22, M.edge, -0.27 + i * 0.1, 0.208, -0.04, 0.008));
    vanoG.add(mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.03, 16), M.cr, -0.12 + 0.17, 0.215, -0.04));
    vanoG.add(caja(0.3, 0.17, 0.2, M.navy2, 0.44, 0.095, -0.3, 0.02)); vanoG.add(caja(0.31, 0.03, 0.21, M.navy, 0.44, 0.19, -0.3, 0.01));
    vanoG.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.04, 12), M.red, 0.35, 0.225, -0.3)); vanoG.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.04, 12), M.cr3, 0.53, 0.225, -0.3));
    vanoG.add(caja(0.2, 0.13, 0.16, M.cr2, -0.53, 0.075, -0.33, 0.04)); vanoG.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.03, 14), M.g, -0.53, 0.155, -0.33));
    vanoG.add(caja(0.26, 0.11, 0.24, M.navy2, -0.5, 0.065, 0.2, 0.03));
    { const mg = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.2, 12), M.goma, -0.3, 0.1, 0.19); mg.rotation.z = Math.PI / 2; mg.rotation.y = 0.35; vanoG.add(mg); }
    vanoG.add(caja(W - 0.3, 0.07, 0.05, M.acero, 0, 0.045, 0.43, 0.01));
    // la polea de abajo y los dos tramos de la correa
    { const px = 0.284; const pol = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 22), M.chasis, px, 0.02, 0.33); pol.rotation.z = Math.PI / 2; vanoG.add(pol);
      for (const [y1, z1, y2, z2] of [[0.153, 0.15, 0.078, 0.345], [0.06, 0.12, -0.02, 0.29]]) { const Lc = Math.hypot(y2 - y1, z2 - z1); const c = caja(0.034, 0.008, Lc, M.goma, px, (y1 + y2) / 2, (z1 + z2) / 2, 0.003); c.rotation.x = -Math.atan2(y2 - y1, z2 - z1); vanoG.add(c); } }
    vanoG.add(caja(0.1, 0.05, 0.12, M.acero, 0.4, 0.03, 0.14, 0.01));   // el soporte del alternador
    varilla = mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.84, 8), M.acero, -0.6, 1.143, L / 2 - 0.391); varilla.rotation.x = -0.612; g.add(varilla);
  }
  g.userData = { ruedas, capot, para, patenteT, cab, porton, pisoF, vl, puerta: puertaG, vano: vanoG, varilla, L, W, zA, patentes: g.children.filter((o) => o.isMesh && o.material.map === patenteT) };
  return sombras(g);
}
function crearManoInserto(piel, manga) {
  // (r2) mano que se lee como mano: palma, cuatro dedos doblados (los nudillos de frente, con surcos) y el pulgar en dos
  // falanges con uña, apoyado en diagonal (antes: un bulto con un solo cilindro)
  const g = new THREE.Group(), m = mat(piel, 0.55), sombra = mat(new THREE.Color(piel).multiplyScalar(0.78).getHex(), 0.6);
  const palma = mesh(new THREE.SphereGeometry(1, 20, 14), m, 0.038, -0.045, -0.03); palma.scale.set(0.05, 0.05, 0.03); g.add(palma);
  for (let i = 0; i < 4; i++) {
    const d = mesh(new THREE.CapsuleGeometry(0.0115 - i * 0.0008, 0.034 - i * 0.003, 4, 12), i % 2 ? sombra : m, 0.05 - i * 0.002, -0.012 - i * 0.022, -0.004 + i * 0.001);
    d.rotation.z = Math.PI / 2 + 0.08; g.add(d);
  }
  const pul = new THREE.Group(); g.add(pul); pul.position.set(0.014, -0.012, 0.006); pul.rotation.z = -0.32;
  pul.add(mesh(new THREE.CapsuleGeometry(0.0125, 0.026, 4, 12), m, 0, 0.012, 0));
  const f2 = mesh(new THREE.CapsuleGeometry(0.0108, 0.02, 4, 12), m, 0.002, 0.042, 0.002); f2.rotation.z = -0.12; pul.add(f2);
  const una = mesh(new THREE.SphereGeometry(1, 12, 8), mat(0xf2d9c8, 0.35), 0.003, 0.05, 0.0105); una.scale.set(0.0062, 0.0075, 0.0018); una.position.z = 0.0125; pul.add(una);
  const mg = mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.22, 16), mat(manga, 0.6), 0.05, -0.17, -0.035); mg.rotation.z = 0.25; g.add(mg);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  g.userData.pulgar = pul;
  return g;
}

// la mano que toca con el índice (Q2o: Óscar toca "Enviar"): la de inserto con el índice estirado
function crearManoDedo(piel, manga) {
  const g = crearManoInserto(piel, manga);
  const m = mat(piel, 0.55);
  const ind = new THREE.Group(); ind.position.set(0.05, -0.006, 0.0); g.add(ind);
  const d1 = mesh(new THREE.CapsuleGeometry(0.0118, 0.05, 4, 12), m, 0.0, 0.035, 0); ind.add(d1);
  const un = mesh(new THREE.SphereGeometry(1, 12, 8), mat(0xf2d9c8, 0.35), 0.0, 0.06, 0.0112); un.scale.set(0.0075, 0.0085, 0.0012); ind.add(un);
  g.children.filter((o) => o.isMesh && o.geometry.type === "CapsuleGeometry" && Math.abs(o.position.y + 0.012) < 0.001).forEach((o) => (o.visible = false));
  g.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  ind.add(mesh(new THREE.CapsuleGeometry(0.0125, 0.03, 4, 12), m, 0, 0.0, -0.004));   // (la-de-diez r1) el nudillo que une el índice con el puño
  if (g.userData.pulgar) g.userData.pulgar.visible = false;   // (r1) sin el pulgar: se leía como dos yemas
  g.userData.punta = V3(0.05, 0.066, 0);
  return g;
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
  g.userData = { W: Wg, H, cola: colaG, tex, dibujo, fondo };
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
function crearRotulo(lineas, px = 50) {
  const med = document.createElement("canvas").getContext("2d");
  const ancho = Math.max(...lineas.map(([l, , p]) => { med.font = F(800, p ?? px); return med.measureText(l).width; }));
  const H = Math.round(lineas.reduce((a, [, , p]) => a + (p ?? px) * 1.25, 0) + px * 0.6), Wg = Math.round(ancho + px * 1.0);
  return crearTarjeta(Wg, H, (x, w, h) => {
    let y = px * 0.3; x.textAlign = "center"; x.textBaseline = "middle";
    for (const [l, color, p] of lineas) { const q = p ?? px; x.font = F(800, q); x.fillStyle = color ?? "#efeee5"; x.fillText(l, w / 2, y + q * 0.62); y += q * 1.25; }
  }, { fondo: "#16243d", borde: C.cr });
}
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
  for (const [m, grosor] of [[b, 20], [l, 10]]) { m.position.set((x0 + xe) / 2 - 540, 960 - (y0 + ye) / 2, m.position.z); m.scale.set(L, grosor, 1); m.rotation.z = a; }   // (el-repuesto r2) guía más gruesa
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
  cx = Wg + 120 > 1080 ? 540 : cl(cx, Wg / 2 + 50, 1030 - Wg / 2);
  cy = cl(cy, H / 2 + (g.userData.minY ?? 200), (g.userData.maxY ?? 1650) - H / 2);   // zona segura: toda tarjeta entre y 200 e y 1650
  g.position.set((cx - 540) * k, (960 - cy) * k, -1);
  g.scale.set(k * PXK * s, k * PXK * s, k * PXK * s);
  g.traverse((o) => { if (o.isMesh) o.renderOrder = 40 + orden * 6 + (o.userData.orden || 0); });
  cola.visible = !!objetivo;
  if (!objetivo) return;
  const ox = objetivo[0], oy = objetivo[1] >= cy ? Math.max(objetivo[1], cy + H / 2 + 60) : Math.min(objetivo[1], cy - H / 2 - 60);   // (r2) la punta, siempre 60 px por debajo del borde: con la cabeza cerca, la cola se daba vuelta
  const lado = cl((ox - cx) / (Wg / 2), -0.8, 0.8);
  if (oy >= cy) {
    cola.position.set((lado * Wg) / 2 / PXK, -H / 2 / PXK + 4 / PXK, 0);
    cola.rotation.z = cl(Math.atan2(ox - (cx + (lado * Wg) / 2), oy - (cy + H / 2)), -1.15, 1.15);
  } else {
    cola.position.set((lado * Wg) / 2 / PXK, H / 2 / PXK - 4 / PXK, 0);
    cola.rotation.z = Math.PI - cl(Math.atan2(ox - (cx + (lado * Wg) / 2), (cy - H / 2) - oy), -1.15, 1.15);
  }
  { const bx = cx + (lado * Wg) / 2, by = oy >= cy ? cy + H / 2 : cy - H / 2; const e = cl((Math.hypot(ox - bx, oy - by) - 6) / 100, 0.54, 4); cola.scale.set(1, e, 1); cola.children[0].visible = e > 1.1;   // (r2) corta: sin sombra, que se veía doble
    cola.children[2].scale.y = (104 * e - 24) / (78 * e); }   // (r1) la punta termina en el que habla
}
const _v = new THREE.Vector3();
function enPantalla(v) { _v.copy(v).project(camera); return [(_v.x + 1) * 540, (1 - _v.y) * 960]; }
const objPx = (o, local = V3(0, 0, 0)) => { o.updateMatrixWorld(true); return enPantalla(o.localToWorld(local.clone())); };
// REGLA DE BURBUJAS: la burbuja va arriba del que habla y la cola apunta a su BOCA. Si no entra (o el que habla queda
// cortado), se anota en AVISOS (prev.mjs lo imprime).
const AVISOS = [];
const bocaW = (per) => { per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(0, 0.15, 0.3)); };
const coronillaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.62, 0))); };
// abajoDe: la burbuja va abajo y la cola sube hasta la boca (cuando arriba hay otra cabeza en el medio)
// (r1) la punta va al cachete de AFUERA (lado: -1 izquierda, 1 derecha), nunca a la boca, y la cola mide siempre 60 px o más
function hablarAbajo(g, per, s, cy, dx = 0, lado = 1) { const [mx, my] = enPantalla(bocaW(per)); ponerGlobo(g, mx + dx, cy, s, [mx + lado * 125, my + 60], 1); }
function hablar(g, per, s, orden = 1, dx = 0, minY = 250, maxY = 1860, sobre = 110) {
  const [hx, hy] = coronillaPx(per), [mx, my] = enPantalla(bocaW(per));
  const { H } = g.userData;
  let cy = hy - sobre - H / 2;
  if (cy - H / 2 < minY - 10) AVISOS.push(`burbuja de ${per.cfg.nombre} no entra: arriba en ${Math.round(cy - H / 2)} px`);
  cy = cl(cy, H / 2 + minY, maxY - H / 2);
  if (mx < 70 || mx > 1010 || hy < 0 || my > 1850) AVISOS.push(`${per.cfg.nombre} cortado/afuera mientras habla: boca ${Math.round(mx)},${Math.round(my)}`);
  ponerGlobo(g, hx + dx, cy, s, cy < hy ? [lerp(hx, mx, 0.25), hy + 14] : [mx, my + 20], orden);
}
function globo2(lineas, px, vacias) { const g = crearGlobo(lineas, px); const a = crearGlobo(lineas.filter((l, i) => !vacias.includes(i)), px); return [a, g]; }
const pesos = (n) => Math.round(n).toLocaleString("es-UY").replace(/,/g, ".");
const tick = (x, cx, cy, r) => { x.save(); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); tilde(x, cx + r * 0.04, cy + r * 0.06, r * 1.02, "#0b1220", r * 0.26); x.restore(); };   // (quien-autorizo) save/restore: el texto de después del tilde salía verde sobre verde
const cabecera = (x, w, alto, a, b) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, alto); x.fillStyle = "#5ce611"; x.fillRect(0, alto, w, 12); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; ajustar(x, a, 900, 74, w - 70); x.fillText(a, 36, b ? alto * 0.36 : alto * 0.52); if (b) { x.fillStyle = "#5ce611"; ajustar(x, b, 700, 54, w - 70); x.fillText(b, 36, alto * 0.75); } };
const pill = (x, X, Y, txt, fondo, tinta, px = 50, peso = 900) => { x.font = F(peso, px); const tw = x.measureText(txt).width + px * 1.1; x.fillStyle = fondo; rr(x, X, Y, tw, px * 1.75, px * 0.88); x.fillStyle = tinta; x.textBaseline = "middle"; x.fillText(txt, X + px * 0.55, Y + px * 0.92); return X + tw + 16; };
// =====================================================================================================
// EL TALLER: pared verde salvia claro, zócalo navy alto, piso crema. El auto siempre en el mismo lugar: la cola en z = 0, x = 0,
// entre las columnas del elevador, en el PISO. La cámara siempre mira hacia -z.
// =====================================================================================================
const ROJO = "#c7655b", VERDE = "#5ce611";
const S_AUTO = 1.3, KC = 1.18, S_G = 1.22, ZF = -4.4, HW = 9, CEL_C = 0xc9d6c0;
const PORTON = { x0: -3.6, x1: -1.32, alto: 3.0 }, PCX = (PORTON.x0 + PORTON.x1) / 2;
const COL = [-1.42, 1.42], LZ = -1.9, ZC = -1.525 * S_AUTO - 0.02;
const SET = new THREE.Group(); scene.add(SET);
const ZOC = 2.0, ZOCM = mat(0x22365a, 0.85);   // zócalo navy, alto: el auto blanco se recorta contra él
const PARED = new THREE.MeshBasicMaterial({ color: CEL_C, toneMapped: false }), PISO = mat(0xece7d8, 0.9);
{
  const add = (o, s = false) => { o.castShadow = s; SET.add(o); return o; };
  add(mesh(new THREE.PlaneGeometry(24, 20), PISO, 2, 0, 5)).rotation.x = -Math.PI / 2;
  const tramo = (x0, x1, y0, y1) => add(mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, 0.2), PARED, (x0 + x1) / 2, (y0 + y1) / 2, ZF));
  tramo(-9, PORTON.x0, 0, HW); tramo(PORTON.x1, 14, 0, HW); tramo(PORTON.x0, PORTON.x1, PORTON.alto, HW);
  for (const [a, b] of [[-9, PORTON.x0 - 0.12], [PORTON.x1 + 0.12, 14]]) { add(caja(b - a, ZOC, 0.05, ZOCM, (a + b) / 2, ZOC / 2, ZF + 0.12, 0.01)); add(caja(b - a, 0.07, 0.07, M.cr, (a + b) / 2, ZOC + 0.03, ZF + 0.12, 0.005)); }
  for (const x of [PORTON.x0 - 0.05, PORTON.x1 + 0.05]) add(caja(0.16, PORTON.alto + 0.1, 0.3, M.cr, x, (PORTON.alto + 0.1) / 2, ZF + 0.06, 0.02));
  add(caja(PORTON.x1 - PORTON.x0 + 0.28, 0.18, 0.3, M.cr, PCX, PORTON.alto + 0.05, ZF + 0.06, 0.02));
  { const r = add(mesh(new THREE.CylinderGeometry(0.2, 0.2, PORTON.x1 - PORTON.x0 + 0.1, 28), M.navy3, PCX, PORTON.alto + 0.28, ZF + 0.3)); r.rotation.z = Math.PI / 2; }
  // la calle
  const af = (w, d, x, z, m, y = 0) => { add(mesh(new THREE.PlaneGeometry(w, d), m, x, y, z)).rotation.x = -Math.PI / 2; };
  af(34, 1.2, PCX, ZF - 0.7, M.cr2, 0.02); af(34, 5.4, PCX, ZF - 4.0, M.asfalto, 0.0); af(34, 2.0, PCX, ZF - 7.6, M.cr2, 0.12);
  add(mesh(new THREE.PlaneGeometry(60, 26), new THREE.MeshBasicMaterial({ color: 0xdfeaf2, toneMapped: false }), PCX, 10, ZF - 12));
  add(mesh(new THREE.BoxGeometry(34, 3.4, 0.3), mat(0xd9d7c9, 0.9), PCX, 1.7, ZF - 8.7)); add(caja(34, 0.16, 0.5, M.navy3, PCX, 3.45, ZF - 8.6, 0.02));
  for (let i = -3; i <= 3; i++) { const x = PCX + i * 2.6 + 0.6; add(caja(1.1, 1.3, 0.08, M.navy2, x, 2.0, ZF - 8.52, 0.03)); add(caja(0.96, 1.16, 0.06, mat(0x4a658f, 0.3), x, 2.0, ZF - 8.49, 0.02)); }
  // el panel de herramientas (sobre el auto): tablero crema con siluetas navy
  { const g = new THREE.Group(); g.position.set(0.02, 2.95, ZF + 0.14); SET.add(g); g.add(caja(1.9, 1.15, 0.05, M.cr, 0, 0, 0, 0.03));
    for (let i = 0; i < 5; i++) { const x = -0.72 + i * 0.36, L = 0.44 + (i % 3) * 0.12; g.add(caja(0.06, L, 0.03, M.navy3, x, 0.08, 0.05, 0.02)); for (const s of [-1, 1]) g.add(mesh(new THREE.TorusGeometry(0.055, 0.024, 8, 18), M.navy3, x, 0.08 + s * (L / 2 + 0.03), 0.05)); } g.add(caja(1.9, 0.06, 0.16, M.edge, 0, -0.5, 0.08, 0.02)); }
  // lo pintado en el piso: el puesto de trabajo delante del auto
  { const t = lienzo(1024, 512, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, 34); x.fillRect(0, h - 34, w, 34); x.font = F(900, 330); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("BOX 1", w / 2, h / 2 + 22); }); const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.34), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.9, depthWrite: false, opacity: 0.85 })); m.rotation.x = -Math.PI / 2; m.position.set(0, 0.006, 1.94); m.receiveShadow = true; m.renderOrder = 1; SET.add(m); }
  // las cubiertas (al fondo a la derecha)
  { const g = new THREE.Group(); g.position.set(5.0, 0, ZF + 0.55); SET.add(g); for (let i = 0; i < 4; i++) g.add(mesh(new THREE.TorusGeometry(0.3, 0.115, 14, 34).rotateX(Math.PI / 2), M.goma, (i % 2) * 0.03, 0.115 + i * 0.225, 0)); }
}
// ---- el elevador de dos columnas, con los brazos abajo (el auto está en el piso) ----
{
  for (const x of COL) { SET.add(caja(0.26, 4.0, 0.32, M.navy3, x, 2.0, LZ, 0.03)); SET.add(caja(0.42, 0.04, 0.6, M.navy, x, 0.02, LZ, 0.01)); SET.add(caja(0.28, 0.4, 0.4, M.edge, x, 0.36, LZ, 0.02)); SET.add(caja(0.05, 3.1, 0.02, M.cr3, x, 2.1, LZ + 0.165, 0.004)); SET.add(caja(0.28, 0.14, 0.34, M.cr2, x, 1.35, LZ, 0.02)); }
  SET.add(caja(COL[1] - COL[0] + 0.3, 0.16, 0.26, M.navy3, 0, 4.05, LZ, 0.02));
}
// ---- el auto de Walter ----
const autoW = crearAuto(0xf6f5ef, "SBC 4127", { hatch: true, limpia: true, baul: true }); autoW.scale.setScalar(S_AUTO); scene.add(autoW);
const UW = autoW.userData;
const autoG = crearAuto(0x8f98a5, "SCF 3360", { hatch: true, limpia: true, baul: true }); autoG.scale.setScalar(S_AUTO); scene.add(autoG);   // el del cuñado
const sombraPiso = (w, d, op = 0.6) => { const s = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ transparent: true, opacity: op, depthWrite: false, map: lienzo(128, 128, (x, a, h) => { x.clearRect(0, 0, a, h); x.filter = "blur(10px)"; x.fillStyle = "rgba(20,24,34,0.8)"; x.fillRect(20, 20, a - 40, h - 40); }) })); s.rotation.x = -Math.PI / 2; s.position.y = 0.008; s.renderOrder = 2; return s; };
autoW.add(sombraPiso(2.0, 3.7)); autoG.add(sombraPiso(2.0, 3.7));
const T_ABIERTO = 2.55;   // el portón del baúl abierto (rad)
// gris: el auto del cuñado · abierto: cuánto está levantado el portón (0..1) · claro: cuánto se aclara el vidrio de la luneta
function ponerAuto({ abierto = 0, gris = false, claro = 0, mate = false } = {}) {
  autoW.visible = !gris; autoG.visible = gris;
  for (const a of [autoW, autoG]) { a.position.set(0, 0, ZC); a.rotation.y = Math.PI; a.userData.porton.rotation.x = T_ABIERTO * abierto; a.userData.vl.roughness = mate ? 1 : 0.3; a.userData.vl.opacity = lerp(0.975, 0.2, claro); a.updateMatrixWorld(true); }
}
// la persiana del portón de calle, baja (viernes a las 19:00)
const PERSIANA = new THREE.Group(); scene.add(PERSIANA); { const w = PORTON.x1 - PORTON.x0; PERSIANA.add(caja(w, PORTON.alto, 0.06, M.edge, PCX, PORTON.alto / 2, ZF + 0.02, 0.01)); for (let i = 0; i < 14; i++) PERSIANA.add(caja(w, 0.03, 0.03, M.navy3, PCX, 0.12 + i * 0.21, ZF + 0.06, 0.008)); }
// la cuerda de la luz (P5): Maxi tira y se apaga todo
const CUERDA_M = mat(0x0b1220, 0.8), CUERDA_P = new THREE.MeshStandardMaterial({ color: 0xc7655b, emissive: 0xc7655b, emissiveIntensity: 0.25, roughness: 0.5 }), CUERDA = new THREE.Group(); scene.add(CUERDA); CUERDA.add(mesh(new THREE.CylinderGeometry(0.014, 0.014, 2.9, 12), CUERDA_M, 0, 1.45, 0)); CUERDA.add(mesh(new THREE.SphereGeometry(0.062, 24, 18), CUERDA_P, 0, 0, 0)); CUERDA.traverse((o) => { o.castShadow = false; });
// =====================================================================================================
// EL PARLANTE: caja navy de punta a punta del baúl, dos conos crema con el aro verde prendido. Va en las medidas del auto.
// luz = 0 apagado .. 1 prendido. El halo de la luneta (HALO) es lo que se ve desde afuera con el portón cerrado.
// =====================================================================================================
const PARL = new THREE.Group(); scene.add(PARL);
const ARO = new THREE.MeshBasicMaterial({ color: 0x5ce611, toneMapped: false }), haloT = lienzo(256, 256, (x) => { x.clearRect(0, 0, 256, 256); const g = x.createRadialGradient(128, 128, 20, 128, 128, 128); g.addColorStop(0, "rgba(92,230,17,0.9)"); g.addColorStop(0.5, "rgba(92,230,17,0.35)"); g.addColorStop(1, "rgba(92,230,17,0)"); x.fillStyle = g; x.fillRect(0, 0, 256, 256); });
const aditivo = (op = 1) => new THREE.MeshBasicMaterial({ map: haloT, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
const PW = 1.16, PH = 0.84, PZ = -1.525 + 0.17, HALOS = [];
{
  const g = new THREE.Group(); g.position.set(0, 0.512, PZ); g.rotation.y = Math.PI; PARL.add(g); PARL.userData.g = g;   // adentro: +z = hacia la cola del auto
  const neg = mat(0x141f38, 0.7), cono = mat(0xe9e4d2, 0.65), cono2 = mat(0xcfc9b4, 0.7), R = 0.245;
  g.add(caja(PW, PH, 0.4, neg, 0, PH / 2, -0.2, 0.04)); g.add(caja(PW - 0.06, PH - 0.06, 0.02, mat(0x1c2a49, 0.8), 0, PH / 2, 0.002, 0.03));
  for (const s of [-1, 1]) { const c = new THREE.Group(); c.position.set(s * 0.285, 0.5, 0.014); g.add(c);
    c.add(mesh(new THREE.TorusGeometry(R + 0.012, 0.03, 16, 64), ARO)); c.add(mesh(new THREE.TorusGeometry(R - 0.03, 0.03, 14, 56), neg, 0, 0, 0.004));
    const k = mesh(new THREE.CylinderGeometry(R - 0.045, 0.085, 0.07, 56, 1, true).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xe9e4d2, roughness: 0.65, side: THREE.DoubleSide }), 0, 0, -0.012); c.add(k); c.add(mesh(new THREE.CircleGeometry(R - 0.04, 48), cono2, 0, 0, -0.008)); c.add(mesh(new THREE.SphereGeometry(0.085, 28, 18).scale(1, 1, 0.45), cono, 0, 0, -0.008));
    for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.283 + 0.39; c.add(mesh(new THREE.SphereGeometry(0.011, 10, 8), M.cr3, Math.cos(a) * (R + 0.055), Math.sin(a) * (R + 0.055), 0.0)); }
    const h = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.0), aditivo()); h.position.set(0, 0, 0.05); c.add(h); HALOS.push(h); }
  for (let i = 0; i < 7; i++) g.add(caja(0.09, 0.022, 0.012, ARO, -0.36 + i * 0.12, 0.115, 0.014, 0.006));   // la barra de luces
  g.traverse((o) => { if (o.isMesh && o.material !== ARO) { o.castShadow = true; o.receiveShadow = true; } });
}
const HALO = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 0.86), aditivo()); HALO.position.set(0, 1.27, -1.525 - 0.02); HALO.rotation.y = Math.PI; HALO.renderOrder = 6; PARL.add(HALO);
const LUZ_V = new THREE.PointLight(0x5ce611, 0, 7, 1.6), LUZ_C = new THREE.PointLight(0x7dea3c, 0, 9, 1.4); scene.add(LUZ_V, LUZ_C);   // la del baúl y la que pega en las caras
const late = (t, t0) => 0.35 + 0.65 * Math.pow(0.5 - 0.5 * Math.cos((t - t0) * 2 * Math.PI), 1.3);   // una vez por segundo
function ponerParlante(l, cerrado = 0, dia = false) { PARL.position.copy(autoW.position); PARL.quaternion.copy(autoW.quaternion); PARL.scale.setScalar(S_AUTO); PARL.visible = true; ARO.color.setHex(0x2c3b2a).lerp(new THREE.Color(0x5ce611), cl(l * 1.1)); HALO.scale.set(dia ? 0.74 : 1, dia ? 0.46 : 1, 1); for (const h of HALOS) { h.material.opacity = 0.55 * l * (1 - cerrado); h.visible = l > 0.01 && cerrado < 1; } HALO.visible = cerrado > 0 && l > 0; HALO.material.opacity = l * cerrado; PARL.updateMatrixWorld(true); }
// =====================================================================================================
// LAS PIEZAS: batería (vieja / nueva), alternador (de taller-garantia), burro de arranque. Más grandes que en la vida real
// =====================================================================================================
function crearBateria(nueva) { const g = new THREE.Group(), w = 0.44, h = 0.27, d = 0.27, cu = nueva ? M.navy2 : mat(0x3a4457, 0.85); g.add(caja(w, h, d, cu, 0, h / 2, 0, 0.022)); g.add(caja(w + 0.016, 0.05, d + 0.016, nueva ? M.cr : M.cr3, 0, h + 0.012, 0, 0.014)); g.add(caja(w + 0.004, 0.075, d + 0.004, nueva ? M.g : mat(0x8d949e, 0.8), 0, h * 0.5, 0, 0.004));
  for (const s of [-1, 1]) { g.add(mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.05, 20), s < 0 ? M.red : M.acero, s * w * 0.34, h + 0.06, 0.05)); g.add(caja(0.085, 0.02, 0.09, M.navy3, s * w * 0.34, h + 0.042, 0.05, 0.006)); } const a = manija(0.2, 0.07, M.navy3, 0.012); a.position.set(0, h + 0.03, -0.06); g.add(a); g.userData.h = h; return sombras(g); }
const LONA = mat(0x16243d, 0.85);
function manija(w, h, m, r = 0.018) { return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(-w / 2, 0, 0), V3(-w / 2 + 0.01, h * 0.8, 0), V3(-w / 4, h, 0), V3(w / 4, h, 0), V3(w / 2 - 0.01, h * 0.8, 0), V3(w / 2, 0, 0)]), 24, r, 8), m); }
function crearAlternador(viejo = false) {
  const g = new THREE.Group();
  const alu = viejo ? mat(0x82858b, 0.85, { metalness: 0.15 }) : mat(0xd4d8dd, 0.28, { metalness: 0.7 });
  const cobre = mat(viejo ? 0x8a5a36 : 0xd07a2e, viejo ? 0.75 : 0.35, { metalness: viejo ? 0.2 : 0.55 });
  const oscuro = mat(0x2a2d33, 0.7);
  const cx = (r, h, m, x, y = 0, z = 0, seg = 28) => { const o = mesh(new THREE.CylinderGeometry(r, r, h, seg), m, x, y, z); o.rotation.z = Math.PI / 2; g.add(o); return o; };
  cx(0.076, 0.075, cobre, 0);                                   // el bobinado
  cx(0.088, 0.04, alu, -0.055); cx(0.088, 0.04, alu, 0.055);    // las dos mitades de la carcasa
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; const n = caja(0.08, 0.018, 0.02, alu, 0, Math.cos(a) * 0.083, Math.sin(a) * 0.083, 0.005); n.rotation.x = a; g.add(n); }   // los nervios (entre medio, las ranuras)
  cx(0.064, 0.03, M.navy3, 0.088); cx(0.03, 0.012, oscuro, 0.108);        // la tapa trasera
  cx(0.011, 0.035, mat(0xc9a15a, 0.35, { metalness: 0.6 }), 0.115, 0.036, 0.0, 10);   // el borne
  cx(0.016, 0.008, oscuro, 0.108, 0.036, 0, 6);
  cx(0.08, 0.008, alu, -0.08);                                             // el ventilador
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; const p = caja(0.014, 0.03, 0.008, alu, -0.088, Math.cos(a) * 0.058, Math.sin(a) * 0.058, 0.002); p.rotation.x = a + 0.5; g.add(p); }
  cx(0.046, 0.046, viejo ? mat(0x4a4d53, 0.8) : mat(0x9aa0a8, 0.3, { metalness: 0.7 }), -0.116);   // la polea
  for (const dx of [-0.012, 0, 0.012]) { const r = mesh(new THREE.TorusGeometry(0.0465, 0.0035, 6, 28), oscuro, -0.116 + dx, 0, 0); r.rotation.y = Math.PI / 2; g.add(r); }
  cx(0.014, 0.014, alu, -0.144, 0, 0, 6);                                    // la tuerca
  // las orejas de fijación (arriba, con el tensor; abajo, el pivote)
  for (const [y, z] of [[0.105, -0.02], [-0.1, 0.03]]) { g.add(caja(0.035, 0.06, 0.05, alu, 0.0, y, z, 0.012)); const b = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.045, 6), oscuro, 0, y + Math.sign(y) * 0.008, z); b.rotation.z = Math.PI / 2; g.add(b); }
  if (viejo) for (const [x, a, s] of [[-0.05, 0.6, 1], [0.05, 1.4, 0.8], [0.0, 2.3, 0.7]]) { const mm = mesh(new THREE.SphereGeometry(1, 10, 8), mat(0x23262c, 0.9, { transparent: true, opacity: 0.75, depthWrite: false }), x, Math.cos(a) * 0.088, Math.sin(a) * 0.088); mm.scale.set(0.03 * s, 0.012, 0.03 * s); mm.rotation.x = a; mm.castShadow = false; g.add(mm); }
  return sombras(g);
}
function crearBurro() { const g = new THREE.Group(), ac = mat(0xa9b0ba, 0.35, { metalness: 0.55 }), os = mat(0x4a5568, 0.6, { metalness: 0.3 }), X = (r, L, m, x, y, seg = 36) => { const o = mesh(new THREE.CylinderGeometry(r, r, L, seg).rotateZ(Math.PI / 2), m, x, y, 0); g.add(o); return o; };
  X(0.12, 0.27, ac, 0, 0.125); X(0.126, 0.03, os, -0.12, 0.125); X(0.126, 0.03, os, 0.12, 0.125); X(0.1, 0.05, os, 0.155, 0.125); X(0.085, 0.09, ac, -0.18, 0.125); X(0.055, 0.05, M.navy3, -0.245, 0.125); X(0.02, 0.1, ac, -0.26, 0.125);
  for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.283; g.add(caja(0.05, 0.024, 0.016, os, -0.245, 0.125 + Math.cos(a) * 0.06, Math.sin(a) * 0.06, 0.004)); }   // el piñón
  X(0.062, 0.2, os, 0.02, 0.29); X(0.066, 0.025, M.navy3, 0.13, 0.29); X(0.014, 0.05, mat(0xc9a15a, 0.35, { metalness: 0.5 }), 0.165, 0.305, 12); X(0.014, 0.05, mat(0xc9a15a, 0.35, { metalness: 0.5 }), 0.165, 0.27, 12); g.add(caja(0.12, 0.06, 0.1, os, 0.02, 0.235, 0, 0.012)); g.add(caja(0.03, 0.22, 0.16, ac, -0.14, 0.14, 0, 0.02)); return sombras(g); }
const BAT_V = crearBateria(false), BAT_N = crearBateria(true), ALT = crearAlternador(true), BUR = crearBurro(); ALT.scale.setScalar(1.75); BUR.scale.setScalar(1.15); for (const o of [BAT_V, BAT_N, ALT, BUR]) scene.add(o);
// la fila en el piso (taller): dónde queda cada una. alto = el centro del alternador
const FILA = { bat: [-0.6, 0, 1.55, 0.18], alt: [-0.04, 0.19, 1.6, 0.35], bur: [0.55, 0, 1.5, -0.2] };
const ponerPieza = (o, v, dx = 0, dz = 0) => { o.visible = true; o.position.set(v[0] + dx, v[1], v[2] + dz); o.rotation.set(0, v[3], 0); };
// el tester (P2): cuerpo navy con visor crema, dos puntas y sus cables
const TESTER = new THREE.Group(); scene.add(TESTER); { TESTER.add(caja(0.15, 0.25, 0.05, M.navy2, 0, 0, 0, 0.02)); TESTER.add(caja(0.158, 0.03, 0.056, M.cr2, 0, -0.1, 0, 0.01)); TESTER.add(caja(0.115, 0.07, 0.01, mat(0xdfe6d2, 0.5), 0, 0.07, 0.026, 0.006)); TESTER.add(mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.016, 28).rotateX(Math.PI / 2), M.cr, 0, -0.03, 0.03)); TESTER.add(caja(0.01, 0.05, 0.01, M.navy, 0, -0.022, 0.041, 0.003)); sombras(TESTER); }
const crearPunta = (m) => { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(0.017, 0.013, 0.14, 16), m, 0, 0.02, 0)); g.add(mesh(new THREE.CylinderGeometry(0.021, 0.021, 0.014, 16), m, 0, 0.07, 0)); g.add(mesh(new THREE.CylinderGeometry(0.003, 0.0055, 0.08, 10), M.acero, 0, 0.13, 0)); return sombras(g); };
const PUNTAS = [crearPunta(M.red), crearPunta(M.navy)]; PUNTAS.forEach((p) => scene.add(p)); const CABLES = [M.red, M.navy].map((m) => { const o = mesh(new THREE.BufferGeometry(), m); scene.add(o); return o; });
const ponerCable = (o, pts, r = 0.009) => { o.geometry.dispose(); o.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 36, r, 8); o.visible = true; };
// la pinza de medir (Q2): cuerpo verde, mordaza, visor crema. El origen, en el agujero de la mordaza (por donde pasa el cable)
const PINZA = new THREE.Group(); scene.add(PINZA); { const m = mat(0x5ce611, 0.55); for (const s of [-1, 1]) { const j = mesh(new THREE.TorusGeometry(0.06, 0.02, 12, 28, Math.PI * 0.94), M.navy, 0, 0, 0); j.rotation.z = s > 0 ? -Math.PI / 2 + 0.09 : Math.PI / 2 + 0.09; PINZA.add(j); } PINZA.add(caja(0.13, 0.06, 0.05, M.navy, 0, -0.085, 0, 0.02)); PINZA.add(caja(0.12, 0.27, 0.05, m, 0, -0.235, 0, 0.025)); PINZA.add(caja(0.09, 0.075, 0.012, mat(0xf3f0e2, 0.5), 0, -0.165, 0.025, 0.008)); PINZA.add(mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.014, 24).rotateX(Math.PI / 2), M.navy, 0, -0.245, 0.028)); PINZA.add(caja(0.022, 0.07, 0.04, M.navy, -0.07, -0.12, 0, 0.008)); sombras(PINZA); }
const CABLE_P = mesh(new THREE.BufferGeometry(), mat(0xc7655b, 0.6)); scene.add(CABLE_P); const APICE = V3(0.34, 1.13, 0.3);
ponerCable(CABLE_P, [V3(0.0, 0.86, -0.2), V3(0.04, 1.0, 0.0), V3(0.15, 1.11, 0.2), APICE.clone(), V3(0.5, 1.1, 0.24), V3(0.63, 0.96, 0.06), V3(0.66, 0.8, -0.16)], 0.017);
// la tablet de la orden en las manos de Óscar (Q1): se ve el dorso
const TAB_O = new THREE.Group(); scene.add(TAB_O); { TAB_O.add(caja(0.36, 0.27, 0.022, M.navy3, 0, 0, 0, 0.02)); TAB_O.add(caja(0.33, 0.24, 0.006, M.edge, 0, 0, -0.012, 0.015)); TAB_O.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.008, 24).rotateX(Math.PI / 2), M.cr, 0, 0, -0.015)); TAB_O.add(plano(0.33, 0.24, lienzo(64, 64, (x) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, 64, 64); }), 0, 0, 0.0125, true)); sombras(TAB_O); }
// ---- EL MOTOR (x = 90): el vano visto desde arriba, con la correa bien grande entre dos poleas ----
const MX = 90, MOTOR = new THREE.Group(); MOTOR.position.set(MX, 0, 0); scene.add(MOTOR); const LUGAR_BAT = V3(MX + 0.62, -0.18, -0.36);
const PIEZA = new THREE.MeshStandardMaterial({ color: 0x9aa3af, roughness: 0.4, metalness: 0.4 }), PIEZA2 = new THREE.MeshStandardMaterial({ color: 0x5b6675, roughness: 0.5, metalness: 0.35 });
{
  const a = (o) => { MOTOR.add(o); return o; }, tub = (pts, r, m) => a(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => V3(...p))), 40, r, 12), m));
  a(caja(3.4, 0.05, 2.4, mat(0x33435e, 0.85), 0, -0.3, 0, 0.01)); for (const s of [-1, 1]) a(caja(0.24, 0.5, 2.6, mat(0xf6f5ef, 0.42), s > 0 ? 1.18 : -1.02, 0.0, 0, 0.08));   // los guardabarros
  a(caja(0.78, 0.42, 0.62, PIEZA2, -0.18, -0.05, -0.36, 0.05)); a(caja(0.68, 0.12, 0.44, M.navy3, -0.18, 0.2, -0.38, 0.05)); for (let i = 0; i < 3; i++) a(caja(0.045, 0.03, 0.4, M.edge, -0.43 + i * 0.15, 0.27, -0.38, 0.012)); a(mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.05, 28), M.cr, 0.06, 0.285, -0.38));
  a(caja(0.5, 0.02, 0.34, M.navy, 0.62, -0.2, -0.36, 0.01)); for (const [x, z, w, d] of [[0.62, -0.18, 0.54, 0.03], [0.62, -0.54, 0.54, 0.03], [0.36, -0.36, 0.03, 0.36], [0.88, -0.36, 0.03, 0.36]]) a(caja(w, 0.1, d, M.edge, x, -0.16, z, 0.01));   // (mi-cunado) la bandeja de la batería, vacía
  a(caja(0.34, 0.26, 0.26, M.cr2, -0.76, -0.05, -0.44, 0.06)); a(mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.05, 20), M.edge, -0.76, 0.1, -0.44));
  tub([[-0.5, 0.0, -0.1], [-0.74, 0.08, 0.06], [-0.82, 0.0, 0.4], [-0.7, -0.1, 0.75]], 0.045, M.goma); tub([[0.82, 0.02, 0.05], [0.8, 0.12, 0.34], [0.5, 0.1, 0.6], [0.1, 0.02, 0.62], [-0.3, -0.06, 0.8]], 0.05, M.goma); a(caja(0.3, 0.2, 0.24, M.cr2, 0.62, -0.08, 0.62, 0.05)); a(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 26), M.edge, 0.62, 0.045, 0.66)); for (let i = 0; i < 11; i++) a(caja(0.012, 0.05, 0.16, M.cr3, -0.75 + i * 0.15, -0.045, 0.86, 0.004)); a(caja(1.7, 0.16, 0.12, PIEZA, 0, -0.12, 0.86, 0.03));
}
sombras(MOTOR);
// ---- la llave del auto (Walter, P1 y Q4) ----
const LLAVE = new THREE.Group(); scene.add(LLAVE); { const k = new THREE.Group(); LLAVE.add(mesh(new THREE.TorusGeometry(0.034, 0.006, 10, 30), PIEZA, 0, 0, 0)); k.position.set(0, -0.083, 0); LLAVE.add(k); k.add(caja(0.066, 0.1, 0.028, M.navy, 0, 0, 0, 0.02)); k.add(mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.006, 20).rotateX(Math.PI / 2), M.g, 0, 0.018, 0.016)); k.add(caja(0.02, 0.08, 0.01, PIEZA, 0, -0.085, 0, 0.003)); sombras(LLAVE); }
const MATE = crearMate(); MATE.scale.setScalar(1.05); scene.add(MATE);
// ---- un celular en la mano (Walter, Q1): la pantalla mira a +z ----
function crearCelMano(tex, piel) {
  const g = new THREE.Group(); g.add(caja(0.17, 0.33, 0.024, M.navy, 0, 0, 0, 0.022)); g.add(plano(0.15, 0.3, tex, 0, 0, 0.0135, true));
  g.add(caja(0.16, 0.318, 0.01, M.edge, 0, 0, -0.01, 0.02)); g.add(caja(0.066, 0.076, 0.014, M.navy, 0.04, 0.11, -0.018, 0.016)); for (const [x, y] of [[0.026, 0.126], [0.054, 0.126], [0.026, 0.096]]) { g.add(mesh(new THREE.CylinderGeometry(0.0115, 0.0115, 0.008, 22).rotateX(Math.PI / 2), PIEZA, x, y, -0.026)); g.add(mesh(new THREE.CylinderGeometry(0.0075, 0.0075, 0.009, 20).rotateX(Math.PI / 2), M.navy, x, y, -0.0265)); }
  const mano = new THREE.Group(); g.add(mano); const m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.86).getHex(), 0.6), cap = (r, a, c, q = m) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 6, 14), q); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); mano.add(o); };
  mano.add(mesh(rbox(0.13, 0.15, 0.072, 0.034, 5), m, 0.006, -0.09, -0.046)); for (let i = 0; i < 4; i++) cap(0.0195, V3(-0.056, -0.022 - i * 0.036, -0.05), V3(-0.022, -0.026 - i * 0.036, -0.07), i % 2 ? som : m);   // (r2) los nudillos, en el dorso
  for (let i = 0; i < 4; i++) { const y = -0.02 - i * 0.036; cap(0.0175, V3(-0.06, y, -0.036), V3(-0.098, y + 0.004, -0.008), i % 2 ? som : m); cap(0.0165, V3(-0.098, y + 0.004, -0.008), V3(-0.082, y + 0.006, 0.022), i % 2 ? som : m); }
  cap(0.021, V3(0.06, -0.1, -0.03), V3(0.1, -0.05, -0.002)); cap(0.019, V3(0.1, -0.05, -0.002), V3(0.076, -0.01, 0.024)); cap(0.042, V3(0.01, -0.15, -0.045), V3(0.012, -0.2, -0.05)); g.userData.mano = mano; g.userData.muneca = V3(0.012, -0.21, -0.05); return sombras(g);
}
// ---- LA COCINA DE WALTER (x = 60): pared crema lisa, mesada, ventana ----
const KX = 60, COC = new THREE.Group(); COC.position.x = KX; scene.add(COC);
{
  const pc = mat(0xe8e3d2, 0.95), s = (o) => { o.castShadow = false; COC.add(o); return o; }; s(mesh(new THREE.BoxGeometry(9, 5, 0.1), pc, 0, 2.5, -1.5)); s(mesh(new THREE.PlaneGeometry(9, 9), M.cr3, 0, 0, 0)).rotation.x = -Math.PI / 2;
  s(caja(5, 0.08, 0.6, M.madera, 0, 0.96, -1.15, 0.02)); s(caja(5, 0.9, 0.54, M.edge, 0, 0.46, -1.15, 0.02)); s(caja(1.7, 0.06, 0.3, M.madera, -0.95, 2.18, -1.3, 0.01));
  for (let i = -3; i <= 3; i++) { s(caja(0.02, 0.8, 0.02, M.navy3, i * 0.62, 0.48, -0.875, 0.004)); s(caja(0.03, 0.14, 0.03, M.cr3, i * 0.62 + 0.09, 0.72, -0.865, 0.008)); }
  for (const [x, c, h] of [[-1.35, M.g, 0.17], [-1.05, M.edge, 0.22], [-0.72, M.cr, 0.15]]) COC.add(mesh(new THREE.CylinderGeometry(0.075, 0.07, h, 24), c, x, 2.21 + h / 2, -1.3));
  { const v = new THREE.Group(); v.position.set(0.95, 1.95, -1.44); COC.add(v); v.add(caja(1.1, 1.0, 0.06, M.cr2, 0, 0, 0, 0.02)); const c = plano(0.96, 0.86, lienzo(64, 64, (x) => { const g = x.createLinearGradient(0, 0, 0, 64); g.addColorStop(0, "#a9c3dc"); g.addColorStop(1, "#dfe8ef"); x.fillStyle = g; x.fillRect(0, 0, 64, 64); }), 0, 0, 0.035, true); v.add(c); v.add(caja(0.05, 0.9, 0.05, M.cr2, 0, 0, 0.04, 0.01)); }
  // la pava y la frutera, sobre la mesada
  { const p = new THREE.Group(); p.position.set(-0.75, 1.0, -1.12); COC.add(p); p.add(mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.18, 32), PIEZA, 0, 0.09, 0)); p.add(mesh(new THREE.SphereGeometry(0.02, 12, 8), M.navy, 0, 0.2, 0)); const as = mesh(new THREE.TorusGeometry(0.1, 0.014, 8, 24, Math.PI), M.navy, 0, 0.18, 0); p.add(as); const pi = mesh(new THREE.CylinderGeometry(0.018, 0.028, 0.14, 12), PIEZA, 0.16, 0.12, 0); pi.rotation.z = -0.8; p.add(pi); }
  sombras(COC); COC.traverse((o) => { if (o.isMesh && o.geometry.type === "BoxGeometry") o.castShadow = false; });
}
// =====================================================================================================
// MANOS
// =====================================================================================================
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
  for (let i = 0; i < 3; i++) { g.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.022, 5, 12).rotateX(0.9), m, 0.0 + i * 0.03, 0.118 - i * 0.005, -0.008)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0185, 0.055, 5, 12), m, -0.078, 0.07, -0.004); p.rotation.z = 0.8; g.add(p);
  if (izq) g.scale.x = -1;
  g.userData.punta = V3(-0.038, 0.228, 0); return sombras(g);
}
// ---- un brazo suelto (hombro, codo y muñeca donde se diga): para tocar la tablet POR DELANTE, que la cinemática del personaje no llega ----
function crearBrazoLibre(piel, manga, izq = false) {
  const g = new THREE.Group(), mg = mat(manga, 0.7), hueso = () => mesh(new THREE.CylinderGeometry(1, 1, 1, 18), mg), b = { g, a: hueso(), c: mesh(new THREE.SphereGeometry(0.058, 18, 14), mg), d: hueso(), h: mesh(new THREE.SphereGeometry(0.066, 18, 14), mg), puno: mesh(new THREE.TorusGeometry(0.05, 0.017, 10, 24), mg), mano: crearManoToque(piel, izq), izq };
  for (const o of [b.a, b.c, b.d, b.h, b.puno, b.mano]) g.add(o); scene.add(g); g.visible = false; return b;
}
const _Y = V3(0, 1, 0);
function ponerHueso(o, p, q, r) { const d = q.clone().sub(p), L = d.length(); o.position.copy(p).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(_Y, d.normalize()); o.scale.set(r, L, r); }
// S, E, W en el mundo; la mano apunta a `dir` con el dorso hacia `dorso`
function ponerBrazoLibre(b, S, E, W, dir, dorso, k = 1.15) {
  b.g.visible = true; b.h.position.copy(S); b.c.position.copy(E); ponerHueso(b.a, S, E, 0.056); ponerHueso(b.d, E, W, 0.05); b.puno.position.copy(W); b.puno.quaternion.setFromUnitVectors(V3(0, 0, 1), W.clone().sub(E).normalize());
  b.mano.position.copy(W); b.mano.scale.set((b.izq ? -1 : 1) * k, k, k); const y = dir.clone().normalize(), z = dorso.clone().addScaledVector(y, -dorso.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z); b.mano.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
// ---- (r2) la mano que AGARRA el termo (P3b): la abierta con los dedos en dos falanges, curvados hacia la palma (+z) ----
function crearManoAgarra(piel, izq = false, c1 = 0.75, c2 = 0.85, pul = 0.95) {   // c1, c2: cuánto dobla cada falange. Uñas y nudillos en el dorso (-z)
  const un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.5).getHex(), 0.4), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  const g = new THREE.Group(), m = mat(piel, 0.55); g.add(mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0));
  for (let i = 0; i < 4; i++) { const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.106, 0.002); f.rotation.x = c1; f.rotation.z = 0.1 - i * 0.066; f.add(mesh(new THREE.CapsuleGeometry(0.0158, 0.034, 5, 12), m, 0, 0.018, 0)); const h = new THREE.Group(); h.position.y = 0.038; h.rotation.x = c2; h.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.0105, 0.012, 0.005), un, 0, 0.032, -0.0135)); if (i) g.add(caja(0.0035, 0.034, 0.005, som, -0.0615 + i * 0.031, 0.1, -0.0225, 0.001)); h.add(mesh(new THREE.CapsuleGeometry(0.0152, 0.03 + (i === 1 || i === 2 ? 0.008 : 0), 5, 12), m, 0, 0.018, 0)); f.add(h); g.add(f); }
  const p = new THREE.Group(); p.position.set(0.058, 0.035, 0.008); p.rotation.set(pul, 0, -0.45 - 0.3 * (0.95 - pul)); p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1; return sombras(g);
}
// ---- (r1) la mano que PINZA la argolla: índice por detrás, pulgar por delante. Origen en la pinza; la muñeca en PINZA_M; +x hacia los dedos, +z a cámara ----
const PINZA_M = V3(-0.178, -0.052, 0);
function crearManoPinza(piel) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.84).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  const cap = (r, a, c, mt = m) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 6, 14), mt); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); g.add(o); return o; };
  { const p = mesh(rbox(0.105, 0.112, 0.062, 0.028, 4), m, -0.122, -0.018, -0.004); p.rotation.z = 0.2; g.add(p); }
  cap(0.018, V3(-0.08, 0.026, -0.016), V3(-0.038, 0.032, -0.019)); cap(0.0165, V3(-0.038, 0.032, -0.019), V3(0.0, 0.004, -0.014));   // el índice
  for (let i = 0; i < 3; i++) { const y = -0.006 - i * 0.031, l = 0.042 - i * 0.007; cap(0.0165, V3(-0.09, y, -0.012), V3(-0.09 + l, y - 0.004, -0.014), i % 2 ? m : som); }   // los otros tres, doblados
  cap(0.0205, V3(-0.112, -0.03, 0.026), V3(-0.05, -0.004, 0.03)); cap(0.0185, V3(-0.05, -0.004, 0.03), V3(-0.002, 0.004, 0.019)); { const u = mesh(new THREE.SphereGeometry(1, 12, 8), un, 0.0, 0.005, 0.0355); u.scale.set(0.0125, 0.0105, 0.004); g.add(u); }   // el pulgar, adelante
  cap(0.044, V3(-0.15, -0.036, -0.002), PINZA_M.clone()); return sombras(g);
}
// con la manga (hacia la muñeca), para los insertos
function conManga(g, color, L = 0.5, dir = V3(-0.8, -0.6, 0)) { const mg = mat(color, 0.7), a = PINZA_M.clone().addScaledVector(dir.clone().normalize(), -0.02), d = dir.clone().normalize(), o = mesh(new THREE.CylinderGeometry(0.066, 0.085, L, 22), mg); o.position.copy(a).addScaledVector(d, L / 2); o.quaternion.setFromUnitVectors(V3(0, -1, 0), d); g.add(o); const t = mesh(new THREE.TorusGeometry(0.062, 0.017, 10, 26), mg); t.position.copy(a); t.quaternion.setFromUnitVectors(V3(0, 0, 1), d); g.add(t); return sombras(g); }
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
// entre dos cuadros clave, con aceleración y sin pasarse (para el push-in que se queda quieto)
function lineal(CAM, t) { let i = 0; while (i + 1 < CAM.length - 1 && CAM[i + 1][0] <= t) i++; const a = CAM[i], b = CAM[i + 1]; return lerpV(a.slice(1), b.slice(1), eio(sg(t, a[0], b[0]))); }
function ponerCam(v, t, quieta = false) {
  const mano = quieta ? 0 : Math.sin(t * 0.9) * 0.003;
  camera.up.set(0, 1, 0);
  camera.position.set(v[0] + mano, v[1] + (quieta ? 0 : Math.sin(t * 0.67) * 0.002), v[2]);
  camera.fov = v[6]; camera.updateProjectionMatrix();
  camera.lookAt(_m.set(v[3], v[4], v[5]));
}
function camPantalla(obj, centroLocal, normalLocal, alto, llena, fov, t, extra = 0) {
  obj.updateMatrixWorld(true);
  const c = obj.localToWorld(centroLocal.clone()), n = normalLocal.clone().transformDirection(obj.matrixWorld);
  const d = alto / llena / (2 * Math.tan((fov * D2R) / 2)) + extra;
  const p = c.clone().add(n.multiplyScalar(d));
  ponerCam([p.x, p.y, p.z, c.x, c.y, c.z, fov], t, true);
  camera.up.copy(V3(0, 1, 0).transformDirection(obj.matrixWorld)); camera.lookAt(c);
  return { c, p, d };
}
const push = (c, k, dfov = 1) => [lerp(c[0], c[3], k), lerp(c[1], c[4], k), lerp(c[2], c[5], k), c[3], c[4], c[5], c[6] - dfov];   // acerca la cámara una fracción k hacia el punto que mira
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
const txtA = (x, s, X, Y, w, px, ancho, color, al = "center") => txt(x, s, X, Y, w, ajustar(x, s, w, px, ancho), color, al);
const onda = (x, X, Y, W, H, t, color) => { x.fillStyle = color; const n = Math.floor(W / 26); for (let i = 0; i < n; i++) { const h = H * (0.18 + 0.82 * Math.abs(Math.sin(i * 1.7 + 0.6) * Math.sin(i * 0.61 + t * 9))); rr(x, X + i * 26, Y - h / 2, 14, h, 7); } };
const marco = (x, X, Y, W, H, R, l = 10, c = "#0b1220") => { x.strokeStyle = c; x.lineWidth = l; x.beginPath(); x.roundRect(X, Y, W, H, R); x.stroke(); };
// ---- la tablet del atril (960 x 1280) ----
const pantTabT = lienzo(960, 1280, () => {});
const tablet = crearTablet(pantTabT, 0.36, 0.49, 0.3); scene.add(tablet); tablet.children.forEach((o) => (o.visible = o === tablet.userData.pivote)); { const at = caja(0.3, 0.045, 0.1, M.madera, 0, 0.02, 0.035, 0.012); tablet.add(at); }   // (r1) apoyada en un taco de madera: el pie de antes eran dos barras
const cabTab = (x, a, b) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, 960, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 200); x.fillStyle = "#5ce611"; x.fillRect(0, 200, 960, 12); txt(x, a, 44, 78, 900, 84, "#efeee5"); txt(x, b, 44, 154, 700, 54, "#5ce611"); };
// Q1t · la orden: dos renglones. a = entra lo que pidió · b = entra el bloque vacío · l = latido del borde · p = el toque en Grabar video
function dibujarOrden(a, b, l, p) {
  const k = `o|${[a, b, l].map((v) => Math.round(v * 14))}|${p}`; if (yaDib(pantTabT, k)) return; const { x } = pantTabT.userData; cabTab(x, "Orden 1.731", "SBC 4127 · Walter");
  const caja_ = (Y, H, u, f) => { const q = 0.9 + 0.1 * bk(cl(u)); if (u <= 0) return; x.save(); x.translate(480, Y + H / 2); x.scale(q, q); x.translate(-480, -Y - H / 2); f(); x.restore(); };
  x.fillStyle = "#e2dfcf"; rr(x, 36, 248, 888, 356, 46); txt(x, "Lo que pidió", 80, 334, 900, 88, "#4a586e");
  caja_(390, 180, a, () => { x.fillStyle = "#ffffff"; rr(x, 66, 400, 828, 170, 36); txtA(x, "Cambiar la batería", 480, 488, 900, 92, 770, "#0b1220"); });
  caja_(640, 400, b, () => { x.fillStyle = "#ffffff"; rr(x, 36, 640, 888, 380, 46); x.globalAlpha = 0.35 + 0.65 * l; marco(x, 43, 647, 874, 366, 42, 16, "#3fa60a"); x.globalAlpha = 1; txtA(x, "Lo que encontramos", 480, 742, 900, 88, 800, "#0b1220"); x.setLineDash([26, 20]); marco(x, 84, 822, 792, 156, 30, 6, "#8d98a8"); x.setLineDash([]); txt(x, "Falta la prueba", 480, 904, 800, 78, "#5b6675", "center"); });
  x.fillStyle = "#5ce611"; rr(x, 36, 1056, 888, 180, 60); marco(x, 36, 1056, 888, 180, 60, 7); x.fillStyle = "#c7655b"; x.beginPath(); x.arc(178, 1146, 36, 0, 7); x.fill(); marco(x, 142, 1110, 72, 72, 36, 6); txtA(x, "Grabar video", 556, 1150, 900, 92, 640, "#0b1220"); pulsoV(x, 480, 1146, p, 2);
  pantTabT.needsUpdate = true;
}
// ---- el celular de Walter a pantalla llena: un plano pegado a la cámara. Arranca en y = 300: arriba va el chip ----
const celT = lienzo(1080, 1920, () => {});
const CELU = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: celT, transparent: false, depthTest: false, toneMapped: false })); CELU.renderOrder = 30; CELU.layers.set(1); camera.add(CELU);
// el video: el parlante prendido en el baúl, con ▶ y "0:12"
const CUADRO = await new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = "assets/video-cuadro.png"; });
function miniVideo(x, X, Y, W, H, R = 34) {
  x.save(); x.beginPath(); x.roundRect(X, Y, W, H, R); x.clip(); x.fillStyle = "#16243d"; x.fillRect(X, Y, W, H);
  if (CUADRO) { const k = Math.max(W / CUADRO.width, H / CUADRO.height), w = CUADRO.width * k, h = CUADRO.height * k; x.drawImage(CUADRO, X + (W - w) / 2, Y + (H - h) / 2, w, h); }
  const q = Math.min(58, H * 0.2); x.fillStyle = "rgba(11,18,32,0.9)"; x.beginPath(); x.arc(X + W / 2, Y + H * 0.44, q, 0, 7); x.fill(); x.fillStyle = "#ffffff"; x.beginPath(); const cy = Y + H * 0.44; x.moveTo(X + W / 2 - q * 0.34, cy - q * 0.5); x.lineTo(X + W / 2 + q * 0.56, cy); x.lineTo(X + W / 2 - q * 0.34, cy + q * 0.5); x.closePath(); x.fill();
  if (W > 400) { x.fillStyle = "rgba(11,18,32,0.9)"; rr(x, X + W - 172, Y + H - 86, 150, 66, 20); txt(x, "0:12", X + W - 97, Y + H - 51, 800, 52, "#ffffff", "center"); } x.restore();
}
function marcoCel(x, titulo, sub, ini, colIni = "#5ce611") {
  x.fillStyle = "#2c4268"; x.fillRect(0, 0, 1080, 1920); x.fillStyle = "rgba(5,10,20,0.45)"; rr(x, 64, 326, 980, 1640, 104); x.fillStyle = "#0b1220"; rr(x, 46, 300, 988, 1700, 104); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(49, 303, 982, 1700, 101); x.stroke();
  x.beginPath(); x.roundRect(78, 332, 924, 1660, 76); x.clip(); x.fillStyle = "#efeee5"; x.fillRect(78, 332, 924, 1660); x.fillStyle = "#16243d"; x.fillRect(78, 332, 924, 178); x.fillStyle = colIni; x.fillRect(78, 510, 924, 10);
  x.beginPath(); x.arc(178, 424, 50, 0, 7); x.fill(); txt(x, ini, 178, 428, 900, 66, "#0b1220", "center"); if (sub) { txt(x, titulo, 254, 398, 900, 74, "#efeee5"); txt(x, sub, 254, 468, 800, 50, colIni); } else txtA(x, titulo, 254, 426, 900, 92, 680, "#efeee5", "left");
  x.beginPath(); x.rect(78, 520, 924, 1472); x.clip();
}
const boton = (x, Y, s, on, H = 236) => { x.fillStyle = on ? "#5ce611" : "#ffffff"; rr(x, 108, Y, 864, H, 60); marco(x, 108, Y, 864, H, 60, 8); txtA(x, s, 540, Y + H / 2 + 6, 900, 90, 790, "#0b1220"); };
// Q3c / Q3b · el mensaje del taller. e = entra el bloque verde · s = sube a las opciones · p = el toque en Compartir
function dibujarMsj(e, s, p) {
  const k = `m|${[e, s].map((v) => Math.round(v * 16))}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData; x.save(); marcoCel(x, "Mecánica Óscar", null, "Ó"); const S = eio(s);
  x.save(); x.translate(0, -1420 * S);
  x.fillStyle = "#d5d3c6"; rr(x, 106, 548, 868, 238, 44); txt(x, "Lo que pediste", 148, 618, 800, 64, "#4a586e"); txtA(x, "Batería nueva · $ 6.900", 148, 714, 900, 84, 790, "#2f3a4c", "left");
  if (e > 0) { const q = 0.9 + 0.1 * bk(cl(e)); x.translate(540, 1230); x.scale(q, q); x.translate(-540, -1230); x.fillStyle = "#ffffff"; rr(x, 106, 814, 868, 866, 44); marco(x, 114, 822, 852, 850, 38, 16, "#5ce611"); txtA(x, "Lo que encontramos", 540, 896, 900, 80, 780, "#0b1220"); miniVideo(x, 150, 956, 780, 330); txt(x, "El parlante", 540, 1362, 900, 100, "#0b1220", "center"); txtA(x, "queda prendido", 540, 1466, 900, 100, 780, "#0b1220"); x.fillStyle = "#5ce611"; rr(x, 150, 1536, 780, 112, 40); txt(x, "Arreglo · $ 2.400", 540, 1595, 900, 82, "#0b1220", "center"); }
  x.restore();
  if (S > 0) { x.save(); x.translate(0, 1420 * (1 - S)); opciones(x); pulsoV(x, 540, 1518, p, 2.2); x.restore(); }
  x.restore(); celT.needsUpdate = true;
}
function opciones(x) { txtA(x, "¿Qué hacemos?", 540, 666, 900, 116, 830, "#0b1220"); boton(x, 800, "Lo que encontraron", false); boton(x, 1086, "Lo que pedí", false); x.fillStyle = "#dfe6ee"; rr(x, 108, 1400, 864, 236, 60); marco(x, 108, 1400, 864, 236, 60, 8); x.translate(0, 62); txt(x, "Compartir", 490, 1463, 900, 90, "#0b1220", "center"); x.strokeStyle = "#0b1220"; x.lineWidth = 16; x.lineCap = x.lineJoin = "round"; x.beginPath(); x.moveTo(790, 1490); x.quadraticCurveTo(796, 1436, 862, 1436); x.moveTo(834, 1404); x.lineTo(868, 1436); x.lineTo(834, 1470); x.stroke(); x.translate(0, -62); }
// Q4 · el chat con el cuñado: sale el video · "escribiendo…" va y viene · una sola burbuja. v = sale el video · w = escribiendo · y = la respuesta
function dibujarChat(v, w, y) {
  const k = `h|${[v, w, y].map((q) => Math.round(q * 16))}`; if (yaDib(celT, k)) return; const { x } = celT.userData; x.save(); marcoCel(x, "Cuñado", null, "C", "#b4b2a3");
  if (v > 0) { const u = eo(v); x.save(); x.translate(0, 260 * (1 - u)); x.globalAlpha = cl(v * 2); x.fillStyle = "#c3d0e2"; rr(x, 262, 566, 710, 490, 50); miniVideo(x, 288, 592, 658, 372); txt(x, "10:31", 940, 1012, 700, 48, "#4a586e", "right"); x.restore(); }
  if (w > 0) { x.globalAlpha = w; x.fillStyle = "#ffffff"; rr(x, 108, 1116, 560, 150, 60); txt(x, "escribiendo…", 388, 1190, 700, 76, "#5b6675", "center"); x.globalAlpha = 1; }
  if (y > 0) { const q = 0.72 + 0.28 * eo(cl(y)); x.save(); x.translate(108, 1116); x.scale(q, q); x.fillStyle = "#ffffff"; rr(x, 0, 0, 864, 400, 80); marco(x, 0, 0, 864, 400, 80, 8); txtA(x, "Yo te dije.", 432, 206, 900, 150, 760, "#0b1220"); x.restore(); }
  x.restore(); celT.needsUpdate = true;
}
// Q4b · elige lo que encontraron. p = el toque · c = la confirmación
function dibujarElige(p, c) {
  const k = `e|${p}|${Math.round(c * 16)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; x.save(); marcoCel(x, "Mecánica Óscar", null, "Ó");
  if (c <= 0) { opciones(x); pulsoV(x, 540, 918, p, 2.2); } else { const q = 0.9 + 0.1 * bk(cl(c)); x.translate(540, 1100); x.scale(q, q); x.translate(-540, -1100); x.fillStyle = "#5ce611"; rr(x, 106, 570, 868, 560, 56); marco(x, 106, 570, 868, 560, 56, 8); txt(x, "Elegiste:", 540, 670, 800, 96, "#0b1220", "center"); txtA(x, "el arreglo", 540, 828, 900, 160, 800, "#0b1220"); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(540, 1010, 78, 0, 7); x.fill(); tilde(x, 544, 1014, 84, "#5ce611", 22);
    x.fillStyle = "#ffffff"; rr(x, 106, 1168, 868, 262, 50); txt(x, "La batería:", 540, 1246, 800, 80, "#4a586e", "center"); txtA(x, "se carga, no se cambia", 540, 1350, 900, 80, 810, "#0b1220"); txtA(x, "10:34 · queda en la orden", 540, 1514, 700, 62, 820, "#4a586e"); }
  x.restore(); celT.needsUpdate = true;
}
function ponerCelu(on) { CELU.visible = on; if (!on) return; const k = halfK(); CELU.position.set(0, 0, -1); CELU.scale.set(1080 * k, 1920 * k, 1); }
// ---- lo que se ve en los celulares de mano: sin textos chicos (450 x 900) ----
const iconoBat = (x, cx, cy, s) => { x.fillStyle = "#16243d"; rr(x, cx - 130 * s, cy - 70 * s, 260 * s, 160 * s, 22 * s); rr(x, cx - 92 * s, cy - 104 * s, 54 * s, 44 * s, 8 * s); rr(x, cx + 38 * s, cy - 104 * s, 54 * s, 44 * s, 8 * s); x.fillStyle = "#efeee5"; x.fillRect(cx - 88 * s, cy + 2 * s, 50 * s, 16 * s); x.fillRect(cx + 38 * s, cy + 2 * s, 50 * s, 16 * s); x.fillRect(cx + 55 * s, cy - 15 * s, 16 * s, 50 * s); };
const iconoAlt = (x, cx, cy) => { x.fillStyle = "#16243d"; x.fillRect(cx - 148, cy - 16, 40, 32); rr(x, cx - 128, cy - 62, 32, 124, 10); rr(x, cx - 92, cy - 92, 200, 184, 44); x.fillStyle = "#d07a2e"; for (let i = 0; i < 4; i++) rr(x, cx - 58 + i * 36, cy - 62, 20, 124, 8); x.fillStyle = "#16243d"; rr(x, cx - 14, cy - 126, 48, 50, 12); rr(x, cx - 14, cy + 76, 48, 50, 12); };
const iconoBur = (x, cx, cy) => { x.fillStyle = "#16243d"; rr(x, cx - 70, cy - 20, 200, 124, 26); rr(x, cx - 30, cy - 92, 140, 62, 22); x.fillRect(cx + 20, cy - 36, 34, 22); rr(x, cx - 106, cy + 2, 40, 80, 8); x.fillRect(cx - 146, cy + 32, 50, 20); x.fillStyle = "#5b6675"; rr(x, cx - 40, cy + 8, 22, 68, 8); rr(x, cx + 76, cy + 8, 22, 68, 8); };
const manoC = (icono) => lienzo(450, 900, (x) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, 450, 900); x.fillStyle = "#2c4268"; x.fillRect(0, 0, 450, 210); x.fillStyle = "#efeee5"; x.beginPath(); x.arc(225, 84, 42, 0, 7); x.fill(); x.beginPath(); x.ellipse(225, 200, 88, 62, 0, Math.PI, 0); x.fill(); x.fillStyle = "#ffffff"; rr(x, 34, 270, 382, 340, 44); marco(x, 34, 270, 382, 340, 44, 8, "#b4b2a3"); icono(x, 225, 440, 1.15); x.fillStyle = "#c3d0e2"; rr(x, 150, 650, 266, 120, 40); });
const MANO_C = manoC(iconoBat), MANO_A = manoC(iconoAlt), MANO_B = manoC(iconoBur);
const MANO_T = lienzo(450, 900, (x) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, 450, 900); x.fillStyle = "#16243d"; x.fillRect(0, 0, 450, 130); x.fillStyle = "#5ce611"; x.fillRect(0, 130, 450, 12); x.beginPath(); x.arc(70, 66, 38, 0, 7); x.fill(); x.fillStyle = "#d5d3c6"; rr(x, 26, 176, 398, 130, 30); x.fillStyle = "#ffffff"; rr(x, 26, 336, 398, 470, 30); marco(x, 32, 342, 386, 458, 26, 12, "#5ce611"); miniVideo(x, 52, 372, 346, 220, 20); });
const MANO_V = lienzo(450, 900, (x) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, 450, 900); x.fillStyle = "#55667f"; x.fillRect(0, 130, 450, 560); x.fillStyle = "#f6f5ef"; x.fillRect(0, 600, 450, 90); x.fillStyle = "#141f38"; rr(x, 24, 190, 402, 360, 30); for (const cx of [126, 324]) { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, 350, 92, 0, 7); x.fill(); x.fillStyle = "#e9e4d2"; x.beginPath(); x.arc(cx, 350, 70, 0, 7); x.fill(); x.fillStyle = "#b9b39e"; x.beginPath(); x.arc(cx, 350, 30, 0, 7); x.fill(); } x.fillStyle = "#c7655b"; x.beginPath(); x.arc(225, 795, 56, 0, 7); x.fill(); x.strokeStyle = "#ffffff"; x.lineWidth = 12; x.beginPath(); x.arc(225, 795, 74, 0, 7); x.stroke(); });
// =====================================================================================================
// LOS PERSONAJES (es verano: Walter de remera a rayas; el cuñado, chomba verde apagado, sin lentes ni campera)
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const CAMISA_O = 0x36568c, VERDE_C = 0x7c9a6c;
const oscar = mkP({ ...ELENCO.oscar, bocaFina: 0.0055, franja: null, cuelloAlto: 0.03, camisa: CAMISA_O, cuello: 0x27406b, cuelloBotones: false });
const maxi = mkP({ ...ELENCO.maxi, camisa: 0x35662a, pantalon: 0x35662a });   // más oscuro: lo único verde vivo es el parlante
const walter = mkP({ ...ELENCO.walter, ojeras: null, mejillasBajas: true, campera: null, corbata: null, mangas: "cortas", camisa: 0xf2efe2, cuello: MARCA.navy3, cuelloFino: true, cuelloAlto: 0.03, pantalon: 0xc9a46b, zapatos: MARCA.navy3 });
const cunado = mkP({ ...ELENCO.daniel, nombre: "El cuñado", lentes: null, campera: null, mangas: "cortas", camisa: VERDE_C, cuello: 0x5d7a50, cuelloFino: true, cuelloAlto: 0.03, pantalon: 0x3a3f4a });
const TODOS = [oscar, maxi, walter, cunado];
// la remera de Walter: cuatro rayas navy que siguen el torso
for (const [y, r] of [[0.36, 0.218], [0.27, 0.23], [0.18, 0.238], [0.09, 0.236]]) { const f = mesh(new THREE.TorusGeometry(r, 0.014, 8, 44), mat(MARCA.navy3, 0.7), 0, y, 0); f.rotation.x = Math.PI / 2; f.scale.set(1, 0.86, 1); walter.cuerpo.add(f); }
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// las manos abiertas (reemplazan el puño donde se ve)
const PALMAS = {}; for (const [k, per] of [["o", oscar], ["m", maxi], ["w", walter], ["c", cunado]]) for (const l of ["D", "I"]) { PALMAS[k + l] = crearManoAbierta(per.cfg.piel, l === "I"); scene.add(PALMAS[k + l]); }
// ================= DÓNDE ESTÁ CADA UNO =================
const WAL_0 = { x: -0.84, z: 0.5 }, OSC_0 = { x: 0.84, z: 0.5 };        // el encuadre madre
const WAL_2 = { x: -0.5, z: 0.6 }, OSC_2 = { x: 0.5, z: 0.6 };          // P2
const WAL_5 = { x: -0.52, z: 0.72 };                                    // P5w, P5v: al lado del baúl
const MAX_5 = { x: -0.17, z: 0.42 };
const MX2 = 2.85, OSC_M = { x: MX2 - 0.4, z: 0.6 }, MAX_M = { x: MX2 + 0.4, z: 0.5 };   // P5m y Q5m: los dos, de cuerpo entero
const MAX_Q = { x: -0.54, z: 0.62 };                                    // Q2
const OSC_C = { x: 0, z: 1.0 };                                         // el cierre
// ================= POSES =================
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = { ...cejas }; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
function parado(pos, t, cam, giro, e = {}) { const pr = BASE(pos.x, pos.z, 0, t); pr.giro = giroA(pos.x, pos.z, cam[0], cam[2]) + giro; return cara(pr, e); }
const REPOSO = (pr) => { pr.manoI = [0.27, -0.06, 0.08]; pr.manoD = [-0.27, -0.06, 0.08]; };
const MATE_D = (pr) => { pr.manoD = [-0.13, 0.2, 0.34]; pr.codoD = [-1, -0.5, -0.1]; };   // el mate en la derecha, a la altura del pecho
const E_SEGURO = { ojos: { abiertos: 0.96, feliz: 0.15 }, cejas: { alto: 0.5, ang: 0.0, asim: 0.2 }, boca: { sonrisa: 0.45, ancho: 1.0 } };
const E_CONTENTO = { ojos: { abiertos: 0.98, feliz: 0.3 }, cejas: { alto: 0.45, ang: 0.0 }, boca: { sonrisa: 0.7, ancho: 1.04 } };
const E_CALMA = { ojos: { abiertos: 0.92, feliz: 0.15 }, cejas: { alto: 0.2, ang: 0.05 }, boca: { sonrisa: 0.3, ancho: 1.0 } };
const E_ATIENDE = { ojos: { abiertos: 0.98, feliz: 0 }, cejas: { alto: 0.3, ang: 0.05 }, boca: { sonrisa: 0.05, ancho: 0.92 } };
const E_SERIO = { ojos: { abiertos: 0.9, feliz: 0 }, cejas: { alto: 0.05, ang: -0.15 }, boca: { sonrisa: -0.12, ancho: 0.9 } };
const E_CANSADO = { ojos: { abiertos: 0.8, feliz: 0 }, cejas: { alto: 0.3, ang: 0.45 }, boca: { sonrisa: 0.02, ancho: 0.94 } };
const E_SORPRESA = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.95, ang: 0.1 }, boca: { sonrisa: 0.0, ancho: 0.8 } };
const E_INTRIGA = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.6, ang: 0.15, asim: 0.3 }, boca: { sonrisa: 0.0, ancho: 0.86 } };
const mezE = (a, b, u) => ({ ojos: { abiertos: lerp(a.ojos.abiertos ?? 1, b.ojos.abiertos ?? 1, u), feliz: lerp(a.ojos.feliz ?? 0, b.ojos.feliz ?? 0, u) }, cejas: { alto: lerp(a.cejas.alto, b.cejas.alto, u), ang: lerp(a.cejas.ang, b.cejas.ang, u), asim: lerp(a.cejas.asim ?? 0, b.cejas.asim ?? 0, u) }, boca: { sonrisa: lerp(a.boca.sonrisa, b.boca.sonrisa, u), ancho: lerp(a.boca.ancho, b.boca.ancho, u) } });
// la cabeza y los ojos: g = giro, a = asiente, x / y = pupilas
const miraA = (pr, g, a, x, y, l = 0.02) => { pr.cabeza = { giro: g, asiente: a, ladea: l }; pr.ojos = { ...pr.ojos, x, y }; return pr; };
const mezM = (pr, a, b, u) => miraA(pr, ...a.map((v, i) => lerp(v, b[i], u)));   // entre dos miradas [g, a, x, y]
// en el encuadre madre: el cuerpo de 3/4 a la cámara. lado: +1 a la izquierda (mira hacia +x), -1 Óscar
const madre = (pos, t, lado, e) => { const pr = BASE(pos.x, pos.z, lado * 0.34, t); return miraA(cara(pr, e), lado * 0.24, 0.0, lado * 0.6, 0.0); };
const CEL_ALTO = (pr, u = 1) => { pr.manoI = lerpV([0.28, 0.02, 0.1], [0.34, 0.4, 0.3], u); pr.codoI = [0.9, -0.8, 0.1]; };   // el celular en alto
const LLAVE_MANO = (pr) => { pr.manoI = [0.16, 0.27, 0.36]; pr.codoI = [1, -0.6, 0]; };
// agachado: u = 1 con los muslos horizontales y los pies en el piso
const agachar = (pr, u, incl = 0.3) => { pr.sentado = u; pr.y = -0.25 * (1 - Math.cos((Math.PI / 2) * u)); pr.inclina = lerp(0.03, incl, u); return pr; };
const teclea = (t, t0, d) => (t > t0 && t < t0 + d ? Math.sin((t - t0) * 26) * 0.012 : 0);
function poseOscar(t, pa) {
  if (pa === "P1") { const u = eio(sg(t, T.o2 - 0.14, T.o2 + 0.06)), q = eio(sg(t, T.w3 + 0.5, T.w3 + 0.75)), pr = madre(OSC_0, t, -1, E_ATIENDE); MATE_D(pr); pr.manoI = [0.27, 0.0, 0.08]; miraA(pr, -0.24 - 0.04 * u, 0.02, -0.6, 0.0); pr.cejas.alto = 0.3 + 0.35 * u; pr.cejas.asim = 0.35 * q; SPK(pr, [T.o2, "o2", 0.8]); return pr; }
  if (pa === "P2") { const u = eio(sg(t, T.p2, T.p2 + 0.24)), d = eio(sg(t, T.w5 + 0.55, T.w5 + 0.85)), pr = BASE(OSC_2.x, OSC_2.z, -0.36, t); cara(pr, E_CALMA); miraA(pr, -0.22, 0.02, -0.6, 0); pr.cejas.alto = 0.45; pr.manoD = lerpV(lerpV([-0.1, 0.2, 0.36], [-0.14, 0.36, 0.38], u), [-0.12, 0.3, 0.36], d); pr.codoD = [-1, -0.5, 0]; pr.manoI = [0.17, 0.1, 0.33]; pr.codoI = [1, -0.5, 0]; SPK(pr, [T.o4, "o4", 0.8]); return pr; }
  if (pa === "P3" || pa === "P4") { const q = pa === "P4", tp = q ? T.pone4 : T.pone3, u = eio(sg(t, tp - 0.1, tp + 0.15)), pr = madre(OSC_0, t, -1, q ? E_CANSADO : E_SERIO); MATE_D(pr); pr.manoI = [0.27, 0, 0.08]; mezM(pr, [-0.24, 0.0, -0.6, 0], [-0.3, 0.2, -0.55, -0.7], u); return pr; }
  if (pa === "P5") { const u = eio(sg(t, T.off + 0.5, T.off + 0.75)), pr = madre(OSC_0, t, -1, mezE(E_CANSADO, E_INTRIGA, u)); pr.manoI = [0.27, 0, 0.08]; pr.manoD = [-0.27, -0.02, 0.08]; mezM(pr, [-0.24, 0.04, -0.6, -0.1], [-0.5, 0.0, -0.9, 0], u); return pr; }
  if (pa === "P5m") { // mira la fila del piso y vuelve al parlante
    const a = eio(sg(t, T.p5m + 0.1, T.p5m + 0.28)), b = eio(sg(t, T.p5m + 0.62, T.p5m + 0.82)), pr = parado(OSC_M, t, CAM_M5, -0.3, E_SORPRESA); mezM(pr, [-0.3, 0.0, -0.75, 0], [-0.02, 0.36, 0.0, -0.9], a * (1 - b)); pr.cejas.alto = lerp(0.9, 0.45, a * (1 - b)); pr.manoI = [0.27, -0.04, 0.08]; pr.manoD = [-0.27, -0.04, 0.08]; return pr; }
  if (pa === "P5o") { const u = eio(sg(t, T.p5o + 0.06, T.p5o + 0.22)), pr = parado(OSC_M, t, CAM_O5, -0.14, { ojos: { abiertos: 0.84, feliz: 0 }, cejas: { alto: 0.05, ang: 0.0, asim: 0.5 }, boca: { sonrisa: -0.14, ancho: 0.78 } }); mezM(pr, [-0.34, 0.0, -0.9, 0], [0.12, 0.03, 0.05, 0], u); return pr; }
  if (pa === "Q1") { const u = eio(sg(t, T.o13 - 0.16, T.o13 + 0.02)), b = eio(sg(t, T.o13 + CORTE.o13 - 0.12, T.o13 + CORTE.o13 + 0.04)), pr = madre(OSC_0, t, -1, E_CALMA); mezM(pr, [-0.24, 0.0, -0.6, 0], [-0.1, 0.24, -0.1, -0.8], u * (1 - b)); pr.manoI = [0.2, 0.3, 0.36]; pr.codoI = [0.9, -0.8, -0.1]; const w = teclea(t, T.o13 - 0.05, 0.8); pr.manoD = [-0.2 + w, 0.3 + w * 0.6, 0.36]; pr.codoD = [-0.9, -0.8, -0.1]; SPK(pr, [T.o13, "o13", 0.75]); return pr; }
  if (pa === "Q5") { const pr = madre(OSC_0, t, -1, E_ATIENDE), u = eio(sg(t, T.w15 + 1.0, T.w15 + 1.25)); MATE_D(pr); pr.manoI = [0.27, 0, 0.08]; pr.cejas.alto = 0.3 + 0.5 * u; return pr; }
  if (pa === "Q5m") { // se miran; y muy serio, generoso, hacia Walter
    const a = eio(sg(t, T.q5m + 0.08, T.q5m + 0.24)), b = eio(sg(t, T.o16 - 0.18, T.o16 + 0.02)), pr = parado(OSC_M, t, CAM_M5, 0.05, E_SERIO); mezM(pr, [-0.3, 0.0, -0.7, 0], [0.5, 0.0, 0.85, 0], a * (1 - b)); pr.cejas = { alto: lerp(0.5, 0.15, b), ang: 0, asim: 0 }; pr.manoI = [0.27, -0.04, 0.08]; MATE_D(pr); pr.cabeza.asiente += 0.1 * Math.sin(Math.PI * sg(t, T.o16 + 0.05, T.o16 + 0.55)); SPK(pr, [T.o16, "o16", 0.7]); return pr; }
  if (pa === "Q6") { // al final, solo los ojos van a la luneta
    const u = eio(sg(t, T.o2b - 0.14, T.o2b + 0.06)), v = eio(sg(t, T.c18 + 0.3, T.c18 + 0.5)), a = eio(sg(t, T.luz6 + 0.3, T.luz6 + 0.42)), pr = madre(OSC_0, t, -1, E_ATIENDE); MATE_D(pr); pr.manoI = [0.27, 0, 0.08]; miraA(pr, -0.24, 0.02, lerp(lerp(-0.6, 0.15, v), -1, a), 0); pr.cejas = { alto: lerp(0.3 + 0.35 * u, 0.95, a), ang: 0, asim: 0 }; SPK(pr, [T.o2b, "o2", 0.8]); return pr; }
  if (pa === "C") { const pr = parado(OSC_C, t, CAM_C, 0, { ojos: { abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.6, ancho: 1.05 } }); miraA(pr, 0, 0.02, 0, 0); MATE_D(pr); pr.manoD = [-0.2, 0.22, 0.34]; pr.manoI = [0.2, 0.2, 0.3]; pr.codoI = [1, -0.5, -0.1]; SPK(pr, [T.o19, "o19", 0.65]); return pr; }
  if (pa === "PORT") { const pr = madre(OSC_0, t, -1, E_ATIENDE); MATE_D(pr); pr.manoI = [0.27, 0.0, 0.08]; miraA(pr, -0.28, 0.0, -0.7, 0); pr.cejas = { alto: 0.5, ang: 0, asim: 0.5 }; return pr; }
  return null;
}
// el que trae el diagnóstico: Walter, y al final el cuñado, calcado
function posta(pos, t, t0, v, e, kc) { const pr = madre(pos, t, 1, e); CEL_ALTO(pr); pr.manoD = [-0.27, 0.0, 0.08]; const u = eio(sg(t, t0 + kc - 0.1, t0 + kc + 0.12)); pr.cabeza.asiente = 0.07 * Math.sin(Math.PI * sg(t, t0 + kc, t0 + kc + 0.55)); pr.cejas.alto = lerp(0.45, 0.75, u); SPK(pr, [t0, v, 0.8]); return pr; }
function poseWalter(t, pa) {
  if (pa === "P1") { const pr = posta(WAL_0, t, T.w1, "w1", E_SEGURO, CORTE.w1), p = sg(t, T.o2 + 0.7, T.w3 - 0.08), u = eio(cl(p * 3)) * (1 - eio(cl((p - 0.72) / 0.28))); mezM(pr, [0.24, pr.cabeza.asiente, 0.6, 0], [0.12, -0.1, 0.1, 0.8], u); pr.cejas.alto += 0.3 * u; const n = sg(t, T.w3 + 0.1, T.w3 + 0.6); pr.cabeza.asiente += 0.09 * Math.sin(Math.PI * n); SPK(pr, [T.w3, "w3", 0.8]); return pr; }
  if (pa === "PORT") { const pr = posta(WAL_0, t, 99, "w1", E_SEGURO, 1); miraA(pr, 0.1, -0.04, 0.5, 0); pr.boca = { sonrisa: 0.5, abierta: 0.55, ancho: 1 }; pr.cejas.alto = 0.8; return pr; }
  if (pa === "P2") { const pr = BASE(WAL_2.x, WAL_2.z, 0.36, t), u = eio(sg(t, T.w5 - 0.06, T.w5 + 0.18)); cara(pr, E_CONTENTO); miraA(pr, 0.22, 0.0, 0.6, 0, lerp(0.02, -0.06, u)); pr.cabeza.giro += 0.1 * Math.sin(sg(t, T.w5, T.w5 + 0.7) * Math.PI * 3); pr.manoI = lerpV([0.28, 0.0, 0.1], [0.24, 0.24, 0.36], u); pr.codoI = [1, -0.6, 0]; pr.manoD = [-0.27, 0, 0.08]; SPK(pr, [T.w5, "w5", 0.8]); return pr; }
  if (pa === "P3") return posta(WAL_0, t, T.w6, "w6", E_SEGURO, CORTE.w6);
  if (pa === "P4") return posta(WAL_0, t, T.w7, "w7", E_SEGURO, CORTE.w7);
  if (pa === "P5") { const u = eio(sg(t, T.off + 0.5, T.off + 0.75)), pr = madre(WAL_0, t, 1, mezE(E_CALMA, E_CONTENTO, u)); REPOSO(pr); mezM(pr, [0.24, 0.0, 0.6, 0], [0.42, 0.0, 0.85, 0], u); return pr; }
  if (pa === "P5w" || pa === "P5v") { const v = pa === "P5v", pr = parado(WAL_5, t, CAM_5W, 0.2, E_CONTENTO), u = v ? 1 : eio(sg(t, T.p5w - 0.24, T.p5w + 0.1)); miraA(pr, 0.04, v ? 0.02 : -0.04, 0.15, 0, v ? -0.05 : 0.04); if (!v) { const m = eio(sg(t, T.w10 + 0.7, T.w10 + 0.95)); mezM(pr, [0.3, 0, 0.8, 0], [0.02, -0.05, 0.1, 0], m); } pr.cejas = { alto: v ? 0.5 : 0.8, ang: 0 }; pr.boca.sonrisa = 0.85; pr.manoI = lerpV([0.28, 0.1, 0.1], [0.47, 0.3, 0.06], u); pr.codoI = [0.8, -1, 0]; pr.manoD = [-0.27, 0.0, 0.08]; SPK(pr, v ? [T.w11, "w11", 0.8] : [T.w10, "w10", 0.8]); return pr; }
  if (pa === "Q1") return posta(WAL_0, t, T.w1b, "w1", E_SEGURO, CORTE.w1);
  if (pa === "Q3") { const u = eio(sg(t, T.vib + 0.16, T.vib + 0.4)), pr = parado({ x: KX - 0.12, z: 0 }, t, CAM_K, 0, mezE(E_CALMA, E_INTRIGA, u)); mezM(pr, [0.1, 0.0, 0.3, -0.3], [0.16, 0.16, 0.45, -0.6], u); pr.manoI = [0.4, 0.3, 0.24]; pr.codoI = [0.5, -1, 0.1]; pr.manoD = [-0.27, -0.02, 0.08]; return pr; }
  if (pa === "Q5") { const pr = madre(WAL_0, t, 1, E_CONTENTO); LLAVE_MANO(pr); pr.manoD = [-0.27, 0, 0.08]; const u = eio(sg(t, T.w15 + CORTE.w15 - 0.1, T.w15 + CORTE.w15 + 0.12)); pr.cejas.alto = lerp(0.45, 0.8, u); pr.cabeza.asiente = 0.07 * Math.sin(Math.PI * sg(t, T.w15 + 1.0, T.w15 + 1.6)); SPK(pr, [T.w15, "w15", 0.8]); return pr; }
  if (pa === "Q6" && t >= T.asoma + 0.1) { // (r1) primero la cabeza por detrás del hombro, después el cuerpo: sale de costado, bien atrás, y saluda
    const u = eio(sg(t, T.asoma, T.asoma + 0.46)), pr = BASE(lerp(-0.9, -0.03, u), lerp(0.1, 0.26, eio(sg(t, T.asoma + 0.34, T.asoma + 0.6))), 0.05, t); cara(pr, E_CONTENTO); miraA(pr, 0.04, 0, 0.35, 0, 0.02); pr.boca.sonrisa = 0.95; pr.ladea = -0.2 * Math.sin(Math.PI * u); const s = eio(sg(t, T.asoma + 0.3, T.asoma + 0.5)) * (1 - eio(sg(t, T.luz6 - 0.24, T.luz6))), w = Math.sin((t - T.asoma) * 17) * 0.05; pr.manoI = lerpV([0.25, 0.0, 0.08], [0.33 + w, 0.7, 0.2], s); pr.codoI = [1, -0.7, 0]; pr.manoD = [-0.24, 0, 0.08]; pr.saluda = s; return pr; }
  return null;
}
function poseCunado(t, pa) {
  if (pa !== "Q6") return null;
  const pr = posta(WAL_0, t, T.c17, "c17", E_SEGURO, CORTE.c17), a = eio(sg(t, T.atras, T.atras + 0.2)), b = eio(sg(t, T.c18 - 0.2, T.c18)), k = a * (1 - b);   // mira para atrás y vuelve
  mezM(pr, [0.24, pr.cabeza.asiente, 0.6, 0], [0.5, 0.0, 1, 0.05], k); pr.manoI[1] -= 0.13 * eio(sg(t, T.atras, T.asoma + 0.14)) * (1 - eio(sg(t, T.asoma + 0.42, T.asoma + 0.66))); pr.cabeza.asiente += 0.09 * Math.sin(Math.PI * sg(t, T.c18 + 0.1, T.c18 + 0.6)); SPK(pr, [T.c18, "c18", 0.8]); return pr;
}
function poseMaxi(t, pa) {
  if (pa === "P3" || pa === "P4") { // entra con la pieza en brazos, se agacha y la apoya en la fila
    const q = pa === "P4", t0 = q ? T.p4 : T.p3, tp = q ? T.pone4 : T.pone3, u = eio(sg(t, tp - 0.42, tp - 0.02)), pr = BASE(q ? lerp(0.03, -0.03, eio(sg(t, tp - 0.5, tp - 0.2))) : 0.04, 0.98, q ? lerp(-0.1, 0.42, eio(sg(t, tp - 0.5, tp - 0.2))) : 0.0, t); cara(pr, q ? E_CANSADO : E_SERIO); agachar(pr, u, 0.34); const s = eio(sg(t, tp + 0.1, tp + 0.4));
    miraA(pr, 0, lerp(0.16, 0.12, u), 0, -0.6); mezM(pr, [0, lerp(0.16, 0.12, u), 0, -0.6], [q ? -0.45 : 0.1, -0.2, q ? -0.2 : 0.3, 0.3], s);
    pr.manoI = lerpV([0.19, 0.24, 0.36], [0.2, 0.02, 0.5], u); pr.manoD = lerpV([-0.19, 0.24, 0.36], [-0.2, 0.02, 0.5], u); if (s > 0) { pr.manoI = lerpV(pr.manoI, [0.2, 0.06, 0.38], s); pr.manoD = lerpV(pr.manoD, [-0.2, 0.06, 0.38], s); } pr.codoI = [lerp(0.25, 1, u), lerp(-1, -0.3, u), -0.2]; pr.codoD = [-pr.codoI[0], pr.codoI[1], -0.2]; if (q) { const d = 0.17 * eio(sg(t, tp - 0.5, tp - 0.15)); pr.manoI = [pr.manoI[0] + d, pr.manoI[1], pr.manoI[2]]; pr.manoD = [pr.manoD[0] + d, pr.manoD[1], pr.manoD[2]]; pr.cabeza.giro -= 0.36 * eio(sg(t, tp - 0.5, tp - 0.2)) * (1 - s); } return pr; }
  if (pa === "P5") { const u = eio(sg(t, T.off + 0.14, T.off + 0.42)), y = -0.17 * eio(sg(t, T.off - 0.2, T.off - 0.02)), m = eio(sg(t, T.off + 0.42, T.off + 0.7)), pr = BASE(MAX_5.x, MAX_5.z, 0.05, t); cara(pr, mezE(E_CANSADO, E_INTRIGA, m)); mezM(pr, [0.2, -0.1, 0.6, 0.6], [0.34, 0.0, 1, 0], m); pr.manoI = lerpV([0.43, 0.8 + y, 0.2], [0.27, 0.0, 0.08], u); pr.codoI = [1, -0.2, 0.2]; pr.manoD = [-0.25, 0, 0.08]; pr.tira = u; SPK(pr, [T.m8, "m8", 0.8]); return pr; }
  if (pa === "P5m") { const a = eio(sg(t, T.p5m + 0.16, T.p5m + 0.34)), b = eio(sg(t, T.p5m + 0.7, T.p5m + 0.9)), pr = parado(MAX_M, t, CAM_M5, -0.4, E_SORPRESA); mezM(pr, [-0.3, 0.0, -0.75, 0], [-0.1, 0.36, -0.1, -0.9], a * (1 - b)); pr.cejas = { alto: 0.7, ang: lerp(0.1, 0.5, a) }; REPOSO(pr); return pr; }
  if (pa === "Q2") { const pr = BASE(MAX_Q.x, MAX_Q.z, 0.42, t); cara(pr, E_CONTENTO); const a = eio(sg(t, T.m14 + 0.9, T.m14 + 1.3)); mezM(pr, [-0.1, 0.06, 0.2, -0.3], [0.2, 0.02, 0.6, 0], a); pr.boca.sonrisa = 0.4; SPK(pr, [T.m14, "m14", 0.8]); pr.manoD = [-0.27, 0.06, 0.06]; pr.codoD = [-1, -0.1, -0.35]; maxi.poner({ ...pr }); pr.manoI = aCuerpo(maxi, V3(-0.05, 1.0, 0.86)); pr.codoI = [0.7, -1, 0]; return pr; }
  if (pa === "Q5m") { const a = eio(sg(t, T.q5m + 0.1, T.q5m + 0.26)), b = eio(sg(t, T.o16 + 0.5, T.o16 + 0.75)), pr = parado(MAX_M, t, CAM_M5, -0.1, E_ATIENDE); mezM(pr, [-0.25, 0.0, -0.7, 0], [-0.5, 0.0, -0.85, 0], a); pr.cejas = { alto: 0.55 + 0.3 * b, ang: 0 }; pr.boca.sonrisa = 0.15 + 0.4 * b; REPOSO(pr); return pr; }
  if (pa === "PORT") { const pr = BASE(0, 0.34, 0, t); cara(pr, E_CANSADO); miraA(pr, -0.15, 0.02, -0.5, 0); pr.manoI = [0.3, 0.27, 0.34]; pr.manoD = [-0.3, 0.27, 0.34]; pr.codoI = [1, -0.5, 0]; pr.codoD = [-1, -0.5, 0]; return pr; }
  return null;
}
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
GL.w1a = crearGlobo(["Mi cuñado dice"], 84); GL.w1b = crearGlobo(["Mi cuñado dice", "que es [la batería.]"], 76);
GL.o2 = crearGlobo(["¿Es [mecánico?]"], 84);
GL.w3 = crearGlobo(["Tiene [auto.]"], 104);
GL.o4 = crearGlobo(["¿La [medimos?]"], 88);
GL.w5 = crearGlobo(["Ya la miró [él.]"], 88);
GL.w6b = crearGlobo(["Mi cuñado dice que", "es [el alternador.]"], 72);
GL.w7b = crearGlobo(["Mi cuñado dice", "que es [el burro.]"], 76);
GL.m8a = crearGlobo(["Jefe…"], 88); GL.m8b = crearGlobo(["¿Y [esa luz?]"], 96);
GL.o9 = crearGlobo(["¿Y [esto?]"], 110);
GL.w10 = crearGlobo(["Me lo puso", "[mi cuñado.]"], 92);
GL.w11 = crearGlobo(["Dice que {no gasta nada.}"], 68);
GL.o13a = crearGlobo(["[Anotado.]"], 92); GL.o13b = crearGlobo(["Ahora [miramos.]"], 76);
GL.m14a = crearGlobo(["El auto, [apagado.]"], 80); GL.m14b = crearGlobo(["El parlante, {no.}"], 84);
GL.w15b = crearGlobo(["Mi cuñado dice que", "era [el parlante.]"], 72);
GL.o16 = crearGlobo(["Sabe, [tu cuñado.]"], 70);
const ROT_ = {
  plata: crearTarjeta(900, 300, (x, w) => { x.textBaseline = "middle"; x.textAlign = "center"; x.font = F(800, 51); x.fillStyle = "#efeee5"; x.fillText("5 horas sacando lo que no era", w / 2, 62); const P = [["$ 8.000", 124], [" sin cobrar", 54]], an = P.map(([s, p]) => { x.font = F(900, p); return x.measureText(s).width; }); let X = (w - an[0] - an[1]) / 2; x.textAlign = "left"; x.fillStyle = ROJO; P.forEach(([s, p], i) => { x.font = F(900, p); x.fillText(s, X, i ? 214 : 194); X += an[i]; }); }, { fondo: "#16243d", borde: C.red }),
  cobrado: crearTarjeta(900, 300, (x, w) => { x.textBaseline = "middle"; x.textAlign = "center"; x.fillStyle = "#efeee5"; x.font = F(800, 60); x.fillText("1 hora y media de trabajo", w / 2, 66); const P = [["$ 2.400", 124], [" cobrado", 54]], an = P.map(([s, p]) => { x.font = F(900, p); return x.measureText(s).width; }); let X = (w - an[0] - an[1] - 78) / 2; x.textAlign = "left"; x.fillStyle = VERDE; P.forEach(([s, p], i) => { x.font = F(900, p); x.fillText(s, X, i ? 214 : 194); X += an[i]; }); tilde(x, X + 46, 204, 56, VERDE, 16); }, { fondo: "#16243d", borde: C.g }),
  bat: crearTarjeta(760, 210, (x, w) => { x.textBaseline = "middle"; x.textAlign = "center"; x.fillStyle = "#efeee5"; x.font = F(800, 66); x.fillText("Batería nueva:", w / 2, 62); x.font = F(900, 92); x.fillText("$ 6.900", w / 2, 150); }, { fondo: "#16243d", borde: C.cr }),
  alt: crearRotulo([["Alternador:", null, 54], ["anda bien", VERDE, 62]], 50), bur: crearRotulo([["Burro:", null, 54], ["anda bien", VERDE, 62]], 50),
  visor: crearTarjeta(690, 392, (x, w) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 392); x.fillStyle = "#f3f0e2"; rr(x, 22, 22, w - 44, 196, 26); x.textBaseline = "middle"; x.textAlign = "center"; x.fillStyle = "#0b1220"; x.font = F(900, 190); x.fillText("1,2 A", w / 2, 128); x.fillStyle = "#efeee5"; x.font = F(800, 52); x.fillText("Con el auto apagado", w / 2, 266); x.fillStyle = VERDE; x.font = F(800, 46); x.fillText("Lo normal: menos de 0,1 A", w / 2, 338); }, { fondo: "#16243d", borde: C.g }),
  cun: crearRotulo([["El cuñado", VERDE, 70]], 56),
};
ROT_.plata.userData.minY = ROT_.cobrado.userData.minY = 128;
const GUIAS = [crearGuia(), crearGuia()];
// ================= CÁMARAS =================
let planoActual = "P1";
const CAM_0 = [0, 1.85, 6.95, 0, 1.42, 0.5, 38.6];                // EL ENCUADRE MADRE (P1, P3, P4, P5, Q1, Q5, Q6): idéntico
const CAM_2 = [0, 1.55, 5.3, 0, 1.44, 0.5, 36];                  // P2: Óscar y Walter, medio
const CAM_V = [MX + 0.57, 2.1, 0.95, MX + 0.57, 0.0, -0.1, 41];  // P2i: el vano, desde arriba
const CAM_5I = [0, 1.45, 4.1, 0, 1.28, 0, 40];                   // P5i: el baúl
const CAM_5W = [-0.07, 1.5, 4.85, -0.07, 1.38, 0.4, 37];         // P5w, P5v: Walter y el parlante
const CAM_M5 = [MX2, 1.5, 6.1, MX2, 1.34, 0.5, 38];              // P5m, Q5m: Óscar y Maxi de cuerpo entero
const CAM_O5 = [OSC_M.x + 0.02, 1.5, 3.3, OSC_M.x + 0.02, 1.47, 0.6, 36];   // P5o
const CAM_Q2 = [-0.11, 1.45, 4.9, -0.11, 1.24, 0.4, 38];           // Q2
const CAM_K = [KX - 0.02, 1.5, 2.5, KX - 0.02, 1.46, 0, 43];
const CAM_C = [0, 1.45, 4.8, 0, 1.16, 1.0, 36];
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_0, T.p2, 0.01)],
  ["P2", T.p2, fijo(T.p2, CAM_2, T.p2i, 0.04)],
  ["P2i", T.p2i, fijo(T.p2i, CAM_V, T.p3, 0.06)],
  ["P3", T.p3, fijo(0, CAM_0, 1, 0.0)],
  ["P4", T.p4, fijo(0, CAM_0, 1, 0.0)],
  ["P5", T.p5, fijo(0, CAM_0, 1, 0.0)],
  ["P5i", T.p5i, fijo(T.abre, CAM_5I, T.p5w, 0.1)],
  ["P5w", T.p5w, fijo(T.p5w, CAM_5W, T.p5m, 0.03)],
  ["P5m", T.p5m, fijo(T.p5m, CAM_M5, T.p5v, 0.02)],
  ["P5v", T.p5v, fijo(T.p5v, CAM_5W, T.p5o, 0.03)],
  ["P5o", T.p5o, fijo(T.p5o, CAM_O5, P1, 0.05)],
  // ---- parte 2 ----
  ["Q1", T.q1, fijo(T.q1, CAM_0, T.q1t, 0.008)],
  ["Q1t", T.q1t, "tablet"],
  ["Q2", T.q2, fijo(T.q2, CAM_Q2, T.q3, 0.05)],
  ["Q3", T.q3, fijo(T.q3, CAM_K, T.q3c)],
  ["Q3c", T.q3c, "cel"],
  ["Q4", T.q4, "cel"],
  ["Q4b", T.q4b, "cel"],
  ["Q5", T.q5, fijo(T.q5, CAM_0, T.q5m, 0.008)],
  ["Q5m", T.q5m, fijo(T.q5m, CAM_M5, T.q6, 0.02)],
  ["Q6", T.q6, fijo(0, CAM_0, 1, 0.0)],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.015)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
function orientar(obj, dir, frente) { const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z); obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); }
const objW = (o, l) => { o.updateWorldMatrix(true, false); return o.localToWorld(l.clone()); };
const partesBrazo = (b) => [b.bola, b.sup1, b.codo, b.ante, b.puno, b.mano];
const PUNO_VIS = TODOS.map((p) => p.brazos.map((b) => b.puno.visible));
fusionar(SET);
const CEL_A = crearCelMano(MANO_A, ELENCO.walter.piel), CEL_B = crearCelMano(MANO_B, ELENCO.walter.piel); scene.add(CEL_A, CEL_B);
const CEL_W = crearCelMano(MANO_C, ELENCO.walter.piel), CEL_CU = crearCelMano(MANO_C, ELENCO.daniel.piel), CEL_K = crearCelMano(MANO_T, ELENCO.walter.piel), CEL_M = crearCelMano(MANO_V, ELENCO.maxi.piel);
const BRAZO_O = crearBrazoLibre(ELENCO.oscar.piel, CAMISA_O); BRAZO_O.g.remove(BRAZO_O.mano); BRAZO_O.mano = crearManoAgarra(ELENCO.oscar.piel, false, 1.1, 1.2); BRAZO_O.g.add(BRAZO_O.mano);   // (r1) cerrada sobre la manija
const MANO_MX = [crearManoAgarra(ELENCO.maxi.piel), crearManoAgarra(ELENCO.maxi.piel, true)];
const ANTE_MX = [0, 1].map(() => { const o = mesh(new THREE.CylinderGeometry(1, 0.86, 1, 22), mat(ELENCO.maxi.piel, 0.55)); scene.add(o); return o; });
const BANCO_T = caja(1.6, 0.06, 0.8, M.madera, 0, 0, 0, 0.02); scene.add(BANCO_T); tablet.position.set(120, 1.0, 0); BANCO_T.position.set(120, 0.97, 0.05);
const SUELTOS = [LLAVE, MATE, CEL_A, CEL_B, CEL_W, CEL_CU, CEL_K, CEL_M, BAT_V, BAT_N, ALT, BUR, TESTER, ...PUNTAS, ...CABLES, PINZA, CABLE_P, TAB_O, CUERDA, PARL, BRAZO_O.g, ...MANO_MX, ...ANTE_MX]; for (const o of [CEL_W, CEL_CU, CEL_K, CEL_M, ...MANO_MX]) scene.add(o);
const LUGAR = (pa) => (pa === "Q3" ? "coc" : pa === "P2i" ? "mot" : pa === "Q1t" ? "tab" : ["Q3c", "Q4", "Q4b"].includes(pa) ? "cel" : "tal");
// n = la noche del apagón (0 día .. 1 a oscuras): es noche de dibujo, las caras se leen
const COL_D = { pared: new THREE.Color(CEL_C), paredN: new THREE.Color(0x1b2740), rel: new THREE.Color(0xf4f6ff), relN: new THREE.Color(0x7f9cff), cie: new THREE.Color(0xf8faf6), cieN: new THREE.Color(0x5b78c8), sue: new THREE.Color(0x8a8678), sueN: new THREE.Color(0x1b2544) };
function luces(l, pa, n, verde, t) {
  const X = l === "coc" ? KX + 0.4 : l === "mot" ? MX : ["P5m", "P5o", "Q5m"].includes(pa) ? MX2 : 0, Z = pa === "C" ? 0.6 : 0;
  sol.position.set(X + 3.0, l === "mot" ? 3.2 : 5.4, Z + (l === "coc" ? 5 : 7.5)); sol.target.position.set(X, l === "mot" ? 0 : 0.9, Z - 0.3); sol.intensity = lerp(l === "coc" ? 1.7 : 1.6, 0.22, n);
  relleno.position.set(X - 3, 1.6, Z + 7); relleno.target.position.set(X, 1.2, Z); relleno.intensity = lerp(l === "coc" ? 0.5 : 0.75, 0.72, n); relleno.color.copy(COL_D.rel).lerp(COL_D.relN, n);
  cielo.intensity = lerp(1.6, 0.82, n); cielo.color.copy(COL_D.cie).lerp(COL_D.cieN, n); cielo.groundColor.copy(COL_D.sue).lerp(COL_D.sueN, n); rim.intensity = lerp(0.5, 0.12, n); scene.environmentIntensity = lerp(0.45, 0.1, n);
  PARED.color.copy(COL_D.pared).lerp(COL_D.paredN, n);
  LUZ_V.intensity = LUZ_C.intensity = 0; LUZ_C.color.setHex(pa === "P5" ? 0xa9bcff : 0xa6e884); LUZ_V.color.setHex(pa === "P5i" ? 0x9be86e : 0x5ce611);
  if (!n) return;
  if (pa === "P5") { LUZ_V.position.set(0.1, 1.6, 0.16); LUZ_V.intensity = 0.5 * verde; LUZ_C.position.set(0.1, 1.75, 3.6); LUZ_C.intensity = 6.5 * n; }
  else if (pa === "P5i") { LUZ_V.position.set(0, 1.5, 3.2); LUZ_V.intensity = 5.5 * verde; }
  else if (pa === "P5w" || pa === "P5v") { LUZ_V.position.set(0.45, 1.25, 0.5); LUZ_V.intensity = 0.8 * verde; LUZ_C.position.set(0.5, 1.35, 1.9); LUZ_C.intensity = 2.0 * verde; }
  else { LUZ_C.color.setHex(0xe4e4f4); LUZ_C.position.set(MX2 + 0.2, 1.8, 3.7); LUZ_C.intensity = pa === "P5o" ? 7 : 9; LUZ_V.position.set(MX2 - 1.7, 1.2, 1.2); LUZ_V.intensity = 0.9 * verde; rim.intensity = 1.5; }
}
const PLANO_MATE = { P1: 1, P3: 1, P4: 1, Q5: 1, Q5m: 1, Q6: 1, C: 1, PORT: 1 };
let CUERDA_X = 0.25, CUERDA_Y0 = 1.45, CUERDA_Z = 0.65;
{ maxi.poner(poseMaxi(T.off - 0.3, "P5")); const h = manoPos(maxi, 0); CUERDA_X = h.x; CUERDA_Y0 = h.y - 0.13; CUERDA_Z = h.z + 0.035; }
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), VID = VERM === "vid", PORT = VERM && VERM.startsWith("cam:"), pa = PORT ? "PORT" : VID ? "VID" : pl[0]; planoActual = pa;
  const L = PORT || VID ? "tal" : LUGAR(pa), tal = L === "tal";
  const n = ["P5i", "P5w", "P5m", "P5v", "P5o"].includes(pa) ? 1 : pa === "P5" ? eio(sg(t, T.off, T.off + 0.12)) : 0, verde = pa === "P5i" ? 0.9 : pa === "P5" ? late(t, T.off + 0.3) * sg(t, T.off + 0.25, T.off + 0.45) : n ? late(t, T.off + 0.3) : 0;
  luces(L, pa, n, pa === "P5i" ? 1 : n && pa !== "P5" ? 0.72 + 0.28 * verde : verde, t);
  SET.visible = tal; PERSIANA.visible = tal && pa.startsWith("P5"); COC.visible = L === "coc"; MOTOR.visible = L === "mot"; tablet.visible = BANCO_T.visible = L === "tab"; scene.background.setHex(L === "coc" ? 0xe8e3d2 : n > 0.5 ? 0x1b2740 : CEL_C);
  // ---- la cámara ----
  let cam = Array.isArray(pl[2]) ? catmull(pl[2], t) : CAM_0;
  ponerCam(cam, t, true);
  if (PORT) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  if (VID) ponerCam([0, 1.15, 4.9, 0, 1.02, 0, 40], t, true);
  if (window.__cam) ponerCam(window.__cam, t, true);
  camera.updateMatrixWorld(true);
  for (const o of SUELTOS) o.visible = false; for (const k in PALMAS) PALMAS[k].visible = false;
  // ---- el auto, el baúl y el parlante ----
  const gris = pa === "Q6" || pa === "C", abierto = pa === "P5i" ? eio(sg(t, T.abre - 0.04, T.abre + 0.38)) * (1 + 0.03 * Math.sin(Math.PI * sg(t, T.abre + 0.38, T.abre + 0.6))) : ["P5w", "P5v", "Q2", "Q5", "VID"].includes(pa) ? 1 : 0;
  autoW.visible = autoG.visible = false;
  if (tal) {
    const cerrado = !["P5w", "P5v", "Q2", "Q5", "VID"].includes(pa) && !(pa === "P5i" && t > T.abre + 0.12), pr6 = gris ? late(t, T.luz6 + 0.05) * sg(t, T.luz6, T.luz6 + 0.12) : 0;
    ponerAuto({ abierto, gris, mate: n > 0, claro: pa === "P5" ? n : pa === "P5i" ? 1 : gris ? sg(t, T.luz6 - 0.1, T.luz6 + 0.1) : 0 });
    const luz = pa === "Q5" ? 0 : pa === "P5i" ? 0.9 : pa === "P5" ? Math.max(0.12 * (1 - n), 0.95 * verde) : gris ? pr6 : n ? 0.75 + 0.25 * verde : pa === "VID" ? 1 : pa === "Q2" ? 0.7 + 0.3 * late(t, T.q2) : PORT ? 0 : 0.06 + 0.04 * late(t, 0);
    ponerParlante(luz, pa === "P5i" ? 1 - sg(t, T.abre - 0.02, T.abre + 0.12) : cerrado ? 1 : 0, !n);
  }
  for (const p of UW.patentes) p.visible = !PORT;
  // ---- personajes ----
  TODOS.forEach((p, i) => { p.raiz.visible = false; p.brazos.forEach((b, j) => { for (const o of partesBrazo(b)) o.visible = true; b.puno.visible = PUNO_VIS[i][j]; }); });
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.raiz.rotation.set(0, 0, 0); per.poner(pr); } return pr; };
  ponerP(oscar, poseOscar(t, pa)); const pw = ponerP(walter, poseWalter(t, pa)), pm = ponerP(maxi, poseMaxi(t, pa)); ponerP(cunado, poseCunado(t, pa));
  // ---- lo que tienen en la mano ----
  if (PLANO_MATE[pa] && oscar.raiz.visible) { const h = manoPos(oscar, 1), f = V3(0, 0, 1).applyQuaternion(oscar.raiz.quaternion); MATE.visible = true; MATE.position.copy(h).addScaledVector(f, 0.075).add(V3(0, -0.035, 0)); MATE.rotation.set(0.1, oscar.raiz.rotation.y + 0.4, 0); }
  const celEn = (o, per, i, rot, k) => { const h = manoPos(per, i); per.brazos[i].mano.visible = per.brazos[i].puno.visible = false; o.visible = true; o.scale.setScalar(k); o.rotation.set(...rot, "YXZ"); o.position.set(0, 0, 0); const w = objW(o, o.userData.muneca); o.position.copy(h).sub(w); };
  if (["P1", "P3", "P4", "Q1", "PORT"].includes(pa)) celEn(pa === "P3" ? CEL_A : pa === "P4" ? CEL_B : CEL_W, walter, 0, [-0.05, 0.3, -0.08], 1.2);
  if (pa === "Q6") { celEn(CEL_CU, cunado, 0, [-0.05, 0.3, -0.08], 1.2); }
  if (pa === "Q3") celEn(CEL_K, walter, 0, [-0.3, Math.PI + 0.75, 0], 1.2);
  if (pa === "Q5") { const h = objW(walter.brazos[0].mano, V3(0, -0.118, 0.03)); LLAVE.visible = true; LLAVE.position.copy(h).add(V3(0.0, -0.022, 0.012)); LLAVE.rotation.set(0, 0.2, 0.25 * Math.sin((t - T.q5) * 6.5) * Math.exp(-(t - T.q5) * 0.5)); }
  const palma = (k, per, i, dir, frente, esc = 1.05) => { const m = PALMAS[k]; per.brazos[i].mano.visible = false; m.visible = true; m.position.copy(manoPos(per, i)); orientar(m, dir, frente); m.scale.set(i === 0 ? -esc : esc, esc, esc); };
  if (pa === "P5w" || pa === "P5v") palma("wI", walter, 0, V3(1, 0.25, -0.1), V3(0, 0.5, 1));
  if (pa === "P2" && t > T.w5 - 0.02) palma("wI", walter, 0, V3(0.45, 1, 0.1), V3(0.4, 0, 1));
  if (pa === "Q6" && pw?.saluda > 0.3) palma("wI", walter, 0, V3(0.15, 1, 0), V3(0, 0, 1));
  if (pa === "P2") { // el tester: el cuerpo en la izquierda, las dos puntas en la derecha
    const h = manoPos(oscar, 0), q = manoPos(oscar, 1); TESTER.visible = true; TESTER.position.copy(h).add(V3(-0.02, 0.1, 0.085)); TESTER.rotation.set(-0.15, -0.2, 0);
    PUNTAS.forEach((p, i) => { p.visible = true; p.position.copy(q).add(V3((i ? 1 : -1) * 0.022, 0.03, 0.045)); p.rotation.set(0.1, 0, (i ? -1 : 1) * 0.24); const a = objW(p, V3(0, -0.05, 0)), b = objW(TESTER, V3((i ? 1 : -1) * 0.035, -0.12, 0.02)); ponerCable(CABLES[i], [a, a.clone().add(V3(0, -0.13, 0.03)), a.clone().lerp(b, 0.5).add(V3(0, -0.26, 0.06)), b.clone().add(V3(0, -0.07, 0.03)), b]); }); }
  if (pa === "Q1") { const a = manoPos(oscar, 0), b = manoPos(oscar, 1), c = a.clone().add(b).multiplyScalar(0.5); TAB_O.visible = true; TAB_O.position.copy(c).add(V3(0, 0.07, 0.03)); TAB_O.rotation.set(0.95, oscar.raiz.rotation.y + Math.PI, 0, "YXZ"); TAB_O.rotation.x = -0.75; }
  // ---- las piezas ----
  if (pa === "P3" || pa === "P4" || pa === "P5") {
    ponerPieza(BAT_V, FILA.bat);
    const llevar = (o, v, tp, dy) => { const s = t - tp; o.visible = true; if (s >= 0) { ponerPieza(o, v); o.position.y += 0.02 * Math.abs(Math.sin(cl(s / 0.16) * Math.PI)); } else { const c = manoPos(maxi, 0).add(manoPos(maxi, 1)).multiplyScalar(0.5), u = eio(sg(t, tp - 0.2, tp)), ux = u; o.position.set(lerp(c.x, v[0], ux), lerp(c.y + dy, v[1], u), lerp(c.z + 0.06, v[2], u)); o.rotation.set(0, v[3], 0); } };
    if (pa === "P3") llevar(ALT, FILA.alt, T.pone3, 0.06); else { ponerPieza(ALT, FILA.alt); if (pa === "P4") llevar(BUR, FILA.bur, T.pone4, -0.1); else ponerPieza(BUR, FILA.bur); }
  }
  if (pa === "P5m" || pa === "P5o") { ponerPieza(BAT_V, [MX2 - 0.63, 0, 1.15, 0.18]); ponerPieza(ALT, [MX2 - 0.07, 0.19, 1.2, 0.35]); ponerPieza(BUR, [MX2 + 0.52, 0, 1.15, -0.2]); }
  if (pa === "PORT") { const c = manoPos(maxi, 0).add(manoPos(maxi, 1)).multiplyScalar(0.5); BAT_N.visible = true; BAT_N.position.copy(c).add(V3(0, -0.18, 0.05)); BAT_N.rotation.set(0, 0, 0); BAT_N.scale.setScalar(1.3); }
  if (pa === "P2i") { // la batería nueva baja a la bandeja, con las dos manos
    const u = sg(t, T.p2i - 0.05, T.clac), y = 0.5 * (1 - u * u), b = t > T.clac ? 0.02 * Math.exp(-(t - T.clac) * 14) * Math.cos((t - T.clac) * 50) : 0, f = sg(t, T.clac + 0.14, T.clac + 0.32) ** 1.5; BAT_N.visible = true; BAT_N.scale.setScalar(1); BAT_N.position.copy(LUGAR_BAT).add(V3(0, y + b, 0)); BAT_N.rotation.set(0, 0, 0);
    MANO_MX.forEach((m, i) => { // (r1) desde la cámara: los antebrazos entran por abajo y las manos toman los costados
      const s = i ? 1 : -1, W = BAT_N.position.clone().add(V3(s * (0.285 + 0.06 * f), 0.16 + 0.35 * f, 0.22 + 1.3 * f)), H = W.clone().add(V3(i ? 0.02 : -0.12, 0.38, 0.95)); m.visible = ANTE_MX[i].visible = f < 0.98; m.position.copy(W); orientar(m, V3(-s * 0.1, -0.12, -1), V3(-s, -0.25, 0.1)); const k = 1.75; m.scale.set((i ? 1 : -1) * k, k, k); ponerHueso(ANTE_MX[i], W.clone().add(V3(0, 0, -0.03)), H, 0.085); }); }
  // ---- la cuerda de la luz ----
  if (pa === "P5") { const h = manoPos(maxi, 0), y0 = CUERDA_Y0, su = t > T.off + 0.14; CUERDA.visible = true; if (!su) CUERDA.position.set(h.x, h.y - 0.13, h.z + 0.035); else { const e = t - T.off - 0.14; CUERDA.position.set(CUERDA_X + 0.02 * Math.sin(e * 9) * Math.exp(-e * 1.5), y0 + 0.03 * Math.exp(-e * 5) * Math.sin(e * 22), CUERDA_Z); } }
  // ---- Óscar levanta el portón (P5i): solo el brazo, desde la derecha ----
  if (pa === "P5i") { // (r2) tira de la manija y la suelta enseguida: la mano sale del arco del portón (r mayor que su borde) y se va abajo a la derecha
    const th = T_ABIERTO * abierto, sale = eo(sg(t, T.abre + 0.075, T.abre + 0.15)), va = eio(sg(t, T.abre + 0.085, T.abre + 0.27)), c = Math.cos(th), q = Math.sin(th), r = 1.2, A = V3(0.31, 1.95 - r * c + 0.085 * q, -0.098 + r * q + 0.085 * c);
    if (sale > 0) { const a = T_ABIERTO * eio(0.115 / 0.42); A.set(0.31, 1.95 - (1.2 + 0.36 * sale) * Math.cos(a), -0.098 + 1.2 * Math.sin(a) + 0.085 + 0.3 * sale); }
    const W = A.lerp(V3(1.75, 0.25, 1.5), va), S = V3(1.55, 0.95, 1.35).lerp(V3(2.4, 0.2, 1.6), va), E = S.clone().lerp(W, 0.5).add(V3(0.05, -0.16, 0.1)), e = lerp(1, 0, sale); ponerBrazoLibre(BRAZO_O, S, E, W, V3(-0.12, lerp(0.9, c, e), lerp(-0.2, -q, e)), V3(0, lerp(-0.2, -q, e), lerp(-1, -c, e)), 1.35); }
  // ---- la pinza y el celular de Maxi (Q2) ----
  if (pa === "Q2") { CABLE_P.visible = true; PINZA.visible = true; PINZA.scale.setScalar(1.25); PINZA.position.copy(APICE); PINZA.rotation.set(0.05, -0.15, 0.06); celEn(CEL_M, maxi, 0, [-0.08, -0.32, -0.06], 1.15); }
  // ---- pantallas ----
  ponerCelu(L === "cel");
  if (pa === "Q1t") { dibujarOrden(sg(t, T.pidio, T.pidio + 0.2), sg(t, T.falta, T.falta + 0.2), 0.5 - 0.5 * Math.cos((t - T.falta) * 9), pu(sg(t, T.graba - 0.04, T.graba + 0.24))); tablet.updateMatrixWorld(true); const [, H] = tablet.userData.tam; camPantalla(tablet.userData.pivote, V3(0, H / 2 + 0.012, 0.0065), V3(0, 0, 1), H, lerp(0.69, 0.71, sg(t, T.q1t, T.q2)), 40, t); }
  if (pa === "Q3c") dibujarMsj(sg(t, T.enc - 0.02, T.enc + 0.2), sg(t, T.q3b, T.q3b + 0.3), pu(sg(t, T.comp - 0.04, T.comp + 0.24)));
  if (pa === "Q4") dibujarChat(sg(t, T.envia, T.envia + 0.2), en(t, T.esc1, T.nada) || en(t, T.esc2, T.dije) ? 1 : 0, t >= T.dije ? 0.55 + 0.45 * sg(t, T.dije, T.dije + 0.14) : 0);
  if (pa === "Q4b") dibujarElige(pu(sg(t, T.elige - 0.04, T.elige + 0.14)), sg(t, T.conf, T.conf + 0.18));
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false; for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa);
  renderer.render(scene, camera);
}
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const arriba = (g, per, t0, { minY = 270, dx = 0, sobre = 70, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) hablar(GL[g], per, ent(t0 - 0.04), 1, dx, minY, 1860, sobre); };
  const doble = (a, b, per, t0, c, o) => { if (t < t0 + c) arriba(a, per, t0, o); else if (t < (o?.hasta ?? 99)) arriba(b, per, t0 + c + 0.04, o); };
  const guia = (i, x0, y0, w, t0) => { const [x1, y1] = enPantalla(w); ponerGuia(GUIAS[i], x0, y0, x1, y1, eo(sg(t, t0, t0 + 0.2))); };
  const etiqueta = (r, x, y, w, t0) => { if (t < t0) return; guia(0, x, y, w, t0); ponerGlobo(ROT_[r], x, y, ent(t0), null, 3); };
  if (pa === "P1") { if (t < T.o2 - 0.04) hablar(GL.w1b, walter, 1, 1, 130, 250, 1860, 80); else if (t < T.w3 - 0.04) arriba("o2", oscar, T.o2, { dx: -90 }); else arriba("w3", walter, T.w3, { dx: 60 }); }
  if (pa === "P2") { if (t < T.w5 - 0.04) arriba("o4", oscar, T.o4, { dx: -60 }); else arriba("w5", walter, T.w5, { dx: 60 }); }
  if (pa === "P2i") { if (t >= T.clac + 0.06) { guia(0, 540, 1420, LUGAR_BAT.clone().add(V3(-0.05, 0.2, 0.1)), T.clac + 0.06); ponerGlobo(ROT_.bat, 540, 1440, ent(T.clac + 0.06), null, 3); } }
  if (pa === "P3") { arriba("w6b", walter, T.w6, { dx: 130 }); etiqueta("alt", 830, 1440, V3(FILA.alt[0] + 0.16, 0.22, FILA.alt[2] + 0.1), T.pone3 + 0.14); }
  if (pa === "P4") { arriba("w7b", walter, T.w7, { dx: 130 }); etiqueta("bur", 850, 1440, V3(FILA.bur[0] + 0.02, 0.3, FILA.bur[2] + 0.1), T.pone4 + 0.14); }
  if (pa === "P5" && t > T.off + 0.1) doble("m8a", "m8b", maxi, T.m8, CORTE.m8, { dx: 0 });
  if (pa === "P5i" && t >= T.o9 - 0.04) ponerGlobo(GL.o9, 700, 360, ent(T.o9 - 0.04), [1040, 560], 1);
  if (pa === "P5w") arriba("w10", walter, T.w10, { dx: 90, minY: 250 });
  const plata = () => { if (t >= T.rot) ponerGlobo(ROT_.plata, 540, 280, ent(T.rot), null, 3); };
  if (pa === "P5m") plata();
  if (pa === "P5v") { plata(); arriba("w11", walter, T.w11, { dx: 330, minY: 480, sobre: 60 }); }
  if (pa === "P5o") plata();
  if (pa === "Q1") { if (t < T.o13 - 0.04) hablar(GL.w1b, walter, ent(T.w1b - 0.04), 1, 130, 270, 1860, 80); else doble("o13a", "o13b", oscar, T.o13, CORTE.o13, { dx: -90 }); }
  if (pa === "Q2") { doble("m14a", "m14b", maxi, T.m14, CORTE.m14, { dx: 110, minY: 270 }); if (t >= T.visor) { guia(0, 760, 1480, objW(PINZA, V3(0, -0.17, 0.04)), T.visor); ponerGlobo(ROT_.visor, 690, 1510, ent(T.visor), null, 3); } }
  if (pa === "Q5") arriba("w15b", walter, T.w15, { dx: 130 });
  if (pa === "Q5m") { if (t >= T.rotv) ponerGlobo(ROT_.cobrado, 540, 280, ent(T.rotv), null, 3); arriba("o16", oscar, T.o16, { dx: 0, minY: 440, sobre: 74 }); }
  if (pa === "Q6") { if (t < T.o2b - 0.04) hablar(GL.w1b, cunado, ent(T.c17 - 0.04), 1, 130, 270, 1860, 80); else if (t < T.atras + 0.02) arriba("o2", oscar, T.o2b, { dx: -90 }); else if (t >= T.c18 - 0.04) arriba("w3", cunado, T.c18, { dx: 30, hasta: T.luz6 });
    if (t >= T.c17 + 0.1 && t < T.asoma) etiqueta("cun", 300, 1480, W3(WAL_0, 0.78).add(V3(0.02, 0, 0.2)), T.c17 + 0.1); }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)) : null; return { plano: planoActual, avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi), cunado: cab(cunado), dibujos: renderer.info.render.calls }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
