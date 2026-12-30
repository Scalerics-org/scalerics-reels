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
// LA SALA: pared verde muy clara lisa, sin zócalo; piso navy; mancuernero crema
// =====================================================================================================
const XL = -5, XR = 5, ZF = -2.6, ZB = 6, HW = 5.2;
const PARED = 0xcfeebc;
const SET = new THREE.Group(); scene.add(SET);
const SALTAN = [new THREE.Group(), new THREE.Group()]; SALTAN.forEach((g) => scene.add(g));   // las mancuernas del fondo (pares e impares): saltan con el ¡PUM!
{
  const pisoT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#2c4268"; x.fillRect(0, 0, w, 10); x.fillRect(0, 0, 10, h); });
  pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set((XR - XL) / 1.25, (ZB - ZF) / 1.25);
  const piso = mesh(new THREE.PlaneGeometry(XR - XL, ZB - ZF), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.95 }), 0, 0, (ZF + ZB) / 2); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; SET.add(piso);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(XR - XL, HW), new THREE.MeshBasicMaterial({ color: PARED, toneMapped: false })); p.position.set(0, HW / 2, ZF); SET.add(p);
  SET.add(caja(XR - XL, 0.07, 0.04, M.navy2, 0, 0.035, ZF + 0.02, 0.006));   // la línea del piso, nada más
  const cr = mat(0xf3f1e8, 0.75), cr2 = mat(0xd9d7c9, 0.75);
  { const rx = -0.05, rz = ZF + 0.42, L = 2.7;
    for (const s of [-1, 1]) SET.add(caja(0.07, 0.92, 0.44, cr, rx + s * (L / 2 + 0.03), 0.46, rz, 0.014));
    for (const [y, z] of [[0.32, rz + 0.06], [0.73, rz - 0.04]]) { const e = caja(L, 0.04, 0.3, cr2, rx, y, z, 0.01); e.rotation.x = 0.22; SET.add(e); SET.add(caja(L, 0.06, 0.02, cr, rx, y - 0.02, z + 0.15, 0.006)); }
    let k = 0; for (const [y, z] of [[0.43, rz + 0.06], [0.84, rz - 0.04]]) for (let i = 0; i < 8; i++) { const r = 0.055 + 0.004 * (i % 4), d = crearMancuerna(r, k % 4 < 2 ? M.hierro : M.navy3); d.position.set(rx - L / 2 + 0.2 + i * ((L - 0.4) / 7) + (i < 4 ? -0.03 : 0.03), y + r * 0.15, z); d.rotation.x = 0.22; SALTAN[i % 2].add(d); k++; } }
  // el cartel del estudio y el reloj, en la pared (tono sobre tono: atrás de las burbujas no compiten)
  { const t = lienzo(1400, 330, (x, w, h) => { x.fillStyle = "#cfeebc"; x.fillRect(0, 0, w, h); x.fillStyle = "#a9d68d"; x.beginPath(); x.roundRect(8, 8, w - 16, h - 16, 50); x.fill(); x.fillStyle = "#cfeebc"; x.font = F(900, 150); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("ESTUDIO MAURO", w / 2, h / 2 + 8, w - 110); });
    const c = plano(2.5, 0.59, t, -0.1, 2.02, ZF + 0.012, true); c.receiveShadow = false; SET.add(c); }
  for (let i = 0; i < 4; i++) SET.add(mesh(new THREE.CylinderGeometry(0.22 - i * 0.012, 0.22 - i * 0.012, 0.055, 26), i % 2 ? M.navy3 : cr2, 1.95, 0.03 + i * 0.057, ZF + 0.45));
  for (let i = 0; i < 2; i++) { const g = crearKettle(i ? M.navy3 : cr2, 1.3 + i * 0.12); g.position.set(-1.8 - i * 0.36, 0, ZF + 0.45); SET.add(g); }
}
fusionar(SET); SALTAN.forEach((g) => fusionar(g));
