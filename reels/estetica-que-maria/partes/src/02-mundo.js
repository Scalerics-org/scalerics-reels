// =====================================================================================================
// "LORENA ESTÉTICA": un solo frente largo (la pared del fondo en z = ZP) con, de izquierda a derecha, la puerta del gabinete (XG),
// el banco de la sala de espera (contra el panel azul) y la puerta de vidrio de la calle (XS). El living de María Noel, aparte (x = 40).
// =====================================================================================================
const ZP = -0.62, XG = -3.0, XS = 4.3, HP = 3.0, YB = 0.36;   // YB: alto del asiento (personajes chibi: los pies quedan a un dedo del piso)
const XB = [-0.1, 0.42, 0.94, 1.46], ZB = -0.2;              // los cuatro lugares del banco
const SET = new THREE.Group(); scene.add(SET);
const HOJA = new THREE.Group(), VIDRIO = new THREE.Group(), CAMPANA = new THREE.Group();
const PANEL = mat(0x3b5a8c, 0.8), MADERA = mat(0xcfae84, 0.75), PISO = mat(0xd8cfba, 0.85);
let RELOJ, CARTG;
{
  const piso = mesh(new THREE.PlaneGeometry(16, 12), PISO, 0.8, 0, 3); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; SET.add(piso);
  const junta = mat(0xc6bca4, 0.9); for (let i = -9; i < 12; i++) { const l = cajaS(0.012, 0.002, 12, junta, i * 0.72, 0.001, 3); l.castShadow = false; SET.add(l); }
  const pared = (x0, x1, y0, y1, m = M.pared) => { const p = cajaS(x1 - x0, y1 - y0, 0.14, m, (x0 + x1) / 2, (y0 + y1) / 2, ZP - 0.07); p.castShadow = false; SET.add(p); };
  const G0 = XG - 0.52, G1 = XG + 0.52, S0 = XS - 0.62, S1 = XS + 0.62, HG = 2.12, HS = 2.3;
  pared(-7.4, G0, 0, HP + 1.4); pared(G0, G1, HG, HP + 1.4); pared(G1, S0, 0, HP + 1.4); pared(S0, S1, HS, HP + 1.4); pared(S1, 9, 0, HP + 1.4);
  for (const [a, b] of [[-7.4, G0 - 0.08], [G1 + 0.08, S0 - 0.08], [S1 + 0.08, 9]]) SET.add(caja(b - a, 0.13, 0.03, M.navy3, (a + b) / 2, 0.065, ZP + 0.015, 0.006));
  // el panel azul detrás del banco (las cabezas se recortan) con el canto crema
  SET.add(caja(2.62, 1.98, 0.05, PANEL, 0.73, 1.08, ZP + 0.03, 0.03));
  SET.add(caja(2.7, 0.06, 0.09, M.cr, 0.73, 2.1, ZP + 0.045, 0.015));
  const surco = mat(0x33507e, 0.85); for (let i = 1; i < 6; i++) SET.add(cajaS(0.012, 1.94, 0.004, surco, 0.73 - 1.31 + i * 0.4367, 1.08, ZP + 0.057));
  // el banco: tabla de madera clara, patas navy
  SET.add(caja(2.44, 0.07, 0.46, MADERA, 0.73, YB - 0.035, ZB - 0.03, 0.025)); for (const x of [-0.38, 0.73, 1.84]) SET.add(caja(0.07, YB - 0.06, 0.38, M.navy3, x, (YB - 0.06) / 2, ZB - 0.03, 0.012));
  // el gabinete (marco navy, adentro la camilla y la lámpara)
  for (const x of [G0 - 0.03, G1 + 0.03]) SET.add(caja(0.1, HG + 0.02, 0.2, M.navy3, x, (HG + 0.02) / 2, ZP - 0.03, 0.012)); SET.add(caja(G1 - G0 + 0.2, 0.13, 0.24, M.navy3, XG, HG + 0.045, ZP - 0.03, 0.012));
  const gab = mat(0xe4eadb, 0.9), ga = (w, h, x, y, z, ry) => { const p = mesh(new THREE.PlaneGeometry(w, h), gab, x, y, z); p.rotation.y = ry; p.castShadow = false; SET.add(p); };
  ga(4.0, 3, XG, 1.5, ZP - 2.6, 0); ga(2.5, 3, XG - 1.5, 1.5, ZP - 1.35, Math.PI / 2); ga(2.5, 3, XG + 1.5, 1.5, ZP - 1.35, -Math.PI / 2);
  { const pg = mesh(new THREE.PlaneGeometry(4, 2.6), PISO, XG, 0.002, ZP - 1.35); pg.rotation.x = -Math.PI / 2; SET.add(pg); }
  SET.add(caja(1.7, 0.12, 0.62, M.cr, XG - 0.35, 0.66, ZP - 2.1, 0.05)); SET.add(caja(0.5, 0.09, 0.5, M.blanco, XG - 0.9, 0.76, ZP - 2.1, 0.04)); for (const x of [-1.05, 0.35]) SET.add(caja(0.07, 0.6, 0.5, M.navy3, XG + x, 0.3, ZP - 2.1, 0.01));
  for (const [i, c] of [[0, M.cr], [1, M.gd], [2, M.blanco], [3, M.navy3]]) SET.add(mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.15 + (i % 2) * 0.05, 18), c, XG + 0.12 + i * 0.13, 1.52 + (i % 2) * 0.025, ZP - 2.48)); SET.add(caja(0.66, 0.04, 0.2, M.navy3, XG + 0.31, 1.42, ZP - 2.5, 0.01));
  // el cartelito al costado de la puerta
  const gT = lienzo(512, 200, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "Gabinete", 800, 104, w - 60); x.fillText("Gabinete", w / 2, h / 2 + 4); });
  CARTG = gT;
  // la calle detrás de la puerta de vidrio: cielo, casas bajas, vereda (Montevideo de enero)
  const calleT = lienzo(1024, 1024, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h * 0.7); g.addColorStop(0, "#8fc1ea"); g.addColorStop(1, "#dcecf5"); x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (const [X, W, H, c] of [[-20, 330, 430, "#efe2c8"], [310, 300, 560, "#d9c3a5"], [610, 440, 390, "#f1ead9"]]) { x.fillStyle = c; x.fillRect(X, h * 0.74 - H, W, H); x.fillStyle = "#6f86a6"; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) x.fillRect(X + 50 + i * (W / 2 - 10), h * 0.74 - H + 60 + j * 170, 74, 104); }
    x.fillStyle = "#4b8f3a"; for (const [X, Y, R] of [[250, 520, 95], [330, 470, 105], [400, 540, 85]]) { x.beginPath(); x.arc(X, Y, R, 0, 7); x.fill(); } x.fillStyle = "#6b4a30"; x.fillRect(315, 590, 26, 170);
    x.fillStyle = "#b9b4a8"; x.fillRect(0, h * 0.74, w, h * 0.09); x.fillStyle = "#6a6f78"; x.fillRect(0, h * 0.83, w, h * 0.17); });
  { const p = mesh(new THREE.PlaneGeometry(5, 3.6), new THREE.MeshBasicMaterial({ map: calleT }), XS, 1.45, ZP - 2.6); p.castShadow = false; SET.add(p); const v = mesh(new THREE.PlaneGeometry(4, 2.5), mat(0xc9c4b6, 0.95), XS, -0.02, ZP - 1.35); v.rotation.x = -Math.PI / 2; SET.add(v); }
  for (const x of [S0 - 0.03, S1 + 0.03]) SET.add(caja(0.1, HS + 0.02, 0.2, M.navy3, x, (HS + 0.02) / 2, ZP - 0.03, 0.012)); SET.add(caja(S1 - S0 + 0.2, 0.13, 0.24, M.navy3, XS, HS + 0.045, ZP - 0.03, 0.012));
  // "Lorena Estética" en la pared, arriba de la puerta de la calle; el reloj al lado de la puerta del gabinete; la planta y la mesita
  const planta = (X, Z, e = 1) => { const g = new THREE.Group(); g.position.set(X, 0, Z); g.scale.setScalar(e); SET.add(g); g.add(mesh(new THREE.CylinderGeometry(0.19, 0.145, 0.38, 24), M.navy3, 0, 0.19, 0)); g.add(mesh(new THREE.CylinderGeometry(0.175, 0.175, 0.02, 24), mat(0x5a4632, 0.9), 0, 0.375, 0)); semilla = 3; for (let i = 0; i < 13; i++) { const a = i * 2.4, h = 0.5 + az() * 0.45, r = 0.03 + az() * 0.08; const o = mesh(new THREE.ConeGeometry(0.052, h, 6), i % 3 ? mat(0x4b8f3a, 0.8) : mat(0x6fae52, 0.8), Math.cos(a) * r, 0.38 + h / 2, Math.sin(a) * r); o.scale.z = 0.35; o.rotation.set(Math.sin(a) * 0.22, a, -Math.cos(a) * 0.22); g.add(o); } };
  planta(2.45, -0.18, 1.1); planta(XG - 1.1, -0.25, 0.95);
}
// la alfombra: navy con borde crema
{ const a = mesh(rbox(3.0, 0.02, 2.5, 0.01), M.cr, 0.6, 0.008, 2.0); const b = mesh(rbox(2.8, 0.022, 2.3, 0.01), mat(0x2c4268, 0.95), 0.6, 0.009, 2.0); const c = mesh(rbox(2.6, 0.024, 2.1, 0.01), mat(0x24385b, 0.95), 0.6, 0.0095, 2.0); SET.add(a, b, c); }
// la mesita ratona adelante del banco (revistas y florero): llena el piso del plano base
const MESITA = new THREE.Group(); MESITA.position.set(0.8, 0, 3.0); scene.add(MESITA);
{
  MESITA.add(mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.05, 48), MADERA, 0, 0.36, 0)); MESITA.add(mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.34, 18), M.navy3, 0, 0.17, 0)); MESITA.add(mesh(new THREE.CylinderGeometry(0.26, 0.28, 0.03, 32), M.navy3, 0, 0.015, 0));
  for (const [x, z, r, c, y] of [[-0.17, 0.08, 0.25, M.cr, 0.395], [-0.15, 0.07, 0.05, M.gd, 0.411], [0.2, 0.16, -0.4, M.navy2, 0.395]]) { const v = caja(0.27, 0.016, 0.36, c, x, y, z, 0.004); v.rotation.y = r; MESITA.add(v); }
  MESITA.add(mesh(new THREE.CylinderGeometry(0.05, 0.065, 0.16, 24), M.blanco, 0.1, 0.465, -0.2)); for (let i = 0; i < 5; i++) { const a = i * 1.26; MESITA.add(mesh(new THREE.SphereGeometry(0.042, 14, 10), i % 2 ? M.cr : M.g, 0.1 + Math.cos(a) * 0.055, 0.6 + (i % 2) * 0.05, -0.2 + Math.sin(a) * 0.055)); }
  sombras(MESITA);
}
// el mostrador (solo en el cierre: Lorena a cámara, atrás la sala)
const MOSTR = new THREE.Group(); MOSTR.position.set(0.68, 0, 2.72); scene.add(MOSTR);
{ MOSTR.add(caja(3.0, 0.72, 0.4, M.navy3, 0, 0.36, 0, 0.02)); MOSTR.add(caja(3.06, 0.05, 0.46, M.cr, 0, 0.745, 0, 0.015)); MOSTR.add(caja(3.0, 0.035, 0.01, M.g, 0, 0.62, 0.203, 0.004));
  const v = plano(0.62, 0.121, lienzo(1024, 200, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "Lorena Estética", 800, 130, w - 40); x.fillText("Lorena Estética", w / 2, h / 2); }), 0, 0.46, 0.204); v.material.transparent = true; v.castShadow = false; MOSTR.add(v); sombras(MOSTR); }
fusionar(SET); fusionar(MESITA);
RELOJ = crearReloj(0.2); RELOJ.position.set(-1.38, 1.98, ZP + 0.05); scene.add(RELOJ);
// las hojas: la del gabinete (bisagra a la izquierda, abre para adentro) y la de vidrio (bisagra a la derecha, abre para afuera) con la campanita
HOJA.position.set(XG - 0.5, 0, ZP - 0.05); scene.add(HOJA);
{ HOJA.add(caja(0.98, 2.06, 0.05, M.cr2, 0.5, 1.035, 0, 0.012)); for (const y of [1.52, 0.56]) HOJA.add(caja(0.72, 0.78, 0.012, M.cr, 0.5, y, 0.026, 0.006)); HOJA.add(caja(0.56, 0.23, 0.02, M.cr, 0.5, 1.6, 0.04, 0.01)); HOJA.add(plano(0.52, 0.2, CARTG, 0.5, 1.6, 0.0515)); HOJA.add(caja(0.13, 0.03, 0.04, M.acero, 0.86, 1.02, 0.05, 0.012)); sombras(HOJA); }
VIDRIO.position.set(XS + 0.58, 0, ZP - 0.03); scene.add(VIDRIO);
{
  for (const [w, h, x, y] of [[1.16, 0.09, -0.58, 2.24], [1.16, 0.14, -0.58, 0.08], [0.08, 2.26, -0.04, 1.14], [0.08, 2.26, -1.12, 1.14]]) VIDRIO.add(caja(w, h, 0.05, M.navy3, x, y, 0, 0.01));
  VIDRIO.add(new THREE.Mesh(new THREE.PlaneGeometry(1.0, 2.1), new THREE.MeshStandardMaterial({ color: 0xd6ecf8, roughness: 0.08, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide }))); VIDRIO.children.at(-1).position.set(-0.58, 1.15, 0);
  for (const z of [0.05, -0.05]) VIDRIO.add(caja(0.035, 0.42, 0.03, M.acero, -1.03, 1.1, z, 0.012));
}
CAMPANA.position.set(XS - 0.3, 2.23, ZP + 0.12); scene.add(CAMPANA);
{ const o = mat(0xd9c27a, 0.3, { metalness: 0.5 }); CAMPANA.add(mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.1, 8), M.navy, 0, -0.04, 0)); const c = mesh(new THREE.CylinderGeometry(0.028, 0.075, 0.1, 24), o, 0, -0.13, 0); CAMPANA.add(c); CAMPANA.add(mesh(new THREE.TorusGeometry(0.075, 0.012, 8, 28).rotateX(Math.PI / 2), o, 0, -0.18, 0)); CAMPANA.add(mesh(new THREE.SphereGeometry(0.018, 10, 8), M.navy, 0, -0.195, 0)); sombras(CAMPANA); }
// ---- el living de María Noel (lunes de noche) ----
const LX0 = 40, LIV = new THREE.Group(); LIV.position.set(LX0, 0, 0); scene.add(LIV);
{
  const piso = mesh(new THREE.PlaneGeometry(8, 7), mat(0xa9825a, 0.8), 0, 0, 1.5); piso.rotation.x = -Math.PI / 2; LIV.add(piso);
  const p = mesh(new THREE.PlaneGeometry(8, 4), mat(0xe9dcc2, 0.95), 0, 2, -0.95); p.castShadow = false; LIV.add(p);
  const noche = lienzo(256, 256, (x) => { x.fillStyle = "#101c36"; x.fillRect(0, 0, 256, 256); x.fillStyle = "#24395f"; x.fillRect(0, 170, 90, 86); x.fillRect(90, 130, 80, 126); x.fillRect(170, 185, 86, 71); x.fillStyle = "#ffe6a8"; for (const [a, b] of [[20, 190], [50, 215], [108, 150], [140, 180], [190, 205], [220, 225]]) x.fillRect(a, b, 14, 16); x.fillStyle = "#efeee5"; x.beginPath(); x.arc(196, 56, 20, 0, 7); x.fill(); });
  LIV.add(caja(1.06, 1.06, 0.06, M.navy3, -0.92, 1.95, -0.93, 0.02)); const v = mesh(new THREE.PlaneGeometry(0.94, 0.94), new THREE.MeshBasicMaterial({ map: noche }), -0.92, 1.95, -0.895); LIV.add(v); LIV.add(caja(0.03, 0.94, 0.03, M.navy3, -0.92, 1.95, -0.885, 0.005));
  const s = M.navy3; LIV.add(caja(1.5, 0.28, 0.78, s, 0, 0.24, -0.35, 0.09)); LIV.add(caja(1.5, 0.72, 0.2, s, 0, 0.62, -0.68, 0.09)); for (const x of [-1, 1]) LIV.add(caja(0.22, 0.52, 0.78, s, x * 0.78, 0.36, -0.35, 0.09));
  LIV.add(caja(0.38, 0.38, 0.13, M.gd, 0.46, 0.6, -0.48, 0.06)).castShadow = true; LIV.add(caja(0.36, 0.36, 0.12, M.cr2, -0.48, 0.58, -0.5, 0.06));
  LIV.add(mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.55, 10), M.navy, 1.18, 0.78, -0.6)); LIV.add(mesh(new THREE.CylinderGeometry(0.15, 0.25, 0.32, 28, 1, true), new THREE.MeshStandardMaterial({ color: 0xfff0cc, emissive: 0xffdf9c, emissiveIntensity: 0.85, side: THREE.DoubleSide }), 1.18, 1.68, -0.6));
  sombras(LIV); fusionar(LIV);
}
