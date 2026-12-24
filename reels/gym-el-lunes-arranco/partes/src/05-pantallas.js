// =====================================================================================================
// LAS PANTALLAS (canvas, Lexend; 1 px del canvas = 1 px del cuadro). Buscador, página y panel genéricos con los colores de la marca
// =====================================================================================================
const CW = 820, CH = 1480, CCY = 1000;
const txt = (x, s, X, Y, peso, px, color, al = "left") => { x.fillStyle = color; x.font = F(peso, px); x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y); };
const caja2d = (x, X, Y, W, H, R, fondo, borde = null, lw = 7) => { x.fillStyle = fondo; x.beginPath(); x.roundRect(X, Y, W, H, R); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = lw; x.stroke(); } };
function barra(x, W, hora, tam = 64) { x.fillStyle = "#0b1220"; x.fillRect(0, 0, W, 112); txt(x, hora, 44, 60, 900, tam, "#efeee5"); caja2d(x, W - 132, 36, 84, 44, 12, "#0b1220", "#efeee5", 6); x.fillStyle = "#5ce611"; x.fillRect(W - 122, 46, 48, 24); }
function encabezado(x, W, sub = null) { x.fillStyle = "#16243d"; x.fillRect(0, 112, W, 158); x.fillStyle = "#5ce611"; x.fillRect(0, 270, W, 10); txt(x, "Estudio Mauro", 44, sub ? 164 : 192, 900, 66, "#efeee5"); if (sub) txt(x, sub, 46, 230, 700, 40, "#b9c3d3"); }
// una bici de spinning en silueta (la de la vidriera)
function bici2d(x, cx, by, k, color, lw = 20) { x.save(); x.translate(cx, by); x.scale(k, k); x.strokeStyle = color; x.lineCap = x.lineJoin = "round"; x.lineWidth = lw; x.beginPath(); x.moveTo(-80, 0); x.lineTo(-30, 0); x.moveTo(50, 0); x.lineTo(100, 0); x.moveTo(-55, 0); x.lineTo(-10, -130); x.lineTo(75, 0); x.moveTo(-10, -130); x.lineTo(-22, -215); x.moveTo(45, -60); x.lineTo(72, -240); x.lineTo(110, -262); x.stroke(); x.lineWidth = lw * 1.4; x.beginPath(); x.moveTo(-62, -220); x.lineTo(18, -220); x.stroke(); x.lineWidth = lw * 0.8; x.beginPath(); x.arc(62, -62, 48, 0, 7); x.stroke(); x.restore(); }
// el dedo de Leandro: entra desde abajo a la derecha; (tx, ty) = la yema. ap: 1 = tocando (pulso verde)
function dedo(x, tx, ty, ap = 0) {
  if (ap > 0) { x.strokeStyle = "#5ce611"; x.lineWidth = 16; x.globalAlpha = 1 - ap * 0.7; x.beginPath(); x.arc(tx, ty, 50 + 60 * ap, 0, 7); x.stroke(); x.globalAlpha = 1; }
  x.save(); x.translate(tx, ty); x.rotate(-0.42); x.fillStyle = "#eebd98"; x.strokeStyle = "#0b1220"; x.lineWidth = 9; x.beginPath(); x.roundRect(-50, -40, 100, 1500, 50); x.fill(); x.stroke();
  x.fillStyle = "#f9e0cd"; x.lineWidth = 5; x.beginPath(); x.roundRect(-29, -24, 58, 62, 26); x.fill(); x.stroke(); x.strokeStyle = "#c98f68"; x.lineWidth = 6; x.lineCap = "round"; for (const y of [128, 142]) { x.beginPath(); x.moveTo(-24, y); x.lineTo(24, y); x.stroke(); }
  x.restore();
}
// P3 · la ficha del buscador, 23:40: "Inscripciones: en el local, de 9 a 12" · "Sitio web: no tiene"
function dibujarFicha(x, W, H) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); x.fillStyle = "#0b1220"; x.fillRect(0, 0, W, 300);
  txt(x, "23:40", W / 2, 162, 900, 230, "#efeee5", "center");
  caja2d(x, 36, 336, W - 72, 112, 56, "#ffffff", "#16243d", 7); x.strokeStyle = "#16243d"; x.lineWidth = 9; x.beginPath(); x.arc(94, 386, 20, 0, 7); x.stroke(); x.beginPath(); x.moveTo(108, 402); x.lineTo(126, 420); x.stroke(); txt(x, "estudio mauro", 150, 395, 700, 52, "#16243d");
  txt(x, "Estudio Mauro", 44, 526, 900, 80, "#0b1220"); txt(x, "Gimnasio · Spinning", 46, 602, 700, 54, "#4a5266");
  caja2d(x, 36, 656, W - 72, 520, 40, "#ffffff", "#0b1220", 9);
  txt(x, "Inscripciones:", 76, 730, 800, 62, "#4a5266"); txt(x, "en el local,", 76, 810, 800, 62, "#4a5266");
  caja2d(x, 66, 880, W - 132, 250, 30, "#0b1220"); ajustar(x, "de 9 a 12", 900, 200, W - 180); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; x.fillText("de 9 a 12", W / 2, 1012);
  caja2d(x, 36, 1214, W - 72, 190, 40, "#ffffff", "#0b1220", 9); txt(x, "Sitio web:", 76, 1272, 800, 56, "#4a5266"); txt(x, "no tiene", 76, 1348, 900, 74, "#c7655b");
}
// Q1 · la página: paso 0 portada · 1 plan · 2 día · 3 pago · 4 listo
function dibujarWeb(x, W, H, { paso = 0, sel = 0, dx = 0, dy = 0, ap = 0, conDedo = 0, pagado = 0, luz = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); barra(x, W, paso < 2 ? "23:41" : paso < 4 ? "23:42" : "23:43"); encabezado(x, W);
  const boton = (Y, s, on, alto = 190, px = 92) => { caja2d(x, 36, Y, W - 72, alto, 40, on ? "#3fa60a" : "#5ce611", "#0b1220", 10); txt(x, s, W / 2, Y + alto / 2 + 4, 900, px, on ? "#efeee5" : "#0b1220", "center"); };
  if (paso === 0) {
    x.fillStyle = "#1f3254"; x.fillRect(0, 280, W, 420); x.save(); x.beginPath(); x.rect(0, 280, W, 420); x.clip(); x.translate(W / 2, 520); x.rotate(-0.3); x.fillStyle = "#5ce611"; x.fillRect(-700, -40, 1400, 90); x.restore(); for (const cx of [170, 420, 670]) bici2d(x, cx, 660, 1.0, "#efeee5");
    txt(x, "Horarios", 44, 776, 800, 60, "#4a5266"); txt(x, "Spinning", 44, 872, 900, 104, "#0b1220"); txt(x, "lunes y miércoles", 44, 972, 800, 74, "#0b1220"); txt(x, "19:00", 44, 1080, 900, 128, "#3fa60a");
    boton(1196, "Anotarme", ap > 0, 210, 108);
  }
  if (paso === 1) {
    txt(x, "Elegí tu plan", 44, 366, 900, 84, "#0b1220");
    const pl = (Y, n, p, on) => { caja2d(x, 36, Y, W - 72, 360, 44, on ? "#cfeebc" : "#ffffff", on ? "#3fa60a" : "#16243d", on ? 12 : 8); txt(x, n, 80, Y + 100, 800, 78, "#0b1220"); txt(x, p, 80, Y + 240, 900, 138, "#0b1220"); if (on) { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(W - 140, Y + 100, 58, 0, 7); x.fill(); tilde(x, W - 142, Y + 98, 56); } };
    pl(452, "Mensual", "$ 1.900", sel); pl(858, "Trimestral", "$ 5.400", 0); txt(x, "Pagás acá mismo", 44, 1300, 800, 58, "#4a5266");
  }
  if (paso === 2) {
    txt(x, "¿Cuándo arrancás?", 52, 370, 900, 68, "#0b1220");
    const op = (Y, a, on) => { caja2d(x, 36, Y, W - 72, 370, 48, on ? "#5ce611" : "#ffffff", "#0b1220", on ? 14 : 8); txt(x, a, 70, Y + 130, 900, 92, "#0b1220"); txt(x, "19:00", 76, Y + 264, 900, 110, on ? "#0b1220" : "#4a5266"); if (on) tilde(x, W - 290, Y + 262, 100, "#0b1220", 26); };
    op(470, "Este lunes", sel); op(890, "El otro lunes", 0);
  }
  if (paso === 3) {
    txt(x, "Tu inscripción", 44, 366, 900, 80, "#0b1220"); caja2d(x, 36, 446, W - 72, 480, 44, "#ffffff", "#16243d", 8);
    txt(x, "Plan mensual", 80, 540, 800, 66, "#4a5266"); txt(x, "$ 1.900", 80, 654, 900, 130, "#0b1220"); txt(x, "Arrancás", 80, 772, 800, 56, "#4a5266"); txt(x, "lunes, 19:00", 80, 852, 900, 88, "#0b1220");
    if (pagado) { caja2d(x, 36, 990, W - 72, 260, 48, "#0b1220"); txt(x, "Pago", 130, 1124, 900, 150, "#5ce611"); tilde(x, 640, 1118, 120, "#5ce611", 30); } else boton(990, "Pagar $ 1.900", ap > 0, 240, 84);
  }
  if (paso === 4) {
    x.fillStyle = "#5ce611"; x.fillRect(0, 280, W, 390); txt(x, "Listo,", 48, 390, 900, 130, "#0b1220"); txt(x, "Leandro.", 48, 540, 900, 150, "#0b1220"); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(W - 136, 390, 78, 0, 7); x.fill(); tilde(x, W - 138, 388, 76, "#5ce611", 20);
    txt(x, "Tu primera clase", 48, 748, 800, 64, "#4a5266"); txt(x, "lunes", 48, 858, 900, 140, "#0b1220"); txt(x, "19:00", 48, 996, 900, 140, "#0b1220"); bici2d(x, 650, 1044, 0.92, "#1f3254"); txt(x, "Spinning · bici 5", 48, 1122, 800, 70, "#0b1220");
  }
  if (conDedo) dedo(x, dx, dy, ap);
}
// P4b · las consultas de la noche en el celular de Mauro, con sus respuestas de las 9:00
function dibujarConsultas(x, W, H) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); barra(x, W, "9:06"); x.fillStyle = "#16243d"; x.fillRect(0, 112, W, 158); x.fillStyle = "#5ce611"; x.fillRect(0, 270, W, 10); txt(x, "Consultas de noche", 44, 164, 900, 62, "#efeee5"); txt(x, "este mes", 46, 232, 700, 48, "#b9c3d3");
  [["¿Cómo me anoto?", "23:12"], ["¿Se paga por acá?", "0:20"], ["Hola, ¿están?", "22:50"]].forEach(([q, h], i) => {
    const Y = 312 + i * 274; caja2d(x, 28, Y, 690, 124, 30, "#ffffff", "#16243d", 6); txt(x, q, 58, Y + 62, 800, 54, "#0b1220"); txt(x, h, 694, Y + 64, 800, 44, "#c7655b", "right");
    caja2d(x, 100, Y + 136, 692, 110, 30, "#dfe6f1", "#16243d", 6); txt(x, "Pasá de 9 a 12.", 130, Y + 192, 700, 48, "#0b1220"); txt(x, "9:00", 768, Y + 193, 800, 44, "#4a5266", "right"); });
}
// Q2 · el panel del dueño, 6:10
function dibujarPanel(x, W, H, { n = 6 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); barra(x, W, "6:10"); encabezado(x, W, "Inscripciones de noche · este mes");
  caja2d(x, 32, 312, W - 64, 250, 40, "#5ce611", "#0b1220", 9); txt(x, "Leandro", 72, 386, 900, 88, "#0b1220"); tilde(x, W - 120, 380, 80, "#0b1220", 20); txt(x, "Arranca lunes 19:00", 72, 490, 800, 62, "#0b1220");
  caja2d(x, 32, 594, W - 64, 330, 40, "#ffffff", "#16243d", 8); txt(x, "Inscripciones", 72, 680, 800, 66, "#4a5266"); txt(x, String(n), 72, 818, 900, 190, "#0b1220"); for (let i = 0; i < 6; i++) { x.fillStyle = i < n ? "#5ce611" : "#d9d7c9"; x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.arc(330 + (i % 3) * 130, 780 + Math.floor(i / 3) * 96, 40, 0, 7); x.fill(); x.stroke(); if (i < n) tilde(x, 329 + (i % 3) * 130, 778 + Math.floor(i / 3) * 96, 38, "#0b1220", 10); }
  caja2d(x, 32, 956, W - 64, 330, 40, "#0b1220"); txt(x, "Cobrado", 72, 1038, 800, 66, "#efeee5"); const s = plata(n * 1900); txt(x, s, 68, 1180, 900, 126, "#5ce611"); x.font = F(900, 126); tilde(x, 68 + x.measureText(s).width + 58, 1176, 66, "#5ce611", 18);
}
// =====================================================================================================
// LOS INSERTOS (pegados a la cámara): el celular a pantalla llena, sin mano, sobre un fondo plano del lugar
// =====================================================================================================
function fondoInserto(g, tipo) {
  const P = (w, h, c, x, y, z, rz = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w / PXK, h / PXK), new THREE.MeshBasicMaterial({ color: c })); m.position.set(x / PXK, y / PXK, z); m.rotation.z = rz; g.add(m); return m; };
  if (tipo === "living") { P(1400, 2400, 0x2c4268, 0, 0, -0.06); P(2800, 240, 0x3fa60a, 0, 420, -0.059, 0.42); P(2800, 60, 0xefeee5, 0, 215, -0.058, 0.42); }
  if (tipo === "calle") { P(1400, 2400, 0x1f3254, 0, 0, -0.06); P(2800, 260, 0xc7655b, 0, 380, -0.059, 0.42); }
  if (tipo === "dorm") { P(1400, 2400, 0xd9d1bb, 0, 0, -0.06); P(2800, 240, 0x5ce611, 0, 420, -0.059, 0.42); P(1400, 800, 0x1f3254, 0, -900, -0.0585); }
}
const inserto = (tipo, opc) => { const I = { g: new THREE.Group() }; fondoInserto(I.g, tipo); I.cel = crearCelInserto(CW, CH, 540, CCY, 32, opc); I.g.add(I.cel.g); pegarACamara(I.g, camera, 10); I.g.visible = false; return I; };
const INS = { P3i: inserto("living", { funda: MARCA.navy }), Q1i: inserto("living", { funda: MARCA.navy }), P4i: inserto("calle", { funda: MARCA.navy }), Q2i: inserto("dorm", { funda: MARCA.navy }) };
// el recorrido del dedo en la página: [t, x, y]; entre claves, suave
const CAMINO = () => [[T.q1i, 760, 1700], [T.anotar - 0.12, 712, 1362], [T.anotar + 0.12, 712, 1362], [T.web1 + 0.18, 740, 1180], [T.mensual - 0.06, 716, 756], [T.mensual + 0.14, 716, 756], [T.web2 + 0.02, 800, 1180], [T.duda, 716, 1224], [T.sube2, 716, 1224], [T.sube2 + 0.11, 800, 1040], [T.este - 0.05, 748, 800], [T.este + 0.16, 748, 800], [T.web3 + 0.1, 730, 1300], [T.pagar - 0.05, 742, 1218], [T.pagar + 0.12, 742, 1218], [T.pago + 0.3, 900, 1900], [DUR, 900, 1900]];
let CAMI = null;
function dedoEn(t) { CAMI ??= CAMINO(); let i = 0; while (i + 1 < CAMI.length - 1 && CAMI[i + 1][0] <= t) i++; const a = CAMI[i], b = CAMI[i + 1], u = eio(sg(t, a[0], b[0])); let x = lerp(a[1], b[1], u), y = lerp(a[2], b[2], u); if (t > T.duda && t < T.sube2) { const k = Math.sin((t - T.duda) * Math.PI * 5.2); x += 12 * k; y += -16 * Math.abs(k); } return [Math.round(x), Math.round(y)]; }
function dibujarInterfaz(t, pa) {
  if (pa === "P3i") pintar("f", INS.P3i, (x) => dibujarFicha(x, CW, CH));
  if (pa === "P4i") pintar("c", INS.P4i, (x) => dibujarConsultas(x, CW, CH));
  if (pa === "Q2i") { const e = { n: Math.max(1, Math.min(6, 1 + Math.floor(6 * sg(t, T.q2i + 0.08, T.q2i + 0.5)))) }; pintar(JSON.stringify(e), INS.Q2i, (x) => dibujarPanel(x, CW, CH, e)); }
  if (pa === "Q1i") {
    const [dx, dy] = dedoEn(t), pul = (a) => (t >= a && t < a + 0.26 ? Math.round(sg(t, a, a + 0.26) * 10) / 10 + 0.01 : 0);
    const e = { paso: t < T.web1 ? 0 : t < T.web2 ? 1 : t < T.web3 ? 2 : t < T.web4 ? 3 : 4, sel: (t >= T.web1 && t < T.web2 && t >= T.mensual) || (t >= T.web2 && t >= T.este) ? 1 : 0, dx, dy, ap: pul(T.anotar) || pul(T.mensual) || pul(T.este) || pul(T.pagar), conDedo: t < T.pago + 0.3 ? 1 : 0, pagado: t >= T.pago ? 1 : 0 };
    pintar(JSON.stringify(e), INS.Q1i, (x) => dibujarWeb(x, CW, CH, e));
  }
}
