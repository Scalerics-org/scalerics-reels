// La vaca 3D de Scalerics (vete-una-preguntita, 31-12): el mismo lenguaje de juguete de personajes.js y perro.js (formas redondeadas, color
// plano, ojos grandes con brillo). Todo es función pura de los parámetros: nada de azar ni relojes.
//   const vaca = crearVaca(); scene.add(vaca.raiz); vaca.poner({ x: 0, z: 0, giro: 0, cab: [0, 1.5, 0.95], cabeza: { giro: 0.2 }, t });
// Coordenadas: pezuñas en y = 0, mira hacia +z, su izquierda es +x; el origen está debajo de los hombros. Cruz a ~1,45 m; hombros de 1,45 m de ancho;
// cabeza de ~0,72 m de largo y ~1,1 m de punta a punta de las orejas.
// Pose: x, y, z, giro · cab [x, y, z] dónde está la nuca (el cuello la sigue) · cabeza { giro, asiente (+ baja), ladea } · orejas [izq, der] -1 echadas
//   para atrás .. 0 horizontales .. 1 paradas · mandi 0..1 abre la boca (muge) · masca 0..1 rumia (función de t) · ojos { x, y, abiertos } · t
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, u) => a + (b - a) * u;
const mat = (color, rough = 0.75, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, ...extra });
const CREMA = "#f6efdd", NAVY = "#1a2338";
function lienzo(w, h, f) { const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"); x.fillStyle = CREMA; x.fillRect(0, 0, w, h); f(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
// una mancha orgánica: polígono suave con radios que varían. Se repite en u ± 1 para que no se corte en la costura
function manchon(x, w, h, u, v, ru, rv, r) { x.fillStyle = NAVY; for (const k of [-1, 0, 1]) { const n = r.length, P = r.map((q, i) => { const a = (i / n) * Math.PI * 2; return [(u + k + Math.cos(a) * ru * q) * w, (v + Math.sin(a) * rv * q) * h]; }); x.beginPath(); for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (!i) { const z = P[n - 1]; x.moveTo((z[0] + a[0]) / 2, (z[1] + a[1]) / 2); } x.quadraticCurveTo(a[0], a[1], m[0], m[1]); } x.closePath(); x.fill(); } }
// un cuerpo por anillos: [[z, ancho/2, alto/2, y], ...], sección superelíptica (e < 1 más cuadrada). u = ángulo desde arriba (0,25 = +x), v = a lo largo
function loft(anillos, seg = 40, e = 0.86) {
  const P = [], U = [], I = [], n = anillos.length;
  anillos.forEach(([z, w, h, y], j) => { for (let i = 0; i <= seg; i++) { const a = (i / seg) * Math.PI * 2, s = Math.sin(a), c = Math.cos(a); P.push(Math.sign(s) * Math.abs(s) ** e * w, y + Math.sign(c) * Math.abs(c) ** e * h, z); U.push(i / seg, j / (n - 1)); } });
  for (let j = 0; j < n - 1; j++) for (let i = 0; i < seg; i++) { const a = j * (seg + 1) + i, b = a + seg + 1; I.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); coser(g, seg, n); return g;
}
// normales suaves también en la costura (la primera y la última columna son el mismo punto)
function coser(g, seg, n) { g.computeVertexNormals(); const N = g.attributes.normal; for (let j = 0; j < n; j++) { const a = j * (seg + 1), b = a + seg, v = new THREE.Vector3(N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)).normalize(); N.setXYZ(a, v.x, v.y, v.z); N.setXYZ(b, v.x, v.y, v.z); } N.needsUpdate = true; }
// anillos suaves: interpola una lista corta de claves (Catmull-Rom)
function suave(K, m) { const out = [], L = K.length - 1; for (let i = 0; i <= m; i++) { const f = (i / m) * L, k = Math.min(L - 1, Math.floor(f)), u = f - k, q = (j) => K[Math.max(0, Math.min(L, j))]; out.push(K[0].map((_, d) => { const a = q(k - 1)[d], b = q(k)[d], c = q(k + 1)[d], e = q(k + 2)[d]; return 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - e) * u * u + (3 * b - a - 3 * c + e) * u * u * u); })); } return out; }

const CABK = 1.3;   // la cabeza, más grande que la proporción real (como las de los personajes)
export function crearVaca() {
  const raiz = new THREE.Group();
  const esf = new THREE.SphereGeometry(1, 32, 22), esfL = new THREE.SphereGeometry(1, 16, 12);
  const M = { cr: mat(0xf6efdd), navy: mat(0x1a2338), rosa: mat(0xeaa79b, 0.55), rosa2: mat(0xd98a80, 0.6), osc: mat(0x4a2420, 0.7), cuerno: mat(0xd9c9a2, 0.5), punta: mat(0x6d5b45, 0.5), pez: mat(0x2a2d38, 0.6), blanco: mat(0xffffff, 0.25), iris: mat(0x3a1f10, 0.2), pup: mat(0x0d0808, 0.15), verde: mat(0x5ce611, 0.5), verde2: mat(0x3fa60a, 0.5), brillo: new THREE.MeshBasicMaterial({ color: 0xffffff }) };
  const mesh = (g, m, x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.castShadow = true; o.receiveShadow = false; return o; };
  // ---- el cuerpo: un barril con los hombros anchos, manchas grandes ----
  const cuT = lienzo(1024, 1024, (x, w, h) => { manchon(x, w, h, 0.2, 0.74, 0.17, 0.13, [1, 0.8, 1.1, 0.9, 1.15, 0.85, 1, 1.1]); manchon(x, w, h, 0.83, 0.62, 0.15, 0.17, [0.9, 1.1, 0.85, 1.1, 1, 0.8, 1.15, 0.95]); manchon(x, w, h, 0.05, 0.36, 0.18, 0.14, [1, 1.1, 0.8, 1, 1.1, 0.85, 1.05]); manchon(x, w, h, 0.36, 0.2, 0.12, 0.12, [1, 0.8, 1.1, 1]); });
  const cuerpo = new THREE.Group(); raiz.add(cuerpo);
  const barril = mesh(loft(suave([[-2.35, 0.02, 0.02, 1.05], [-2.28, 0.36, 0.34, 1.05], [-2.0, 0.6, 0.52, 1.0], [-1.3, 0.71, 0.58, 0.94], [-0.6, 0.72, 0.58, 0.95], [-0.15, 0.7, 0.55, 1.0], [0.12, 0.55, 0.46, 1.03], [0.26, 0.3, 0.28, 1.05], [0.3, 0.02, 0.02, 1.05]], 40), 48, 0.92), new THREE.MeshStandardMaterial({ map: cuT, roughness: 0.8 })); cuerpo.add(barril);
  const patas = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(s * 0.4, 0, -0.16); raiz.add(g); g.add(mesh(new THREE.CylinderGeometry(0.17, 0.1, 0.62, 24), M.cr, 0, 0.55, 0)); g.add(mesh(esf, M.cr, 0, 0.84, 0, 0.171, 0.24, 0.171)); g.add(mesh(esf, M.cr, 0, 0.27, 0.01, 0.112, 0.1, 0.112)); g.add(mesh(new THREE.CylinderGeometry(0.095, 0.1, 0.2, 18), M.cr, 0, 0.17, 0)); g.add(mesh(new THREE.CylinderGeometry(0.105, 0.135, 0.11, 18), M.pez, 0, 0.055, 0.015)); return { g, s }; });
  // ---- el cuello: un tubo que se rehace en cada pose, de los hombros a la nuca. Navy detrás de la cabeza, para que la cara crema se recorte ----
  const cT = lienzo(1024, 512, (x, w, h) => { manchon(x, w, h, 0.0, 0.3, 0.27, 0.42, [1, 1.05, 0.95, 1.1, 1, 0.9, 1.08, 1]); manchon(x, w, h, 0.25, 0.55, 0.11, 0.3, [1, 0.8, 1.1, 0.9, 1.05]); manchon(x, w, h, 0.68, 0.72, 0.1, 0.24, [1, 1.1, 0.85, 1.05]); });
  const CN = 18, CS = 36, cuG = loft(Array.from({ length: CN }, (_, i) => [i, 0.3, 0.3, 0]), CS, 1), cuello = mesh(cuG, new THREE.MeshStandardMaterial({ map: cT, roughness: 0.8 })); cuello.frustumCulled = false; raiz.add(cuello);
  // ---- la cabeza: larga y ancha; el origen es la nuca, el hocico hacia +z ----
  const cab = new THREE.Group(); cab.scale.setScalar(CABK); raiz.add(cab);
  const cabT = lienzo(1024, 1024, (x, w, h) => {   // v = 0 abajo del canvas (flipY): v chico = nuca
    manchon(x, w, h, 0.815, 0.53, 0.15, 0.25, [1, 1.12, 0.92, 1.1, 1, 1.1, 0.88, 1.05]);           // el ojo derecho y su costado
  });
  const craneo = mesh(loft(suave([[-0.13, 0.01, 0.01, 0.02], [-0.11, 0.12, 0.12, 0.02], [-0.03, 0.2, 0.19, 0.01], [0.1, 0.235, 0.215, 0.0], [0.22, 0.225, 0.2, -0.015], [0.36, 0.178, 0.165, -0.045], [0.5, 0.165, 0.145, -0.075], [0.58, 0.12, 0.1, -0.08], [0.6, 0.01, 0.01, -0.08]], 40), 48, 0.84), new THREE.MeshStandardMaterial({ map: cabT, roughness: 0.78 })); cab.add(craneo);
  // el hocico rosado, ancho, con dos ollares; la mandíbula con bisagra
  const hoc = new THREE.Group(); hoc.position.set(0, -0.085, 0.56); cab.add(hoc);
  hoc.add(mesh(esf, M.rosa, 0, 0, 0, 0.225, 0.148, 0.128)); for (const s of [-1, 1]) hoc.add(mesh(esf, M.rosa, s * 0.112, 0.008, 0.035, 0.115, 0.118, 0.105));
  const ollares = [-1, 1].map((s) => { const o = mesh(esf, M.osc, s * 0.105, 0.032, 0.128, 0.034, 0.024, 0.017); o.rotation.set(-0.28, s * 0.42, s * 0.5); hoc.add(o); return o; });
  const mandP = new THREE.Group(); mandP.position.set(0, -0.12, 0.3); cab.add(mandP);
  const mand = mesh(esf, M.rosa2, 0, -0.035, 0.23, 0.155, 0.075, 0.135), barb = mesh(esf, M.cr, 0, 0.0, 0.03, 0.13, 0.075, 0.2); mandP.add(mand, barb);
  const boca = mesh(esf, M.osc, 0, -0.185, 0.535, 0.13, 0.05, 0.105); cab.add(boca); const leng = mesh(esf, mat(0xe0707a, 0.5), 0, 0.035, 0.25, 0.085, 0.025, 0.11); mandP.add(leng);
  // los ojos: grandes, a los costados pero mirando adelante, con blanco, párpado y pestañas
  const ojos = [-1, 1].map((s) => {
    const g = new THREE.Group(); g.position.set(s * 0.17, 0.132, 0.262); g.rotation.set(-0.16, s * 0.42, 0); cab.add(g);
    g.add(mesh(esf, s > 0 ? mat(0xc9b48c, 0.8) : mat(0x0d1322, 0.8), 0, 0, -0.012, 0.079, 0.083, 0.045)); g.add(mesh(esf, M.blanco, 0, 0, 0, 0.069, 0.073, 0.048));
    const iris = new THREE.Group(); g.add(iris); iris.add(mesh(esf, M.iris, 0, 0, 0.018, 0.051, 0.056, 0.036)); iris.add(mesh(esf, M.pup, 0, 0, 0.026, 0.033, 0.039, 0.0315)); iris.add(mesh(esfL, M.brillo, -0.016, 0.022, 0.053, 0.0135, 0.0135, 0.006)); iris.add(mesh(esfL, M.brillo, 0.016, -0.018, 0.0525, 0.0065, 0.0065, 0.004));
    const par = mesh(new THREE.SphereGeometry(1, 28, 14, 0, Math.PI * 2, 0, Math.PI * 0.5), s > 0 ? mat(0xe9dcc0, 0.8) : M.navy, 0, 0, 0.002, 0.079, 0.083, 0.064); g.add(par);
    const pes = new THREE.Group(); par.add(pes); pes.scale.set(1 / 0.079, 1 / 0.083, 1 / 0.064); for (let i = 0; i < 4; i++) { const k = s * (0.05 + i * 0.36), p = mesh(new THREE.CapsuleGeometry(0.0062, 0.04, 4, 8), M.pup), d = new THREE.Vector3(Math.sin(k) * 0.95, 0.42, Math.cos(k) * 0.75).normalize(); p.position.set(Math.sin(k) * 0.079, 0.002, Math.cos(k) * 0.064).addScaledVector(d, 0.017); p.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); pes.add(p); }
    return { g, s, iris, par, pes };
  });
  // las orejas: horizontales, a los costados, en forma de hoja, rosadas por dentro. La izquierda lleva la caravana verde
  const hoja = new THREE.LatheGeometry([[0, 0], [0.045, 0.015], [0.075, 0.07], [0.088, 0.14], [0.08, 0.21], [0.05, 0.275], [0.02, 0.305], [0, 0.31]].map(([r, y]) => new THREE.Vector2(r, y)), 22);
  const orejas = [-1, 1].map((s) => { const p = new THREE.Group(); p.position.set(s * 0.185, 0.125, 0.015); cab.add(p); const q = new THREE.Group(); q.rotation.z = -s * Math.PI / 2; p.add(q); q.add(mesh(hoja, s < 0 ? M.navy : M.cr, 0, 0, 0, 1, 1, 0.36)); q.add(mesh(hoja, M.rosa, 0, 0.03, 0.013, 0.68, 0.78, 0.3)); if (s > 0) { const c = new THREE.Group(); c.position.set(-s * 0.02, 0.2, 0.05); c.rotation.z = s * Math.PI / 2; q.add(c); c.add(mesh(new RoundedBoxGeometry(0.1, 0.115, 0.014, 3, 0.02), M.verde, 0, -0.045, 0)); c.add(mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.02, 14).rotateX(Math.PI / 2), M.verde2, 0, -0.005, 0.006)); } return { p, s }; });
  // los cuernos: dos, cortos, curvos hacia arriba; el flequillo entre los dos
  for (const s of [-1, 1]) {
    const c = new THREE.CatmullRomCurve3([new THREE.Vector3(s * 0.1, 0.15, -0.01), new THREE.Vector3(s * 0.175, 0.235, -0.005), new THREE.Vector3(s * 0.2, 0.31, 0.01), new THREE.Vector3(s * 0.175, 0.375, 0.03)]);
    const cono = (u0, u1, m) => { const N = 16, S = 18, g = new THREE.TubeGeometry(c, 40, 1, S), P = [], I = [], fr = c.computeFrenetFrames(40); g.dispose(); for (let j = 0; j <= N; j++) { const u = lerp(u0, u1, j / N), p = c.getPoint(u), q = Math.min(40, Math.round(u * 40)), r = lerp(0.044, 0.02, u) * Math.sqrt(Math.max(0.0004, 1 - Math.max(0, (u - 0.86) / 0.14) ** 2)); for (let i = 0; i <= S; i++) { const a = (i / S) * Math.PI * 2; P.push(...p.clone().addScaledVector(fr.normals[q], Math.cos(a) * r).addScaledVector(fr.binormals[q], Math.sin(a) * r).toArray()); } } for (let j = 0; j < N; j++) for (let i = 0; i < S; i++) { const a = j * (S + 1) + i, b = a + S + 1; I.push(a, a + 1, b, b, a + 1, b + 1); } const h = new THREE.BufferGeometry(); h.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); h.setIndex(I); h.computeVertexNormals(); const mm = m.clone(); mm.side = THREE.DoubleSide; return mesh(h, mm); };
    cab.add(cono(0, 0.76, M.cuerno), cono(0.74, 1, M.punta));
  }
  for (const [x, y, z, a, k] of [[0, 0.225, 0.07, 0, 1.15], [-0.055, 0.22, 0.05, 0.45, 1], [0.055, 0.22, 0.05, -0.45, 1], [0.024, 0.218, 0.12, -0.15, 0.95], [-0.035, 0.218, 0.115, 0.25, 0.9]]) { const o = mesh(esfL, M.navy, x, y, z, 0.034 * k, 0.03 * k, 0.085 * k); o.rotation.set(0.55, -a, 0); cab.add(o); }

  // ---- poner ----
  const V = (x, y, z) => new THREE.Vector3(x, y, z), S0 = V(0, 1.1, 0.02), _t = V(0, 0, 0), _n = V(0, 0, 0), _x = V(1, 0, 0), _p = V(0, 0, 0);
  function poner(q = {}) {
    const p = { x: 0, y: 0, z: 0, giro: 0, cab: [0, 1.5, 0.95], orejas: [0, 0], mandi: 0, masca: 0, t: 0, ...q, cabeza: { giro: 0, asiente: 0.1, ladea: 0, ...(q.cabeza || {}) }, ojos: { x: 0, y: 0, abiertos: 1, ...(q.ojos || {}) } }, t = p.t;
    raiz.position.set(p.x, p.y, p.z); raiz.rotation.set(0, p.giro, 0);
    for (const L of patas) { const f = Math.sin(t * 10) * L.s * (p.paso || 0); L.g.position.y = 0.09 * Math.max(0, f); L.g.position.z = -0.16 + 0.1 * Math.cos(t * 10) * L.s * (p.paso || 0); }   // camina
    const resp = Math.sin(t * 1.7) * 0.006; barril.scale.set(1 + resp, 1 + resp, 1);
    cab.position.set(p.cab[0], p.cab[1] + resp, p.cab[2]); cab.rotation.set(p.cabeza.asiente, p.cabeza.giro, p.cabeza.ladea, "YXZ"); cab.updateMatrix();
    const fin = V(0, -0.02, 0.07).applyMatrix4(cab.matrix), dir = V(0, 0, 1).applyQuaternion(cab.quaternion), L = fin.distanceTo(S0), c1 = S0.clone().add(V(0, 0.18 * L, 0.42 * L)), c2 = fin.clone().addScaledVector(dir, -0.38 * L), cv = new THREE.CubicBezierCurve3(S0, c1, c2, fin);
    const A = cuG.attributes.position;
    for (let j = 0; j < CN; j++) { const u = j / (CN - 1); cv.getPoint(u, _p); cv.getTangent(u, _t); _x.set(1, 0, 0).addScaledVector(_t, -_t.x).normalize(); _n.crossVectors(_t, _x).normalize(); const k = u * u * (3 - 2 * u), fi = [0.25, 0.5, 0.72, 0.88][CN - 1 - j] ?? 1, w = lerp(0.47, 0.215, k) * fi, h = lerp(0.5, 0.21, k) * fi; for (let i = 0; i <= CS; i++) { const a = (i / CS) * Math.PI * 2, s = Math.sin(a) * w, c = Math.cos(a) * h; A.setXYZ(j * (CS + 1) + i, _p.x + _x.x * s + _n.x * c, _p.y + _x.y * s + _n.y * c, _p.z + _x.z * s + _n.z * c); } }
    A.needsUpdate = true; coser(cuG, CS, CN);
    // la boca
    const f = t * 5.2, mm = p.masca * (0.5 + 0.5 * Math.sin(f)), ab = Math.max(p.mandi, 0.22 * mm);
    mandP.rotation.set(0.42 * ab, 0, 0); mandP.position.x = 0.028 * p.masca * Math.cos(f); boca.visible = ab > 0.05; boca.scale.set(0.13, 0.02 + 0.055 * ab, 0.105); boca.position.y = -0.172 - 0.035 * ab; leng.visible = p.mandi > 0.25; hoc.rotation.x = -0.16 * p.mandi;
    for (const o of ollares) o.scale.set(0.034 * (1 + 0.18 * p.mandi), 0.024 * (1 + 0.35 * p.mandi), 0.017);
    // los ojos: el párpado gira por delante; `abiertos` 0,8 ya da cara tranquila
    for (const o of ojos) { const a = cl(p.ojos.abiertos), cae = lerp(1.42, -0.62, a); o.par.rotation.set(cae, 0, o.s * (-0.55), "ZXY"); o.iris.position.set(cl(p.ojos.x, -1, 1) * 0.02, cl(p.ojos.y, -1, 1) * 0.02, 0); }
    // las orejas
    orejas.forEach((o, i) => { const k = p.orejas[o.s > 0 ? 0 : 1]; o.p.rotation.set(0, o.s * (k < 0 ? -k * 1.0 : -0.12 * k), o.s * (k < 0 ? 0.25 * k - 0.1 : -0.1 + 0.5 * k) + 0.03 * Math.sin(t * 2.3 + i * 2)); });
    raiz.updateMatrixWorld(true); return p;
  }
  poner({});
  return { raiz, cab, hoc, patas, cuerpo, barril, poner, nariz: (out = V(0, 0, 0)) => { raiz.updateMatrixWorld(true); return hoc.getWorldPosition(out); } };
}
