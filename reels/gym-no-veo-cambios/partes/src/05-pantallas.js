// =====================================================================================================
// LAS PANTALLAS (canvas; 1 px del canvas = 1 px del cuadro en los insertos): el celular de Nacho y la tablet de Mauro
// =====================================================================================================
const CW = 900, CH = 1130, CCY = 1035, TW = 980, TH = 1150;
const txt = (x, s, X, Y, peso, px, color, al = "left") => { x.fillStyle = color; x.font = F(peso, px); x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y); };
const caja2d = (x, X, Y, W, H, R, fondo, borde = null, lw = 7) => { x.fillStyle = fondo; x.beginPath(); x.roundRect(X, Y, W, H, R); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = lw; x.stroke(); } };
function pulsoV(x, cx, cy, u, k = 1) {   // el toque: un anillo verde que se abre y se va
  if (u < 0 || u >= 1) return;
  x.save(); x.globalAlpha = 0.55 * (1 - u); x.fillStyle = "#ffffff"; x.beginPath(); x.arc(cx, cy, k * (24 + 40 * u), 0, 7); x.fill();
  x.globalAlpha = 1 - u * u; x.strokeStyle = "#0b1220"; x.lineWidth = 15 * k; x.beginPath(); x.arc(cx, cy, k * (30 + 34 * u), 0, 7); x.stroke();
  x.strokeStyle = "#5ce611"; x.lineWidth = 8 * k; x.stroke(); x.restore();
}
function cabeza2(x, W, a, b) { x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, W, 10); txt(x, a, 50, 80, 900, 84, "#efeee5"); if (b) txt(x, b, W - 50, 82, 800, 64, "#b9c3d3", "right"); }
// Q1i · anotar la carga
function dibujarAnotar(x, W, H, { ap = -1, anot = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); cabeza2(x, W, "Nacho", "Hoy");
  caja2d(x, 36, 200, W - 72, 590, 46, anot ? "#5ce611" : "#ffffff", anot ? "#0b1220" : "#16243d", anot ? 10 : 8);
  txt(x, "Peso muerto", W / 2, 306, 800, 92, anot ? "#0b1220" : "#2c3a54", "center"); txt(x, "20 kg", W / 2, 560, 900, 244, "#0b1220", "center");
  caja2d(x, 36, 836, W - 72, 236, 54, anot ? "#16243d" : "#5ce611", "#0b1220", 10);
  if (anot) { txt(x, "Anotado", W / 2 - 62, 958, 900, 124, "#5ce611", "center"); tilde(x, W / 2 + 288, 954, 92, "#5ce611", 28); } else txt(x, "Anotar", W / 2, 958, 900, 132, "#0b1220", "center");
  pulsoV(x, 748, 985, ap, 1.7);
}
// Q3 · la tablet de Mauro: a (0..1) la fila de Nacho, b la de Sole
function dibujarSemana(x, W, H, { a = 1, b = 1 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); cabeza2(x, W, "Esta semana", "");
  const bloque = (Y, n, t1, t2, fondo, tinta, nT, f1, f2, u, fT) => {
    caja2d(x, 34, Y, W - 68, 450, 46, fondo, "#0b1220", 9); txt(x, n, 80, Y + 130, 900, 230, nT); txt(x, t1, 290, Y + 92, 900, 92, tinta); txt(x, t2, 290, Y + 184, 900, 92, tinta);
    if (u > 0) { x.save(); x.globalAlpha = u; const dx = (1 - u) * 60; caja2d(x, 66 + dx, Y + 252, W - 132, 170, 32, "#ffffff", "#0b1220", 6); txt(x, f1, 100 + dx, Y + 302, 900, 66, "#0b1220"); x.fillStyle = fT; x.textAlign = "left"; if (Array.isArray(f2)) { x.font = F(900, 76); x.fillText(f2[0], 100 + dx, Y + 374); const X = 100 + dx + x.measureText(f2[0]).width + 24; x.strokeStyle = fT; x.lineWidth = 13; x.lineCap = x.lineJoin = "round"; x.beginPath(); x.moveTo(X, Y + 372); x.lineTo(X + 74, Y + 372); x.moveTo(X + 48, Y + 348); x.lineTo(X + 74, Y + 372); x.lineTo(X + 48, Y + 396); x.stroke(); x.fillText(f2[1], X + 100, Y + 374); } else { ajustar(x, f2, 800, 60, W - 196); x.fillText(f2, 100 + dx, Y + 374); } x.restore(); } };
  bloque(192, "4", "Para", "felicitar", "#5ce611", "#0b1220", "#0b1220", "Nacho · peso muerto", ["20", "40 kg"], a, "#2f7d08");
  bloque(672, "3", "Para", "hablarles", "#f1d9d3", "#0b1220", "#a9483f", "Sole", "5 semanas con la misma carga", b, "#a9483f");
}
// Q4i · el historial: cuatro columnas que suben (k: 0..4) y, después, las visitas (v)
function dibujarHistorial(x, W, H, { k = 4, v = 1 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); cabeza2(x, W, "Nacho", ""); txt(x, "Peso muerto", W - 50, 82, 800, 64, "#b9c3d3", "right");
  const Y0 = 800, cols = [["Mes 1", 20], ["Mes 2", 25], ["Mes 3", 30], ["Hoy", 40]], w = 178, sep = 34, X0 = (W - 4 * w - 3 * sep) / 2;
  x.fillStyle = "#b4b2a3"; x.fillRect(36, Y0, W - 72, 8);
  cols.forEach(([m, kg], i) => { const u = eo(cl(k - i)), h = (kg / 40) * 410 * u, X = X0 + i * (w + sep), hoy = i === 3;
    if (h > 4) { x.fillStyle = hoy ? "#5ce611" : "#2c4268"; x.strokeStyle = "#0b1220"; x.lineWidth = 7; x.beginPath(); x.roundRect(X, Y0 - h, w, h, [22, 22, 0, 0]); x.fill(); x.stroke(); }
    txt(x, m, X + w / 2, Y0 + 52, 800, 58, "#0b1220", "center");
    if (u > 0.3 && !hoy) txt(x, String(kg), X + w / 2, Y0 - h + 58, 900, 84, "#efeee5", "center"); });
  if (k > 3.3) txt(x, "40 kg", W - 40, 276, 900, 154, "#0b1220", "right");
  if (v > 0) { x.save(); x.globalAlpha = v; caja2d(x, 36, 884, W - 72, 206, 46, "#16243d", "#0b1220", 6); txt(x, "Viniste", 66, 990, 800, 72, "#efeee5"); txt(x, "29", 448, 988, 900, 160, "#5ce611", "center"); txt(x, "veces", 562, 990, 800, 72, "#efeee5"); tilde(x, 812, 984, 62, "#5ce611", 19); x.restore(); }
}
// =====================================================================================================
// LOS INSERTOS (pegados a la cámara): el celular y la tablet a pantalla llena
// =====================================================================================================
function fondoInserto(g) {
  const P = (w, h, c, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w / PXK, h / PXK), new THREE.MeshBasicMaterial({ color: c, toneMapped: false })); m.position.set(x / PXK, y / PXK, z); g.add(m); return m; };
  P(1400, 2400, PARED, 0, 0, -0.06); P(1400, 700, 0x1f3254, 0, -900, -0.0595); P(1400, 14, 0x0b1220, 0, -550, -0.059);
}
const inserto = (W, H, cy, marco, opc) => { const I = { g: new THREE.Group() }; fondoInserto(I.g); I.cel = crearCelInserto(W, H, 540, cy, marco, opc); I.g.add(I.cel.g); pegarACamara(I.g, camera, 10); I.g.visible = false; return I; };
const INS = { Q1i: inserto(CW, CH, CCY, 34, { funda: 0x3d5478 }), Q3: inserto(TW, TH, CCY - 5, 26, { funda: MARCA.navy }), Q4i: inserto(CW, CH, CCY, 34, { funda: 0x3d5478 }) };
// la mano que toca: con profundidad propia, por encima del inserto
MANO_T.traverse((o) => { if (o.isMesh) { o.material.transparent = true; o.renderOrder = 60; o.castShadow = false; o.receiveShadow = false; } }); camera.add(MANO_T); MANO_T.visible = false;
function dibujarInterfaz(t, pa) {
  const q = (v, n = 30) => Math.round(v * n) / n;
  if (pa === "Q1i") { const u = sg(t, T.toca, T.toca + 0.4), e = { ap: t >= T.toca && u < 1 ? q(u) + 0.001 : -1, anot: t >= T.anot ? 1 : 0 }; pintar(JSON.stringify(e), INS.Q1i, (x) => dibujarAnotar(x, CW, CH, e)); }
  if (pa === "Q3") { const e = { a: q(eo(sg(t, T.f1, T.f1 + 0.22))), b: q(eo(sg(t, T.f2, T.f2 + 0.22))) }; pintar(JSON.stringify(e), INS.Q3, (x) => dibujarSemana(x, TW, TH, e)); }
  if (pa === "Q4i") { const e = { k: q(4 * sg(t, T.col, T.col + 0.9), 60), v: q(sg(t, T.vino, T.vino + 0.12)) }; pintar(JSON.stringify(e), INS.Q4i, (x) => dibujarHistorial(x, CW, CH, e)); }
}
function ponerMano(t, pa) {
  MANO_T.visible = pa === "Q1i" && !LIMPIO && t < T.toca + 0.62; if (!MANO_T.visible) return;
  const k = halfK(), d = 0.9, u = eio(sg(t, T.toca - 0.42, T.toca - 0.04)) * (1 - ei(sg(t, T.toca + 0.2, T.toca + 0.55))), ap = 1 - 0.03 * bump(t, T.toca, 0.08, 0.12);
  const px = lerp(1060, 842, u), py = lerp(2050, 1452, u), S = 1.05, rz = 0.42, pu = MANO_T.userData.punta;   // la punta del dedo, en px del cuadro
  const ox = (pu.x * Math.cos(rz) - pu.y * Math.sin(rz)) * S, oy = (pu.x * Math.sin(rz) + pu.y * Math.cos(rz)) * S;
  MANO_T.scale.setScalar(S * ap); MANO_T.rotation.set(0, 0, rz); MANO_T.position.set((px - 540) * k * d - ox, (960 - py) * k * d - oy, -d);
}
