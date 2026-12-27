// =====================================================================================================
// TRES LUGARES. La RECEPCIÓN (x = 0): el mostrador en z = 0; Inés y Bruno del lado de z < 0, contra la pared del fondo. El CONSULTORIO
// (x = KC): la mesa de acero, la puerta a la sala de espera. El LIVING de Gerardo (x = KL): piso navy, pared verde, el sillón; se ve de
// frente (el encuadre madre) y desde atrás del sillón (el contraplano: se esconde la pared del fondo). Solo se dibuja el que se ve.
// =====================================================================================================
M.pared2 = mat(0xf3eedd, 0.92, { emissive: 0xf3eedd, emissiveIntensity: 0.14 }); M.cr = mat(C.cr, 0.75, { emissive: 0xefeee5, emissiveIntensity: 0.1 });
const KC = 20, KL = 40;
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
  sombras(REC);
  // ---- EL MOSTRADOR ----
  const mo = new THREE.Group(); mo.position.set((MOS.x0 + MOS.x1) / 2, 0, MOS.z); MOSTR.add(mo);
  const W = MOS.x1 - MOS.x0;
  mo.add(caja(W + 0.08, 0.055, MOS.d + 0.08, mat(0x35507e, 0.55), 0, MOS.alto - 0.0275, 0, 0.018));
  mo.add(caja(W, MOS.alto - 0.05, MOS.d, M.navy3, 0, (MOS.alto - 0.05) / 2, 0, 0.012));
  mo.add(caja(W - 0.02, 0.05, 0.02, M.g, 0, 0.1, MOS.d / 2 + 0.005, 0.01));
}
sombras(MOSTR); fusionar(REC); fusionar(MOSTR);
// =====================================================================================================
// EL CONSULTORIO (x = KC), el de vete-control: la mesa de acero (sin la goma: la pastilla cae sobre acero), estante, mesada, puerta
// =====================================================================================================
const MESA = { x: KC, z: -0.5, alto: 0.86, w: 1.04, d: 0.6 };
const PUC = { x0: KC + 0.95, x1: KC + 1.95, z: -2.0 };   // el hueco de la puerta a la sala de espera
const CON = new THREE.Group(); CON.position.x = KC; scene.add(CON);
{
  const ZF = PUC.z, XL = -2.6, XR = 2.6, PU0 = 0.95, PU1 = 1.95, ZS = -3.3;
  const piso = mesh(new THREE.PlaneGeometry(14, 10), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.85 }), 0, 0, 2.6); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; CON.add(piso);
  { const g = new THREE.Group(); g.position.z = ZF; CON.add(g); pared(g, XL, PU0); pared(g, PU0, PU1, 2.15, HW); pared(g, PU1, XR); g.add(caja(PU0 - XL, 0.1, 0.03, M.navy3, (XL + PU0) / 2, 0.05, 0.015, 0.01)); }
  { const g = new THREE.Group(); g.position.x = XL; g.rotation.y = Math.PI / 2; CON.add(g); pared(g, -7.4, -ZF + 0.01); }
  { const g = new THREE.Group(); g.position.x = XR; g.rotation.y = -Math.PI / 2; CON.add(g); pared(g, ZF - 0.01, 7.4); }
  const techo = mesh(new THREE.PlaneGeometry(14, 10), new THREE.MeshBasicMaterial({ color: 0xefeadb }), 0, HW, 2.6); techo.rotation.x = Math.PI / 2; techo.castShadow = false; CON.add(techo);
  for (const x of [PU0, PU1]) CON.add(caja(0.09, 2.15, 0.16, M.navy3, x, 1.075, ZF + 0.02, 0.01));
  CON.add(caja(PU1 - PU0 + 0.09, 0.09, 0.16, M.navy3, (PU0 + PU1) / 2, 2.15, ZF + 0.02, 0.01));
  // la mesa de acero: tapa con reborde, columna y base
  const m = new THREE.Group(); m.position.set(0, 0, MESA.z); CON.add(m); const tapa = mat(0x9aa3ad, 0.38, { metalness: 0.45 }), bord = mat(0xc9ced4, 0.35, { metalness: 0.45 });
  m.add(caja(MESA.w, 0.05, MESA.d, bord, 0, MESA.alto - 0.027, 0, 0.02)); m.add(caja(MESA.w - 0.05, 0.05, MESA.d - 0.05, tapa, 0, MESA.alto - 0.025, 0, 0.015));
  m.add(mesh(new THREE.CylinderGeometry(0.06, 0.07, MESA.alto - 0.08, 18), M.acero, 0, (MESA.alto - 0.05) / 2, 0)); m.add(mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.05, 28), M.acero, 0, 0.025, 0));
  m.add(caja(0.5, 0.34, 0.36, M.navy3, 0, MESA.alto - 0.23, -0.02, 0.03));
  // el estante del fondo con frascos
  estante(CON, -2.3, 0.7, ZF, 2.2, 1);
  // la mesada con la pileta contra la pared izquierda
  const md = new THREE.Group(); md.position.set(XL + 0.32, 0, -0.9); CON.add(md); md.add(caja(0.62, 0.05, 1.4, M.cr, 0, 0.9, 0, 0.012)); md.add(caja(0.58, 0.85, 1.36, M.navy3, 0, 0.43, 0, 0.012));
  CON.add(plano(0.46, 0.6, posterT, -1.35, 1.5, ZF + 0.012));
  // la sala de espera detrás de la puerta
  const ps = mesh(new THREE.PlaneGeometry(4.6, ZF - ZS), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.85 }), 1.6, 0.001, (ZF + ZS) / 2 - 0.1); ps.rotation.x = -Math.PI / 2; ps.castShadow = false; CON.add(ps);
  { const g = new THREE.Group(); g.position.z = ZS; CON.add(g); pared(g, -0.7, 3.9); banderines(g, -0.5, 3.6, 0.03, 2.9); }
  { const g = new THREE.Group(); g.position.x = 3.9; g.rotation.y = -Math.PI / 2; CON.add(g); pared(g, ZS - 0.01, ZF - 0.2); }
  { const g = new THREE.Group(); g.position.x = -0.7; g.rotation.y = Math.PI / 2; CON.add(g); pared(g, 2.2, -ZS + 0.01); }
  const ts = mesh(new THREE.PlaneGeometry(4.6, ZF - ZS), new THREE.MeshBasicMaterial({ color: 0xefeadb }), 1.6, HW, (ZF + ZS) / 2 - 0.1); ts.rotation.x = Math.PI / 2; CON.add(ts);
  sombras(CON);
}
fusionar(CON);
// la balanza de la mesa: el visor en el borde de adelante
const BALT = lienzo(560, 220, () => {});
const BAL = new THREE.Group(); BAL.position.set(KC, MESA.alto - 0.075, MESA.z + MESA.d / 2 + 0.012); BAL.rotation.x = -0.12; scene.add(BAL);
BAL.add(caja(0.4, 0.172, 0.05, M.navy, 0, 0, 0, 0.02)); { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.1414), new THREE.MeshBasicMaterial({ map: BALT, toneMapped: false })); p.position.z = 0.0262; BAL.add(p); } sombras(BAL);
function dibujarBal(txt, alerta) { const x = BALT.userData.x, w = 560, h = 220; x.fillStyle = alerta ? "#3a1a16" : "#12301a"; x.fillRect(0, 0, w, h); x.fillStyle = alerta ? "#ff9d92" : "#8dff4a"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "6,4 kg", 900, 180, w - 30); x.fillText(txt, w / 2, h / 2 + 10); BALT.needsUpdate = true; }
// =====================================================================================================
// EL LIVING DE GERARDO (x = KL): piso navy, pared verde apagada, el sillón (de gym-cupo) en el medio de la sala
// =====================================================================================================
const SI = { x: KL + 0.55, z: -1.5, fondo: -1.5 - 0.43 };   // fondo: la cara de atrás del respaldo
const LIV = new THREE.Group(); LIV.position.x = KL; scene.add(LIV);
const LIVB = new THREE.Group(); LIVB.position.x = KL; scene.add(LIVB);    // la pared del fondo (no se ve en el contraplano)
const LIVF = new THREE.Group(); LIVF.position.x = KL; scene.add(LIVF);    // la de adelante (solo en el contraplano)
{
  const pisoL = lienzo(512, 512, (x, w, h) => { for (let i = 0; i < 4; i++) { x.fillStyle = ["#5d7599", "#546c90", "#627a9e", "#587094"][i]; x.fillRect(0, i * 128, w, 128); x.fillStyle = "#3a4f70"; x.fillRect(0, i * 128, w, 6); x.fillRect(90 + ((i * 197) % 400), i * 128, 5, 128); } }); pisoL.wrapS = pisoL.wrapT = THREE.RepeatWrapping; pisoL.repeat.set(4, 4);
  const p = mesh(new THREE.PlaneGeometry(9, 11), new THREE.MeshStandardMaterial({ map: pisoL, roughness: 0.8 }), 0, 0, -1); p.rotation.x = -Math.PI / 2; p.castShadow = false; LIV.add(p);
  const mp = mat(0x3d6b2e, 0.92), mz = M.cr;
  const cuadro = (g, x, y, w, h, d) => { g.add(caja(w + 0.07, h + 0.07, 0.03, M.navy2, x, y, 0.02, 0.01)); g.add(plano(w, h, d, x, y, 0.037)); };
  const c1 = lienzo(500, 400, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#9fc6dd"; x.fillRect(0, 0, w, 230); x.fillStyle = "#5ce611"; x.beginPath(); x.ellipse(140, 300, 260, 110, 0, 0, 7); x.fill(); x.fillStyle = "#3fa60a"; x.beginPath(); x.ellipse(420, 330, 230, 110, 0, 0, 7); x.fill(); x.fillStyle = "#fffdf0"; x.beginPath(); x.arc(390, 90, 44, 0, 7); x.fill(); });
  const fondo = new THREE.Group(); fondo.position.z = -3.5; LIVB.add(fondo); fondo.add(mesh(new THREE.BoxGeometry(9, HW, 0.2), mp, 0, HW / 2, -0.1)); fondo.add(caja(9, 0.14, 0.03, mz, 0, 0.07, 0.015, 0.01)); cuadro(fondo, -0.95, 1.72, 0.72, 0.56, c1);
  const fr = new THREE.Group(); fr.position.z = 2.9; fr.rotation.y = Math.PI; LIVF.add(fr); fr.add(mesh(new THREE.BoxGeometry(9, HW, 0.2), mp, 0, HW / 2, -0.1)); fr.add(caja(9, 0.14, 0.03, mz, 0, 0.07, 0.015, 0.01)); cuadro(fr, -1.0, 1.65, 0.8, 0.62, c1);
  for (const s of [-1, 1]) { const g = new THREE.Group(); g.position.x = s * 3.2; g.rotation.y = -s * Math.PI / 2; LIV.add(g); g.add(mesh(new THREE.BoxGeometry(11, HW, 0.2), mp, 0, HW / 2, -0.1)); }
  // el sillón: más claro que el piso
  const so = new THREE.Group(); so.position.set(SI.x - KL, 0, SI.z); LIV.add(so); const ms = mat(0x1f3254, 0.9), ms2 = mat(0x2f4a78, 0.9);
  so.add(caja(1.9, 0.34, 0.85, ms, 0, 0.23, 0, 0.06)); so.add(caja(1.9, 0.72, 0.24, ms, 0, 0.56, -0.31, 0.08));
  for (const s of [-1, 1]) so.add(caja(0.2, 0.62, 0.85, ms, s * 0.95, 0.33, 0, 0.08)); for (const s of [-1, 1]) so.add(caja(0.8, 0.15, 0.62, ms2, s * 0.42, 0.45, 0.08, 0.05));
  for (const x of [-0.85, 0.85]) for (const z of [-0.33, 0.33]) so.add(mesh(new THREE.CylinderGeometry(0.03, 0.022, 0.07, 10), M.cr3, x, 0.035, z));
  const al = caja(0.42, 0.38, 0.13, M.cr, 0.55, 0.7, -0.1, 0.06); al.rotation.set(-0.25, -0.2, -0.1); so.add(al);
  // la lámpara de pie
  const la = new THREE.Group(); la.position.set(-1.15, 0, -2.6); LIV.add(la); la.add(mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.04, 20), M.navy, 0, 0.02, 0)); la.add(mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.45, 8), M.navy, 0, 0.75, 0)); la.add(mesh(new THREE.CylinderGeometry(0.17, 0.25, 0.32, 24, 1, true), mat(0xf3eedb, 0.9, { side: THREE.DoubleSide, emissive: 0xf3eedb, emissiveIntensity: 0.5 }), 0, 1.55, 0));
  sombras(LIV); for (const g of [LIVB, LIVF, LIV]) g.traverse((o) => { if (o.isMesh && o.geometry.type === "BoxGeometry") o.castShadow = false; });
}
fusionar(LIV); fusionar(LIVB); fusionar(LIVF);
