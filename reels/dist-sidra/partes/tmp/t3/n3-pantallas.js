// ================= LAS PANTALLAS DE LA PARTE 2 (canvas, Lexend) =================
// el toque: un anillo verde que se abre en (cx, cy) durante 0,3 s desde t0
function toqueAnillo(x, t, t0, cx, cy) { const u = (t - t0) / 0.3; if (u < 0 || u > 1) return; x.strokeStyle = `rgba(11,18,32,${0.75 * (1 - u)})`; x.lineWidth = 14; x.beginPath(); x.arc(cx, cy, 30 + 70 * u, 0, 7); x.stroke(); x.fillStyle = `rgba(92,230,17,${0.45 * (1 - u)})`; x.beginPath(); x.arc(cx, cy, 30 + 50 * u, 0, 7); x.fill(); }
const cabCel = (x, w, a, b, col = "#16243d", colB = "#5ce611") => { x.fillStyle = col; x.fillRect(0, 0, w, 196); x.fillStyle = colB; x.fillRect(0, 196, w, 10); x.fillStyle = "#efeee5"; x.textAlign = "left"; ajustar(x, a, 900, 66, w - 70); x.fillText(a, 36, 70); x.fillStyle = colB; ajustar(x, b, 800, 50, w - 70); x.fillText(b, 36, 146); };
const tarjeta = (x, x0, y0, w, h, fondo, borde = null) => { x.fillStyle = fondo; x.beginPath(); x.roundRect(x0, y0, w, h, 28); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = 8; x.stroke(); } };
const boton = (x, x0, y0, w, h, txt, fondo, tinta, px = 58) => { x.fillStyle = fondo; x.beginPath(); x.roundRect(x0, y0, w, h, h / 2); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.stroke(); x.fillStyle = tinta; x.textAlign = "center"; ajustar(x, txt, 900, px, w - 50); x.fillText(txt, x0 + w / 2, y0 + h / 2 + 3); x.textAlign = "left"; };
const botIcono = (x, cx, cy, s) => botellaSidra(x, cx, cy + s * 0.5, s, s * 0.32, 5);
// el celular de Rubén: llamada (P1, P5, Q1, Q5) · Q1i la ficha (Disponible 100 → Reservar → Reservado ✓) · Q3i el aviso
// (Faltan 200 → Pedir al proveedor → Pedido ✓) · Q5i el pedido de Héctor (+ pan dulce)
let claveR = "";
function dibujarCelR(t) {
  let modo = "llamada";
  if (t >= T.q1i && t < T.q2) modo = t < T.toca1 ? "ficha" : t < T.ok1 ? "hoja" : "ok";
  else if (t >= T.q3i && t < T.q4) modo = t < T.ok3 ? "aviso" : "pedido";
  else if (t >= T.q5i) modo = t < T.toca5 + 0.15 ? "pedidoH" : "pedidoH2";
  const anillo = [T.toca1, T.toca3, T.toca5].find((a) => t >= a && t < a + 0.3);
  const clave = `${modo}|${anillo ? Math.round((t - anillo) * 30) : -1}`; if (clave === claveR) return; claveR = clave;
  const { x } = pantR.userData, w = 600, h = 1215;
  x.textBaseline = "middle"; x.textAlign = "left";
  if (modo === "llamada") { pantLlamada(x, w, h, AVATAR.hector, "Súper Héctor", "En llamada"); pantR.needsUpdate = true; return; }
  x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
  if (modo === "ficha" || modo === "hoja" || modo === "ok") {
    cabCel(x, w, "Sidra 6 × 750 ml", "Reservas de fiestas");
    tarjeta(x, 26, 236, w - 52, 200, "#ffffff"); botIcono(x, 96, 336, 150);
    x.fillStyle = "#1f3254"; x.font = F(800, 46); x.fillText("Stock", 170, 290); x.fillStyle = "#0b1220"; x.font = F(900, 74); x.fillText("100 cajas", 170, 378);
    const ok = modo === "ok";
    tarjeta(x, 26, 462, w - 52, 300, ok ? "#16243d" : "#5ce611", "#0b1220");
    x.fillStyle = ok ? "#efeee5" : "#0b1220"; x.font = F(800, 54); x.fillText("Disponible", 60, 530); x.font = F(900, 170); x.fillText(ok ? "0" : "100", 56, 670);
    if (modo === "ficha") boton(x, 40, 1000, w - 80, 150, "Reservar", "#5ce611", "#0b1220", 70);
    if (modo === "hoja") {
      x.fillStyle = "rgba(11,18,32,0.55)"; x.fillRect(0, 0, w, h);
      tarjeta(x, 18, 560, w - 36, 630, "#ffffff", "#0b1220");
      x.fillStyle = "#0b1220"; x.font = F(900, 58); x.fillText("Nueva reserva", 50, 630);
      x.fillStyle = "#1f3254"; x.font = F(800, 42); x.fillText("Cliente", 50, 700); x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText("Súper Héctor", 50, 756);
      x.fillStyle = "#1f3254"; x.font = F(800, 42); x.fillText("Cajas · Entrega", 50, 830); x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText("100 · 23/12", 50, 886);
      boton(x, 44, 1010, w - 88, 140, "Confirmar", "#5ce611", "#0b1220", 64);
    }
    if (ok) {
      tarjeta(x, 26, 790, w - 52, 380, "#5ce611", "#0b1220"); tildeV(x, w - 120, 870, 62);
      x.fillStyle = "#0b1220"; x.font = F(900, 72); x.fillText("Reservado", 56, 870); x.font = F(800, 50); x.fillText("Súper Héctor", 56, 980); x.fillText("100 cajas · 23/12", 56, 1060);
    }
    if (anillo !== undefined && anillo === T.toca1) toqueAnillo(x, t, T.toca1, w / 2, 1075);
  } else if (modo === "aviso" || modo === "pedido") {
    const ok = modo === "pedido";
    cabCel(x, w, "Sidra 6 × 750 ml", ok ? "Pedido al proveedor" : "Aviso de stock · 9/12", ok ? "#16243d" : "#7a2f28", ok ? "#5ce611" : "#f0b8b0");
    tarjeta(x, 26, 232, w - 52, 330, ok ? "#5ce611" : "#c7655b", "#0b1220");
    x.fillStyle = ok ? "#0b1220" : "#ffffff";
    if (!ok) { x.font = F(800, 56); x.fillText("Faltan", 60, 300); x.font = F(900, 190); x.fillText("200", 52, 455); x.font = F(800, 44); x.fillText("cajas", 380, 455); }
    else { x.font = F(900, 92); x.fillText("Pedido ✓", 60, 320); x.font = F(800, 54); x.fillText("200 cajas", 60, 420); x.font = F(900, 58); x.fillText("Llega el 15", 60, 500); }
    tarjeta(x, 26, 588, w - 52, 176, "#ffffff");
    x.fillStyle = "#0b1220"; x.font = F(800, 46); x.fillText("Reservado: 300", 56, 640); x.fillText("Stock: 100", 56, 712);
    x.fillStyle = "#1f3254"; x.font = F(800, 40);
    [["Súper Héctor", "100"], ["Rotisería Graciela", "100"], ["Cafetería Marta", "100"]].forEach(([a, b], i) => { const y = 810 + i * 62; x.fillStyle = "#1f3254"; x.textAlign = "left"; x.fillText(a, 44, y); x.textAlign = "right"; x.fillText(b, w - 44, y); });
    x.textAlign = "left";
    if (!ok) boton(x, 30, 1010, w - 60, 150, "Pedir 200 al proveedor", "#5ce611", "#0b1220", 54);
    else { tarjeta(x, 30, 1010, w - 60, 150, "#16243d"); x.fillStyle = "#5ce611"; x.font = F(900, 54); x.fillText("A tiempo para el 23", 60, 1088); }
    if (anillo === T.toca3) toqueAnillo(x, t, T.toca3, w / 2, 1085);
  } else {
    cabCel(x, w, "Pedido Súper Héctor", "Entrega 23/12");
    tarjeta(x, 26, 236, w - 52, 300, "#ffffff"); botIcono(x, 96, 380, 160);
    x.fillStyle = "#0b1220"; x.font = F(900, 58); x.fillText("Sidra × 100", 170, 320); x.fillStyle = "#1f3254"; x.font = F(800, 44); x.fillText("6 × 750 ml", 170, 390);
    tarjeta(x, 170, 430, 330, 80, "#5ce611"); x.fillStyle = "#0b1220"; x.font = F(900, 44); x.fillText("En camino ✓", 190, 472);
    if (modo === "pedidoH") boton(x, 30, 600, w - 60, 140, "+ Agregar", "#efeee5", "#0b1220", 60);
    else {
      tarjeta(x, 26, 570, w - 52, 300, "#5ce611", "#0b1220");
      const pd = (cx, cy) => { x.fillStyle = "#efe6cf"; x.fillRect(cx - 50, cy, 100, 30); x.fillStyle = "#8a5a2c"; x.beginPath(); x.ellipse(cx, cy, 50, 36, 0, Math.PI, 0); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 5; x.stroke(); };
      pd(100, 700); x.fillStyle = "#0b1220"; x.font = F(900, 58); x.fillText("Pan dulce", 175, 660); x.font = F(800, 50); x.fillText("× 2 cajas ✓", 175, 740);
      x.font = F(800, 42); x.fillText("Agregado al pedido", 56, 830);
    }
    if (anillo === T.toca5) toqueAnillo(x, t, T.toca5, w / 2, 670);
  }
  pantR.needsUpdate = true;
}
// el celular de Nico (Q2): la ficha que ve ANTES de contestar → Reservar a pedido ✓
let claveN = "";
function dibujarCelN(t) {
  const ok = t >= T.ok2, anillo = t >= T.toca2 && t < T.toca2 + 0.3;
  const clave = `${ok}|${anillo ? Math.round((t - T.toca2) * 30) : -1}`; if (clave === claveN) return; claveN = clave;
  const { x } = pantN.userData, w = 600, h = 1215;
  x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
  cabCel(x, w, "Sidra 6 × 750 ml", "Antes de prometer");
  tarjeta(x, 26, 232, w - 52, 210, "#16243d", "#0b1220");
  x.fillStyle = "#efeee5"; x.font = F(800, 50); x.fillText("Disponible", 60, 292); x.font = F(900, 130); x.fillText("0", 60, 392); x.fillStyle = "#b9cde0"; x.font = F(800, 44); x.fillText("de 100", 150, 400);
  x.fillStyle = "#1f3254"; x.font = F(800, 46); x.fillText("Reservado", 40, 500);
  tarjeta(x, 26, 536, w - 52, 210, "#ffffff", "#5ce611"); avatar(x, AVATAR.hector, 110, 641, 62);
  x.fillStyle = "#0b1220"; x.font = F(900, 54); x.fillText("Súper Héctor", 190, 606); x.fillStyle = "#1f3254"; x.font = F(800, 46); x.fillText("100 · 23/12", 190, 680);
  if (!ok) boton(x, 30, 800, w - 60, 140, "Reservar a pedido", "#5ce611", "#0b1220", 56);
  else {
    tarjeta(x, 26, 780, w - 52, 400, "#5ce611", "#0b1220"); tildeV(x, w - 100, 850, 52);
    x.fillStyle = "#0b1220"; x.font = F(900, 52); x.fillText("A pedido ✓", 56, 850); x.font = F(800, 46); x.fillText("Rotisería Graciela", 56, 940); x.fillText("100 cajas", 56, 1010);
    x.font = F(800, 40); x.fillText("Sin stock: aviso a Rubén ✓", 56, 1100);
  }
  if (anillo) toqueAnillo(x, t, T.toca2, w / 2, 870);
  pantN.needsUpdate = true;
}
let claveG = "", claveH = "";
function dibujarCelG() { if (claveG) return; claveG = "1"; pantLlamada(pantG.userData.x, 600, 1215, AVATAR.nico, "Nico · Distribuidora", "En llamada"); pantG.needsUpdate = true; }
function dibujarCelH() { if (claveH) return; claveH = "1"; pantLlamada(pantH.userData.x, 600, 1215, AVATAR.ruben, "Distribuidora Rubén", "En llamada"); pantH.needsUpdate = true; }
// la tablet de Darío (Q3): Reservar a pedido · Cafetería Marta · 100 cajas ✓
let claveT = "";
function dibujarTab() {
  if (claveT) return; claveT = "1";
  const { x } = pantT.userData, w = 840, h = 1176;
  x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 230); x.fillStyle = "#5ce611"; x.fillRect(0, 230, w, 14);
  x.fillStyle = "#efeee5"; x.font = F(900, 92); x.fillText("Reservar", 44, 80); x.fillStyle = "#5ce611"; x.font = F(800, 76); x.fillText("a pedido", 44, 172);
  tarjeta(x, 36, 290, w - 72, 420, "#ffffff", "#0b1220");
  x.fillStyle = "#0b1220"; ajustar(x, "Cafetería Marta", 900, 96, w - 140); x.fillText("Cafetería Marta", 70, 400); x.fillStyle = "#1f3254"; x.font = F(800, 80); x.fillText("100 cajas", 70, 520); x.fillText("23/12", 70, 625);
  tarjeta(x, 36, 760, w - 72, 340, "#5ce611", "#0b1220"); x.fillStyle = "#0b1220"; x.font = F(900, 120); x.fillText("Listo", 80, 930); tildeV(x, w - 180, 930, 100);
  pantT.needsUpdate = true;
}
// el monitor de la oficina: el panel de reservas de fiestas (cuenta en Q4m)
let claveMon = "";
function dibujarMon(t) {
  const k = eo(sg(t, T.cuenta, T.cuenta + 0.55)), cli = Math.round(k * 38), cj = Math.round(k * 1240), z = t >= T.cuenta + 0.6;
  const clave = `${cli}|${cj}|${z}`; if (clave === claveMon) return; claveMon = clave;
  const { x } = pantMon.userData, w = 1280, h = 896;
  x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 140); x.fillStyle = "#5ce611"; x.fillRect(0, 140, w, 12);
  x.fillStyle = "#efeee5"; x.font = F(900, 82); x.fillText("Reservas de fiestas", 40, 74);
  const tile = (x0, a, b) => { tarjeta(x, x0, 180, 590, 250, "#16243d"); x.fillStyle = "#efeee5"; x.font = F(900, 150); x.fillText(a, x0 + 34, 290); x.fillStyle = "#b9cde0"; x.font = F(800, 60); x.fillText(b, x0 + 38, 388); };
  tile(30, String(cli), "clientes"); tile(660, fmt(cj), "cajas");
  const fila = (y, a, b) => { tarjeta(x, 30, y, w - 60, 190, "#16243d"); x.fillStyle = "#efeee5"; ajustar(x, a, 800, 70, 760); x.fillText(a, 66, y + 96); x.fillStyle = "#5ce611"; x.textAlign = "right"; x.font = F(900, 108); x.fillText(b, w - 66, y + 100); x.textAlign = "left"; };
  fila(460, "Entregadas a tiempo", z ? "38 de 38" : "…"); fila(670, "Sin sidra", z ? "0" : "…");
  pantMon.needsUpdate = true;
}
