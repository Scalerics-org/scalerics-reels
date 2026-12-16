// ================= PANTALLAS =================
function pantHora(x, w, h, hora, dia) { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 150); x.fillText(hora, w / 2, 400); x.font = F(700, 52); x.fillStyle = "#b9cde0"; x.fillText(dia, w / 2, 520); }
// la foto de la mancha (como la sacó Agustina con el celular): techo crema, la lámpara al costado, la mancha (k = tamaño)
function fotoMancha(x, a, b, w, h, k = 1, sem = 3) {
  x.save(); x.beginPath(); x.roundRect(a, b, w, h, 18); x.clip();
  x.fillStyle = "#e9e6dc"; x.fillRect(a, b, w, h);
  x.fillStyle = "#d8d4c6"; x.fillRect(a, b + h * 0.82, w, h * 0.18);
  dibujarMancha(x, a + w * 0.5, b + h * 0.45, Math.min(w, h) * 0.28 * k, sem);
  x.fillStyle = "#0b1220"; x.beginPath(); x.moveTo(a + w * 0.86, b); x.lineTo(a + w * 0.86, b + h * 0.12); x.stroke(); x.beginPath(); x.ellipse(a + w * 0.86, b + h * 0.16, w * 0.07, h * 0.05, 0, Math.PI, 0); x.fill();
  x.restore();
}
function tildes(x, cx, cy, s, color) { tilde(x, cx - s * 0.22, cy, s, color, s * 0.22); tilde(x, cx + s * 0.2, cy, s, color, s * 0.22); }
// ---- el celular de Silvana (600 × 1200): los chats que entran y hunden el de Agustina (P2) · la llamada de don Alberto (P5b) ----
const CHATS = [["Propietario 5C", "¿Me pasás la liquidación?"], ["Martín y Ana", "¿Me pasás el contrato?"], ["Comprobante", "Te mando la transferencia"], ["Visita sábado", "¿A qué hora?"], ["Inquilino 1A", "Se trancó la persiana"], ["Escribanía", "Firmas del martes"], ["Propietario 2C", "¿Se alquiló?"], ["Garantía", "Faltan los recibos"], ["Valeria G.", "¿Acepta gato?"]];
function pantLlamada(x, w, h, seg) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.textAlign = "center"; x.textBaseline = "middle";
  avatar(x, AVATAR.alberto, w / 2, 300, 150);
  x.fillStyle = "#efeee5"; ajustar(x, "Don Alberto", 900, 80, w - 50); x.fillText("Don Alberto", w / 2, 540);
  x.fillStyle = "#b9cde0"; x.font = F(700, 54); x.fillText("propietario", w / 2, 620);
  if (seg < 0) {
    x.fillStyle = "#5ce611"; x.font = F(800, 56); x.fillText("Llamada entrante", w / 2, 730);
    x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2 - 140, 960, 82, 0, 7); x.fill();
    x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2 + 140, 960, 82, 0, 7); x.fill();
    x.strokeStyle = "#efeee5"; x.lineWidth = 18; x.lineCap = "round"; for (const cx of [w / 2 - 140, w / 2 + 140]) { x.beginPath(); x.arc(cx, 978, 38, Math.PI * 1.15, Math.PI * 1.85); x.stroke(); }
    return;
  }
  x.fillStyle = "#efeee5"; x.font = F(800, 56); x.fillText(`0:${String(seg).padStart(2, "0")}`, w / 2, 730);
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2 - 140, 960, 82, 0, 7); x.fill(); parlante(x, w / 2 - 140, 960, 60);
  x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2 + 140, 960, 82, 0, 7); x.fill();
  x.strokeStyle = "#efeee5"; x.lineWidth = 18; x.lineCap = "round"; x.beginPath(); x.arc(w / 2 + 140, 978, 38, Math.PI * 1.15, Math.PI * 1.85); x.stroke();
  x.fillStyle = "#5ce611"; x.font = F(800, 46); x.fillText("altavoz", w / 2 - 140, 1100);
}
let claveS = "";
function dibujarPantS(t) {
  let modo = "hora", n = 0, seg = -1;
  if (t >= T.p2 && t < T.p2d) { modo = "chats"; n = Math.min(CHATS.length, Math.max(0, Math.floor((t - T.p2 - 0.12) / 0.09))); }
  else if (t >= T.p5b && t < P1) { modo = "llamada"; seg = t < T.altavoz ? -1 : Math.floor(t - T.altavoz); }
  const clave = `${modo}|${n}|${seg}`; if (clave === claveS) return; claveS = clave;
  const { x } = pantS.userData, w = 600, h = 1200;
  if (modo === "hora") { pantHora(x, w, h, t < P1 ? "21:02" : "9:00", t < P1 ? "martes" : "martes"); pantS.needsUpdate = true; return; }
  if (modo === "llamada") { pantLlamada(x, w, h, seg); pantS.needsUpdate = true; return; }
  // la lista de chats: entran de a uno arriba y el de Agustina (con la miniatura de la foto) baja hasta perderse; "+40"
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 64); x.fillText("Chats", 36, 78);
  rr(x, w - 190, 40, 156, 76, 38, "#c7655b"); x.fillStyle = "#efeee5"; x.font = F(900, 50); x.textAlign = "center"; x.fillText(`+${Math.min(40, 4 + n * 4)}`, w - 112, 80); x.textAlign = "left";
  const fila = (y, titulo, sub, ag) => {
    if (y > h || y < 100) return;
    x.fillStyle = ag ? "#fff6e8" : "#ffffff"; x.fillRect(0, y, w, 150); x.fillStyle = "#d9d7c9"; x.fillRect(0, y + 148, w, 3);
    if (ag) { fotoMancha(x, 24, y + 20, 110, 110, 0.9); } else { x.fillStyle = "#b9cde0"; x.beginPath(); x.arc(78, y + 75, 52, 0, 7); x.fill(); x.fillStyle = "#16243d"; x.font = F(900, 46); x.textAlign = "center"; x.fillText(titulo[0], 78, y + 78); x.textAlign = "left"; }
    x.fillStyle = "#0b1220"; ajustar(x, titulo, 900, 46, w - 190); x.fillText(titulo, 156, y + 50);
    x.fillStyle = ag ? "#c7655b" : "#59606c"; ajustar(x, sub, 700, 38, w - 190); x.fillText(sub, 156, y + 106);
  };
  const top = 160;
  for (let i = 0; i < n; i++) fila(top + (n - 1 - i) * 150, CHATS[i][0], CHATS[i][1], false);
  fila(top + n * 150, "Agustina · 3B Pocitos", "Foto · nota de voz", true);
  pantS.needsUpdate = true;
}
// ---- el celular de Diego (600 × 1200): el chat con Julio, el PDF del presupuesto del lunes, "Visto" (P2) ----
let claveDg = "";
function dibujarPantDg(t) {
  const clave = t >= T.p2 && t < P1 ? "pdf" : "hora"; if (clave === claveDg) return; claveDg = clave;
  const { x } = pantDg.userData, w = 600, h = 1200;
  if (clave === "hora") { pantHora(x, w, h, "9:03", "viernes"); pantDg.needsUpdate = true; return; }
  x.fillStyle = "#e6e4da"; x.fillRect(0, 0, w, h);
  cabChat(x, w, AVATAR.julio, "Julio · sanitario", "lunes");
  x.textAlign = "left"; x.textBaseline = "middle";
  let y = 190;
  y += globoChat(x, w, y, "in", ["Te paso el presupuesto", "del 3B de Pocitos"], { px: 40, hora: "lun 10:11", horaPx: 34 }) + 18;
  // el PDF: tarjeta grande
  rr(x, 22, y, w - 90, 520, 26, "#ffffff", "#d9d7c9", 4);
  rr(x, 44, y + 22, w - 134, 120, 16, "#c7655b"); x.fillStyle = "#efeee5"; x.font = F(900, 62); x.fillText("PDF", 70, y + 84);
  x.fillStyle = "#efeee5"; x.font = F(700, 40); x.fillText("1 página", 230, y + 84);
  x.fillStyle = "#0b1220"; x.font = F(900, 50); x.fillText("Presupuesto", 44, y + 196);
  x.fillStyle = "#1f3254"; x.font = F(800, 42); x.fillText("3B Pocitos", 44, y + 256); x.fillText("Techo cocina", 44, y + 310);
  rr(x, 44, y + 350, w - 134, 110, 18, "#16243d"); x.fillStyle = "#5ce611"; x.font = F(900, 76); x.fillText("$ 6.800", 70, y + 408);
  x.fillStyle = "#59606c"; x.font = F(700, 36); x.textAlign = "right"; x.fillText("lun 10:12", w - 80, y + 494); x.textAlign = "left";
  y += 540;
  x.fillStyle = "#59606c"; x.font = F(800, 40); x.textAlign = "right"; x.fillText("Visto", w - 36, y + 30); x.textAlign = "left";
  pantDg.needsUpdate = true;
}
// ---- el celular de Agustina (600 × 1200): parte 1 · el chat con Silvana Propiedades (las fotos, la nota de voz grabándose);
//      Q1 · el link de reclamos → el formulario → "Reclamo N.º 128 · Recibido"; Q4 · el seguimiento ----
let claveA = "";
function dibujarPantA(t) {
  let modo = "chat", n = 0, env = false, rec = false, paso = 0;
  if (t >= P2 && t < T.q2) { modo = "form"; n = T.campo.filter((a) => t >= a).length; env = t >= T.enviar && t < T.recibido; rec = t >= T.recibido; }
  else if (t >= T.q4 && t < T.q5) { modo = "seg"; paso = t >= T.enCamino ? 4 : 3; }
  else if (t >= P1) modo = "hora";
  const seg = modo === "chat" ? Math.floor(Math.max(0, t - (t < T.p3 ? T.a1 : T.a1b))) : 0;
  const clave = `${modo}|${n}|${env}|${rec}|${paso}|${seg}|${t < T.p3}`; if (clave === claveA) return; claveA = clave;
  const { x } = pantA.userData, w = 600, h = 1200;
  x.textAlign = "left"; x.textBaseline = "middle";
  if (modo === "hora") { pantHora(x, w, h, "10:00", "jueves"); pantA.needsUpdate = true; return; }
  if (modo === "chat") {
    x.fillStyle = "#e6e4da"; x.fillRect(0, 0, w, h);
    cabChat(x, w, AVATAR.sp, "Silvana Propiedades", "en línea hace 2 días");
    const fotos = t < T.p3 ? [["lun 23:41", 0.6], ["jue 23:40", 0.85]] : [["jue 23:40", 0.85], ["sáb 22:15", 1.05], ["lun 21:30", 1.25]];
    let y = 180;
    for (const [hora, k] of fotos) { rr(x, w - 22 - 380, y, 380, 330, 26, "#dfe9f2", "#b9cde0", 4); fotoMancha(x, w - 22 - 364, y + 16, 348, 250, k); x.fillStyle = "#1f3254"; x.font = F(700, 34); x.textAlign = "right"; x.fillText(hora, w - 90, y + 298); tildes(x, w - 56, y + 298, 26, "#59606c"); x.textAlign = "left"; y += 352; }
    // la nota de voz grabándose (abajo)
    rr(x, 18, h - 150, w - 36, 120, 60, "#ffffff", "#d9d7c9", 4);
    x.fillStyle = "#c7655b"; x.beginPath(); x.arc(84, h - 90, 22, 0, 7); x.fill();
    x.fillStyle = "#0b1220"; x.font = F(800, 44); x.fillText(`0:0${seg}`, 122, h - 88);
    x.fillStyle = "#1f3254"; for (let i = 0; i < 14; i++) { const a = 14 + ((i * 37 + seg * 11) % 9) * 5; x.fillRect(250 + i * 22, h - 90 - a / 2, 12, a); }
    pantA.needsUpdate = true; return;
  }
  if (modo === "form") {
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
    x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 170); x.fillStyle = "#5ce611"; x.fillRect(0, 170, w, 10);
    x.fillStyle = "#efeee5"; x.font = F(900, 66); x.fillText("Reclamos", 34, 66); x.fillStyle = "#b9cde0"; x.font = F(700, 40); x.fillText("Silvana Propiedades", 36, 128);
    // la propiedad, ya cargada
    rr(x, 22, 200, w - 44, 118, 22, "#16243d"); x.fillStyle = "#efeee5"; x.font = F(900, 50); x.fillText("3B · Pocitos", 46, 242); x.fillStyle = "#b9cde0"; x.font = F(700, 38); x.fillText("Agustina", 46, 292);
    x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w - 74, 259, 32, 0, 7); x.fill(); tilde(x, w - 74, 262, 34, "#0b1220");
    // tipo
    x.fillStyle = "#59606c"; x.font = F(800, 40); x.fillText("Tipo", 30, 360);
    rr(x, 22, 386, 380, 92, 46, n >= 1 ? "#5ce611" : "#ffffff", n >= 1 ? "#0b1220" : "#d9d7c9", n >= 1 ? 6 : 4); x.fillStyle = "#0b1220"; x.font = F(900, 46); x.fillText("Agua / humedad", 46, 434);
    // foto
    if (n >= 2) fotoMancha(x, 22, 502, w - 44, 300, 0.55); else { rr(x, 22, 502, w - 44, 300, 18, "#ffffff", "#d9d7c9", 4); x.fillStyle = "#9a9da4"; x.font = F(800, 46); x.textAlign = "center"; x.fillText("+ Foto", w / 2, 652); x.textAlign = "left"; }
    // texto
    rr(x, 22, 824, w - 44, 120, 18, "#ffffff", n >= 3 ? "#9fd27a" : "#d9d7c9", 4);
    if (n >= 3) { x.fillStyle = "#0b1220"; ajustar(x, "Gotea el techo", 800, 46, w - 90); x.fillText("Gotea el techo", 44, 862); x.fillText("de la cocina", 44, 912); }
    // Enviar
    rr(x, 22, 966, w - 44, 140, 30, env ? "#3fa60a" : n >= 3 ? "#5ce611" : "#c9ccd2", "#0b1220", 7); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 66); x.fillText("Enviar", w / 2, 1038); x.textAlign = "left";
    if (env) { x.strokeStyle = "rgba(11,18,32,0.5)"; x.lineWidth = 8; x.beginPath(); x.arc(w / 2 + 170, 1036, 40, 0, 7); x.stroke(); }
    if (rec) {
      x.fillStyle = "rgba(11,18,32,0.55)"; x.fillRect(0, 180, w, h);
      rr(x, 22, 300, w - 44, 640, 34, "#ffffff", "#5ce611", 12);
      x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2, 420, 78, 0, 7); x.fill(); tilde(x, w / 2, 426, 82, "#0b1220");
      x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(800, 52); x.fillText("Reclamo", w / 2, 560);
      rr(x, w / 2 - 200, 600, 400, 130, 20, "#16243d"); x.fillStyle = "#5ce611"; x.font = F(900, 92); x.fillText("N.º 128", w / 2, 668);
      x.fillStyle = "#3fa60a"; x.font = F(900, 54); x.fillText("Recibido", w / 2, 796);
      x.fillStyle = "#1f3254"; x.font = F(700, 40); x.fillText("Te avisamos cada paso", w / 2, 870); x.textAlign = "left";
    }
    pantA.needsUpdate = true; return;
  }
  // el seguimiento del N.º 128 (Q4)
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 170); x.fillStyle = "#5ce611"; x.fillRect(0, 170, w, 10);
  x.fillStyle = "#efeee5"; x.font = F(900, 62); x.fillText("Reclamo N.º 128", 34, 66); x.fillStyle = "#b9cde0"; x.font = F(700, 40); x.fillText("3B · Pocitos", 36, 128);
  const pasos = [["Recibido", "lun 23:40"], ["Técnico: Julio", "jue 10:00"], ["Presupuesto", "aprobado"], ["En camino", "Julio llega ahora"], ["Resuelto", ""]];
  pasos.forEach(([a, b], i) => {
    const y = 214 + i * 192, ok = i < paso, vivo = i === paso - 1 && i === 3;
    if (i < pasos.length - 1) { x.fillStyle = i < paso - 1 ? "#5ce611" : "#c9ccd2"; x.fillRect(78, y + 60, 10, 192); }
    x.fillStyle = ok ? "#5ce611" : "#c9ccd2"; x.beginPath(); x.arc(83, y + 56, 46, 0, 7); x.fill(); if (ok) tilde(x, 83, y + 60, 48, "#0b1220");
    if (vivo) rr(x, 150, y, w - 172, 126, 22, "#16243d", "#5ce611", 6);
    x.fillStyle = vivo ? "#5ce611" : ok ? "#0b1220" : "#9a9da4"; ajustar(x, a, 900, 54, w - 200); x.fillText(a, 172, y + 44);
    if (b) { x.fillStyle = vivo ? "#efeee5" : ok ? "#1f3254" : "#9a9da4"; ajustar(x, b, 700, 40, w - 200); x.fillText(b, 172, y + 96); }
  });
  pantA.needsUpdate = true;
}
// ---- el celular de don Alberto (600 × 1200): el reclamo con la foto y el presupuesto → Aprobar → Aprobado (Q3) ----
let claveAl = "";
function dibujarPantAl(t) {
  const toca = t >= T.toque && t < T.okAl, ok = t >= T.okAl;
  const clave = `${t >= T.q3 && t < T.q4}|${toca}|${ok}`; if (clave === claveAl) return; claveAl = clave;
  const { x } = pantAl.userData, w = 600, h = 1200;
  x.textAlign = "left"; x.textBaseline = "middle";
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, w, 8);
  avatar(x, AVATAR.sp, 74, 76, 48); x.fillStyle = "#efeee5"; x.font = F(900, 46); x.fillText("Silvana Propiedades", 138, 60); x.fillStyle = "#b9cde0"; x.font = F(700, 38); x.fillText("Reclamo N.º 128", 138, 112);
  x.fillStyle = "#0b1220"; x.font = F(900, 52); x.fillText("3B · Pocitos", 30, 214);
  fotoMancha(x, 22, 252, w - 44, 300, 0.75);
  x.fillStyle = "#1f3254"; x.font = F(800, 42); x.fillText("Sanitario: Julio", 30, 600); x.fillText("jueves 10:00", 30, 652);
  rr(x, 22, 690, w - 44, 140, 22, "#16243d"); x.fillStyle = "#b9cde0"; x.font = F(800, 40); x.fillText("Presupuesto", 48, 728); x.fillStyle = "#5ce611"; x.font = F(900, 74); x.fillText("$ 6.800", 48, 792);
  if (!ok) {
    rr(x, 22, 856, w - 44, 150, 30, toca ? "#3fa60a" : "#5ce611", "#0b1220", 7); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 70); x.fillText("Aprobar", w / 2, 932);
    rr(x, 22, 1030, w - 44, 120, 30, "#ffffff", "#16243d", 6); x.fillStyle = "#16243d"; x.font = F(800, 52); x.fillText("Llamame", w / 2, 1092); x.textAlign = "left";
    if (toca) { x.strokeStyle = "rgba(11,18,32,0.5)"; x.lineWidth = 8; x.beginPath(); x.arc(w / 2, 930, 46, 0, 7); x.stroke(); }
  } else {
    rr(x, 22, 856, w - 44, 294, 30, "#16243d", "#5ce611", 8);
    x.fillStyle = "#5ce611"; x.beginPath(); x.arc(112, 1003, 62, 0, 7); x.fill(); tilde(x, 112, 1007, 66, "#0b1220");
    x.fillStyle = "#5ce611"; x.font = F(900, 70); x.fillText("Aprobado", 200, 970); x.fillStyle = "#efeee5"; x.font = F(700, 40); x.fillText("Julio va el jueves", 202, 1040);
  }
  pantAl.needsUpdate = true;
}
// ---- el monitor de Silvana (1000 × 1470): "Reclamos abiertos" (Q2: asignar a Julio) y en cero (Q5c) ----
let claveMS = "";
function dibujarMS(t) {
  const { x } = pantMS.userData, w = 1000, h = 1470;
  const modo = t >= T.q5c ? "cero" : t >= T.q2 ? "panel" : "deco";
  const asig = modo === "panel" && t >= T.asigna, au = asig ? eo(sg(t, T.asigna, T.asigna + 0.2)) : 0;
  const cu = modo === "cero" ? eo(sg(t, T.cero, T.cero + 0.25)) : 0;
  const clave = `${modo}|${Math.round(au * 10)}|${Math.round(cu * 10)}`; if (clave === claveMS) return; claveMS = clave;
  x.textBaseline = "middle"; x.textAlign = "left";
  if (modo === "deco") {
    x.fillStyle = "#e6e4da"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 190); x.fillStyle = "#efeee5"; x.font = F(900, 74); x.fillText("Propiedades", 44, 96);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) { const a = 30 + c * 480, b = 220 + r * 308; rr(x, a, b, 460, 290, 24, "#ffffff", "#d9d7c9", 5); x.fillStyle = "#bfe0f0"; x.fillRect(a + 18, b + 18, 424, 150); x.fillStyle = "#59606c"; x.fillRect(a + 22, b + 194, 250, 22); x.fillStyle = "#3fa60a"; x.fillRect(a + 22, b + 240, 170, 26); }
    pantMS.needsUpdate = true; return;
  }
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 200); x.fillStyle = "#5ce611"; x.fillRect(0, 200, w, 12);
  x.fillStyle = "#efeee5"; x.font = F(900, 74); x.fillText("Reclamos abiertos", 44, 100);
  const num = modo === "cero" ? (cu > 0.5 ? "0" : "1") : "4";
  rr(x, w - 190, 44, 150, 112, 26, modo === "cero" && cu > 0.5 ? "#5ce611" : "#c7655b"); x.fillStyle = modo === "cero" && cu > 0.5 ? "#0b1220" : "#efeee5"; x.textAlign = "center"; x.font = F(900, 86); x.fillText(num, w - 115, 104); x.textAlign = "left";
  const fila = (y, n, prop, tipo, estado, colorE, foto = false, resaltada = false) => {
    rr(x, 24, y, w - 48, 236, 26, resaltada ? "#e9f8dc" : "#ffffff", resaltada ? "#5ce611" : "#d9d7c9", resaltada ? 10 : 5);
    if (foto) fotoMancha(x, 46, y + 22, 190, 190, 0.7); else { x.fillStyle = "#d9d7c9"; rr(x, 46, y + 22, 190, 190, 18, "#d9d7c9"); }
    x.fillStyle = "#0b1220"; ajustar(x, `N.º ${n} · ${prop}`, 900, 54, w - 330); x.fillText(`N.º ${n} · ${prop}`, 264, y + 54);
    x.fillStyle = "#1f3254"; x.font = F(700, 44); x.fillText(tipo, 264, y + 114);
    x.fillStyle = colorE; ajustar(x, estado, 900, 46, w - 330); x.fillText(estado, 264, y + 182);
  };
  if (modo === "panel") {
    fila(240, 128, "3B Pocitos", "Agua / humedad", asig ? "Julio · jue 10:00" : "Recibido", asig ? "#3fa60a" : "#c7655b", true, asig);
    if (asig) { const tw = (x.font = F(900, 46), x.measureText("Julio · jue 10:00").width); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(264 + tw + 40, 422, 30, 0, 7); x.fill(); tilde(x, 264 + tw + 40, 425, 32, "#0b1220"); x.fillStyle = "#3fa60a"; x.font = F(800, 40); x.fillText("avisado", 264 + tw + 84, 424); }
    if (!asig) { rr(x, w - 290, 260, 240, 92, 22, "#5ce611", "#0b1220", 6); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 46); x.fillText("Asignar", w - 170, 307); x.textAlign = "left"; }
    fila(500, 127, "Casa Prado", "Pintura", "Presupuesto", "#1f3254");
    fila(760, 126, "4C Buceo", "Cerradura", "Técnico asignado", "#1f3254");
    fila(1020, 125, "1A Cordón", "Eléctrico", "En camino", "#1f3254");
  } else {
    x.globalAlpha = 1;
    rr(x, 24, 240, w - 48, 300, 30, "#16243d", "#5ce611", 10);
    x.fillStyle = "#b9cde0"; x.font = F(800, 52); x.fillText("Abiertos", 64, 320);
    x.fillStyle = cu > 0.5 ? "#5ce611" : "#efeee5"; x.font = F(900, 190); x.fillText(num, 64, 440);
    if (cu > 0.5) { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(330, 432, 64, 0, 7); x.fill(); tilde(x, 330, 438, 70, "#0b1220"); }
    fila(574, 128, "3B Pocitos", "Agua / humedad", "Resuelto en 3 días", "#3fa60a", true, cu > 0.5);
    if (cu > 0.5) { x.font = F(900, 46); const tw = x.measureText("Resuelto en 3 días").width; x.fillStyle = "#5ce611"; x.beginPath(); x.arc(264 + tw + 40, 756, 30, 0, 7); x.fill(); tilde(x, 264 + tw + 40, 759, 32, "#0b1220"); }
    fila(834, 127, "Casa Prado", "Pintura", "Resuelto", "#3fa60a");
    fila(1094, 126, "4C Buceo", "Cerradura", "Resuelto", "#3fa60a");
  }
  pantMS.needsUpdate = true;
}
