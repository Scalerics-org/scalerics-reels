// =====================================================================================================
// LA INTERFAZ: la tarjeta de puntos en el celular (Q1, Q2), quién vuelve y cada cuánto (Q3, tablet), el mensaje a Graciela
// (Q4). Chat genérico, sin colores ni logo de ninguna app.
// =====================================================================================================
const UW = 860, UH = 1400, TW = 900, TH = 1230;
const BOT = { x: 40, y: 1128, w: 780, h: 206 };
function boton(x, X, Y, w, h, txt, { apretado = 0, px = 60, fondo = VRD, tinta = NAV } = {}) {
  x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(X + 6, Y + 10, w, h, h / 2); x.fill();
  const dy = 8 * apretado; x.fillStyle = fondo; x.strokeStyle = NAV; x.lineWidth = 8; x.beginPath(); x.roundRect(X, Y + dy, w, h, h / 2); x.fill(); x.stroke();
  x.fillStyle = tinta; x.font = F(900, px); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, X + w / 2, Y + h / 2 + 6 + dy);
}
function cabGrande(x, W, titulo, av, sub = null) { x.fillStyle = CRM; x.fillRect(0, 0, W, 3000); x.fillStyle = NAV2; x.fillRect(0, 0, W, 186); x.fillStyle = VRD; x.fillRect(0, 186, W, 10); avatar(x, av, 100, 93, 62); x.fillStyle = CRM; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, titulo, 900, 68, W - 214); x.fillText(titulo, 184, sub ? 68 : 96); if (sub) { ajustar(x, sub, 900, 68, W - 214); x.fillText(sub, 184, 136); } }
// el celular de Gerardo. e = { ok: canjeado, toque: 0..1, n: huellitas dibujadas }
function dibujarPuntos(x, W, H, e) {
  cabGrande(x, W, "Veterinaria Inés", AV_VET);
  avatar(x, FOTO.coco, 168, 350, 118); x.fillStyle = NAV; x.textAlign = "left"; x.font = F(900, 150); x.fillText("Coco", 322, 322); x.fillStyle = NAV3; x.font = F(800, 72); x.fillText(e.ok ? "¡a bañarse!" : "9 baños", 328, 428);
  if (e.ok) {
    x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(48, 536, W - 80, 770, 60); x.fill(); x.fillStyle = VRD; x.strokeStyle = NAV; x.lineWidth = 12; x.beginPath(); x.roundRect(40, 522, W - 80, 770, 60); x.fill(); x.stroke();
    x.fillStyle = NAV; x.beginPath(); x.arc(W / 2, 742, 142, 0, 7); x.fill(); tilde(x, W / 2, 748, 140, VRD, 38);
    x.fillStyle = NAV; x.textAlign = "center"; x.font = F(900, 106); x.fillText("Baño gratis", W / 2, 1000); x.font = F(900, 132); x.fillText("Canjeado", W / 2, 1160); return;
  }
  x.fillStyle = NAV2; x.beginPath(); x.roundRect(40, 506, W - 80, 356, 46); x.fill(); x.fillStyle = VRD; x.textAlign = "center"; ajustar(x, "900 puntos", 900, 138, W - 150); x.fillText(`${e.n * 100} puntos`, W / 2, 606);
  for (let i = 0; i < 9; i++) { x.fillStyle = i < e.n ? VRD : "#2c4268"; huella(x, 104 + i * 81.5, 760, 0.52); }
  x.fillStyle = "#ffffff"; x.strokeStyle = NAV2; x.lineWidth = 7; x.beginPath(); x.roundRect(40, 896, W - 80, 196, 40); x.fill(); x.stroke(); x.fillStyle = NAV3; x.font = F(800, 58); x.fillText("Premio", W / 2, 946); x.fillStyle = NAV; x.font = F(900, 100); x.fillText("baño gratis", W / 2, 1034);
  boton(x, BOT.x, BOT.y, BOT.w, BOT.h, "Canjear", { px: 126, apretado: e.toque });
}
// la tablet: quién vuelve. e = { m: se ve la fila de Mora, a: aviso enviado, t: el total }
function dibujarVuelve(x, W, H, e) {
  cabGrande(x, W, "Quién vuelve", AV_VET, "y cada cuánto");
  const fila2 = (y, h, f, n, sub, col, fondo, borde) => { x.fillStyle = fondo; x.strokeStyle = borde; x.lineWidth = 8; x.beginPath(); x.roundRect(30, y, W - 60, h, 36); x.fill(); x.stroke(); avatar(x, f, 140, y + 118, 84); x.fillStyle = NAV; x.textAlign = "left"; x.font = F(900, 96); x.fillText(n, 256, y + 78); x.fillStyle = col; ajustar(x, sub, 900, 64, W - 60 - 258); x.fillText(sub, 258, y + 172); };
  fila2(232, 236, FOTO.coco, "Coco", "cada 5 semanas", "#2d7a07", "#ffffff", NAV2); okCirc(x, W - 112, 310, 50);
  fila2(500, 372, FOTO.mora, "Mora", "no viene hace 3 meses", e.a ? NAV3 : "#a8483d", e.a ? "#e4f7d6" : "#fbeae6", e.a ? VERD : ROJ);
  if (e.a) { x.fillStyle = VRD; x.strokeStyle = NAV; x.lineWidth = 7; x.beginPath(); x.roundRect(62, 736, W - 124, 112, 56); x.fill(); x.stroke(); x.fillStyle = NAV; x.textAlign = "left"; x.font = F(900, 70); x.fillText("Aviso enviado", 116, 795); tilde(x, W - 142, 793, 62, NAV, 17); }
  else { x.fillStyle = "#efd2cb"; x.beginPath(); x.roundRect(62, 736, W - 124, 112, 56); x.fill(); x.fillStyle = "#a8483d"; x.textAlign = "center"; x.font = F(900, 62); x.fillText("Aviso: saliendo", W / 2, 795); }
  x.fillStyle = NAV2; x.beginPath(); x.roundRect(30, 906, W - 60, 290, 40); x.fill(); x.textAlign = "left"; x.fillStyle = CRM; x.font = F(900, 68); x.fillText("Dejaron de venir", 70, 984); x.textAlign = "right"; x.font = F(900, 92); x.fillText("12", W - 80, 984);
  x.textAlign = "left"; x.fillStyle = e.t ? VRD : "#9fb0cc"; x.font = F(900, 53); x.fillText("Avisos de este mes", 70, 1112); x.textAlign = "right"; x.font = F(900, 92); x.fillText(e.t ? "12" : "11", e.t ? W - 160 : W - 80, 1112); if (e.t) okCirc(x, W - 106, 1110, 44);
}
// el celular de Graciela. e = { n: renglones a la vista }
function dibujarChat(x, W, H, e) {
  cabChat(x, W, H, "Veterinaria Inés", null, AV_VET);
  const px = 98, ls = ["Hola, Graciela.", "Extrañamos", "a Mora.", "Tiene 300 puntos", "esperándola."], h = 340 + ls.length * px * 1.26 + 60;
  x.fillStyle = NAV2; x.strokeStyle = NAV; x.lineWidth = 6; x.beginPath(); x.roundRect(28, 236, W - 56, h + 40, [10, 44, 44, 44]); x.fill(); x.stroke(); foto(x, FOTO.moraG, 60, 270, W - 120, 350, 30);
  x.textAlign = "left"; x.textBaseline = "middle"; ls.forEach((l, i) => { const v = i === 3; x.fillStyle = v ? VRD : CRM; ajustar(x, l, v || i === 0 ? 900 : 800, px, W - 130); x.fillText(l, 64, 688 + px * 0.5 + i * px * 1.26); });
}
const INS_W = inserto([0x16243d, 0x1f3254, 0x1f3254], UW, UH, 1020, 36, { camara: true, funda: 0x365f28 });
const INS_T = inserto([0x0b1220, 0x1f3254, 0x1f3254], TW, TH, 960, 46, { funda: 0x0b1220 });
const INS_G = inserto([0x365f28, 0x2c4f20, 0x2c4f20], UW, UH, 960, 36, { camara: true, funda: 0x16243d });
const INSERTOS = [INS_W, INS_T, INS_G];
FOTO.moraG = fotoRT(740, 350, (esc) => { ponerPerro(mora, { sentado: 1, cola: 0.6, orejas: 0.8, jadeo: 0.5, cejas: 0.4, cabeza: { giro: -0.1, asiente: 0, ladea: 0.12 }, t: 0.3 }); return prestar(esc, mora.raiz, V3(0, 0, 0), 0); }, [0, 0.48, 0.92], [0, 0.4, 0], 0xcfeebc, 28);
let cW = "", cT = "", cG = "", cP = "", cM = "", cK = "";
function upd(tex, W, H, f, e, prev) { const k = JSON.stringify(e); if (k === prev) return prev; f(tex.userData.x, W, H, e); tex.needsUpdate = true; return k; }
function dibujarInterfaz(t) {
  const pa = planoActual;
  if (pa === "Q1i") cW = upd(INS_W.tex, UW, UH, dibujarPuntos, { ok: false, toque: 0, n: Math.min(9, Math.max(1, Math.floor((t - T.q1i - 0.05) / 0.055))) }, cW);
  if (pa === "Q2p") cW = upd(INS_W.tex, UW, UH, dibujarPuntos, t >= T.canje ? { ok: true, n: 9 } : { ok: false, toque: 1, n: 9 }, cW);
  if (pa === "Q3t") cT = upd(INS_T.tex, TW, TH, dibujarVuelve, { a: t >= T.avi, t: t >= T.tot }, cT);
  if (pa === "Q4") cG = upd(INS_G.tex, UW, UH, dibujarChat, {}, cG);
  cP = upd(pantW, UW, UH, dibujarPuntos, t >= T.nariz && t < P2 + 999 ? (t >= T.canje ? { ok: true } : { ok: false, toque: 1, n: 9 }) : { ok: false, toque: 0, n: 9 }, cP);
  cM = upd(pantT, TW, TH, dibujarVuelve, { a: t >= T.avi, t: t >= T.tot }, cM);
  { const n = pa === "P4s" ? T.tac.filter((a) => t >= a).length : t >= T.p4s ? 9 : 0; cK = upd(cartonT, KW, KH, dibujarCarton, { n }, cK); }
}
// =====================================================================================================
// LAS TARJETAS (globos, chips, rótulos)
// =====================================================================================================
const nam = () => crearTarjeta(470, 210, (x, w, h) => { x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 146); x.fillText("¡ÑAM!", w / 2, h / 2 + 10); }, { fondo: "#5ce611" });
const GL = {
  hora: chip("Martes, 10:15.", 54), hora2: chip("Martes, 10:15.", 62),
  g1: crearGlobo(["El décimo es", "[gratis,] ¿no?"], 62), g1b: crearGlobo(["El décimo es", "[gratis,] ¿no?"], 66), b2: crearGlobo(["¿Y la [tarjeta?]"], 70), b2b: crearGlobo(["¿Y la [tarjeta?]"], 70),
  g3: crearGlobo(["Se la [comió.]"], 76), b4: crearGlobo(["[¿Quién?]"], 104), b4b: crearGlobo(["[¿Quién?]"], 104),
  b5: crearGlobo(["Acá queda [uno.]"], 78), eti: crearRotulo([["1 sello", "#5ce611", 78]], 60), g6: crearGlobo(["Tenía [nueve.]"], 78),
  i7: crearGlobo(["Está [perfecto.]"], 76), i8: crearGlobo(["Los otros ocho,", "[mañana.]"], 74), i8a: crearGlobo(["Los otros ocho,"], 74),
  i9a: crearGlobo(["¿Y [Mora?]"], 84), i9b: crearGlobo(["¿Hace cuánto", "no [viene?]"], 76), i9a2: crearGlobo(["¿Y [Mora?]"], 84), i9b2: crearGlobo(["¿Hace cuánto", "no [viene?]"], 76),
  b10: crearGlobo(["La tarjeta", "[no dice.]"], 76),
  plata: crearTarjeta(920, 480, () => {}, { fondo: "#16243d", borde: C.cr }), plata1: crearTarjeta(920, 156, () => {}, { fondo: "#16243d", borde: C.cr }), plata2: crearTarjeta(920, 250, () => {}, { fondo: "#16243d", borde: C.cr }),
  b11: crearGlobo(["Te hago [otra.]"], 78), nam: nam(), g12: crearGlobo(["[¿Vieron?]"], 92),
  g14: crearGlobo(["Esta no se la [come.]"], 64), rq1: crearRotulo([["Suma con cada baño,", "#5ce611", 62], ["en el celular", "#5ce611", 62]], 58),
  gr17: crearGlobo(["¿Quién extraña", "a [Mora?]"], 72), rq4: crearTarjeta(900, 440, () => {}, { fondo: "#16243d", borde: VRD }),
  g18: crearGlobo(["¿Y si se come", "el [celular?]"], 72), i19: crearGlobo(["Los puntos", "[quedan.]"], 76), i20: crearGlobo(["El celular,", "[mañana.]"], 74), i20a: crearGlobo(["El celular,"], 74),
};
// los rótulos que entran por renglón. [texto, px, y, color]
const REN_P = [["Dejaron de venir: 12", 74, 78, "#efeee5"], ["× $ 950 el baño", 68, 176, ROJO_T], ["= $ 11.400", 168, 340, ROJO_T]];
const REN_V = (n) => [["Volvieron este mes:", 62, 74, "#efeee5"], [`${n} de 12`, 158, 208, "#5ce611"], [n === 7 ? "7 × $ 950 = $ 6.650" : "6 × $ 950 = $ 5.700", 74, 362, "#5ce611"]];
function renglonesEn(g, lista, clave) { if (g.userData.clave === clave) return; g.userData.clave = clave; redibujar(g, (x, W) => { x.textAlign = "center"; x.textBaseline = "middle"; for (const [t, px, y, c] of lista) { ajustar(x, t, 900, px, W - 60); x.fillStyle = c; x.fillText(t, W / 2, y); } }); }
