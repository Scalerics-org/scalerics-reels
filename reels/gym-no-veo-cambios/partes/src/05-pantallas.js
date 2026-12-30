// =====================================================================================================
// LAS PANTALLAS (canvas; 1 px del canvas = 1 px del cuadro en los insertos): el celular de Nacho y la tablet de Mauro
// =====================================================================================================
const CW = 830, CH = 1440, CCY = 1078, TW = 980, TH = 1400;
const FUNDA = "#0b1220";
const txt = (x, s, X, Y, peso, px, color, al = "left") => { x.fillStyle = color; x.font = F(peso, px); x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y); };
const caja2d = (x, X, Y, W, H, R, fondo, borde = null, lw = 7) => { x.fillStyle = fondo; x.beginPath(); x.roundRect(X, Y, W, H, R); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = lw; x.stroke(); } };
function pulsoV(x, cx, cy, u, k = 1) {   // el toque: un anillo verde que se abre y se va
  if (u < 0 || u >= 1) return;
  x.save(); x.globalAlpha = 0.55 * (1 - u); x.fillStyle = "#ffffff"; x.beginPath(); x.arc(cx, cy, k * (24 + 40 * u), 0, 7); x.fill();
  x.globalAlpha = 1 - u * u; x.strokeStyle = "#0b1220"; x.lineWidth = 15 * k; x.beginPath(); x.arc(cx, cy, k * (30 + 34 * u), 0, 7); x.stroke();
  x.strokeStyle = "#5ce611"; x.lineWidth = 8 * k; x.stroke(); x.restore();
}
const YS = 78;   // la barra de estado del celular
function celular(x, W, H, hora) { x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); x.fillStyle = "#16243d"; x.fillRect(0, 0, W, YS + 142); txt(x, hora, 62, 52, 800, 46, "#efeee5"); x.fillStyle = "#efeee5"; x.beginPath(); x.roundRect(W - 128, 34, 66, 34, 9); x.fill(); x.fillRect(W - 60, 44, 7, 14); x.fillStyle = FUNDA; x.beginPath(); x.roundRect(W / 2 - 120, 18, 240, 56, 28); x.fill(); }
// las esquinas redondeadas de la pantalla y la rayita de abajo
function esquinas(x, W, H, R, rayita = true) { if (rayita) { x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(W / 2 - 140, H - 30, 280, 12, 6); x.fill(); } x.fillStyle = FUNDA; x.beginPath(); x.rect(-2, -2, W + 4, H + 4); x.roundRect(0, 0, W, H, R); x.fill("evenodd"); }
function cabeza2(x, W, a, b, Y = 0) { x.fillStyle = "#16243d"; x.fillRect(0, Y, W, 140); x.fillStyle = "#5ce611"; x.fillRect(0, Y + 140, W, 10); txt(x, a, 52, Y + 72, 900, 84, "#efeee5"); if (b) txt(x, b, W - 52, Y + 74, 800, 62, "#b9c3d3", "right"); }
// Q1i · anotar la carga
function dibujarAnotar(x, W, H, { ap = -1, anot = 0 } = {}) {
  celular(x, W, H, "19:40"); cabeza2(x, W, "Nacho", "Hoy", YS);
  caja2d(x, 34, 268, W - 68, 640, 50, anot ? "#5ce611" : "#ffffff", anot ? "#0b1220" : "#16243d", anot ? 10 : 8);
  txt(x, "Peso muerto", W / 2, 372, 800, 88, anot ? "#0b1220" : "#2c3a54", "center"); txt(x, "20 kg", W / 2, 590, 900, 238, "#0b1220", "center"); txt(x, "por lado", W / 2, 796, 900, 112, "#0b1220", "center");
  caja2d(x, 34, 952, W - 68, 226, 56, anot ? "#16243d" : "#5ce611", "#0b1220", 10);
  if (anot) { txt(x, "Anotado", W / 2 - 60, 1068, 900, 118, "#5ce611", "center"); tilde(x, W / 2 + 268, 1064, 86, "#5ce611", 26); } else txt(x, "Anotar", W / 2, 1068, 900, 128, "#0b1220", "center");
  txt(x, anot ? "1 entrenamiento anotado" : "Todavía sin anotar", W / 2, 1284, 800, 58, anot ? "#2f7d08" : "#5d6880", "center");
  pulsoV(x, 690, 1096, ap, 1.7); esquinas(x, W, H, 92);
}
// Q3 · la tablet de Mauro: a (0..1) la fila de Nacho, b la de Sole
function dibujarSemana(x, W, H, { a = 1, b = 1 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); cabeza2(x, W, "Esta semana", "");
  const bloque = (Y, n, t1, t2, fondo, tinta, nT, f1, f2, u, fT) => {
    caja2d(x, 34, Y, W - 68, 570, 50, fondo, "#0b1220", 9); txt(x, n, 84, Y + 142, 900, 250, nT); txt(x, t1, 310, Y + 96, 900, 98, tinta); txt(x, t2, 310, Y + 196, 900, 98, tinta);
    if (u > 0) { x.save(); x.globalAlpha = u; const dx = (1 - u) * 60; caja2d(x, 66 + dx, Y + 276, W - 132, 262, 36, "#ffffff", "#0b1220", 6); txt(x, f1, 104 + dx, Y + 342, 900, 72, "#0b1220");
      if (Array.isArray(f2)) { const y = Y + 448; x.fillStyle = fT; x.font = F(900, 78); x.fillText(f2[0], 104 + dx, y); const X = 104 + dx + x.measureText(f2[0]).width + 22; x.strokeStyle = fT; x.lineWidth = 14; x.lineCap = x.lineJoin = "round"; x.beginPath(); x.moveTo(X, y); x.lineTo(X + 70, y); x.moveTo(X + 44, y - 25); x.lineTo(X + 70, y); x.lineTo(X + 44, y + 25); x.stroke(); x.fillText(f2[1], X + 94, y); const X2 = X + 94 + x.measureText(f2[1]).width + 26; x.font = F(800, 60); x.fillText("por lado", X2, y + 4); }
      else f2.split("|").forEach((l, i) => txt(x, l, 104 + dx, Y + 424 + i * 74, 800, 66, fT)); x.restore(); } };
  bloque(186, "4", "Para", "felicitar", "#5ce611", "#0b1220", "#0b1220", "Nacho · peso muerto", ["20", "40 kg"], a, "#2f7d08");
  bloque(788, "3", "Para", "hablarles", "#f1d9d3", "#0b1220", "#a9483f", "Sole", "5 semanas|con la misma carga", b, "#a9483f"); esquinas(x, W, H, 52, false);
}
// Q4i · el historial: cinco columnas que suben (k: 0..5) y, después, las visitas (v)
function dibujarHistorial(x, W, H, { k = 5, v = 1 } = {}) {
  celular(x, W, H, "19:00"); cabeza2(x, W, "Nacho", "Peso muerto", YS);
  const Y0 = 990, cols = [["Mes 1", 20], ["Mes 2", 25], ["Mes 3", 30], ["Mes 4", 35], ["Hoy", 40]], w = 136, sep = 20, X0 = (W - 5 * w - 4 * sep) / 2;
  x.fillStyle = "#b4b2a3"; x.fillRect(26, Y0, W - 52, 8);
  cols.forEach(([m, kg], i) => { const u = eo(cl(k - i)), h = (kg / 40) * 430 * u, X = X0 + i * (w + sep), hoy = i === 4;
    if (h > 4) { x.fillStyle = hoy ? "#5ce611" : "#2c4268"; x.strokeStyle = "#0b1220"; x.lineWidth = 7; x.beginPath(); x.roundRect(X, Y0 - h, w, h, [22, 22, 0, 0]); x.fill(); x.stroke(); }
    txt(x, m, X + w / 2, Y0 + 50, 800, 47, "#0b1220", "center");
    if (u > 0.3) txt(x, String(kg), X + w / 2, Y0 - h + 58, 900, 80, hoy ? "#0b1220" : "#efeee5", "center"); });
  if (k > 4.3) { txt(x, "40 kg", W - 44, 330, 900, 158, "#0b1220", "right"); txt(x, "por lado", W - 44, 456, 900, 82, "#0b1220", "right"); }
  if (v > 0) { x.save(); x.globalAlpha = v; caja2d(x, 34, 1108, W - 68, 232, 50, "#16243d", "#0b1220", 6); txt(x, "Viniste", 62, 1226, 800, 68, "#efeee5"); txt(x, "29", 412, 1224, 900, 164, "#5ce611", "center"); txt(x, "veces", 520, 1226, 800, 62, "#efeee5"); tilde(x, 750, 1220, 44, "#5ce611", 16); x.restore(); }
  esquinas(x, W, H, 92);
}
// =====================================================================================================
// LOS INSERTOS (pegados a la cámara): el celular y la tablet a pantalla llena
// =====================================================================================================
function fondoInserto(g) {
  const P = (w, h, c, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w / PXK, h / PXK), new THREE.MeshBasicMaterial({ color: c, toneMapped: false })); m.position.set(x / PXK, y / PXK, z); g.add(m); return m; };
  P(1400, 2400, PARED, 0, 0, -0.06); P(1400, 700, 0x1f3254, 0, -1010, -0.0595); P(1400, 14, 0x0b1220, 0, -660, -0.059);
}
const inserto = (W, H, cy, marco, opc) => { const I = { g: new THREE.Group() }; fondoInserto(I.g); I.cel = crearCelInserto(W, H, 540, cy, marco, opc); I.g.add(I.cel.g); pegarACamara(I.g, camera, 10); I.g.visible = false; return I; };
const INS = { Q1i: inserto(CW, CH, CCY, 24, {}), Q3: inserto(TW, TH, CCY - 14, 22, {}), Q4i: inserto(CW, CH, CCY, 24, {}) };
// la mano que toca: con profundidad propia, por encima del inserto
MANO_T.traverse((o) => { if (o.isMesh) { o.material.transparent = true; o.renderOrder = 60; o.castShadow = false; o.receiveShadow = false; } }); camera.add(MANO_T); MANO_T.visible = false;
// la mano de Nacho que sostiene el celular en el gráfico (Q4i): el pulgar por delante del borde derecho, tres dedos asoman por el izquierdo
const MANO_S = new THREE.Group(); camera.add(MANO_S); MANO_S.visible = false;
{ const m = mat(ELENCO.nachoGym.piel, 0.55); m.transparent = true; const cap = (r, l, x, y, rz, z = 0) => { const o = mesh(new THREE.CapsuleGeometry(r, l, 8, 18), m, x, y, z); o.rotation.z = rz; o.renderOrder = 60; o.castShadow = o.receiveShadow = false; MANO_S.add(o); return o; };
  cap(0.05, 0.17, 0.455, -0.56, 0.42, 0.02); cap(0.085, 0.3, 0.56, -0.8, 0.3, -0.05); const un = mat(0xfbe3d2, 0.35); un.transparent = true; const u = mesh(new THREE.SphereGeometry(1, 14, 10), un, 0.418, -0.476, 0.066); u.scale.set(0.026, 0.036, 0.008); u.rotation.z = 0.42; u.renderOrder = 61; u.castShadow = false; MANO_S.add(u);
  for (let i = 0; i < 4; i++) cap(0.036, 0.05, -0.452, -0.34 - i * 0.088, 1.35, 0); }
function dibujarInterfaz(t, pa) {
  const q = (v, n = 30) => Math.round(v * n) / n;
  if (pa === "Q1i") { const u = sg(t, T.toca, T.toca + 0.4), e = { ap: t >= T.toca && u < 1 ? q(u) + 0.001 : -1, anot: t >= T.anot ? 1 : 0 }; pintar(JSON.stringify(e), INS.Q1i, (x) => dibujarAnotar(x, CW, CH, e)); }
  if (pa === "Q3") { const e = { a: q(eo(sg(t, T.f1, T.f1 + 0.22))), b: q(eo(sg(t, T.f2, T.f2 + 0.22))) }; pintar(JSON.stringify(e), INS.Q3, (x) => dibujarSemana(x, TW, TH, e)); }
  if (pa === "Q4i") { const e = { k: q(5 * sg(t, T.col, T.col + 1.0), 60), v: q(sg(t, T.vino, T.vino + 0.12)) }; pintar(JSON.stringify(e), INS.Q4i, (x) => dibujarHistorial(x, CW, CH, e)); }
}
function ponerMano(t, pa) {
  MANO_S.visible = pa === "Q4i" && !LIMPIO; if (MANO_S.visible) { const e = halfK() * PXK * 0.95; MANO_S.position.set(0, 0, -0.95); MANO_S.scale.setScalar(e); }
  MANO_T.visible = pa === "Q1i" && !LIMPIO && t < T.toca + 0.62; if (!MANO_T.visible) return;
  const k = halfK(), d = 0.9, u = eio(sg(t, T.toca - 0.42, T.toca - 0.04)) * (1 - ei(sg(t, T.toca + 0.2, T.toca + 0.55))), ap = 1 - 0.03 * bump(t, T.toca, 0.08, 0.12);
  const px = lerp(1060, 815, u), py = lerp(2100, 1454, u), S = 1.05, rz = 0.42, pu = MANO_T.userData.punta;   // la punta del dedo, en px del cuadro
  const ox = (pu.x * Math.cos(rz) - pu.y * Math.sin(rz)) * S, oy = (pu.x * Math.sin(rz) + pu.y * Math.cos(rz)) * S;
  MANO_T.scale.setScalar(S * ap); MANO_T.rotation.set(0, 0, rz); MANO_T.position.set((px - 540) * k * d - ox, (960 - py) * k * d - oy, -d);
}
