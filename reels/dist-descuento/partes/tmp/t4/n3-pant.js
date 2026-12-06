// ================= LAS PANTALLAS (canvas, Lexend) =================
function toqueAnillo(x, t, t0, cx, cy) { const u = (t - t0) / 0.3; if (u < 0 || u > 1) return; x.strokeStyle = `rgba(11,18,32,${0.75 * (1 - u)})`; x.lineWidth = 14; x.beginPath(); x.arc(cx, cy, 30 + 70 * u, 0, 7); x.stroke(); x.fillStyle = `rgba(92,230,17,${0.45 * (1 - u)})`; x.beginPath(); x.arc(cx, cy, 30 + 50 * u, 0, 7); x.fill(); }
const cabCel = (x, w, a, b, col = "#16243d", colB = "#5ce611") => { x.fillStyle = col; x.fillRect(0, 0, w, 196); x.fillStyle = colB; x.fillRect(0, 196, w, 10); x.fillStyle = "#efeee5"; x.textAlign = "left"; ajustar(x, a, 900, 66, w - 70); x.fillText(a, 36, 70); x.fillStyle = colB; ajustar(x, b, 800, 50, w - 70); x.fillText(b, 36, 146); };
const tarjeta = (x, x0, y0, w, h, fondo, borde = null) => { x.fillStyle = fondo; x.beginPath(); x.roundRect(x0, y0, w, h, 28); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = 8; x.stroke(); } };
const boton = (x, x0, y0, w, h, txt, fondo, tinta, px = 58) => { x.fillStyle = fondo; x.beginPath(); x.roundRect(x0, y0, w, h, h / 2); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.stroke(); x.fillStyle = tinta; x.textAlign = "center"; ajustar(x, txt, 900, px, w - 50); x.fillText(txt, x0 + w / 2, y0 + h / 2 + 3); x.textAlign = "left"; };
const fila2 = (x, w, y, a, b, px = 48, colA = "#1f3254", colB = "#0b1220") => { x.textAlign = "left"; x.fillStyle = colA; x.font = F(800, px); x.fillText(a, 56, y); x.textAlign = "right"; x.fillStyle = colB; x.font = F(900, px); x.fillText(b, w - 56, y); x.textAlign = "left"; };
// la barra de margen: de 15 % (lleno, verde) a lo que queda (verde o rojo debajo de cero)
function barraMargen(x, w, y, queda, rojo) {
  x.fillStyle = "#1f3254"; x.font = F(800, 44); x.textAlign = "left"; x.fillText("Margen", 56, y);
  const X0 = 56, X1 = w - 56, Y = y + 40, H = 54, cero = X0 + (X1 - X0) * 0.25, k = (X1 - cero) / 15;
  x.fillStyle = "#d9d7c9"; x.beginPath(); x.roundRect(X0, Y, X1 - X0, H, 16); x.fill();
  if (queda >= 0) { x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(cero, Y, Math.max(8, k * queda), H, 12); x.fill(); }
  else { x.fillStyle = "#c7655b"; x.beginPath(); x.roundRect(cero + k * queda * 2.4, Y, -k * queda * 2.4, H, 12); x.fill(); }
  x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.moveTo(cero, Y - 10); x.lineTo(cero, Y + H + 10); x.stroke();
  x.beginPath(); x.roundRect(X0, Y, X1 - X0, H, 16); x.stroke();
}
// el celular de Rubén: P3 los pedidos del día · P5 / Q5 la llamada · Q1r la aprobación (Graciela) · Q2r / Q2b / Q2c la de
// Héctor (en rojo) → Contraoferta → Aceptado
let claveR = "";
function dibujarCelR(t, pa) {
  let modo = "llamada";
  if (pa === "P3") modo = "pedidos" + (t >= T.not3 ? 3 : t >= T.not2 ? 2 : t >= T.not1 ? 1 : 0);
  else if (pa === "Q1r") modo = t < T.ok2 ? "apG" : "apGok";
  else if (pa === "Q2r" || pa === "Q2b") modo = "apH";
  else if (pa === "Q2c") modo = t < T.hoja3 ? "apH" : t < T.ok3 ? "contra" : "aceptado";
  const anillo = [T.toca2, T.toca3, T.env3].find((a) => t >= a && t < a + 0.3);
  const clave = `${modo}|${anillo ? Math.round((t - anillo) * 30) : -1}`; if (clave === claveR) return; claveR = clave;
  const { x } = pantR.userData, w = 600, h = 1215;
  x.textBaseline = "middle"; x.textAlign = "left";
  if (modo === "llamada") { pantLlamada(x, w, h, AVATAR.hector, "Súper Héctor", "En llamada"); pantR.needsUpdate = true; return; }
  x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
  if (modo.startsWith("pedidos")) {
    cabCel(x, w, "Pedidos de hoy", "Noviembre");
    const n = Number(modo.slice(7));
    [["Rotisería Graciela", "$ 43.200"], ["Súper Héctor", "$ 61.200"], ["Autoservicio Norte", "$ 88.000"]].slice(0, n).forEach(([a, b], i) => {
      const y = 240 + i * 250; tarjeta(x, 26, y, w - 52, 220, "#ffffff", "#0b1220"); tildeV(x, 96, y + 110, 44);
      x.fillStyle = "#0b1220"; ajustar(x, a, 900, 50, w - 200); x.fillText(a, 160, y + 72); x.fillStyle = "#1f3254"; x.font = F(800, 56); x.fillText(b, 160, y + 150);
    });
  } else if (modo === "apG" || modo === "apGok") {
    cabCel(x, w, "Aprobar descuento", "Nico · arriba de su tope");
    tarjeta(x, 26, 232, w - 52, 230, "#ffffff");
    x.fillStyle = "#0b1220"; ajustar(x, "Rotisería Graciela", 900, 54, w - 110); x.fillText("Rotisería Graciela", 56, 296); x.fillStyle = "#1f3254"; x.font = F(800, 46); x.fillText("40 cajas · $ 48.000", 56, 366); x.fillText("Descuento: 10 %", 56, 426);
    barraMargen(x, w, 520, 5, false);
    fila2(x, w, 690, "Te queda", "$ 2.400", 58, "#1f3254", "#0b1220");
    if (modo === "apG") { boton(x, 30, 780, w - 60, 130, "Aprobar", "#5ce611", "#0b1220", 64); boton(x, 30, 930, (w - 80) / 2, 120, "Rechazar", "#efeee5", "#0b1220", 46); boton(x, 50 + (w - 80) / 2, 930, (w - 80) / 2, 120, "Contraoferta", "#efeee5", "#0b1220", 40); }
    else { tarjeta(x, 26, 780, w - 52, 300, "#5ce611", "#0b1220"); tildeV(x, w - 104, 860, 54); x.fillStyle = "#0b1220"; x.font = F(900, 74); x.fillText("Aprobado", 56, 866); x.font = F(800, 46); x.fillText("Nico ya puede cerrar", 56, 970); }
    if (anillo === T.toca2) toqueAnillo(x, t, T.toca2, w / 2, 845);
  } else {
    const rojo = modo === "apH";
    cabCel(x, w, "Aprobar descuento", "Nico · arriba de su tope", rojo ? "#7a2f28" : "#16243d", rojo ? "#f0b8b0" : "#5ce611");
    tarjeta(x, 26, 232, w - 52, 230, "#ffffff");
    x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText("Súper Héctor", 56, 296); x.fillStyle = "#1f3254"; x.font = F(800, 46); x.fillText("60 cajas · $ 72.000", 56, 366);
    if (rojo) {
      x.fillText("15 % + flete gratis", 56, 426);
      barraMargen(x, w, 520, -1.5, true);
      x.fillStyle = "#c7655b"; tarjeta(x, 26, 640, w - 52, 110, "#c7655b"); x.fillStyle = "#ffffff"; x.font = F(800, 50); x.fillText("Te queda", 56, 697); x.textAlign = "right"; x.font = F(900, 62); x.fillText("−$ 4.200", w - 56, 697); x.textAlign = "left";
      boton(x, 30, 790, (w - 80) / 2, 120, "Aprobar", "#efeee5", "#0b1220", 46); boton(x, 50 + (w - 80) / 2, 790, (w - 80) / 2, 120, "Rechazar", "#efeee5", "#0b1220", 46);
      boton(x, 30, 935, w - 60, 130, "Contraoferta", "#5ce611", "#0b1220", 62);
      if (anillo === T.toca3) toqueAnillo(x, t, T.toca3, w / 2, 1000);
    } else if (modo === "contra") {
      x.fillText("Contraoferta", 56, 426);
      tarjeta(x, 18, 480, w - 36, 700, "#ffffff", "#0b1220");
      x.fillStyle = "#1f3254"; x.font = F(800, 46); x.fillText("Descuento", 50, 550); x.fillStyle = "#0b1220"; x.font = F(900, 120); x.fillText("8 %", 50, 660);
      x.fillStyle = "#1f3254"; x.font = F(800, 44); x.fillText("Flete a cargo del cliente", 50, 760);
      tarjeta(x, 40, 810, w - 80, 110, "#5ce611"); x.fillStyle = "#0b1220"; x.font = F(800, 48); x.fillText("Te queda", 70, 866); x.textAlign = "right"; x.font = F(900, 58); x.fillText("$ 5.040", w - 70, 866); x.textAlign = "left";
      boton(x, 44, 960, w - 88, 140, "Enviar", "#5ce611", "#0b1220", 66);
      if (anillo === T.env3) toqueAnillo(x, t, T.env3, w / 2, 1030);
    } else {
      x.fillText("Contraoferta: 8 %", 56, 426);
      tarjeta(x, 26, 500, w - 52, 380, "#5ce611", "#0b1220"); tildeV(x, w - 104, 580, 54);
      x.fillStyle = "#0b1220"; x.font = F(900, 74); x.fillText("Aceptado", 56, 588); x.font = F(800, 48); x.fillText("Súper Héctor · 8 %", 56, 700); x.fillText("Te queda $ 5.040", 56, 790);
      tarjeta(x, 26, 910, w - 52, 200, "#16243d"); x.fillStyle = "#efeee5"; x.font = F(800, 46); x.fillText("Pedido confirmado", 56, 975); x.fillStyle = "#5ce611"; x.font = F(900, 52); x.fillText("Sale mañana ✓", 56, 1050);
    }
  }
  pantR.needsUpdate = true;
}
// el celular de Nico: el chat (P1, P2: el audio del cliente) · Q1 / Q2 el pedido · Q1n el slider (tope 5 %) → Enviado
let claveN = "";
function dibujarCelN(t, pa) {
  let modo = "chatG";
  if (pa === "P2" || pa === "Q2") modo = "chatH";
  if (pa === "Q1n") modo = "slider";
  const pct = pa === "Q1n" ? Math.round(10 * eio(sg(t, T.sl0, T.sl1))) : 0, env = pa === "Q1n" && t >= T.env1;
  const anillo = pa === "Q1n" && t >= T.toca1 && t < T.toca1 + 0.3;
  const clave = `${modo}|${pct}|${env}|${anillo ? Math.round((t - T.toca1) * 30) : -1}`; if (clave === claveN) return; claveN = clave;
  const { x } = pantN.userData, w = 600, h = 1215;
  x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
  if (modo.startsWith("chat")) {
    const g = modo === "chatG";
    x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 196); avatar(x, g ? AVATAR.graciela : AVATAR.hector, 100, 98, 62); x.fillStyle = "#efeee5"; ajustar(x, g ? "Rotisería Graciela" : "Súper Héctor", 900, 54, w - 200); x.fillText(g ? "Rotisería Graciela" : "Súper Héctor", 184, 98);
    // el audio del cliente (onda) y la respuesta de Nico
    tarjeta(x, 26, 260, w - 160, 150, "#ffffff"); x.fillStyle = "#16243d"; x.beginPath(); x.moveTo(70, 300); x.lineTo(70, 370); x.lineTo(124, 335); x.closePath(); x.fill();
    for (let i = 0; i < 18; i++) { const hh = 14 + ((i * 37) % 50); x.fillRect(150 + i * 17, 335 - hh / 2, 9, hh); }
    tarjeta(x, 140, 450, w - 166, 150, "#5ce611"); x.fillStyle = "#0b1220"; x.beginPath(); x.moveTo(184, 490); x.lineTo(184, 560); x.lineTo(238, 525); x.closePath(); x.fill();
    for (let i = 0; i < 14; i++) { const hh = 14 + ((i * 29) % 46); x.fillRect(262 + i * 17, 525 - hh / 2, 9, hh); }
  } else {
    cabCel(x, w, "Pedido nuevo", "Rotisería Graciela");
    tarjeta(x, 26, 232, w - 52, 150, "#ffffff"); fila2(x, w, 307, "40 cajas", "$ 48.000", 52);
    x.fillStyle = "#1f3254"; x.font = F(800, 48); x.fillText("Descuento", 56, 450);
    const sobre = pct > 5;
    x.fillStyle = sobre ? "#d98c2b" : "#0b1220"; x.font = F(900, 120); x.textAlign = "right"; x.fillText(`${pct} %`, w - 56, 540); x.textAlign = "left";
    // el slider con la marca del tope (5 %)
    const X0 = 60, X1 = w - 60, Y = 640, k = (X1 - X0) / 15, xp = X0 + k * pct, xt = X0 + k * 5;
    x.fillStyle = "#d9d7c9"; x.beginPath(); x.roundRect(X0, Y - 14, X1 - X0, 28, 14); x.fill();
    x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(X0, Y - 14, Math.min(xp, xt) - X0 + 1, 28, 14); x.fill();
    if (sobre) { x.fillStyle = "#d98c2b"; x.fillRect(xt, Y - 14, xp - xt, 28); }
    x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.beginPath(); x.moveTo(xt, Y - 40); x.lineTo(xt, Y + 40); x.stroke();
    x.fillStyle = "#0b1220"; x.font = F(800, 40); x.textAlign = "center"; x.fillText("tope", xt, Y + 70); x.textAlign = "left";
    x.fillStyle = "#ffffff"; x.beginPath(); x.arc(xp, Y, 34, 0, 7); x.fill(); x.lineWidth = 8; x.stroke();
    if (sobre) { tarjeta(x, 26, 760, w - 52, 130, "#f3d29a", "#d98c2b"); x.fillStyle = "#0b1220"; x.font = F(900, 54); x.fillText("Tu tope: 5 %", 56, 825); }
    if (!env) boton(x, 30, 930, w - 60, 150, sobre ? "Pedir aprobación a Rubén" : "Confirmar", sobre ? "#5ce611" : "#efeee5", "#0b1220", 46);
    else { tarjeta(x, 26, 920, w - 52, 180, "#5ce611", "#0b1220"); tildeV(x, w - 100, 1010, 46); x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText("Enviado a Rubén", 56, 1010); }
    if (anillo) toqueAnillo(x, t, T.toca1, w / 2, 1005);
  }
  pantN.needsUpdate = true;
}
let claveG = "", claveH = "";
function dibujarCelG() { if (claveG) return; claveG = "1"; pantLlamada(pantG.userData.x, 600, 1215, AVATAR.nico, "Nico · Distribuidora", "Audio"); pantG.needsUpdate = true; }
function dibujarCelH() { if (claveH) return; claveH = "1"; pantLlamada(pantH.userData.x, 600, 1215, AVATAR.ruben, "Distribuidora Rubén", "En llamada"); pantH.needsUpdate = true; }
// el monitor de la oficina: la lista de pedidos; en Q4m el panel de descuentos por vendedor (cuenta)
let claveMon = "";
function dibujarMon(t) {
  if (t < T.q4m) {
    if (claveMon === "lista") return; claveMon = "lista";
    const { x } = pantMon.userData, w = 1280, h = 896;
    x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 130); x.fillStyle = "#efeee5"; x.textBaseline = "middle"; x.textAlign = "left"; x.font = F(900, 70); x.fillText("Pedidos de noviembre", 40, 66);
    for (let i = 0; i < 6; i++) { const y = 170 + i * 118; x.fillStyle = i % 2 ? "#ffffff" : "#f4f2e8"; x.fillRect(30, y, w - 60, 100); x.fillStyle = "#9a988c"; x.fillRect(60, y + 36, 300 + ((i * 97) % 260), 28); x.fillRect(w - 300, y + 36, 200, 28); }
    pantMon.needsUpdate = true; return;
  }
  const k = eo(sg(t, T.cuenta, T.cuenta + 0.35)), z = t >= T.cuenta + 0.38;
  const clave = `${Math.round(k * 20)}|${z}`; if (clave === claveMon) return; claveMon = clave;
  const { x } = pantMon.userData, w = 1280, h = 896;
  x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 140); x.fillStyle = "#5ce611"; x.fillRect(0, 140, w, 12);
  x.fillStyle = "#efeee5"; x.font = F(900, 76); x.fillText("Descuentos por vendedor", 40, 74);
  const fila = (y, nom, cv, v, tope) => { tarjeta(x, 30, y, w - 60, 170, "#16243d"); avatar(x, cv, 120, y + 85, 58); x.fillStyle = "#efeee5"; x.font = F(900, 66); x.fillText(nom, 210, y + 85); x.fillStyle = "#5ce611"; x.textAlign = "right"; x.font = F(900, 92); x.fillText(v, w - 330, y + 88); x.fillStyle = "#b9cde0"; x.font = F(800, 50); x.fillText(tope, w - 66, y + 88); x.textAlign = "left"; };
  fila(180, "Nico", AVATAR.nico, `${(1.9 * k).toFixed(1).replace(".", ",")} %`, "tope 5 %");
  tarjeta(x, 30, 370, w - 60, 170, "#16243d"); x.fillStyle = "#d9d7c9"; x.beginPath(); x.arc(120, 455, 58, 0, 7); x.fill(); x.fillStyle = "#16243d"; x.font = F(900, 60); x.textAlign = "center"; x.fillText("J", 120, 459); x.textAlign = "left";
  x.fillStyle = "#efeee5"; x.font = F(900, 66); x.fillText("Javi", 210, 455); x.fillStyle = "#5ce611"; x.textAlign = "right"; x.font = F(900, 92); x.fillText(`${(0.9 * k).toFixed(1).replace(".", ",")} %`, w - 330, 458); x.fillStyle = "#b9cde0"; x.font = F(800, 50); x.fillText("tope 5 %", w - 66, 458); x.textAlign = "left";
  tarjeta(x, 30, 570, w - 60, 140, "#16243d"); x.fillStyle = "#efeee5"; x.font = F(800, 50); x.fillText("Arriba del tope: 14", 66, 640); x.fillStyle = "#b9cde0"; x.textAlign = "right"; x.font = F(800, 46); x.fillText("9 sí · 4 contraoferta · 1 no", w - 66, 640); x.textAlign = "left";
  tarjeta(x, 30, 730, w - 60, 140, "#5ce611"); x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText("Margen", 66, 800); x.textAlign = "right"; x.font = F(900, 92); x.fillText(z ? "13,8 %" : "…", w - 66, 804); x.textAlign = "left";
  pantMon.needsUpdate = true;
}
