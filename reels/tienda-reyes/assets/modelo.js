// Capa 3D de tienda-reyes (Three.js r170 local). Base: reels/tienda-cambio (el local de Casa Pao, Paola, Mica, tarjetas pegadas a la
// cámara, regla de burbujas, cámara por planos). Lo nuevo: la duna de noche, los tres Reyes (crearRey) y el camello (crearCamello).
// renderAt(t) es una función pura del tiempo: nada de rAF, Date.now ni azar sin semilla. Se arma con ./mk.sh desde partes/src/.
//   LOCAL (origen, piso y = 0): mostrador a lo largo de z, Paola detrás (x < 0), puerta a la calle al fondo (z = -4,9)
//   DUNA (x = 60): Melchor adelante a la izquierda, Gaspar y Baltasar atrás a la derecha, el camello entre los dos planos
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, DEFECTO, PIEL, MARCA, CARA, BRAZOS, pegarACamara, crearCelular, crearTablet, crearReloj } from "./personajes.js";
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
// el moño (dos lazos y el nudo, las dos puntas), con el origen en la tapa de la caja
function crearMono(m, k = 1, nudoM = m) {
  const g = new THREE.Group();
  for (const s of [-1, 1]) { const l = mesh(new THREE.TorusGeometry(0.03 * k, 0.011 * k, 8, 18), m, s * 0.03 * k, 0.022 * k, 0); l.rotation.set(Math.PI / 2 - 0.5, s * 0.5, 0); l.scale.set(1.3, 1, 1); g.add(l); }
  g.add(mesh(new THREE.SphereGeometry(0.017 * k, 12, 8), nudoM, 0, 0.014 * k, 0));
  for (const s of [-1, 1]) { const c = mesh(new THREE.BoxGeometry(0.022 * k, 0.005, 0.07 * k), m, s * 0.022 * k, 0.004, 0.045 * k); c.rotation.y = s * 0.5; g.add(c); }
  return g;
}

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
    rey: { pelo: 0x241c1a, tunica: 0xe6e1d0, faja: 0xc79a3e, capa: 0x2c5f2b, borde: MARCA.cr, cuello: MARCA.cr, barba: 0.0, grueso: 0.022, melena: 0.21, veta: 0.55, frec: 24, surco: 0.006, onda: 1.4, filo: 0.6, rPunta: 0.17, bigote: 0.62 } },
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
    for (let i = 0; i < 7; i++) { const an = lerp(0.35, Math.PI - 0.35, i / 6), m = mesh(new THREE.ConeGeometry(0.0055, 0.042, 6), pes); const d = V3(Math.cos(an) * 0.9, -0.32, Math.sin(an)).normalize(); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d); m.position.set(Math.cos(an) * 0.052, 0, Math.sin(an) * 0.052).addScaledVector(d, 0.018); lid.add(m); }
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
  semilla = 77;
  for (let i = 0; i < 70; i++) { const u = i / 69, y = lerp(-0.16, -1.0, u), zc = [-0.12, -0.165, -0.17, -0.155, -0.175, -0.25], q = u * 4.99, j = Math.floor(q), z = lerp(zc[j], zc[Math.min(5, j + 1)], q - j) + lerp(0.098, 0.15, u), x = (az() - 0.5) * lerp(0.07, 0.15, u), e = lerp(0.019, 0.034, u); const m = mesh(new THREE.SphereGeometry(1, 10, 10), po, x, y, z - x * x * 4); m.scale.set(e, e * 2.6, e * 0.9); m.rotation.set(-0.32, 0, (az() - 0.5) * 0.5); cuello.add(m); }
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
const crearMonoOK = 1;
scene.background = new THREE.Color(0x35507e);
{ const h = new THREE.HemisphereLight(0xf0f4ff, 0x6a6a78, 1.9); scene.add(h); const d = new THREE.DirectionalLight(0xffffff, 1.9); d.position.set(2, 4, 4); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); Object.assign(d.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3 }); d.shadow.bias = -0.0008; d.shadow.normalBias = 0.01; scene.add(d); const r = new THREE.DirectionalLight(0xbcd4ff, 1.1); r.position.set(-2, 3, -4); scene.add(r); }
const piso = mesh(new THREE.PlaneGeometry(20, 20), mat(0xcdbf9f, 0.95)); piso.rotation.x = -Math.PI / 2; scene.add(piso);
const RR = Object.fromEntries(Object.entries(REYES).map(([k, v]) => [k, crearRey(v)]));
const cam1 = crearCamello(); scene.add(cam1.raiz); for (const k in RR) scene.add(RR[k].raiz);
const cv0 = mat(C.g, 0.45), cv1 = mat(C.gd, 0.5); const mp = crearMonopatin(cv0, cv1); scene.add(mp);
// t = modelo*10 + vista (0 frente, 1 = 3/4, 2 perfil, 3 espalda) + variante*0.1
window.__tresRender = (t) => {
  const k = Math.floor(t / 10 + 1e-6), v = Math.floor(t % 10 + 1e-6), va = Math.round((t % 1) * 10), ang = [0, 0.7, 1.5708, Math.PI][v] ?? 0;
  const n = ["melchor", "gaspar", "baltasar"][k];
  for (const q in RR) RR[q].raiz.visible = q === n || k === 6; cam1.raiz.visible = k === 3 || k === 4 || k === 7; mp.visible = k === 5; piso.visible = k !== 3;
  const cerca = va >= 5; let c;
  if (n) { const p = RR[n]; const po = [{}, { boca: { sonrisa: 0.1, abierta: 0.8, ancho: 1 } }, { cabeza: { asiente: 0.4 }, ...BRAZOS.celular }, { boca: { sonrisa: 0.8, abierta: 0, ancho: 1.05 }, ojos: { abiertos: 1, feliz: 0.3 }, ...BRAZOS.costado }, { vuelo: 1, t: 1, ...BRAZOS.apoyado }][va % 5]; p.poner({ giro: -ang, ...BRAZOS.costado, t: 1, ...po }); c = cerca ? [0, 1.02, 3, 0, 0.9, 0, 40] : [0, 1.5, 1.95, 0, 1.4, 0, 30]; if (cerca) c = [0, 1.1, 3.6, 0, 0.85, 0, 34]; }
  else if (k === 3) { cam1.poner({ giro: -ang, t: va * 0.2, mastica: va === 1 ? 1 : 0, parpado: [0.42, 0.42, 1, 0.3][va] ?? 0.42 }); c = [ang ? -0.12 : 0, 0.05, 2.0, ang ? -0.12 : 0, -0.08, 0.0, 32]; }
  else if (k === 4) { cam1.poner({ y: 2.45, giro: -ang, t: 0 }); c = [0, 1.7, 5.2, 0, 1.5, 0, 38]; }
  else if (k === 5) { mp.rotation.y = -ang; c = [0, 0.8, 1.9, 0, 0.45, 0, 36]; }
  else { let i = 0; for (const q in RR) RR[q].poner({ x: (i++ - 1) * 0.85, giro: 0, ...BRAZOS.costado, t: 1 }); c = [0, 1.35, 4.6, 0, 0.95, 0, 32]; }
  if (window.__cam) c = window.__cam; ponerC(c);
  for (const q in RR) RR[q].ojoLejano(camera.position); renderer.render(scene, camera);
};
function ponerC(v) { camera.position.set(v[0], v[1], v[2]); camera.fov = v[6]; camera.updateProjectionMatrix(); camera.lookAt(v[3], v[4], v[5]); }
window.__tresRender(0);
