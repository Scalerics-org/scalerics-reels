// =====================================================================================================
// LA RECEPCIÓN (de mañana). El mostrador en z = 0; Inés y Bruno del lado de z < 0, contra la pared del fondo (z = ZB: azulejo verde
// abajo, crema arriba, así Coco, que es blanco, siempre queda sobre verde); los clientes y la cámara del lado de z > 0. A la derecha
// (x = XR) el banco de espera; de frente (z = ZP) la puerta de vidrio y la calle: solo se ve en el plano de Graciela.
// =====================================================================================================
M.pared2 = mat(0xf3eedd, 0.92, { emissive: 0xf3eedd, emissiveIntensity: 0.14 }); M.cr = mat(C.cr, 0.75, { emissive: 0xefeee5, emissiveIntensity: 0.1 });
const ZB = -1.7, ZP = 3.6, XL = -2.6, XR = 2.7;
const MOS = { x0: -0.4, x1: 1.9, z: 0, d: 0.62, alto: 0.94 };
const REC = new THREE.Group(); scene.add(REC);
const MOSTR = new THREE.Group(); scene.add(MOSTR);
const posterT = lienzo(400, 520, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.strokeStyle = "#efeee5"; x.lineWidth = 12; x.strokeRect(24, 24, w - 48, h - 48); x.fillStyle = "#5ce611"; huella(x, w / 2, 215, 1.9); x.fillStyle = "#efeee5"; x.fillRect(60, 420, w - 120, 26); });
function banderines(g, x0, x1, z, y) {
  const s = new THREE.Shape(); s.moveTo(-0.11, 0); s.lineTo(0.11, 0); s.lineTo(0, -0.21); s.closePath(); const tg = new THREE.ExtrudeGeometry(s, { depth: 0.008, bevelEnabled: false });
  for (let x = x0, i = 0; x < x1; x += 0.27, i++) g.add(mesh(tg, [M.g, M.navy2, M.gd][i % 3], x, y - 0.06 * Math.sin(((i % 6) / 6) * Math.PI), z));
}
function estante(g, x0, x1, z, y, sem = 0) {
  g.add(caja(x1 - x0, 0.035, 0.26, M.navy3, (x0 + x1) / 2, y, z + 0.13, 0.008)); const n = Math.floor((x1 - x0) / 0.33);
  for (let i = 0; i < n; i++) { const k = i + sem, x = x0 + 0.18 + i * 0.33; if (k % 5 === 3) { g.add(mesh(new THREE.SphereGeometry(0.095, 20, 14), k % 2 ? M.g : M.gd, x, y + 0.112, z + 0.13)); continue; } const h = [0.27, 0.2, 0.3, 0.2, 0.24][k % 5]; g.add(caja(0.23, h, 0.16, [M.g, M.cr2, M.edge, M.cr, M.gd][k % 5], x, y + 0.018 + h / 2, z + 0.13, 0.025)); }
}
{
  const piso = mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.85 }), 0, 0, 1.2); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; REC.add(piso);
  const lado = (x, z, ry, a, b, f) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; REC.add(g); pared(g, a, b); g.add(caja(b - a, 0.14, 0.03, M.navy3, (a + b) / 2, 0.07, 0.015, 0.01)); g.add(caja(b - a, 0.05, 0.03, M.navy3, (a + b) / 2, AZ, 0.012, 0.01)); if (f) f(g); };
  lado(0, ZB, 0, XL - 0.1, XR + 0.1, (g) => { estante(g, -2.2, 2.4, 0, 2.2); banderines(g, -2.5, 2.7, 0.03, 2.95); });
  lado(XL, 0, Math.PI / 2, -ZP - 0.1, -ZB + 0.1, (g) => { estante(g, -2.6, 1.2, 0, 2.2, 2); banderines(g, -3.4, 1.6, 0.03, 2.95); });
  // la pared del banco de espera (el eje x de este grupo es el z del mundo)
  lado(XR, 0, -Math.PI / 2, ZB - 0.1, ZP + 0.1, (g) => {
    banderines(g, -1.6, 3.5, 0.03, 2.95); estante(g, -1.4, 0.2, 0, 2.2, 1);
    const p = plano(0.56, 0.73, posterT, 0.36, 1.6, 0.014); g.add(p); g.add(caja(0.62, 0.79, 0.016, M.navy, 0.36, 1.6, 0.003, 0.006));
  });
  const techo = mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshBasicMaterial({ color: 0xefeadb }), 0, HW, 1.2); techo.rotation.x = Math.PI / 2; techo.castShadow = false; REC.add(techo);
  // el banco: tabla crema, patas navy, respaldo
  const bn = new THREE.Group(); bn.position.set(XR - 0.3, 0, 1.45); bn.rotation.y = -Math.PI / 2; REC.add(bn);
  bn.add(caja(1.75, 0.07, 0.46, M.cr, 0, 0.47, 0, 0.025)); bn.add(caja(1.75, 0.3, 0.05, M.cr, 0, 0.82, -0.22, 0.025)); for (const x of [-0.75, 0.75]) { bn.add(caja(0.07, 0.44, 0.4, M.navy3, x, 0.22, 0, 0.012)); bn.add(caja(0.06, 0.5, 0.05, M.navy3, x, 0.7, -0.24, 0.012)); }
  // el gancho y la correa roja apagada de Mora, colgada sobre el banco
  const gc = new THREE.Group(); gc.position.set(XR, 1.62, 1.62); gc.rotation.y = -Math.PI / 2; REC.add(gc);
  gc.add(caja(0.16, 0.16, 0.03, M.navy2, 0, 0, 0.015, 0.02)); { const p = mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.12, 12), M.metal, 0, 0, 0.08); p.rotation.x = Math.PI / 2; gc.add(p); gc.add(mesh(ESF, M.metal, 0, 0, 0.14, 0.028)); }
  sombras(REC);
  // ---- EL MOSTRADOR ----
  const mo = new THREE.Group(); mo.position.set((MOS.x0 + MOS.x1) / 2, 0, MOS.z); MOSTR.add(mo);
  const W = MOS.x1 - MOS.x0;
  mo.add(caja(W + 0.08, 0.055, MOS.d + 0.08, mat(0x35507e, 0.55), 0, MOS.alto - 0.0275, 0, 0.018));
  mo.add(caja(W, MOS.alto - 0.05, MOS.d, M.navy3, 0, (MOS.alto - 0.05) / 2, 0, 0.012));
  mo.add(caja(W - 0.02, 0.05, 0.02, M.g, 0, 0.1, MOS.d / 2 + 0.005, 0.01));
}
// la correa de Mora, colgada del gancho: grupo aparte, se balancea
const LAZO = new THREE.Group(); LAZO.position.set(XR - 0.1, 1.64, 1.62); LAZO.rotation.y = -Math.PI / 2; scene.add(LAZO); const LAZOG = new THREE.Group(); LAZO.add(LAZOG);
{ const tubo = (pts, r, m) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, r, 8), m);
  LAZOG.add(tubo([V3(0.0, 0.0, 0.0), V3(-0.07, -0.1, -0.01), V3(-0.1, -0.32, -0.04), V3(-0.03, -0.52, -0.045), V3(0.06, -0.4, -0.04), V3(0.08, -0.14, -0.02), V3(0.0, 0.0, 0.0)], 0.018, M.red));
  LAZOG.add(tubo([V3(0.0, 0.0, -0.01), V3(0.1, -0.12, -0.03), V3(0.14, -0.38, -0.045), V3(0.1, -0.62, -0.045), V3(0.14, -0.72, -0.045)], 0.018, M.red)); LAZOG.add(mesh(ESF, M.metal, 0.145, -0.75, -0.045, 0.024, 0.036, 0.02)); sombras(LAZO); }
sombras(MOSTR); fusionar(REC); fusionar(MOSTR);
// ---- el cartel del frente del mostrador: dos textos (parte 1 y parte 2) ----
const filaHuellas = (x, w, y, n, k, claro = "#5ce611") => { for (let i = 0; i < n; i++) { x.fillStyle = "#0b1220"; const cx = w / 2 + (i - (n - 1) / 2) * (w - 130) / n; huella(x, cx + 3, y + 4, k); x.fillStyle = claro; huella(x, cx, y, k); } };
const cartelM = (l1, l2, l3) => lienzo(1400, 640, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, l1, 900, 176, w - 110); x.fillText(l1, w / 2, 140); ajustar(x, l2, 900, 176, w - 110); x.fillText(l2, w / 2, 326); if (!l3) return filaHuellas(x, w, 516, 10, 0.82); x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(90, 436, w - 180, 152, 76); x.fill(); x.fillStyle = "#5ce611"; ajustar(x, l3, 900, 96, w - 460); x.fillText(l3, w / 2 + 60, 516); huella(x, 186, 512, 0.74); });
const CART1 = cartelM("EL DÉCIMO BAÑO", "ES GRATIS"), CART2 = cartelM("SUMÁ PUNTOS", "CON CADA BAÑO", "1 baño = 100 puntos");
const CARTELM = new THREE.Group(); CARTELM.position.set(0.09, 0.6, MOS.d / 2); scene.add(CARTELM);
CARTELM.add(caja(0.96, 0.45, 0.016, M.g, 0, 0, 0.006, 0.02)); const cartelP = plano(0.92, 0.42, CART1, 0, 0, 0.0155); CARTELM.add(cartelP);
// ---- la fachada: la pared de la puerta, la hoja de vidrio (abierta), la calle. Coordenadas propias, girada media vuelta ----
const FAC = new THREE.Group(); FAC.position.set(0, 0, ZP); FAC.rotation.y = Math.PI; scene.add(FAC);
const PUE = { x0: -1.2, x1: -0.2, y1: 2.2 };
{
  const g = new THREE.Group(); FAC.add(g); pared(g, -XR - 0.1, PUE.x0); pared(g, PUE.x0, PUE.x1, PUE.y1, HW); pared(g, PUE.x1, -XL + 0.1);
  for (const x of [PUE.x0, PUE.x1]) FAC.add(caja(0.08, PUE.y1 + 0.04, 0.26, M.navy3, x, PUE.y1 / 2, -0.09, 0.01)); FAC.add(caja(PUE.x1 - PUE.x0 + 0.08, 0.08, 0.26, M.navy3, (PUE.x0 + PUE.x1) / 2, PUE.y1, -0.09, 0.01));
  banderines(FAC, -2.6, 2.5, 0.03, 2.9); { const p = plano(0.56, 0.73, posterT, 0.32, 1.5, 0.014); FAC.add(p); }
  const ve = mesh(new THREE.PlaneGeometry(16, 2.4), mat(0xc9ccd0, 0.95), 0, -0.03, -1.4); ve.rotation.x = -Math.PI / 2; FAC.add(ve);
  const as = mesh(new THREE.PlaneGeometry(16, 5), M.asfalto, 0, -0.1, -5.0); as.rotation.x = -Math.PI / 2; FAC.add(as); FAC.add(caja(16, 0.1, 0.12, M.cr2, 0, -0.05, -2.6, 0.02));
  const casa = (x, w, h, m, v) => { FAC.add(caja(w, h, 0.6, m, x, h / 2 - 0.1, -7.6, 0.03)); for (let i = 0; i < 2; i++) FAC.add(caja(w * 0.24, 0.9, 0.06, v, x + (i ? 1 : -1) * w * 0.24, h - 1.1, -7.28, 0.02)); FAC.add(caja(w * 0.26, 1.5, 0.06, v, x, 0.65, -7.28, 0.02)); };
  casa(-3.6, 2.4, 2.6, M.cr, M.navy3); casa(-1.1, 2.3, 3.1, mat(0x9fb0c8, 0.9), M.cr); casa(1.3, 2.3, 2.5, mat(0xe3d3b0, 0.9), M.navy3);
  const ci = new THREE.Mesh(new THREE.PlaneGeometry(30, 14), new THREE.MeshBasicMaterial({ color: 0xbcd9ea, toneMapped: false })); ci.position.set(0, 5, -12); FAC.add(ci);
  sombras(FAC); fusionar(FAC);
  const vidrioM = new THREE.MeshBasicMaterial({ color: 0xe8f2f8, transparent: true, opacity: 0.12, depthWrite: false, toneMapped: false });
  const H = new THREE.Group(); H.position.set(PUE.x0 + 0.05, 0, 0.0); H.rotation.y = -1.75; FAC.add(H); const w = PUE.x1 - PUE.x0 - 0.1, h = PUE.y1 - 0.06;
  for (const x of [0.035, w - 0.035]) H.add(caja(0.07, h, 0.05, M.edge, x, h / 2 + 0.01, 0, 0.01)); for (const y of [0.08, h - 0.03]) H.add(caja(w, y < 1 ? 0.16 : 0.08, 0.05, M.edge, w / 2, y, 0, 0.01)); H.add(caja(0.035, 0.34, 0.05, M.acero, w - 0.05, 1.05, 0.05, 0.012)); sombras(H); const v = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.1, h - 0.2), vidrioM); v.position.set(w / 2, h / 2 + 0.05, 0); v.renderOrder = 5; H.add(v);
}
const CAMPA = new THREE.Group(); CAMPA.position.set(-0.45, 2.14, 0.12); FAC.add(CAMPA);
{ CAMPA.add(mesh(new THREE.LatheGeometry([[0.0, 0.07], [0.02, 0.068], [0.032, 0.03], [0.045, 0.0], [0.05, -0.005]].map(([r, y]) => new THREE.Vector2(r, y)), 18), mat(0xd8b45a, 0.3, { metalness: 0.5, side: THREE.DoubleSide }), 0, -0.08, 0)); CAMPA.scale.setScalar(1.5); sombras(CAMPA); }
