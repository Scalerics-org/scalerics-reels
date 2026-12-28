const tubo = (a, b, r, m) => { const g = new THREE.CylinderGeometry(r, r, 1, 14); const o = new THREE.Mesh(g, m); entre(o, V3(...a), V3(...b), 1); o.scale.set(1, a.length && V3(...a).distanceTo(V3(...b)), 1); o.castShadow = true; o.receiveShadow = true; return o; };
const _cA = new THREE.Vector3(), _cB = new THREE.Vector3(), _ejeY = new THREE.Vector3(0, 1, 0);
function entre(m, a, b) { const d = _cB.copy(b).sub(a); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(_ejeY, d.normalize()); }
// ---- kettlebells (verde de marca y navy), cajón pliométrico de madera clara, colchonetas enrolladas ----
function crearKettle(color = M.g, k = 1) {
  const g = new THREE.Group();
  const b = mesh(new THREE.SphereGeometry(0.1, 24, 16), color, 0, 0.095, 0); b.scale.set(1, 0.9, 1); g.add(b);
  g.add(mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.02, 20), color, 0, 0.012, 0));
  const asa = mesh(new THREE.TorusGeometry(0.06, 0.016, 10, 24, Math.PI * 1.15), M.navy, 0, 0.17, 0); asa.rotation.z = -Math.PI * 0.075; g.add(asa);
  for (const s of [-1, 1]) g.add(mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.05, 10), M.navy, s * 0.058, 0.16, 0));
  g.scale.setScalar(k); return sombras(g);
}
function crearCajon() {
  const g = new THREE.Group(), m = mat(0xd8b98a, 0.8), b = mat(0xb08a5e, 0.8);
  g.add(caja(0.6, 0.5, 0.75, m, 0, 0.25, 0, 0.02));
  for (const [x, z] of [[-0.3, 0], [0.3, 0]]) g.add(caja(0.012, 0.5, 0.75, b, x, 0.25, z, 0.004));
  const ag = mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.62, 18).rotateZ(Math.PI / 2), mat(0x8a6542, 0.8), 0, 0.36, 0.33); ag.scale.set(1, 1, 0.35); g.add(ag);
  return sombras(g);
}
function crearColchoneta(color) { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.62, 22).rotateZ(Math.PI / 2), color, 0, 0.11, 0)); g.add(mesh(new THREE.TorusGeometry(0.112, 0.008, 6, 22).rotateY(Math.PI / 2), M.navy, 0.18, 0.11, 0)); g.add(mesh(new THREE.TorusGeometry(0.112, 0.008, 6, 22).rotateY(Math.PI / 2), M.navy, -0.18, 0.11, 0)); return sombras(g); }
function crearCinta(pts, ancho, { dir = null, n = 44, m = 7, onda = 0.01, franjas = [0.1, 0.9], color = MARCA.g, rayaC = 0xf3f1e8, flecos = true } = {}) {
  const cu = new THREE.CatmullRomCurve3(pts.map((p) => V3(...p)));
  const pos = [], col = [], idx = [], cG = new THREE.Color(color), cC = new THREE.Color(rayaC);
  for (let i = 0; i <= n; i++) {
    const u = i / n, P = cu.getPoint(u), Tg = cu.getTangent(u);
    let W; if (dir) W = V3(...dir).normalize(); else { const N = V3(P.x, 0, P.z).normalize(); W = Tg.clone().cross(N).normalize(); }
    const Nn = Tg.clone().cross(W).normalize();
    const raya = franjas.some((f) => Math.abs(u - f) < 0.025);
    for (let j = 0; j <= m; j++) { const v = j / m - 0.5, q = P.clone().addScaledVector(W, v * ancho).addScaledVector(Nn, onda * Math.sin(v * Math.PI * 3 + u * 9)); pos.push(q.x, q.y, q.z); const c = raya ? cC : cG; col.push(c.r, c.g, c.b); }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); geo.setIndex(idx); geo.computeVertexNormals();
  const g = new THREE.Group(); const tela = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide })); tela.castShadow = true; g.add(tela);
  const fm = mat(rayaC, 0.9);
  if (flecos) for (const u of [0, 1]) { const P = cu.getPoint(u), Tg = cu.getTangent(u).multiplyScalar(u ? 1 : -1); const W = dir ? V3(...dir).normalize() : Tg.clone().cross(V3(P.x, 0, P.z).normalize()).normalize();
    for (let j = 0; j < 6; j++) { const f = mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.03, 4), fm); f.position.copy(P).addScaledVector(W, (j / 5 - 0.5) * ancho * 0.9).addScaledVector(Tg, 0.014); f.quaternion.setFromUnitVectors(V3(0, 1, 0), Tg); g.add(f); } }
  return g;
}
const crearToallaCuello = (k = 1, o = {}) => { const g = crearCinta([[0.1, 0.26, 0.225], [0.11, 0.4, 0.2], [0.135, 0.51, 0.06], [0.07, 0.56, -0.1], [-0.07, 0.56, -0.1], [-0.135, 0.51, 0.06], [-0.11, 0.4, 0.2], [-0.095, 0.29, 0.225]], 0.11, { onda: 0.006, franjas: [0.12, 0.88], ...o }); g.scale.setScalar(k); return g; };
function crearMancuerna(r = 0.07, color = M.hierro) {
  const g = new THREE.Group();
  for (const s of [-1, 1]) g.add(mesh(new THREE.CylinderGeometry(r, r, 0.075, 6).rotateX(Math.PI / 2), color, 0, 0, s * 0.085));
  g.add(mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.13, 10).rotateX(Math.PI / 2), M.cr2, 0, 0, 0));
  return sombras(g);
}
M.hierro = mat(0x151b27, 0.45, { metalness: 0.3 }); M.verdeA = mat(0x365f28, 0.7);
// =====================================================================================================
// LA SALA DE MUSCULACIÓN, clara: pared crema lisa, banda azul abajo con filete verde, piso gris claro, equipamiento navy
// =====================================================================================================
const XL = -5.2, XR = 5.4, ZF = -2.6, ZB = 6, HW = 5.2, BANDA = 0.95;
const SET = new THREE.Group(); scene.add(SET);
const BANCO = { x: -3.55, z: 0.05, h: 0.42 };
const MOS = { x0: 2.0, x1: 4.6, z0: ZF + 0.05, z1: -1.95, Y: 0.88 };
{
  const pisoT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#c3c7cc"; x.fillRect(0, 0, w, h); x.fillStyle = "#a9aeb6"; x.fillRect(0, 0, w, 9); x.fillRect(0, 0, 9, h); });
  pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set(XR - XL, ZB - ZF);
  const piso = mesh(new THREE.PlaneGeometry(XR - XL, ZB - ZF), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.92 }), (XL + XR) / 2, 0, (ZF + ZB) / 2); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; SET.add(piso);
  const pared = (w, x, z, ry, col, h = HW, y0 = 0, dz = 0) => { const p = mesh(new THREE.PlaneGeometry(w, h), mat(col, 0.9), x, y0 + h / 2, z + dz); p.rotation.y = ry; p.castShadow = false; SET.add(p); return p; };
  { const p = pared(XR - XL, (XL + XR) / 2, ZF, 0, 0xefeee5); p.material = new THREE.MeshBasicMaterial({ color: LIMPIO && VER ? 0x2c4268 : 0xefeee5, toneMapped: false }); p.receiveShadow = false; } pared(ZB - ZF, XL, (ZF + ZB) / 2, Math.PI / 2, 0xe4e1d3); pared(ZB - ZF, XR, (ZF + ZB) / 2, -Math.PI / 2, 0xe4e1d3);
  SET.add(caja(XR - XL, BANDA, 0.03, mat(0x3d5478, 0.85), (XL + XR) / 2, BANDA / 2, ZF + 0.015, 0.005)); SET.add(caja(XR - XL, 0.05, 0.045, M.g, (XL + XR) / 2, BANDA + 0.02, ZF + 0.02, 0.008));
  SET.add(caja(XR - XL, 0.1, 0.05, M.navy, (XL + XR) / 2, 0.05, ZF + 0.03, 0.008));
  // ---- zona A: el mancuernero bajo contra la pared, las pesas rusas a los costados ----
  { const rx = 0, rz = ZF + 0.38, L = 1.9;
    for (const s of [-1, 1]) SET.add(caja(0.06, 0.86, 0.42, M.navy, rx + s * (L / 2 + 0.03), 0.43, rz, 0.012));
    for (const [y, z] of [[0.3, rz + 0.06], [0.68, rz - 0.04]]) { const e = caja(L, 0.035, 0.28, M.navy2, rx, y, z, 0.01); e.rotation.x = 0.22; SET.add(e); SET.add(caja(L, 0.05, 0.02, M.cr2, rx, y - 0.02, z + 0.14, 0.006)); }
    let k = 0; for (const [y, z] of [[0.41, rz + 0.06], [0.79, rz - 0.04]]) for (let i = 0; i < 7; i++) { const r = 0.052 + 0.006 * (k >> 1) * 0.8, d = crearMancuerna(r, k % 4 < 2 ? M.hierro : M.navy3); d.position.set(rx - L / 2 + 0.15 + i * ((L - 0.3) / 6), y + r * 0.15, z); d.rotation.x = 0.22; SET.add(d); k++; } }
  for (let i = 0; i < 3; i++) { const g = crearKettle(i % 2 ? M.navy3 : M.g, 1.1 + i * 0.12); g.position.set(1.28 + i * 0.32, 0, ZF + 0.35); SET.add(g); }
  for (let i = 0; i < 4; i++) SET.add(mesh(new THREE.CylinderGeometry(0.2 - i * 0.012, 0.2 - i * 0.012, 0.05, 26), i % 2 ? M.navy3 : M.verdeA, -1.35, 0.026 + i * 0.052, ZF + 0.4));
  // ---- zona B: el banco y, atrás, el rack de sentadilla con la barra ----
  { const b = new THREE.Group(); b.position.set(BANCO.x, 0, BANCO.z); SET.add(b);
    b.add(caja(1.05, 0.09, 0.36, M.navy3, 0, BANCO.h - 0.045, 0, 0.035)); b.add(caja(0.9, 0.04, 0.1, M.navy, 0, BANCO.h - 0.1, 0, 0.01));
    for (const s of [-1, 1]) { b.add(caja(0.055, BANCO.h - 0.1, 0.055, M.cr2, s * 0.4, (BANCO.h - 0.1) / 2, 0, 0.01)); b.add(caja(0.07, 0.04, 0.42, M.cr2, s * 0.4, 0.02, 0, 0.01)); } }
  // (r1) la barra cargada, en el piso: el rack de pie salía de las cabezas
  { const cx = -3.6, z = ZF + 0.6; SET.add(mesh(new THREE.CylinderGeometry(0.017, 0.017, 2.1, 12).rotateZ(Math.PI / 2), M.metal, cx, 0.23, z));
    for (const s of [-1, 1]) for (const [d, r, m] of [[0.72, 0.23, M.g], [0.78, 0.23, M.navy], [0.84, 0.17, M.navy]]) SET.add(mesh(new THREE.CylinderGeometry(r, r, 0.05, 28).rotateZ(Math.PI / 2), m, cx + s * d, 0.23, z)); }
  if (0) { const cx = -3.1, z = ZF + 0.55;
    for (const s of [-1, 1]) { SET.add(caja(0.09, 2.2, 0.09, M.navy, cx + s * 0.6, 1.1, z, 0.012)); SET.add(caja(0.12, 0.06, 0.6, M.navy, cx + s * 0.6, 0.03, z + 0.15, 0.01)); SET.add(caja(0.06, 0.05, 0.14, M.cr2, cx + s * 0.6, 1.24, z + 0.09, 0.008)); }
    SET.add(caja(1.29, 0.09, 0.09, M.navy, cx, 2.18, z, 0.012));
    SET.add(mesh(new THREE.CylinderGeometry(0.017, 0.017, 2.1, 12).rotateZ(Math.PI / 2), M.metal, cx, 1.3, z + 0.11));
    for (const s of [-1, 1]) for (const [d, r, m] of [[0.75, 0.22, M.verdeA], [0.8, 0.22, M.navy3], [0.85, 0.17, M.navy3]]) SET.add(mesh(new THREE.CylinderGeometry(r, r, 0.045, 28).rotateZ(Math.PI / 2), m, cx + s * d, 1.3, z + 0.11)); }
  { const c = crearCajon(); c.position.set(-4.55, 0, ZF + 0.55); SET.add(c); }
  // ---- zona C: el mostrador contra la pared, con el estante de toallas y bidones ----
  const L = MOS.x1 - MOS.x0, mx = (MOS.x0 + MOS.x1) / 2, P = MOS.z1 - MOS.z0, zc = (MOS.z0 + MOS.z1) / 2, Y = MOS.Y;
  SET.add(caja(L + 0.08, 0.06, P + 0.06, M.madera, mx, Y - 0.03, zc + 0.02, 0.015)); SET.add(caja(L, Y - 0.06, P - 0.05, M.navy2, mx, (Y - 0.06) / 2, zc, 0.02)); SET.add(caja(L + 0.02, 0.05, 0.03, M.g, mx, Y - 0.12, MOS.z1 - 0.02, 0.008));
  // arriba del mostrador, a la izquierda: toallas dobladas y dos bidones (nada detrás del número)
  for (let i = 0; i < 4; i++) SET.add(caja(0.34, 0.06, 0.24, [M.gd, M.cr, M.edge, M.cr][i], 2.28, Y + 0.032 + i * 0.062, zc, 0.025));
  for (const [x, m] of [[4.28, M.navy3], [4.44, M.gd]]) { SET.add(caja(0.12, 0.26, 0.1, m, x, Y + 0.13, zc, 0.035)); SET.add(mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.045, 14), M.cr, x, Y + 0.28, zc)); }
}
fusionar(SET);
