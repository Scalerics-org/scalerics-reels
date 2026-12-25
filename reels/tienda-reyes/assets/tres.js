// Capa 3D de tienda-reyes (Three.js r170 local). Base: reels/tienda-cambio (el local de Casa Pao, Paola, Mica, tarjetas pegadas a la
// cámara, regla de burbujas, cámara por planos). Lo nuevo: la duna de noche, los tres Reyes (crearRey) y el camello (crearCamello).
// renderAt(t) es una función pura del tiempo: nada de rAF, Date.now ni azar sin semilla. Se arma con ./mk.sh desde partes/src/.
//   LOCAL (origen, piso y = 0): mostrador a lo largo de z, Paola detrás (x < 0), puerta a la calle al fondo (z = -4,9)
//   DUNA (x = 60): Melchor adelante a la izquierda, Gaspar y Baltasar atrás a la derecha, el camello entre los dos planos
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, DEFECTO, PIEL, MARCA, CARA, BRAZOS, pegarACamara, crearCelular, crearTablet, crearReloj } from "./personajes.js";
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
const r2 = (n) => Math.round(n * 100) / 100;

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
scene.background = new THREE.Color(0x16243d);
const camera = new THREE.PerspectiveCamera(50, 1080 / 1920, 0.02, 160);
camera.layers.enable(1);
scene.add(camera);
scene.environment = null;

// ---------- paleta y materiales ----------
const C = { navy: 0x0b1220, navy2: 0x16243d, navy3: 0x1f3254, edge: 0x2c4268, cr: 0xefeee5, cr2: 0xd9d7c9, cr3: 0xb4b2a3, g: 0x5ce611, gd: 0x3fa60a, red: 0xc7655b, kraft: 0xc9a46b, madera: 0xd7b98a, gris: 0xc9ccd2, celeste: 0xb9cde0, toldo: 0x365f28, hoja: 0x4f7a3a };
const mat = (color, rough = 0.6, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, ...extra });
const M = {
  navy: mat(C.navy, 0.5), navy2: mat(C.navy2, 0.7), navy3: mat(C.navy3, 0.6), edge: mat(C.edge, 0.6),
  cr: mat(C.cr, 0.6), cr2: mat(C.cr2, 0.7), cr3: mat(C.cr3, 0.6), g: mat(C.g, 0.5), gd: mat(C.gd, 0.5), red: mat(C.red, 0.55),
  kraft: mat(C.kraft, 0.85), madera: mat(C.madera, 0.75), gris: mat(C.gris, 0.35, { metalness: 0.3 }), goma: mat(0x23262c, 0.8),
  vidrio: new THREE.MeshBasicMaterial({ color: 0xcfe2f2, transparent: true, opacity: 0.1, depthWrite: false }),
  vidrioAuto: new THREE.MeshPhysicalMaterial({ color: 0x8fb4d6, roughness: 0.08, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide }),
  toldo: mat(C.toldo, 0.8), hoja: mat(C.hoja, 0.8), asfalto: mat(0x60646c, 0.95),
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
const MONO = (w, s) => `${w} ${s}px "JetBrains Mono", "DejaVu Sans Mono", monospace`;

// =====================================================================================================
// LOS REYES (crearRey): el cuerpo de crearPersonaje + túnica, capa, corona, melena y barba con volumen
// =====================================================================================================
const RC = 0.3, CCY = RC * 0.92;   // radio y centro del cráneo (los de personajes.js), en el espacio de la cabeza
const suave = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
// una superficie de grilla (nu × nv) desde una función (u, v) -> [x, y, z, tono]
function grilla(nu, nv, f, color, { cerrada = false, rough = 0.85, lado = THREE.DoubleSide } = {}) {
  const pos = [], col = [], idx = [], c0 = new THREE.Color(color), c = new THREE.Color();
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const [x, y, z, k = 1] = f(i / nu, j / nv); pos.push(x, y, z); c.copy(c0).multiplyScalar(k); col.push(c.r, c.g, c.b); }
  const N = nu + 1; for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * N + i; idx.push(a, a + N, a + 1, a + 1, a + N, a + N + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
  if (cerrada) { const n = g.attributes.normal; for (let j = 0; j <= nv; j++) { const a = j * N, b = a + nu; const v = V3(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z); } }
  return new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: rough, side: lado }));
}
// un tubo de radio variable por una curva: pts [x, y, z], radios (en los mismos puntos), aplasta = [ancho, alto]
function tuboVar(pts, radios, color, { nu = 48, nv = 20, aplasta = [1, 1], pelo = 0, rough = 0.8, tapa = true } = {}) {
  const cu = new THREE.CatmullRomCurve3(pts.map((p) => V3(...p))), fr = cu.computeFrenetFrames(nu, false);
  const rad = (u) => { const x = u * (radios.length - 1), i = Math.min(radios.length - 2, Math.floor(x)), f = suave(x - i); return lerp(radios[i], radios[i + 1], f); };
  const lat = V3(1, 0, 0);
  return grilla(nv, nu, (a, u) => {
    const p = cu.getPoint(u), T0 = fr.tangents[Math.round(u * nu)], s = lat.clone().addScaledVector(T0, -lat.dot(T0)).normalize(), n = V3().crossVectors(T0, s);
    let r = rad(u); if (tapa) r *= Math.sqrt(cl(Math.min(u / 0.05, (1 - u) / 0.05), 0.0004, 1));
    const an = a * Math.PI * 2, w = pelo ? Math.sin(an * 7 + u * 26 + Math.sin(u * 40) * 1.4) * 0.5 + Math.sin(an * 13 - u * 17) * 0.5 : 0; r *= 1 + pelo * w;
    p.addScaledVector(s, Math.cos(an) * r * aplasta[0]).addScaledVector(n, Math.sin(an) * r * aplasta[1]);
    return [p.x, p.y, p.z, 1 + pelo * 2.2 * w];
  }, color, { cerrada: true, rough });
}
const rCraneo = (y) => RC * Math.sqrt(Math.max(0, 1 - ((y - CCY) / (RC * 0.97)) ** 2));
// el pelo como cáscara con volumen: del borde de arriba yT(az) al de abajo yB(az), con mechones (surcos y vetas)
function pelambre({ az0, az1, yT, yB, grueso, rPunta, caida = 0.15, color, surco = 0.03, frec = 17, onda = 3, nu = 110, nv = 34, veta = 0.3, fondo = 0.55 }) {
  const f = (u, v, empuje = 0) => {
    const az = lerp(az0, az1, u), a = Math.abs(az), y0 = yT(az), y1 = yB(az), y = lerp(y0, y1, v);
    const yq = CCY - caida;   // debajo de acá el pelo deja de seguir el cráneo y cae
    const rb = y > yq ? rCraneo(y) : lerp(rCraneo(yq), rPunta(az), suave((yq - y) / Math.max(0.03, yq - y1)));
    const lad = Math.min(1, Math.min(u, 1 - u) / 0.05);
    let th = grueso(az) * Math.pow(cl(v / 0.22), 0.55) * Math.sqrt(lad);
    const ph = az * frec + onda * Math.sin(v * 5 + az * 2.3) + Math.sin(v * 9 + az * 5) * 0.5, s = Math.sin(ph) * 0.6 + Math.sin(ph * 2.1 + 1.3) * 0.4;
    const cierre = v > 0.86 ? 1 - (1 - fondo) * suave((v - 0.86) / 0.14) : 1;
    const r = (rb + th + surco * s * cl(v / 0.12) * lad * (0.4 + 0.6 * v)) * cierre;
    const punta = v > 0.7 ? 0.035 * suave((v - 0.7) / 0.3) * (0.5 + 0.5 * Math.sin(az * frec * 0.5 + 0.8)) : 0;
    const baja = suave((yq - y) / 0.3);
    return [Math.sin(az) * r, y - punta, Math.cos(az) * r * 0.96 + empuje * baja, 1 + veta * s * 0.6 - 0.12 * v];
  };
  const m = grilla(nu, nv, (u, v) => f(u, v), color, { rough: 0.92 });
  // morph: la barba se despega del pecho cuando la cabeza baja
  const g = m.geometry, pos = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const [x, y, z] = f(i / nu, j / nv, 0.14); pos.push(x, y, z); }
  g.morphAttributes.position = [new THREE.Float32BufferAttribute(pos, 3)]; m.updateMorphTargets(); m.morphTargetInfluences = [0];
  return m;
}
const ORO = new THREE.MeshPhysicalMaterial({ color: 0xdcab48, roughness: 0.3, metalness: 0.12, clearcoat: 0.4, clearcoatRoughness: 0.3, side: THREE.DoubleSide });
const GEMA = new THREE.MeshPhysicalMaterial({ color: 0x5ce611, roughness: 0.12, clearcoat: 1, emissive: 0x1d5203, emissiveIntensity: 0.5 });
// la corona: aro con cinco puntas (una al frente), bolitas en las puntas y piedras verdes en el aro
function crearCoronaRey() {
  const g = new THREE.Group(), n = 5, Rb = 0.281, Rt = 0.306, H0 = 0.075, H1 = 0.1, E = 0.012;
  const alto = (a) => { const f = (((a / (Math.PI * 2)) * n) % 1 + 1) % 1, d = Math.abs(f - 0.5) * 2; return H0 + H1 * Math.pow(d, 1.25); };
  const rA = (y) => lerp(Rb, Rt, y / (H0 + H1));
  const cara = (off) => grilla(160, 10, (u, v) => { const a = u * Math.PI * 2, y = v * alto(a), r = rA(y) + off; return [Math.sin(a) * r, y, Math.cos(a) * r]; }, 0xffffff);
  const canto = grilla(160, 2, (u, v) => { const a = u * Math.PI * 2, y = alto(a), r = rA(y) - E + v * E; return [Math.sin(a) * r, y, Math.cos(a) * r]; }, 0xffffff);
  for (const m of [cara(0), cara(-E), canto]) { m.material = ORO; g.add(m); }
  for (const [y, r] of [[0.008, 0.014], [H0 * 0.86, 0.009]]) { const t = mesh(new THREE.TorusGeometry(rA(y) + 0.003, r, 10, 60), ORO, 0, y, 0); t.rotation.x = Math.PI / 2; g.add(t); }
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, y = H0 + H1; g.add(mesh(new THREE.SphereGeometry(0.021, 18, 14), ORO, Math.sin(a) * rA(y), y + 0.012, Math.cos(a) * rA(y)));
    for (const [da, yy, s] of [[0, 0.04, 1], [Math.PI / n, 0.04, 0.62]]) { const b = a + da, r = rA(yy) + 0.004, m = mesh(new THREE.SphereGeometry(0.021, 20, 14), GEMA, Math.sin(b) * r, yy, Math.cos(b) * r); m.scale.set(s, s * 1.15, 0.55); m.rotation.y = b; g.add(m); }
  }
  return g;
}
const TELA = (c) => new THREE.Color(c);
function crearRey(cfg) {
  const k = cfg.rey;
  const per = crearPersonaje({ ...DEFECTO, mangas: "largas", cuello: null, cuelloBotones: false, dedos: true, parpadeoCada: 999, parpadeosExtra: [], labioContorno: true, bocaEl: -0.44, mejillasBajas: false,
    pantalon: k.tunica, camisa: k.tunica, zapatos: 0x5a3b28, panza: 1.0, peinado: "ninguno", ...cfg });
  const esc = per.raiz.children[0], { cabeza, cuerpo } = per;
  // ---- corona ----
  const cor = crearCoronaRey(); cor.position.set(0, CCY + 0.158, -0.014); cor.rotation.x = -0.13; cabeza.add(cor);
  // ---- pelo: el casquete (tapa la coronilla dentro de la corona) y la melena de atrás ----
  const pm = mat(k.pelo, 0.92);
  { const cap = mesh(new THREE.SphereGeometry(1, 40, 18, 0, Math.PI * 2, 0, Math.PI * 0.42), pm, 0, CCY + 0.004, -0.012, 1); cap.scale.set(RC * 1.05, RC * 1.04, RC * 1.04); cap.rotation.x = -0.2; cabeza.add(cap); }
  for (const s of [-1, 1]) for (const [az, el, sx, sy, rz] of [[0.2, 0.62, 0.075, 0.035, -0.25], [0.52, 0.55, 0.075, 0.04, -0.5], [0.85, 0.42, 0.07, 0.045, -0.8]]) {   // el nacimiento del pelo, debajo del aro
    const m = mesh(new THREE.SphereGeometry(1, 18, 12), pm); m.scale.set(sx, sy, 0.028); const r = RC * 1.02; m.position.set(Math.sin(s * az) * Math.cos(el) * r, CCY + Math.sin(el) * r * 0.97, Math.cos(az) * Math.cos(el) * r * 0.95); m.lookAt(m.position.clone().multiplyScalar(2).setY(m.position.y * 2 - CCY)); m.rotateZ(s * rz); cabeza.add(m); }
  const Lm = k.melena ?? 0.2;
  const mel = pelambre({ az0: 1.12, az1: Math.PI * 2 - 1.12, yT: () => CCY + 0.17, yB: (az) => { const d = Math.abs(az - Math.PI); return CCY - Lm - 0.05 * Math.cos(d); }, grueso: (az) => 0.035 + 0.012 * Math.cos(az - Math.PI), rPunta: () => (Lm > 0.25 ? 0.25 : 0.24), caida: 0.05, color: k.pelo, surco: 0.012, frec: 13, onda: 2.2, veta: k.veta, fondo: 0.8 });
  cabeza.add(mel);
  // ---- barba: el borde de arriba deja libre la boca y sube por la mandíbula hasta la oreja ----
  const L = k.barba, G0 = k.grueso ?? 0.045;
  const yT = (az) => { const a = Math.abs(az); return CCY - 0.2 + 0.109 * Math.pow(suave(a / 0.6), 1.25) + 0.12 * suave((a - 0.62) / 0.75); };
  const yB = (az) => { const c = Math.pow(Math.cos(cl(Math.abs(az) / 1.45) * Math.PI / 2), k.filo ?? 1.1); return lerp(CCY - 0.15, CCY - 0.3 - L, c); };
  const bar = pelambre({ az0: -1.42, az1: 1.42, yT, yB, grueso: (az) => G0 * (0.55 + 0.45 * Math.cos(az)), rPunta: (az) => lerp(0.17, k.rPunta ?? 0.225, Math.cos(az) ** 2), color: k.colorBarba ?? k.pelo, surco: k.surco ?? 0.013, frec: k.frec ?? 16, onda: k.onda ?? 2.6, veta: k.veta, fondo: 0.5 });
  cabeza.add(bar);
  // ---- bigote: dos mechones que nacen debajo de la nariz y caen por los costados de la boca ----
  const enC = (az, el, r) => { const q = RC * r; return [Math.sin(az) * Math.cos(el) * q, CCY + Math.sin(el) * q * 0.97, Math.cos(az) * Math.cos(el) * q * 0.95]; };
  const bg = k.bigote ?? 1;
  for (const s of [-1, 1]) {
    const m = tuboVar([enC(s * 0.0, -0.285, 1.03), enC(s * 0.16, -0.27, 1.06), enC(s * 0.34, -0.33, 1.055), enC(s * 0.46, -0.48, 1.035), enC(s * 0.5, -0.62, 1.03)], [0.016 * bg, 0.026 * bg, 0.027 * bg, 0.02 * bg, 0.006], k.colorBarba ?? k.pelo, { nu: 40, nv: 16, aplasta: [1, 1], pelo: 0.07, rough: 0.92 });
    cabeza.add(m);
  }
  // ---- túnica hasta el piso, cinturón y capa ----
  const HP = per.CADERA;
  const tun = grilla(72, 12, (u, v) => { const a = u * Math.PI * 2, y = lerp(HP + 0.1, 0.015, v), pl = Math.sin(a * 9) * 0.012 * v + Math.sin(a * 5 + 1) * 0.01 * v, r = lerp(0.232, 0.315, Math.pow(v, 0.8)) + pl; return [Math.sin(a) * r, y, Math.cos(a) * r * 0.9, 1 + pl * 9]; }, k.tunica, { cerrada: true });
  esc.add(tun);
  { const b = mesh(new THREE.TorusGeometry(0.243, 0.02, 10, 44), mat(k.faja, 0.6), 0, 0.085, 0); b.rotation.x = Math.PI / 2; b.scale.set(1, 0.88, 1.2); cuerpo.add(b); }
  for (const z of [0]) { const t = mesh(rbox(0.05, 0.05, 0.02, 0.01), ORO, 0, 0.085, 0.232 + z); cuerpo.add(t); }
  // la capa: nace en el cuello, tapa los hombros y se abre hacia abajo; el borde de otro color. `vuelo` 0..1 la levanta atrás
  const capaG = new THREE.Group(); esc.add(capaG);
  const abre = (v) => lerp(0.5, 1.72, suave(v / 0.42));   // ángulo (desde el frente) donde empieza la tela
  const fc = (vuelo, t, off = 0) => (u, v) => {
    const a0 = abre(v), a = lerp(a0, Math.PI * 2 - a0, u), yh = lerp(HP + 0.515, 0.05, v);
    const rh = v < 0.16 ? lerp(0.115, 0.318, Math.pow(Math.sin((v / 0.16) * Math.PI / 2), 0.8)) : lerp(0.318, 0.42, (v - 0.16) / 0.84);
    const pl = (Math.sin(a * 8) * 0.016 + Math.sin(a * 13 + 0.7) * 0.007) * suave((v - 0.12) / 0.5);
    const y2 = v < 0.16 ? lerp(HP + 0.55, HP + 0.43, 1 - Math.cos((v / 0.16) * Math.PI / 2)) : lerp(HP + 0.43, 0.05, (v - 0.16) / 0.84);
    const atras = Math.max(0, -Math.cos(a)), w = vuelo * v * v;
    const r = rh + pl + off;
    const ond = Math.sin(t * 11 + v * 6 + a * 2) * 0.05 * w;
    return [Math.sin(a) * r * (1 + 0.05 * w), y2 + (0.62 * w * atras) + ond, Math.cos(a) * r * 0.95 - 0.75 * w * atras - 0.02, 1 + pl * 9];
  };
  const NU = 72, NV = 22, NB = 84;
  const tela = grilla(NU, NV, fc(0, 0), k.capa, { rough: 0.8 }); capaG.add(tela);
  // el borde: una cinta que recorre el frente izquierdo, el ruedo y el frente derecho
  const bordeF = (F0) => (u, v) => { let p; const w = 0.03; if (u < 0.36) p = F0(lerp(0, w, v), u / 0.36); else if (u > 0.64) p = F0(1 - lerp(0, w, v), (1 - u) / 0.36); else p = F0((u - 0.36) / 0.28, 1 - lerp(0, 0.05, v)); return [p[0], p[1], p[2]]; };
  const borde = grilla(NB * 2, 1, bordeF(fc(0, 0, 0.006)), k.borde, { rough: 0.6 }); capaG.add(borde);
  { const b2 = grilla(NB * 2, 1, bordeF(fc(0, 0, -0.006)), k.borde, { rough: 0.6 }); b2.userData.off = -0.006; capaG.add(b2); borde.userData.otro = b2; }
  // el cuello de la capa (piel) y el broche
  const cue = mesh(new THREE.TorusGeometry(0.135, 0.04, 12, 40), mat(k.cuello, 0.95), 0, 0.5, -0.005); cue.rotation.x = Math.PI / 2 - 0.12; cue.scale.set(1.08, 0.98, 0.8); cuerpo.add(cue);
  const rehacer = (m, nu, nv, f) => { const p = m.geometry.attributes.position; let i = 0; for (let j = 0; j <= nv; j++) for (let q = 0; q <= nu; q++) { const [x, y, z] = f(q / nu, j / nv); p.setXYZ(i++, x, y, z); } p.needsUpdate = true; m.geometry.computeVertexNormals(); };
  let claveC = "0";
  const poner0 = per.poner;
  per.poner = (p) => {
    const q = poner0(p);
    const as = Math.max(0, q.cabeza.asiente + (q.inclina ?? 0) * 0.3); bar.morphTargetInfluences[0] = cl(as / 0.4, 0, 1.4); mel.morphTargetInfluences[0] = 0;
    const vu = p.vuelo ?? 0, cv = vu > 0.01 ? `${vu.toFixed(3)}|${(p.t ?? 0).toFixed(3)}` : "0";
    if (cv !== claveC) { claveC = cv; rehacer(tela, NU, NV, fc(vu, p.t ?? 0)); rehacer(borde, NB * 2, 1, bordeF(fc(vu, p.t ?? 0, 0.006))); rehacer(borde.userData.otro, NB * 2, 1, bordeF(fc(vu, p.t ?? 0, -0.006))); }
    capaG.rotation.set((q.inclina ?? 0) * 0.35, 0, Math.sin((p.t ?? 0) * 0.8) * 0.006); return q;
  };
  per.corona = cor; per.capa = capaG; per.barbaM = bar;
  // las piernas no se ven debajo de la túnica
  per.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; } });
  per.poner({});
  return per;
}
const REYES = {
  melchor: { nombre: "Melchor", piel: PIEL.clara, pelo: 0xf0eee6, cejasColor: 0xe4e1d6, cejaGruesa: true, nariz: 0.056, mejillas: 0xe58f80, labios: 0xb5605a, alto: 1.02,
    rey: { pelo: 0xefede4, tunica: 0x2f4a78, faja: MARCA.g, capa: MARCA.cr, borde: MARCA.gd, cuello: 0xfbfaf4, barba: 0.24, grueso: 0.05, melena: 0.24, veta: 0.2, frec: 13, surco: 0.014, rPunta: 0.235 } },
  gaspar: { nombre: "Gaspar", piel: PIEL.media, pelo: 0x6b4226, cejasColor: 0x4f2f1a, cejaGruesa: true, nariz: 0.06, mejillas: 0xd07f68, labios: 0xa0524a, alto: 1.05,
    rey: { pelo: 0x74482a, tunica: MARCA.cr2, faja: MARCA.navy3, capa: 0x2c4570, borde: MARCA.cr, cuello: MARCA.cr, barba: 0.1, grueso: 0.048, melena: 0.24, veta: 0.38, frec: 16, surco: 0.014, filo: 0.9, rPunta: 0.215 } },
  baltasar: { nombre: "Baltasar", piel: PIEL.morena, pelo: 0x1d1716, cejasColor: 0x17110f, cejaGruesa: true, nariz: 0.06, mejillas: 0x9c5a42, labios: 0x8a4a44, alto: 1.08,
    rey: { pelo: 0x241c1a, tunica: 0x223f6e, faja: 0xc79a3e, capa: 0x2c5f2b, borde: MARCA.cr, cuello: MARCA.cr, barba: 0.0, grueso: 0.022, melena: 0.21, veta: 0.55, frec: 24, surco: 0.006, onda: 1.4, filo: 0.6, rPunta: 0.17, bigote: 0.62 } },
};

// =====================================================================================================
// EL CAMELLO: cabeza y cuello (y, solo en la duna, el lomo con la joroba). La cabeza mira a +z; el origen es la nuca.
// =====================================================================================================
function crearCamello({ lomo = true } = {}) {
  const PELAJE = 0xc79a62, CLARO = 0xe0bf8d, OSC = 0x8a5e34, osc = mat(0x3a2418, 0.7);
  const raiz = new THREE.Group(), cab = new THREE.Group(); raiz.add(cab);
  // un sólido por secciones a lo largo de z: [z, y, ancho, arriba, abajo]
  const solido = (S, color, { nu = 40, nv = 60, tono = () => 1 } = {}) => {
    const cu = [1, 2, 3, 4].map((k) => new THREE.SplineCurve(S.map((s) => new THREE.Vector2(s[0], s[k])))), nS = S.length - 1;
    const en2 = (k, v) => cu[k - 1].getPoint(v).y, z0 = (v) => cu[0].getPoint(v).x;
    return grilla(nu, nv, (u, v) => {
      const a = u * Math.PI * 2, y = en2(1, v), w = en2(2, v), hu = en2(3, v), hd = en2(4, v), c = Math.cos(a), s = Math.sin(a);
      const q = (x) => Math.sign(x) * Math.pow(Math.abs(x), 0.88), X = q(c) * w, Y = y + q(s) * (s > 0 ? hu : hd);
      return [X, Y, z0(v), tono(X, Y, z0(v))];
    }, color, { cerrada: true, rough: 0.9 });
  };
  const SC = [[-0.13, 0.03, 0.0002, 0.0002, 0.0002], [-0.12, 0.03, 0.055, 0.05, 0.05], [-0.06, 0.035, 0.1, 0.088, 0.09], [0.03, 0.04, 0.122, 0.1, 0.13], [0.12, 0.028, 0.108, 0.088, 0.112], [0.21, 0.0, 0.08, 0.068, 0.062], [0.3, -0.024, 0.07, 0.056, 0.035], [0.38, -0.036, 0.082, 0.056, 0.036], [0.45, -0.052, 0.086, 0.054, 0.042], [0.51, -0.07, 0.07, 0.044, 0.042], [0.54, -0.082, 0.035, 0.024, 0.026], [0.545, -0.084, 0.0002, 0.0002, 0.0002]];
  const claro = new THREE.Color(CLARO).r / new THREE.Color(PELAJE).r;
  cab.add(solido(SC, PELAJE, { tono: (x, y, z) => lerp(1, claro, suave((z - 0.26) / 0.2)) - 0.1 * suave((0.0 - z) / 0.1) }));
  const cl2 = mat(CLARO, 0.9), pj = mat(PELAJE, 0.9), po = mat(OSC, 0.95);
  // el labio de arriba partido: dos lóbulos que cuelgan, con el surco en el medio
  for (const s of [-1, 1]) { const m = mesh(new THREE.SphereGeometry(1, 26, 18), cl2, s * 0.037, -0.103, 0.478); m.scale.set(0.042, 0.05, 0.056); m.rotation.set(0.25, s * 0.2, s * 0.16); cab.add(m); }
  // los agujeros de la nariz: dos rajas inclinadas con su reborde
  for (const s of [-1, 1]) { const g = new THREE.Group(); g.position.set(s * 0.036, -0.034, 0.522); g.rotation.set(-0.62, s * 0.5, s * -0.75); cab.add(g);
    const b = mesh(new THREE.SphereGeometry(1, 20, 14), cl2); b.scale.set(0.034, 0.019, 0.014); g.add(b); const h = mesh(new THREE.SphereGeometry(1, 20, 14), osc, 0, 0.0, 0.009); h.scale.set(0.024, 0.0085, 0.008); g.add(h); }
  // la mandíbula (mastica de costado)
  const mand = new THREE.Group(); mand.position.set(0, -0.046, 0.04); cab.add(mand);
  mand.add(solido([[-0.05, 0.0, 0.0002, 0.0002, 0.0002], [-0.02, -0.0, 0.07, 0.03, 0.05], [0.1, -0.02, 0.08, 0.04, 0.056], [0.25, -0.052, 0.054, 0.025, 0.035], [0.36, -0.068, 0.056, 0.024, 0.034], [0.41, -0.078, 0.054, 0.024, 0.036], [0.445, -0.082, 0.03, 0.016, 0.022], [0.45, -0.083, 0.0002, 0.0002, 0.0002]], CLARO, { nu: 30, nv: 40 }));
  { const m = mesh(new THREE.SphereGeometry(1, 20, 12), osc, 0, -0.036, 0.26); m.scale.set(0.044, 0.02, 0.13); mand.add(m); }   // el interior oscuro: se lee la línea de la boca
  for (let i = 0; i < 7; i++) { const s = (i - 3) / 3, m = mesh(new THREE.ConeGeometry(0.013, 0.07, 8), po, s * 0.035, -0.115 - 0.012 * (1 - s * s), 0.33 - 0.03 * Math.abs(s)); m.rotation.set(Math.PI - 0.25, 0, s * 0.3); mand.add(m); }   // la barbita
  // orejas chicas y redondeadas, para atrás
  const orejas = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(s * 0.098, 0.1, -0.05); g.rotation.set(-0.35, s * 0.5, s * -0.72); cab.add(g);
    const o = mesh(new THREE.SphereGeometry(1, 20, 16), pj, 0, 0.04, 0); o.scale.set(0.032, 0.058, 0.02); g.add(o); const i = mesh(new THREE.SphereGeometry(1, 18, 14), mat(0xa8754a, 0.95), 0, 0.042, 0.011); i.scale.set(0.02, 0.042, 0.012); g.add(i); return g; });
  // el copete de lana en la cabeza
  semilla = 41;
  for (let i = 0; i < 34; i++) { const a = az() * Math.PI * 2, r = Math.sqrt(az()) * 0.085, x = Math.cos(a) * r, z = -0.035 + Math.sin(a) * r * 0.95, m = mesh(new THREE.SphereGeometry(1, 10, 8), po, x, 0.125 - r * r * 4.2 + az() * 0.014, z); const e = 0.024 + az() * 0.014; m.scale.set(e, e * 1.15, e); cab.add(m); }
  // ojos grandes, de párpado pesado y pestañas largas
  const ojos = [-1, 1].map((s) => {
    const g = new THREE.Group(); g.position.set(s * 0.086, 0.062, 0.118); g.rotation.set(-0.06, s * 0.62, 0); cab.add(g);
    const arco = mesh(new THREE.SphereGeometry(1, 28, 20), pj, 0, 0.018, -0.02); arco.scale.set(0.066, 0.062, 0.05); g.add(arco);   // la ceja abultada
    const b = mesh(new THREE.SphereGeometry(0.046, 28, 20), mat(0xffffff, 0.2)); g.add(b);
    const pup = new THREE.Group(); g.add(pup); const iris = mesh(new THREE.SphereGeometry(1, 24, 18), mat(0x2a1710, 0.12), 0, 0, 0.021); iris.scale.set(0.036, 0.038, 0.027); pup.add(iris);
    const br = mesh(new THREE.SphereGeometry(0.0085, 12, 10), new THREE.MeshBasicMaterial({ color: 0xffffff }), 0.011, 0.013, 0.045); pup.add(br);
    const lid = new THREE.Group(); g.add(lid); const pa = mesh(new THREE.SphereGeometry(0.0525, 32, 18, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xb0824d, 0.9)); lid.add(pa);
    const pes = mat(0x20140d, 0.6); const del = mesh(new THREE.TorusGeometry(0.0525, 0.0055, 8, 30, Math.PI), pes); del.rotation.x = Math.PI / 2; lid.add(del);
    for (let i = 0; i < 7; i++) { const an = lerp(0.35, Math.PI - 0.35, i / 6); if (Math.cos(an) * s < -0.35) continue; const m = mesh(new THREE.ConeGeometry(0.0055, 0.042, 6), pes); const d = V3(Math.cos(an) * 0.9, -0.32, Math.sin(an)).normalize(); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d); m.position.set(Math.cos(an) * 0.052, 0, Math.sin(an) * 0.052).addScaledVector(d, 0.018); lid.add(m); }
    const low = mesh(new THREE.SphereGeometry(0.05, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xd3a970, 0.9)); low.rotation.x = Math.PI + 0.62; g.add(low);
    return { s, g, b, pup, lid };
  });
  // la cabezada navy con borlas verdes: aro del hocico, aro de la frente, tiras de los cachetes
  const nv = mat(MARCA.navy3, 0.55), ve = mat(C.g, 0.6);
  const aroEn = (z, k2, r, incl = 0) => { const cu = [1, 2, 3, 4].map((k) => new THREE.SplineCurve(SC.map((s) => new THREE.Vector2(s[0], s[k])))); const vz = (z0) => { let a = 0, b = 1; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (cu[0].getPoint(m).x < z0) a = m; else b = m; } return a; }; const pts = [];
    for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2, s = Math.sin(a), v = vz(z - incl * s), q = (x) => Math.sign(x) * Math.pow(Math.abs(x), 0.88), y = cu[0].getPoint(v).y, w = cu[1].getPoint(v).y; pts.push(V3(q(Math.cos(a)) * w * k2, y + q(s) * (s > 0 ? cu[2].getPoint(v).y : cu[3].getPoint(v).y + 0.045) * k2, z - incl * s)); }
    return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 80, r, 8, true), nv); };
  cab.add(aroEn(0.29, 1.07, 0.0115));
  for (const s of [-1, 1]) {
    cab.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(s * 0.078, -0.035, 0.29), V3(s * 0.104, -0.03, 0.18), V3(s * 0.13, -0.015, 0.06), V3(s * 0.118, 0.045, -0.055), V3(s * 0.07, 0.118, -0.095), V3(0, 0.137, -0.1)]), 40, 0.0105, 8), nv));
    const d = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.014, 20).rotateZ(Math.PI / 2), ve, s * 0.082, -0.035, 0.29); cab.add(d);
    const bo = new THREE.Group(); bo.position.set(s * 0.124, -0.02, 0.075); cab.add(bo); bo.add(mesh(new THREE.SphereGeometry(0.019, 16, 12), ve, s * 0.012, -0.02, 0));
    const fl = mesh(new THREE.ConeGeometry(0.027, 0.085, 16, 1), ve, s * 0.012, -0.075, 0); bo.add(fl); bo.userData.borla = 1; ojos[s < 0 ? 0 : 1].borla = bo;
  }
  // el cuello en curva, con la lana más oscura por delante y por detrás
  const cuello = new THREE.Group(); raiz.add(cuello);
  cuello.add(tuboVar([[0, 0.055, -0.045], [0, -0.14, -0.12], [0, -0.42, -0.17], [0, -0.72, -0.15], [0, -1.02, -0.26], [0, -1.22, -0.55]], [0.08, 0.104, 0.112, 0.135, 0.17, 0.24], PELAJE, { nu: 60, nv: 30, pelo: 0.022, rough: 0.95 }));
  semilla = 77; const lana = mat(0xb08350, 0.98);
  for (let i = 0; i < 70; i++) { const u = i / 69, y = lerp(-0.16, -1.0, u), zc = [-0.12, -0.165, -0.17, -0.155, -0.175, -0.25], q = u * 4.99, j = Math.floor(q), z = lerp(zc[j], zc[Math.min(5, j + 1)], q - j) + lerp(0.098, 0.15, u), x = (az() - 0.5) * lerp(0.07, 0.15, u), e = lerp(0.019, 0.034, u); const m = mesh(new THREE.SphereGeometry(1, 14, 12), lana, x, y, z - x * x * 4 - e * 0.35); m.scale.set(e * 1.25, e * 4.2, e * 0.72); m.rotation.set(-0.32, 0, (az() - 0.5) * 0.5); cuello.add(m); }
  // el lomo y la joroba, con la manta navy y verde (solo en la duna, atrás)
  if (lomo) {
    const cu = new THREE.Group(); cu.position.set(0, -1.15, -1.15); raiz.add(cu);
    const c1 = mesh(new THREE.SphereGeometry(1, 40, 28), pj); c1.scale.set(0.42, 0.42, 0.82); cu.add(c1);
    const jo = grilla(40, 24, (u, v) => { const a = u * Math.PI * 2, r = Math.cos(v * Math.PI / 2) ** 0.8, p = Math.sin(a * 11 + v * 7) * 0.008; return [Math.cos(a) * r * 0.27 + p, 0.28 + 0.62 * Math.sin(v * Math.PI / 2), Math.sin(a) * r * 0.42 + p, 1 - 0.25 * v]; }, PELAJE, { cerrada: true, rough: 0.95 }); cu.add(jo);
    const man = grilla(40, 10, (u, v) => { const a = lerp(-1.75, 1.75, u); return [Math.sin(a) * 0.45, Math.cos(a) * 0.45 - 0.0, lerp(-0.42, 0.42, v) * 1.25]; }, MARCA.navy3, { rough: 0.8 }); man.position.y = 0.0; cu.add(man);
    for (const z of [-0.5, 0.5]) { const b = mesh(new THREE.TorusGeometry(0.455, 0.018, 8, 40, 3.5), ve, 0, 0, z); b.rotation.z = Math.PI / 2 - 1.75; cu.add(b); }
    for (const [x, z] of [[-0.24, 0.5], [0.24, 0.5], [-0.24, -0.5], [0.24, -0.5]]) { cu.add(mesh(new THREE.CapsuleGeometry(0.075, 0.95, 6, 14), pj, x, -0.72, z)); const p = mesh(new THREE.SphereGeometry(0.1, 18, 12), po, x, -1.24, z + 0.02); p.scale.y = 0.6; cu.add(p); }
    raiz.userData.lomo = cu;
  }
  raiz.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  // poner: gira / asiente / ladea de la cabeza, mastica 0..1 (con t), parpado 0 (abierto) .. 1 (cerrado), mira [x, y]
  const poner = ({ x = 0, y = 0, z = 0, giro = 0, gira = 0, asiente = 0, ladea = 0, mastica = 0, parpado = 0.42, mira = [0, 0], t = 0, abre: ab = 0 } = {}) => {
    raiz.position.set(x, y, z); raiz.rotation.y = giro;
    cab.rotation.set(asiente + 0.12, gira, ladea, "YXZ");
    const f = t * 8.2, m = mastica; mand.position.x = Math.sin(f) * 0.015 * m; mand.rotation.set(0.05 * m * (0.5 + 0.5 * Math.cos(f)) + ab * 0.22, Math.sin(f) * 0.045 * m, Math.sin(f) * 0.05 * m);
    for (const o of ojos) {
      o.lid.rotation.set(lerp(-0.98, 0.62, parpado), 0, o.s * -0.1); o.pup.rotation.set(-mira[1] * 0.5, mira[0] * 0.5 - o.s * 0.28, 0);
      const c = parpado > 0.93; o.b.visible = o.pup.visible = !c; if (o.borla) { o.borla.rotation.set(-(asiente + 0.12), 0, Math.sin(t * 5 + o.s) * 0.05 - ladea - gira * 0.0); }
    }
    orejas.forEach((o, i) => { o.rotation.z = (i ? 1 : -1) * -0.72 + 0.06 * Math.sin(t * 2.3 + i) * (0.3 + m); });
  };
  poner();
  return { raiz, cab, cuello, mand, ojos, poner, lomo: raiz.userData.lomo };
}

// ---- el monopatín: tabla navy, dos ruedas, manubrio con puños verdes y moño. Avanza hacia +z; origen en el piso ----
function crearMonopatin(cintaM, cintaOscM) {
  const g = new THREE.Group(), nv = mat(0x2f4a78, 0.4), me = mat(0xc9ccd2, 0.3, { metalness: 0.35 }), go = mat(0x15181f, 0.7), ve = mat(C.g, 0.5);
  g.add(mesh(rbox(0.15, 0.03, 0.56, 0.014), nv, 0, 0.1, -0.05)); g.add(mesh(rbox(0.11, 0.006, 0.4, 0.002), mat(0x101a2c, 0.95), 0, 0.117, -0.07));
  for (const z of [-0.36, 0.33]) { const r = mesh(new THREE.TorusGeometry(0.062, 0.022, 12, 32), go, 0, 0.084, z); r.rotation.y = Math.PI / 2; g.add(r); const l = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.026, 24).rotateZ(Math.PI / 2), ve, 0, 0.084, z); g.add(l); }
  { const f = mesh(rbox(0.09, 0.012, 0.15, 0.005), nv, 0, 0.165, -0.34); f.rotation.x = -0.25; g.add(f); }
  const T0 = V3(0, 0.1, 0.29), T1 = V3(0, 0.86, 0.17), d = T1.clone().sub(T0), pa = mesh(new THREE.CylinderGeometry(0.019, 0.022, d.length(), 18), me); pa.position.copy(T0).addScaledVector(d, 0.5); pa.quaternion.setFromUnitVectors(V3(0, 1, 0), d.clone().normalize()); g.add(pa);
  g.add(mesh(rbox(0.06, 0.07, 0.06, 0.02), nv, 0, 0.13, 0.285)); for (const s of [-1, 1]) g.add(mesh(rbox(0.012, 0.12, 0.05, 0.005), nv, s * 0.036, 0.12, 0.32));
  g.add(mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.36, 16).rotateZ(Math.PI / 2), me, 0, 0.86, 0.17)); for (const s of [-1, 1]) g.add(mesh(new THREE.CapsuleGeometry(0.02, 0.085, 6, 14).rotateZ(Math.PI / 2), ve, s * 0.15, 0.86, 0.17));
  if (cintaM) { const mo = crearMono(cintaM, 2.1, cintaOscM); mo.position.set(0, 0.74, 0.215); mo.rotation.x = Math.PI / 2 - 0.15; g.add(mo); g.userData.mono = mo; }
  g.userData.manos = [V3(0.15, 0.86, 0.17), V3(-0.15, 0.86, 0.17)];
  return sombras(g);
}

// =====================================================================================================
// EL LOCAL DE "CASA PAO · IMPORTADOS" (piso y = 0)
//   el mostrador a lo largo de z en el origen (0,6 × 1,9; tapa a 0,99): Paola detrás (x = -0,6), el cliente delante (x = 0,72)
//   la pared de la izquierda (x = -1,9) con el estante: las freidoras exhibidas (z -0,8..0,8) y el stock (z -2,4..-0,8)
//   la pared del fondo (z = -3,3) con la puerta a la calle (x -0,55..0,79), por donde asoma el camello; el almanaque a la derecha de la puerta
// =====================================================================================================
const MENTA = 0x8fc7a0, KRAFT = 0xc49a6c, AZULF = 0x2c4268;
const LOC = new THREE.Group(); scene.add(LOC);
const TOP = 0.99, PX0 = -1.9, PX1 = 3.3, PZ0 = -3.3, PZ1 = 7.6, ALTO = 3.4;
const PUERTA = { x: 0.12, w: 1.34, h: 2.36 };
const nombreT = lienzo(2048, 256, (x, w, h) => {
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "CASA PAO · IMPORTADOS", 900, 170, w - 160); x.fillText("CASA PAO · IMPORTADOS", w / 2, h / 2 + 8);
});
const paredM = mat(0xe9e7dc, 0.92);
{
  // piso de baldosa crema
  const bal = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#e4e0d2"; x.fillRect(0, 0, w, h); x.strokeStyle = "#c9c4b2"; x.lineWidth = 6; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo((i * w) / 4, 0); x.lineTo((i * w) / 4, h); x.stroke(); x.beginPath(); x.moveTo(0, (i * h) / 4); x.lineTo(w, (i * h) / 4); x.stroke(); } });
  bal.wrapS = bal.wrapT = THREE.RepeatWrapping; bal.repeat.set(4, 10);
  const piso = plano(PX1 - PX0, PZ1 - PZ0, bal, (PX0 + PX1) / 2, 0, (PZ0 + PZ1) / 2); piso.rotation.x = -Math.PI / 2; piso.material.roughness = 0.85; LOC.add(piso);
  // paredes: izquierda (x = PX0), derecha (x = PX1), frente (z = PZ1), fondo (z = PZ0) con el vano de la puerta
  const pa = mesh(new THREE.PlaneGeometry(PZ1 - PZ0, ALTO), paredM, PX0, ALTO / 2, (PZ0 + PZ1) / 2); pa.rotation.y = Math.PI / 2; LOC.add(pa);
  const pr = mesh(new THREE.PlaneGeometry(PZ1 - PZ0, ALTO), paredM, PX1, ALTO / 2, (PZ0 + PZ1) / 2); pr.rotation.y = -Math.PI / 2; LOC.add(pr);
  const pf = mesh(new THREE.PlaneGeometry(PX1 - PX0, ALTO), paredM, (PX0 + PX1) / 2, ALTO / 2, PZ1); pf.rotation.y = Math.PI; LOC.add(pf);
  const xa = PUERTA.x - PUERTA.w / 2, xb = PUERTA.x + PUERTA.w / 2;
  LOC.add(mesh(new THREE.PlaneGeometry(xa - PX0, ALTO), paredM, (PX0 + xa) / 2, ALTO / 2, PZ0));
  LOC.add(mesh(new THREE.PlaneGeometry(PX1 - xb, ALTO), paredM, (xb + PX1) / 2, ALTO / 2, PZ0));
  LOC.add(mesh(new THREE.PlaneGeometry(PUERTA.w, ALTO - PUERTA.h), paredM, PUERTA.x, (ALTO + PUERTA.h) / 2, PZ0));
  // el marco navy de la puerta y la puerta de vidrio abierta hacia adentro
  for (const x of [xa, xb]) LOC.add(caja(0.1, PUERTA.h, 0.14, M.navy3, x, PUERTA.h / 2, PZ0, 0.01));
  LOC.add(caja(PUERTA.w + 0.1, 0.1, 0.14, M.navy3, PUERTA.x, PUERTA.h + 0.05, PZ0, 0.01));
  { const hoja = new THREE.Group(); hoja.position.set(xb - 0.03, 0, PZ0 + 0.05); hoja.rotation.y = -1.35; LOC.add(hoja);
    for (const [w, h, x, y] of [[0.07, 2.2, 0.035, 1.1], [0.07, 2.2, -1.16, 1.1], [1.2, 0.07, -0.56, 2.17], [1.2, 0.12, -0.56, 0.06]]) hoja.add(caja(w, h, 0.04, M.navy3, x, y, 0, 0.008));
    hoja.add(mesh(new THREE.PlaneGeometry(1.1, 2.05), M.vidrio, -0.56, 1.13, 0)); hoja.add(caja(0.03, 0.3, 0.06, M.gris, -1.0, 1.1, 0.04, 0.008)); }
  // la calle: vereda clara, la fachada de enfrente (navy2 lejos) y el cielo
  const vereda = mesh(new THREE.PlaneGeometry(9, 3), mat(0xc9ccd2, 0.9), PUERTA.x, -0.01, PZ0 - 1.5); vereda.rotation.x = -Math.PI / 2; LOC.add(vereda);
  const cielo = mesh(new THREE.PlaneGeometry(9, 6), new THREE.MeshBasicMaterial({ color: 0xcfe0ee }), PUERTA.x, 2.5, PZ0 - 3.0); cielo.castShadow = false; LOC.add(cielo);
  LOC.add(mesh(new THREE.PlaneGeometry(9, 1.5), new THREE.MeshBasicMaterial({ color: 0xb9cde0 }), PUERTA.x, 0.75, PZ0 - 2.98));
  // techo y tubos
  const techo = mesh(new THREE.PlaneGeometry(PX1 - PX0, PZ1 - PZ0), new THREE.MeshBasicMaterial({ color: 0xd6d4c8 }), (PX0 + PX1) / 2, ALTO, (PZ0 + PZ1) / 2); techo.rotation.x = Math.PI / 2; LOC.add(techo);
  const tuboM = new THREE.MeshBasicMaterial({ color: 0xfbfbf4, toneMapped: false });
  for (const z of [5.0, 2.6, 0.2, -2.2]) for (const x of [-0.6, 1.8]) { LOC.add(caja(1.3, 0.06, 0.16, M.cr2, x, ALTO - 0.04, z, 0.01)); const tb = mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.2, 10).rotateZ(Math.PI / 2), tuboM, x, ALTO - 0.09, z); tb.castShadow = false; LOC.add(tb); }
  // la franja navy con el nombre (pared del fondo, a la izquierda de la puerta) y el zócalo verde
  LOC.add(mesh(new THREE.PlaneGeometry(PX1 - PX0, 0.5), M.navy, (PX0 + PX1) / 2, 2.95, PZ0 + 0.006));
  const nom = plano(2.6, 0.325, nombreT, 0.6, 2.95, PZ0 + 0.012); nom.material.roughness = 0.8; LOC.add(nom);
  LOC.add(mesh(new THREE.PlaneGeometry(PZ1 - PZ0, 0.5), M.navy, PX0 + 0.006, 2.95, (PZ0 + PZ1) / 2).rotateY(Math.PI / 2));
  { const n2 = plano(2.6, 0.325, nombreT, PX0 + 0.012, 2.95, -0.2); n2.rotation.y = Math.PI / 2; n2.material.roughness = 0.8; LOC.add(n2); }
  LOC.add(mesh(new THREE.PlaneGeometry(PZ1 - PZ0, 0.5), M.navy, PX1 - 0.006, 2.95, (PZ0 + PZ1) / 2).rotateY(-Math.PI / 2));
  // la pared de la derecha: tres cuadritos de líneas y una repisa baja con cajas
  const cuadroT = lienzo(300, 400, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 12; x.lineCap = "round"; x.beginPath(); x.moveTo(60, 300); x.bezierCurveTo(100, 100, 200, 340, 240, 110); x.stroke(); x.fillStyle = "#1f3254"; x.beginPath(); x.arc(215, 95, 34, 0, 7); x.fill(); });
  for (const z of [1.2, 0.3, -0.6]) { const c = caja(0.03, 0.62, 0.48, M.navy, PX1 - 0.02, 1.75, z, 0.008); LOC.add(c); const p = plano(0.4, 0.54, cuadroT, PX1 - 0.04, 1.75, z); p.rotation.y = -Math.PI / 2; LOC.add(p); }
  LOC.add(caja(0.4, 0.05, 3.4, M.navy3, PX1 - 0.22, 0.8, -1.3, 0.01)); for (const z of [-2.9, -1.3, 0.3]) LOC.add(caja(0.36, 0.8, 0.05, M.navy3, PX1 - 0.22, 0.4, z, 0.01));
}
// ---- el mostrador crema con la tapa navy ----
LOC.add(caja(0.6, 0.95, 1.9, M.cr, 0, 0.475, 0, 0.03)); LOC.add(caja(0.7, 0.04, 2.0, M.navy3, 0, 0.97, 0, 0.012)); LOC.add(caja(0.62, 0.08, 1.92, M.g, 0, 0.12, 0, 0.01));
const kraftM = mat(KRAFT, 0.9), cintaM = mat(C.g, 0.45), cintaOscM = mat(C.gd, 0.5);
// el moño (dos lazos y el nudo, las dos puntas), con el origen en la tapa de la caja
function crearMono(m, k = 1, nudoM = m) {
  const g = new THREE.Group();
  for (const s of [-1, 1]) { const l = mesh(new THREE.TorusGeometry(0.03 * k, 0.011 * k, 8, 18), m, s * 0.03 * k, 0.022 * k, 0); l.rotation.set(Math.PI / 2 - 0.5, s * 0.5, 0); l.scale.set(1.3, 1, 1); g.add(l); }
  g.add(mesh(new THREE.SphereGeometry(0.017 * k, 12, 8), nudoM, 0, 0.014 * k, 0));
  for (const s of [-1, 1]) { const c = mesh(new THREE.BoxGeometry(0.022 * k, 0.005, 0.07 * k), m, s * 0.022 * k, 0.004, 0.045 * k); c.rotation.y = s * 0.5; g.add(c); }
  return g;
}
// una caja de regalo: papel + cinta cruzada + moño
function crearRegalo(w, h, d, papelM, cinM, conMono = true, kMono = 1.2) {
  const g = new THREE.Group();
  g.add(mesh(rbox(w, h, d, 0.008, 2), papelM, 0, h / 2, 0));
  g.add(mesh(new THREE.BoxGeometry(w + 0.006, h + 0.006, 0.036), cinM, 0, h / 2, 0)); g.add(mesh(new THREE.BoxGeometry(0.036, h + 0.006, d + 0.006), cinM, 0, h / 2, 0));
  if (conMono) { const mo = crearMono(cinM, kMono); mo.position.y = h + 0.003; g.add(mo); }
  g.userData.alto = h; return sombras(g);
}
// ---- el estante de la pared de la izquierda (mira a +x): juguetes y regalos ----
const EST = { x: PX0 + 0.21, y: [0.06, 0.66, 1.26, 1.86] };
{
  const G0 = new THREE.Group(); LOC.add(G0);
  for (const y of EST.y) G0.add(caja(0.42, 0.04, 3.7, M.navy3, EST.x, y - 0.02, -0.65, 0.008));
  for (const z of [-2.5, -0.65, 1.2]) G0.add(caja(0.42, 1.86, 0.04, M.navy3, EST.x, 0.93, z, 0.008));
  G0.add(caja(0.02, 1.86, 3.7, M.navy2, PX0 + 0.012, 0.93, -0.65, 0.004));
  const P0 = [mat(C.cr, 0.8), mat(C.celeste, 0.8), mat(0x3f5f8f, 0.75), kraftM, mat(C.cr2, 0.8)], CI = [cintaM, mat(C.navy2, 0.5), mat(C.cr, 0.5), cintaM, mat(C.navy3, 0.5)];
  semilla = 19;
  for (let n = 0; n < 3; n++) for (let i = 0; i < 9; i++) {
    const z = -2.28 + i * 0.41, k = (i * 2 + n * 3) % 5, h = [0.26, 0.2, 0.32, 0.24, 0.3][(i + n) % 5];
    if (n === 1 && i % 3 === 1) { const p = mesh(new THREE.SphereGeometry(0.13, 28, 20), P0[(i + 1) % 3], EST.x, EST.y[n] + 0.13, z); G0.add(p); const a = mesh(new THREE.TorusGeometry(0.131, 0.012, 8, 36), CI[k], EST.x, EST.y[n] + 0.13, z); a.rotation.y = 0.5 + i; G0.add(a); continue; }
    if (n === 2 && i % 4 === 2) { // un camioncito
      const t = new THREE.Group(); t.position.set(EST.x + 0.02, EST.y[n], z); t.rotation.y = Math.PI / 2; G0.add(t);
      t.add(caja(0.3, 0.1, 0.15, P0[2], -0.02, 0.11, 0, 0.02)); t.add(caja(0.1, 0.13, 0.15, P0[0], 0.13, 0.18, 0, 0.025)); t.add(caja(0.17, 0.09, 0.14, cintaM, -0.07, 0.2, 0, 0.015));
      for (const x of [-0.1, 0.1]) for (const zz of [-0.075, 0.075]) t.add(mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.03, 20).rotateX(Math.PI / 2), M.navy, x, 0.047, zz)); continue; }
    const g = crearRegalo(0.26 + 0.06 * az(), h, 0.27, P0[k], CI[k], n < 2 || h < 0.3, 1.0); g.position.set(EST.x, EST.y[n], z); g.rotation.y = Math.PI / 2 + (az() - 0.5) * 0.25; G0.add(g);
  }
  sombras(G0); fusionar(G0);
}
// ---- la tablet del mostrador (vertical, en su atril), mirando a Paola ----
const pantL = lienzo(800, 1120, () => {});
const TAB_W = 0.25, TAB_H = 0.35;
const tabL = crearTablet(pantL, TAB_W, TAB_H, 0.5); tabL.position.set(0.12, TOP, -0.76); tabL.rotation.y = -Math.PI / 2 + 0.35; LOC.add(tabL);
// ---- el almanaque de enero de 2027 (viernes 1, miércoles 6 en un círculo, lunes 11) en la pared del fondo ----
const ALM = { x: 1.78, y: 1.52, w: 0.78, h: 0.92 };
const almT = lienzo(1020, 1204, () => {});
const ALM_C = (d) => { const i = d + 3; return [90 + (i % 7) * 140, 470 + Math.floor(i / 7) * 150]; };   // enero de 2027 arranca un viernes (columna 4, lunes = 0)
let claveAlm = "";
function dibujarAlm(u) {   // u 0..1: la flecha del 6 al 11
  const k = Math.round(u * 60); if (String(k) === claveAlm) return; claveAlm = String(k);
  const { x } = almT.userData, w = 1020, h = 1204;
  x.fillStyle = "#f6f4ea"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 250); x.fillStyle = "#5ce611"; x.fillRect(0, 250, w, 14);
  x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; x.font = F(900, 170); x.fillText("ENERO", w / 2, 136);
  x.fillStyle = "#5b6472"; x.font = F(800, 60); ["L", "M", "M", "J", "V", "S", "D"].forEach((d, i) => x.fillText(d, 90 + i * 140, 340));
  for (let d = 1; d <= 31; d++) { const [X, Y] = ALM_C(d); x.fillStyle = d === 6 ? "#0b1220" : (d + 3) % 7 === 6 ? "#a9574e" : "#3a4250"; x.font = F(d === 6 || d === 11 ? 900 : 700, d === 6 ? 104 : 72); x.fillText(String(d), X, Y + 4); }
  { const [X, Y] = ALM_C(6); x.strokeStyle = "#3fa60a"; x.lineWidth = 15; x.beginPath(); x.ellipse(X, Y, 72, 70, -0.1, 0, 6.6); x.stroke(); x.fillStyle = "#3fa60a"; x.save(); x.translate(X + 4, Y - 122); x.rotate(-0.05); x.fillStyle = "#2f8206"; x.font = CAV(100); x.fillText("REYES", 0, 0); x.restore(); }
  if (u > 0) {
    const P = flechaAlm; x.strokeStyle = "#c7455b"; x.strokeStyle = "#b9473d"; x.lineWidth = 20; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath();
    const q = Math.min(1, u / 0.86); for (let i = 0; i <= 40 * q; i++) { const [a, b] = P(i / 40); i ? x.lineTo(a, b) : x.moveTo(a, b); } x.stroke();
    if (u > 0.86) { const [a, b] = P(1), v = (u - 0.86) / 0.14; x.beginPath(); x.moveTo(a + 62 * v, b - 28 * v); x.lineTo(a, b); x.lineTo(a - 10 * v, b - 68 * v); x.stroke(); const [X, Y] = ALM_C(11); x.beginPath(); x.ellipse(X, Y, 74 * v, 70 * v, 0, 0, 6.3); x.stroke(); }
  }
  almT.needsUpdate = true;
}
// la curva de la flecha: sale de abajo del 6, baja y vuelve hacia el lunes 11
const flechaAlm = (u) => { const [ax, ay] = ALM_C(6), [bx, by] = ALM_C(11), p0 = [ax - 10, ay + 78], p1 = [ax - 30, ay + 170], p2 = [bx + 190, by - 40], p3 = [bx + 84, by - 24], v = 1 - u; return [0, 1].map((k) => v ** 3 * p0[k] + 3 * v * v * u * p1[k] + 3 * v * u * u * p2[k] + u ** 3 * p3[k]); };
const almanaque = new THREE.Group(); almanaque.position.set(ALM.x, ALM.y, PZ0 + 0.03); LOC.add(almanaque);
{ const b = mat(0xf6f4ea, 0.9); almanaque.add(mesh(new THREE.BoxGeometry(ALM.w, ALM.h, 0.012), [b, b, b, b, new THREE.MeshStandardMaterial({ map: almT, roughness: 0.85 }), b]));
  almanaque.add(caja(ALM.w + 0.02, 0.035, 0.03, M.navy3, 0, ALM.h / 2 + 0.005, 0.004, 0.008)); for (let i = 0; i < 9; i++) { const a = mesh(new THREE.TorusGeometry(0.014, 0.004, 6, 14), M.gris, -0.32 + i * 0.08, ALM.h / 2 + 0.02, 0.012); a.rotation.y = Math.PI / 2; almanaque.add(a); } }
const enAlm = (X, Y, z = 0.012) => V3(ALM.x + (X / 1020 - 0.5) * ALM.w, ALM.y - (Y / 1204 - 0.5) * ALM.h, PZ0 + 0.03 + z);
// ---- el marcador (la punta en el origen, el cuerpo hacia +y) ----
function crearMarcador() { const g = new THREE.Group(); g.add(mesh(new THREE.ConeGeometry(0.008, 0.02, 12).rotateX(Math.PI).translate(0, 0.01, 0), mat(0xb9473d, 0.6))); g.add(mesh(new THREE.CylinderGeometry(0.014, 0.012, 0.03, 16), mat(C.cr, 0.5), 0, 0.032, 0)); g.add(mesh(new THREE.CylinderGeometry(0.0175, 0.0175, 0.17, 18), mat(0xb9473d, 0.45), 0, 0.13, 0)); return g; }
const marcador = crearMarcador(); scene.add(marcador);
// ---- el cuaderno de departamentos: "todos" (los 19, con las cuentas tachadas) y "rivera" ----
const CUA_W = 0.3, CUA_H = 0.39;
const DEPTOS = ["Artigas", "Canelones", "Cerro Largo", "Colonia", "Durazno", "Flores", "Florida", "Lavalleja", "Maldonado", "Montevideo", "Paysandú", "Río Negro", "Rivera", "Rocha", "Salto", "San José", "Soriano", "Tacuarembó", "Treinta y Tres"];
const hojaCua = (x, w, h) => { x.fillStyle = "#f8f5e8"; x.fillRect(0, 0, w, h); x.strokeStyle = "#c3d3e4"; x.lineWidth = 3; for (let y = 150; y < h; y += 60) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); } x.strokeStyle = "#d98f86"; x.lineWidth = 4; x.beginPath(); x.moveTo(96, 0); x.lineTo(96, h); x.stroke(); };
const raya = (x, a, b, c, d, color = "#b9473d", lw = 8) => { x.strokeStyle = color; x.lineWidth = lw; x.lineCap = "round"; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo((a + c) / 2, (b + d) / 2 - 10, c, d); x.stroke(); };
const cuaTodosT = lienzo(1000, 1300, (x, w, h) => {
  hojaCua(x, w, h); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#16243d"; x.font = CAV(96); x.fillText("¿Cuándo llega?", 120, 82);
  const N = ["5", "31", "4 o 5", "4", "4", "¿4?", "4", "4", "31", "31", "4", "4", "5", "4", "4", "31", "4", "¿6?", "4"], TA = [0, 2, 5, 8, 12, 14, 17];
  DEPTOS.forEach((d, i) => { const y = 180 + i * 59.5; x.fillStyle = "#16243d"; x.font = CAV(66); x.fillText(d, 118, y); x.fillText(N[i], 520, y); if (TA.includes(i)) { raya(x, 510, y + 4, 640, y - 6); x.fillStyle = "#b9473d"; x.fillText(["¿7?", "", "¿5?", "", "", "4", "", "", "¿31 o 4?", "", "", "", "¿5 o 7?", "", "¿5?", "", "", "4", ""][i], 665, y); } });
  x.strokeStyle = "#16243d"; x.lineWidth = 7; x.beginPath(); x.ellipse(250, 180 + 12 * 59.5, 160, 36, -0.03, 0, 6.6); x.stroke();
});
const cuaRiv = (con7) => lienzo(1000, 1300, (x, w, h) => {
  hojaCua(x, w, h); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#16243d"; x.font = CAV(230); x.fillText("Rivera", 120, 200); raya(x, 120, 310, 640, 296, "#16243d", 12);
  x.font = CAV(120); x.fillStyle = "#3a4250"; x.fillText("ayer: llegaba el 5", 120, 470); raya(x, 118, 482, 860, 462, "#7b8494", 9);
  x.font = CAV(140); x.fillStyle = "#16243d"; x.fillText("hoy: llega el", 120, 760); if (!con7) return; x.fillStyle = "#b9473d"; x.font = CAV(470); x.textAlign = "center"; x.fillText("7", 716, 990); x.textAlign = "left"; x.strokeStyle = "#b9473d"; x.lineWidth = 16; x.beginPath(); x.ellipse(730, 985, 180, 200, 0.1, 0, 6.7); x.stroke();
});
const cuaRivT = cuaRiv(true), cuaRiv0T = cuaRiv(false);
const cuaderno = new THREE.Group(); scene.add(cuaderno);
const cuaFrente = new THREE.MeshStandardMaterial({ map: cuaTodosT, roughness: 0.9 }), cuaTapaT = lienzo(500, 650, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.beginPath(); x.roundRect(70, 120, w - 140, 170, 16); x.fill(); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = CAV(110); x.fillText("ENVÍOS", w / 2, 210); });
const cuaHoja = mesh(new THREE.PlaneGeometry(CUA_W, CUA_H), cuaFrente, 0, 0, 0.0125);
{ const bl = mat(0xe9e6d8, 0.9), ta = new THREE.MeshStandardMaterial({ map: cuaTapaT, roughness: 0.7 }); cuaderno.add(caja(CUA_W, CUA_H, 0.018, bl, 0, 0, 0.002, 0.003)); cuaderno.add(caja(CUA_W + 0.012, CUA_H + 0.012, 0.006, M.navy3, 0, 0, -0.009, 0.002)); const d = plano(CUA_W, CUA_H, cuaTapaT, 0, 0, -0.0125); d.rotation.y = Math.PI; cuaderno.add(d); cuaderno.add(cuaHoja);
  for (let i = 0; i < 13; i++) { const a = mesh(new THREE.TorusGeometry(0.0125, 0.0028, 6, 14), M.gris, -CUA_W / 2, CUA_H / 2 - 0.03 - i * 0.0275, 0); a.rotation.x = Math.PI / 2; cuaderno.add(a); } }
// ---- la tapa del mostrador para el plano desde arriba (P2c) ----
const MESA = mesh(new THREE.PlaneGeometry(2.4, 2.4), M.navy3, 0, TOP + 0.003, 0); MESA.rotation.x = -Math.PI / 2; MESA.castShadow = false; LOC.add(MESA);
// ---- lapicera ----
const lapicera = new THREE.Group(); scene.add(lapicera); lapicera.add(mesh(new THREE.ConeGeometry(0.006, 0.018, 12).rotateX(Math.PI).translate(0, 0.009, 0), M.gris)); lapicera.add(mesh(new THREE.CylinderGeometry(0.0085, 0.0085, 0.14, 14), M.navy2, 0, 0.088, 0)); lapicera.add(mesh(new THREE.CylinderGeometry(0.0095, 0.0095, 0.02, 14), cintaM, 0, 0.16, 0));
// ---- parte 2: las cajas con moño verde, los dos monopatines, el balde y el pasto ----
const PEDIDOS = new THREE.Group(); LOC.add(PEDIDOS);
const etiqEnvio = (t1, t2) => lienzo(600, 300, (x, w, h) => { x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, 24); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, t1, 900, 110, w - 50); x.fillText(t1, w / 2, 112); x.fillStyle = "#2f8206"; ajustar(x, t2, 900, 84, w - 50); x.fillText(t2, w / 2, 218); });
{
  const ks = [[-0.08, -0.12, 0.3, 0.15, 0.32, "Salto", "llega lunes 4", 0.1], [0.06, 0.78, 0.26, 0.15, 0.3, "Rivera", "llega martes 5", -0.05], [0.02, 0.36, 0.3, 0.17, 0.32, "Canelones", "llega jueves 31", -0.06]];
  for (const [x, z, w, h, d, a, b, r, y = 0] of ks) { const g = crearRegalo(w, h, d, kraftM, cintaM, true, 1.35); g.position.set(x, TOP + y, z); g.rotation.y = r; PEDIDOS.add(g);
    const p = new THREE.Mesh(new THREE.PlaneGeometry(h * 1.5, h * 0.75), new THREE.MeshStandardMaterial({ map: etiqEnvio(a, b), roughness: 0.8 })); p.position.set(w / 2 + 0.005, h * 0.47, 0); p.rotation.y = Math.PI / 2; g.add(p); }
}
const MONOS = new THREE.Group(); LOC.add(MONOS);
const mono1 = crearMonopatin(cintaM, cintaOscM), mono2 = crearMonopatin(cintaM, cintaOscM); MONOS.add(mono1, mono2);
mono1.position.set(0.0, 0, 1.46); mono1.rotation.y = 0.42; mono2.position.set(0.56, 0, 1.4); mono2.rotation.y = 0.42;
{ // la etiqueta de cartón "Artigas" colgada del manubrio
  const t = lienzo(700, 340, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 16; x.strokeRect(12, 12, w - 24, h - 24); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 158); x.fillText("Artigas", w / 2, h / 2 + 6); });
  const b = mat(0xdedbcb, 0.9), e = mesh(new THREE.BoxGeometry(0.3, 0.146, 0.006), [b, b, b, b, new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 }), b], 0, 0.5, 0.29); e.rotation.x = -0.14; mono1.add(e); mono1.userData.etq = e;
  for (const s of [-1, 1]) { const h = mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.3, 6), mat(C.cr2, 0.8), s * 0.055, 0.71, 0.232); h.rotation.set(0.33, 0, s * 0.18); mono1.add(h); }
}
const BALDE = new THREE.Group(); LOC.add(BALDE); BALDE.position.set(1.3, 0, PZ0 + 0.5);
{ const g = grilla(32, 6, (u, v) => { const a = u * Math.PI * 2, r = lerp(0.12, 0.165, v); return [Math.sin(a) * r, 0.3 * v, Math.cos(a) * r]; }, 0x6f8fbc, { cerrada: true, rough: 0.4 }); BALDE.add(g); const ag = mesh(new THREE.CircleGeometry(0.155, 28), mat(0x9fc6e6, 0.1), 0, 0.26, 0); ag.rotation.x = -Math.PI / 2; BALDE.add(ag); const as = mesh(new THREE.TorusGeometry(0.17, 0.008, 8, 30, Math.PI), M.gris, 0, 0.3, 0); as.rotation.x = 0.9; BALDE.add(as); }
const PASTO = new THREE.Group(); LOC.add(PASTO); PASTO.position.set(0.95, 0, PZ0 + 0.5);
{ semilla = 5; const p1 = mat(0x86a83c, 0.9), p2 = mat(0xa8b85a, 0.9); for (let i = 0; i < 60; i++) { const a = az() * 6.28, r = Math.sqrt(az()) * 0.1, m = mesh(new THREE.ConeGeometry(0.012, 0.42 + az() * 0.12, 5), i % 2 ? p1 : p2, Math.cos(a) * r, 0.22, Math.sin(a) * r); m.rotation.set(Math.sin(a) * r * 3.2, 0, -Math.cos(a) * r * 3.2); PASTO.add(m); } const c = mesh(new THREE.TorusGeometry(0.1, 0.018, 8, 26), mat(C.cr, 0.7), 0, 0.17, 0); c.rotation.x = Math.PI / 2; PASTO.add(c); }

// =====================================================================================================
// LA DUNA (x = 60): arena en penumbra, cielo navy con estrellas de semilla fija y una más grande
// =====================================================================================================
const DX = 60;
const DUNA = new THREE.Group(); scene.add(DUNA);
{
  const alto = (x, z) => { const d = Math.hypot(x, z), k = suave((d - 1.8) / 5); return k * (0.55 * Math.sin(x * 0.42 + 1.1 + z * 0.12) + 0.4 * Math.sin(z * 0.5 + x * 0.2)) + k * 0.18 * Math.max(0, -z - 3); };
  const ar = grilla(120, 120, (u, v) => { const x = lerp(-17, 17, u), z = lerp(8, -20, v), h = alto(x, z); return [x, h + 0.012 * Math.sin(z * 9 + Math.sin(x * 1.7) * 1.6), z, 0.94 + 0.06 * Math.sin(z * 9 + Math.sin(x * 1.7) * 1.6)]; }, 0xe3d2a6, { rough: 1 }); ar.receiveShadow = true; ar.position.x = DX; DUNA.add(ar);
  // dos lomos de duna atrás, planos de color
  for (const [z, h, c, f, d] of [[-24, 4.6, 0x6d6a72, 0.21, 0.4], [-32, 7.4, 0x3f4a66, 0.15, 2.2]]) { const g = grilla(80, 1, (u, v) => { const x = lerp(-34, 34, u); return [x, v ? -6 : h + 1.5 * Math.sin(x * f + d) + 0.7 * Math.sin(x * f * 2.3 + 1), 0]; }, c); g.material = new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }); g.position.set(DX, 0, z); DUNA.add(g); }
  semilla = 2027; const em = new THREE.MeshBasicMaterial({ color: 0xf4f1e2, toneMapped: false }), N = 150, im = new THREE.InstancedMesh(new THREE.OctahedronGeometry(1, 0), em, N), o = new THREE.Object3D();
  for (let i = 0; i < N; i++) { const x = (az() - 0.5) * 66, y = 7 + az() * 34, s = 0.05 + 0.11 * Math.pow(az(), 3); o.position.set(DX + x, y, -40); o.scale.setScalar(s * 1.25); o.updateMatrix(); im.setMatrixAt(i, o.matrix); } DUNA.add(im);
  const est = new THREE.Shape(); for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, r = i % 2 ? 0.2 : i % 8 === 0 ? 1.75 : i % 4 === 0 ? 1.15 : 0.5; i ? est.lineTo(Math.sin(a) * r, Math.cos(a) * r) : est.moveTo(Math.sin(a) * r, Math.cos(a) * r); } est.closePath();
  const e = new THREE.Mesh(new THREE.ShapeGeometry(est), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false })); e.position.set(DX + 5.2, 15.5, -38); DUNA.add(e); DUNA.userData.estrella = e;
}
// ---------- luces ----------
const cieloDep = new THREE.HemisphereLight(0xf8f8f2, 0xa09a8c, 2.7), tubos = new THREE.DirectionalLight(0xfffaf0, 1.9), relleno = new THREE.DirectionalLight(0xf0f3fa, 0.8);
tubos.position.set(2.2, 5.5, 4.2); tubos.target.position.set(0.2, 0.6, -0.6); tubos.castShadow = true; tubos.shadow.mapSize.set(2048, 2048); tubos.shadow.radius = 4; Object.assign(tubos.shadow.camera, { left: -5, right: 5, top: 5.5, bottom: -5.5, near: 0.5, far: 16 }); tubos.shadow.bias = -0.0008; tubos.shadow.normalBias = 0.012;
relleno.position.set(-1, 2.5, 5); relleno.target.position.set(0, 1, 0); scene.add(cieloDep, tubos, tubos.target, relleno, relleno.target);
const cieloN = new THREE.HemisphereLight(0xa9bde6, 0x8a7a60, 1.85), luna = new THREE.DirectionalLight(0xe6ecff, 1.55), contra = new THREE.DirectionalLight(0x9fc0ff, 1.3), luzCel = new THREE.PointLight(0xf3f6ff, 1.5, 1.3, 1.6);
luna.position.set(DX + 3.4, 5.5, 5.5); luna.target.position.set(DX, 0.9, 0); luna.castShadow = true; luna.shadow.mapSize.set(2048, 2048); Object.assign(luna.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 0.5, far: 16 }); luna.shadow.bias = -0.0008; luna.shadow.normalBias = 0.012;
contra.position.set(DX - 3.5, 3.6, -5); contra.target.position.set(DX, 1.2, 0); scene.add(cieloN, luna, luna.target, contra, contra.target, luzCel);
const luzPort = new THREE.PointLight(0xfff2dc, 9, 4.5, 1.2), luzPort2 = new THREE.PointLight(0xbfd6ff, 5, 3, 1.2); luzPort.position.set(DX + 1.0, 2.9, 0.6); luzPort2.position.set(DX + 1.9, 2.0, -0.7); luzPort.visible = luzPort2.visible = false; scene.add(luzPort, luzPort2);

// =====================================================================================================
// LOS PERSONAJES: Paola y Mica (las de tienda-cambio), los tres Reyes y el camello
// =====================================================================================================
const paola = crearPersonaje({ ...DEFECTO, nombre: "Paola", mejillasBajas: true, piel: PIEL.media, pelo: 0x2a1a12, peinado: "rodete", rodeteAtras: 0.42, cejasColor: 0x22160f, pestanas: 0x1a1414, cuelloFino: true,
  camisa: MARCA.g, mangas: "largas", cuello: MARCA.g, cuelloBotones: false, cuelloAlto: 0.07, pantalon: MARCA.navy2, zapatos: MARCA.cr, aros: MARCA.cr,
  labiosPegados: true, labios: 0xa8524f, mejillas: 0xd08470, panza: 1.0, nariz: 0.048, alto: 1.0, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const mica = crearPersonaje({ ...DEFECTO, nombre: "Mica", mejillasBajas: true, piel: PIEL.clara, pelo: 0x8a5a34, peinado: "coletaAlta", sinFlequillo: true, cejasColor: 0x6a4428, cejaFina: true, pestanas: 0x1a1414, cuelloFino: true,
  camisa: MARCA.navy3, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false, cuelloAlto: 0.08, chaleco: { color: MARCA.cr2, botones: MARCA.navy3 },
  pantalon: 0x3a3f4a, zapatos: 0xf6f5ee, labiosPegados: true, labios: 0xb35a5a, mejillas: 0xe8968a, panza: 0.96, nariz: 0.045, alto: 0.95, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
mica.cuerpo.children.forEach((o) => { if (o.isMesh && o.geometry && o.geometry.type === "TorusGeometry" && Math.abs((o.geometry.parameters.radius || 0) - 0.075) < 0.001) o.scale.multiplyScalar(1.12); });
mica.cuerpo.children.forEach((o) => { if (o.isMesh && o.geometry && o.geometry.type === "LatheGeometry" && o.material.color && o.material.color.getHex() === MARCA.cr2) { o.scale.x *= 1.035; o.scale.z *= 1.035; } });
{ const pn = mica.poner; mica.poner = (p) => { pn(p); for (const b of mica.brazos) b.bola.scale.multiplyScalar(1.2); }; }   // (r3) el hombro de la manga más grande: tapa el borde del chaleco (asomaban astillas crema)
{ const cr2 = new THREE.Color(MARCA.cr2).getHex(), cr2o = new THREE.Color(MARCA.cr2).multiplyScalar(0.8).getHex();
  mica.cuerpo.traverse((o) => {
    if (!o.isMesh || !o.material || !o.material.color) return;
    const h = o.material.color.getHex();
    if (o.geometry.type === "TorusGeometry" && Math.abs((o.geometry.parameters.radius ?? 0) - 0.075) < 1e-3) { o.visible = false; return; }   // (r3) sin las sisas: sus aros atravesaban la manga
    if (h === cr2 || h === cr2o) { o.material = o.material.clone(); o.material.polygonOffset = true; o.material.polygonOffsetFactor = 2; o.material.polygonOffsetUnits = 8; }   // el chaleco pierde contra la manga donde se cruzan
  }); }
const melchor = crearRey(REYES.melchor), gaspar = crearRey(REYES.gaspar), baltasar = crearRey(REYES.baltasar);
const camello = crearCamello(); const CAMK = 1.5; camello.raiz.scale.setScalar(CAMK); scene.add(camello.raiz);
const BOCADO = new THREE.Group(); camello.mand.add(BOCADO); BOCADO.visible = false;   // el pasto que mastica en el cierre
for (let i = 0; i < 9; i++) { const s = i % 2 ? 1 : -1, m = mesh(new THREE.ConeGeometry(0.009, 0.2, 5), mat(i % 3 ? 0x86a83c : 0xa8b85a, 0.9), s * 0.05, -0.045, 0.28 + i * 0.015); m.rotation.set((i - 4) * 0.12, 0, s * -(1.2 + (i % 3) * 0.2)); BOCADO.add(m); }
for (const b of mica.brazos) b.puno.material = mat(MARCA.cr, 0.6);   // (r2) puños crema: la manga navy se perdía contra la tapa
const REY3 = [melchor, gaspar, baltasar], TODOS = [paola, mica, ...REY3];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// Paola despeinada (P3 y P4): mechones sueltos que salen del rodete y de la frente
const DESPEINE = new THREE.Group(); paola.cabeza.add(DESPEINE);
for (const [p, r] of [[[[0.05, 0.6, 0.1], [0.12, 0.68, 0.14], [0.2, 0.66, 0.2]], 0.011], [[[-0.08, 0.59, 0.1], [-0.17, 0.67, 0.1], [-0.25, 0.62, 0.15]], 0.011], [[[0.1, 0.55, 0.19], [0.17, 0.5, 0.27], [0.19, 0.41, 0.29]], 0.012], [[[-0.04, 0.56, 0.21], [-0.1, 0.52, 0.29], [-0.13, 0.45, 0.3]], 0.011], [[[0.02, 0.68, -0.14], [0.09, 0.78, -0.16], [0.17, 0.79, -0.1]], 0.012], [[[-0.03, 0.68, -0.14], [-0.12, 0.76, -0.12], [-0.2, 0.72, -0.08]], 0.011], [[[0.24, 0.42, 0.05], [0.33, 0.38, 0.09], [0.35, 0.28, 0.1]], 0.011], [[[-0.25, 0.42, 0.04], [-0.33, 0.35, 0.08], [-0.34, 0.26, 0.09]], 0.011]]) { const m = tuboVar(p.map((q, i) => (i ? q.map((v, j) => lerp(p[0][j], v, 0.82)) : q.map((v, j) => (p[0][1] > 0.65 && p[0][2] < 0 ? v : (v - (j === 1 ? CCY : 0)) * 0.84 + (j === 1 ? CCY : 0))))), [r * 0.75, r * 0.65, r * 0.15], 0x2a1a12, { nu: 20, nv: 8 }); m.castShadow = true; DESPEINE.add(m); }
// los celulares: el de Paola (funda crema) y el de Melchor (funda verde apagado), con cámara en la espalda
const pantP = lienzo(600, 1110, () => {}), pantM = lienzo(600, 1110, () => {});
const CEL_K = 1.55, CEL_H = 0.162 * CEL_K;
const conCamara = (c) => { const k = CEL_K, m = mesh(rbox(0.03 * k, 0.03 * k, 0.006, 0.008, 2), M.navy, -0.018 * k, 0.055 * k, -0.009); c.add(m); for (const [x, y] of [[-0.024, 0.061], [-0.012, 0.049]]) { const l = mesh(new THREE.CylinderGeometry(0.005 * k, 0.005 * k, 0.004, 16).rotateX(Math.PI / 2), M.gris, x * k, y * k, -0.0135); c.add(l); } return c; };
const celP = conCamara(crearCelular(pantP, MARCA.cr, 0.08 * CEL_K, CEL_H)); scene.add(celP);
const celM = conCamara(crearCelular(pantM, 0x3f6f35, 0.08 * CEL_K, CEL_H)); scene.add(celM);

// ---- avatares: la cara del personaje 3D renderizada chica en un círculo (los celulares y las burbujas) ----
const AVATAR = {};
{
  const rt = new THREE.WebGLRenderTarget(256, 256); rt.texture.colorSpace = THREE.SRGBColorSpace;
  const esc = new THREE.Scene();
  esc.add(new THREE.HemisphereLight(0xffffff, 0x8a8a8a, 2.2)); const dl = new THREE.DirectionalLight(0xffffff, 1.6); dl.position.set(1, 2, 3); esc.add(dl);
  const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 20);
  const leer = (per, fondo) => {
    esc.background = new THREE.Color(fondo);
    const padre = per.raiz.parent; esc.add(per.raiz);
    per.poner({ x: 0, y: 0, z: 0, giro: 0, ...CARA.sonrisa, ...BRAZOS.costado, t: 0 });
    per.raiz.updateMatrixWorld(true);
    const c = per.cabeza.localToWorld(V3(0, 0.25, 0));
    cam.position.set(c.x + 0.12, c.y + 0.04, c.z + 1.6); cam.lookAt(c.x, c.y - 0.03, c.z);
    if (per.ojoLejano) per.ojoLejano(cam.position);
    renderer.setRenderTarget(rt); renderer.render(esc, cam); renderer.setRenderTarget(null);
    const px = new Uint8Array(256 * 256 * 4); renderer.readRenderTargetPixels(rt, 0, 0, 256, 256, px);
    const cv = document.createElement("canvas"); cv.width = cv.height = 256; const x = cv.getContext("2d");
    const id = x.createImageData(256, 256);
    for (let y = 0; y < 256; y++) id.data.set(px.subarray((255 - y) * 1024, (256 - y) * 1024), y * 1024);
    x.putImageData(id, 0, 0);
    if (padre) padre.add(per.raiz); else esc.remove(per.raiz);
    return cv;
  };
  AVATAR.paola = leer(paola, 0xefeee5);
  AVATAR.melchor = leer(melchor, 0x9fb4dc);
  rt.dispose();
}
function avatar(x, cv, cx, cy, r) {
  x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.closePath(); x.clip(); x.drawImage(cv, cx - r, cy - r, 2 * r, 2 * r); x.restore();
  x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
}
const tilde = (x, cx, cy, s, color = "#0b1220", lw = null) => { x.strokeStyle = color; x.lineWidth = lw ?? s * 0.28; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - s * 0.5, cy); x.lineTo(cx - s * 0.12, cy + s * 0.38); x.lineTo(cx + s * 0.55, cy - s * 0.42); x.stroke(); };


// ================= PANTALLAS =================
const tarjetaBlanca = (x, X, Y, W, H, r = 28, borde = null, lw = 6) => { x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(X, Y, W, H, r); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = lw; x.stroke(); } };
const caj = (x, X, Y, W, H, fondo, r = 30, borde = null, lw = 6) => { x.fillStyle = fondo; x.beginPath(); x.roundRect(X, Y, W, H, r); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = lw; x.stroke(); } };
const txt = (x, t, X, Y, peso, px, color, ancho = 900, al = "center") => { x.textAlign = al; x.textBaseline = "middle"; x.fillStyle = color; ajustar(x, t, peso, px, ancho); x.fillText(t, X, Y); };
const cabCel = (x, w, t1) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 116); x.fillStyle = "#5ce611"; x.fillRect(0, 116, w, 8); txt(x, t1, 30, 62, 800, 46, "#efeee5", w - 60, "left"); };
// el monopatín dibujado de costado (la foto de la ficha)
function dibujoMono(x, cx, cy, s) {
  x.lineCap = "round"; x.lineJoin = "round"; x.strokeStyle = "#16243d"; x.lineWidth = s * 0.055; x.beginPath(); x.moveTo(cx - s * 0.4, cy + s * 0.3); x.lineTo(cx + s * 0.27, cy + s * 0.3); x.lineTo(cx + s * 0.14, cy - s * 0.4); x.stroke();
  x.strokeStyle = "#3fa60a"; x.lineWidth = s * 0.075; x.beginPath(); x.moveTo(cx + s * 0.0, cy - s * 0.4); x.lineTo(cx + s * 0.24, cy - s * 0.42); x.stroke();
  for (const X of [-0.42, 0.3]) { x.fillStyle = "#16243d"; x.beginPath(); x.arc(cx + X * s, cy + s * 0.38, s * 0.1, 0, 7); x.fill(); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx + X * s, cy + s * 0.38, s * 0.045, 0, 7); x.fill(); }
}
const boton = (x, w, y, h, t, on, px = 50) => { caj(x, 26, y, w - 52, h, on ? "#3fa60a" : "#5ce611", 34, "#0b1220", on ? 12 : 6); txt(x, t, 54, y + h / 2 + 2, 900, px, "#0b1220", w - 172, "left"); };   // (r1) texto a la izquierda: el toque cae a la derecha, sin pisarlo
const selector = (x, w, y, t, on) => { txt(x, "¿A qué departamento?", 34, y, 800, 48, "#0b1220", w - 60, "left"); caj(x, 26, y + 38, w - 52, 104, "#ffffff", 26, on ? "#5ce611" : "#16243d", on ? 12 : 6); txt(x, t, 60, y + 92, 900, 56, "#0b1220", 400, "left"); x.strokeStyle = "#16243d"; x.lineWidth = 12; x.lineCap = "round"; x.beginPath(); x.moveTo(w - 112, y + 80); x.lineTo(w - 86, y + 104); x.lineTo(w - 60, y + 80); x.stroke(); };
let claveM = "";
function dibujarCelM(modo, u = 0) {
  const w = 600, h = 1110, { x } = pantM.userData, clave = `${modo}|${u}`; if (clave === claveM) return; claveM = clave;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
if (modo === "audio") { // P1: un chat genérico, grabando un audio
    x.fillStyle = "#dfe9f2"; x.fillRect(0, 0, w, h); cabCel(x, w, "Casa Pao"); caj(x, 150, 180, 424, 190, "#5ce611", 40); x.strokeStyle = "#0b1220"; x.lineWidth = 16; x.lineCap = "round"; for (let i = 0; i < 13; i++) { const a = 18 + 52 * Math.abs(Math.sin(i * 1.7 + 0.6)); x.beginPath(); x.moveTo(190 + i * 28, 275 - a); x.lineTo(190 + i * 28, 275 + a); x.stroke(); }
    x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2, 900, 130, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(w / 2 - 34, 815, 68, 115, 34); x.fill(); x.lineWidth = 14; x.beginPath(); x.arc(w / 2, 885, 58, 0.2, Math.PI - 0.2); x.moveTo(w / 2, 945); x.lineTo(w / 2, 985); x.stroke();
  } else if (modo === "ficha" || modo === "menu") {
    cabCel(x, w, "Casa Pao · Tienda online");
    caj(x, 26, 150, w - 52, 340, "#cfe0ee", 30); dibujoMono(x, w / 2, 316, 300);
    txt(x, "Monopatín", 34, 552, 900, 72, "#0b1220", 520, "left"); txt(x, "$ 1.890", 34, 636, 900, 76, "#2f8206", 520, "left");
    selector(x, w, 724, "Elegí", u >= 1);
    if (modo === "menu") { const L = ["Montevideo", "Paysandú", "Rivera", "Rocha", "Salto"]; caj(x, 26, 372, w - 52, 540, "#ffffff", 30, "#16243d", 8); L.forEach((d, i) => { const y = 390 + i * 101, on = u >= 2 && i === 2; if (on) caj(x, 40, y, w - 80, 98, "#5ce611", 20); txt(x, d, 70, y + 52, on ? 900 : 700, 58, "#0b1220", 460, "left"); }); }
    else txt(x, "Elegís y te dice qué día llega", w / 2, 936, 700, 36, "#3a4250", w - 60);
  } else if (modo === "rivera" || modo === "artigas" || modo === "retirar") {
    const ok = modo === "rivera"; cabCel(x, w, "Monopatín · $ 1.890"); selector(x, w, 176, ok ? "Rivera" : "Artigas", false);
    if (modo === "retirar") { caj(x, 26, 350, w - 52, 470, "#5ce611", 40, "#0b1220", 7); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w / 2, 462, 74, 0, 7); x.fill(); tilde(x, w / 2, 468, 84, "#5ce611"); txt(x, "Pagado", w / 2, 596, 900, 104, "#0b1220", w - 90); txt(x, "Retirás el", w / 2, 688, 800, 60, "#0b1220", w - 90); txt(x, "martes 5", w / 2, 762, 900, 84, "#0b1220", w - 90); txt(x, "En el local de Casa Pao", w / 2, 890, 800, 46, "#1f3254", w - 60); }
    else {
      caj(x, 26, 344, w - 52, ok ? 262 : 344, ok ? "#5ce611" : "#ffffff", 36, ok ? "#0b1220" : "#b9574d", ok ? 7 : 10);
      if (ok) { txt(x, "Llega el", 60, 416, 900, 74, "#0b1220", 460, "left"); txt(x, "martes 5", 60, 520, 900, 100, "#0b1220", 380, "left"); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w - 100, 512, 50, 0, 7); x.fill(); tilde(x, w - 100, 516, 58, "#5ce611");
        txt(x, "Para Reyes, compralo", w / 2, 664, 800, 48, "#0b1220", w - 60); txt(x, "hasta hoy, 20:00", w / 2, 726, 900, 56, "#0b1220", w - 60); boton(x, w, 784, 118, "Pagar $ 1.890 + envío", u >= 1, 48); txt(x, "Fecha estimada con los días", w / 2, 948, 600, 34, "#4a5262", w - 40); txt(x, "de reparto de la tienda", w / 2, 990, 600, 34, "#4a5262", w - 40); }
      else { txt(x, "Llega el jueves 7", w / 2, 408, 900, 60, "#0b1220", w - 90); txt(x, "No llega", w / 2, 510, 900, 104, "#b9574d", w - 90); txt(x, "para Reyes", w / 2, 620, 900, 88, "#b9574d", w - 90); boton(x, w, 734, 130, "Retirar en el local", u >= 1, 54); }
    }
  } else if (modo === "pagado") {
    x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w / 2, 370, 130, 0, 7); x.fill(); tilde(x, w / 2, 380, 150, "#5ce611"); txt(x, "Pagado", w / 2, 630, 900, 130, "#0b1220", w - 60); txt(x, "Compra 1 de 19", w / 2, 770, 800, 62, "#0b1220", w - 60);
  } else if (modo === "compras") {
    caj(x, 0, 0, w, 214, u >= 18 ? "#5ce611" : "#16243d", 0); const c = u >= 18 ? "#0b1220" : "#efeee5"; txt(x, `${Math.min(18, u)} llegan`, w / 2, 66, 900, 78, c, w - 40); txt(x, "antes de Reyes" + (u >= 18 ? " ✓" : ""), w / 2, 152, 900, 60, c, w - 40);
    const orden = ["Rivera", ...DEPTOS.filter((d) => d !== "Rivera" && d !== "Artigas"), "Artigas"];
    orden.forEach((d, i) => { const X = i < 10 ? 12 : 304, y = 232 + (i % 10) * 74, art = d === "Artigas", ok = i < u && !art; caj(x, X, y, 284, 66, art ? "#ffffff" : ok ? "#d5f5bf" : "#ffffff", 16, art && u >= 18 ? "#b9574d" : null, 6); txt(x, d, X + 14, y + 35, 800, 33, art && u >= 18 ? "#b9574d" : "#0b1220", 214, "left"); if (ok) tilde(x, X + 254, y + 36, 32, "#2f8206", 9); });
  }
  pantM.needsUpdate = true;
}
// (r1) el agarre del celular: la mano queda detrás; por un borde asoma el pulgar apoyado en el marco y por el otro tres yemas
function crearAgarre(cel, piel) {
  const g = new THREE.Group(), m = mat(piel, 0.55), W = (0.08 * CEL_K) / 2; cel.add(g);
  const th = tuboVar([[W + 0.004, -0.085, -0.03], [W + 0.014, -0.062, -0.004], [W + 0.006, -0.038, 0.013], [W - 0.007, -0.018, 0.017]], [0.02, 0.019, 0.017, 0.014], piel, { nu: 24, nv: 14, rough: 0.55 }); g.add(th);
  for (let i = 0; i < 3; i++) { const c = mesh(new THREE.CapsuleGeometry(0.0125, 0.022, 6, 12).rotateX(Math.PI / 2), m, -W - 0.007, -0.075 + i * 0.027, -0.006); g.add(c); }
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); return g;
}
const AGARRE_M = crearAgarre(celM, PIEL.clara), AGARRE_P = crearAgarre(celP, PIEL.media);
// los dedos que rodean el marcador
const DEDOS_MARCA = new THREE.Group(); marcador.add(DEDOS_MARCA);
for (let i = 0; i < 3; i++) { const t = mesh(new THREE.TorusGeometry(0.026, 0.0125, 10, 22, Math.PI * 1.35), mat(PIEL.media, 0.55), 0, 0.116 + i * 0.023, 0); t.rotation.set(Math.PI / 2, 0, 0); DEDOS_MARCA.add(t); }
// el pulso verde de cada toque (en px de la pantalla), pegado al celular
const PULSO = new THREE.Group(); celM.add(PULSO);
{ const a = new THREE.Mesh(new THREE.RingGeometry(0.72, 1, 40), new THREE.MeshBasicMaterial({ color: C.g, transparent: true, depthWrite: false, toneMapped: false })), b = new THREE.Mesh(new THREE.RingGeometry(0.98, 1.1, 40), new THREE.MeshBasicMaterial({ color: C.navy, transparent: true, depthWrite: false })); PULSO.add(b, a); }
function ponerPulso(t, toques) { PULSO.visible = false; for (const [t0, X, Y] of toques) { const u = sg(t, t0 - 0.16, t0 + 0.02); if (u > 0 && u < 1) { PULSO.visible = true; PULSO.position.set((X / 600 - 0.5) * (0.08 * CEL_K - 0.004), (0.5 - Y / 1110) * (CEL_H - 0.006), 0.0085); PULSO.scale.setScalar(lerp(0.004, 0.0074, eo(u))); PULSO.children.forEach((m) => (m.material.opacity = u < 0.6 ? 1 : (1 - u) / 0.4)); } } }
// ---- el celular de Paola: tres consultas iguales, sin contestar ----
{
  const w = 600, h = 1110, { x } = pantP.userData; x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 130); txt(x, "Consultas", 34, 70, 900, 66, "#efeee5", 500, "left");
  [["¿Llega a Salto?", "S"], ["¿Llega antes", "N", "del 6?"], ["¿Cuánto demora", "C", "a Melo?"]].forEach(([a, l, b], i) => { const y = 160 + i * 300; caj(x, 20, y, w - 40, 274, "#ffffff", 34); x.fillStyle = ["#b9cde0", "#d9d7c9", "#c9ccd2"][i]; x.beginPath(); x.arc(84, y + 70, 44, 0, 7); x.fill(); txt(x, l, 84, y + 73, 900, 50, "#16243d"); x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w - 84, y + 70, 36, 0, 7); x.fill(); txt(x, "1", w - 84, y + 73, 900, 44, "#ffffff"); txt(x, a, 44, y + (b ? 160 : 190), 900, 64, "#0b1220", w - 88, "left"); if (b) txt(x, b, 44, y + 228, 900, 64, "#0b1220", w - 88, "left"); }); pantP.needsUpdate = true;
}
// ---- la tablet del mostrador: apagada · Q2 "Sin contestar: 0" · Q3 "Melchor · retira 2" ----
let claveL = "";
function dibujarTabL(modo) {
  const w = 800, h = 1120, { x } = pantL.userData; if (modo === claveL) return; claveL = modo;
  if (modo === "off") { x.fillStyle = "#101826"; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(255,255,255,0.05)"; x.beginPath(); x.moveTo(0, 0); x.lineTo(w * 0.6, 0); x.lineTo(0, h * 0.7); x.closePath(); x.fill(); pantL.needsUpdate = true; return; }
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 124); x.fillStyle = "#5ce611"; x.fillRect(0, 124, w, 10);
  txt(x, modo === "q2" ? "Casa Pao · Envíos" : "Retiros de hoy", 40, 66, 800, 66, "#efeee5", w - 80, "left");
  if (modo === "q2") {
    caj(x, 24, 160, w - 48, 330, "#5ce611", 36, "#0b1220", 6); txt(x, "Sin contestar", 60, 252, 900, 74, "#0b1220", 440, "left"); txt(x, "consultas de hoy", 60, 380, 700, 50, "#0b1220", 440, "left"); txt(x, "0", w - 140, 332, 900, 290, "#0b1220");
    txt(x, "Salen hoy: 27 pedidos", 40, 552, 900, 66, "#0b1220", w - 80, "left");
    [["Salto", "llega lunes 4"], ["Rivera", "llega martes 5"], ["Canelones", "llega jueves 31"]].forEach(([a, b], i) => { const y = 604 + i * 162; caj(x, 24, y, w - 48, 148, "#ffffff", 28, "#b4b2a3", 5); txt(x, a, 54, y + 50, 900, 58, "#0b1220", 560, "left"); txt(x, b, 54, y + 108, 800, 48, "#2f8206", 560, "left"); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w - 96, y + 74, 42, 0, 7); x.fill(); tilde(x, w - 96, y + 78, 48, "#0b1220", 11); });
  } else {
    caj(x, 24, 180, w - 48, 620, "#ffffff", 40, "#5ce611", 12); txt(x, "Melchor", w / 2, 310, 900, 168, "#0b1220", w - 110); txt(x, "retira 2", w / 2, 480, 900, 136, "#2f8206", w - 110); txt(x, "Monopatín × 2", w / 2, 620, 800, 72, "#0b1220", w - 110); caj(x, 170, 690, w - 340, 84, "#5ce611", 42); txt(x, "Pagado ✓", w / 2, 734, 900, 58, "#0b1220");
    txt(x, "martes 5 de enero", w / 2, 890, 700, 52, "#4a5262", w - 80);
  }
  pantL.needsUpdate = true;
}
// ================= TARJETAS PEGADAS A LA CÁMARA: globos, rótulos, guías (de veterinaria-vacunas) =================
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
  const limpio = (s) => s.replace(/[[\]]/g, "");
  x.font = F(800, px); x.textBaseline = "middle"; x.textAlign = "left";
  const partes = l.split(/(\[[^\]]+\])/).filter(Boolean);
  const anchos = partes.map((p) => x.measureText(limpio(p)).width + (p.startsWith("[") ? px * 0.5 : 0));
  let xx = cx - anchos.reduce((a, b) => a + b, 0) / 2;
  partes.forEach((p, k) => {
    if (p.startsWith("[")) { x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = px * 0.1; x.beginPath(); x.roundRect(xx + px * 0.05, y - px * 0.62, anchos[k] - px * 0.1, px * 1.24, px * 0.12); x.fill(); x.stroke(); x.fillStyle = tinta; x.fillText(limpio(p), xx + px * 0.25, y + px * 0.04); }
    else if (p.startsWith("{")) { x.fillStyle = "#c7655b"; x.fillText(p.slice(1, -1), xx, y + px * 0.04); }
    else { x.fillStyle = tinta; x.fillText(p, xx, y + px * 0.04); }
    xx += anchos[k];
  });
}
// globo de diálogo (texto grande); cab = { cv, nombre } (avatar) o { icono: "parlante", nombre }; minW = ancho mínimo
function crearGlobo(lineas, px = 80, { cab = null, minW = 0 } = {}) {
  const med = document.createElement("canvas").getContext("2d");
  const limpio = (l) => l.replace(/[[\]]/g, "");
  const cabH = cab ? Math.round(px * 1.15) : 0, cabF = Math.max(Math.round(px * 0.6), 40);
  med.font = F(700, cabF); const anchoCab = cab ? med.measureText(cab.nombre).width + cabF * 2.4 : 0; med.font = F(800, px);
  const anchoT = Math.max(anchoCab, ...lineas.map((l) => med.measureText(limpio(l)).width + (l.includes("[") ? px * 0.5 : 0)));
  const Wg = Math.max(minW, Math.round(anchoT + px * 1.2)), H = Math.round(lineas.length * px * 1.22 + px * 0.75 + cabH);
  return crearTarjeta(Wg, H, (x, w, h) => {
    if (cab) {
      const r = cabF * 0.78, cy = px * 0.25 + r, cx = px * 0.35 + r;
      if (cab.icono) parlante(x, cx, cy, r); else avatar(x, cab.cv, cx, cy, r);
      x.fillStyle = "#1f3254"; x.font = F(700, cabF); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(cab.nombre, cx + r + px * 0.25, cy + 2);
    }
    lineas.forEach((l, i) => textoSel(x, l, w / 2, cabH + (h - cabH) / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px));
  });
}
// el rótulo: caja navy, texto crema (o rojo apagado), borde crema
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
  cx = Wg + 120 > 1080 ? 540 : cl(cx, Wg / 2 + 50, 1030 - Wg / 2);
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
// REGLA DE BURBUJAS (de veterinaria-vacunas): la burbuja va arriba del que habla, con su borde de abajo ~100 px sobre la
// coronilla y la cola terminando en el pelo, nunca en la cara. Si no entra (o el que habla queda cortado), se anota en
// AVISOS (prev.mjs lo imprime).
const AVISOS = [];
const coronillaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.62, 0))); };
function hablar(g, per, s, orden = 1, dx = 0, minY = 250) {
  const [hx, hy] = coronillaPx(per), [mx, my] = bocaPx(per);
  const { H } = g.userData;
  const cy = hy - 100 - H / 2;
  if (cy - H / 2 < minY - 10) AVISOS.push(`burbuja de ${per.cfg.nombre} no entra: arriba en ${Math.round(cy - H / 2)} px`);
  if (mx < 70 || mx > 1010 || hy < 0 || my > 1850) AVISOS.push(`${per.cfg.nombre} cortado/afuera mientras habla: boca ${Math.round(mx)},${Math.round(my)}`);
  ponerGlobo(g, hx + dx, Math.max(cy, H / 2 + minY), s, [hx, hy + 6], orden);
}


// ================= POSICIONES =================
const PA = { x: -0.6, z: 0.1, giro: Math.PI / 2 };            // Paola detrás del mostrador
const PALM = { x: 1.3, z: PZ0 + 0.54, giro: 1.95 };          // Paola a la izquierda del almanaque (r1): el brazo entra desde el borde y no tapa el 6 ni el 11
const MI2 = { x: -0.62, z: -0.62, giro: Math.PI / 2 - 0.25 }; // Mica, al lado de Paola
const MI3 = { x: -0.28, z: -1.38, giro: Math.PI / 2 - 0.8 }, MI3P = { x: -0.86, z: -0.52, giro: Math.PI / 2 - 0.4 };  // Mica en Q3
const RD = { me: { x: DX - 0.27, z: 1.3, giro: 0.12 }, ga: { x: DX + 0.27, z: -0.35, giro: 0.02 }, ba: { x: DX + 0.86, z: -0.05, giro: -0.22 } };   // los Reyes en la duna
const RL = { me: { x: 0.86, z: 0.2, giro: -1.3 }, ga: { x: 1.46, z: -0.75, giro: -0.62 }, ba: { x: 1.98, z: -1.05, giro: -0.62 } };                 // y en el local, en fila
const CAMD = { x: DX + 0.92, y: 2.42, z: -1.6, giro: -0.16 }, CAML = { x: 0.1, y: 1.98, z: PZ0 + 0.35, giro: 0.05 };

// ================= POSES =================
const bocaVoz = (p, t, t0, env, k = 0.7) => {
  if (!p.boca) p.boca = { sonrisa: 0.1, abierta: 0, ancho: 1 }; if (!p.ojos) p.ojos = { abiertos: 1 };
  if (env && t >= t0 && t < t0 + env.length / 30) { const i = Math.floor((t - t0) * 30), f = (t - t0) * 30 - i; const e = lerp(env[i] ?? 0, env[i + 1] ?? 0, f); p.boca.abierta = Math.max(p.boca.abierta ?? 0, cl(e * 1.1 - 0.05) * k); }
  { const h = sg(t, t0 - 0.12, t0) * (1 - sg(t, t0 + env.length / 30, t0 + env.length / 30 + 0.15)); if (h > 0) p.boca.sonrisa = lerp(p.boca.sonrisa ?? 0, Math.min(p.boca.sonrisa ?? 0, 0.08), h); }   // hablando, el arco de la sonrisa se apaga (sin boca doble)
  if (t >= t0 - 0.05 && t < t0 + env.length / 30 + 0.05) p.ojos.abiertos = Math.max(p.ojos.abiertos ?? 1, 0.85);   // hablando, nunca con los ojos cerrados
};
const _w = new THREE.Vector3();
function aCuerpo(per, w) { per.raiz.updateMatrixWorld(true); const v = per.cuerpo.worldToLocal(w.clone()); return [v.x, v.y, v.z]; }
const aC = (giro = 0, asiente = 0, ladea = 0.03) => ({ cabeza: { giro, asiente, ladea }, ojos: { x: giro * 0.6, y: 0.05 } });

// mirar a un punto del mundo: giro y cabeceo de la cabeza en el espacio del personaje parado en (x, z) con giro g
function mirar(x, z, g, w, alto = 1.48, lim = 0.75) {
  const dx = w.x - x, dz = w.z - z;
  const lx = dx * Math.cos(g) - dz * Math.sin(g), lz = dx * Math.sin(g) + dz * Math.cos(g);
  const giro = cl(Math.atan2(lx, lz), -lim, lim), asiente = cl(Math.atan2(alto - w.y, Math.hypot(dx, dz)), -0.4, 0.6);
  return { cabeza: { giro, asiente, ladea: 0.02 }, ojos: { x: cl(giro * 0.5, -0.6, 0.6), y: cl(-asiente * 0.8, -0.8, 0.4) } };
}
const caraDe = (per) => { per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(0, 0.2, 0.25)); };
const HABLA = (extra = {}) => ({ ...extra });
const mirarA = (pr, w, extra = {}) => { const m = mirar(pr.x, pr.z, pr.giro, w); pr.cabeza = m.cabeza; pr.ojos = { ...m.ojos, abiertos: 1, ...extra }; };
const cabezaDe = (P, y = 1.48) => V3(P.x, y, P.z);
const TRAZO = 0.5;
const HAB = (pr, t, ks, k = 0.62) => { for (const [q, v] of ks) bocaVoz(pr, t, T[q], ENV[v ?? q], k); };
const habla = (t, q, v = q) => t >= T[q] - 0.05 && t < T[q] + LEN[v] + 0.05;
// ---------- Paola ----------
function posePaola(t, pa) {
  const pr = { x: PA.x, y: 0, z: PA.z, giro: PA.giro, inclina: 0.03, ...CARA.neutra, ...BRAZOS.apoyado, t };
  pr.manoI = [0.24, 0.34, 0.36]; pr.manoD = [-0.24, 0.34, 0.36];
  pr.cabeza = { giro: 0, asiente: 0.03, ladea: 0.03 }; pr.ojos = { abiertos: 1, x: 0, y: 0, feliz: 0.15 }; pr.cejas = { alto: 0.25, ang: 0.1 }; pr.boca = { sonrisa: 0.35, abierta: 0, ancho: 1 };
  const escribe = () => { // anota en el cuaderno sin levantar la vista, con el celular en la otra mano
    pr.escribe = 1; pr.inclina = 0.05; pr.manoI = [0.27, 0.36, 0.42]; pr.codoI = [0.9, -0.7, -0.1]; const w = Math.sin(t * 17) * 0.012; pr.manoD = [-0.1 + w, 0.34, 0.5]; pr.codoD = [-0.9, -0.5, -0.1];
    pr.cabeza = { giro: -0.05, asiente: 0.26, ladea: 0.05 }; pr.ojos = { abiertos: 0.92, x: -0.1, y: -0.7, feliz: 0 }; pr.cejas = { alto: 0.2, ang: 0.2 }; pr.boca = { sonrisa: 0.05, abierta: 0, ancho: 0.95 }; };
  if (t < T.p3) {
    escribe();
    // la primera vez levanta la vista y se queda pensando; "Te averiguo." es el mismo gesto las dos veces
    const alza = (t0, q) => { const u = eio(sg(t, t0, t0 + 0.24)); if (u > 0) { const v = sg(t, T[q] - 0.12, T[q] + 0.1); pr.quieta = u; pr.inclina = lerp(0.05, 0.02, u); pr.cabeza = { giro: lerp(-0.05, 0.05, u), asiente: lerp(0.26, 0.02, u) + 0.06 * v, ladea: lerp(0.05, 0.02, u) + 0.05 * v }; pr.ojos = { abiertos: 1, x: 0, y: lerp(-0.7, 0.05, u), feliz: 0.1 * v }; pr.cejas = { alto: lerp(0.2, 1, u) - 0.6 * v, ang: lerp(0.2, 0.35, u) }; pr.boca = { sonrisa: lerp(0.05, -0.05, u) + 0.4 * v, abierta: 0, ancho: lerp(0.95, 0.8, u) + 0.2 * v }; } };
    if (pa === "P1d") alza(T.p1d - 0.06, "pa4"); if (pa === "P2b") alza(T.p2b - 0.3, "pa4b");
    HAB(pr, t, [["pa2"], ["pa4"], ["pa4b", "pa4"]]);
    return pr;
  }
  if (t < T.p4) {
    // P3: despeinada y orgullosa, el cuaderno en alto
    Object.assign(pr, { giro: 1.05, enAlto: 1, inclina: -0.02, manoD: [-0.4, 0.56 + 0.02 * Math.sin(t * 5), 0.24], codoD: [-1, -0.5, -0.1], manoI: [0.22, 0.42, 0.36], codoI: [0.9, -0.7, -0.1] });
    pr.cabeza = { giro: 0.04, asiente: -0.03, ladea: -0.05 }; pr.ojos = { abiertos: 1, x: 0, y: 0.05, feliz: 0.35 }; pr.cejas = { alto: 0.9, ang: 0.35 }; pr.boca = { sonrisa: 0.9, abierta: 0, ancho: 1.1 }; HAB(pr, t, [["pa6"]], 0.7); return pr;
  }
  if (t < P2) {
    if (pa === "P4") { // dibuja la flecha en el almanaque con la derecha
      const u = eio(sg(t, T.marca, T.marca + TRAZO)); Object.assign(pr, { x: PALM.x - 0.1 * u, z: PALM.z, giro: PALM.giro, inclina: 0.08, marca: 1, manoI: [0.24, 0.3, 0.24], codoI: [0.9, -0.7, -0.1] }); pr.cabeza = { giro: 0.05, asiente: 0.04 + 0.04 * u, ladea: 0.04 }; pr.ojos = { abiertos: 1, x: 0, y: -0.1, feliz: 0.2 }; pr.cejas = { alto: 0.6, ang: 0.3 }; pr.boca = { sonrisa: 0.3, abierta: 0, ancho: 0.9 }; return pr; }
    // P4b: la pregunta, sincera, con el almanaque al lado
    Object.assign(pr, { x: 1.0, z: PALM.z + 0.12, giro: 0.14, marcaMano: 1, inclina: 0.05, manoI: [0.2, 0.32, 0.4], codoI: [0.9, -0.7, -0.1], manoD: [-0.24, 0.33, 0.34], codoD: [-0.9, -0.6, -0.1] });
    const u = sg(t, T.pa8 + 1.2, T.pa8 + 1.5); pr.cabeza = { giro: 0.05, asiente: 0.0, ladea: lerp(0.05, 0.13, u) }; pr.ojos = { abiertos: 1, x: 0, y: 0.05, feliz: 0.15 }; pr.cejas = { alto: lerp(0.8, 1.05, u), ang: 0.6 }; pr.boca = { sonrisa: 0.35, abierta: 0, ancho: 0.95 }; HAB(pr, t, [["pa8"]], 0.62); return pr;
  }
  // ---- parte 2: tranquila ----
  pr.ojos = { abiertos: 1, x: 0, y: 0, feliz: 0.3 }; pr.cejas = { alto: 0.4, ang: 0.25 }; pr.boca = { sonrisa: 0.6, abierta: 0, ancho: 1.05 };
  if (t < T.q3) { // Q2: cierra las cajas
    const w = Math.sin((t - T.q2) * 5.5) * 0.03; pr.cierraCaja = 1; pr.manoI = [0.2, 0.62 + w, 0.4]; pr.manoD = [-0.12, 0.62 - w, 0.42]; pr.codoI = [0.9, -0.5, -0.1]; pr.codoD = [-0.9, -0.5, -0.1]; pr.cabeza = { giro: 0.1, asiente: 0.22, ladea: 0.05 }; pr.ojos.y = -0.4;
    if (t > T.mi13 + 0.9) { const u = eio(sg(t, T.mi13 + 0.9, T.mi13 + 1.2)); pr.cabeza = { giro: lerp(0.1, 0.55, u), asiente: lerp(0.22, 0.04, u), ladea: 0.06 }; pr.ojos = { abiertos: 1, x: 0.4 * u, y: lerp(-0.4, 0, u), feliz: 0.35 }; }
    HAB(pr, t, [["pa14"]]); return pr;
  }
  if (t < T.q3p) { // Q3: la vista en la tablet
    pr.manoI = [0.22, 0.57, 0.36]; pr.manoD = [-0.14, 0.56, 0.38]; pr.codoI = [1, -0.12, -0.15]; pr.codoD = [-1, -0.12, -0.15]; if (pa === "Q3b") { pr.manoI = [0.23, 0.5, 0.27]; pr.manoD = [-0.21, 0.49, 0.28]; pr.codoI = [0.3, -1, -0.1]; pr.codoD = [-0.3, -1, -0.1]; } pr.cabeza = { giro: pa === "Q3" ? 0.16 : 0.4, asiente: 0.28, ladea: 0.04 }; pr.ojos = { abiertos: 0.95, x: 0.3, y: -0.6, feliz: 0.1 }; pr.cejas = { alto: 0.5, ang: 0.45 }; pr.boca = { sonrisa: 0.4, abierta: 0, ancho: 1 }; HAB(pr, t, [["pa16"]]); return pr; }
  const mira = (P, y = 1.62) => { const m = mirar(pr.x, pr.z, pr.giro, V3(P.x, y, P.z)); pr.cabeza = { ...m.cabeza, asiente: m.cabeza.asiente - 0.02 }; pr.ojos = { ...m.ojos, abiertos: 1, feliz: 0 }; };
  if (t < T.q3e) { // levanta la vista de a poco: la corona
    const u = eio(sg(t, T.q3p + 0.05, T.q3p + 0.5)); pr.manoI = [0.22, 0.57, 0.36]; pr.manoD = [-0.14, 0.56, 0.38]; pr.codoI = [1, -0.12, -0.15]; pr.codoD = [-1, -0.12, -0.15]; if (pa === "Q3b") { pr.manoI = [0.23, 0.5, 0.27]; pr.manoD = [-0.21, 0.49, 0.28]; pr.codoI = [0.3, -1, -0.1]; pr.codoD = [-0.3, -1, -0.1]; } pr.cabeza = { giro: lerp(0.16, 0.03, u), asiente: lerp(0.3, -0.13, u), ladea: 0.03 }; pr.ojos = { abiertos: 1, x: lerp(0.3, 0, u), y: lerp(-0.6, 0.45, u), feliz: 0 }; pr.cejas = { alto: lerp(0.2, 1.25, u), ang: 0.3 }; pr.boca = { sonrisa: 0, abierta: 0.32 * u, ancho: lerp(1, 0.72, u) }; return pr; }
  if (t < T.q3r) { pr.apunta = t < T.q3t ? eio(sg(t, T.pa18 + 0.1, T.pa18 + 0.4)) : 1; mira(RL.me, 1.5); pr.cejas = { alto: 0.9, ang: 0.45 }; pr.boca = { sonrisa: 0.15, abierta: 0, ancho: 0.95 }; HAB(pr, t, [["pa18"]]); return pr; }
  if (t < T.c) { const m = poseMelchor(t, pa); mira(m, 1.45); pr.ojos.feliz = 0.5; pr.cejas = { alto: 0.9, ang: 0.3 }; pr.boca = { sonrisa: 1, abierta: 0.25, ancho: 1.15 }; return pr; }
  // el cierre: a cámara, cálida
  Object.assign(pr, { x: -0.68, z: 0.35, giro: 0.36, inclina: 0.02, ...BRAZOS.costado }); pr.manoI = [0.17, 0.3, 0.33]; pr.codoI = [0.5, -1, -0.2]; pr.manoD = [-0.26, 0.33, 0.33]; pr.codoD = [-0.9, -0.6, -0.1];
  pr.cabeza = { giro: 0.02, asiente: -0.02, ladea: 0.06 }; pr.ojos = { abiertos: 1, x: 0, y: 0.05, feliz: 0.3 }; pr.cejas = { alto: 0.35, ang: 0.2 }; pr.boca = { sonrisa: 0.65, abierta: 0, ancho: 1.05 }; HAB(pr, t, [["pa20"]]); return pr;
}
// ---------- Mica ----------
function poseMica(t, pa) {
  const pr = { x: MI2.x, y: 0, z: MI2.z, giro: MI2.giro, inclina: 0.04, ...CARA.neutra, ...BRAZOS.costado, t }; pr.cejas = { alto: 0.5, ang: 0.4 }; pr.boca = { sonrisa: 0.1, abierta: 0, ancho: 1 };
  const aPao = (P) => { const m = mirar(pr.x, pr.z, pr.giro, V3(P.x + 0.1, 1.42, P.z)); pr.cabeza = m.cabeza; pr.ojos = { ...m.ojos, abiertos: 1, feliz: 0.1 }; };
  if (t < P2) { // P2: con otro celular; lee y mira a Paola
    pr.celular = 1; pr.manoI = [0.09, 0.5, 0.34]; pr.manoD = [-0.09, 0.5, 0.34]; const u = eio(sg(t, T.mi5 - 0.05, T.mi5 + 0.2)); aPao(PA); const c = pr.cabeza, o = pr.ojos; pr.cabeza = { giro: lerp(0, c.giro * 0.85, u), asiente: lerp(0.32, 0.05, u), ladea: 0.05 }; pr.ojos = { abiertos: 1, x: o.x * u, y: lerp(-0.6, 0, u) }; HAB(pr, t, [["mi5"]]); return pr; }
  if (t < T.q3) { pr.manoI = [0.2, 0.56, 0.34]; pr.manoD = [-0.2, 0.54, 0.34]; aPao(PA); pr.cabeza.giro *= 0.85; pr.cejas = { alto: 0.85, ang: 0.45, asim: 0.3 }; pr.boca.sonrisa = 0.25; HAB(pr, t, [["mi13"]]); return pr; }
  // Q3: quieta, con la boca abierta
  Object.assign(pr, pa === "Q3p" ? MI3P : pa === "Q3e" ? { x: -0.45, z: -1.1, giro: MI3.giro } : MI3); pr.manoI = [0.2, 0.5, 0.32]; pr.manoD = [-0.2, 0.5, 0.32]; const m = mirar(pr.x, pr.z, pr.giro, V3(RL.me.x, 1.6, RL.me.z)); pr.cabeza = m.cabeza; pr.ojos = { ...m.ojos, abiertos: 1 };
  const u = eio(sg(t, T.q3 + 0.5, T.q3 + 0.9)); pr.cejas = { alto: lerp(0.4, 1.2, u), ang: 0.35 }; pr.boca = { sonrisa: 0, abierta: 0.75 * u, ancho: lerp(1, 0.75, u) };
  if (t >= T.q3r) { const q = poseMelchor(t, pa), k = mirar(pr.x, pr.z, pr.giro, V3(q.x, 1.4, q.z), 1.48, 1.0); pr.cabeza = k.cabeza; pr.ojos = { ...k.ojos, abiertos: 1, feliz: 0.4 }; pr.boca = { sonrisa: 0.9, abierta: 0.4, ancho: 1.1 }; }
  return pr;
}
// ---------- los Reyes ----------
const reyBase = (P, t, f = 0) => ({ x: P.x, y: 0, z: P.z, giro: P.giro, inclina: 0.01, ...CARA.neutra, ...BRAZOS.costado, t: t + f, cabeza: { giro: 0, asiente: 0.02, ladea: 0.015 * Math.sin(t * 0.8 + f) }, ojos: { abiertos: 1, x: 0, y: 0, feliz: 0.1 }, cejas: { alto: 0.35, ang: 0.35 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 1 } });
const miraP = (pr, P, u = 1, y = 1.52, lim = 0.85) => { const m = mirar(pr.x, pr.z, pr.giro, V3(P.x, y, P.z), 1.52, lim); pr.cabeza = { giro: lerp(pr.cabeza.giro, m.cabeza.giro, u), asiente: lerp(pr.cabeza.asiente, m.cabeza.asiente, u), ladea: pr.cabeza.ladea }; pr.ojos = { ...pr.ojos, x: lerp(pr.ojos.x, m.ojos.x, u), y: lerp(pr.ojos.y, 0, u) }; };
const pulso = (t, a, b, r = 0.18) => eio(sg(t, a, a + r)) * (1 - eio(sg(t, b, b + r)));
const RIDE = (t) => { const u = sg(t, T.q3r - 0.04, T.c + 0.1); return { x: lerp(1.98, -0.98, u), z: 1.95 }; };
function poseMelchor(t, pa) {
  if (t < T.p4e + 0.01 || (t >= P2 && t < T.q2)) {
    const pr = reyBase(RD.me, t); pr.celular = 1; pr.manoI = [0.2, 0.45, 0.42]; pr.codoI = [0.9, -0.8, -0.1]; pr.manoD = [-0.27, 0.0, 0.16];
    pr.cabeza = { giro: 0.12, asiente: 0.11, ladea: 0.03 }; pr.ojos.y = -0.35; pr.ojos.x = 0.25; pr.cejas = { alto: 0.55, ang: 0.35 };
    if (t < T.p1b || (t >= P2 && t < T.q1i)) { pr.ojos.y = -0.12; pr.cabeza.asiente = 0.07; }
    if (pa === "P1c") { // mira a Gaspar, mira a Baltasar, contesta
      const a = pulso(t, T.p1c + 0.08, T.p1c + 0.32, 0.14), b = pulso(t, T.p1c + 0.4, T.me3 - 0.1, 0.16); pr.cabeza.giro += 0.5 * a + 0.78 * b; pr.ojos.x = 0.5 * a + 0.75 * b; pr.ojos.y = lerp(-0.35, 0, Math.max(a, b)); pr.cabeza.asiente = lerp(0.12, 0.02, Math.max(a, b)); }
    if (pa === "P2e") { pr.cejas = { alto: 0.3, ang: 0.6 }; pr.boca.sonrisa = -0.15; pr.cabeza.asiente = 0.2; pr.ojos.y = -0.6; }
    if (pa === "P3v") { pr.cabeza = { giro: 0.02, asiente: 0.05, ladea: 0.06 }; pr.ojos = { abiertos: 0.9, x: 0, y: -0.1, feliz: 0.2 }; pr.cejas = { alto: 0.5, ang: 0.65 }; pr.boca.sonrisa = 0.15; }
    if (pa === "P4c") { pr.manoI = [0.2, 0.33, 0.38]; pr.giro = 0.05; pr.cejas = { alto: 0.7, ang: 0.35 }; pr.boca.sonrisa = -0.05; pr.ojos.y = 0; pr.cabeza.asiente = 0.0; const b = 1 - eio(sg(t, T.ba9 - 0.18, T.ba9)); pr.cabeza.giro = lerp(0.6, 0.45, b); pr.ojos.x = lerp(0.6, 0.5, b); }
    if (pa === "Q1v") { pr.cabeza = { giro: 0.12, asiente: -0.02, ladea: 0.05 }; pr.ojos = { abiertos: 1, x: 0, y: 0, feliz: 0.45 }; pr.cejas = { alto: 1, ang: 0.4 }; pr.boca = { sonrisa: 0.95, abierta: 0, ancho: 1.1 }; }
    if (pa === "Q1b") { pr.giro = 0.35; miraP(pr, RD.ba); pr.cejas = { alto: 0.6, ang: 0.6 }; }
    HAB(pr, t, [["me1"], ["me3"], ["me7"], ["me1b", "me1"], ["me10"], ["me11"]], 0.85); return pr;
  }
  if (t < T.q3r) { // en el local
    const u = eio(sg(t, T.q3 - 0.1, T.q3 + 0.55)), pr = reyBase(RL.me, t); pr.x += 0.55 * (1 - u); pr.z -= 0.5 * (1 - u); pr.paso = (1 - u) * 0.8; miraP(pr, PA, 1, 1.45); pr.manoI = [0.22, 0.24, 0.26]; pr.manoD = [-0.22, 0.24, 0.26]; pr.codoI = [0.9, -0.7, -0.1]; pr.codoD = [-0.9, -0.7, -0.1];
    if (pa === "Q3") { pr.giro = -0.92; pr.cabeza = { giro: -0.3, asiente: 0.06, ladea: 0.02 }; pr.ojos.x = -0.5; }
    if (pa === "Q3m") { pr.cejas = { alto: 0.35, ang: 0.2 }; pr.boca.sonrisa = 0.1; pr.cabeza = { giro: 0.0, asiente: 0.02, ladea: 0 }; pr.ojos = { abiertos: 1, x: 0, y: -0.05, feliz: 0 }; }
    if (pa === "Q3t") { // mira a Gaspar, mira a Baltasar; los dos miran para otro lado
      const a = pulso(t, T.q3t + 0.04, T.q3t + 0.26, 0.14), b = pulso(t, T.q3t + 0.34, T.me19 - 0.12, 0.14); pr.giro = -0.35; pr.cabeza = { giro: -0.12 + 0.55 * a + 0.85 * b, asiente: 0.04 + 0.12 * sg(t, T.me19 - 0.1, T.me19 + 0.1), ladea: 0.03 }; pr.ojos = { abiertos: 1, x: 0.6 * Math.max(a, b) - 0.25 * (1 - Math.max(a, b)), y: 0, feliz: 0 }; pr.cejas = { alto: 0.75, ang: 0.75 }; pr.boca.sonrisa = 0.05; }
    HAB(pr, t, [["me15"], ["me17"]], 0.85); HAB(pr, t, [["me19"]], 0.6); return pr;
  }
  const q = RIDE(t), pr = reyBase({ ...q, giro: -Math.PI / 2 }, t); Object.assign(pr, { y: 0.105, monta: 1, vuelo: 0.95, inclina: 0.14, respira: 0, ladea: 0.02 * Math.sin(t * 9) }); pr.cabeza = { giro: 0.8, asiente: -0.08, ladea: 0.06 }; pr.ojos = { abiertos: 1, x: 0.3, y: 0.05, feliz: 0.5 }; pr.cejas = { alto: 1, ang: 0.35 }; pr.boca = { sonrisa: 1, abierta: 0.75, ancho: 1.15 }; return pr;
}
function poseGaspar(t, pa) {
  if (t < T.q2) {
    const pr = reyBase(RD.ga, t, 1.3); pr.cejas = { alto: 0.3, ang: 0.25 };
    if (pa === "P1c") { const a = pulso(t, T.p1c + 0.08, T.p1c + 0.7); miraP(pr, RD.me, a); pr.cejas.alto = 0.3 + 0.4 * a; } else if (pa === "P4c") { const b = eio(sg(t, T.ba9 - 0.18, T.ba9)); miraP(pr, b < 0.5 ? RD.me : RD.ba, b < 0.5 ? 1 - 2 * b : 2 * b - 1, 1.55, 0.7); pr.cejas = { alto: 0.8, ang: 0.35, asim: 0.3 }; pr.boca.sonrisa = -0.1; } else miraP(pr, RD.me, 0.75, 1.3);
    if (pa === "Q1v") { pr.boca = { sonrisa: 0.95, abierta: 0, ancho: 1.1 }; pr.cejas.alto = 0.9; } return pr;
  }
  const u = eio(sg(t, T.q3 - 0.05, T.q3 + 0.62)), pr = reyBase(RL.ga, t, 1.3); pr.x += 0.4 * (1 - u); pr.z -= 0.6 * (1 - u); pr.paso = (1 - u) * 0.8; miraP(pr, PA, 0.8, 1.45);
  if (pa === "Q3t") { pr.giro = -0.25; const b = eio(sg(t, T.q3t + 0.26, T.q3t + 0.42)); pr.cabeza = { giro: lerp(-0.3, 0.45, b), asiente: lerp(0.02, -0.34, b), ladea: 0.05 }; pr.ojos = { abiertos: 1, x: lerp(-0.4, 0.5, b), y: 0.7 * b }; pr.boca = { sonrisa: 0, abierta: 0.12 * b, ancho: 0.65 }; pr.cejas = { alto: 0.9, ang: 0.3 }; }
  if (t >= T.q3r) { miraP(pr, RIDE(t), 1, 1.4, 1.1); pr.giro = -0.6; pr.boca = { sonrisa: 0.9, abierta: 0.2, ancho: 1.1 }; } return pr;
}
function poseBaltasar(t, pa) {
  if (t < T.q2) {
    const pr = reyBase(RD.ba, t, 2.1); pr.cejas = { alto: 0.4, ang: 0.3 };
    if (pa === "P1c") { const a = pulso(t, T.p1c + 0.34, T.p1c + 0.95), n = pulso(t, T.p1c + 0.5, T.p1c + 0.64, 0.1); miraP(pr, RD.me, a); pr.cabeza.asiente += 0.2 * n; pr.boca.sonrisa = 0.4; }
    else if (pa === "P4c") { const b = eio(sg(t, T.ba9 - 0.3, T.ba9 - 0.06)); miraP(pr, RD.ga, 1 - b, 1.55, 0.7); pr.giro = -0.12; pr.cejas = { alto: lerp(0.7, 0.45, b), ang: 0.25, asim: 0.2 }; pr.boca.sonrisa = 0.12; if (b > 0) { pr.cabeza = { giro: lerp(pr.cabeza.giro, 0.0, b), asiente: 0.03, ladea: 0.02 }; pr.ojos = { abiertos: 1, x: 0, y: 0, feliz: 0.15 * b }; } }
    else if (pa === "Q1b") { miraP(pr, RD.me, 0.35, 1.4); pr.cejas = { alto: 0.6, ang: 0.25 }; pr.boca.sonrisa = 0.45; pr.manoD = [-0.3, 0.42, 0.3]; pr.codoD = [-0.9, -0.6, -0.1]; pr.manoD = [-0.33, lerp(-0.05, 0.42, eio(sg(t, T.ba12 - 0.05, T.ba12 + 0.2))), 0.3]; }
    else miraP(pr, RD.me, 0.75, 1.3);
    if (pa === "Q1v") { pr.boca = { sonrisa: 0.9, abierta: 0, ancho: 1.1 }; pr.cejas.alto = 0.8; }
    HAB(pr, t, [["ba9"], ["ba12"]], 0.85); return pr;
  }
  const u = eio(sg(t, T.q3 + 0.0, T.q3 + 0.7)), pr = reyBase(RL.ba, t, 2.1); pr.x += 0.3 * (1 - u); pr.z -= 0.6 * (1 - u); pr.paso = (1 - u) * 0.8; miraP(pr, PA, 0.7, 1.45);
  if (pa === "Q3t") { pr.giro = -0.45; const b = eio(sg(t, T.q3t + 0.44, T.q3t + 0.6)); pr.cabeza = { giro: lerp(-0.25, 0.75, b), asiente: lerp(0.02, -0.3, b), ladea: -0.04 }; pr.ojos = { abiertos: 1, x: lerp(-0.4, 0.6, b), y: 0.7 * b }; pr.boca = { sonrisa: -0.05, abierta: 0, ancho: 0.8 }; pr.cejas = { alto: 0.9, ang: 0.25 }; }
  if (t >= T.q3r) { miraP(pr, RIDE(t), 1, 1.4, 1.1); pr.giro = -0.8; pr.boca = { sonrisa: 0.9, abierta: 0, ancho: 1.1 }; } return pr;
}
// ---------- el camello ----------
function poseCamello(t, pa) {
  if (t < T.q2) {
    const c = { ...CAMD, t, mastica: 1, parpado: 0.4 + 0.45 * Math.max(0, Math.sin(t * 1.7) - 0.93) / 0.07, gira: -0.12 + 0.08 * Math.sin(t * 0.7), asiente: 0.1, mira: [0.2, -0.2] };
    if (pa === "P2e") return { ...c, mastica: 0, parpado: 1, asiente: 0.42 + 0.03 * Math.sin(t * 2.6), ladea: 0.16 };
    if (pa === "P4c") return { ...c, y: c.y - 1.5 * eio(sg(t, T.ba9 - 0.34, T.ba9 + 0.0)), mastica: 1 - sg(t, T.ba9 - 0.1, T.ba9), gira: 0.1 };
    if (pa === "Q1b") return { ...c, y: c.y - 0.95 };
    if (pa === "P4e") { const d = t - T.p4e, u = 1, n = d > 0.3 ? Math.sin((d - 0.3) * 13) * 0.4 * (1 - sg(d, 0.9, 1.03)) : 0; return { ...c, mastica: 0, giro: 0, gira: lerp(-0.25, 0, u) + n, asiente: 0.0, parpado: 0.34, mira: [-n * 0.9, 0.05], ladea: n * 0.12 }; }
    return c;
  }
  const c = { ...CAML, t, mastica: 1, parpado: 0.38, gira: 0.1, asiente: 0.12, mira: [0.2, 0] }; const u = eio(sg(t, T.q3 + 0.1, T.q3 + 0.8)); c.z -= 0.9 * (1 - u); c.mastica = pa === "QC" ? 1 : 0.6;
  if (t >= T.q3r && t < T.c) { const q = RIDE(t); c.gira = cl(Math.atan2(q.x - c.x, q.z - c.z), -0.9, 0.9); c.asiente = 0.22; c.parpado = 0.2; c.mira = [0, -0.2]; }
  if (pa === "QC") { c.gira = 0.12; c.asiente = 0.1 + 0.03 * Math.sin(t * 3); c.pasto = 1; }
  return c;
}

// ================= GLOBOS Y RÓTULOS =================
const LILA = "#ef9a8f";
const GL = {
  me1: crearGlobo(["Buenas. ¿Llega", "para [Reyes?]"], 74), pa2: crearGlobo(["¿A qué", "[departamento?]"], 84), me3: crearGlobo(["A [los 19.]"], 104), pa4: crearGlobo(["Te averiguo."], 96),
  mi5: crearGlobo(["Pao, ¿llega", "a [Salto?]"], 84), pa4b: crearGlobo(["Te averiguo."], 96), esc: crearGlobo(["escribiendo…"], 80, { cab: { cv: AVATAR.paola, nombre: "Casa Pao" } }),
  pa6: crearGlobo(["¡Averigüé!"], 96, { minW: 660 }), pa6b: crearGlobo(["A Rivera llega…"], 78, { minW: 660 }), me7: crearGlobo(["Reyes es", "[el 6.]"], 100), pa8: crearGlobo(["¿Y no lo pueden [correr,]", "como los feriados?"], 68), ba9: crearGlobo(["Ese [no se corre.]"], 86),
  me10: crearGlobo(["[¡Llega!]"], 112), ba12: crearGlobo(["Ese lo pasamos", "a [buscar.]"], 84), mi13: crearGlobo(["¿Hoy nadie", "[pregunta?]"], 84), pa14: crearGlobo(["Ya lo [leyeron.]"], 88, { cab: { cv: AVATAR.paola, nombre: "Paola" } }),
  me15: crearGlobo(["Venimos", "a [retirar.]"], 76), pa16: crearGlobo(["¿A nombre", "de quién?"], 88), me17: crearGlobo(["Melchor."], 104), pa18: crearGlobo(["¿Y el otro a qué", "[departamento] va?"], 76), me19: crearGlobo(["Ese es [mío.]"], 104), me19a: crearGlobo(["Ese es…"], 104, { minW: 742 }),
};
const ROT = {
  plata: crearRotulo([["12 no esperaron", null, 66], ["$ 22.680", LILA, 132], ["que no vendiste", null, 60]], 60),
  antes: crearRotulo([["Si no llega, te lo dice", null, 66], ["antes de pagar", "#5ce611", 84]], 66),
  retira: crearRotulo([["Melchor", null, 104], ["retira 2 ✓", "#5ce611", 92]], 80),
};

// ================= CÁMARA =================
const dirC = (P, ang, d) => [P.x + Math.sin(ang) * d, P.z + Math.cos(ang) * d];
const camA = (P, ang, d, y, my, fov, ac = 0.05, dx = 0) => (k) => { const [x, z] = dirC(P, ang, d * (1 - ac * k)); return [x, y, z, P.x + dx * Math.cos(ang), my, P.z - dx * Math.sin(ang), fov]; };
const CAM_D0 = (k) => [DX + lerp(0.15, 0.14, k), 1.5, lerp(4.95, 4.85, k), DX + 0.15, 1.64, 0, 41];         // el cuadro 0 (y el de Q1)
const CAM_D2 = (k) => [DX + 0.12, 1.48, lerp(4.9, 4.75, k), DX + 0.15, 1.6, 0, 40];
const CAM_PAO = camA(PA, 1.18, 2.65, 1.84, 1.45, 41), CAM_PAOCU = camA(PA, 1.22, 2.5, 1.74, 1.42, 35);
const CAM_MI = camA(MI2, 1.05, 2.45, 1.56, 1.42, 40, 0.05, 0.05), CAM_P3 = camA(PA, 0.95, 2.55, 1.58, 1.46, 42, 0.05, -0.12);
const CAM_ME = camA(RD.me, 0.1, 2.35, 1.46, 1.42, 40, 0.06);
const CAM_ALM = (k) => [1.76, 1.5, lerp(PZ0 + 2.42, PZ0 + 2.3, k), 1.76, 1.5, PZ0, 41], CAM_ALM2 = (k) => [1.36, 1.54, lerp(0.3, 0.16, k), 1.27, 1.42, PZ0 + 0.6, 43];
const CAM_TRES = (k) => { const u = eio(cl((k - 0.42) / 0.4)); return [lerp(DX + 0.34, DX + 0.8, u), lerp(1.45, 1.55, u), lerp(5.4, 3.0, u), lerp(DX + 0.34, RD.ba.x, u), lerp(1.36, 1.5, u), 0, lerp(40, 38, u)]; };
const CAM_CAM = (k) => [CAMD.x + 0.05, 2.12, CAMD.z + lerp(3.1, 2.9, k), CAMD.x, 2.06, CAMD.z, 34];
const CAM_MI2 = camA(MI2, 1.05, 2.55, 1.76, 1.5, 40, 0.05, 0.05);
const CAM_BA = camA(RD.ba, -0.3, 2.5, 1.55, 1.5, 38, 0.05, -0.08);
const CAM_G = (k) => [0.62, 1.8, lerp(4.45, 4.3, k), 0.46, 1.36, -0.8, 56];
const CAM_MEL = camA(RL.me, -1.25, 2.0, 1.56, 1.6, 40, 0.07);
const CAM_Q3P = (k) => { const [x, z] = dirC({ x: PA.x, z: -0.16 }, 1.32, lerp(2.75, 2.62, k)); return [x, 1.6, z, PA.x, 1.36, -0.13, 45]; };
const CAM_Q3E = (k) => [lerp(1.95, 1.9, k), 1.75, lerp(3.55, 3.4, k), -0.24, 1.12, 0.5, 49];
const CAM_Q3T = (k) => [lerp(0.5, 0.52, k), 1.6, lerp(3.15, 2.95, k), 1.24, 1.52, -0.3, 45];
const CAM_R = (k) => [0.62, 1.7, 5.75, 0.5, 1.12, 0, 50];
const CAM_C = (k) => [-0.2, 1.55, lerp(2.75, 2.62, k), -0.37, 1.08, 0.1, 47];
const PLANOS = [];
const P = (n, a, cam) => PLANOS.push([n, a, cam]);
P("P1", 0, CAM_D0); P("P1b", T.p1b, CAM_PAO); P("P1c", T.p1c, CAM_D2); P("P1d", T.p1d, CAM_PAOCU);
P("P2", T.p2, CAM_MI); P("P2b", T.p2b, CAM_PAO); P("P2c", T.p2c, null); P("P2e", T.p2e, CAM_D2);
P("P3", T.p3, CAM_P3); P("P3i", T.p3i, null); P("P3v", T.p3v, CAM_ME);
P("P4", T.p4, CAM_ALM); P("P4b", T.p4b, CAM_ALM2); P("P4c", T.p4c, CAM_TRES); P("P4e", T.p4e, CAM_CAM);
P("Q1", P2, CAM_D0); P("Q1i", T.q1i, null); P("Q1v", T.q1v, CAM_ME); P("Q1p", T.q1p, null); P("Q1b", T.q1b, CAM_BA); P("Q1r", T.q1r, null);
P("Q2", T.q2, CAM_MI2); P("Q2i", T.q2i, null);
P("Q3", T.q3, CAM_G); P("Q3b", T.q3b, camA(PA, 1.98, 2.6, 1.72, 1.42, 40)); P("Q3m", T.q3m, CAM_MEL); P("Q3p", T.q3p, CAM_Q3P); P("Q3e", T.q3e, CAM_Q3E); P("Q3t", T.q3t, CAM_Q3T); P("Q3r", T.q3r, CAM_R);
P("QC", T.c, CAM_C);
PLANOS.forEach((p, i) => { const f = p[0] === "P4e" ? P1 : PLANOS[i + 1]?.[1] ?? DUR; p.push(f); if (f - p[1] < 0.5) console.error(`plano corto: ${p[0]} (${(f - p[1]).toFixed(2)} s)`); });
const _m = new THREE.Vector3();
let planoActual = "P1";
function ponerCam(v, t, quieta = false) {
  const mano = quieta ? 0 : Math.sin(t * 0.9) * 0.003; camera.up.set(0, 1, 0);
  camera.position.set(v[0] + mano, v[1] + (quieta ? 0 : Math.sin(t * 0.67) * 0.002), v[2]); camera.fov = v[6]; camera.updateProjectionMatrix(); camera.lookAt(_m.set(v[3], v[4], v[5]));
}
function planoEn(t) { let i = 0; while (i + 1 < PLANOS.length && PLANOS[i + 1][1] <= t) i++; return PLANOS[i]; }
// de frente a una pantalla (plano local del objeto) que llena `llena` del alto; dy corre el objeto hacia abajo (fracción del alto del cuadro)
function inserto(obj, alto, llena, fov, k, dy = 0) {
  obj.updateMatrixWorld(true); const c = obj.localToWorld(V3(0, 0, 0)), n = V3(0, 0, 1).transformDirection(obj.matrixWorld), up = V3(0, 1, 0).transformDirection(obj.matrixWorld);
  const d = (alto / llena / (2 * Math.tan((fov * D2R) / 2))) * (1.045 - 0.045 * k); c.addScaledVector(up, (dy * alto) / llena);
  camera.position.copy(c).addScaledVector(n, d); camera.fov = fov; camera.updateProjectionMatrix(); camera.up.copy(up); camera.lookAt(c);
}

// ================= RENDER =================
const _a = new THREE.Vector3();
const manoW = (per, i, off = [0, 0, 0]) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.localToWorld(V3(...off)); };
// el celular entre las dos manos, con las manos en sus bordes (la pantalla hacia `mira`)
function celDosManos(cel, per, pp, mira) {
  const y = (pp.manoI[1] + pp.manoD[1]) / 2, z = pp.manoI[2]; per.raiz.updateMatrixWorld(true);
  cel.visible = true; cel.position.copy(per.cuerpo.localToWorld(V3(0, y + 0.09, z + 0.05))); cel.lookAt(mira); cel.updateMatrixWorld(true);
  const W2 = (0.08 * CEL_K) / 2 + 0.012, a = aCuerpo(per, cel.localToWorld(V3(W2, -0.045, -0.004))), b = aCuerpo(per, cel.localToWorld(V3(-W2, -0.045, -0.004))), [i, d] = a[0] > b[0] ? [a, b] : [b, a];
  pp.manoI = i; pp.manoD = d; pp.codoI = [0.9, -0.7, -0.1]; pp.codoD = [-0.9, -0.7, -0.1]; per.poner(pp);
}
// el celular en una mano (i: 0 izquierda, 1 derecha), parado sobre la palma y mirando a la cara
// (r1) `cel` apoyado en la palma: la mano (sin su pulgar) queda detrás y el agarre asoma por los bordes
function apoyarCel(cel, per, i, mira, gira = 0) {
  const ag = cel === celM ? AGARRE_M : AGARRE_P, b = per.brazos[i], m = b.mano.localToWorld(V3(0, -0.045, 0)); ag.visible = true; ag.scale.x = i ? -1 : 1; if (gira) 0; b.mano.children.forEach((o, k) => { if (k !== 0 && k !== 2) o.visible = false; });   // (r2) sin pulgar ni nudillos: atravesaban el vidrio
  cel.visible = true; cel.position.copy(m); cel.lookAt(mira); cel.rotateZ(gira); cel.updateMatrixWorld(true); const n = V3(0, 0, 1).transformDirection(cel.matrixWorld), u = V3(0, 1, 0).transformDirection(cel.matrixWorld);
  cel.position.addScaledVector(n, 0.082).addScaledVector(u, 0.052); cel.updateMatrixWorld(true);
}
function celUnaMano(cel, per, i) { per.raiz.updateMatrixWorld(true); const c = caraDe(per), q = camPlano ? c.clone().lerp(camPlano, 0.3) : c; q.y -= 0.03; apoyarCel(cel, per, i, q); }
let camPlano = null;
const ACOSTADO = new THREE.Matrix4().makeBasis(V3(0, 0, 1), V3(1, 0, 0), V3(0, 1, 0));   // acostado en el mostrador, para leer desde el lado de Paola
const acostar = (o, x, z, y = 0.012, gira = 0) => { o.visible = true; o.quaternion.setFromRotationMatrix(ACOSTADO); o.position.set(x, TOP + y, z); if (gira) o.rotateZ(gira); };
const enMano = (obj, per, i, dir, off = 0) => { const m = manoW(per, i, [0, -0.07, 0.02]); obj.visible = true; obj.quaternion.setFromUnitVectors(V3(0, 1, 0), dir.clone().normalize()); obj.position.copy(m).addScaledVector(dir.clone().normalize(), off); };
const duna = new Set(["P1", "P1c", "P2e", "P3v", "P4c", "P4e", "Q1", "Q1i", "Q1v", "Q1p", "Q1b", "Q1r"]), pantallaM = new Set(["Q1i", "Q1p", "Q1r"]);
function renderAt(tIn) {
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn, parte2 = t >= P2;
  paola.cabeza.visible = true;
  const pl = planoEn(t), pa = pl[0], k = sg(t, pl[1], pl[3]); planoActual = pa; camPlano = pl[2] ? V3(...pl[2](k).slice(0, 3)) : null;  const dun = duna.has(pa);
  LOC.visible = !dun; DUNA.visible = dun; for (const l of [cieloDep, tubos, relleno]) l.visible = !dun; for (const l of [cieloN, luna, contra, luzCel]) l.visible = dun;
  scene.background = new THREE.Color(dun ? 0x0e1830 : 0xdcdad0);
  for (const o of [...TODOS.map((p) => p.raiz), camello.raiz, celP, celM, cuaderno, lapicera, marcador]) o.visible = false;
  BOCADO.visible = pa === "QC"; DESPEINE.visible = t >= T.p3 && !parte2; cuaHoja.visible = true;
  PULSO.visible = false; AGARRE_M.visible = AGARRE_P.visible = DEDOS_MARCA.visible = false; for (const p of [paola, melchor]) for (const b of p.brazos) b.mano.children.forEach((o, k) => { if (k !== 2) o.visible = true; });
  if (dun) {    if (!pantallaM.has(pa)) {
      const pm = poseMelchor(t, pa); melchor.raiz.visible = gaspar.raiz.visible = baltasar.raiz.visible = camello.raiz.visible = true;
      melchor.poner(pm); gaspar.poner(poseGaspar(t, pa)); baltasar.poner(poseBaltasar(t, pa)); camello.poner(poseCamello(t, pa));
      { melchor.raiz.updateMatrixWorld(true); const c = caraDe(melchor); apoyarCel(celM, melchor, 0, V3(c.x + 0.42, c.y + 0.02, c.z + 0.62), -0.08); }
      luzCel.position.copy(caraDe(melchor)).add(V3(0.14, -0.28, 0.34)); luzCel.intensity = pa === "P4c" ? 0.3 : 0.5;
      if (pa === "P4c" || pa === "Q1b") camello.raiz.visible = false;   // (r2) el camello queda fuera de estos planos: agachado se leía como un error
      if (pa === "P4e") { melchor.raiz.visible = gaspar.raiz.visible = baltasar.raiz.visible = celM.visible = false; }
      dibujarCelM(!parte2 ? "audio" : pa === "Q1b" ? "artigas" : pa === "Q1v" ? "rivera" : "ficha", 0);
    } else {
      if (pa === "Q1i") { if (t < T.elegir) dibujarCelM("ficha", t >= T.elegir - 0.14 ? 1 : 0); else if (t < T.web2) dibujarCelM("menu", t >= T.rivera - 0.05 ? 2 : 1); else dibujarCelM("rivera", 0); }
      else if (pa === "Q1p") { if (t < T.pago) dibujarCelM("rivera", 1); else if (t < T.lista) dibujarCelM("pagado"); else if (t < T.artigas + 0.1) dibujarCelM("compras", Math.min(18, Math.floor(2 + 16 * sg(t, T.lista + 0.03, T.artigas - 0.22)))); else dibujarCelM("artigas", 0); }
      else dibujarCelM(t < T.retira + 0.1 ? "artigas" : "retirar", t >= T.retira - 0.08 ? 1 : 0);
      ponerPulso(t, [[T.elegir, 514, 816], [T.rivera, 480, 641], [T.pago, 532, 843], [T.retira, 532, 799]]);
      celM.visible = true; celM.position.set(DX, 3.2, 3.0); celM.rotation.set(0, 0, 0); luzCel.intensity = 0;
    }
  } else {
    dibujarTabL(!parte2 ? "off" : t < T.q3 ? "q2" : "q3"); dibujarAlm(t < T.marca ? 0 : sg(t, T.marca, T.marca + TRAZO));
    PEDIDOS.visible = parte2 && t < T.q3; tabL.visible = parte2; MESA.visible = pa === "P2c"; MONOS.visible = t >= T.q3 && pa !== "QC" && pa !== "Q3t"; if (pa === "Q3m") tabL.visible = false; mono2.visible = t < T.q3r; BALDE.visible = PASTO.visible = t >= T.q3;
    cuaFrente.map = t >= T.p3 && !parte2 ? (t >= T.siete && pa !== "P3" ? cuaRivT : cuaRiv0T) : cuaTodosT;
    const pp = posePaola(t, pa); paola.raiz.visible = true; paola.poner(pp);
    if (pp.escribe) { acostar(cuaderno, 0.02, 0.1); enMano(lapicera, paola, 1, V3(-0.35, 1, 0.25), 0); lapicera.position.y = TOP + 0.03; const g = lapicera.position.clone().add(V3(-0.035, 0.1, 0.025)); pp.manoD = aCuerpo(paola, g); paola.poner(pp); celUnaMano(celP, paola, 0); }
    if (pp.enAlto) { const m = manoW(paola, 1); cuaderno.visible = true; cuaderno.position.copy(m).add(V3(-0.02, 0.17, 0.0)); const [cx, cz] = dirC(PA, 0.95, 2.5); cuaderno.lookAt(cx, 1.6, cz); cuaderno.rotateZ(0.09); cuaderno.updateMatrixWorld(true); pp.manoD = aCuerpo(paola, cuaderno.localToWorld(V3(0.0, -CUA_H / 2 - 0.0, -0.035))); paola.poner(pp); celUnaMano(celP, paola, 0); }
    if (pp.marca) { // (r1) la mano va AL marcador: se corrige hasta que el puño queda alrededor del cuerpo
      const u = sg(t, T.marca, T.marca + TRAZO), q = Math.min(1, u / 0.86), [X, Y] = flechaAlm(t < T.marca ? 0 : q), sale = sg(t, T.marca + TRAZO, T.marca + TRAZO + 0.27), tip = enAlm(X, Y, 0.004 + 0.05 * (1 - sg(t, T.p4, T.marca))), d = V3(-0.7, -0.42, 0.55).normalize();
      tip.add(V3(-0.62 * suave(sale), -0.3 * suave(sale), 0.1 * suave(sale)));   // terminado el trazo, la mano sale y deja la flecha limpia
      // primer plano del almanaque: Paola queda fuera de cuadro a la izquierda y entra solo el brazo (el hombro acompaña a la mano)
      const agarre = tip.clone().addScaledVector(d, 0.13), obj = agarre.clone(); Object.assign(pp, { x: agarre.x - 0.3 - 0.215, y: agarre.y - 0.26 - 1.0, z: agarre.z + 0.22, giro: Math.PI, inclina: 0, codoD: [-0.5, -0.9, 0.0], manoI: [0.24, 0, 0.1] }); paola.cabeza.visible = false;
      paola.poner(pp); for (let i = 0; i < 4; i++) { pp.manoD = aCuerpo(paola, obj); paola.poner(pp); const c = manoW(paola, 1, [0, -0.05, 0.0]); obj.add(agarre.clone().sub(c)); }
      const c = manoW(paola, 1, [0, -0.05, 0.0]); marcador.visible = true; { const e = c.clone().sub(tip), L = e.length(); marcador.position.copy(tip); marcador.quaternion.setFromUnitVectors(V3(0, 1, 0), e.normalize()); DEDOS_MARCA.position.y = L - 0.139; }   // la punta SIEMPRE en la línea y el cuerpo por adentro del puño
      DEDOS_MARCA.visible = true; window.__errMarca = c.distanceTo(agarre); }
    if (pp.marcaMano) { DEDOS_MARCA.position.y = -0.1; enMano(marcador, paola, 1, V3(0.25, 1, 0.2), -0.035); celUnaMano(celP, paola, 0); }
    const enMica = ["P2", "Q2", "Q3", "Q3p", "Q3r", "Q3e"].includes(pa);
    if (enMica) { const pm = poseMica(t < T.p2 ? T.p2 - 0.2 : t, pa); mica.raiz.visible = true; mica.poner(pm); if (pm.celular) celDosManos(celP, mica, pm, caraDe(mica)); }
    if (pa === "P2") { celP.visible = true; }
    if (t >= T.q3) {
      const vis = pa !== "Q3b" && pa !== "Q3p" && pa !== "QC"; const pm = poseMelchor(t, pa);
      if (vis) { melchor.raiz.visible = pa !== "Q3e"; gaspar.raiz.visible = baltasar.raiz.visible = pa !== "Q3m" && pa !== "Q3e"; melchor.poner(pm); gaspar.poner(poseGaspar(t, pa)); baltasar.poner(poseBaltasar(t, pa)); }
      if (pm.monta) { mono2.visible = true; mono2.position.set(pm.x - 0.2, 0, pm.z); mono2.rotation.y = -Math.PI / 2; mono2.updateMatrixWorld(true); const [a, b] = mono2.userData.manos.map((v) => aCuerpo(melchor, mono2.localToWorld(v.clone()).add(V3(0.04, 0.03, 0)))); pm.manoI = a; pm.manoD = b; pm.codoI = [0.9, -0.6, -0.2]; pm.codoD = [-0.9, -0.6, -0.2]; melchor.poner(pm); }
      else { mono2.position.set(0.58, 0, 1.16); mono2.rotation.y = 0.42; }
      camello.raiz.visible = pa !== "Q3b" && pa !== "Q3m" && pa !== "Q3t"; camello.poner(poseCamello(t, pa));     }
  }
  camello.lomo.visible = dun;
  scene.updateMatrixWorld(true);
  // ---- cámara ----
  if (pl[2]) ponerCam(pl[2](k), t);
  if (pantallaM.has(pa)) inserto(celM, CEL_H, 0.76, 40, k, 0);
  if (pa === "P2c") { AGARRE_P.visible = false; paola.raiz.visible = lapicera.visible = false; acostar(cuaderno, 0.0, -0.05, 0.016, 0.03); acostar(celP, -0.14, 0.16, 0.018, -0.08); camera.up.set(1, 0, 0); camera.position.set(-0.02, lerp(2.26, 2.2, k), 0.012); camera.fov = 40; camera.updateProjectionMatrix(); camera.lookAt(0.165, TOP, 0.012); }
  if (pa === "P3i") { LOC.visible = false; scene.background.set(0x16243d); paola.raiz.visible = celP.visible = false; cuaderno.position.set(0.3, 1.35, 3.4); cuaderno.rotation.set(0, 0, 0.03); cuaderno.updateMatrixWorld(true); inserto(cuaderno, CUA_H, 0.7, 40, k, 0); }
  if (pa === "Q2i") { for (const p of TODOS) p.raiz.visible = false; PEDIDOS.visible = false; inserto(tabL.userData.pantalla, TAB_H * 0.88, 0.68, 40, k, 0.045); }
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // la portada (r1): un poco más de luz en el camello y un contraluz en la barba de Baltasar
  const port = !!(VERM && VERM.startsWith("cam:")); luzPort.visible = luzPort2.visible = port;
  // ---- globos y rótulos ----
  for (const g of [...Object.values(GL), ...Object.values(ROT)]) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) tarjetas(t, pa);
  renderer.render(scene, camera);
}
function tarjetas(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const dice = (q, per, tv = T[q], dx = 0, minY = 200, hasta = 1e9) => { if (t >= tv - 0.04 && t < hasta) hablar(GL[q], per, ent(tv - 0.04), 1, dx, minY); };
  if (pa === "P1") dice("me1", melchor, T.me1, 0, 505);
  if (pa === "P1b") dice("pa2", paola, T.pa2, 0, 330); if (pa === "P1c") dice("me3", melchor); if (pa === "P1d") dice("pa4", paola);
  if (pa === "P2") dice("mi5", mica); if (pa === "P2b") dice("pa4b", paola, T.pa4b);
  if (pa === "P2c") { if (t >= T.plata) ponerGlobo(ROT.plata, 540, 690, 0.91 * ent(T.plata), null, 2); }
  if (pa === "P2e") { const [x, y] = objPx(celM, V3(0, CEL_H / 2, 0)); ponerGlobo(GL.esc, 380, 480, ent(T.p2e + 0.05), null, 1); }
  if (pa === "P3") { if (t < T.pa6 + CORTE.pa6) dice("pa6", paola, T.pa6, 0, 320); else hablar(GL.pa6b, paola, 1, 1, 0, 320); } if (pa === "P3v") dice("me7", melchor);
  if (pa === "P4b") dice("pa8", paola); if (pa === "P4c") dice("ba9", baltasar);
  if (pa === "Q1") dice("me1", melchor, T.me1b, 0, 320); if (pa === "Q1v") dice("me10", melchor, T.q1v);
  if (pa === "Q1p" && t >= T.rotA) ponerGlobo(ROT.antes, 540, 1500, ent(T.rotA), null, 2);
  if (pa === "Q1b") dice("ba12", baltasar);
  if (pa === "Q2") dice("mi13", mica, T.mi13, 0, 320); if (pa === "Q2i") ponerGlobo(GL.pa14, 540, 250, ent(T.pa14 - 0.04), null, 1);
  if (pa === "Q3") dice("me15", melchor, T.me15, 60, 320); if (pa === "Q3b") dice("pa16", paola); if (pa === "Q3m") dice("me17", melchor);
  if (pa === "Q3p") ponerGlobo(ROT.retira, 540, 1440, ent(T.q3p + 0.05), null, 2);
  if (pa === "Q3e") dice("pa18", paola, T.pa18, 0, 140); if (pa === "Q3t") { if (t < T.me19 + CORTE.me19) dice("me19a", melchor, T.me19); else hablar(GL.me19, melchor, 1 + 0.06 * (1 - sg(t, T.me19 + CORTE.me19, T.me19 + CORTE.me19 + 0.14)), 1, 0, 200); }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, err: window.__errMarca, avisos: AVISOS.slice(), cam: camera.position.toArray().map((v) => +v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
