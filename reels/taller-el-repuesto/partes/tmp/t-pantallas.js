// =====================================================================================================
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir)
// =====================================================================================================
const pantOT = lienzo(600, 1200, () => {}), pantWT = lienzo(600, 1200, () => {}), pantHT = lienzo(600, 1200, () => {});
const celO = crearCelular(pantOT, MARCA.navy3, 0.075, 0.152); scene.add(celO);
const celW = crearCelular(pantWT, 0x3a3f4a, 0.075, 0.152); scene.add(celW);
const celH = crearCelular(pantHT, 0x8f969f, 0.075, 0.152); scene.add(celH);
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
// el toque: un anillo navy sin relleno; al tocar se abre y se va
function pulso(x, cx, cy, u, k = 1) {
  if (u < 0 || u >= 1) return;
  x.save();
  if (u > 0) { x.globalAlpha = 0.45 * (1 - u); x.fillStyle = "#ffffff"; x.beginPath(); x.arc(cx, cy, k * (20 + 26 * u), 0, 7); x.fill(); }
  x.globalAlpha = 1 - u; x.strokeStyle = "#0b1220"; x.lineWidth = 8 * k; x.beginPath(); x.arc(cx, cy, k * (26 + 18 * u), 0, 7); x.stroke();
  x.restore();
}
const pu = (v) => (v < 0 || v > 1 ? -1 : Math.round(v * 12) / 12);
const barraCel = (x, w, hora = "8:31") => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, 56); x.fillStyle = "#efeee5"; x.font = F(700, 36); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText(hora, 24, 30); };
// la cabecera de un chat genérico (no es WhatsApp: sin logo ni su verde)
function chatCab(x, w, hora, nombre, ini) {
  barraCel(x, w, hora); x.fillStyle = "#16243d"; x.fillRect(0, 56, w, 130);
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(72, 121, 40, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 34); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(ini, 72, 123);
  x.textAlign = "left"; x.fillStyle = "#efeee5"; ajustar(x, nombre, 800, 46, w - 150); x.fillText(nombre, 130, 121);
  x.fillStyle = "#e4e2d6"; x.fillRect(0, 186, w, 1014);
}
// ---- P1c · el celular de Óscar: el chat "Hugo Repuestos": un audio de 0:42 del viernes, sin respuesta ----
function dibujarChatHugo() {
  if (yaDib(pantOT, "chatH")) return;
  const { x } = pantOT.userData, w = 600;
  chatCab(x, w, "8:31", "Hugo Repuestos", "HR");
  x.textAlign = "center"; x.textBaseline = "middle";
  x.fillStyle = "#c9ccd2"; rr(x, w / 2 - 150, 236, 300, 66, 33); x.fillStyle = "#0b1220"; x.font = F(800, 38); x.fillText("vie 11/12", w / 2, 270);
  // el audio (burbuja saliente, crema): play, la onda, 0:42
  x.fillStyle = "#ffffff"; rr(x, 70, 340, w - 96, 190, 34);
  x.fillStyle = "#16243d"; x.beginPath(); x.arc(150, 425, 48, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.beginPath(); x.moveTo(135, 400); x.lineTo(135, 450); x.lineTo(176, 425); x.closePath(); x.fill();
  x.fillStyle = "#5d6b80"; semilla = 42; for (let i = 0; i < 17; i++) { const hh = 14 + az() * 54; x.fillRect(222 + i * 18, 425 - hh / 2, 9, hh); }
  x.fillStyle = "#0b1220"; x.font = F(900, 46); x.textAlign = "left"; x.fillText("0:42", 222, 498); x.fillStyle = "#5d6b80"; x.font = F(700, 34); x.textAlign = "right"; x.fillText("17:02", w - 48, 498);   // (r2) el mismo pedido que la parte 2
  // y nada más: el resto del chat vacío; abajo, el aviso en rojo apagado
  x.textAlign = "center"; x.fillStyle = "#c7655b"; x.font = F(900, 50); x.fillText("Sin respuesta", w / 2, 640);
  x.fillStyle = "#ffffff"; rr(x, 24, 1100, w - 48, 76, 38); x.fillStyle = "#b4b2a3"; x.font = F(700, 34); x.textAlign = "left"; x.fillText("Mensaje", 60, 1138);
  x.textAlign = "left"; pantOT.needsUpdate = true;
}
// ---- P3 · Óscar llama a Hugo (su celular en la oreja) ----
function dibujarLlamaO() {
  if (yaDib(pantOT, "llama")) return;
  const { x } = pantOT.userData, w = 600, h = 1200;
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); barraCel(x, w, "9:00");
  x.textAlign = "center"; x.textBaseline = "middle";
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2, 300, 92, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 74); x.fillText("HR", w / 2, 304);
  x.fillStyle = "#efeee5"; x.font = F(900, 58); x.fillText("Hugo Repuestos", w / 2, 480, w - 40); x.font = F(700, 42); x.fillText("en llamada · 0:04", w / 2, 556);
  x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2, 1000, 70, 0, 7); x.fill(); x.textAlign = "left"; pantOT.needsUpdate = true;
}
// ---- P3h · el celular de Hugo ----
function dibujarLlamaH() {
  if (yaDib(pantHT, "llama")) return;
  const { x } = pantHT.userData, w = 600, h = 1200;
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); barraCel(x, w, "9:00");
  x.textAlign = "center"; x.textBaseline = "middle";
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2, 300, 92, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 74); x.fillText("MÓ", w / 2, 304);
  x.fillStyle = "#efeee5"; x.font = F(900, 58); x.fillText("Mecánica Óscar", w / 2, 480, w - 40); x.font = F(700, 42); x.fillText("en llamada", w / 2, 556);
  x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2, 1000, 70, 0, 7); x.fill(); x.textAlign = "left"; pantHT.needsUpdate = true;
}
// ---- Q2w · el celular de Walter: el aviso del taller (chat genérico de "Mecánica Óscar") ----
function dibujarAvisoW(u, t = 0) {
  // u: 0 apagado (pantalla navy con la hora), 1 el mensaje
  const k = `aw|${u > 0 ? 1 : 0}`; if (yaDib(pantWT, k)) return;
  const { x } = pantWT.userData, w = 600;
  if (u <= 0) { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, 1200); x.fillStyle = "#efeee5"; x.font = F(800, 120); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("11:11", w / 2, 380); x.textAlign = "left"; pantWT.needsUpdate = true; return; }
  chatCab(x, w, "11:11", "Mecánica Óscar", "MÓ");
  x.fillStyle = "#ffffff"; rr(x, 22, 230, w - 60, 600, 34);
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#0b1220";
  x.font = F(800, 48); x.fillText("Hola Walter.", 52, 300);
  x.font = F(900, 56); x.fillText("Llegó tu", 52, 390); x.fillStyle = "#3fa60a"; x.fillText("radiador.", 52, 456);
  x.fillStyle = "#0b1220"; x.font = F(800, 48); x.fillText("Tu auto sale", 52, 556); x.fillText("mañana a las 12.", 52, 620);
  x.fillStyle = "#5d6b80"; x.font = F(700, 34); x.textAlign = "right"; x.fillText("11:11", w - 66, 780); x.textAlign = "left";
  pantWT.needsUpdate = true;
}
// ---- la tablet del atril (en el banco, solo parte 2): la orden 1.652, el recibido, el panel "Esperando repuesto" ----
const pantBancoT = lienzo(960, 1280, () => {});
const tabletBanco = crearTablet(pantBancoT, 0.25, 0.35, 0.3); scene.add(tabletBanco);
// la orden 1.652 (Q1t): estado 0 [Pedir al proveedor], 1 apretado, 2 la tarjeta del pedido, 3 + "Esperando repuesto"
function dibujarOrden(estado, p = -1) {
  const k = `o|${estado}|${p}`; if (yaDib(pantBancoT, k)) return;
  const { x } = pantBancoT.userData, w = 960;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280);
  cabecera(x, w, 200, "Orden 1.652", "SBC 4127 · Walter");
  x.fillStyle = "#ffffff"; rr(x, 26, 236, w - 52, 170, 28);
  x.fillStyle = "#0b1220"; x.font = F(900, 70); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText("Radiador", 60, 322);
  x.textAlign = "right"; x.font = F(900, 60); x.fillStyle = estado >= 2 ? "#3fa60a" : "#c7655b"; x.fillText(estado >= 2 ? "Pedido" : "Falta", w - 60, 322); x.textAlign = "left";
  if (estado < 2) {
    x.fillStyle = estado ? "#3fa60a" : "#5ce611"; rr(x, 40, 450, w - 80, 170, 85); x.fillStyle = "#0b1220"; x.font = F(900, 66); x.textAlign = "center"; x.fillText("Pedir al proveedor", w / 2 - 40, 536); x.textAlign = "left";
    pulso(x, w - 100, 535, p, 1.1);
    // (r2) el resto de la orden (la pantalla no queda lisa antes de la tarjeta)
    const gris = (y, a, b) => { x.fillStyle = "#ffffff"; rr(x, 26, y, w - 52, 130, 26); x.fillStyle = "#1f3254"; x.font = F(800, 54); x.textAlign = "left"; x.fillText(a, 60, y + 66); x.textAlign = "right"; x.fillStyle = "#5d6b80"; x.font = F(800, 50); x.fillText(b, w - 60, y + 66); x.textAlign = "left"; };
    gris(670, "Líquido refrigerante", "en stock"); gris(830, "Mano de obra", "2 h"); gris(990, "Mangueras", "revisar");
  } else {
    const s = 0.9 + 0.1 * bk(Math.min(1, estado - 1));
    x.fillStyle = "#16243d"; rr(x, 26, 440, w - 52, 520, 34);
    const fila = (y, a, b, ca = "#b4b2a3", cb = "#efeee5", pb = 62) => { x.textAlign = "left"; x.fillStyle = ca; x.font = F(800, 56); x.fillText(a, 66, y - 4); x.fillStyle = cb; x.font = F(900, pb); x.fillText(b, 66, y + 66); };   // (r1) rotulitos ≥ 36 px en pantalla
    fila(510, "Pedido a:", "Hugo Repuestos");
    fila(660, "Pidió:", "Óscar · vie 11/12 · 17:02", "#b4b2a3", "#5ce611", 54);
    fila(810, "Llega:", "mar 15/12");
  }
  if (estado >= 3) { x.fillStyle = "#e2dfcf"; rr(x, 26, 1000, w - 52, 150, 75); x.fillStyle = "#0b1220"; x.font = F(900, 62); x.textAlign = "center"; x.fillText("Esperando repuesto", w / 2, 1076); x.textAlign = "left"; }
  pantBancoT.needsUpdate = true;
}
// Q2t: "Recibido ✓" y los avisos (n = cuántos tildes de "Avisado" ya están)
function dibujarRecibido(u, n) {
  const k = `r|${Math.round(u * 10)}|${n}`; if (yaDib(pantBancoT, k)) return;
  const { x } = pantBancoT.userData, w = 960;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280);
  cabecera(x, w, 200, "Orden 1.652", "SBC 4127 · Walter");
  const s = 0.85 + 0.15 * bk(u);
  x.save(); x.translate(w / 2, 420); x.scale(s, s); x.translate(-w / 2, -420);
  x.fillStyle = u > 0 ? "#5ce611" : "#c9ccd2"; rr(x, 26, 240, w - 52, 360, 34);
  x.fillStyle = "#0b1220"; x.textBaseline = "middle"; x.textAlign = "left"; x.font = F(900, 100); x.fillText(u > 0 ? "Recibido" : "Escaneando…", 66, 350); if (u > 0) tick(x, 66 + x.measureText("Recibido").width + 74, 350, 52);
  x.font = F(800, 60); x.fillText("Radiador", 66, 460); x.font = F(700, 50); x.fillStyle = "#1f3254"; x.fillText("mar 15/12 · 11:10", 66, 540);
  x.restore();
  x.fillStyle = "#ffffff"; rr(x, 26, 650, w - 52, 520, 34);
  x.fillStyle = "#1f3254"; x.font = F(800, 60); x.textAlign = "left"; x.fillText("Avisado por WhatsApp:", 66, 730);
  [["Maxi", "mecánico"], ["Walter", "cliente"]].forEach(([a, b], i) => {
    const y = 860 + i * 170;
    x.fillStyle = "#0b1220"; x.font = F(900, 74); x.fillText(a, 66, y); x.fillStyle = "#5d6b80"; x.font = F(800, 54); x.fillText(b, 66 + 74 * a.length * 0.66 + 30, y + 6);
    if (i < n) tick(x, w - 130, y, 48); else { x.strokeStyle = "#c9ccd2"; x.lineWidth = 8; x.beginPath(); x.arc(w - 130, y, 44, 0, 7); x.stroke(); }
  });
  pantBancoT.needsUpdate = true;
}
// Q3: el panel "Esperando repuesto": un renglón por auto (el atrasado pulsa); [Avisar a Sergio] → "Avisado ✓"
function dibujarPanel(estado, pulsa = 0, p = -1) {
  const k = `p|${estado}|${Math.round(pulsa * 6)}|${p}`; if (yaDib(pantBancoT, k)) return;
  const { x } = pantBancoT.userData, w = 960;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280);
  cabecera(x, w, 170, "Esperando repuesto");
  x.textBaseline = "middle"; x.textAlign = "left";
  // Walter: llegó
  let y = 200;
  x.fillStyle = "#ffffff"; rr(x, 24, y, w - 48, 250, 28);
  x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText("SBC 4127 · Walter", 54, y + 56); x.fillStyle = "#1f3254"; x.font = F(700, 48); x.fillText("Radiador", 54, y + 120);
  x.font = F(900, 46); let tw = x.measureText("Llegó mar 11:10").width + 110; x.fillStyle = "#5ce611"; rr(x, 54, y + 158, tw, 76, 38); x.fillStyle = "#0b1220"; x.fillText("Llegó mar 11:10", 82, y + 198); tick(x, 82 + x.measureText("Llegó mar 11:10").width + 40, y + 196, 24);
  // Sergio: atrasado (rojo apagado, el aviso pulsa)
  y = 476;
  x.fillStyle = "#ffffff"; rr(x, 24, y, w - 48, 470, 28); x.strokeStyle = "#c7655b"; x.lineWidth = 8 + 4 * pulsa; x.beginPath(); x.roundRect(24, y, w - 48, 470, 28); x.stroke();
  x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText("SAF 7713 · Sergio", 54, y + 56); x.fillStyle = "#1f3254"; x.font = F(700, 48); x.fillText("Kit de embrague", 54, y + 120);
  x.fillStyle = "#5d6b80"; x.font = F(800, 52); x.fillText("Prometido: lun 14/12", 54, y + 184);
  x.font = F(900, 50); tw = x.measureText("Atrasado 1 día").width + 60; x.fillStyle = "#c7655b"; rr(x, 54, y + 222, tw, 84, 42); x.fillStyle = "#ffffff"; x.fillText("Atrasado 1 día", 84, y + 266);
  if (estado < 2) { x.fillStyle = estado ? "#3fa60a" : "#5ce611"; rr(x, 54, y + 330, w - 156, 110, 55); x.fillStyle = "#0b1220"; x.font = F(900, 56); x.textAlign = "center"; x.fillText("Avisar a Sergio", w / 2 - 24, y + 386); x.textAlign = "left"; pulso(x, w - 170, y + 385, p, 1.3); }
  else { x.fillStyle = "#16243d"; rr(x, 54, y + 330, w - 156, 110, 30); x.fillStyle = "#5ce611"; x.font = F(900, 56); x.fillText("Avisado", 92, y + 386); tick(x, 92 + x.measureText("Avisado").width + 50, y + 384, 30); x.fillStyle = "#efeee5"; x.font = F(800, 56); x.fillText("11:14", w - 290, y + 388); }   // (r2) ≥ 36 px
  // Daniel: en camino (crema)
  y = 972;
  x.fillStyle = "#ffffff"; rr(x, 24, y, w - 48, 250, 28);
  x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText("SDA 6182 · Daniel", 54, y + 56); x.fillStyle = "#1f3254"; x.font = F(700, 48); x.fillText("Rótulas", 54, y + 120);
  x.font = F(900, 46); tw = x.measureText("Llega jue 17/12").width + 60; x.fillStyle = "#e2dfcf"; rr(x, 54, y + 158, tw, 76, 38); x.fillStyle = "#0b1220"; x.fillText("Llega jue 17/12", 84, y + 198);
  pantBancoT.needsUpdate = true;
}
// el cierre: la tablet de fondo con el panel corto "Esperando repuesto: 2"
function dibujarPanelCorto() {
  if (yaDib(pantBancoT, "pc")) return;
  const { x } = pantBancoT.userData, w = 960;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280);
  cabecera(x, w, 170, "Esperando repuesto");
  x.fillStyle = "#16243d"; rr(x, 40, 260, w - 80, 420, 40); x.fillStyle = "#5ce611"; x.font = F(900, 300); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("2", w / 2, 480);
  x.fillStyle = "#0b1220"; x.font = F(800, 64); x.fillText("con fecha y aviso", w / 2, 790); x.textAlign = "left";
  pantBancoT.needsUpdate = true;
}
