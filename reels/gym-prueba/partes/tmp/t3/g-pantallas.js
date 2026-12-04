
// =====================================================================================================
// LAS PANTALLAS (canvas, Lexend): la ficha de la prueba (tablet), el chat de Flor, la lista de Vera, el panel del mes,
// la caja de comentario. Chat genérico: burbujas crema y navy, sin el verde ni el logo de WhatsApp
// =====================================================================================================
const CW = 740, CH = 1290;
const pill = (x, X, Y, w, h, color, txt, tinta, px, borde = null) => { x.fillStyle = color; x.beginPath(); x.roundRect(X, Y, w, h, h / 2); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = 6; x.stroke(); } x.fillStyle = tinta; x.font = F(900, px); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, X + w / 2, Y + h / 2 + 2); };
const avV = (x, cx, cy, r) => { x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.stroke(); x.fillStyle = "#0b1220"; x.font = F(900, r * 1.15); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("V", cx, cy + r * 0.06); };
const MENSAJE = ["Hola, Flor.", "¿Cómo te sentiste ayer", "en Funcional?", "¿Te guardo lugar el", "lunes a las 19?"];
// la tablet (1000 x 1300): encabezado
function enc(x, W, titulo, sub) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 180); x.fillStyle = "#5ce611"; x.fillRect(0, 180, W, 10);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, titulo, 800, 78, W - 80); x.fillText(titulo, 40, 70);
  if (sub) { x.fillStyle = "#b9c3d3"; x.font = F(700, 50); x.fillText(sub, 42, 140); }
}
// Q1i · la ficha de la clase de prueba: el nombre se escribe (n letras), Guardar → Guardado ✓
const NOMBRE_F = "Florencia Rodríguez";
function dibujarFicha(x, W, H, { n = NOMBRE_F.length, pulsa = 0, ok = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  enc(x, W, "Clase de prueba", "Estudio Vera · Miércoles 14");
  const campo = (y, et, val, cursor = false) => {
    x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#3a4256"; x.font = F(800, 50); x.fillText(et, 50, y);
    x.fillStyle = "#ffffff"; x.strokeStyle = cursor ? "#3fa60a" : "#16243d"; x.lineWidth = cursor ? 8 : 5; x.beginPath(); x.roundRect(40, y + 38, W - 80, 128, 26); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; ajustar(x, val || " ", 900, 68, W - 150); x.fillText(val, 70, y + 104);
    if (cursor) { const wv = x.measureText(val).width; x.fillRect(74 + wv, y + 70, 6, 66); }
  };
  campo(250, "Nombre", NOMBRE_F.slice(0, n), n < NOMBRE_F.length);
  campo(470, "Celular", n >= NOMBRE_F.length ? "099 412 873" : "");
  campo(690, "Probó", n >= NOMBRE_F.length ? "Funcional 19:00" : "");
  const by = 1000; x.fillStyle = ok ? "#cfeebc" : pulsa ? "#3fa60a" : "#5ce611"; x.strokeStyle = ok ? "#3fa60a" : "#0b1220"; x.lineWidth = 9; x.beginPath(); x.roundRect(40, by, W - 80, 170, 85); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 80);
  if (ok) { x.fillText("Guardado", W / 2 - 50, by + 88); tilde(x, W / 2 + 225, by + 88, 70, "#3fa60a", 17); } else x.fillText("Guardar", W / 2, by + 88);
}
// los chats
function cabecera(x, W, nombre, sub) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 176); x.fillStyle = "#5ce611"; x.fillRect(0, 176, W, 8);
  x.strokeStyle = "#efeee5"; x.lineWidth = 9; x.lineCap = "round"; x.beginPath(); x.moveTo(52, 70); x.lineTo(30, 92); x.lineTo(52, 114); x.stroke();
  avV(x, 124, 92, 54);
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; ajustar(x, nombre, 800, 56, W - 230); x.fillText(nombre, 196, 70);
  x.fillStyle = "#b9c3d3"; x.font = F(700, 44); x.fillText(sub, 198, 128);
}
function burbujaTxt(x, Y, lineas, { px = 46, hora = "", yo = false, verde = false, tildes = 0 } = {}) {
  x.font = F(800, px); const w = Math.min(CW - 60, Math.max(...lineas.map((l) => x.measureText(l).width), 200) + 80), h = 34 + lineas.length * px * 1.26 + 44;
  const X = yo ? CW - 26 - w : 26;
  x.fillStyle = yo ? (verde ? "#cfeebc" : "#dfe6f1") : "#ffffff"; x.strokeStyle = verde ? "#3fa60a" : "#16243d"; x.lineWidth = verde ? 7 : 5; x.beginPath(); x.roundRect(X, Y, w, h, yo ? [34, 8, 34, 34] : [8, 34, 34, 34]); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; lineas.forEach((l, i) => x.fillText(l, X + 30, Y + 22 + px * 0.62 + i * px * 1.26));
  x.fillStyle = "#4a5266"; x.font = F(700, 38); x.textAlign = "right"; x.fillText(hora, X + w - 24 - (tildes ? 70 : 0), Y + h - 24);
  if (tildes) { tilde(x, X + w - 62, Y + h - 26, 26, "#1f3254", 6); tilde(x, X + w - 42, Y + h - 26, 26, "#1f3254", 6); }
  return h;
}
// Q2c · el celular de Flor: el mensaje del estudio, los dos botones; toca "Sí, guardame" → su respuesta y "Reservado ✓"
function dibujarChat(x, W, H, { pulsa = 0, ok = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  let Y = 206;
  x.fillStyle = "#d9d7c9"; rr(x, W / 2 - 120, Y, 240, 58, 29); x.fillStyle = "#16243d"; x.font = F(800, 38); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("JUEVES", W / 2, Y + 30); Y += 84;
  Y += burbujaTxt(x, Y, MENSAJE, { px: 50, hora: "10:00" }) + 26;
  if (!ok) {
    pill(x, 26, Y, W - 52, 116, pulsa ? "#3fa60a" : "#5ce611", "Sí, guardame", "#0b1220", 58, "#0b1220"); Y += 136;
    pill(x, 26, Y, W - 52, 104, "#ffffff", "Más adelante", "#3a4256", 50, "#b4b2a3");
  } else {
    Y += burbujaTxt(x, Y, ["Sí, guardame"], { px: 56, yo: true, verde: true, hora: "10:01", tildes: 1 }) + 24;
    x.fillStyle = "#ffffff"; x.strokeStyle = "#3fa60a"; x.lineWidth = 8; x.beginPath(); x.roundRect(26, Y, W - 52, 230, [8, 34, 34, 34]); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(800, 50); x.fillText("Listo, Flor.", 56, Y + 54); x.font = F(900, 58); x.fillText("Lunes 19:00", 56, Y + 122);
    x.fillStyle = "#3fa60a"; x.font = F(900, 52); x.fillText("Reservado", 56, Y + 188); tilde(x, 56 + x.measureText("Reservado").width + 44, Y + 188, 44, "#3fa60a", 11);
  }
  cabecera(x, W, "Estudio Vera", "en línea");
}
// Q3 · el celular de Vera: "Pruebas de esta semana" (quién contestó, a quién se le recordó, quién no contestó)
function dibujarLista(x, W, H, { pulsa = 0, ok = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 236); x.fillStyle = "#5ce611"; x.fillRect(0, 236, W, 8);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 66); x.fillText("Pruebas", 40, 78); x.font = F(800, 54); x.fillText("de esta semana", 40, 160);
  const fila = (Y, nombre, estado, { verde = false, apagado = false, boton = false } = {}) => {
    x.fillStyle = apagado ? "#e3e0d2" : "#ffffff"; x.strokeStyle = verde ? "#3fa60a" : apagado ? "#b4b2a3" : "#16243d"; x.lineWidth = verde ? 8 : 5; x.beginPath(); x.roundRect(26, Y, W - 52, 236, 30); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(900, 66); x.fillText(nombre, 60, Y + 66);
    x.fillStyle = verde ? "#3fa60a" : apagado ? "#4a5266" : "#16243d"; x.font = F(900, 46); ajustar(x, estado, 900, 46, W - 140 - (boton ? 0 : 60)); x.fillText(estado, 60, Y + 152);
    if (verde || estado.startsWith("Recordatorio")) { const we = x.measureText(estado).width; tilde(x, 60 + we + 36, Y + 152, 40, verde ? "#3fa60a" : "#16243d", 10); }
    if (boton) pill(x, W - 312, Y + 34, 252, 96, pulsa ? "#3fa60a" : "#5ce611", "Llamar", "#0b1220", 50, "#0b1220");
  };
  fila(290, "Flor", "Se anotó", { verde: true });
  fila(552, "Agus", "Recordatorio enviado");
  if (ok) fila(814, "Pilar", "Se anotó", { verde: true }); else fila(814, "Pilar", "Sin contestar", { apagado: true, boton: true });
  x.fillStyle = "#3a4256"; x.font = F(700, 40); x.textAlign = "center"; x.fillText("Estudio Vera · Funcional", W / 2, 1150);
}
// Q4 · el panel "Pruebas → socios · Enero" (tablet apaisada, 1000 x 820): el contador "Se anotaron" sube a 8
const PW = 1000, PH = 820;
function dibujarPanel(x, W, H, { n = 8, k = 1 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, W, 9);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 70); x.fillText("Pruebas → socios", 40, 62); x.fillStyle = "#b9c3d3"; x.font = F(800, 44); x.fillText("Enero", 42, 122);
  const caja2 = (X, Y, w, h, titulo, val, fondo, borde, tinta, px = 120) => { x.fillStyle = fondo; x.strokeStyle = borde; x.lineWidth = 8; x.beginPath(); x.roundRect(X, Y, w, h, 28); x.fill(); x.stroke(); x.fillStyle = tinta; x.textAlign = "center"; x.font = F(800, 46); x.fillText(titulo, X + w / 2, Y + 50); x.font = F(900, px); x.fillText(val, X + w / 2, Y + 50 + px * 0.82); };
  caja2(30, 190, 455, 250, "Vinieron a probar", "12", "#ffffff", "#16243d", "#0b1220");
  caja2(515, 190, 455, 250, "Se anotaron", String(n), "#5ce611", "#0b1220", "#0b1220");
  if (n >= 8) tilde(x, 515 + 455 - 70, 190 + 50 + 120 * 0.82, 56, "#0b1220", 14);
  // la barra 12 → 8
  x.fillStyle = "#d9d7c9"; rr(x, 30, 470, W - 60, 70, 35); x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.roundRect(30, 470, Math.max(70, (W - 60) * (n / 12)), 70, 35); x.fill(); x.stroke();
  x.fillStyle = "#16243d"; rr(x, 30, 570, W - 60, 110, 28); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.font = F(900, 66); x.fillText(plata(n * 1900), 66, 626); const wm = x.measureText(plata(n * 1900)).width; x.fillStyle = "#b9c3d3"; x.font = F(800, 46); x.fillText("por mes", 66 + wm + 20, 628);
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(800, 50); x.fillText("Sin seguimiento:", 40, 748); const ws = x.measureText("Sin seguimiento: ").width; x.fillStyle = "#3fa60a"; x.font = F(900, 60); x.fillText("0", 40 + ws, 748);
}
// la tablet 3D: en reposo (VERA · FUNCIONAL), la ficha o el panel
function dibujarReposoV(x, W, H) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#5ce611"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 190); x.fillText("VERA", W / 2, 420);
  x.fillStyle = "#efeee5"; x.font = F(800, 96); x.fillText("FUNCIONAL", W / 2, 600); x.fillStyle = "#5ce611"; x.fillRect(W / 2 - 280, 700, 560, 22);
}
