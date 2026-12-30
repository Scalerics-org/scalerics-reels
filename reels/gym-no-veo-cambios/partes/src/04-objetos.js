// =====================================================================================================
// LA BARRA: el objeto protagonista. Un eje de metal y dos cilindros acostados; el número va en la CARA CURVA que mira a la cámara
// (un parche de la misma curva, centrado al frente). Origen en el centro del eje.
// =====================================================================================================
const YA = 0.4, YH = 0.6, YP = 0.31, X0 = 0.32;   // el eje: en los apoyos (la de 20) · en el aire, "como una bolsa del súper" · la de 40 en el piso. X0: dónde empiezan los cilindros
const KG = {
  40: { r: 0.3, w: 0.47, c: 0x16243d, t: "#f7f5ec", aro: C.g },
  35: { r: 0.265, w: 0.43, c: 0x2c4268, t: "#f7f5ec", aro: C.cr },
  30: { r: 0.235, w: 0.4, c: 0x2c4268, t: "#f7f5ec", aro: C.cr },
  25: { r: 0.205, w: 0.36, c: 0x2c4268, t: "#f7f5ec", aro: C.cr },
  20: { r: 0.175, w: 0.33, c: 0xf3f1e8, t: "#0b1220", aro: C.navy },
};
function parche(r, w, tex, rough) {   // un pedazo de cilindro (eje X) que mira a +z
  const A = 1.15, n = 36, pos = [], nor = [], uv = [], idx = [];
  for (let i = 0; i <= n; i++) { const a = lerp(-A, A, i / n); for (const s of [0, 1]) { pos.push((s - 0.5) * w, r * Math.sin(a), r * Math.cos(a)); nor.push(0, Math.sin(a), Math.cos(a)); uv.push(s, i / n); } }
  for (let i = 0; i < n; i++) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tex, roughness: rough })); m.receiveShadow = false; return m;
}
const hex = (n) => "#" + n.toString(16).padStart(6, "0");
function crearBarra(kg) {
  const { r, w, c, t, aro } = KG[kg], g = new THREE.Group(), cuerpoM = mat(c, 0.55), aroM = mat(aro, 0.5), tapaM = mat(new THREE.Color(c).multiplyScalar(0.72).getHex(), 0.6);
  const cx = (rr_, l, m, x) => mesh(new THREE.CylinderGeometry(rr_, rr_, l, 56).rotateZ(Math.PI / 2), m, x, 0, 0);
  g.add(cx(0.0175, 2 * (X0 + w) + 0.09, M.metal, 0));
  const A = 1.15, arco = 2 * A * r, tw = 900, th = Math.round((tw * arco) / (w - 0.055));
  const tex = lienzo(tw, th, (x, W, H) => { x.fillStyle = hex(c); x.fillRect(0, 0, W, H); x.fillStyle = t; let px = 700; x.font = F(900, px); px = (px * W * 0.97) / x.measureText(String(kg)).width; x.font = F(900, px); x.textAlign = "center"; x.textBaseline = "alphabetic"; const mm = x.measureText(String(kg)); x.translate(W / 2, H / 2); x.scale(1, 1.17); x.fillText(String(kg), 0, (mm.actualBoundingBoxAscent - mm.actualBoundingBoxDescent) / 2); x.setTransform(1, 0, 0, 1, 0, 0); });   // un poco estirado a lo alto: compensa la curva
  for (const s of [-1, 1]) { const X = s * (X0 + w / 2);
    g.add(cx(0.04, 0.035, M.metal, s * (X0 - 0.018)));
    g.add(cx(r, w - 0.012, cuerpoM, X)); g.add(cx(r * 0.93, w, tapaM, X));
    for (const k of [-1, 1]) g.add(cx(r + 0.008, 0.032, aroM, X + k * (w / 2 - 0.0185)));
    const p = parche(r + 0.0015, w - 0.055, tex, 0.55); p.position.x = X; g.add(p); (g.userData.parches ??= []).push(p); }
  g.traverse((m) => { if (m.isMesh) m.castShadow = true; });
  // los apoyos: dos cunas bajas; el alto depende del radio (el eje queda siempre en YA)
  const ap = new THREE.Group(), h = YA - r, cr = mat(0xf3f1e8, 0.75);
  for (const s of [-1, 1]) { const X = s * (X0 + w / 2), W = w * 0.8;
    ap.add(caja(W, h, 0.5, cr, X, h / 2, 0, 0.012)); ap.add(caja(W + 0.03, Math.min(0.045, h * 0.5), 0.53, M.navy, X, Math.min(0.045, h * 0.5) / 2, 0, 0.008));
    for (const k of [-1, 1]) { const cu = caja(W, 0.075, 0.07, cr, X, h + 0.02, k * (0.13 + r * 0.28), 0.012); cu.rotation.x = k * -0.5; ap.add(cu); } }
  fusionar(ap); scene.add(g, ap); g.userData.apoyos = ap; g.userData.r = r; return g;
}
const BARRAS = Object.fromEntries(Object.keys(KG).map((k) => [k, crearBarra(Number(k))]));
// ---- la mano que agarra la barra (de frente se ve el dorso, los nudillos y los dedos que dan la vuelta por abajo). Origen = el eje ----
function crearGarra(piel, s) {
  const g = new THREE.Group(), m = mat(piel, 0.6), so = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.65);
  { const d = mesh(rbox(0.122, 0.105, 0.062, 0.028, 4), m, 0, 0.048, 0.024); d.rotation.x = 0.12; g.add(d); }
  g.add(mesh(new THREE.SphereGeometry(0.05, 18, 14), m, 0, 0.1, 0.006));
  for (let i = 0; i < 4; i++) { const x = -0.045 + i * 0.03; const a = mesh(new THREE.CapsuleGeometry(0.0172, 0.034, 5, 12), m, x, -0.004, 0.036); a.rotation.x = -0.12; g.add(a); const b = mesh(new THREE.CapsuleGeometry(0.0165, 0.03, 5, 12), m, x, -0.034, 0.012); b.rotation.x = 1.15; g.add(b); if (i) g.add(caja(0.0035, 0.046, 0.005, so, x - 0.015, -0.004, 0.0515, 0.001)); }
  { const p = mesh(new THREE.CapsuleGeometry(0.0185, 0.05, 5, 12), m, -s * 0.05, 0.004, -0.012); p.rotation.z = Math.PI / 2 - s * 0.25; g.add(p); }   // el pulgar, por atrás, hacia adentro
  g.scale.setScalar(1.12); sombras(g); g.traverse((o) => { o.receiveShadow = false; }); scene.add(g); g.visible = false; return g;
}
// =====================================================================================================
// EL MARCO DEL ESPEJO: cuatro listones fijos en el mundo, entre la cámara y ellos; y el brillo que cruza
// =====================================================================================================
const MAR = { a: 0.2915, b: 0.5315 }, MD = 1.35;
const MARCO = new THREE.Group(), BRILLO = new THREE.Group(); scene.add(MARCO, BRILLO);
{ const cr = new THREE.MeshBasicMaterial({ color: 0xf3f1e8, toneMapped: false }), so = new THREE.MeshBasicMaterial({ color: 0xc9c6b6, toneMapped: false }), ve = new THREE.MeshBasicMaterial({ color: 0x4fcf0e, toneMapped: false });
  const L = (w, h, m, x, y, z) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.position.set(x, y, z); MARCO.add(o); };
  const a = MAR.a, b = MAR.b, g = 0.2;   // medio ancho y medio alto del vidrio en z = MZ
  for (const s of [-1, 1]) { L(g, 2 * b + 2 * g, cr, s * (a + g / 2), 0, 0); L(0.0035, 2 * b, ve, s * (a + 0.0017), 0, 0.001); L(0.0012, 2 * b, so, s * (a + 0.0042), 0, 0.001); L(2 * a + 0.01, g, cr, 0, s * (b + g / 2), 0.0005); L(2 * a, 0.0035, ve, 0, s * (b + 0.0017), 0.0015); }
  const br = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.16, depthWrite: false, toneMapped: false }); for (const [w, x] of [[0.16, 0], [0.05, 0.15]]) { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, 2.2), br); o.position.x = x; BRILLO.add(o); } BRILLO.rotation.z = -0.5; }
// =====================================================================================================
// EL CELULAR EN MANO
// =====================================================================================================
const celT = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 100); x.fillStyle = "#5ce611"; x.fillRect(0, 100, w, 8); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 150); x.fillText("20", w / 2, 260); x.fillStyle = "#5ce611"; rr(x, 18, 410, w - 36, 120, 30); });
const CEL = crearCelular(celT, MARCA.navy3, 0.075, 0.155); CEL.scale.setScalar(1.5); scene.add(CEL); CEL.add(caja(0.03, 0.036, 0.006, M.cr, 0.017, 0.053, -0.0085, 0.003));
// =====================================================================================================
// LOS PERSONAJES: Nacho (de gimnasio) y Mauro
// =====================================================================================================
const nucaMechas = (per, color) => { const pm = mat(color, 0.8), g = new THREE.IcosahedronGeometry(1, 1); let sd = 5; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 46; i++) { const a = Math.PI * (0.5 + 1.0 * rnd()), e = 0.35 + 1.45 * rnd(); const p = V3(Math.sin(a) * Math.sin(e), Math.cos(e), Math.cos(a) * Math.sin(e)).multiplyScalar(0.309); const m = mesh(g, pm, p.x, 0.296 + p.y, p.z); m.scale.setScalar(0.045 + 0.025 * rnd()); m.castShadow = false; per.cabeza.add(m); } };
const nacho = crearPersonaje({ ...ELENCO.nachoGym, labioContorno: true, dedos: true, parpadeoCada: 999, parpadeosExtra: [], camisa: 0x6b8fbd, cuello: MARCA.cr, pantalon: 0xe4e1d3, zapatos: 0xffffff });
nucaMechas(nacho, 0x6a4428);
const SUDOR = new THREE.Group(); nacho.cabeza.add(SUDOR);
{ const gm = new THREE.MeshStandardMaterial({ color: 0x9fd0ee, roughness: 0.05, transparent: true, opacity: 0.95 }), en_ = (az, el, k) => V3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(0.3 * k).add(V3(0, 0.276, 0));
  for (const [a, el, s] of [[-1.02, 0.16, 0.02], [1.0, 0.1, 0.021], [-1.12, -0.22, 0.018], [0.82, -0.5, 0.018], [-0.62, -0.58, 0.018]]) { const m = mesh(new THREE.SphereGeometry(1, 12, 10), gm); m.position.copy(en_(a, el, 1.02)); m.scale.set(s * 0.8, s * 1.35, s * 0.6); m.castShadow = false; SUDOR.add(m); } }
const mauro = crearPersonaje({ ...ELENCO.mauro, auriculares: null, peinado: "corto", cortoMechas: true, franja: null, labioContorno: true, pantalon: 0x3a4a66, zapatos: 0x16243d, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
{ const f = mesh(new THREE.TorusGeometry(0.222, 0.011, 6, 40, Math.PI * 0.9), mat(MARCA.g, 0.5), 0, 0.33, 0); f.rotation.set(Math.PI / 2, 0, Math.PI * 0.05); f.scale.set(1, 0.875, 2.6); f.castShadow = false; mauro.cuerpo.add(f); }
{ const pm = mat(ELENCO.mauro.pelo, 0.85); for (const s of [-1, 1]) for (const [a, e, r] of [[1.3, 0.3, 0.05], [1.5, 0.22, 0.055], [1.75, 0.18, 0.055], [2.0, 0.1, 0.06], [2.3, 0.0, 0.065]]) { const o = mesh(new THREE.SphereGeometry(r, 14, 10), pm, Math.sin(s * a) * Math.cos(e) * 0.292, 0.276 + Math.sin(e) * 0.292, Math.cos(a) * Math.cos(e) * 0.292); o.castShadow = false; mauro.cabeza.add(o); } }   // (r1) el borde del casquete, cerrado contra la cabeza
mauro.cuerpo.add(crearToallaCuello(1.0, { color: 0xf3f1e8, rayaC: 0xf3f1e8, franjas: [], flecos: false }));
const TODOS = [nacho, mauro];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
SUDOR.traverse((o) => { o.castShadow = false; });
for (const p of TODOS) p.garras = [1, -1].map((s) => crearGarra(p.cfg.piel, s));   // [I, D]
// la mano ABIERTA (palma, cuatro dedos, pulgar) en el lugar del índice del módulo: dedoI/dedoD 0 puño, 1 abierta; se orienta en manosAbiertas (08)
for (const p of TODOS) for (const b of p.brazos) {
  const m = b.mano.children[0].material; b.cerrada = b.mano.children.filter((o) => o !== b.dedo && o.isMesh && o !== b.mano.children[0]); while (b.dedo.children.length) b.dedo.remove(b.dedo.children[0]);
  b.dedo.position.set(0, 0, 0); const g = new THREE.Group(); g.scale.setScalar(1.35); b.dedo.add(g);
  g.add(mesh(rbox(0.122, 0.11, 0.042, 0.02), m, 0, -0.055, 0));
  const D = (x, y, a, L, r) => { const f = new THREE.Group(); f.position.set(x, y, 0); f.rotation.z = a; g.add(f); f.add(mesh(new THREE.CylinderGeometry(r * 0.92, r, L, 12), m, 0, -L / 2, 0)); f.add(mesh(new THREE.SphereGeometry(r * 0.94, 12, 10), m, 0, -L, 0)); f.add(mesh(new THREE.SphereGeometry(r, 12, 10), m, 0, 0, 0)); };
  const s = b.s; D(s * 0.045, -0.1, s * 0.26, 0.085, 0.0165); D(s * 0.016, -0.108, s * 0.08, 0.1, 0.0172); D(s * -0.014, -0.106, s * -0.1, 0.094, 0.0168); D(s * -0.043, -0.097, s * -0.3, 0.072, 0.0152); D(s * 0.05, -0.035, s * 0.98, 0.082, 0.02);
  { const un = mat(0xfbe3d2, 0.35); g.children.filter((f) => f.isGroup).forEach((f, i) => { const u = mesh(new THREE.SphereGeometry(1, 12, 8), un, 0, -[0.085, 0.1, 0.094, 0.072, 0.082][i], -0.0135); u.scale.set(0.0095, 0.0125, 0.005); f.add(u); }); for (const [x, y] of [[0.042, -0.098], [0.014, -0.106], [-0.014, -0.104], [-0.041, -0.095]]) { const k = mesh(new THREE.SphereGeometry(1, 12, 8), m, s * x, y, -0.012); k.scale.set(0.015, 0.014, 0.0125); g.add(k); } }   // (r2 B4) uñas y nudillos en el dorso: de espaldas se lee como dorso
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
}
const RUBOR = []; nacho.cabeza.traverse((o) => { if (o.isMesh && o.material.transparent && Math.abs(o.material.opacity - 0.55) < 0.01 && !RUBOR.includes(o.material)) RUBOR.push(o.material); });
const GOTAS_N = SUDOR.children.filter((o) => o.isMesh);
for (const p of TODOS) for (const b of p.brazos) for (const o of b.mano.children) if (o.isMesh && Math.abs(o.scale.x - 0.004) < 1e-6) { o.scale.set(0.003, 0.014, 0.003); o.position.y = -0.092; o.position.z = 0.0355; }
// P4r: tapa el estante blanco que se veía entre las piernas de Mauro
const TAPA_R = caja(0.16, 0.4, 0.05, mat(0x3a4a66, 0.8), 0, 0, 0, 0.01); scene.add(TAPA_R); TAPA_R.visible = false;
// ---- la mano que toca (Q1i), de dist-es-urgente ----
function crearManoToque(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  g.add(mesh(rbox(0.12, 0.115, 0.055, 0.024, 4), m, 0, 0.055, 0));
  const ind = mesh(new THREE.CapsuleGeometry(0.0185, 0.1, 6, 14), m, -0.038, 0.16, 0.004); g.add(ind); g.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.012, 0.014, 0.005), un, -0.038, 0.207, 0.0205));
  for (let i = 0; i < 3; i++) { g.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.022, 5, 12).rotateX(0.9), m, 0.0 + i * 0.03, 0.118 - i * 0.005, -0.008)); if (i) g.add(caja(0.0035, 0.03, 0.006, som, -0.015 + i * 0.03, 0.112, 0.022, 0.001)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0185, 0.055, 5, 12), m, -0.078, 0.07, -0.004); p.rotation.z = 0.8; g.add(p);
  if (izq) g.scale.x = -1;
  g.userData.punta = V3(-0.038, 0.228, 0); return sombras(g);
}
const MANO_T = crearManoToque(ELENCO.nachoGym.piel); { const p = mat(ELENCO.nachoGym.piel, 0.55); MANO_T.add(mesh(new THREE.CapsuleGeometry(0.05, 1.2, 6, 20), p, 0, -0.62, 0.002)); }
