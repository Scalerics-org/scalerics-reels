// =====================================================================================================
// "VETERINARIA INÉS": LA RECEPCIÓN (x = 0). El mostrador a lo largo de x (Inés del lado +z, los clientes del lado -z). La puerta, abierta, en la
// pared del fondo (z = ZF), a la derecha; más allá del mostrador, contra la pared derecha, espera Graciela. Pared crema, zócalo y piso navy claro.
// EL CONSULTORIO (x = CX) y EL LIVING de Gerardo (x = KL): las dos mitades de la videollamada. Solo se dibuja lo que se ve.
// =====================================================================================================
const PARED = 0xefe0bd, CX = 30, KL = 50;
M.pared2 = mat(PARED, 0.92, { emissive: PARED, emissiveIntensity: 0.06 }); M.cr = mat(C.cr, 0.75, { emissive: 0xefeee5, emissiveIntensity: 0.1 }); M.zoc = mat(0x2c4a7c, 0.85);
const ZF = -2.4, ZD = 2.7, XI = -3.4, XD = 3.25;
const PUE = { x0: 0.86, x1: 2.1, y1: 2.24 }; PUE.cx = (PUE.x0 + PUE.x1) / 2;
const VEN = { x0: -0.55, x1: 0.42, y0: 0.95, y1: 2.05 };
const MOS = { x0: -0.35, x1: 1.02, z: 0, d: 0.46, alto: 0.92 };
const posterT = lienzo(400, 520, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.strokeStyle = "#efeee5"; x.lineWidth = 12; x.strokeRect(24, 24, w - 48, h - 48); x.fillStyle = "#5ce611"; huella(x, w / 2, 215, 1.9); x.fillStyle = "#efeee5"; x.fillRect(60, 420, w - 120, 26); });
function estante(g, x0, x1, z, y, sem = 0) {
  g.add(caja(x1 - x0, 0.04, 0.26, M.navy3, (x0 + x1) / 2, y, z + 0.13, 0.008)); const n = Math.floor((x1 - x0) / 0.33);
  for (let i = 0; i < n; i++) { const k = i + sem, x = x0 + 0.18 + i * 0.33; if (k % 5 === 3) { g.add(mesh(new THREE.SphereGeometry(0.095, 20, 14), k % 2 ? M.g : M.gd, x, y + 0.115, z + 0.13)); continue; } const h = [0.27, 0.2, 0.3, 0.2, 0.24][k % 5]; g.add(caja(0.23, h, 0.16, [M.g, M.navy2, M.edge, M.cr, M.gd][k % 5], x, y + 0.02 + h / 2, z + 0.13, 0.025)); }
}
function banderines(g, x0, x1, z, y) {
  const s = new THREE.Shape(); s.moveTo(-0.11, 0); s.lineTo(0.11, 0); s.lineTo(0, -0.21); s.closePath(); const tg = new THREE.ExtrudeGeometry(s, { depth: 0.008, bevelEnabled: false });
  for (let x = x0, i = 0; x < x1; x += 0.27, i++) g.add(mesh(tg, [M.g, M.navy2, M.gd][i % 3], x, y - 0.06 * Math.sin(((i % 6) / 6) * Math.PI), z));
}
const HP = 3.7;
// un tramo de pared que mira a +z local, con su zócalo
function tramo(g, x0, x1, y0 = 0, y1 = HP, m = M.pared2, zoc = M.zoc) { const w = x1 - x0, cx = (x0 + x1) / 2, p = mesh(new THREE.BoxGeometry(w + 0.02, y1 - y0 + 0.02, 0.16), m, cx, (y0 + y1) / 2, -0.08); p.castShadow = false; g.add(p); if (y0 === 0 && zoc) { const h = Math.min(0.62, y1); g.add(caja(w, h, 0.03, zoc, cx, h / 2, 0.012, 0.004)); if (h > 0.6) g.add(caja(w, 0.035, 0.045, M.g, cx, h + 0.012, 0.014, 0.006)); } }
const muroG = (g, x, z, ry) => { const m = new THREE.Group(); m.position.set(x, 0, z); m.rotation.y = ry; g.add(m); return m; };
const grupo = (x = 0) => { const g = new THREE.Group(); g.position.x = x; scene.add(g); return g; };
const pisoDe = (g, w, d, z, c = 0x4a6a9e) => { const p = mesh(new THREE.PlaneGeometry(w, d), mat(c, 0.85), 0, 0, z); p.rotation.x = -Math.PI / 2; p.castShadow = false; g.add(p); };
const cerrar = (...L) => { for (const g of L) { sombras(g); fusionar(g); } };
const RECE = grupo(), FONDO = grupo(), DERE = grupo(), FRENTE = grupo(), MOSG = grupo(), CALLE = grupo(), MARCO = grupo(); MARCO.position.z = ZF;   // MARCO: el de la puerta, que se sacude con el TOC
{
  pisoDe(RECE, 9, 5.12, 0.15);
  // la pared del fondo: ventana, puerta
  { const m = muroG(FONDO, 0, ZF, 0); // una sola pieza con los dos huecos: sin costuras a la vista
    const sh = new THREE.Shape(); sh.moveTo(XI, 0); const h_ = 0.04; sh.lineTo(PUE.x0 - h_, 0); sh.lineTo(PUE.x0 - h_, PUE.y1 + h_); sh.lineTo(PUE.x1 + h_, PUE.y1 + h_); sh.lineTo(PUE.x1 + h_, 0);   // (r2) los huecos, más grandes que el marco por dentro: el canto de la pared coincidía con el del marco y titilaba
     sh.lineTo(XD + 0.1, 0); sh.lineTo(XD + 0.1, HP); sh.lineTo(XI, HP); sh.closePath(); const hu = new THREE.Path(); hu.moveTo(VEN.x0 - h_, VEN.y0 - h_); hu.lineTo(VEN.x1 + h_, VEN.y0 - h_); hu.lineTo(VEN.x1 + h_, VEN.y1 + h_); hu.lineTo(VEN.x0 - h_, VEN.y1 + h_); hu.closePath(); sh.holes.push(hu);
    m.add(mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.16, bevelEnabled: false }), M.pared2, 0, 0, -0.16)); const zo = (a, b) => { m.add(caja(b - a, 0.62, 0.03, M.zoc, (a + b) / 2, 0.31, 0.012, 0.004)); m.add(caja(b - a, 0.035, 0.045, M.g, (a + b) / 2, 0.632, 0.014, 0.006)); }; zo(XI, PUE.x0 - 0.05); zo(PUE.x1 + 0.05, XD + 0.1); m.add(caja(PUE.x1 - PUE.x0 + 0.1, 0.05, 0.42, M.navy2, PUE.cx, -0.018, -0.1, 0.006));
    const mar = (m, x0, x1, y0, y1, a) => { for (const x of [x0 - a / 2, x1 + a / 2]) m.add(caja(a, y1 - y0 + a, 0.26, M.navy2, x, (y0 + y1 + a) / 2, -0.08, 0.012)); m.add(caja(x1 - x0 + 2 * a, a, 0.26, M.navy2, (x0 + x1) / 2, y1 + a / 2, -0.08, 0.012)); if (y0 > 0) m.add(caja(x1 - x0 + 2 * a, a, 0.28, M.navy2, (x0 + x1) / 2, y0 - a / 2, -0.07, 0.012)); };
    mar(m, VEN.x0, VEN.x1, VEN.y0, VEN.y1, 0.07); mar(MARCO, PUE.x0, PUE.x1, 0, PUE.y1, 0.1);
    estante(m, -0.7, 0.62, 0, 2.42, 1); banderines(m, -0.8, 3.2, 0.03, 3.3); }
  // la derecha: el banco, el póster, el estante
  { const m = muroG(DERE, XD, 0, -Math.PI / 2); tramo(m, ZF - 0.1, ZD + 0.1); estante(m, -1.5, 1.6, 0, 2.3, 0); banderines(m, -1.9, 2.2, 0.03, 3.12); }
  { const m = muroG(FRENTE, 0, ZD, Math.PI); tramo(m, -XD - 0.1, -XI); estante(m, -2.5, 2.4, 0, 2.2, 2); banderines(m, -2.8, 2.8, 0.03, 3.05); m.add(caja(0.62, 0.79, 0.02, M.navy, -1.5, 1.5, 0.01, 0.006)); m.add(plano(0.56, 0.73, posterT, -1.5, 1.5, 0.025)); }
  // el mostrador: navy con tapa crema, filete verde del lado del cliente
  const W = MOS.x1 - MOS.x0, cx = (MOS.x0 + MOS.x1) / 2;
  MOSG.add(caja(W + 0.08, 0.055, MOS.d + 0.08, M.cr, cx, MOS.alto - 0.0275, 0, 0.014)); MOSG.add(caja(W, MOS.alto - 0.05, MOS.d, M.navy3, cx, (MOS.alto - 0.05) / 2, 0, 0.012)); MOSG.add(caja(W - 0.06, 0.05, 0.02, M.g, cx, MOS.alto - 0.16, -MOS.d / 2 - 0.004, 0.008)); MOSG.add(caja(0.02, 0.05, MOS.d - 0.06, M.g, MOS.x0 - 0.004, MOS.alto - 0.16, 0, 0.008));
  { const p = plano(0.3, 0.3, lienzo(256, 256, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; huella(x, w / 2, h / 2 + 10, 1.3); }), MOS.x0 - 0.003, 0.52, 0); p.rotation.y = -Math.PI / 2; MOSG.add(p); }
  // la calle: vereda, cordón, asfalto, casas de enfrente, un árbol; día de sol
  const ve = mesh(new THREE.PlaneGeometry(16, 3.0), mat(0xd6d3c6, 0.95), 0, -0.02, ZF - 1.6); ve.rotation.x = -Math.PI / 2; CALLE.add(ve); CALLE.add(caja(16, 0.1, 0.12, M.cr3, 0, -0.05, ZF - 3.1, 0.02));
  const as = mesh(new THREE.PlaneGeometry(16, 5), M.asfalto, 0, -0.1, ZF - 5.6); as.rotation.x = -Math.PI / 2; CALLE.add(as);
  const casa = (x, w, h, m, v) => { CALLE.add(caja(w, h, 0.6, m, x, h / 2 - 0.1, ZF - 8.2, 0.03)); for (const s of [-1, 1]) CALLE.add(caja(w * 0.24, 0.9, 0.06, v, x + s * w * 0.27, h - 1.1, ZF - 7.88, 0.02)); CALLE.add(caja(w * 0.26, 1.5, 0.06, v, x, 0.65, ZF - 7.88, 0.02)); };
  casa(-3.1, 2.4, 2.8, M.cr2, M.navy3); casa(-0.6, 2.3, 3.3, mat(0x8fa4c4, 0.9), M.cr); casa(1.8, 2.3, 2.7, mat(0x7fa06f, 0.9), M.cr); casa(4.2, 2.3, 3.1, mat(0xd9c49a, 0.9), M.navy3);
  CALLE.add(mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.8, 10), mat(0x7a5a3c, 0.9), 0.0, 0.85, ZF - 2.8)); for (const [x, y, r] of [[0.0, 2.2, 0.62], [-0.38, 1.95, 0.44], [0.4, 2.0, 0.46]]) CALLE.add(mesh(new THREE.SphereGeometry(r, 18, 14), M.gd, x, y, ZF - 2.8));
  cerrar(RECE, MARCO, FONDO, DERE, FRENTE, MOSG, CALLE); CALLE.traverse((o) => { if (o.isMesh) o.castShadow = false; });
}
// la hoja de vidrio, abierta hacia la calle; el vidrio de la ventana; la campanita
const vidrioM = new THREE.MeshBasicMaterial({ color: 0xe8f2f8, transparent: true, opacity: 0.16, depthWrite: false, toneMapped: false });
{ const p = new THREE.Mesh(new THREE.PlaneGeometry(VEN.x1 - VEN.x0, VEN.y1 - VEN.y0), vidrioM); p.position.set((VEN.x0 + VEN.x1) / 2, (VEN.y0 + VEN.y1) / 2, ZF - 0.08); p.renderOrder = 5; FONDO.add(p); }
const CAMPA = new THREE.Group(); CAMPA.position.set(PUE.x1 - 0.16, PUE.y1 + 0.02, 0.14); MARCO.add(CAMPA);
{ CAMPA.add(mesh(new THREE.LatheGeometry([[0.0, 0.1], [0.03, 0.098], [0.045, 0.045], [0.066, 0.0], [0.072, -0.008]].map(([r, y]) => new THREE.Vector2(r, y)), 20), mat(0xd8b45a, 0.3, { metalness: 0.5, side: THREE.DoubleSide }), 0, -0.13, 0)); CAMPA.add(mesh(new THREE.SphereGeometry(0.02, 10, 8), M.navy, 0, -0.135, 0)); CAMPA.add(mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.05, 6), M.navy, 0, -0.01, 0)); sombras(CAMPA); }
// ---- el consultorio: pared verde muy clara, la camilla de acero atrás, el escritorio de Inés adelante ----
const CONS = grupo(CX); M.pv = mat(0xcfeebc, 0.92, { emissive: 0xcfeebc, emissiveIntensity: 0.08 });
{
  pisoDe(CONS, 8, 8, 1); const m = muroG(CONS, 0, -1.35, 0); tramo(m, -4, 4, 0, HP, M.pv); estante(m, -1.25, 0.3, 0, 1.78, 1); m.add(caja(0.46, 0.59, 0.02, M.navy, 0.86, 1.72, 0.01, 0.006)); m.add(plano(0.41, 0.54, posterT, 0.86, 1.72, 0.025));
  CONS.add(caja(1.9, 0.05, 0.62, M.cr, 0, 0.75, 0.52, 0.014)); CONS.add(caja(1.8, 0.7, 0.5, M.navy3, 0, 0.36, 0.52, 0.012)); CONS.add(caja(0.5, 0.6, 0.09, M.navy2, 0, 0.92, -0.3, 0.05)); cerrar(CONS);
}
// ---- el living de Gerardo: pared azul apagada, el sillón navy, un almohadón y un cuadro ----
const LIV = grupo(KL);
{
  pisoDe(LIV, 8, 8, 1, 0x3a5688); const m = muroG(LIV, 0, -1.3, 0); tramo(m, -4, 4, 0, HP, mat(0xe3d3b0, 0.92), null);
  const c1 = lienzo(500, 400, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#9fc6dd"; x.fillRect(0, 0, w, 230); x.fillStyle = "#5ce611"; x.beginPath(); x.ellipse(140, 300, 260, 110, 0, 0, 7); x.fill(); x.fillStyle = "#3fa60a"; x.beginPath(); x.ellipse(420, 330, 230, 110, 0, 0, 7); x.fill(); x.fillStyle = "#fffdf0"; x.beginPath(); x.arc(390, 90, 44, 0, 7); x.fill(); });
  m.add(caja(0.7, 0.57, 0.03, M.navy2, -0.62, 1.66, 0.02, 0.01)); m.add(plano(0.63, 0.5, c1, -0.62, 1.66, 0.037));
  const ms = mat(0x1f3254, 0.9), ms2 = mat(0x2f4a78, 0.9); LIV.add(caja(1.9, 0.34, 0.85, ms, 0, 0.23, 0, 0.06)); LIV.add(caja(1.9, 0.78, 0.24, ms, 0, 0.68, -0.36, 0.09)); for (const s of [-1, 1]) { LIV.add(caja(0.22, 0.62, 0.85, ms, s * 0.96, 0.37, 0, 0.08)); LIV.add(caja(0.8, 0.15, 0.62, ms2, s * 0.42, 0.42, 0.08, 0.05)); }
  { const al = caja(0.4, 0.36, 0.13, M.g, 0.58, 0.8, -0.14, 0.06); al.rotation.set(-0.25, -0.2, -0.1); LIV.add(al); }
  { const la = new THREE.Group(); la.position.set(0.78, 0, -0.95); LIV.add(la); la.add(mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.45, 8), M.navy, 0, 0.75, 0)); la.add(mesh(new THREE.CylinderGeometry(0.17, 0.25, 0.32, 24, 1, true), mat(0xf3eedb, 0.9, { side: THREE.DoubleSide, emissive: 0xf3eedb, emissiveIntensity: 0.5 }), 0, 1.6, 0)); }
  cerrar(LIV);
}
