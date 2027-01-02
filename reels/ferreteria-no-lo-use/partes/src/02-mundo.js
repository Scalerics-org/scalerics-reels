// =====================================================================================================
// MATERIALES GUSTAVO, el mostrador: pared verde botella lisa, mostrador crema, piso navy
// Sets: el mostrador (x = 0) · LA CASA de Walter (x = 40) · EL ESTANTE "SIN USAR" (x = 20)
// =====================================================================================================
Object.assign(M, { blanco: mat(0xf6f5f0, 0.6), metal: mat(0xc3c8ce, 0.3, { metalness: 0.55 }), piso: mat(0x1f3254, 0.9), mad2: mat(0xa67a4c, 0.8), mad3: mat(0x8a6238, 0.8), verdeB: mat(0x24523a, 0.95), verdeB2: mat(0x1b3f2c, 0.95), casa: mat(0xe3dcc8, 0.95), crM: mat(0xe6e0cf, 0.7), crM2: mat(0xd2cbb6, 0.75), kraft2: mat(0xa9804c, 0.9) });
const cil = (r1, r2_, h, m, seg = 24) => mesh(new THREE.CylinderGeometry(r1, r2_, h, seg), m);
const FERR = new THREE.Group(); scene.add(FERR);
const MOS = { x0: -2.1, x1: 2.1, z: 0, P: 0.74, h: 0.98 };
const ZB = -1.62;
{
  const g = new THREE.Group(); FERR.add(g);
  g.add(cajaS(12, 5, 0.1, M.verdeB, 0, 2.5, ZB - 0.1));
  { const f = mesh(new THREE.PlaneGeometry(12, 5), M.verdeB, 0, 2.5, 5.2); f.rotation.y = Math.PI; g.add(f); }   // el frente del local, atrás de la cámara (lo ve el plano de Walter desde adentro)
  const piso = mesh(new THREE.PlaneGeometry(12, 12), M.piso, 0, 0, 2); piso.rotation.x = -Math.PI / 2; g.add(piso);
  // una repisa crema arriba, con latas grandes: lejos de las cabezas
  g.add(caja(4.6, 0.06, 0.3, M.crM, 0, 2.5, ZB + 0.12, 0.012));
  for (const [x, m, h, r] of [[-1.02, M.navy3, 0.26, 0.13], [-0.7, M.crM2, 0.22, 0.12], [0.98, M.navy3, 0.26, 0.13], [0.66, M.red, 0.2, 0.11], [1.35, M.crM2, 0.3, 0.14], [-1.4, M.red, 0.24, 0.13]]) { const l = cil(r, r, h, m, 32); l.position.set(x, 2.53 + h / 2, ZB + 0.15); g.add(l); const t = cil(r + 0.006, r + 0.006, 0.02, M.metal, 32); t.position.set(x, 2.53 + h, ZB + 0.15); g.add(t); }
  fusionar(g);
}
{ // el mostrador: tapa y frente crema, zócalo y filete verde
  const L = MOS.x1 - MOS.x0, g = new THREE.Group(); FERR.add(g);
  g.add(caja(L, 0.07, MOS.P, M.crM, 0, MOS.h - 0.035, 0, 0.016)); g.add(caja(L - 0.08, MOS.h - 0.07, MOS.P - 0.12, M.crM2, 0, (MOS.h - 0.07) / 2, 0, 0.01));
  for (let i = 0; i < 7; i++) g.add(caja(0.5, 0.62, 0.02, M.crM, MOS.x0 + 0.36 + i * 0.56, 0.48, MOS.P / 2 - 0.055, 0.02));
  g.add(caja(L - 0.06, 0.05, 0.02, M.g, 0, 0.875, MOS.P / 2 - 0.053, 0.008));
  fusionar(g);
  // el nombre del local en el frente del mostrador
  const t = lienzo(1400, 620, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.strokeStyle = "#5ce611"; x.lineWidth = 16; x.beginPath(); x.roundRect(36, 36, w - 72, h - 72, 40); x.stroke(); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 174); x.fillText("MATERIALES", w / 2, 222); x.font = F(900, 222); x.fillText("GUSTAVO", w / 2, 424); });
  FERR.userData.nombre = [caja(0.708, 0.322, 0.03, M.navy2, 0.302, 0.56, MOS.P / 2 - 0.035, 0.014), plano(0.685, 0.303, t, 0.302, 0.56, MOS.P / 2 - 0.0185)]; FERR.add(...FERR.userData.nombre);
}
// ---- dibujos de líneas de las dos herramientas (para las cajas y el celular) ----
function dibTaladro(x, cx, cy, k, c1 = "#16243d", c2 = "#5ce611", c3 = "#efeee5") {
  x.save(); x.translate(cx, cy); x.scale(k, k); x.lineJoin = x.lineCap = "round"; x.strokeStyle = c1; x.lineWidth = 9;
  const f = (c, d) => { x.fillStyle = c; x.beginPath(); d(); x.fill(); x.stroke(); };
  f(c1, () => x.roundRect(-92, 20, 62, 150, 18)); f(c2, () => x.roundRect(-118, -62, 196, 96, 34)); f(c3, () => x.roundRect(-96, -40, 74, 14, 7)); f(c1, () => { x.moveTo(78, -46); x.lineTo(122, -30); x.lineTo(122, 4); x.lineTo(78, 20); x.closePath(); });
  x.lineWidth = 15; x.beginPath(); x.moveTo(126, -13); x.lineTo(232, -13); x.stroke(); x.lineWidth = 9; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(146 + i * 22, -25); x.lineTo(156 + i * 22, -1); x.stroke(); }
  f(c2, () => x.roundRect(-126, 158, 130, 54, 16)); x.beginPath(); x.arc(-16, 58, 22, -1.2, 1.2); x.stroke(); x.restore();
}
function dibHidro(x, cx, cy, k, c1 = "#16243d", c2 = "#5ce611", c3 = "#efeee5") {
  x.save(); x.translate(cx, cy); x.scale(k, k); x.lineJoin = x.lineCap = "round"; x.strokeStyle = c1; x.lineWidth = 9;
  const f = (c, d) => { x.fillStyle = c; x.beginPath(); d(); x.fill(); x.stroke(); };
  x.beginPath(); x.moveTo(-96, -60); x.lineTo(-96, -170); x.lineTo(20, -170); x.lineTo(20, -60); x.stroke(); f(c2, () => x.roundRect(-126, -70, 170, 200, 34)); f(c3, () => x.roundRect(-98, -36, 114, 44, 12)); for (const X of [-84, 2]) f(c1, () => x.arc(X, 138, 40, 0, 7));
  x.lineWidth = 12; x.beginPath(); x.moveTo(44, 70); x.bezierCurveTo(130, 110, 60, -60, 120, -76); x.stroke(); x.lineWidth = 18; x.beginPath(); x.moveTo(112, -70); x.lineTo(210, -128); x.stroke(); x.strokeStyle = c2 === "#5ce611" ? "#7cc4e0" : c2; x.lineWidth = 9; for (const a of [-0.3, 0, 0.3]) { x.beginPath(); x.moveTo(226, -136 + a * 30); x.lineTo(282, -168 + a * 120); x.stroke(); } x.restore();
}
// ---- LA CAJA DEL TALADRO y la de la hidrolavadora: cartón, el nombre enorme hacia la cámara ----
const cartonT = (w, h, dib) => lienzo(w, h, (x, W, H) => { x.fillStyle = "#c79c62"; x.fillRect(0, 0, W, H); semilla = 91; for (let i = 0; i < 40; i++) { x.fillStyle = az() > 0.5 ? "rgba(120,80,36,0.07)" : "rgba(255,230,180,0.07)"; x.fillRect(0, az() * H, W, 3 + az() * 9); } dib(x, W, H); });
function crearCaja(W, H, D, tex) {
  const g = new THREE.Group(), kr = M.kraft; const c = new THREE.Mesh(rbox(W, H, D, 0.008), [kr, kr, kr, kr, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }), kr]); c.position.y = H / 2; g.add(c);
  // adentro oscuro y las solapas: la de atrás parada, las de los costados abiertas
  const ad = mesh(new THREE.PlaneGeometry(W * 0.92, D * 0.86), M.kraft2, 0, H + 0.002, 0); ad.rotation.x = -Math.PI / 2; g.add(ad);
  const sol = (w, h, x, z, rx, rz) => { const p = new THREE.Group(); p.position.set(x, H - 0.002, z); p.rotation.set(rx, 0, rz); p.add(caja(w, h, 0.008, M.kraft, 0, h / 2, 0, 0.002)); g.add(p); return p; };
  const at = sol(W * 0.98, D * 0.62, 0, -D / 2 + 0.006, -0.32, 0); void at;
  const la = sol(D * 0.9, D * 0.36, W / 2 - 0.006, 0, 0, -1.9); la.children[0].rotation.y = Math.PI / 2;
  g.visible = false; scene.add(g); return sombras(g);
}
const CAJA_T = crearCaja(0.5, 0.33, 0.2, cartonT(1000, 660, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, h - 190, w, 150); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; const p = ajustar(x, "TALADRO", 900, 150, w - 110); x.font = F(900, p); x.fillText("TALADRO", w / 2, h - 110); dibTaladro(x, w / 2 - 64, 118, 1.2); }));
const CAJA_H = crearCaja(0.43, 0.4, 0.22, cartonT(920, 856, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, h - 330, w, 290); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; for (const [s, y] of [["HIDRO", h - 250], ["LAVADORA", h - 118]]) { const p = ajustar(x, s, 900, 140, w - 110); x.font = F(900, p); x.fillText(s, w / 2, y); } dibHidro(x, w / 2 - 70, 285, 1.15);
  x.fillStyle = "rgba(70,42,14,0.3)"; x.beginPath(); x.moveTo(0, h); x.lineTo(0, h * 0.5); x.bezierCurveTo(w * 0.1, h * 0.6, w * 0.16, h * 0.84, w * 0.5, h * 0.9); x.bezierCurveTo(w * 0.7, h * 0.93, w * 0.86, h * 0.9, w, h * 0.95); x.lineTo(w, h); x.fill(); }));
// ---- LA VALIJA DE ALQUILER (parte 2): navy, franja verde, manija, "ALQUILER · n" ----
function crearValija(W, H, D, n, dib) {
  const g = new THREE.Group(); g.add(caja(W, H, D, M.navy2, 0, H / 2 + 0.012, 0, 0.035));
  const t = lienzo(1000, Math.round(1000 * (H - 0.05) / (W - 0.05)), (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, h - 218, w, 178); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; if (!n) { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); dibTaladro(x, w / 2 - 70, 84, 0.92, "#efeee5", "#5ce611", "#16243d"); return; } const s = `ALQUILER · ${n}`, p = ajustar(x, s, 900, 138, w - 90); x.font = F(900, p); x.fillText(s, w / 2, h - 125); dib(x, w / 2 - 50, (h - 230) / 2 + 6); });
  const p = plano(W - 0.05, H - 0.05, t, 0, H / 2 + 0.012, D / 2 + 0.0012); g.add(p);
  for (const s of [-1, 1]) { g.add(caja(0.045, 0.05, 0.02, M.metal, s * W * 0.3, H + 0.0, D / 2 - 0.002, 0.006)); g.add(caja(0.05, 0.02, D * 0.8, M.navy, s * W * 0.36, 0.008, 0, 0.006)); }
  const as = new THREE.CatmullRomCurve3([V3(-0.075, 0, 0), V3(-0.07, 0.045, 0), V3(0, 0.058, 0), V3(0.07, 0.045, 0), V3(0.075, 0, 0)]), a = mesh(new THREE.TubeGeometry(as, 24, 0.013, 12), M.g); a.position.y = H + 0.008; g.add(a); g.userData.H = H; g.userData.mango = a;
  g.visible = false; scene.add(g); return sombras(g);
}
const VAL_1 = crearValija(0.5, 0.34, 0.19, 1, (x, cx, cy) => dibTaladro(x, cx - 8, cy - 62, 1.0, "#efeee5", "#5ce611", "#16243d"));
const VAL_C = crearValija(0.5, 0.34, 0.19, 0);      // la del cierre: la tarjeta le tapa la etiqueta, así que va sin etiqueta
const VAL_2 = crearValija(0.43, 0.41, 0.21, 2, (x, cx, cy) => dibHidro(x, cx - 15, cy + 8, 1.2, "#efeee5", "#5ce611", "#16243d"));
// ---- EL CHARCO ----
const CHARCO = new THREE.Group(); scene.add(CHARCO);
{ const s = new THREE.Shape(), N = 40; for (let i = 0; i <= N; i++) { const a = (i / N) * Math.PI * 2, r = 1 + 0.13 * Math.sin(3 * a + 0.6) + 0.08 * Math.sin(5 * a + 2); const X = Math.cos(a) * 0.36 * r, Y = Math.sin(a) * 0.135 * r; i ? s.lineTo(X, Y) : s.moveTo(X, Y); }
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.004, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.005, bevelSegments: 4 }); const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x8fc4dc, roughness: 0.06, metalness: 0.05, transparent: true, opacity: 0.72 })); m.rotation.x = -Math.PI / 2; m.receiveShadow = true; CHARCO.add(m); CHARCO.visible = false; }
// =====================================================================================================
// LA CASA DE WALTER (x = 40): una pared lisa crema. EL AGUJERITO (P4i y Q4i)
// =====================================================================================================
const XC = 40, CASA = new THREE.Group(); scene.add(CASA);
{ CASA.add(cajaS(9, 5, 0.1, M.casa, XC, 2.5, -0.05)); const p = mesh(new THREE.PlaneGeometry(9, 5), M.mad2, XC, 0, 2.5); p.rotation.x = -Math.PI / 2; CASA.add(p); CASA.add(caja(9, 0.12, 0.03, M.blanco, XC, 0.06, 0.015, 0.006)); }
const AGU = V3(XC + 0.5, 1.3, 0.001), CRU = V3(XC + 0.42, 1.72, 0.001);
const AGUJERO = new THREE.Group(); AGUJERO.position.copy(AGU); CASA.add(AGUJERO);
{ const disco = (r0, n, a, c, z, sem) => { semilla = sem; const s = new THREE.Shape(); for (let i = 0; i <= n; i++) { const t = (i % n) / n * Math.PI * 2; semilla = sem + (i % n) * 977; const r = r0 * (1 + (az() - 0.5) * a); i ? s.lineTo(Math.cos(t) * r, Math.sin(t) * r) : s.moveTo(Math.cos(t) * r, Math.sin(t) * r); } const m = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshBasicMaterial({ color: c })); m.position.z = z; AGUJERO.add(m); return m; };
  disco(0.0083, 17, 0.62, 0xb7674a, 0.0005, 5); disco(0.0064, 24, 0.16, 0x120d0b, 0.001, 9);
  for (const [x, y, r] of [[0.002, -0.022, 0.0022], [-0.005, -0.028, 0.0016], [0.007, -0.033, 0.0013]]) { const b = mesh(new THREE.DodecahedronGeometry(r), mat(0xb4532f, 0.9), x, y, 0.001); AGUJERO.add(b); } }
// la crucecita a lápiz donde va el agujero (Q1)
const CRUZ = new THREE.Group(); CRUZ.position.copy(CRU); CASA.add(CRUZ); for (const r of [0.78, -0.78]) { const b = mesh(new THREE.PlaneGeometry(0.15, 0.02), new THREE.MeshBasicMaterial({ color: 0x3a4a63 }), 0, 0, 0.002); b.rotation.z = r; CRUZ.add(b); }
// el cuadro: marco simple y un dibujo de líneas (un velero)
const CUADRO = new THREE.Group(); scene.add(CUADRO); CUADRO.visible = false; const QW = 0.5, QH = 0.4;
{ CUADRO.add(caja(QW, QH, 0.03, M.navy2, 0, 0, 0, 0.01)); const t = lienzo(1000, 780, (x, w, h) => { x.fillStyle = "#f6f5f0"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 20; x.lineJoin = x.lineCap = "round"; x.fillStyle = "#5ce611"; x.beginPath(); x.moveTo(500, 130); x.lineTo(500, 480); x.lineTo(270, 480); x.closePath(); x.fill(); x.stroke(); x.beginPath(); x.moveTo(540, 210); x.lineTo(540, 480); x.lineTo(720, 480); x.closePath(); x.stroke(); x.beginPath(); x.moveTo(230, 535); x.lineTo(770, 535); x.lineTo(690, 625); x.lineTo(310, 625); x.closePath(); x.stroke(); x.beginPath(); for (let i = 0; i < 4; i++) { x.moveTo(130 + i * 200, 690); x.quadraticCurveTo(180 + i * 200, 650, 230 + i * 200, 690); } x.stroke(); }); CUADRO.add(plano(QW - 0.06, QH - 0.06, t, 0, 0, 0.0165)); sombras(CUADRO); }
// =====================================================================================================
// EL ESTANTE "SIN USAR" (x = 20): dos columnas y tres pisos, seis cajas, cada una con su delator
// =====================================================================================================
const XE = 20, EST = new THREE.Group(); scene.add(EST); const CJW = 0.56, PISO_H = 0.45;
const ESTX = (i) => XE + (i % 2 ? 0.32 : -0.32), ESTY = (i) => 1.72 - Math.floor(i / 2) * PISO_H;
const GOTAS_E = [], CAJAS_E = [];
{
  const fijo = new THREE.Group(); EST.add(fijo);
  fijo.add(cajaS(9, 6, 0.1, M.verdeB, XE, 1.6, -0.45)); for (let k = -1; k < 3; k++) fijo.add(caja(1.36, 0.06, 0.6, M.crM, XE, 1.72 - k * PISO_H - 0.03, 0, 0.012)); fijo.add(caja(1.36, 0.06, 0.6, M.crM, XE, 1.72 - 3 * PISO_H - 0.03, 0, 0.012)); for (const x of [-0.68, 0.68]) fijo.add(caja(0.06, 3.2, 0.6, M.crM2, XE + x, 0.72, 0, 0.012));
  const DOS = { HIDROLAVADORA: ["HIDRO", "LAVADORA"], PISTOLA: ["PISTOLA", "DE PINTAR"] };
  const et = (s, sub) => !DOS[s] ? et1(s, sub) : cartonT(1000, 620, (x, w, h) => { sub(x, w, h); x.fillStyle = "#16243d"; x.fillRect(0, h - 290, w, 250); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 118); x.fillText(DOS[s][0], w / 2, h - 222); x.fillText(DOS[s][1], w / 2, h - 104); });
  const et1 = (s, sub) => cartonT(1000, 620, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, h - 200, w, 150); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; const p = ajustar(x, s, 900, 128, w - 90); x.font = F(900, p); x.fillText(s, w / 2, h - 120); sub(x, w, h); });
  const ico = {
    tal: (x, w) => dibTaladro(x, w / 2 - 60, 110, 1.1), hid: (x, w) => dibHidro(x, w / 2 - 50, 176, 0.84),
    rod: (x, w) => { x.strokeStyle = "#16243d"; x.lineWidth = 22; x.lineCap = x.lineJoin = "round"; x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(w / 2 - 190, 60, 340, 110, 40); x.fill(); x.stroke(); x.beginPath(); x.moveTo(w / 2 + 150, 115); x.lineTo(w / 2 + 210, 115); x.lineTo(w / 2 + 210, 220); x.lineTo(w / 2 - 20, 220); x.lineTo(w / 2 - 20, 350); x.stroke(); },
    cor: (x, w) => { x.strokeStyle = "#16243d"; x.lineWidth = 20; x.lineCap = x.lineJoin = "round"; x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(w / 2 - 180, 170, 300, 120, 40); x.fill(); x.stroke(); for (const X of [-130, 70]) { x.fillStyle = "#16243d"; x.beginPath(); x.arc(w / 2 + X, 310, 44, 0, 7); x.fill(); } x.beginPath(); x.moveTo(w / 2 + 110, 190); x.lineTo(w / 2 + 250, 40); x.lineTo(w / 2 + 300, 60); x.stroke(); },
    lij: (x, w) => { x.strokeStyle = "#16243d"; x.lineWidth = 20; x.lineJoin = "round"; x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(w / 2 - 130, 60, 260, 170, 80); x.fill(); x.stroke(); x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(w / 2 - 210, 250, 420, 64, 16); x.fill(); },
    pis: (x, w) => { x.save(); x.translate(w / 2, 62); x.scale(0.78, 0.78); x.translate(0, -62); const c = 0; x.strokeStyle = "#16243d"; x.lineWidth = 20; x.lineCap = x.lineJoin = "round"; const f = (k, d) => { x.fillStyle = k; x.beginPath(); d(); x.fill(); x.stroke(); }; f("#5ce611", () => x.roundRect(c - 70, 236, 130, 130, 20)); f("#16243d", () => { x.moveTo(c + 60, 150); x.lineTo(c + 150, 150); x.lineTo(c + 190, 350); x.lineTo(c + 110, 350); x.closePath(); }); f("#5ce611", () => x.roundRect(c - 150, 110, 300, 90, 30)); f("#16243d", () => x.roundRect(c - 200, 130, 52, 50, 8)); x.restore(); },
    amo: (x, w) => { const c = w / 2; x.strokeStyle = "#16243d"; x.lineWidth = 20; x.lineCap = x.lineJoin = "round"; x.fillStyle = "#efeee5"; x.beginPath(); x.ellipse(c - 200, 250, 96, 96, 0, 0, 7); x.fill(); x.stroke(); x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(c - 200, 140, 330, 100, 44); x.fill(); x.stroke(); x.fillStyle = "#16243d"; x.beginPath(); x.arc(c - 200, 250, 20, 0, 7); x.fill(); x.beginPath(); x.roundRect(c - 110, 62, 46, 84, 16); x.fill(); },
    esc: (x, w) => { x.strokeStyle = "#16243d"; x.lineWidth = 24; x.lineCap = "round"; x.beginPath(); x.moveTo(w / 2 - 170, 340); x.lineTo(w / 2, 50); x.lineTo(w / 2 + 170, 340); for (const k of [0.35, 0.6, 0.85]) { x.moveTo(w / 2 - 170 * k, 50 + 290 * k); x.lineTo(w / 2 + 170 * k, 50 + 290 * k); } x.stroke(); },
  };
  const chorretes = (x, w) => { semilla = 51; x.fillStyle = "#fbf7ea"; x.beginPath(); x.moveTo(0, 0); let X = 0; while (X < w) { const a = 50 + az() * 46, L = 50 + az() * 130; x.lineTo(X, 46); x.bezierCurveTo(X, L * 0.6, X + 4, L, X + a / 2, L); x.bezierCurveTo(X + a - 4, L, X + a, L * 0.6, X + a, 46); X += a + 12 + az() * 40; } x.lineTo(w, 0); x.closePath(); x.fill(); };
  const mano = (x, cx, cy, k) => { x.save(); x.translate(cx, cy); x.rotate(-0.2); x.scale(k, k); x.fillStyle = "rgba(38,28,20,0.82)"; x.beginPath(); x.ellipse(0, 40, 62, 66, 0, 0, 7); x.fill(); for (const [X, Y, r, L] of [[-52, -60, -0.28, 52], [-18, -84, -0.08, 62], [18, -82, 0.1, 60], [50, -58, 0.28, 48], [84, 16, 1.0, 46]]) { x.save(); x.translate(X, Y); x.rotate(r); x.beginPath(); x.ellipse(0, 0, 17, L, 0, 0, 7); x.fill(); x.restore(); } x.restore(); };
  const DEF = [["TALADRO", ico.tal, null], ["HIDROLAVADORA", ico.hid, (x, w, h) => { x.fillStyle = "rgba(70,42,14,0.2)"; x.beginPath(); x.moveTo(0, h); x.lineTo(0, h * 0.5); x.bezierCurveTo(w * 0.2, h * 0.66, w * 0.3, h * 0.78, w, h * 0.72); x.lineTo(w, h); x.fill(); }], ["PISTOLA", ico.pis, chorretes], ["CORTADORA", ico.cor, null], ["LIJADORA", ico.lij, null], ["AMOLADORA", ico.amo, (x, w) => mano(x, w * 0.83, 190, 1.35)]];
  DEF.forEach(([s, a, b], i) => {
    const g = new THREE.Group(); g.position.set(ESTX(i), ESTY(i), 0.06 + (i % 2) * 0.02); g.rotation.y = [0.06, -0.05, 0.04, -0.06, 0.05, -0.07][i]; EST.add(g); const kr = M.kraft, H = 0.35;
    CAJAS_E.push(g); g.add(new THREE.Mesh(rbox(CJW, H, 0.34, 0.01), [kr, kr, kr, kr, new THREE.MeshStandardMaterial({ map: et(s, (x, w, h) => { a(x, w, h); b?.(x, w, h); }), roughness: 0.85 }), kr])); g.children[0].position.y = H / 2; const F_ = 0.172;
    semilla = 300 + i * 17;
    if (i === 0) { const lad = [mat(0xc4603f, 0.95), mat(0xd98a68, 0.95)]; for (let k = 0; k < 34; k++) { const m = mesh(new THREE.SphereGeometry(1, 10, 8), lad[k % 2], (az() - 0.5) * 0.5, H + 0.002, (az() - 0.5) * 0.3); const r = 0.02 + az() * 0.035; m.scale.set(r, 0.012, r * 0.8); g.add(m); } for (let k = 0; k < 16; k++) { const m = mesh(new THREE.DodecahedronGeometry(0.008 + az() * 0.009), lad[k % 2], (az() - 0.5) * 0.6, 0.006, F_ + 0.01 + az() * 0.06); g.add(m); } }
    if (i === 1) { const ag = new THREE.MeshStandardMaterial({ color: 0xa9d6ea, roughness: 0.05, transparent: true, opacity: 0.85 }); for (let k = 0; k < 15; k++) { const m = mesh(new THREE.SphereGeometry(1, 12, 10), ag, (az() - 0.5) * 0.5, 0.2 + az() * 0.13, F_); const r = 0.009 + az() * 0.009; m.scale.set(r, r * 1.5, r * 0.5); g.add(m); } const ch = mesh(new THREE.SphereGeometry(1, 28, 12), ag, 0.03, 0.002, F_ + 0.05); ch.scale.set(0.27, 0.007, 0.075); g.add(ch); for (const X of [-0.13, 0.16]) { const m = mesh(new THREE.SphereGeometry(1, 14, 10), ag, X, 0, 0); m.scale.set(0.014, 0.022, 0.014); m.userData.x = ESTX(1) + X; GOTAS_E.push(m); EST.add(m); } }
    if (i === 2) { const pi = mat(0xfbf7ea, 0.4); const m = mesh(rbox(CJW * 1.01, 0.022, 0.345, 0.01), pi, 0, H + 0.002, 0); g.add(m); for (const X of [-0.2, 0.05, 0.19]) { const q = mesh(new THREE.SphereGeometry(1, 16, 10), pi, X, 0.004, F_ + 0.03); q.scale.set(0.05, 0.007, 0.03); g.add(q); } }
    if (i === 3) { const ve = [mat(0x4f9e2a, 0.9), mat(0x6fbf3a, 0.9), mat(0x3a7d1e, 0.9)]; for (let k = 0; k < 74; k++) { const L = 0.07 + az() * 0.09, m = mesh(new THREE.ConeGeometry(0.0065, L, 5), ve[k % 3]); const arr = k < 50; m.position.set((az() - 0.5) * 0.52, arr ? H + L * 0.3 : 0.012, arr ? (az() - 0.5) * 0.28 : F_ + 0.01 + az() * 0.06); m.rotation.set(arr ? (az() - 0.5) * 1.5 : 1.5, az() * 3, arr ? (az() - 0.5) * 1.8 : (az() - 0.5) * 3); g.add(m); } }
    if (i === 4) { const ci = mat(0xe9e2cf, 0.5, { transparent: true, opacity: 0.92 }); for (const [X, Y, r, W] of [[-0.19, 0.24, 1.2, 0.26], [0.2, 0.25, -1.1, 0.27], [0.0, 0.325, 0.03, 0.6]]) { const m = mesh(new THREE.PlaneGeometry(W * 0.86, 0.05), ci, X, Y, F_ + 0.002); m.rotation.z = r; g.add(m); } const p = mesh(new THREE.PlaneGeometry(0.09, 0.05), ci, 0.27, 0.345, F_ + 0.03); p.rotation.set(-0.9, 0.3, 0.5); g.add(p); for (let k = 0; k < 9; k++) { const m = mesh(new THREE.SphereGeometry(1, 10, 8), mat(0xe2cfa0, 0.95), (az() - 0.5) * 0.5, H + 0.002, (az() - 0.5) * 0.28); m.scale.set(0.045, 0.01, 0.035); g.add(m); } }
    sombras(g);
  });
  // el cartón escrito a mano
  const ct = lienzo(1500, 417, (x, w, h) => { x.fillStyle = "#f0e6cc"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.strokeStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = CAV(280); x.lineWidth = 12; x.lineJoin = "round"; x.fillText("SIN USAR", w / 2, h * 0.5); x.strokeText("SIN USAR", w / 2, h * 0.5); x.font = CAV(480); for (const [q, X] of [["“", 146], ["”", w - 215]]) { x.fillText(q, X, h * 0.66); x.strokeText(q, X, h * 0.66); } x.beginPath(); x.moveTo(300, h * 0.87); x.quadraticCurveTo(w / 2, h * 0.8, w - 290, h * 0.86); x.stroke(); });
  const CART = new THREE.Group(); CART.add(caja(1.06, 0.3, 0.012, M.kraft, 0, 0, 0, 0.003)); CART.add(plano(1.04, 0.289, ct, 0, 0, 0.0068)); sombras(CART); EST.add(CART); EST.userData.cartel = CART;
  for (const s of [-1, 1]) { const c = caja(0.1, 0.045, 0.004, M.red, s * 0.5, 0.125, 0.009, 0.001); c.rotation.z = -s * 0.6; CART.add(c); }
  fusionar(fijo);
}
