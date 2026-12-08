// ================= PANTALLAS =================
function iconoLlave(x, cx, cy, r, color = "#efeee5") {
  x.strokeStyle = color; x.fillStyle = color; x.lineWidth = r * 0.22; x.lineCap = "round";
  x.beginPath(); x.arc(cx - r * 0.35, cy, r * 0.32, 0, 7); x.stroke();
  x.beginPath(); x.moveTo(cx - r * 0.03, cy); x.lineTo(cx + r * 0.62, cy); x.moveTo(cx + r * 0.42, cy); x.lineTo(cx + r * 0.42, cy + r * 0.28); x.moveTo(cx + r * 0.6, cy); x.lineTo(cx + r * 0.6, cy + r * 0.22); x.stroke();
}
function pantHora(x, w, h, hora, dia) { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 150); x.fillText(hora, w / 2, 400); x.font = F(700, 52); x.fillStyle = "#b9cde0"; x.fillText(dia, w / 2, 520); }
// ---- el celular de Diego (600 × 1200): la agenda (Q1) ----
let claveD = "";
function dibujarPantD(t) {
  const enQ = t >= P2 && t < T.q1b;
  const n = enQ ? T.campo.filter((a) => t >= a).length : 0, toca = enQ && t >= T.guarda && t < T.aviso, av = enQ && t >= T.aviso, pide = enQ && t >= T.pide && t < T.enviado, env = enQ && t >= T.enviado;
  const avU = av ? eo(sg(t, T.aviso, T.aviso + 0.2)) : 0;
  const clave = `${enQ}|${n}|${toca}|${Math.round(avU * 10)}|${pide}|${env}`; if (clave === claveD) return; claveD = clave;
  const { x } = pantD.userData, w = 600, h = 1200;
  if (!enQ) { pantHora(x, w, h, "10:02", "sábado"); pantD.needsUpdate = true; return; }
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, w, 8);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 58); x.fillText("Nueva visita", 36, 62); x.fillStyle = "#b9cde0"; x.font = F(700, 34); x.fillText("Agenda · Diego", 38, 118);
  const filas = [["Propiedad", "Punta Carretas · 4A", "2 dorm."], ["Cuándo", "Sáb 10:00", ""], ["Quiénes", "Martín y Ana", ""]];
  filas.forEach(([k, v, v2], i) => {
    const y = 186 + i * 176, lleno = i < n;
    rr(x, 24, y, w - 48, 158, 22, "#ffffff", lleno ? "#9fd27a" : "#d9d7c9", lleno ? 6 : 4);
    x.fillStyle = "#59606c"; x.font = F(700, 34); x.fillText(k, 48, y + 40);
    if (lleno) { x.fillStyle = "#0b1220"; ajustar(x, v, 800, 50, w - 110); x.fillText(v, 48, y + 92); if (v2) { x.fillStyle = "#1f3254"; x.font = F(700, 34); x.fillText(v2, 48, y + 134); } }
    else { x.fillStyle = "#c9ccd2"; x.fillRect(48, y + 84, 260, 22); }
  });
  rr(x, 24, 740, w - 48, 120, 28, toca ? "#3fa60a" : n >= 3 ? "#5ce611" : "#c9ccd2", "#0b1220", 7); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 60); x.fillText("Guardar", w / 2, 802); x.textAlign = "left";
  if (toca) { x.strokeStyle = "rgba(11,18,32,0.5)"; x.lineWidth = 8; x.beginPath(); x.arc(w / 2 + 160, 800, 40, 0, 7); x.stroke(); }
  if (av) {
    // el aviso baja desde arriba y tapa la agenda
    const y0 = lerp(-560, 176, avU);
    x.fillStyle = `rgba(11,18,32,${0.45 * avU})`; x.fillRect(0, 158, w, h);
    rr(x, 18, y0, w - 36, 900, 34, "#ffffff", "#c7655b", 12);
    x.fillStyle = "#c7655b"; x.beginPath(); x.arc(84, y0 + 92, 50, 0, 7); x.fill(); iconoLlave(x, 86, y0 + 92, 48);
    x.fillStyle = "#c7655b"; x.textAlign = "left"; ajustar(x, "Llave PTC-07:", 900, 50, w - 190); x.fillText("Llave PTC-07:", 152, y0 + 66); ajustar(x, "afuera", 900, 56, w - 190); x.fillText("afuera", 152, y0 + 124);
    x.fillStyle = "#0b1220"; x.font = F(800, 44); x.fillText("La tiene Romina", 44, y0 + 234); x.fillStyle = "#1f3254"; x.font = F(700, 38); x.fillText("desde jue 16:20", 44, y0 + 292);
    x.strokeStyle = "#d9d7c9"; x.lineWidth = 4; x.beginPath(); x.moveTo(40, y0 + 346); x.lineTo(w - 40, y0 + 346); x.stroke();
    x.fillStyle = "#59606c"; x.font = F(700, 36); x.fillText("Copia: Ramón, portero", 44, y0 + 400); x.fillStyle = "#3fa60a"; x.beginPath(); x.arc(w - 74, y0 + 400, 26, 0, 7); x.fill(); tilde(x, w - 74, y0 + 402, 28, "#0b1220");
    if (!env) {
      rr(x, 40, y0 + 470, w - 80, 150, 30, pide ? "#3fa60a" : "#5ce611", "#0b1220", 7); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 44); x.fillText("Pedirle que", w / 2, y0 + 520); x.fillText("la devuelva", w / 2, y0 + 572); x.textAlign = "left";
      if (pide) { x.strokeStyle = "rgba(11,18,32,0.5)"; x.lineWidth = 8; x.beginPath(); x.arc(w / 2 + 150, y0 + 545, 40, 0, 7); x.stroke(); }
    } else {
      rr(x, 40, y0 + 470, w - 80, 150, 30, "#16243d", "#5ce611", 7);
      x.fillStyle = "#5ce611"; x.beginPath(); x.arc(104, y0 + 545, 40, 0, 7); x.fill(); tilde(x, 104, y0 + 548, 44, "#0b1220");
      x.fillStyle = "#5ce611"; x.font = F(900, 42); x.fillText("Aviso enviado", 162, y0 + 522); x.fillStyle = "#efeee5"; x.font = F(800, 40); x.fillText("a Romina", 162, y0 + 572);
    }
    x.fillStyle = "#1f3254"; x.font = F(700, 34); x.fillText("Visita: sáb 10:00 · 4A", 44, y0 + 690); x.fillText("Martín y Ana", 44, y0 + 740);
  }
  pantD.needsUpdate = true;
}
// ---- el celular de Romina (600 × 1200): la llamada con Diego en altavoz (P2) · el aviso de "Llaves" (Q1b) ----
let claveR = "";
function dibujarPantR(t) {
  const modo = t < P1 ? "llamada" : "aviso";
  const seg = modo === "llamada" ? 34 + Math.floor(Math.max(0, t - T.p2)) : 0;
  const clave = `${modo}|${seg}`; if (clave === claveR) return; claveR = clave;
  const { x } = pantR.userData, w = 600, h = 1200;
  if (modo === "llamada") {
    x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.textAlign = "center"; x.textBaseline = "middle";
    avatar(x, AVATAR.diego, w / 2, 300, 140);
    x.fillStyle = "#efeee5"; x.font = F(900, 74); x.fillText("Diego", w / 2, 520);
    x.fillStyle = "#5ce611"; x.font = F(800, 50); x.fillText(`0:${String(seg).padStart(2, "0")}`, w / 2, 600);
    x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2 - 150, 880, 76, 0, 7); x.fill(); parlante(x, w / 2 - 150, 880, 56);
    x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2 + 150, 880, 76, 0, 7); x.fill();
    x.strokeStyle = "#efeee5"; x.lineWidth = 18; x.lineCap = "round"; x.beginPath(); x.arc(w / 2 + 150, 900, 36, Math.PI * 1.15, Math.PI * 1.85); x.stroke();
    x.fillStyle = "#efeee5"; x.font = F(700, 40); x.fillText("altavoz", w / 2 - 150, 1000); x.fillText("colgar", w / 2 + 150, 1000);
  } else {
    x.fillStyle = "#e6e4da"; x.fillRect(0, 0, w, h);
    cabChat(x, w, AVATAR.sp, "Silvana Propiedades", "Llaves · aviso", true);
    // un solo globo, genérico
    const L = [["Diego necesita", 46, 900, "#0b1220"], ["la llave PTC-07", 46, 900, "#0b1220"], ["Punta Carretas · 4A", 40, 700, "#1f3254"], ["Para: sáb 10:00", 40, 700, "#1f3254"], ["Devolvela al", 44, 900, "#3fa60a"], ["tablero hoy", 44, 900, "#3fa60a"]];
    rr(x, 22, 200, w - 44, 620, 30, "#ffffff", "#d9d7c9", 5);
    x.fillStyle = "#16243d"; x.beginPath(); x.arc(84, 270, 42, 0, 7); x.fill(); iconoLlave(x, 86, 270, 40);
    x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#59606c"; x.font = F(800, 34); x.fillText("Llaves", 142, 270);
    let y = 360; for (const [l, px, pw, c] of L) { x.fillStyle = c; x.font = F(pw, px); x.fillText(l, 50, y); y += px * 1.32; if (l === "la llave PTC-07" || l === "Para: sáb 10:00") y += 20; }
    x.fillStyle = "#59606c"; x.font = F(700, 32); x.textAlign = "right"; x.fillText("17:00", w - 50, 790); x.textAlign = "left";
  }
  pantR.needsUpdate = true;
}
// ---- la tablet del tablero (800 × 1100): el registro al escanear (Q2 y Q2s) ----
let claveT = "";
function dibujarPantT(t) {
  let modo = "espera";
  if (t >= T.q2 && t < T.q2s) modo = t >= T.escanea ? "devuelta" : "espera";
  else if (t >= T.q2s && t < T.q3) modo = t >= T.escanea2 ? "retirada" : "espera";
  else if (t >= T.q4) modo = t >= T.pip ? "devuelta2" : "espera";
  const res = modo === "devuelta" && t >= T.reservada;
  const clave = `${modo}|${res}`; if (clave === claveT) return; claveT = clave;
  const { x } = pantT.userData, w = 800, h = 1100;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, w, 10);
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(84, 76, 48, 0, 7); x.fill(); iconoLlave(x, 86, 76, 46, "#0b1220");
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 62); x.fillText("Llaves", 156, 76);
  if (modo === "espera") {
    x.fillStyle = "#1f3254"; x.textAlign = "center"; x.font = F(800, 58); x.fillText("Escaneá la etiqueta", w / 2, 300);
    x.strokeStyle = "#16243d"; x.lineWidth = 16; const a = w / 2 - 170, b = 400, s = 340, k = 80;
    for (const [px, py, dx, dy] of [[a, b, 1, 1], [a + s, b, -1, 1], [a, b + s, 1, -1], [a + s, b + s, -1, -1]]) { x.beginPath(); x.moveTo(px + dx * k, py); x.lineTo(px, py); x.lineTo(px, py + dy * k); x.stroke(); }
    dibujarQR(x, a + 60, b + 60, s - 120, 3);
    pantT.needsUpdate = true; return;
  }
  // la ficha de la llave
  rr(x, 30, 196, w - 60, 200, 30, "#ffffff", "#16243d", 7);
  rr(x, 56, 222, 300, 92, 16, "#16243d"); x.fillStyle = "#5ce611"; x.textAlign = "left"; x.font = F(900, 70); x.fillText("PTC-07", 80, 270);
  x.fillStyle = "#0b1220"; x.font = F(800, 52); x.fillText("Punta Carretas 4A", 60, 356);
  const fila = (y, txt, sub, ok, color = "#0b1220") => {
    rr(x, 30, y, w - 60, 168, 28, ok ? "#e9f8dc" : "#ffffff", ok ? "#5ce611" : "#d9d7c9", ok ? 9 : 5);
    if (ok) { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w - 98, y + 84, 46, 0, 7); x.fill(); tilde(x, w - 98, y + 88, 50, "#0b1220"); }
    x.fillStyle = color; ajustar(x, txt, 900, 56, w - (ok ? 220 : 120)); x.fillText(txt, 60, y + 60);
    x.fillStyle = "#1f3254"; ajustar(x, sub, 700, 44, w - (ok ? 220 : 120)); x.fillText(sub, 60, y + 124);
  };
  if (modo === "devuelta" || modo === "devuelta2") {
    fila(426, modo === "devuelta" ? "Devuelta 18:30" : "Devuelta 11:10", modo === "devuelta" ? "Romina · al tablero" : "Diego · al tablero", true, "#3fa60a");
    if (res) fila(620, "Reservada:", "Diego · sáb 10:00", false);
    if (modo === "devuelta2") fila(620, "Visita hecha", "Martín y Ana · reservado", false);
  } else {
    fila(426, "Retirada 9:30", "Diego", true, "#3fa60a");
    fila(620, "Para: visita 10:00", "Martín y Ana", false);
    rr(x, 30, 814, w - 60, 130, 28, "#16243d"); x.fillStyle = "#efeee5"; x.font = F(800, 46); x.fillText("Devolver antes de:", 60, 862); x.fillStyle = "#5ce611"; x.font = F(900, 54); x.fillText("13:00", 60, 918);
  }
  pantT.needsUpdate = true;
}
// ---- el monitor de Silvana (1000 × 1600): "Dónde está cada llave" (Q4) ----
let claveMS = "";
function dibujarMS(t) {
  const { x } = pantMS.userData, w = 1000, h = 1600;
  const panel = t >= T.q4;
  const nn = panel ? T.num.filter((a) => t >= a).length : 0, fila = panel && t >= T.fila, res = panel && t >= T.reserv, ru = res ? bk(sg(t, T.reserv, T.reserv + 0.22)) : 0;
  const clave = `${panel}|${nn}|${fila}|${Math.round(ru * 10)}`; if (clave === claveMS) return; claveMS = clave;
  x.textBaseline = "middle"; x.textAlign = "left";
  if (!panel) {
    x.fillStyle = "#e6e4da"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 190); x.fillStyle = "#efeee5"; x.font = F(900, 74); x.fillText("Propiedades", 44, 96);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) { const a = 30 + c * 480, b = 230 + r * 340; rr(x, a, b, 460, 316, 24, "#ffffff", "#d9d7c9", 5); x.fillStyle = "#bfe0f0"; x.fillRect(a + 18, b + 18, 424, 170); x.fillStyle = "#59606c"; x.fillRect(a + 22, b + 214, 250, 22); x.fillStyle = "#3fa60a"; x.fillRect(a + 22, b + 262, 170, 26); }
    pantMS.needsUpdate = true; return;
  }
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 200); x.fillStyle = "#5ce611"; x.fillRect(0, 200, w, 12);
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(96, 100, 58, 0, 7); x.fill(); iconoLlave(x, 98, 100, 56, "#0b1220");
  x.fillStyle = "#efeee5"; ajustar(x, "Dónde está cada llave", 900, 66, w - 220); x.fillText("Dónde está cada llave", 180, 100);
  // los tres números
  const tiles = [["En el tablero", "23", "#5ce611", true], ["Afuera", "2", "#efeee5", false], ["Atrasadas", "0", "#efeee5", false]];
  tiles.forEach(([k, v, c, ok], i) => {
    const a = 26 + i * 322, b = 240;
    rr(x, a, b, 302, 270, 28, "#16243d", i === 0 ? "#5ce611" : "#2c4268", 8);
    x.fillStyle = "#b9cde0"; x.textAlign = "center"; ajustar(x, k, 800, 44, 270); x.fillText(k, a + 151, b + 52);
    if (i < nn) { x.fillStyle = c; x.font = F(900, 140); x.fillText(v, a + (ok ? 120 : 151), b + 170); if (ok) { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(a + 232, b + 168, 38, 0, 7); x.fill(); tilde(x, a + 232, b + 171, 42, "#0b1220"); } }
    x.textAlign = "left";
  });
  // afuera: con quién, para qué y hasta cuándo
  x.fillStyle = "#1f3254"; x.font = F(900, 48); x.fillText("Afuera", 34, 576);
  const af = [["PCA-03 · Paso Carrasco", "Romina · visita 12:00 · vuelve 13:00"], ["CEN-11 · Centro", "Silvana · tasación 11:30 · vuelve 12:30"]];
  af.forEach(([a1, a2], i) => { const y = 616 + i * 186; rr(x, 26, y, w - 52, 168, 24, "#ffffff", "#d9d7c9", 5); x.fillStyle = "#0b1220"; ajustar(x, a1, 900, 54, w - 100); x.fillText(a1, 56, y + 56); x.fillStyle = "#1f3254"; ajustar(x, a2, 700, 44, w - 100); x.fillText(a2, 56, y + 120); });
  // la fila de la PTC-07, resaltada en verde
  if (fila) {
    const y = 1000; rr(x, 18, y, w - 36, 190, 26, "#e9f8dc", "#5ce611", 12);
    x.fillStyle = "#0b1220"; ajustar(x, "PTC-07 · Punta Carretas 4A", 900, 54, w - 120); x.fillText("PTC-07 · Punta Carretas 4A", 50, y + 60);
    x.fillStyle = "#3fa60a"; x.font = F(800, 44); x.fillText("en el tablero", 50, y + 132); let xx = 50 + x.measureText("en el tablero").width + 34; tilde(x, xx, y + 134, 36, "#3fa60a"); x.fillText("· copia: Ramón, portero", xx + 34, y + 132);
  }
  // la ficha de la propiedad con el sello RESERVADO
  { const y = 1230; rr(x, 26, y, w - 52, 330, 28, "#ffffff", "#16243d", 7);
    x.fillStyle = "#bfe0f0"; x.fillRect(52, y + 28, 270, 274); x.strokeStyle = "#16243d"; x.lineWidth = 5; x.strokeRect(52, y + 28, 270, 274);
    x.fillStyle = "#16243d"; x.fillRect(80, y + 150, 214, 100); x.fillStyle = "#5ce611"; x.fillRect(120, y + 176, 60, 34);
    x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText("Punta Carretas", 350, y + 80); x.font = F(800, 50); x.fillText("4A · 2 dorm.", 350, y + 146);
    if (ru > 0) {
      x.save(); x.translate(650, y + 236); x.rotate(-0.08); x.scale(lerp(1.6, 1, ru), lerp(1.6, 1, ru)); x.globalAlpha = Math.min(1, ru * 1.5);
      rr(x, -270, -62, 540, 124, 22, "#5ce611", "#0b1220", 10); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 66); x.fillText("RESERVADO", -36, 4); tilde(x, 210, 6, 56, "#0b1220"); x.restore(); x.textAlign = "left";
    } }
  pantMS.needsUpdate = true;
}
