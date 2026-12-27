// =====================================================================================================
// LA INTERFAZ: la indicación en la tablet (Q1t), el recordatorio de la toma en el celular (Q2, Q2p), los tratamientos de hoy (Q3). Chat genérico, sin colores ni logo de ninguna app.
// =====================================================================================================
const UW = 860, UH = 1400, TW = 900, TH = 1230;
function boton(x, X, Y, w, h, txt, { apretado = 0, px = 60, fondo = VRD, tinta = NAV } = {}) {
  x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(X + 6, Y + 10, w, h, h / 2); x.fill();
  const dy = 8 * apretado; x.fillStyle = fondo; x.strokeStyle = NAV; x.lineWidth = 8; x.beginPath(); x.roundRect(X, Y + dy, w, h, h / 2); x.fill(); x.stroke();
  x.fillStyle = tinta; x.font = F(900, px); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, X + w / 2, Y + h / 2 + 6 + dy);
}
function cabGrande(x, W, titulo, av, sub = null) { x.fillStyle = CRM; x.fillRect(0, 0, W, 3000); x.fillStyle = NAV2; x.fillRect(0, 0, W, 186); x.fillStyle = VRD; x.fillRect(0, 186, W, 10); avatar(x, av, 100, 93, 62); x.fillStyle = CRM; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, titulo, 900, 68, W - 214); x.fillText(titulo, 184, sub ? 68 : 96); if (sub) { ajustar(x, sub, 900, 68, W - 214); x.fillText(sub, 184, 136); } }
const pastDib = (x, cx, cy, r) => { x.fillStyle = "#0b1220"; x.beginPath(); x.arc(cx + 4, cy + 6, r, 0, 7); x.fill(); x.fillStyle = PASC; x.strokeStyle = NAV; x.lineWidth = Math.max(5, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.stroke(); x.strokeStyle = PASO; x.lineWidth = r * 0.16; x.lineCap = "butt"; x.beginPath(); x.moveTo(cx - r * 0.62, cy + r * 0.62); x.lineTo(cx + r * 0.62, cy - r * 0.62); x.stroke(); };
const PASC = "#" + pasCol[0].toString(16).padStart(6, "0"), PASO = "#" + pasCol[1].toString(16).padStart(6, "0");
const texC = (x, txt, X, y, px, col, ancho, peso = 900) => { x.fillStyle = col; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, txt, peso, px, ancho); x.fillText(txt, X, y); };
const texI = (x, txt, X, y, px, col, ancho, peso = 900) => { x.fillStyle = col; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, txt, peso, px, ancho); x.fillText(txt, X, y); };
// Q1t · la tablet de Inés. e = { ap: aprieta "Cerrar consulta", ok: la indicación salió }
function dibujarIndica(x, W, H, e) {
  cabGrande(x, W, "Indicación", AV_VET);
  avatar(x, FOTO.coco, 136, 322, 92); texI(x, "Coco", 262, 296, 118, NAV, 400); texI(x, "Cargado por: Dra. Inés", 264, 382, 52, NAV3, W - 300, 800);
  x.fillStyle = NAV2; x.beginPath(); x.roundRect(34, 446, W - 68, 356, 44); x.fill(); pastDib(x, 156, 562, 74); texI(x, "1 pastilla", 262, 526, 126, VRD, W - 320); texI(x, "entera", 262, 652, 126, VRD, W - 320); texC(x, "cada 12 horas · con comida", W / 2, 752, 62, CRM, W - 120, 800);
  x.fillStyle = "#ffffff"; x.strokeStyle = NAV2; x.lineWidth = 7; for (const [X, t] of [[34, "7 días"], [W / 2 + 10, "14 tomas"]]) { x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(X, 834, W / 2 - 44, 134, 34); x.fill(); x.stroke(); texC(x, t, X + (W / 2 - 44) / 2, 903, 80, NAV, W / 2 - 90); }
  if (!e.ok) return boton(x, 34, 1002, W - 74, 178, "Cerrar consulta", { px: 92, apretado: e.ap });
  x.fillStyle = VRD; x.strokeStyle = NAV; x.lineWidth = 8; x.beginPath(); x.roundRect(34, 998, W - 68, 206, 44); x.fill(); x.stroke(); texI(x, "Indicación enviada", 74, 1058, 72, NAV, W - 260); texI(x, "a Gerardo", 74, 1142, 72, NAV, W - 260); x.fillStyle = NAV; x.beginPath(); x.arc(W - 122, 1101, 66, 0, 7); x.fill(); tilde(x, W - 121, 1103, 66, VRD, 18);
}
// Q2 y Q2p · el recordatorio en el celular de Gerardo. e = { ap: aprieta "La escupió", ok: ya contestó }
function dibujarToma(x, W, H, e) {
  cabGrande(x, W, "Veterinaria Inés", AV_VET);
  avatar(x, FOTO.coco, 150, 336, 104); texI(x, "Coco", 290, 292, 124, NAV, 500); texI(x, "Toma 1 de 14", 292, 396, 78, NAV3, W - 330);
  if (!e.ok) {
    x.fillStyle = NAV2; x.beginPath(); x.roundRect(34, 462, W - 68, 372, 46); x.fill(); pastDib(x, 150, 582, 78); texI(x, "1 pastilla", 262, 542, 118, VRD, W - 310); texI(x, "entera, ahora,", 262, 656, 86, VRD, W - 310); texI(x, "con comida.", 262, 760, 86, VRD, W - 310); texC(x, "Fijate que la trague.", W / 2, 892, 78, NAV, W - 80);
    boton(x, 34, 950, W - 74, 190, "La tomó", { px: 112 }); boton(x, 34, 1172, W - 74, 190, "La escupió", { px: 116, fondo: e.ap ? "#e9b9b0" : CRM, apretado: e.ap }); return;
  }
  x.fillStyle = ROJ; x.strokeStyle = NAV; x.lineWidth = 8; x.beginPath(); x.roundRect(34, 484, W - 68, 160, 80); x.fill(); x.stroke(); texC(x, "La escupió", W / 2, 568, 100, "#ffffff", W - 160);
  x.fillStyle = NAV2; x.beginPath(); x.roundRect(34, 690, W - 68, 640, 50); x.fill(); texC(x, "Le avisamos", W / 2, 776, 110, VRD, W - 120); texC(x, "a la Dra. Inés.", W / 2, 896, 110, VRD, W - 120);
  x.fillStyle = "#35507e"; x.fillRect(90, 974, W - 180, 7); texC(x, "No le des otra:", W / 2, 1056, 92, CRM, W - 120); texC(x, "ella te dice", W / 2, 1160, 92, CRM, W - 120); texC(x, "cómo seguir.", W / 2, 1262, 92, CRM, W - 120);
}
// Q3 · los tratamientos de hoy
function dibujarPanel(x, W, H, e) {
  cabGrande(x, W, "Tratamientos", AV_VET, "de hoy");
  const fila3 = (y, h, f, n, sub, chipT, fondo, borde, cf, ct, ok) => { x.fillStyle = fondo; x.strokeStyle = borde; x.lineWidth = 9; x.beginPath(); x.roundRect(28, y, W - 56, h, 38); x.fill(); x.stroke(); avatar(x, f, 134, y + 92, 72); texI(x, n, 230, y + 62, 84, NAV, 420); texI(x, sub, 230, y + 138, 68, NAV3, W - 268, 800);
    x.fillStyle = cf; x.beginPath(); x.roundRect(58, y + 184, W - 116, h - 212, (h - 212) / 2); x.fill(); const cy = y + 184 + (h - 212) / 2; texC(x, chipT, ok ? W / 2 - 40 : W / 2, cy + 3, h > 330 ? 100 : 74, ct, W - 190); if (ok) tilde(x, W - 180, cy, 62, NAV, 17); };
  fila3(222, 356, FOTO.coco, "Coco", "toma 1 de 14", "La escupió", "#fbeae6", ROJ, ROJ, "#ffffff");
  fila3(600, 296, FOTO.mora, "Mora", "toma 3 de 10", "La tomó", "#ffffff", NAV2, VRD, NAV, true);
  fila3(918, 296, FOTO.negro, "Negro", "sin respuesta", "Para llamar", "#ffffff", NAV2, NAV2, CRM);
}
const INS_I = inserto([0x365f28, 0x2c4f20, 0x2c4f20], TW, TH, 960, 46, { funda: 0x0b1220 });
const INS_W = inserto([0x16243d, 0x1f3254, 0x1f3254], UW, UH, 960, 36, { camara: true, funda: 0x5ce611 });
const INS_T = inserto([0x0b1220, 0x1f3254, 0x1f3254], TW, TH, 960, 46, { funda: 0x35507e });
const INSERTOS = [INS_I, INS_W, INS_T];
let cI = "", cW = "", cT = "", cP = "", cM = "", cB = "";
function upd(tex, W, H, f, e, prev) { const k = JSON.stringify(e); if (k === prev) return prev; f(tex.userData.x, W, H, e); tex.needsUpdate = true; return k; }
function dibujarInterfaz(t) {
  const pa = planoActual, q = (a) => Math.round(sg(t, a - 0.08, a) * 4) / 4;
  if (pa === "Q1t") cI = upd(INS_I.tex, TW, TH, dibujarIndica, { ap: q(T.cierra), ok: t >= T.env }, cI);
  if (pa === "Q2" || pa === "Q2p") cW = upd(INS_W.tex, UW, UH, dibujarToma, { ap: pa === "Q2p" ? q(T.toca) : 0, ok: t >= T.avisa }, cW);
  if (pa === "Q3") cT = upd(INS_T.tex, TW, TH, dibujarPanel, { a: 1 }, cT);
  cM = upd(pantT, TW, TH, dibujarIndica, { ap: 0, ok: t >= T.env }, cM);
  if (t < P2) cP = upd(pantW, UW, UH, (x, W, H) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, W, H); avatar(x, AV_VET, W / 2, 480, 230); texC(x, "Veterinaria", W / 2, 850, 130, CRM, W - 60); texC(x, "Inés", W / 2, 1000, 130, CRM, W - 60); }, { ll: 1 }, cP); else cP = upd(pantW, UW, UH, dibujarToma, { ap: 0, ok: false }, cP);
  const g = pa === "P4b" ? t >= T.bal : t < P2 && t >= T.bal, b = g ? "6,4 kg" : "6,0 kg"; if (cB !== b) { dibujarBal(b, g); cB = b; }
}
// =====================================================================================================
// LAS TARJETAS (globos, chips, rótulos)
// =====================================================================================================
const AV_TEL = (() => { const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d"); x.fillStyle = VRD; x.fillRect(0, 0, 256, 256); x.translate(128, 128); x.rotate(-0.6); x.strokeStyle = NAV; x.lineWidth = 40; x.lineCap = "round"; x.beginPath(); x.arc(0, -58, 92, 0.75, Math.PI - 0.75); x.stroke(); for (const s of [-1, 1]) { x.fillStyle = NAV; x.beginPath(); x.roundRect(s * 68 - 27, -22, 54, 62, 16); x.fill(); } return c; })();
const VETT = { cv: AV_TEL, nombre: "Veterinaria Inés" };
const mensaje = (txt) => { const med = document.createElement("canvas").getContext("2d"); med.font = F(800, 56); const W = Math.round(med.measureText(txt).width + 160); return crearTarjeta(W, 112, (x, w, h) => { x.fillStyle = VERD; x.beginPath(); x.arc(58, h / 2, 34, 0, 7); x.fill(); x.fillStyle = CRM; huella(x, 58, h / 2 + 2, 0.36); texI(x, txt, 112, h / 2 + 3, 56, NAV, w - 120, 800); }, { fondo: "#ffffff" }); };
const onom = (txt) => crearTarjeta(txt.length * 58 + 60, 128, (x, w, h) => texC(x, txt, w / 2, h / 2 + 2, 92, NAV, w - 20), { fondo: "#efeee5" });
const roj = (h) => crearTarjeta(940, h, () => {}, { fondo: "#16243d", borde: C.red });
const GL = {
  h1: chip("Lunes, 19:00. Primera pastilla.", 52), h1c: chip("Lunes, 19:00.", 62), hj: chip("Jueves, 19:00.", 62), hs: chip("El lunes siguiente, 10:00.", 58), hc: chip("Lunes, 18:00. La consulta.", 58),
  i1: crearGlobo(["¿Tomó la [pastilla?]"], 66, { cab: VETT }), g2: crearGlobo(["El jamón, [sí.]"], 92), g2b: crearGlobo(["El jamón, [sí.]"], 104), g4: crearGlobo(["[¡La tomó!]"], 92), g4c: crearGlobo(["[¡La tomó!]"], 92),
  tac: onom("tac"), tic: onom("tic"), tic2: onom("tic"),
  m1: mensaje("¿Era media o una?"), m2: mensaje("¿Con comida o sin?"), m3: mensaje("¿Cada cuánto era?"), b5: crearGlobo(["¿Media o una [qué?]"], 72), rp3: crearRotulo([["Este mes:", "#efeee5", 60], ["40 llamadas", ROJO_T, 112], ["por pastillas", ROJO_T, 72]], 60),
  i6a: crearGlobo(["La pata, [igual.]"], 76), i6b: crearGlobo(["Coco, [no.]"], 92), i7: crearGlobo(["¿Las tomó [todas?]"], 74), g8: crearGlobo(["[¡Todas!]"], 104), i9: crearGlobo(["Esa es la [de hoy.]"], 76), g10: crearGlobo(["El queso, [sí.]"], 84),
  plata1: roj(150), plata2: roj(312), plata: roj(622),
  g12: crearGlobo(["¿Y si la [escupe?]"], 74), i13: crearGlobo(["Yo me [entero.]"], 84),
  i15a: crearGlobo(["Tres [bolitas.]"], 84), i15b: crearGlobo(["En la [del medio.]"], 68, { cab: VETT }), rq3: crearRotulo([["La Dra. Inés decide cómo seguir", "#5ce611", 54]], 52),
  cont: crearTarjeta(860, 210, () => {}, { fondo: "#5ce611" }),
  i16: crearGlobo(["La pata, [perfecta.]"], 74), rq4: crearTarjeta(940, 244, () => {}, { fondo: "#16243d", borde: VRD }),
  b17: crearGlobo(["¿Y este [pan?]"], 84), i18: crearGlobo(["¿Se lo [comió?]"], 84),
};
// los rótulos que entran por renglón. [texto, px, y, color]
const REN_P = [["Pastillas: 14 · Tomó: 0", 74, 76, "#efeee5"], ["9 consultas repetidas", 66, 184, ROJO_T], ["este mes, sin cobrar", 66, 262, ROJO_T], ["9 × $ 1.500 =", 80, 378, "#efeee5"], ["$ 13.500", 176, 512, ROJO_T]];
const REN_N = [1, 3, 5];
function renglonesEn(g, lista, clave, extra = null) { if (g.userData.clave === clave) return; g.userData.clave = clave; redibujar(g, (x, W) => { for (const [t, px, y, c] of lista) texC(x, t, W / 2, y, px, c, W - 60); if (extra) extra(x, W); }); }
const flecha = (x, W) => { x.strokeStyle = VRD; x.lineWidth = 22; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(W / 2 - 60, 162); x.lineTo(W / 2 + 56, 162); x.moveTo(W / 2 + 20, 126); x.lineTo(W / 2 + 58, 162); x.lineTo(W / 2 + 20, 198); x.stroke(); };
const contador = (n) => { if (GL.cont.userData.clave === n) return; GL.cont.userData.clave = n; redibujar(GL.cont, (x, W, H) => { texI(x, `Toma ${n} de 14`, 46, H / 2 + 4, 104, NAV, W - 254); x.fillStyle = NAV; x.beginPath(); x.arc(W - 106, H / 2, 68, 0, 7); x.fill(); tilde(x, W - 105, H / 2 + 2, 68, VRD, 19); }); };
