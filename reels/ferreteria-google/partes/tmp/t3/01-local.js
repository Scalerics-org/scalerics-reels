// =====================================================================================================
// EL LOCAL: el mostrador de Materiales Gustavo (el de ferreteria-encargo / corralon-cuenta). La pared del fondo (z = ZF)
// da a la VEREDA por el portón; detrás de Gustavo, la pared de cajoncitos crema; entre Gustavo y el portón, el pizarrón.
// =====================================================================================================
const tilde = (x, cx, cy, s, color = "#0b1220", lw = null) => { x.strokeStyle = color; x.lineWidth = lw ?? s * 0.28; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - s * 0.5, cy); x.lineTo(cx - s * 0.12, cy + s * 0.38); x.lineTo(cx + s * 0.55, cy - s * 0.42); x.stroke(); };
const SET = new THREE.Group(); scene.add(SET);
M.pallet = mat(0xb98d5e, 0.85); M.asfalto = mat(0x4a505c, 0.95); M.vereda = mat(0xd9d7c9, 0.9); M.hormigon = mat(0xc9c6bb, 0.9);
const ZF = -1.6, HW = 4.6;                          // la pared del fondo (chapa) y el alto del galpón
const PORTON = { x0: 1.3, x1: 3.9, alto: 3.0 };     // el portón a la vereda (a la derecha de Gustavo)
const MOS = { x0: -2.6, x1: 0.95, alto: 1.0, z0: -0.33, z1: 0.33 };   // el mostrador
const Y = MOS.alto;
const G0 = { x: -0.42, z: -0.6 };                    // Gustavo atrás del mostrador
const ZFR = 6.4;                                    // la pared del frente (detrás de los clientes y de la cámara general)
function chapa(grupo, w, h, cx, cy, ondas = true, m = M.chapa, mo = M.onda) {
  const g = new THREE.Group(); g.position.set(cx, cy, 0); grupo.add(g);
  const b = mesh(new THREE.BoxGeometry(w, h, 0.06), m, 0, 0, 0); b.castShadow = false; g.add(b);
  if (ondas) for (let x = -w / 2 + 0.08; x < w / 2 - 0.04; x += 0.16) { const o = mesh(new THREE.BoxGeometry(0.055, h, 0.04), mo, x, 0, 0.045); o.castShadow = false; g.add(o); }
  return g;
}
const cartelT = lienzo(1400, 270, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "MATERIALES GUSTAVO", 800, 170, w - 90); x.fillText("MATERIALES GUSTAVO", w / 2, h / 2 - 4); x.fillStyle = "#5ce611"; x.fillRect(90, h - 36, w - 180, 16); });
// ---- el pizarrón de tiza: el horario de verdad ("ABRIMOS 7:30"): Gustavo lo sabe, el buscador no ----
const PIZ = { x: 0.45, y: 2.2, w: 1.0, h: 0.78 };
const pizFondo = (x, w, h) => {
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h);
  x.fillStyle = "rgba(239,238,229,0.07)"; for (const [cx, cy, r] of [[260, 180, 150], [900, 560, 190], [560, 700, 140]]) { x.beginPath(); x.ellipse(cx, cy, r, r * 0.5, 0.3, 0, 7); x.fill(); }
};
const centrado = (x, txt, f, px, y, ancho, color = "#efeee5") => { let s = px; x.font = f(s); while (x.measureText(txt).width > ancho && s > 20) { s -= 4; x.font = f(s); } x.fillStyle = color; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, 0, y); };
const pizAT = lienzo(1220, 920, (x, w, h) => {
  pizFondo(x, w, h); x.save(); x.translate(w / 2, 0);
  centrado(x, "ABRIMOS", CAV, 190, 140, w - 110);
  centrado(x, "7:30", CAV, 330, 360, w - 120, "#5ce611");
  x.strokeStyle = "#efeee5"; x.lineWidth = 9; x.lineCap = "round"; x.beginPath(); x.moveTo(-380, 520); x.lineTo(380, 514); x.stroke();
  centrado(x, "LUN A VIE · HASTA 18:30", CAV, 120, 640, w - 110);
  centrado(x, "SÁB 8 A 13", CAV, 120, 790, w - 110);
  x.restore();
});
const PIZARRON = new THREE.Group(); scene.add(PIZARRON);
const pizM = new THREE.MeshStandardMaterial({ map: pizAT, roughness: 0.8 });
{
  PIZARRON.add(caja(PIZ.w + 0.12, PIZ.h + 0.12, 0.05, M.marco, 0, 0, 0, 0.02));
  const p = new THREE.Mesh(new THREE.PlaneGeometry(PIZ.w, PIZ.h), pizM); p.position.z = 0.03; p.receiveShadow = true; PIZARRON.add(p);
  PIZARRON.add(caja(PIZ.w * 0.9, 0.04, 0.08, M.marco, 0, -PIZ.h / 2 - 0.05, 0.05, 0.01)); PIZARRON.add(caja(0.09, 0.025, 0.025, M.cr, 0.3, -PIZ.h / 2 - 0.02, 0.06, 0.01));
  PIZARRON.position.set(PIZ.x, PIZ.y, ZF + 0.07);
}
// ---- las bolsas de portland (de corralon-portland): papel kraft con la franja navy "PORTLAND · 25 kg", sin marca ----
const BOL = { w: 0.58, h: 0.135, d: 0.38 };
const bolsaLadoT = lienzo(1160, 270, (x, w, h) => { x.fillStyle = "#e8dcc0"; x.fillRect(0, 0, w, h); x.fillStyle = "#1f3254"; x.fillRect(0, h * 0.28, w, h * 0.44); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "PORTLAND · 25 kg", 800, 92, w - 120); x.fillText("PORTLAND · 25 kg", w / 2, h / 2 + 4); });
const bolsaTapaT = lienzo(1160, 760, (x, w, h) => {
  x.fillStyle = "#e8dcc0"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#1f3254"; x.fillRect(0, h * 0.34, w, h * 0.32);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "PORTLAND", 900, 190, w - 160); x.fillText("PORTLAND", w / 2, h / 2 + 8);
  x.fillStyle = "#1f3254"; x.font = F(800, 110); x.fillText("25 kg", w / 2, h * 0.84);
});
const MB = { lado: new THREE.MeshStandardMaterial({ map: bolsaLadoT, roughness: 0.85 }), tapa: new THREE.MeshStandardMaterial({ map: bolsaTapaT, roughness: 0.85 }) };
const geoBolsa = rbox(BOL.w, BOL.h, BOL.d, 0.055, 3);
function crearBolsaPortland() { const m = new THREE.Mesh(geoBolsa, [M.kraft, M.kraft, MB.tapa, M.kraft, MB.lado, MB.lado]); m.castShadow = true; m.receiveShadow = true; return m; }
// ---- ladrillos de campo (terracota apagado: el único color cálido) ----
M.ladrillo = mat(0xb5694f, 0.85); M.ladrillo2 = mat(0xa45d45, 0.85); M.junta = mat(0xd8d2c0, 0.95);
const LAD = { w: 0.24, h: 0.055, d: 0.115 };
const geoLad = rbox(LAD.w, LAD.h, LAD.d, 0.006, 1);
function crearPalletLadrillos(filas = 6, cols = 4, prof = 8) {
  const g = new THREE.Group();
  for (const z of [-0.45, 0, 0.45]) g.add(caja(1.0, 0.035, 0.12, M.pallet, 0, 0.125, z, 0.008));
  for (const x of [-0.42, 0, 0.42]) g.add(caja(0.1, 0.09, 1.0, M.pallet, x, 0.06, 0, 0.008));
  // los ladrillos en bloque (una caja por hilada con la textura de las juntas: liviano para SwiftShader)
  const ladT = lienzo(512, 256, (x, w, h) => { x.fillStyle = "#d8d2c0"; x.fillRect(0, 0, w, h); for (let f = 0; f < 4; f++) for (let c = -1; c < 4; c++) { x.fillStyle = (f + c) % 3 ? "#b5694f" : "#a45d45"; x.fillRect(c * 128 + (f % 2) * 64 + 5, f * 64 + 5, 118, 54); } });
  const mL = new THREE.MeshStandardMaterial({ map: ladT, roughness: 0.85 });
  const b = mesh(new THREE.BoxGeometry(cols * LAD.w, filas * LAD.h, prof * LAD.d), [mL, mL, M.ladrillo, M.ladrillo, mL, mL], 0, 0.145 + (filas * LAD.h) / 2, 0); g.add(b);
  return sombras(g);
}
{
  const piso = mesh(new THREE.PlaneGeometry(12, ZFR - ZF), M.piso, 0.5, 0, (ZF + ZFR) / 2); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; SET.add(piso);
  const fondo = new THREE.Group(); fondo.position.z = ZF; SET.add(fondo);
  chapa(fondo, PORTON.x0 + 5.0, HW, (PORTON.x0 - 5.0) / 2, HW / 2);
  chapa(fondo, 6.2 - PORTON.x1, HW, (PORTON.x1 + 6.2) / 2, HW / 2);
  chapa(fondo, PORTON.x1 - PORTON.x0, HW - PORTON.alto, (PORTON.x0 + PORTON.x1) / 2, (HW + PORTON.alto) / 2);
  for (const [x, ry] of [[-5.0, Math.PI / 2], [6.2, -Math.PI / 2]]) { const g = new THREE.Group(); g.position.set(x, 0, (ZF + ZFR) / 2); g.rotation.y = ry; SET.add(g); chapa(g, ZFR - ZF, HW, 0, HW / 2); }
  const techo = mesh(new THREE.PlaneGeometry(12, ZFR - ZF + 0.2), new THREE.MeshBasicMaterial({ color: 0x16243d }), 0.6, HW, (ZF + ZFR) / 2); techo.rotation.x = Math.PI / 2; techo.castShadow = false; SET.add(techo);
  for (const z of [ZF + 0.4, 1.4, 4.0]) {
    SET.add(caja(11.2, 0.14, 0.12, M.navy3, 0.6, HW - 0.45, z, 0.01)); SET.add(caja(11.2, 0.1, 0.1, M.navy3, 0.6, HW - 0.08, z, 0.01));
    for (let i = 0; i < 9; i++) { const x = -4.4 + i * 1.25; const d = caja(0.07, 0.5, 0.07, M.navy3, x + 0.3, HW - 0.26, z, 0.01); d.rotation.z = i % 2 ? 0.9 : -0.9; SET.add(d); }
  }
  // el cartel "MATERIALES GUSTAVO" arriba (adentro) y sobre el portón (afuera, mirando a la calle)
  { const c = plano(2.5, 0.46, cartelT, (PORTON.x0 + PORTON.x1) / 2, PORTON.alto + 0.62, ZF - 0.06); c.rotation.y = Math.PI; SET.add(c); SET.add(caja(2.6, 0.54, 0.04, M.navy, (PORTON.x0 + PORTON.x1) / 2, PORTON.alto + 0.62, ZF - 0.035, 0.02)); }
  // el portón: marco navy3 y la hoja enrollada arriba; el umbral verde
  for (const x of [PORTON.x0 - 0.08, PORTON.x1 + 0.08]) SET.add(caja(0.16, PORTON.alto + 0.1, 0.3, M.navy3, x, (PORTON.alto + 0.1) / 2, ZF + 0.04, 0.02));
  SET.add(caja(PORTON.x1 - PORTON.x0 + 0.32, 0.16, 0.3, M.navy3, (PORTON.x0 + PORTON.x1) / 2, PORTON.alto + 0.04, ZF + 0.04, 0.02));
  { const rollo = mesh(new THREE.CylinderGeometry(0.22, 0.22, PORTON.x1 - PORTON.x0 + 0.2, 28), M.cr, (PORTON.x0 + PORTON.x1) / 2, PORTON.alto - 0.16, ZF + 0.38); rollo.rotation.z = Math.PI / 2; SET.add(rollo); }
  { const f = mesh(new THREE.PlaneGeometry(PORTON.x1 - PORTON.x0, 0.12), new THREE.MeshBasicMaterial({ color: C.g }), (PORTON.x0 + PORTON.x1) / 2, 0.004, ZF + 0.12); f.rotation.x = -Math.PI / 2; f.castShadow = false; SET.add(f); }
  // la pared del frente (detrás de los clientes): chapa navy
  { const fr = new THREE.Group(); fr.position.z = ZFR; fr.rotation.y = Math.PI; SET.add(fr); chapa(fr, 11.2, HW, -0.6, HW / 2); }
  // adentro, contra la pared de la izquierda: un pallet de portland y los hierros parados (lejos del mostrador)
  { const p = new THREE.Group(); p.position.set(-4.2, 0, 2.6); p.rotation.y = Math.PI / 2; SET.add(p);
    for (const z of [-0.45, 0, 0.45]) p.add(caja(1.22, 0.035, 0.12, M.pallet, 0, 0.125, z, 0.008)); for (const x of [-0.52, 0, 0.52]) p.add(caja(0.1, 0.09, 1.0, M.pallet, x, 0.06, 0, 0.008));
    for (let k = 0; k < 6; k++) for (const [x, z, ry] of (k % 2 ? [[-0.3, -0.2, 0], [0.3, -0.2, 0], [-0.3, 0.2, 0], [0.3, 0.2, 0]] : [[-0.39, 0, Math.PI / 2], [0, 0, Math.PI / 2], [0.39, 0, Math.PI / 2]])) { const b = crearBolsaPortland(); b.position.set(x, 0.142 + BOL.h / 2 + k * BOL.h * 0.97, z); b.rotation.y = ry; p.add(b); } }
  for (let i = 0; i < 11; i++) { const b = mesh(new THREE.CylinderGeometry(0.012, 0.012, 3.2, 6), M.navy3, -4.6 + i * 0.05, 1.6, ZF + 0.25 + (i % 2) * 0.05); b.rotation.z = 0.12; SET.add(b); }
  // AFUERA, por el portón: la vereda, el cordón, la calle, la vereda de enfrente y las casas bajas de enfrente
  const ZV = -4.3, ZE = -10.0;
  const v1 = mesh(new THREE.PlaneGeometry(44, ZF - ZV), M.vereda, 2, 0.0, (ZF + ZV) / 2); v1.rotation.x = -Math.PI / 2; v1.castShadow = false; SET.add(v1);
  for (let x = -18; x < 22; x += 1.3) { const j = mesh(new THREE.PlaneGeometry(0.03, ZF - ZV), M.cr3, x, 0.003, (ZF + ZV) / 2); j.rotation.x = -Math.PI / 2; j.castShadow = false; SET.add(j); }
  SET.add(caja(44, 0.13, 0.16, M.cr3, 2, -0.04, ZV, 0.01));
  const ca = mesh(new THREE.PlaneGeometry(44, ZV - ZE), M.asfalto, 2, -0.1, (ZV + ZE) / 2); ca.rotation.x = -Math.PI / 2; ca.castShadow = false; SET.add(ca);
  for (let x = -18; x < 22; x += 3) { const f = mesh(new THREE.PlaneGeometry(1.6, 0.1), M.cr2, x, -0.096, (ZV + ZE) / 2); f.rotation.x = -Math.PI / 2; f.castShadow = false; SET.add(f); }
  SET.add(caja(44, 0.13, 0.16, M.cr3, 2, -0.04, ZE, 0.01));
  const v2 = mesh(new THREE.PlaneGeometry(44, 2.2), M.vereda, 2, 0.0, ZE - 1.1); v2.rotation.x = -Math.PI / 2; v2.castShadow = false; SET.add(v2);
  // las casas de enfrente (crema, navy claro; puertas y ventanas navy) y dos árboles
  const casa = (x, w, h, m) => {
    SET.add(caja(w, h, 5, m, x, h / 2, ZE - 4.7, 0.03));
    SET.add(caja(0.9, 1.9, 0.06, M.navy3, x - w * 0.22, 0.95, ZE - 2.19, 0.02));
    for (const dx of [0.12, 0.32]) SET.add(caja(0.8, 0.9, 0.06, M.edge, x + w * dx, 1.55, ZE - 2.19, 0.02));
    SET.add(caja(w + 0.2, 0.16, 5.2, M.cr3, x, h + 0.04, ZE - 4.7, 0.02));
  };
  casa(-8.2, 6.4, 3.3, M.cr2); casa(-1.4, 6.6, 3.9, M.cr); casa(5.2, 6.2, 3.2, M.navy3); casa(11.6, 6.2, 3.7, M.cr); casa(17.8, 6.0, 3.3, M.cr2);
  for (const x of [0.2, 7.6]) { const tr = cil(0.09, 0.12, 2.2, M.marco, 10); tr.position.set(x, 1.1, ZE + 0.7); SET.add(tr); const co = mesh(new THREE.IcosahedronGeometry(1.15, 1), mat(0x3f6b3a, 0.9, { flatShading: true }), x, 2.9, ZE + 0.7); co.scale.set(1, 0.85, 1); SET.add(co); }
  // del lado de la calle, la pared del local a los costados del portón: revoque crema (se ve en el contraplano de P5)
  for (const [xa, xb] of [[-5.0, PORTON.x0 - 0.16], [PORTON.x1 + 0.16, 12]]) SET.add(caja(xb - xa, HW, 0.06, M.cr2, (xa + xb) / 2, HW / 2, ZF - 0.05, 0.01));
  SET.add(caja(PORTON.x1 - PORTON.x0 + 0.32, HW - PORTON.alto - 0.1, 0.06, M.cr2, (PORTON.x0 + PORTON.x1) / 2, (HW + PORTON.alto) / 2 + 0.07, ZF - 0.05, 0.01));
}
// ---- el mostrador: mesada de madera, frente de chapa navy3 con el canto verde ----
{
  const g = new THREE.Group(); SET.add(g);
  const L = MOS.x1 - MOS.x0, cx = (MOS.x0 + MOS.x1) / 2, P = MOS.z1 - MOS.z0;
  g.add(caja(L + 0.08, 0.07, P + 0.08, M.mesada, cx, MOS.alto - 0.035, 0, 0.015));
  const fr = new THREE.Group(); fr.position.z = MOS.z1 - 0.01; g.add(fr); chapa(fr, L - 0.02, MOS.alto - 0.08, cx, (MOS.alto - 0.08) / 2);
  g.add(caja(L - 0.04, MOS.alto - 0.08, P - 0.08, M.navy3, cx, (MOS.alto - 0.08) / 2, -0.02, 0.02));
  g.add(caja(L + 0.02, 0.06, 0.05, M.g, cx, MOS.alto - 0.11, MOS.z1 + 0.075, 0.01));
}
// ---- la pared de cajoncitos de tornillos (ferreteria-encargo): mueble navy3 con frentes crema, manija navy y la medida ----
const CAJ = { x0: -2.55, x1: -0.3, y0: 0.98, y1: 2.3, z: -1.3, cols: 9, filas: 6 };
{
  const MEDIDAS = ["4", "5", "6", "7", "8", "10", "12", "14", "16", "1/8", "3/16", "1/4", "5/16", "3/8", "1/2", "5/8", "3/4", "1", "M4", "M5", "M6", "M8", "M10", "M12", "M14", "M16", "M20", "6x1", "6x1½", "8x1", "8x2", "10x1", "10x2", "12x2", "12x3", "14x3", "T6", "T8", "T10", "T12", "A4", "A6", "A8", "A10", "A12", "G6", "G8", "G10", "G12", "R1", "R2", "R3", "R4", "R5"];
  const frente = (x, X, Yy, w, h, txt) => {
    x.fillStyle = "#efeee5"; x.beginPath(); x.roundRect(X + 6, Yy + 6, w - 12, h - 12, 10); x.fill(); x.strokeStyle = "#b4b2a3"; x.lineWidth = 4; x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, txt, 800, h * 0.42, w * 0.7); x.fillText(txt, X + w / 2, Yy + h * 0.38);
  };
  const cajT = lienzo(CAJ.cols * 128, CAJ.filas * 96, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); for (let f = 0; f < CAJ.filas; f++) for (let c = 0; c < CAJ.cols; c++) frente(x, c * 128, f * 96, 128, 96, MEDIDAS[f * CAJ.cols + c]); });
  const g = new THREE.Group(); SET.add(g);
  const W = CAJ.x1 - CAJ.x0, H = CAJ.y1 - CAJ.y0, cw = W / CAJ.cols, ch = H / CAJ.filas;
  g.add(caja(W + 0.08, H + 0.08, 0.3, M.navy3, (CAJ.x0 + CAJ.x1) / 2, (CAJ.y0 + CAJ.y1) / 2, CAJ.z - 0.15, 0.01));
  g.add(caja(W + 0.08, CAJ.y0, 0.3, M.navy3, (CAJ.x0 + CAJ.x1) / 2, CAJ.y0 / 2, CAJ.z - 0.15, 0.01));
  g.add(plano(W, H, cajT, (CAJ.x0 + CAJ.x1) / 2, (CAJ.y0 + CAJ.y1) / 2, CAJ.z + 0.003));
  for (let f = 0; f < CAJ.filas; f++) for (let c = 0; c < CAJ.cols; c++) g.add(caja(cw * 0.36, 0.022, 0.03, M.navy, CAJ.x0 + (c + 0.5) * cw, CAJ.y1 - (f + 0.78) * ch, CAJ.z + 0.016, 0.008));
}
fusionar(SET);
// ---- el mate y el termo de Gustavo, en la punta izquierda del mostrador ----
const MATE = crearMate(); MATE.position.set(-2.2, Y, -0.12); MATE.scale.setScalar(1.15); scene.add(MATE);
const TERMO = crearTermo(); TERMO.position.set(-2.4, Y, -0.16); scene.add(TERMO);

