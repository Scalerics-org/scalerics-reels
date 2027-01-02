function entre(m, a, b) { const d = b.clone().sub(a); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); }
const barra = (a, b, r, m, seg = 14) => { const A = V3(...a), B = V3(...b), o = mesh(new THREE.CylinderGeometry(r, r, A.distanceTo(B), seg), m); entre(o, A, B); return o; };
// un caño cuadrado de la estructura, de punta a punta
const canio = (a, b, w, m, d = w) => { const A = V3(...a), B = V3(...b), o = mesh(rbox(w, A.distanceTo(B) + w * 0.6, d, 0.016, 2), m); entre(o, A, B); return o; };
function crearCinta(pts, ancho, { n = 44, m = 7, onda = 0.01, color = MARCA.g } = {}) {
  const cu = new THREE.CatmullRomCurve3(pts.map((p) => V3(...p))), pos = [], idx = [];
  for (let i = 0; i <= n; i++) { const u = i / n, P = cu.getPoint(u), Tg = cu.getTangent(u), N = V3(P.x, 0, P.z).normalize(), W = Tg.clone().cross(N).normalize(), Nn = Tg.clone().cross(W).normalize();
    for (let j = 0; j <= m; j++) { const v = j / m - 0.5, q = P.clone().addScaledVector(W, v * ancho).addScaledVector(Nn, onda * Math.sin(v * Math.PI * 3 + u * 9)); pos.push(q.x, q.y, q.z); } }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
  const o = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: 0.95, side: THREE.DoubleSide })); o.castShadow = true; const g = new THREE.Group(); g.add(o); return g;
}
const crearToallaCuello = (k = 1, color = MARCA.cr) => { const g = crearCinta([[0.1, 0.26, 0.225], [0.11, 0.4, 0.2], [0.135, 0.51, 0.06], [0.07, 0.56, -0.1], [-0.07, 0.56, -0.1], [-0.135, 0.51, 0.06], [-0.11, 0.4, 0.2], [-0.095, 0.29, 0.225]], 0.11, { onda: 0.006, color }); g.scale.setScalar(k); return g; };
M.hierro = mat(0x151b27, 0.45, { metalness: 0.3 });
// =====================================================================================================
// LA SALA: pared azul medio lisa, piso crema, zócalo navy, mancuernero navy bajo al fondo. Nada detrás de las cabezas
// =====================================================================================================
const XL = -4.2, XR = 9.2, ZF = -4.1, ZB = 7, HW = 7, AZUL = 0x34507a;
const CARTEL_Y = 2.7, CARTEL = {};
const SET = new THREE.Group(); scene.add(SET);
{
  const pisoT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#ddd8c8"; x.fillRect(0, 0, w, h); x.fillStyle = "#c9c4b2"; x.fillRect(0, 0, w, 7); x.fillRect(0, 0, 7, h); });
  pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set((XR - XL) / 1.1, (ZB - ZF) / 1.1);
  const piso = mesh(new THREE.PlaneGeometry(XR - XL, ZB - ZF), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.92 }), (XL + XR) / 2, 0, (ZF + ZB) / 2); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; SET.add(piso);
  const p = mesh(new THREE.PlaneGeometry(XR - XL, HW), new THREE.MeshBasicMaterial({ color: AZUL, toneMapped: false }), (XL + XR) / 2, HW / 2, ZF); p.castShadow = p.receiveShadow = false; SET.add(p);
  SET.add(caja(XR - XL, 0.16, 0.05, M.navy, (XL + XR) / 2, 0.08, ZF + 0.03, 0.008));
  // la alfombra de goma de la máquina
  { const g = mesh(rbox(2.3, 0.02, 2.5, 0.008, 1), mat(0x1c2b47, 0.95), -0.1, 0.006, 0.28); g.castShadow = false; SET.add(g); const b = mesh(rbox(2.38, 0.012, 2.58, 0.005, 1), M.g, -0.1, 0.004, 0.28); b.castShadow = false; SET.add(b); }
  // el mancuernero: dos estantes. Las mancuernas son UNA malla instanciada por pieza
  const pos = []; for (const cx of [-0.95, 5.1]) { const L = 1.9, rz = ZF + 0.34;
    for (const s of [-1, 1]) SET.add(caja(0.06, 0.72, 0.42, M.navy, cx + s * (L / 2 + 0.03), 0.36, rz, 0.012));
    for (const [y, z] of [[0.26, rz + 0.06], [0.58, rz - 0.04]]) { const e = caja(L, 0.035, 0.28, M.navy2, cx, y, z, 0.01); e.rotation.x = 0.22; SET.add(e); SET.add(caja(L, 0.05, 0.02, M.cr2, cx, y - 0.02, z + 0.14, 0.006)); for (let i = 0; i < 7; i++) pos.push([cx - L / 2 + 0.15 + i * ((L - 0.3) / 6), y + 0.085, z, 0.052 + 0.0035 * i]); } }
  // (r1) la sala tiene más cosas: dos cintas al fondo y el cartel bien arriba en la pared (encima de chips y burbujas)
  for (const [cx, cz, ry] of [[0.98, ZF + 0.95, 0.0], [1.86, ZF + 0.95, 0.0]]) { const g = new THREE.Group(), cr = M.cr2; g.position.set(cx, 0, cz); g.rotation.y = ry; SET.add(g);
    g.add(caja(0.66, 0.14, 1.3, M.navy2, 0, 0.1, 0.05, 0.03)); g.add(caja(0.48, 0.02, 1.2, M.goma, 0, 0.175, 0.06, 0.005)); for (const s of [-1, 1]) { g.add(canio([s * 0.3, 0.1, -0.5], [s * 0.3, 1.0, -0.56], 0.06, cr)); g.add(canio([s * 0.3, 0.8, -0.52], [s * 0.3, 0.8, -0.1], 0.045, M.navy)); } g.add(caja(0.72, 0.26, 0.08, M.navy, 0, 1.06, -0.56, 0.03)); g.add(caja(0.4, 0.05, 0.02, M.g, 0, 1.08, -0.512, 0.008)); }
  { const T_ = lienzo(2048, 200, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, h - 12, w, 12); x.fillStyle = "#efeee5"; x.font = F(900, 132); x.textAlign = "center"; x.textBaseline = "middle"; x.letterSpacing = "26px"; x.fillText("ESTUDIO MAURO", w / 2, 98); }); const c = plano(2.7, 0.264, T_, 0.1, CARTEL_Y, ZF + 0.03, true); scene.add(c); CARTEL.m = c; }
  const disco = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 0.075, 6).rotateX(Math.PI / 2), M.hierro, pos.length * 2), mango = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.016, 0.016, 0.13, 8).rotateX(Math.PI / 2), M.cr2, pos.length), m4 = new THREE.Matrix4();
  pos.forEach(([x, y, z, r], i) => { for (const s of [0, 1]) disco.setMatrixAt(i * 2 + s, m4.makeScale(r, r, 1).setPosition(x, y, z + (s ? 0.085 : -0.085))); mango.setMatrixAt(i, m4.makeTranslation(x, y, z)); });
  for (const o of [disco, mango]) { o.receiveShadow = true; scene.add(o); }
}
fusionar(SET);
// =====================================================================================================
// LA MÁQUINA DE PIERNAS. Origen: el centro del asiento en el piso; mira a +z. ponerMaquina(u): 0 piernas abajo, 1 estiradas
// =====================================================================================================
const MG = 0.2, AS = 0.5, RODILLA = { y: AS + 0.03, z: 0.25 };
const MAQ = new THREE.Group(), BRAZO = new THREE.Group(), PILA = new THREE.Group(); scene.add(MAQ); MAQ.rotation.y = MG;
{
  const cr = mat(0xf7f4e9, 0.5), gr = mat(C.g, 0.55), F_ = new THREE.Group(); MAQ.add(F_);
  // almohadones
  F_.add(mesh(rbox(0.58, 0.13, 0.5, 0.05, 4), gr, 0, AS - 0.065, -0.06));
  { const r = mesh(rbox(0.66, 0.78, 0.12, 0.055, 4), gr, 0, 0.94, -0.37); r.rotation.x = -0.16; F_.add(r); const n = mesh(rbox(0.5, 0.62, 0.05, 0.02, 2), M.navy2, 0, 0.94, -0.44); n.rotation.x = -0.16; F_.add(n); }
  // estructura
  for (const s of [-1, 1]) { F_.add(canio([s * 0.3, 0.05, -0.62], [s * 0.3, 0.05, 0.3], 0.085, cr)); F_.add(canio([s * 0.3, 0.05, 0.1], [s * 0.3, AS - 0.14, 0.1], 0.075, cr)); F_.add(canio([s * 0.3, AS - 0.14, -0.34], [s * 0.3, AS - 0.14, 0.18], 0.06, cr)); F_.add(canio([s * 0.3, AS - 0.14, 0.14], [s * 0.37, RODILLA.y, RODILLA.z], 0.06, cr)); F_.add(caja(0.12, 0.05, 0.1, M.navy, s * 0.3, 0.025, 0.33, 0.015)); }
  F_.add(canio([-0.3, 0.05, -0.62], [0.3, 0.05, -0.62], 0.085, cr)); F_.add(canio([0, 0.05, -0.62], [0, 1.2, -0.5], 0.09, cr));
  // la torre de placas, a la izquierda del cuadro
  const TX = -0.68, TZ = -0.36, TH_ = 1.0;   // (r1) torre baja: deja ver el cuerpo del que está atrás
 
  for (const s of [-1, 1]) { F_.add(canio([TX + s * 0.2, 0.05, TZ], [TX + s * 0.2, TH_, TZ], 0.075, cr, 0.13)); F_.add(barra([TX + s * 0.1, 0.1, TZ], [TX + s * 0.1, TH_, TZ], 0.014, M.metal, 10)); }
  F_.add(caja(0.56, 0.12, 0.2, cr, TX, TH_ + 0.03, TZ, 0.03)); F_.add(caja(0.56, 0.09, 0.3, cr, TX, 0.045, TZ, 0.02)); F_.add(caja(0.58, 0.035, 0.21, gr, TX, TH_ + 0.1, TZ, 0.012));
  F_.add(canio([TX + 0.2, 0.05, TZ], [-0.3, 0.05, TZ], 0.07, cr)); F_.add(canio([TX + 0.2, 0.66, TZ - 0.06], [-0.2, 0.66, -0.42], 0.05, cr));
  { const p = mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.05, 28).rotateX(Math.PI / 2), M.navy, TX, TH_ - 0.1, TZ + 0.02); F_.add(p); F_.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.06, 18).rotateX(Math.PI / 2), M.metal, TX, TH_ - 0.1, TZ + 0.02)); }
  const placa = rbox(0.31, 0.066, 0.17, 0.012, 2); for (let i = 0; i < 2; i++) F_.add(mesh(placa, M.navy2, TX, 0.13 + i * 0.076, TZ + 0.02));
  // las placas que suben (con el perno verde) y el cable
  for (let i = 0; i < 4; i++) PILA.add(mesh(placa, M.navy2, TX, 0.282 + i * 0.076, TZ + 0.02)); PILA.add(caja(0.05, 0.03, 0.06, gr, TX, 0.282, TZ + 0.13, 0.01)); MAQ.add(PILA);
  // el brazo que gira en la rodilla, con EL RODILLO
  BRAZO.position.set(0, RODILLA.y, RODILLA.z); MAQ.add(BRAZO);
  for (const s of [-1, 1]) { const d = mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.06, 28).rotateZ(Math.PI / 2), M.navy, s * 0.4, 0, 0); BRAZO.add(d); BRAZO.add(mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.075, 18).rotateZ(Math.PI / 2), gr, s * 0.4, 0, 0)); BRAZO.add(canio([s * 0.4, -0.02, 0.0], [s * 0.4, -0.165, 0.12], 0.05, cr)); }
  BRAZO.add(mesh(new THREE.CylinderGeometry(0.066, 0.066, 0.7, 28).rotateZ(Math.PI / 2), gr, 0, -0.16, 0.134)); for (const s of [-1, 1]) BRAZO.add(mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.03, 28).rotateZ(Math.PI / 2), M.navy, s * 0.355, -0.16, 0.134));
  fusionar(F_); fusionar(PILA); fusionar(BRAZO);
}
const CABLE = barra([-0.68, 0.4, -0.34], [-0.68, 0.9, -0.34], 0.01, M.goma, 8); MAQ.add(CABLE);
function ponerMaquina(u) { BRAZO.rotation.x = -u * Math.PI / 2; PILA.position.y = u * 0.34; const a = 0.54 + u * 0.34; CABLE.scale.y = (0.9 - a) / 0.5; CABLE.position.y = (0.9 + a) / 2; }
