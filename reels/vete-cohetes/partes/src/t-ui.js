// =====================================================================================================
// LA INTERFAZ: la ficha de cartón (P2), el panel de avisos (Q1), el chat del celular de Walter (Q2), el panel de
// diciembre (Q4), la ficha nueva (Q5). Chat genérico, sin colores ni logo de ninguna app. Nada de medicamentos.
// =====================================================================================================
function boton(x, X, Y, w, h, txt, { on = false, apretado = 0, px = 60, fondo = VRD, tinta = NAV } = {}) {
  x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(X + 6, Y + 8, w, h, h / 2); x.fill();
  const dy = on ? 6 : 0; x.fillStyle = on ? NAV : fondo; x.strokeStyle = NAV; x.lineWidth = 6; x.beginPath(); x.roundRect(X, Y + dy, w, h, h / 2); x.fill(); x.stroke();
  x.fillStyle = on ? VRD : tinta; ajustar(x, txt, 900, px, w - 40); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, X + w / 2, Y + h / 2 + 4 + dy);
  if (apretado > 0) { x.fillStyle = `rgba(11,18,32,${0.3 * apretado})`; x.beginPath(); x.arc(X + w * 0.6, Y + h / 2 + 8, 70 * (0.5 + 0.5 * apretado), 0, 7); x.fill(); }
}
function tarjetaOk(x, X, Y, w, h, l1, l2) {
  x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(X + 8, Y + 10, w, h, 34); x.fill();
  x.fillStyle = VRD; x.strokeStyle = NAV; x.lineWidth = 8; x.beginPath(); x.roundRect(X, Y, w, h, 34); x.fill(); x.stroke();
  x.fillStyle = NAV; x.beginPath(); x.arc(X + 92, Y + h / 2, 58, 0, 7); x.fill(); tilde(x, X + 93, Y + h / 2 + 2, 54, VRD, 16);
  x.fillStyle = NAV; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 84); x.fillText(l1, X + 178, Y + h * 0.34);
  ajustar(x, l2, 800, 58, w - 200); x.fillText(l2, X + 178, Y + h * 0.71);
}
// P2 · la ficha de cartón. e = { k: 0..1 la tercera línea escribiéndose, bir: la birome a la vista }
const L3 = "31/12 · 17:50 · cohetes";
function dibujarFicha(x, W, H, e) {
  x.fillStyle = "#f3ecd4"; x.fillRect(0, 0, W, H); x.fillStyle = "#5ce611"; x.fillRect(0, 0, W, 26);
  x.strokeStyle = "#b9c8dc"; x.lineWidth = 4; for (let y = 640; y < H - 40; y += 150) { x.beginPath(); x.moveTo(40, y + 36); x.lineTo(W - 40, y + 36); x.stroke(); }
  x.strokeStyle = "#e3a59d"; x.lineWidth = 5; x.beginPath(); x.moveTo(40, 250); x.lineTo(W - 40, 250); x.stroke();
  x.fillStyle = NAV; x.textAlign = "left"; x.textBaseline = "alphabetic";
  x.font = CAVF(700, 165); x.fillText("SIMÓN", 60, 200); const ws = x.measureText("SIMÓN").width; x.font = CAVF(700, 100); x.fillText("· de Walter", 60 + ws + 18, 196);
  x.fillStyle = "#b04a40"; x.font = CAVF(700, 124); x.fillText("Miedo a los cohetes", 60, 410); const wm = x.measureText("Miedo a los cohetes").width;
  x.strokeStyle = "#b04a40"; x.lineWidth = 9; x.lineCap = "round"; x.beginPath(); x.moveTo(64, 446); x.quadraticCurveTo(60 + wm / 2, 434, 60 + wm, 444); x.moveTo(84, 472); x.quadraticCurveTo(60 + wm / 2, 462, 40 + wm, 470); x.stroke();
  x.fillStyle = NAV2; x.font = CAVF(700, 104); x.fillText("31/12 · 18:20 · cohetes", 60, 655); x.fillText("31/12 · 18:00 · cohetes", 60, 805);
  const n = Math.round(L3.length * e.k); x.fillStyle = "#1c4fa0"; x.fillText(L3.slice(0, n), 60, 955);
  if (e.bir) { const px = 60 + x.measureText(L3.slice(0, n)).width + 6, py = 945 + (n % 2 ? -14 : 6); x.save(); x.translate(px, py); x.rotate(2.45); x.fillStyle = "#d9b48a"; x.beginPath(); x.moveTo(0, 0); x.lineTo(-13, -44); x.lineTo(13, -44); x.closePath(); x.fill(); x.fillStyle = NAV; x.beginPath(); x.moveTo(0, 0); x.lineTo(-4, -14); x.lineTo(4, -14); x.closePath(); x.fill(); x.fillStyle = "#5ce611"; x.strokeStyle = NAV; x.lineWidth = 6; x.beginPath(); x.roundRect(-20, -410, 40, 368, 12); x.fill(); x.stroke(); x.fillStyle = NAV; x.fillRect(-20, -330, 40, 26); x.beginPath(); x.roundRect(-13, -442, 26, 34, 8); x.fill(); x.restore(); }
}
const cabTab = (x, W, H, titulo, px = 62) => { x.fillStyle = CRM; x.fillRect(0, 0, W, H); x.fillStyle = NAV2; x.fillRect(0, 0, W, 180); x.fillStyle = VRD; x.fillRect(0, 180, W, 10); avatar(x, AV_VET, 96, 90, 58); x.fillStyle = CRM; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, titulo, 900, px, W - 210); x.fillText(titulo, 176, 92); };
// Q1 · los avisos que salen solos. e = { n: cuántas filas con el tilde }
const PACS = [["Simón", "simon"], ["Coco", "coco"], ["Mora", "mora"], ["Lola", "lola"]];
function dibujarAvisos(x, W, H, e) {
  cabTab(x, W, H, "Miedo a los cohetes", 66);
  x.fillStyle = NAV; x.textAlign = "left"; x.font = F(900, 74); x.fillText("23 pacientes", 44, 262); x.fillStyle = VERD; x.font = F(800, 50); x.textAlign = "right"; x.fillText("16/11", W - 44, 264);
  PACS.forEach(([n, f], i) => {
    const y = 326 + i * 188, ok = i < e.n; x.fillStyle = ok ? "#e4f7d6" : "#ffffff"; x.strokeStyle = ok ? VERD : NAV2; x.lineWidth = 6; x.beginPath(); x.roundRect(30, y, W - 60, 168, 28); x.fill(); x.stroke();
    avatar(x, FOTO[f], 122, y + 84, 62); x.fillStyle = NAV; x.textAlign = "left"; x.font = F(900, 66); x.fillText(n, 210, y + 56); x.fillStyle = ok ? "#2d7a07" : "#5a6070"; x.font = F(800, 50); x.fillText(ok ? "aviso enviado" : "por salir…", 210, y + 122);
    if (ok) okCirc(x, W - 104, y + 84, 46);
  });
  x.fillStyle = NAV2; x.beginPath(); x.roundRect(30, H - 138, W - 60, 108, 54); x.fill(); x.fillStyle = CRM; x.font = F(800, 54); x.textAlign = "center"; x.fillText("Sale solo, todos los años", W / 2, H - 82);
}
// Q2 · el celular de Walter. e = { toque, ok }
function dibujarChat(x, W, H, e) {
  cabChat(x, W, H, "Veterinaria Inés", "16 de noviembre", AV_VET);
  const px = 86, ls = ["Hola, Walter.", "Simón les tiene", "miedo a los", "cohetes.", "¿Te reservo", "consulta?"];
  const w = W - 96, h = ls.length * px * 1.25 + 60; x.fillStyle = NAV2; x.strokeStyle = NAV; x.lineWidth = 5; x.beginPath(); x.roundRect(26, 226, w, h, [8, 34, 34, 34]); x.fill(); x.stroke();
  x.fillStyle = CRM; x.textAlign = "left"; x.textBaseline = "middle"; ls.forEach((l, i) => { x.font = F(i > 3 ? 900 : 700, px); x.fillText(l, 60, 226 + 34 + px * 0.62 + i * px * 1.25); });
  const y = 226 + h + 34;
  if (e.ok) tarjetaOk(x, 26, y + 20, W - 60, 250, "Reservado", "Simón · 24/11 · 10:00");
  else { boton(x, 26, y, W - 60, 156, "24/11 · 10:00", { px: 84, apretado: e.toque }); boton(x, 26, y + 184, W - 60, 124, "Otro día", { px: 60, fondo: CRM }); }
}
// Q4 · el panel de diciembre. e = { n: semanas llenas 0..4 (con fracción), r: 0..3 renglones de abajo }
const SEM = [["23/11", 6], ["30/11", 6], ["7/12", 5], ["14/12", 4]];
function dibujarDiciembre(x, W, H, e) {
  cabTab(x, W, H, "Consultas por cohetes", 66);
  x.fillStyle = NAV2; x.textAlign = "left"; x.font = F(800, 50); x.fillText("Semana del", 40, 238);
  SEM.forEach(([d, n], i) => {
    const y = 268 + i * 136, k = cl(e.n - i); x.fillStyle = NAV; x.textAlign = "left"; x.font = F(900, 60); x.fillText(d, 40, y + 58);
    const X0 = 236, bw = 92; for (let j = 0; j < 6; j++) { const on = j < Math.round(n * k); x.fillStyle = on ? VRD : "#dcd9cb"; x.strokeStyle = on ? NAV : "#b4b2a3"; x.lineWidth = 5; x.beginPath(); x.roundRect(X0 + j * bw, y + 14, bw - 12, 90, 16); x.fill(); x.stroke(); }
    if (k > 0) { x.fillStyle = NAV; x.textAlign = "right"; x.font = F(900, 76); x.fillText(String(Math.round(n * k)), W - 40, y + 62); }
  });
  let y = 824; const ren = (a, b, i) => { if (e.r <= i) { x.fillStyle = "#dcd9cb"; x.beginPath(); x.roundRect(30, y + i * 124, W - 60, 110, 24); x.fill(); return; } x.fillStyle = "#ffffff"; x.strokeStyle = NAV2; x.lineWidth = 5; x.beginPath(); x.roundRect(30, y + i * 124, W - 60, 110, 24); x.fill(); x.stroke(); x.fillStyle = NAV2; x.textAlign = "left"; x.font = F(800, 56); x.fillText(a, 64, y + i * 124 + 57); x.fillStyle = NAV; x.textAlign = "right"; x.font = F(900, 60); x.fillText(b, W - 64, y + i * 124 + 57); };
  ren("Reservaron:", "21 de 23", 0); ren("Para llamar:", "2", 1);
  if (e.r <= 2) { x.fillStyle = "#dcd9cb"; x.beginPath(); x.roundRect(30, y + 250, W - 60, 136, 30); x.fill(); }
  if (e.r > 2) { x.fillStyle = VRD; x.strokeStyle = NAV; x.lineWidth = 7; x.beginPath(); x.roundRect(30, y + 250, W - 60, 136, 30); x.fill(); x.stroke(); x.fillStyle = NAV; x.textAlign = "left"; ajustar(x, "21 × $ 1.500 = $ 31.500", 900, 62, W - 210); x.fillText("21 × $ 1.500 = $ 31.500", 60, y + 321); okCirc(x, W - 88, y + 318, 40, CRM); }
}
// Q5 · la ficha nueva: WALTER. e = { m: tilde de miedo, a: el próximo aviso }
function dibujarNueva(x, W, H, e) {
  cabTab(x, W, H, "Ficha nueva", 76);
  avatar(x, FOTO.walter, W / 2, 400, 170); x.fillStyle = NAV; x.textAlign = "center"; x.font = F(900, 150); x.fillText("WALTER", W / 2, 672);
  x.fillStyle = "#ffffff"; x.strokeStyle = e.m ? VERD : NAV2; x.lineWidth = 7; x.beginPath(); x.roundRect(30, 790, W - 60, 170, 30); x.fill(); x.stroke(); x.fillStyle = NAV; x.textAlign = "left"; ajustar(x, "Miedo a los cohetes", 900, 68, W - 230); x.fillText("Miedo a los cohetes", 64, 877); if (e.m) okCirc(x, W - 104, 875, 48);
  if (e.a) { x.fillStyle = NAV2; x.beginPath(); x.roundRect(30, 996, W - 60, 170, 30); x.fill(); x.fillStyle = VRD; ajustar(x, "Próximo aviso: noviembre", 900, 62, W - 130); x.textAlign = "center"; x.fillText("Próximo aviso: noviembre", W / 2, 1084); }
}
// Q3 · la tablet del consultorio
function dibujarHecha(x, W, H, e) {
  cabTab(x, W, H, "24 de noviembre · 10:00", 60); avatar(x, FOTO.simon, W / 2, 440, 200); x.fillStyle = NAV; x.textAlign = "center"; x.font = F(900, 160); x.fillText("Simón", W / 2, 760);
  x.fillStyle = e.ok ? VRD : "#ffffff"; x.strokeStyle = NAV; x.lineWidth = 8; x.beginPath(); x.roundRect(30, 890, W - 60, 230, 40); x.fill(); x.stroke(); x.fillStyle = NAV; x.textAlign = "left"; x.font = F(900, 78); x.fillText(e.ok ? "Consulta hecha" : "En consulta…", 70, 1008); if (e.ok) okCirc(x, W - 122, 1005, 58, CRM);
}
function dibujarCelW(x, W, H) { x.fillStyle = NAV2; x.fillRect(0, 0, W, H); x.fillStyle = VRD; x.beginPath(); x.roundRect(30, 330, W - 60, 400, 50); x.fill(); x.fillStyle = NAV; x.beginPath(); x.arc(W / 2, 460, 80, 0, 7); x.fill(); tilde(x, W / 2, 462, 76, VRD, 20); x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 110); x.fillText("10:00", W / 2, 640); pantW.needsUpdate = true; }
dibujarCelW(pantW.userData.x, 520, 1060);
const INS_F = (() => { const I = { g: new THREE.Group(), IW: FW, IH: FH }; crearFondoInserto(I.g, [0x16243d, 0x1f3254, 0x1f3254]); const c = crearCelInserto(FW, FH, 540, 1000, 10, { funda: 0xd9d0b4 }); I.g.add(c.g); I.tex = c.tex; pegarACamara(I.g, camera, 10); I.g.visible = false; return I; })();
const INS_T = inserto([0x0b1220, 0x1f3254, 0x1f3254], 900, 1230, 1010, 46, { funda: 0x0b1220 });
const INS_W = inserto([0x16243d, 0x1f3254, 0x1f3254], 860, 1330, 985, 34, { camara: true, funda: 0x365f28 });
const INSERTOS = [INS_F, INS_T, INS_W];
let cF = "", cT = "", cW = "", cM = "", cC = "", c3 = "";
function upd(tex, W, H, f, e, kk, prev) { const k = kk + JSON.stringify(e); if (k === prev) return prev; f(tex.userData.x, W, H, e); tex.needsUpdate = true; return k; }
function dibujarInterfaz(t) {
  const pa = planoActual, tq = (t0) => Math.round(Math.sin(sg(t, t0 - 0.12, t0 + 0.1) * Math.PI) * 4) / 4;
  const k3 = Math.round(sg(t, T.esc3, T.esc3 + 0.85) * 23) / 23;
  if (pa === "P2i") cF = upd(INS_F.tex, FW, FH, dibujarFicha, { k: k3, bir: k3 > 0 && t < T.esc3 + 0.95 }, "f", cF);
  c3 = upd(fichaT, FW, FH, dibujarFicha, { k: t >= T.p2v ? 1 : 0, bir: false }, "g", c3);
  if (pa === "Q1i") cT = upd(INS_T.tex, 900, 1230, dibujarAvisos, { n: T.til.filter((a) => t >= a).length }, "av", cT);
  if (pa === "Q2") cW = upd(INS_W.tex, 860, 1330, dibujarChat, { toque: tq(T.toca), ok: t >= T.reservado }, "ch", cW);
  if (pa === "Q4") cT = upd(INS_T.tex, 900, 1230, dibujarDiciembre, { n: Math.round(T.sem.reduce((a, s) => a + sg(t, s, s + 0.15), 0) * 12) / 12, r: T.ren.filter((a) => t >= a).length }, "di", cT);
  if (pa === "Q5i") cT = upd(INS_T.tex, 900, 1230, dibujarNueva, { m: t >= T.nm, a: t >= T.na }, "nu", cT);
  { const m = t >= T.c ? "di" : t >= T.toca2 ? "nu" : "av"; if (m === "di") cM = upd(pantT, 900, 1230, dibujarDiciembre, { n: 4, r: 3 }, "di", cM); else if (m === "nu") cM = upd(pantT, 900, 1230, dibujarNueva, { m: false, a: false }, "nu", cM); else cM = upd(pantT, 900, 1230, dibujarAvisos, { n: t >= T.q2 ? 4 : t < T.ding ? 0 : 0 }, "av", cM); }
  if (t >= T.q3 && t < T.q4) cC = upd(pantC, 900, 1230, dibujarHecha, { ok: t >= T.hecha }, "he", cC);
}
