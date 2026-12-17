// =====================================================================================================
// LAS PANTALLAS (genéricas: crema y navy, verde de marca para lo resuelto, rojo apagado solo para el problema). El
// buscador NO es ninguna marca: barra crema con lupa, ficha en tarjetas; el chat es genérico (sin el verde ni el logo de
// ninguna app). Textos ≥ 42 px en el lienzo.
//   - la ficha vieja en el celular de Rulo (P1i): "Cerrado · Abre a las 10:00"
//   - el editor de la ficha en la tablet (Q1i): el horario del padre tachado → el de verdad ✓; el fijo → el WhatsApp ✓
//   - la ficha nueva → la página → el chat, en el celular de Rulo (Q2i), deslizándose
//   - el ticket de Materiales Gustavo (Q3k)
// =====================================================================================================
const FM = (w, s) => `${w} ${s}px "IBM Plex Mono", monospace`;
const ROJO_T = "#c7655b", VERDE_T = "#5ce611", NAVY_T = "#0b1220", NAVY2_T = "#16243d", GRIS_T = "#3a4256";
// íconos de línea (navy), dibujados de cero
function icono(x, k, cx, cy, s = 1, color = NAVY2_T) {
  x.save(); x.translate(cx, cy); x.scale(s, s); x.strokeStyle = color; x.fillStyle = color; x.lineWidth = 6; x.lineCap = "round"; x.lineJoin = "round";
  if (k === "lupa") { x.beginPath(); x.arc(-4, -4, 15, 0, 7); x.stroke(); x.beginPath(); x.moveTo(7, 7); x.lineTo(18, 18); x.stroke(); }
  else if (k === "reloj") { x.beginPath(); x.arc(0, 0, 18, 0, 7); x.stroke(); x.beginPath(); x.moveTo(0, -10); x.lineTo(0, 0); x.lineTo(8, 6); x.stroke(); }
  else if (k === "mundo") { x.beginPath(); x.arc(0, 0, 18, 0, 7); x.stroke(); x.beginPath(); x.ellipse(0, 0, 8, 18, 0, 0, 7); x.stroke(); x.beginPath(); x.moveTo(-18, 0); x.lineTo(18, 0); x.stroke(); }
  else if (k === "tel") { x.beginPath(); x.moveTo(-14, -16); x.quadraticCurveTo(-20, 4, 4, 18); x.lineWidth = 10; x.stroke(); x.lineWidth = 6; x.fillRect(-18, -20, 10, 10); x.fillRect(6, 12, 10, 10); }
  else if (k === "pin") { x.beginPath(); x.arc(0, -6, 13, Math.PI * 0.85, Math.PI * 2.15); x.lineTo(0, 18); x.closePath(); x.fill(); x.fillStyle = "#efeee5"; x.beginPath(); x.arc(0, -6, 5, 0, 7); x.fill(); }
  else if (k === "chat") { x.beginPath(); x.roundRect(-18, -15, 36, 26, 8); x.stroke(); x.beginPath(); x.moveTo(-8, 11); x.lineTo(-14, 20); x.lineTo(2, 11); x.stroke(); }
  x.restore();
}
// la barra del buscador genérico (crema, borde gris, lupa) con lo que se buscó
function barraBusca(x, W, Y, txt) {
  x.fillStyle = "#ffffff"; x.strokeStyle = "#b4b2a3"; x.lineWidth = 5; x.beginPath(); x.roundRect(26, Y, W - 52, 96, 48); x.fill(); x.stroke();
  icono(x, "lupa", 82, Y + 48, 1.15, GRIS_T);
  x.fillStyle = NAVY_T; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(700, 50); x.fillText(txt, 130, Y + 50);
}
// el frente del local dibujado (la foto de la ficha): galpón navy, cartel crema, portón
function fotoFrente(x, X, Y, w, h, abierto) {
  x.save(); x.beginPath(); x.roundRect(X, Y, w, h, 26); x.clip();
  x.fillStyle = "#cfe0e6"; x.fillRect(X, Y, w, h);
  x.fillStyle = "#1f3254"; x.fillRect(X + w * 0.1, Y + h * 0.28, w * 0.8, h * 0.72);
  for (let i = 0; i < 14; i++) { x.fillStyle = "#2c4268"; x.fillRect(X + w * 0.1 + i * (w * 0.8 / 14), Y + h * 0.28, 6, h * 0.72); }
  x.fillStyle = "#efeee5"; x.fillRect(X + w * 0.18, Y + h * 0.33, w * 0.64, h * 0.16);
  x.fillStyle = NAVY_T; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "MATERIALES GUSTAVO", 900, h * 0.11, w * 0.58); x.fillText("MATERIALES GUSTAVO", X + w / 2, Y + h * 0.415);
  x.fillStyle = abierto ? "#d9d7c9" : "#16243d"; x.fillRect(X + w * 0.36, Y + h * 0.56, w * 0.28, h * 0.44);
  if (!abierto) { x.strokeStyle = "#2c4268"; x.lineWidth = 4; for (let k = 1; k < 9; k++) { x.beginPath(); x.moveTo(X + w * 0.36, Y + h * 0.56 + k * h * 0.05); x.lineTo(X + w * 0.64, Y + h * 0.56 + k * h * 0.05); x.stroke(); } }
  x.fillStyle = "#b4b2a3"; x.fillRect(X, Y + h - 16, w, 16);
  x.restore();
}
// una fila con ícono a la izquierda
function fila(x, W, Y, ico, txt, { color = NAVY_T, px = 46, peso = 700, tacha = 0 } = {}) {
  icono(x, ico, 70, Y, 1.1, color === ROJO_T ? ROJO_T : NAVY2_T);
  x.fillStyle = color; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, txt, peso, px, W - 150); x.fillText(txt, 118, Y + 2);
  if (tacha > 0) { const w = x.measureText(txt).width; x.strokeStyle = ROJO_T; x.lineWidth = 8; x.lineCap = "round"; x.beginPath(); x.moveTo(112, Y + 2); x.lineTo(112 + (w + 12) * cl(tacha), Y + 2); x.stroke(); }
}
// ---- la ficha del buscador (vieja: cerrado y el horario del padre; nueva: abierto, el horario de verdad, la página) ----
function dibujarFicha(x, W, H, { nueva = 0, toca = 0, ox = 0 } = {}) {
  x.save(); x.translate(ox, 0);
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  barraBusca(x, W, 34, "ferretería");
  fotoFrente(x, 26, 160, W - 52, 270, nueva);
  x.fillStyle = NAVY_T; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "Materiales Gustavo", 900, 66, W - 70); x.fillText("Materiales Gustavo", 32, 486);
  x.fillStyle = GRIS_T; x.font = F(700, 44); x.fillText("Ferretería y corralón", 34, 548);
  // el estado: el chip grande
  if (!nueva) {
    x.fillStyle = ROJO_T; x.beginPath(); x.roundRect(26, 600, W - 52, 168, 30); x.fill();
    x.fillStyle = "#ffffff"; x.textAlign = "center"; x.font = F(900, 84); x.fillText("Cerrado", W / 2, 654); x.font = F(800, 50); x.fillText("Abre a las 10:00", W / 2, 726);
    fila(x, W, 830, "reloj", "Lun a vie 10:00 a 19:00");
    fila(x, W, 912, "mundo", "Sitio web: no tiene", { color: "#7a7f8c" });
    fila(x, W, 994, "tel", "2 9·· ····");
    x.fillStyle = NAVY2_T; x.beginPath(); x.roundRect(26, 1090, (W - 70) / 2, 120, 60); x.fill(); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.font = F(900, 50); x.fillText("Llamar", 26 + (W - 70) / 4, 1152);
    x.strokeStyle = NAVY2_T; x.lineWidth = 6; x.beginPath(); x.roundRect(44 + (W - 70) / 2, 1090, (W - 70) / 2, 120, 60); x.stroke(); x.fillStyle = NAVY2_T; ajustar(x, "Cómo llegar", 900, 46, (W - 70) / 2 - 30); x.fillText("Cómo llegar", 44 + (W - 70) * 0.75, 1152);
  } else {
    x.fillStyle = VERDE_T; x.strokeStyle = NAVY_T; x.lineWidth = 7; x.beginPath(); x.roundRect(26, 600, W - 52, 168, 30); x.fill(); x.stroke();
    x.fillStyle = NAVY_T; x.textAlign = "center"; x.font = F(900, 84); x.fillText("Abierto", W / 2, 654); x.font = F(800, 50); x.fillText("Cierra a las 18:30", W / 2, 726);
    fila(x, W, 830, "reloj", "Lun a vie 7:30 a 18:30");
    fila(x, W, 900, "reloj", "Sáb 8:00 a 13:00", { color: GRIS_T });
    // los tres botones: Sitio web (resaltado), WhatsApp, Cómo llegar
    const bw = (W - 52 - 24) / 3;
    [["Sitio web", VERDE_T, NAVY_T], ["WhatsApp", NAVY2_T, "#efeee5"], ["Cómo llegar", NAVY2_T, "#efeee5"]].forEach(([tx, fo, ti], i) => {
      const X = 26 + i * (bw + 12), Yb = 990, s = i === 0 ? 1 - 0.06 * Math.sin(Math.PI * cl(toca)) : 1;
      x.save(); x.translate(X + bw / 2, Yb + 100); x.scale(s, s);
      x.fillStyle = fo; x.strokeStyle = NAVY_T; x.lineWidth = 6; x.beginPath(); x.roundRect(-bw / 2, -100, bw, 200, 30); x.fill(); if (i === 0) x.stroke();
      icono(x, ["mundo", "chat", "pin"][i], 0, -38, 1.5, ti === "#efeee5" ? "#efeee5" : NAVY_T);
      x.fillStyle = ti; x.textAlign = "center"; ajustar(x, tx, 900, 42, bw - 16); x.fillText(tx, 0, 46); x.restore();
    });
    if (toca > 0 && toca < 1) { x.strokeStyle = "rgba(11,18,32,0.5)"; x.lineWidth = 10; x.beginPath(); x.arc(26 + bw / 2, 1090, 30 + 90 * toca, 0, 7); x.stroke(); }
  }
  x.restore();
}
// ---- la página de Materiales Gustavo en el celular (liviana: aparece entera de una) ----
const RUBROS = ["Sanitaria", "Electricidad", "Pinturas", "Herramientas", "Materiales"];
function dibujarPagina(x, W, H, { ox = 0, toca = 0 } = {}) {
  x.save(); x.translate(ox, 0);
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  x.fillStyle = NAVY2_T; x.fillRect(0, 0, W, 210); x.fillStyle = VERDE_T; x.fillRect(0, 210, W, 12);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "Materiales Gustavo", 900, 68, W - 64); x.fillText("Materiales Gustavo", 32, 86);
  x.fillStyle = "#b9c3d3"; x.font = F(700, 46); x.fillText("Ferretería y corralón", 34, 158);
  // abierto ahora + horario
  x.fillStyle = VERDE_T; x.strokeStyle = NAVY_T; x.lineWidth = 6; x.beginPath(); x.roundRect(28, 252, 440, 92, 46); x.fill(); x.stroke();
  x.fillStyle = NAVY_T; x.font = F(900, 52); x.fillText("Abierto ahora", 60, 300);
  x.fillStyle = NAVY_T; x.font = F(800, 46); x.fillText("Lun a vie 7:30 a 18:30", 32, 394); x.fillStyle = GRIS_T; x.fillText("Sáb 8:00 a 13:00", 32, 452);
  // los rubros en chips crema
  let cx = 28, cy = 512;
  RUBROS.forEach((r) => { x.font = F(800, 42); const w = x.measureText(r).width + 48; if (cx + w > W - 24) { cx = 28; cy += 80; } x.fillStyle = "#ffffff"; x.strokeStyle = "#b4b2a3"; x.lineWidth = 5; x.beginPath(); x.roundRect(cx, cy, w, 64, 32); x.fill(); x.stroke(); x.fillStyle = NAVY2_T; x.fillText(r, cx + 24, cy + 34); cx += w + 14; });
  // el mapa dibujado: calles crema sobre verde gris, el pin verde
  const MY = cy + 96, MH = 300;
  x.save(); x.beginPath(); x.roundRect(28, MY, W - 56, MH, 26); x.clip();
  x.fillStyle = "#a9bba9"; x.fillRect(28, MY, W - 56, MH);
  x.strokeStyle = "#efeee5"; x.lineCap = "butt";
  for (const [a, b, c, d, lw] of [[28, MY + 110, W - 28, MY + 70, 26], [28, MY + 240, W - 28, MY + 250, 20], [180, MY, 230, MY + MH, 22], [520, MY, 480, MY + MH, 26]]) { x.lineWidth = lw; x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); }
  x.fillStyle = "#93a893"; x.fillRect(260, MY + 120, 180, 100);
  x.restore();
  x.save(); x.translate(360, MY + 150); x.scale(2.4, 2.4); x.fillStyle = NAVY_T; x.beginPath(); x.arc(0, -8, 16, Math.PI * 0.85, Math.PI * 2.15); x.lineTo(0, 20); x.closePath(); x.fill(); x.fillStyle = VERDE_T; x.beginPath(); x.arc(0, -8, 12, Math.PI * 0.85, Math.PI * 2.15); x.lineTo(0, 15); x.closePath(); x.fill(); x.fillStyle = NAVY_T; x.beginPath(); x.arc(0, -8, 4.5, 0, 7); x.fill(); x.restore();
  // el botón grande
  const BY = MY + MH + 34, s = 1 - 0.05 * Math.sin(Math.PI * cl(toca));
  x.save(); x.translate(W / 2, BY + 70); x.scale(s, s);
  x.fillStyle = VERDE_T; x.strokeStyle = NAVY_T; x.lineWidth = 8; x.beginPath(); x.roundRect(-W / 2 + 28, -70, W - 56, 140, 70); x.fill(); x.stroke();
  icono(x, "chat", -W / 2 + 100, 2, 1.6, NAVY_T);
  x.fillStyle = NAVY_T; x.textAlign = "left"; ajustar(x, "Escribinos por WhatsApp", 900, 48, W - 220); x.fillText("Escribinos por WhatsApp", -W / 2 + 150, 4);
  x.restore();
  if (toca > 0 && toca < 1) { x.strokeStyle = "rgba(11,18,32,0.5)"; x.lineWidth = 10; x.beginPath(); x.arc(W / 2, BY + 70, 30 + 110 * toca, 0, 7); x.stroke(); }
  x.restore();
}
// ---- el chat genérico con Materiales Gustavo: la pregunta de Rulo y "Te lo separo." ----
function partir(x, txt, ancho) { const ws = txt.split(" "), ls = []; let l = ""; for (const w of ws) { const p = l ? l + " " + w : w; if (x.measureText(p).width > ancho && l) { ls.push(l); l = w; } else l = p; } if (l) ls.push(l); return ls; }
function dibujarChat(x, W, H, { ox = 0, msg = 1, resp = 0 } = {}) {
  x.save(); x.translate(ox, 0);
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  fecha(x, W, 214, "HOY 7:41");
  // la de Rulo (saliente, a la derecha, navy claro)
  x.font = F(800, 50); const ls = partir(x, "Gustavo, ¿tenés llave de paso de 3/4, dos flexibles y teflón?", W - 200);
  const hR = ls.length * 64 + 110, Xr = 110, Yr = 316 + (1 - eo(cl(msg))) * 60;
  if (msg > 0) {
    x.globalAlpha = cl(msg * 2);
    x.fillStyle = "#d9e6c9"; x.strokeStyle = NAVY2_T; x.lineWidth = 5; x.beginPath(); x.roundRect(Xr, Yr, W - Xr - 26, hR, [34, 8, 34, 34]); x.fill(); x.stroke();
    x.fillStyle = NAVY_T; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 50); ls.forEach((l, i) => x.fillText(l, Xr + 30, Yr + 52 + i * 64));
    x.fillStyle = GRIS_T; x.textAlign = "right"; x.font = F(700, 40); x.fillText("7:41", W - 120, Yr + hR - 38); tilde(x, W - 82, Yr + hR - 40, 30, resp > 0 ? "#3fa60a" : "#7a7f8c", 7); tilde(x, W - 62, Yr + hR - 40, 30, resp > 0 ? "#3fa60a" : "#7a7f8c", 7);
    x.globalAlpha = 1;
  }
  // la respuesta de Gustavo (entrante, blanca)
  if (resp > 0) {
    const Y2 = Yr + hR + 40 + (1 - eo(cl(resp))) * 60, w2 = W - 140, h2 = 250;
    x.globalAlpha = cl(resp * 2);
    x.fillStyle = "#ffffff"; x.strokeStyle = NAVY2_T; x.lineWidth = 5; x.beginPath(); x.roundRect(26, Y2, w2, h2, [8, 34, 34, 34]); x.fill(); x.stroke();
    x.fillStyle = NAVY_T; x.textAlign = "left"; x.font = F(900, 66); x.fillText("Te lo separo.", 60, Y2 + 70);
    x.fillStyle = GRIS_T; x.font = F(700, 48); x.fillText("Ya estamos abiertos.", 60, Y2 + 150);
    x.textAlign = "right"; x.font = F(700, 40); x.fillText("7:41", 26 + w2 - 30, Y2 + h2 - 34);
    x.globalAlpha = 1;
  }
  // la barra de escribir
  x.fillStyle = "#ffffff"; x.strokeStyle = "#b4b2a3"; x.lineWidth = 5; x.beginPath(); x.roundRect(26, H - 130, W - 52, 100, 50); x.fill(); x.stroke();
  x.fillStyle = "#9a9ea8"; x.textAlign = "left"; x.font = F(700, 44); x.fillText("Mensaje", 70, H - 78);
  cabecera(x, W, AVATAR.gustavo, "Materiales Gustavo", "en línea");
  x.restore();
}
// ---- el editor de la ficha en la tablet (1000 x 1430) ----
function dibujarEditor(x, W, H, { hor = 0, tel = 0, web = 0, guarda = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  enc(x, W, "Tu ficha en el buscador", "Materiales Gustavo");
  const caja2 = (Y, h, ok) => { x.fillStyle = ok ? "#e5f5da" : "#ffffff"; x.strokeStyle = ok ? "#3fa60a" : "#b4b2a3"; x.lineWidth = ok ? 9 : 5; x.beginPath(); x.roundRect(30, Y, W - 60, h, 32); x.fill(); x.stroke(); };
  const tit = (Y, txt) => { x.fillStyle = GRIS_T; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 46); x.fillText(txt, 64, Y); };
  // el horario
  caja2(226, 400, hor >= 1);
  tit(282, "Horario");
  x.fillStyle = hor > 0 ? "#a0a3ab" : NAVY_T; x.font = F(800, 58); x.fillText("Lun a vie 10:00 a 19:00", 64, 362);
  if (hor > 0) { const w = x.measureText("Lun a vie 10:00 a 19:00").width; x.strokeStyle = ROJO_T; x.lineWidth = 10; x.lineCap = "round"; x.beginPath(); x.moveTo(58, 364); x.lineTo(58 + (w + 14) * cl(hor * 1.6), 364); x.stroke(); }
  if (hor >= 0.6) { const a = cl((hor - 0.6) / 0.4); x.globalAlpha = a; x.fillStyle = NAVY_T; x.font = F(900, 62); x.fillText("Lun a vie 7:30 a 18:30", 64, 466); x.fillText("Sáb 8:00 a 13:00", 64, 550); tilde(x, W - 110, 506, 70, "#3fa60a", 16); x.globalAlpha = 1; }
  // el teléfono
  caja2(656, 290, tel >= 1);
  tit(712, "Teléfono");
  x.fillStyle = tel > 0 ? "#a0a3ab" : NAVY_T; x.font = F(800, 56); x.fillText("Fijo 2 9·· ····", 64, 790);
  if (tel > 0) { const w = x.measureText("Fijo 2 9·· ····").width; x.strokeStyle = ROJO_T; x.lineWidth = 10; x.beginPath(); x.moveTo(58, 792); x.lineTo(58 + (w + 14) * cl(tel * 1.6), 792); x.stroke(); }
  if (tel >= 0.6) { x.globalAlpha = cl((tel - 0.6) / 0.4); x.fillStyle = NAVY_T; ajustar(x, "WhatsApp de Gustavo", 900, 58, W - 220); x.fillText("WhatsApp de Gustavo", 64, 880); tilde(x, W - 110, 866, 70, "#3fa60a", 16); x.globalAlpha = 1; }
  // el sitio web
  caja2(976, 190, web >= 1);
  tit(1032, "Sitio web");
  x.fillStyle = web >= 1 ? NAVY_T : "#7a7f8c"; x.font = F(900, 58); x.fillText(web >= 1 ? "Página agregada" : "No tiene", 64, 1112); if (web >= 1) tilde(x, W - 110, 1100, 70, "#3fa60a", 16);
  // guardar
  if (guarda >= 1) { x.fillStyle = NAVY2_T; x.strokeStyle = VERDE_T; x.lineWidth = 10; x.beginPath(); x.roundRect(30, 1214, W - 60, 160, 80); x.fill(); x.stroke(); x.fillStyle = VERDE_T; x.textAlign = "center"; x.font = F(900, 72); const tw = x.measureText("Guardado").width; x.fillText("Guardado", W / 2 - 40, 1296); tilde(x, W / 2 - 40 + tw / 2 + 60, 1296, 62, VERDE_T, 15); }
  else boton(x, 30, 1214, W - 60, 160, "Guardar", { px: 72 });
}
// ---- el ticket (Q3k): Materiales Gustavo · Rulo · todo acá, $ 3.990 ----
const KW = 1000, KH = 1340;
function dibujarTicket(x, { sale = 1, circ = 0 }) {
  x.clearRect(0, 0, KW, KH);
  const w = 720, h = 1180, y0 = 70 + (1 - eo(cl(sale))) * 420;
  x.save(); x.translate(KW / 2, y0); x.rotate(-0.025);
  x.fillStyle = "rgba(5,10,20,0.35)"; x.fillRect(-w / 2 + 18, 18, w, h);
  x.fillStyle = "#f6f3e6"; x.beginPath(); x.moveTo(-w / 2, 0);
  for (let d = 0; d < 30; d++) { x.lineTo(-w / 2 + (d + 0.5) * (w / 30), -14); x.lineTo(-w / 2 + (d + 1) * (w / 30), 0); }
  x.lineTo(w / 2, h); for (let d = 30; d > 0; d--) { x.lineTo(-w / 2 + (d - 0.5) * (w / 30), h + 14); x.lineTo(-w / 2 + (d - 1) * (w / 30), h); }
  x.closePath(); x.fill();
  x.fillStyle = NAVY_T; x.textAlign = "center"; x.textBaseline = "middle";
  x.font = F(900, 56); x.fillText("MATERIALES GUSTAVO", 0, 76);
  x.font = FM(600, 46); x.fillStyle = GRIS_T; x.fillText("Lunes 7:55", 0, 142);
  x.strokeStyle = NAVY_T; x.lineWidth = 4; x.setLineDash([12, 9]); x.beginPath(); x.moveTo(-w / 2 + 30, 186); x.lineTo(w / 2 - 30, 186); x.stroke(); x.setLineDash([]);
  x.fillStyle = NAVY2_T; x.beginPath(); x.roundRect(-w / 2 + 30, 214, w - 60, 100, 16); x.fill(); x.fillStyle = "#efeee5"; x.font = F(900, 64); x.fillText("RULO", 0, 266);
  x.fillStyle = NAVY_T; x.font = FM(600, 50); x.textAlign = "left";
  ["Llave de paso 3/4", "Flexibles ×2", "Codos ×2", "Teflón"].forEach((l, i) => x.fillText(l, -w / 2 + 44, 392 + i * 84));
  x.strokeStyle = NAVY_T; x.lineWidth = 4; x.setLineDash([12, 9]); x.beginPath(); x.moveTo(-w / 2 + 30, 740); x.lineTo(w / 2 - 30, 740); x.stroke(); x.setLineDash([]);
  x.font = FM(600, 52); x.fillText("TOTAL", -w / 2 + 44, 820);
  x.textAlign = "right"; x.font = F(900, 110); x.fillText("$ 3.990", w / 2 - 40, 930);
  x.textAlign = "center"; x.font = FM(500, 44); x.fillStyle = GRIS_T; x.fillText("Abrimos 7:30", 0, 1060);
  if (circ > 0) { x.strokeStyle = "#3fa60a"; x.lineWidth = 14; x.lineCap = "round"; x.beginPath(); x.ellipse(110, 928, 250, 92, -0.03, Math.PI * 0.9, Math.PI * 0.9 + Math.PI * 2.08 * cl(circ)); x.stroke(); }
  x.restore();
}
