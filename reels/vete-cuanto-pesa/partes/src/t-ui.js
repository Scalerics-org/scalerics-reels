// =====================================================================================================
// LA INTERFAZ: la tablet de Inés (Q1t la pregunta "¿Seguro?", Q1u guardado), la ficha en el mostrador (Q2f), el WhatsApp de Walter (Q3).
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
// LA CUENTA: total − persona = animal, con quién es cada número abajo. Una sola función: la tarjeta de las cinco cuentas y la tablet.
// c = { a, b, r, quien, bicho, ok, n: cuántas partes se ven (1 total, 2 persona, 3 resultado), k: pop del resultado }
function cuentaEn(x, W, y, c, { tinta = NAV, k = 1, ancho = W - 44 } = {}) {
  const pa = 142 * k, pr = 186 * k, pk = 84 * k, ps = 54 * k, et = 52 * k, yb = y + 122 * k, med = (t, p) => { x.font = F(900, p); return x.measureText(t).width; };
  const wa = Math.max(med(c.a, pa), med("los dos", et)), wb = Math.max(med(c.b, pa), med(c.quien, et)), wr = med(c.r, pr) + med("kg", pk) + 14 * k, box = wr + 62 * k + (c.ok ? 118 * k : 0), op = med("−", pa * 0.8), g = 20 * k;
  let tot = wa + g + op + g + wb + g + op + 2 * g + box, z = Math.min(1, ancho / tot); x.save(); x.translate(W / 2, 0); x.scale(z, 1); let X = -tot / 2;
  const t = (s, cx, yy, p, col) => { x.fillStyle = col; x.font = F(900, p); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(s, cx, yy); };
  t(c.a, X + wa / 2, y, pa, tinta); t("los dos", X + wa / 2, yb, et, tinta); X += wa + g;
  if (c.n >= 2) { t("−", X + op / 2, y, pa * 0.8, tinta); t(c.b, X + op + g + wb / 2, y, pa, tinta); t(c.quien, X + op + g + wb / 2, yb, et, tinta); } X += op + g + wb + g;
  if (c.n >= 3) { t("=", X + op / 2, y, pa * 0.8, tinta); X += op + 2 * g; x.save(); x.translate(X + box / 2, y - 2); x.scale(c.k ?? 1, c.k ?? 1); x.fillStyle = c.ok ? VRD : AMB; x.strokeStyle = NAV; x.lineWidth = 8 * k; x.beginPath(); x.roundRect(-box / 2, -100 * k, box, 190 * k, 30 * k); x.fill(); x.stroke();
    x.textAlign = "left"; x.fillStyle = NAV; x.font = F(900, pr); x.fillText(c.r, -box / 2 + 31 * k, 4 * k); const wn = x.measureText(c.r).width; x.font = F(900, pk); x.fillText("kg", -box / 2 + 45 * k + wn, 34 * k); if (c.ok) tilde(x, box / 2 - 76 * k, 0, 80 * k, NAV, 20 * k); x.restore(); t(c.bicho, X + box / 2, yb + 6 * k, et, tinta); }
  x.restore();
}
// Q1t · e = { n, seg: "¿Seguro?" }
function dibujarPesada(x, W, H, e) {
  cabGrande(x, W, "Coco", FOTO.coco, "peso de hoy");
  panel(x, 30, 252, W - 60, 332, "#ffffff", NAV2); cuentaEn(x, W, 386, { a: "95", b: "80", r: "15", quien: "Gerardo", bicho: "Coco", n: e.n }, { k: 0.92, ancho: W - 110 });
  panel(x, 30, 624, W - 60, 214, NAV2); texC(x, "La última vez:", W / 2, 686, 68, "#cfeebc", W - 120, 800); texC(x, "5,9 kg", W / 2, 776, 104, CRM, W - 120);
  if (!(e.seg > 0)) panel(x, 30, 888, W - 60, 352, "#dfdccd", "#c9c6b6", 6, 60);
  if (e.seg > 0) { x.save(); x.translate(W / 2, 1066); x.scale(e.seg, e.seg); x.fillStyle = "#050a14"; x.beginPath(); x.roundRect(-W / 2 + 42, -164, W - 60, 352, 60); x.fill(); panel(x, -W / 2 + 30, -178, W - 60, 352, AMB, NAV, 12, 60); texC(x, "¿Seguro?", 0, 4, 184, NAV, W - 110); x.restore(); }
}
// Q1u · e = { ok }
function dibujarGuardado(x, W, H, e) {
  cabGrande(x, W, "Coco", FOTO.coco, "peso de hoy");
  panel(x, 30, 252, W - 60, 332, "#ffffff", NAV2); cuentaEn(x, W, 386, { a: "95", b: "89", r: "6", quien: "Gerardo", bicho: "Coco", n: 3, ok: true }, { k: 0.92, ancho: W - 110 });
  panel(x, 30, 624, W - 60, 366, NAV2); texC(x, "Coco pesa", W / 2, 700, 78, "#cfeebc", W - 120, 800); texC(x, "6,0 kg", W / 2, 856, 232, VRD, W - 100);
  if (!(e.ok > 0)) panel(x, 30, 1034, W - 60, 212, "#dfdccd", "#c9c6b6", 6, 60);
  if (e.ok > 0) { x.save(); x.translate(W / 2, 1140); x.scale(e.ok, e.ok); panel(x, -W / 2 + 30, -106, W - 60, 212, VRD, NAV, 10, 60); texC(x, "Guardado hoy", -62, 4, 100, NAV, W - 260); tilde(x, W / 2 - 126, 0, 92, NAV, 24); x.restore(); }
}
// Q2f · la ficha en el mostrador
function dibujarFicha(x, W, H) {
  cabGrande(x, W, "Coco", FOTO.coco, "de Gerardo");
  panel(x, 30, 252, W - 60, 352, "#ffffff", NAV2); texC(x, "Último peso", W / 2, 320, 78, NAV3, W - 100, 800); texC(x, "6,0 kg", W / 2, 432, 156, NAV, W - 100); texC(x, "hace 1 mes", W / 2 - 40, 548, 66, NAV3, W - 200, 800); tilde(x, W / 2 + 200, 546, 54, VERD, 15);
  x.fillStyle = "#050a14"; x.beginPath(); x.roundRect(42, 658, W - 60, 420, 56); x.fill(); panel(x, 30, 644, W - 60, 420, VRD, NAV, 12, 56); texC(x, "Su caja:", W / 2, 734, 104, NAV, W - 120); texC(x, "hasta 10 kg", W / 2, 908, 156, NAV, W - 110);
  texC(x, "Cargado por la Dra. Inés", W / 2, 1182, 64, NAV2, W - 80, 800);
}
// Q3 · el celular de Walter. e = { ap, ok }
function dibujarAviso(x, W, H, e) {
  cabGrande(x, W, "Veterinaria Inés", AV_VET); x.fillStyle = BG_CHAT; x.fillRect(0, 216, W, H);
  x.fillStyle = "#ffffff"; x.strokeStyle = NAV2; x.lineWidth = 6; x.beginPath(); x.roundRect(26, 250, W - 74, 748, [10, 44, 44, 44]); x.fill(); x.stroke();
  let y = 324; const r = (t, px, peso, col = NAV) => { texI(x, t, 64, y, px, col, W - 150, peso); };
  r("Hola, Walter.", 72, 800); y += 92; r("Vas a precisar", 72, 700); y += 88; r("la pipeta de Simón.", 72, 700); y += 118; r("Su último peso es", 72, 700); y += 104;
  x.fillStyle = AMB; x.beginPath(); x.roundRect(50, y - 54, W - 130, 108, 22); x.fill(); r("de hace 14 meses.", 78, 900); y += 122; r("Pasá por la balanza.", 74, 900);
  if (!e.ok) boton(x, 40, 1072, W - 86, 216, "Paso hoy", { px: 118, apretado: e.ap });
  else { panel(x, 40, 1072, W - 80, 216, VRD, NAV, 8, 60); texC(x, "¡Te esperamos!", W / 2 - 50, 1184, 96, NAV, W - 270); tilde(x, W - 122, 1178, 74, NAV, 20); }
}
const INS_I = inserto([0x365f28, 0x2c4f20, 0x2c4f20], TW, TH, 960, 46, { funda: 0x0b1220 });
const INS_W = inserto([0x16243d, 0x1f3254, 0x1f3254], UW, UH, 960, 36, { camara: true, funda: 0x5ce611 });
const INS_T = inserto([0x16243d, 0x1f3254, 0x1f3254], TW, TH, 960, 46, { funda: 0x0b1220 });
const INSERTOS = [INS_I, INS_W, INS_T];
let cI = "", cW = "", cT = "", cM = "";
function upd(tex, W, H, f, e, prev) { const k = f.name + JSON.stringify(e); if (k === prev) return prev; f(tex.userData.x, W, H, e); tex.needsUpdate = true; return k; }
const popE = (t, a) => (t < a ? 0 : r2(0.7 + 0.3 * bk(sg(t, a, a + 0.2))));
function dibujarInterfaz(t) {
  const pa = planoActual, q = (a) => Math.round(sg(t, a - 0.08, a) * 4) / 4;
  if (pa === "Q1t") cI = upd(INS_I.tex, TW, TH, dibujarPesada, { n: 3, seg: popE(t, T.seg) }, cI);
  if (pa === "Q1u") cI = upd(INS_I.tex, TW, TH, dibujarGuardado, { ok: popE(t, T.guarda) }, cI);
  if (pa === "Q2f") cT = upd(INS_T.tex, TW, TH, dibujarFicha, {}, cT);
  if (pa === "Q3") cW = upd(INS_W.tex, UW, UH, dibujarAviso, { ap: q(T.toca), ok: t >= T.toca + 0.12 }, cW);
  pantT.userData.x.save(); pantT.userData.x.scale(1, 1230 / TH);
  if (pa === "Q1m") cM = upd(pantT, TW, TH, dibujarPesada, { n: 3, seg: 1 }, cM); else if (t >= T.q1b && t < T.q2) cM = upd(pantT, TW, TH, dibujarGuardado, { ok: 1 }, cM); else if (t >= T.q2 && t < T.q3) cM = upd(pantT, TW, TH, dibujarFicha, {}, cM);
  pantT.userData.x.restore();
}
// =====================================================================================================
// LAS TARJETAS (globos, chips, rótulos)
// =====================================================================================================
const roj = (h) => crearTarjeta(940, h, () => {}, { fondo: "#16243d", borde: C.red });
const cuentaT = () => crearTarjeta(980, 262, () => {}, { fondo: "#efeee5" });
const CUENTAS = { g: { a: "95", b: "80", r: "15", quien: "Gerardo", bicho: "Coco" }, g2: { a: "95", b: "89", r: "6", quien: "Gerardo", bicho: "Coco", ok: true }, b: { a: "85", b: "70", r: "15", quien: "Bruno", bicho: "Coco" }, w: { a: "127", b: "80", r: "47", quien: "Walter", bicho: "Simón" }, w2: { a: "127", b: "89", r: "38", quien: "Walter", bicho: "Simón", ok: true } };
const GL = {
  h1: chip("Coco no se queda quieto.", 60), h2: chip("Un mes después.", 66), h2b: chip("Un mes después.", 66),
  i1: crearGlobo(["¿Y vos cuánto [pesás?]"], 72), g2: crearGlobo(["[Ochenta.]"], 100), i3a: crearGlobo(["¿Quince?"], 104), i3b: crearGlobo(["¿Quince? [¿Coco?]"], 80), g4: crearGlobo(["Es el [pelo.]"], 96), g5: crearGlobo(["Ochenta [y nueve.]"], 84), i6: crearGlobo(["Bajaste [nueve kilos,]", "Coco."], 72),
  g7: crearGlobo(["La pipeta de [Coco.]"], 70), b8: crearGlobo(["¿Cuánto [pesaba?]"], 76), g9a: crearGlobo(["¿Yo?"], 110), g9b: crearGlobo(["Ah… [Quince.]"], 100),
  plata1: roj(150), plata2: roj(312), plata: roj(520),
  b10: crearGlobo(["[Setenta.]"], 100), i12: crearGlobo(["No te [cree.]"], 96), g13: crearGlobo(["¿Lo mío [también] queda?"], 64), i14: crearGlobo(["Solo [Coco.]"], 88), b15: crearGlobo(["Seis kilos. [Esta.]"], 76),
  rq2: crearTarjeta(940, 232, () => {}, { fondo: "#16243d", borde: 0x5ce611 }),
  w16: crearGlobo(["Solo, [no sube.]"], 80), w17: crearGlobo(["[Ochenta.]"], 100), g18: crearGlobo(["Sumale [nueve.]"], 96), rq4: crearRotulo([["Simón · 38,0 kg", "#efeee5", 80], ["Guardado hoy ✓", "#5ce611", 72]], 60),
  cta: cuentaT(),
};
// los rótulos que entran por renglón. [texto, px, y, color]
const REN_P = [["Nadie anotó el peso.", 76, 78, "#efeee5"], ["Este mes: 6 cajas abiertas,", 62, 182, ROJO_T], ["sin usar", 62, 256, ROJO_T], ["6 × $ 900 =", 72, 352, "#efeee5"], ["$ 5.400", 150, 450, ROJO_T]];
const REN_N = [1, 3, 5];
function renglonesEn(g, lista, clave, extra = null) { if (g.userData.clave === clave) return; g.userData.clave = clave; redibujar(g, (x, W) => { for (const [t, px, y, c] of lista) texC(x, t, W / 2, y, px, c, W - 60); if (extra) extra(x, W); }); }
const flecha = (x, W) => { x.strokeStyle = VRD; x.lineWidth = 22; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(W / 2 - 60, 156); x.lineTo(W / 2 + 56, 156); x.moveTo(W / 2 + 20, 120); x.lineTo(W / 2 + 58, 156); x.lineTo(W / 2 + 20, 192); x.stroke(); };
function ponerCuenta(id, n, k = 1) { const g = GL.cta, clave = `${id}|${n}|${r2(k)}`; if (g.userData.clave === clave) return g; g.userData.clave = clave; redibujar(g, (x, W) => cuentaEn(x, W, 106, { ...CUENTAS[id], n, k })); return g; }
