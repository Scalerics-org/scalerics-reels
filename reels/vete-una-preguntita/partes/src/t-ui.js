// =====================================================================================================
// LA INTERFAZ: el chat de la veterinaria (P3), la reserva en el celular de Gerardo (Q2), la tablet de Inés (Q3t las tres preguntas, Q4 lo cobrado).
// Chat genérico, sin colores ni logo de ninguna app.
// =====================================================================================================
const UW = 860, UH = 1400, TW = 900, TH = 1300, AMB = "#ffc23d";
function boton(x, X, Y, w, h, txt, { apretado = 0, px = 60, fondo = VRD, tinta = NAV } = {}) {
  x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(X + 6, Y + 10, w, h, h / 2); x.fill();
  const dy = 8 * apretado; x.fillStyle = fondo; x.strokeStyle = NAV; x.lineWidth = 8; x.beginPath(); x.roundRect(X, Y + dy, w, h, h / 2); x.fill(); x.stroke();
  x.fillStyle = tinta; x.font = F(900, px); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, X + w / 2, Y + h / 2 + 6 + dy);
}
function cabGrande(x, W, titulo, av, sub = null) { x.fillStyle = CRM; x.fillRect(0, 0, W, 3000); x.fillStyle = NAV2; x.fillRect(0, 0, W, 206); x.fillStyle = VRD; x.fillRect(0, 206, W, 10); avatar(x, av, 112, 103, 74); x.fillStyle = CRM; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, titulo, 900, 88, W - 240); x.fillText(titulo, 212, sub ? 72 : 108); if (sub) { x.fillStyle = "#cfeebc"; ajustar(x, sub, 800, 62, W - 240); x.fillText(sub, 214, 152); } }
const texC = (x, txt, X, y, px, col, ancho, peso = 900) => { x.fillStyle = col; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, txt, peso, px, ancho); x.fillText(txt, X, y); };
const texI = (x, txt, X, y, px, col, ancho, peso = 900) => { x.fillStyle = col; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, txt, peso, px, ancho); x.fillText(txt, X, y); };
const panel = (x, X, Y, w, h, fondo, borde = NAV, lw = 8, r = 44) => { x.fillStyle = fondo; x.strokeStyle = borde; x.lineWidth = lw; x.beginPath(); x.roundRect(X, Y, w, h, r); x.fill(); x.stroke(); };
// P3 · e = { n: cuántos mensajes, k: 0..1 la entrada del último }
const CHATS = [["Majo", "10:20"], ["Fede", "10:30"], ["Vero", "10:40"]];
function dibujarChat3(x, W, H, e) {
  cabGrande(x, W, "Veterinaria Inés", AV_VET); x.fillStyle = BG_CHAT; x.fillRect(0, 216, W, H);
  for (let i = 0; i < e.n; i++) {
    const k = i === e.n - 1 ? e.k : 1, y = 252 + i * 374, h = 344, w = W - 78; x.save(); x.translate(28, y + h); x.scale(k, k); x.translate(0, -h);
    x.fillStyle = "#ffffff"; x.strokeStyle = NAV2; x.lineWidth = 6; x.beginPath(); x.roundRect(0, 0, w, h, [10, 44, 44, 44]); x.fill(); x.stroke();
    texI(x, CHATS[i][0], 40, 62, 70, "#2d7a07", 400, 900); x.fillStyle = NAV3; x.textAlign = "right"; x.font = F(900, 70); x.fillText(CHATS[i][1], w - 36, 62); texI(x, "Doctora,", 40, 160, 96, NAV, w - 70, 800); texI(x, "una preguntita", 40, 268, 96, NAV, w - 70, 800); x.restore();
  }
}
// Q2 · la reserva. e = { ap: botón apretado, ok }
function dibujarReserva(x, W, H, e) {
  cabGrande(x, W, "Veterinaria Inés", AV_VET);
  if (!e.ok) {
    texC(x, "Consulta corta", W / 2, 274, 82, NAV, W - 60, 900); texC(x, "por videollamada", W / 2, 362, 82, NAV, W - 60, 900);
    panel(x, 26, 420, W - 52, 372, NAV2); texC(x, "10 minutos", W / 2, 516, 130, CRM, W - 100); texC(x, "$ 500", W / 2, 682, 206, VRD, W - 100);
    if (e.h > 0) { x.save(); x.translate(W / 2, 886); x.scale(e.h, e.h); x.translate(-W / 2, -886); panel(x, 26, 816, W - 52, 140, VRD, NAV, 8, 40); texC(x, "Hoy, 18:10", W / 2 - 46, 890, 98, NAV, W - 220); tilde(x, W - 116, 886, 64, NAV, 18); x.restore(); } else { panel(x, 26, 816, W - 52, 140, "#ffffff", NAV2, 6, 40); texC(x, "Hoy, 18:10", W / 2 - 46, 890, 98, "#5a6070", W - 220); }
    texC(x, "Para dudas.", W / 2, 1006, 60, NAV, W - 60, 900); texC(x, "Si hay que revisarlo,", W / 2, 1074, 60, NAV, W - 60, 800); texC(x, "turno presencial.", W / 2, 1142, 60, NAV, W - 60, 800);
    boton(x, 26, 1202, W - 58, 164, "Reservar y pagar", { px: 80, apretado: e.ap });
  } else {
    x.fillStyle = VRD; x.strokeStyle = NAV; x.lineWidth = 14; x.beginPath(); x.arc(W / 2, 476, 180, 0, 7); x.fill(); x.stroke(); tilde(x, W / 2, 480, 190, NAV, 44);
    texC(x, "Reservada", W / 2, 776, 136, NAV, W - 60); texC(x, "y pagada", W / 2, 922, 136, NAV, W - 60);
    panel(x, 26, 1050, W - 52, 250, NAV2); texC(x, "Hoy, 18:10", W / 2, 1140, 128, VRD, W - 100); texC(x, "10 minutos", W / 2, 1246, 70, CRM, W - 100, 800);
  }
}
// Q3t · las tres de Coco. e = { n: contestadas (0..2), v: "Hay que verlo" }
function dibujarTres(x, W, H, e) {
  cabGrande(x, W, "Las de Coco", FOTO.coco);
  const ren = (y, l1, l2, on, amb) => { panel(x, 28, y, W - 56, 316, amb ? AMB : on ? "#dff6cf" : "#ffffff", NAV2, 8, 44); texI(x, l1, 66, y + 100, 88, NAV, W - (amb ? 130 : 280), 900); texI(x, l2, 66, y + 216, amb ? 76 : 88, NAV, W - (amb ? 130 : 280), amb ? 800 : 900); if (on) okCirc(x, W - 126, y + 158, 66); };
  ren(252, "¿Cada cuánto", "lo baño?", e.n > 0); ren(596, "¿Puede ir", "a la playa?", e.n > 1);
  if (e.v) ren(940, "Se rasca mucho", "Hay que verlo", false, true); else { panel(x, 28, 940, W - 56, 316, "#ffffff", NAV2, 8, 44); texI(x, "Se rasca", 66, 1040, 88, NAV, W - 130, 900); texI(x, "mucho", 66, 1156, 88, NAV, W - 130, 900); }
}
// Q4 · lo del martes. e = { c: "Cobrado" (pop 0..1), u: la última fila }
function dibujarCobrado(x, W, H, e) {
  cabGrande(x, W, "Consultas cortas", AV_VET, "martes");
  texC(x, "6 en 1 hora", W / 2, 312, 118, NAV, W - 80);
  if (e.c > 0) { x.save(); x.translate(W / 2, 610); x.scale(e.c, e.c); panel(x, -W / 2 + 26, -206, W - 52, 412, VRD, NAV, 12, 60); texC(x, "Cobrado:", 0, -112, 98, NAV, W - 120); texC(x, "$ 3.000", -84, 66, 172, NAV, W - 270); tilde(x, W / 2 - 128, 62, 112, NAV, 30); x.restore(); }
  panel(x, 26, 862, W - 52, 396, NAV2); texC(x, "18:50 · Walter · una vaca", W / 2, 944, 72, CRM, W - 110, 800);
  if (e.u) { texC(x, "Turno presencial", W / 2, 1056, 88, AMB, W - 110); texC(x, "jueves, 10:00", W / 2, 1172, 100, AMB, W - 110); }
}
const INS_W = inserto([0x16243d, 0x1f3254, 0x1f3254], UW, UH, 960, 36, { camara: true, funda: 0x0b1220 });
const INS_G = inserto([0x365f28, 0x2c4f20, 0x2c4f20], UW, UH, 960, 36, { camara: true, funda: 0x0b1220 });
const INS_T = inserto([0x16243d, 0x1f3254, 0x1f3254], TW, TH, 960, 46, { funda: 0x0b1220 });
const INSERTOS = [INS_W, INS_G, INS_T];
let cW = "", cG = "", cT = "";
function upd(tex, W, H, f, e, prev) { const k = f.name + JSON.stringify(e); if (k === prev) return prev; f(tex.userData.x, W, H, e); tex.needsUpdate = true; return k; }
const popE = (t, a) => (t < a ? 0 : r2(0.7 + 0.3 * bk(sg(t, a, a + 0.2))));
function dibujarInterfaz(t) {
  const pa = planoActual, q = (a) => Math.round(sg(t, a - 0.08, a) * 4) / 4;
  if (pa === "P3") { const n = T.men.filter((a) => t >= a).length; cW = upd(INS_W.tex, UW, UH, dibujarChat3, { n, k: n ? popE(t, T.men[n - 1]) : 0 }, cW); }
  if (pa === "Q2") cG = upd(INS_G.tex, UW, UH, dibujarReserva, { ap: q(T.toca), ok: t >= T.ok, h: t < T.hoy ? 0 : t < T.hoy + 0.2 ? popE(t, T.hoy) : 1 }, cG);
  if (pa === "Q3t") cT = upd(INS_T.tex, TW, TH, dibujarTres, { n: [0.16, 0.42].filter((d) => t >= T.q3t + d).length, v: t >= T.q3t + 0.78 }, cT);
  if (pa === "Q4") cT = upd(INS_T.tex, TW, TH, dibujarCobrado, { c: popE(t, T.cob), u: t >= T.ult }, cT);
}
// =====================================================================================================
// LAS TARJETAS (globos, chips, rótulos)
// =====================================================================================================
const roj = (h) => crearTarjeta(960, h, () => {}, { fondo: "#16243d", borde: C.red });
// el chip de la llamada: la camarita verde + "Videollamada · 18:10"
const chipVideo = () => crearTarjeta(700, 104, (x, w, h) => { x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(26, 26, 60, 52, 12); x.fill(); x.beginPath(); x.moveTo(90, 52); x.lineTo(116, 32); x.lineTo(116, 72); x.closePath(); x.fill(); x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 48); x.fillText("Videollamada · 18:10", 134, h / 2 + 3); }, { fondo: "#5ce611" });
const ABOCA = { cab: { cv: AV_VET, nombre: "Inés" } };
const GL = {
  h1: chip("Martes, 10:00.", 70, "#efeee5", "#0b1220"), h2: chip("Martes, 10:10.", 70, "#efeee5", "#0b1220"), h4: chip("Martes, 10:50.", 70, "#efeee5", "#0b1220"), h5: chip("Martes, 11:00.", 70, "#efeee5", "#0b1220"), hq1: chip("Otro martes, 10:00.", 70, "#efeee5", "#0b1220"), hq3: chipVideo(), hya: chip("10:00.", 84, "#efeee5", "#0b1220"), hq5: chip("Jueves, 10:00.", 70, "#efeee5", "#0b1220"),
  g1: crearGlobo(["Doctora,", "una [preguntita.]"], 72), i2: crearGlobo(["[¿Una?]"], 104), g3: crearGlobo(["Por [ahora.]"], 96), w4: crearGlobo(["Doctora,", "una [preguntita.]"], 72), w4p: crearGlobo(["Doctora, una [preguntita.]"], 58), i5: crearGlobo(["[Grandecita.]"], 84), w6: crearGlobo(["Come [bien.]"], 88),
  mu: crearGlobo(["[¡MUUU!]"], 130), mu2: crearGlobo(["[¡MUUU!]"], 96), i7: crearGlobo(["Walter.", "Es una [vaca.]"], 88), w8: crearGlobo(["Es de mi [cuñado.]"], 76), gr9: crearGlobo(["Yo tenía [turno.]"], 84),
  plata1: roj(140), plata2: roj(236), plata: roj(440),
  b11: crearGlobo(["Para eso hay [turno.]"], 64), gr12: crearGlobo(["[¿Ya?]"], 120), g13: crearGlobo(["En diez minutos", "entran [tres.]"], 72), i14: crearGlobo(["Esa la quiero ver.", "Traelo [mañana.]"], 66),
  pre: crearRotulo([["Turno presencial", "#efeee5", 74], ["mañana, 9:30 ✓", "#5ce611", 90]], 60),
  gr15: crearGlobo(["Walter,", "es una [vaca.]"], 80), w16: crearGlobo(["Tiene [turno.]"], 84), i17: crearGlobo(["Que [pase.]"], 84, ABOCA), toc: crearTarjeta(470, 200, (x, w, h) => { x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 140); x.fillText("¡TOC!", w / 2, h / 2 + 8); }, { fondo: "#5ce611" }), b18: crearGlobo(["No [pasa.]"], 104),
};
const REN_P = [["6 preguntitas = 1 hora", 74, 72, "#efeee5"], ["2 consultas que no entraron:", 60, 176, ROJO_T], ["$ 3.000", 190, 320, ROJO_T]];
function renglonesEn(g, lista, clave) { if (g.userData.clave === clave) return; g.userData.clave = clave; redibujar(g, (x, W) => { for (const [t, px, y, c] of lista) texC(x, t, W / 2, y, px, c, W - 60); }); }
// el chip con la hora que corre (P1)
function horaEn(g, txt) { if (g.userData.clave === txt) return; g.userData.clave = txt; redibujar(g, (x, w, h) => { x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 70); x.fillText(txt, w / 2, h / 2 + 3); }); }
