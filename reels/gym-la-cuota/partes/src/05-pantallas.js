// =====================================================================================================
// LAS PANTALLAS (canvas; 1 px del canvas = 1 px del cuadro en los insertos). Chat y panel genéricos con los colores de la marca
// =====================================================================================================
const CW = 900, CH = 1230, CCY = 1005;
const txt = (x, s, X, Y, peso, px, color, al = "left") => { x.fillStyle = color; x.font = F(peso, px); x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y); };
const caja2d = (x, X, Y, W, H, R, fondo, borde = null, lw = 7) => { x.fillStyle = fondo; x.beginPath(); x.roundRect(X, Y, W, H, R); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = lw; x.stroke(); } };
function cabeceraChat(x, W, hora) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 190); x.fillStyle = "#5ce611"; x.fillRect(0, 190, W, 10);
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(108, 96, 60, 0, 7); x.fill(); txt(x, "M", 108, 100, 900, 76, "#0b1220", "center");
  txt(x, "Estudio Mauro", 196, 72, 900, 62, "#efeee5"); txt(x, "mensaje automático", 198, 138, 700, 44, "#b9c3d3"); txt(x, hora, W - 34, 72, 800, 48, "#efeee5", "right");
}
const botonPago = (x, W, Y, s, ap) => { caja2d(x, 36, Y, W - 72, 196, 48, ap > 0 ? "#3fa60a" : "#5ce611", "#0b1220", 10); txt(x, s, W / 2, Y + 102, 900, 100, ap > 0 ? "#efeee5" : "#0b1220", "center"); if (ap > 0) { x.save(); x.strokeStyle = "#5ce611"; x.lineWidth = 18; x.globalAlpha = 1 - ap * 0.75; x.beginPath(); x.arc(W / 2, Y + 100, 70 + 150 * ap, 0, 7); x.stroke(); x.restore(); } };
// Q1 · el aviso de Leandro. paso 0: mensaje · 1: pagada
function dibujarAviso(x, W, H, { ap = 0, pagada = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); cabeceraChat(x, W, "19:40");
  if (!pagada) {
    caja2d(x, 36, 226, W - 72, 612, 46, "#ffffff", "#16243d", 8); txt(x, "Hola, Leandro.", 82, 306, 800, 74, "#0b1220"); txt(x, "Tu cuota", 82, 406, 800, 74, "#0b1220");
    caja2d(x, 66, 462, W - 132, 170, 28, "#0b1220"); txt(x, "vence el 10.", W / 2, 550, 900, 110, "#efeee5", "center"); txt(x, "$ 1.900", 82, 736, 900, 130, "#0b1220");
    botonPago(x, W, 872, "Pagar", ap);
  } else {
    caja2d(x, 36, 226, W - 72, 470, 46, "#5ce611", "#0b1220", 10); txt(x, "Pagada", 82, 374, 900, 134, "#0b1220"); tilde(x, W - 160, 370, 92, "#0b1220", 28); txt(x, "$ 1.900", 84, 566, 900, 130, "#0b1220");
    caja2d(x, 36, 728, W - 72, 356, 46, "#ffffff", "#16243d", 8); txt(x, "Quedó registrada.", 82, 822, 800, 76, "#0b1220"); txt(x, "¡Buen", 82, 920, 800, 76, "#0b1220"); txt(x, "entrenamiento!", 82, 1010, 800, 76, "#0b1220");
  }
}
// Q2 · el recordatorio de Graciela
function dibujarRecordatorio(x, W, H, { ap = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); cabeceraChat(x, W, "10:00");
  caja2d(x, 36, 222, W - 72, 628, 46, "#ffffff", "#16243d", 8); txt(x, "Hola, Graciela.", 82, 296, 800, 72, "#0b1220");
  txt(x, "Se te pasó", 82, 394, 900, 88, "#0b1220"); txt(x, "la cuota del 10.", 82, 496, 900, 88, "#0b1220");
  x.fillStyle = "#d9d7c9"; x.fillRect(82, 566, W - 164, 6);
  txt(x, "Si querés, la pagás", 82, 632, 800, 66, "#2c3a54"); txt(x, "desde acá.", 82, 708, 800, 66, "#2c3a54"); txt(x, "¡Te esperamos!", 82, 790, 800, 66, "#3a8a10");
  botonPago(x, W, 880, "Pagar $ 1.900", ap);
}
// Q3 · el panel de la tablet
function dibujarPanel(x, W, H, { a = 171, b = 6, c = 3, filas = 2 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, W, 10); txt(x, "Cuotas", 48, 78, 900, 88, "#efeee5"); txt(x, "180 socios", W - 48, 80, 800, 66, "#b9c3d3", "right");
  caja2d(x, 32, 194, W - 64, 300, 44, "#5ce611", "#0b1220", 9); txt(x, String(a), 66, 350, 900, 236, "#0b1220"); txt(x, "Al día", W - 72, 350, 900, 112, "#0b1220", "right");
  caja2d(x, 32, 522, W - 64, 256, 44, "#ffffff", "#0b1220", 9); txt(x, String(b), 74, 656, 900, 200, "#0b1220"); txt(x, "Vencen esta semana", 262, 606, 900, 62, "#0b1220"); txt(x, "aviso automático", 262, 696, 800, 62, "#3a8a10");
  caja2d(x, 32, 806, W - 64, 256, 44, "#ffffff", "#0b1220", 9); txt(x, String(c), 74, 940, 900, 200, "#a9483f"); txt(x, "Atrasados", 262, 890, 900, 66, "#0b1220"); txt(x, "recordatorio enviado", 262, 980, 800, 52, "#3a8a10"); tilde(x, W - 94, 976, 38, "#3a8a10", 12);
  [["Leandro", "pagó el 7"], ["Graciela", "pagó el 13"]].slice(0, filas).forEach(([n, p], i) => { const Y = 1090 + i * 146; caja2d(x, 32, Y, W - 64, 128, 34, "#cfeebc", "#3fa60a", 6); txt(x, n, 70, Y + 67, 900, 68, "#0b1220"); txt(x, p, W - 150, Y + 67, 800, 62, "#0b1220", "right"); tilde(x, W - 92, Y + 64, 52, "#2f7d08", 14); });
}
// P4 · el cuaderno abierto (letra manuscrita)
const HW2 = 980, HH2 = 1240;
function dibujarCuaderno(x, W, H) {
  x.fillStyle = "#f6f2e2"; x.fillRect(0, 0, W, H); x.fillStyle = "rgba(90,120,170,0.28)"; for (let y = 250; y < H; y += 118) x.fillRect(0, y, W, 4); x.fillStyle = "#d99a92"; x.fillRect(104, 0, 5, H);
  const m = (s, X, Y, px, c = "#1b2b48") => { x.fillStyle = c; x.strokeStyle = c; x.font = CAV(px); x.lineWidth = px * 0.022; x.textAlign = "left"; x.textBaseline = "alphabetic"; x.fillText(s, X, Y); x.strokeText(s, X, Y); return x.measureText(s).width; };
  const raya = (X, Y, w, c = "#1b2b48", lw = 9) => { x.strokeStyle = c; x.lineWidth = lw; x.lineCap = "round"; x.beginPath(); x.moveTo(X, Y); x.quadraticCurveTo(X + w / 2, Y - 14, X + w, Y + 4); x.stroke(); };
  { const w = m("CUOTAS", 330, 164, 150); raya(326, 196, w, "#1b2b48", 8); }
  const a = m("Leandro: ", 136, 342, 124), b = m("decirle", 136 + a, 342, 124, "#5d6880"); raya(130 + a, 312, b + 8, "#5d6880", 10);
  const d = m("decirle mañana", 210, 470, 124, "#5d6880"); raya(204, 440, d + 8, "#5d6880", 10);
  const h = m("HOY SÍ", 210, 706, 238, "#a9483f"); raya(200, 748, h + 20, "#a9483f", 15); raya(214, 776, h - 10, "#a9483f", 13);
  m("Nacho: creo que pagó", 136, 912, 110); m("Graciela: ¿pagó?", 136, 1032, 110);
}
// =====================================================================================================
// LOS INSERTOS (pegados a la cámara): el celular a pantalla llena, sin mano, y el cuaderno
// =====================================================================================================
function fondoInserto(g, tipo) {
  const P = (w, h, c, x, y, z, rz = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w / PXK, h / PXK), new THREE.MeshBasicMaterial({ color: c })); m.position.set(x / PXK, y / PXK, z); m.rotation.z = rz; g.add(m); return m; };
  if (tipo === "sala") { P(1400, 2400, 0xd9d7c9, 0, 0, -0.06); P(1400, 760, 0x3d5478, 0, -820, -0.0595); P(1400, 34, 0x5ce611, 0, -430, -0.059); }
  if (tipo === "mesa") { P(1400, 2400, 0x16243d, 0, 0, -0.06); }
}
const inserto = (tipo, opc) => { const I = { g: new THREE.Group() }; fondoInserto(I.g, tipo); I.cel = crearCelInserto(CW, CH, 540, CCY, 34, opc); I.g.add(I.cel.g); pegarACamara(I.g, camera, 10); I.g.visible = false; return I; };
const INS = { Q1i: inserto("sala", { funda: MARCA.navy }), Q2i: inserto("sala", { funda: MARCA.navy }) };
{ const I = { g: new THREE.Group() }; fondoInserto(I.g, "mesa"); I.cel = crearCelInserto(HW2, HH2, 540, 830, 26, { funda: 0x3d5478 }); I.g.add(I.cel.g);
  // los anillos del cuaderno
  for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.018, 0.062), new THREE.MeshBasicMaterial({ color: 0xefeee5 })); m.position.set((-392 + i * 98) / PXK, (960 - 198) / PXK, -0.018); I.g.add(m); }
  pegarACamara(I.g, camera, 10); I.g.visible = false; INS.P4i = I; }
let clavePanel = "";
function dibujarInterfaz(t, pa) {
  const pul = (a) => (t >= a && t < a + 0.3 ? Math.round(sg(t, a, a + 0.3) * 10) / 10 + 0.01 : 0);
  if (pa === "P4i") pintar("c", INS.P4i, (x) => dibujarCuaderno(x, HW2, HH2));
  if (pa === "Q1i") { const e = { ap: pul(T.toca), pagada: t >= T.pagada ? 1 : 0 }; pintar(JSON.stringify(e), INS.Q1i, (x) => dibujarAviso(x, CW, CH, e)); }
  if (pa === "Q2i") pintar("r", INS.Q2i, (x) => dibujarRecordatorio(x, CW, CH, {}));
  { const e = { a: 171, b: 6, c: 3, filas: pa === "Q3" ? (t >= T.fila1) + (t >= T.fila2) : 2 }, k = JSON.stringify(e); if (k !== clavePanel && t >= P2) { clavePanel = k; dibujarPanel(tabT.userData.x, TW, TH, e); tabT.needsUpdate = true; } }
}
