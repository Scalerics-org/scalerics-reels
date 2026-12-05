// ================= PANTALLAS =================
// ---- el celular de Silvana: la llamada de don Alberto (P3 y Q2), si no, la hora ----
let claveS = "";
function dibujarPantS(t) {
  let modo, seg = 0, toque = -1;
  const llam = (v, a) => { if (t < a) { modo = "llama"; if (t >= a - 0.18) toque = Math.floor(sg(t, a - 0.18, a) * 4); } else { modo = "llamada"; seg = Math.floor(t - a); } };
  if (t >= T.vibra && t < T.p4) llam(T.vibra, T.atiende);
  else if (t >= T.vibra2 && t < T.q3) llam(T.vibra2, T.atiende2);
  else modo = "hora";
  const hora = t < T.p3 ? "10:15" : t < T.p4 ? "9:58" : t < P1 ? "17:40" : t < T.q2 ? "10:15" : t < T.q4 ? "9:58" : "17:40";
  const clave = `${modo}|${seg}|${toque}|${hora}`; if (clave === claveS) return; claveS = clave;
  const { x } = pantS.userData, w = 600, h = 1200;
  if (modo === "llamada") pantLlamada(x, w, h, seg, false); else if (modo === "llama") pantLlamada(x, w, h, -1, false, toque);
  else pantHora(x, w, h, hora, "");
  pantS.needsUpdate = true;
}
// ---- el monitor de Silvana (1000 x 1600) ----
//   parte 1: la lista de propiedades (decorado apagado) · Q1: "Nueva búsqueda · Agustina" que se llena · Q2: la propiedad
//   nueva y "Coincide con 4 búsquedas (de 63)" con los avisos · Q4-Z: "Búsquedas activas"
const BUSQ = [["Zona", "Pocitos o Punta Carretas"], ["Dormitorios", "2"], ["Hasta", "$ 40.000"], ["Garantía", "sí"], ["Mascota", "perro"], ["Teléfono", "099 ··· 418"]];
const COINC = [["Agustina", "2 dorm. · perro"], ["Martín y Ana", "2 dorm. · Pocitos"], ["Valeria G.", "acepta gato"], ["Flia. Méndez", "hasta $ 40.000"]];
let claveMS = "";
function dibujarMS(t) {
  const { x } = pantMS.userData, w = 1000, h = 1600;
  const cab = (titulo, sub, verde = true) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 190); x.fillStyle = verde ? "#5ce611" : "#2c4268"; x.fillRect(0, 190, w, 12); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, titulo, 900, 78, w - 80); x.fillText(titulo, 44, 78); x.fillStyle = verde ? "#5ce611" : "#b9cde0"; ajustar(x, sub, 700, 50, w - 80); x.fillText(sub, 44, 146); };
  const modo = t < P1 ? "lista" : t < T.q2 ? "busq" : t < T.q4 ? "coinc" : "activas";
  let clave;
  x.textBaseline = "middle"; x.textAlign = "left";
  if (modo === "lista") {
    clave = modo; if (clave === claveMS) return; claveMS = clave;
    x.fillStyle = "#e6e4da"; x.fillRect(0, 0, w, h); cab("Correo", "bandeja de entrada · 214", false);
    semilla = 31;
    for (let r = 0; r < 9; r++) { const y = 230 + r * 150; rr(x, 30, y, w - 60, 132, 18, "#ffffff", "#d9d7c9", 4); x.fillStyle = "#59606c"; x.fillRect(64, y + 34, 220 + az() * 160, 24); x.fillStyle = "#b4b2a3"; x.fillRect(64, y + 80, 420 + az() * 300, 18); }
  } else if (modo === "busq") {
    const n = T.campo.filter((a) => t >= a).length, toca = t >= T.guarda && t < T.guardada, ok = t >= T.guardada;
    clave = `${modo}|${n}|${toca}|${ok}`; if (clave === claveMS) return; claveMS = clave;
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); cab("Nueva búsqueda", "Agustina · interesada");
    BUSQ.forEach(([k, v], i) => {
      const y = 232 + i * 160, lleno = i < n;
      rr(x, 30, y, w - 60, 142, 22, "#ffffff", lleno ? "#9fd27a" : "#d9d7c9", lleno ? 6 : 4);
      x.fillStyle = "#59606c"; x.font = F(700, 44); x.fillText(k, 62, y + 46);
      if (lleno) { x.fillStyle = "#0b1220"; ajustar(x, v, 800, 60, w - 230); x.fillText(v, 62, y + 104); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w - 100, y + 71, 42, 0, 7); x.fill(); tilde(x, w - 100, y + 74, 46, "#0b1220"); }
      else { x.fillStyle = "#c9ccd2"; x.fillRect(62, y + 92, 300, 22); }
    });
    if (!ok) {
      rr(x, 30, 1210, w - 60, 170, 30, toca ? "#3fa60a" : n >= 6 ? "#5ce611" : "#c9ccd2", "#0b1220", 8); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 76); x.fillText("Guardar", w / 2, 1298); x.textAlign = "left";
      if (toca) { x.strokeStyle = "rgba(11,18,32,0.5)"; x.lineWidth = 10; x.beginPath(); x.arc(w / 2 + 210, 1295, 50, 0, 7); x.stroke(); x.fillStyle = "rgba(11,18,32,0.3)"; x.beginPath(); x.arc(w / 2 + 210, 1295, 32, 0, 7); x.fill(); }
    } else {
      rr(x, 30, 1190, w - 60, 330, 34, "#16243d", "#5ce611", 10);
      x.fillStyle = "#5ce611"; x.beginPath(); x.arc(118, 1290, 58, 0, 7); x.fill(); tilde(x, 118, 1295, 64, "#0b1220");
      x.fillStyle = "#5ce611"; ajustar(x, "Búsqueda guardada", 900, 70, w - 260); x.fillText("Búsqueda guardada", 200, 1292);
      x.fillStyle = "#efeee5"; x.font = F(700, 50); x.fillText("Le avisamos apenas entre", 72, 1410); x.fillText("una que coincida.", 72, 1470);
    }
  } else if (modo === "coinc") {
    const nc = Math.round(lerp(0, 4, sg(t, T.cuenta[0], T.cuenta[1]))), nf = T.fil.filter((a) => t >= a).length, ne = T.env.filter((a) => t >= a).length, cargada = t >= T.q2i + 0.2;
    clave = `${modo}|${nc}|${nf}|${ne}|${cargada}`; if (clave === claveMS) return; claveMS = clave;
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); cab("Nueva propiedad", "cargada hoy · 10:01");
    // la propiedad: foto + datos
    rr(x, 30, 222, w - 60, 300, 28, "#ffffff", "#16243d", 6);
    fotoLiving(x, 52, 244, 330, 256); x.strokeStyle = "#16243d"; x.lineWidth = 4; x.strokeRect(52, 244, 330, 256);
    x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText("Pocitos", 410, 290); x.font = F(800, 50); x.fillText("2 dorm.", 410, 362);
    x.fillStyle = "#3fa60a"; x.font = F(900, 58); x.fillText("$ 38.000", 410, 430); x.fillStyle = "#1f3254"; x.font = F(700, 40); x.fillText("acepta mascotas", 410, 488);
    if (cargada) {
      rr(x, 30, 548, w - 60, 150, 30, nc ? "#5ce611" : "#d9d7c9", "#0b1220", 8);
      x.fillStyle = "#0b1220"; x.font = F(900, 64); x.fillText(`Coincide con ${nc} búsquedas`, 60, 610); x.font = F(700, 40); x.fillText("de 63 búsquedas activas", 62, 664);
    }
    COINC.forEach(([nom, det], i) => {
      if (i >= nf) return;
      const y = 722 + i * 170, env = i < ne;
      rr(x, 30, y, w - 60, 152, 24, "#ffffff", env ? "#5ce611" : "#9fd27a", env ? 8 : 5);
      x.fillStyle = "#0b1220"; x.font = F(800, 56); x.fillText(nom, 60, y + 52); x.fillStyle = "#1f3254"; x.font = F(700, 42); x.fillText(det, 60, y + 112);
      if (env) { rr(x, w - 400, y + 34, 340, 84, 42, "#16243d"); x.fillStyle = "#5ce611"; x.font = F(800, 38); x.fillText("Aviso enviado", w - 378, y + 77); tilde(x, w - 92, y + 77, 30, "#5ce611", 8); }
      else { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w - 100, y + 76, 38, 0, 7); x.fill(); tilde(x, w - 100, y + 79, 40, "#0b1220"); }
    });
    if (nf >= 4) { x.fillStyle = "#59606c"; x.textAlign = "center"; x.font = F(700, 42); x.fillText("No coinciden: 59 · no se les manda nada", w / 2, 1440 + 20); x.textAlign = "left"; }
  } else {
    clave = modo; if (clave === claveMS) return; claveMS = clave;
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); cab("Búsquedas", "interesados · diciembre");
    const fila = (y, a, b, verde) => { rr(x, 30, y, w - 60, 380, 34, verde ? "#5ce611" : "#ffffff", verde ? "#0b1220" : "#d9d7c9", verde ? 10 : 5); x.fillStyle = verde ? "#0b1220" : "#1f3254"; ajustar(x, a, 800, 70, w - 120); x.fillText(a, 60, y + 96); x.fillStyle = "#0b1220"; x.font = F(900, 170); x.fillText(b, 60, y + 260); };
    fila(240, "Búsquedas activas", "63", false);
    fila(660, "Avisadas esta semana", "11", true);
    rr(x, 30, 1080, w - 60, 300, 34, "#16243d"); x.fillStyle = "#efeee5"; x.font = F(800, 60); x.fillText("Pocitos · 2 dorm.", 60, 1170); x.fillStyle = "#5ce611"; x.font = F(900, 80); x.fillText("ALQUILADO", 60, 1280); tilde(x, w - 120, 1270, 70, "#5ce611", 16);
  }
  pantMS.needsUpdate = true;
}
// ---- el celular de Agustina (Q3): el aviso con las fotos y "Quiero visitarla" → "Visita: martes 18:00 con Diego" ----
let claveA = "";
function dibujarPantA(t) {
  const toca = t >= T.toca && t < T.visita, ok = t >= T.visita, onda = toca ? Math.floor(sg(t, T.toca, T.visita) * 6) : 0, llego = t >= T.vibA;
  const clave = `${toca}|${ok}|${onda}|${llego}`; if (clave === claveA) return; claveA = clave;
  const { x } = pantA.userData, w = 600, h = 1200;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.textBaseline = "middle"; x.textAlign = "left";
  cabChat(x, w, AVATAR.silvana, "Silvana Propiedades", "inmobiliaria", true);
  if (!llego) { pantHora(x, w, h, "10:01", "lunes"); pantA.needsUpdate = true; return; }
  let y = 176;
  y += globoChat(x, w, y, "in", ["Hola, Agustina. Entró uno", "como buscás:"], { px: 38, hora: "10:02", horaPx: 32 }) + 12;
  const ch = 590; rr(x, 22, y, w - 44, ch, 28, "#ffffff", "#16243d", 6);
  // las tres fotos (living grande, dormitorio y balcón)
  x.save(); x.beginPath(); x.roundRect(22, y, w - 44, ch, 28); x.clip();
  fotoLiving(x, 22, y, w - 44, 228); fotoDormitorio(x, 22, y + 232, (w - 48) / 2, 140); fotoBalcon(x, 26 + (w - 48) / 2, y + 232, (w - 48) / 2, 140);
  x.restore();
  x.fillStyle = "#0b1220"; x.font = F(900, 50); x.fillText("Pocitos · 2 dorm.", 46, y + 412);
  x.fillStyle = "#3fa60a"; x.font = F(900, 46); x.fillText("$ 38.000", 46, y + 466); x.fillStyle = "#1f3254"; x.font = F(700, 34); x.fillText("acepta mascotas", 270, y + 466); tilde(x, 540, y + 466, 30, "#3fa60a", 8);
  const by = y + 492;
  if (!ok) {
    rr(x, 40, by, w - 80, 86, 28, toca ? "#3fa60a" : "#5ce611", "#0b1220", 6); x.fillStyle = "#0b1220"; x.font = F(900, 46); x.textAlign = "center"; x.fillText("Quiero visitarla", w / 2, by + 45); x.textAlign = "left";
    if (toca) { x.strokeStyle = "rgba(11,18,32,0.5)"; x.lineWidth = 8; x.beginPath(); x.arc(w / 2 + 140, by + 44, 22 + onda * 10, 0, 7); x.stroke(); x.fillStyle = "rgba(11,18,32,0.35)"; x.beginPath(); x.arc(w / 2 + 140, by + 44, 22, 0, 7); x.fill(); }
  } else {
    rr(x, 40, by, w - 80, 86, 28, "#0b1220"); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(86, by + 43, 28, 0, 7); x.fill(); tilde(x, 86, by + 45, 32, "#0b1220");
    x.fillStyle = "#5ce611"; ajustar(x, "Visita agendada", 900, 44, w - 200); x.fillText("Visita agendada", 128, by + 45);
  }
  y += ch + 14;
  if (ok) globoChat(x, w, y, "in", ["Martes 18:00 con Diego."], { px: 38, hora: "10:02", horaPx: 32, fondo: "#dff5cf" });
  x.fillStyle = "#e2e0d4"; x.fillRect(0, h - 110, w, 110); rr(x, 18, h - 94, w - 130, 78, 38, "#ffffff", "#d9d7c9", 4); x.fillStyle = "#8a8f9a"; x.font = F(700, 34); x.fillText("Mensaje", 44, h - 55);
  x.fillStyle = "#3fa60a"; x.beginPath(); x.arc(w - 58, h - 55, 40, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.beginPath(); x.moveTo(w - 76, h - 74); x.lineTo(w - 34, h - 55); x.lineTo(w - 76, h - 36); x.lineTo(w - 68, h - 55); x.closePath(); x.fill();
  pantA.needsUpdate = true;
}
