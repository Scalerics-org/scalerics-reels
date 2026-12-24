// =====================================================================================================
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir)
// =====================================================================================================
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
function pulso(x, cx, cy, u, k = 1) {   // el toque: un anillo que se abre y se va
  if (u < 0 || u >= 1) return;
  x.save();
  if (u > 0) { x.globalAlpha = 0.5 * (1 - u); x.fillStyle = "#ffffff"; x.beginPath(); x.arc(cx, cy, k * (20 + 34 * u), 0, 7); x.fill(); }
  x.globalAlpha = 1 - u; x.strokeStyle = "#0b1220"; x.lineWidth = 8 * k; x.beginPath(); x.arc(cx, cy, k * (26 + 26 * u), 0, 7); x.stroke();
  x.restore();
}
const pu = (v) => (v < 0 || v > 1 ? -1 : Math.round(v * 12) / 12);
const pantTabT = lienzo(960, 1280, () => {});
const tablet = crearTablet(pantTabT, 0.3, 0.41, 0.3); scene.add(tablet);
const pantCelT = lienzo(600, 1200, () => {});
const cel = crearCelular(pantCelT, MARCA.navy3, 0.075, 0.152); scene.add(cel); cel.visible = false;
const cabOrden = (x, w, hora) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 236); x.fillStyle = "#5ce611"; x.fillRect(0, 236, w, 12); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; x.font = F(900, hora ? 88 : 104); x.fillText("Orden 1.691", 48, 88); x.fillStyle = "#5ce611"; x.font = F(800, 66); x.fillText("SBC 4127 · Walter", 48, 184); if (hora) { x.textAlign = "right"; x.fillStyle = "#efeee5"; x.font = F(900, 76); x.fillText(hora, w - 48, 90); x.textAlign = "left"; } };
const barraTotal = (x, w, y, H, txt, v, px = 118) => { x.fillStyle = "#16243d"; rr(x, 36, y, w - 72, H, 44); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.font = F(800, 72); x.fillText(txt, 80, y + H * 0.5 + 4); x.fillStyle = "#5ce611"; x.textAlign = "right"; x.font = F(900, px); x.fillText("$ " + pesos(v), w - 76, y + H * 0.5 + 4); x.textAlign = "left"; };
// Q1t · la fila "+ Luz de atrás" que entra (u) y el total que gira (v)
function dibujarSuma(u, v) {
  const k = `s|${Math.round(u * 12)}|${Math.round(v * 20)}`; if (yaDib(pantTabT, k)) return;
  const { x } = pantTabT.userData, w = 960; cabOrden(x, w);
  x.fillStyle = "#ffffff"; rr(x, 36, 292, w - 72, 210, 40); x.fillStyle = "#0b1220"; x.font = F(800, 62); x.fillText("Aceite y filtro", 76, 400); x.textAlign = "right"; x.font = F(900, 74); x.fillText("$ 7.300", w - 76, 400); x.textAlign = "left";
  if (u > 0) {
    x.save(); x.translate((1 - eo(u)) * 960, 0);
    x.fillStyle = "#5ce611"; rr(x, 36, 536, w - 72, 330, 44); x.fillStyle = "#0b1220"; x.font = F(900, 102); x.fillText("+ Luz de atrás", 76, 644); x.font = F(800, 82); x.fillText("15 min", 80, 780); x.textAlign = "right"; x.font = F(900, 112); x.fillText("$ 400", w - 80, 776); x.textAlign = "left"; x.restore();
  }
  barraTotal(x, w, 926, 280, "Total", Math.round(lerp(7300, 7700, v) / 20) * 20, 150);
  pantTabT.needsUpdate = true;
}
let t12 = false;   // en Q4 la orden dice la hora de cierre
const ITEMS = [["Aceite y filtro", 7300], ["Luz de atrás", 400], ["Limpiaparabrisas", 400], ["Asiento", 1600], ["Ventanilla", 2000]];
// la orden con n renglones: n = 5 y tot = 1 en Q4 (caen de a uno); en los planos generales, lo cargado hasta ahí
function dibujarLista(n, tot, fr = 1, pav = 0) {
  const k = `l|${n}|${t12}|${Math.round(tot * 10)}|${Math.round(fr * 6)}|${Math.round(pav * 8)}`; if (yaDib(pantTabT, k)) return;
  const { x } = pantTabT.userData, w = 960; cabOrden(x, w, tot > 0 || t12 ? "12:05" : "");
  ITEMS.forEach(([a, p], i) => {
    if (i >= n) return; const y = 272 + i * 122, e = i === n - 1 ? 0.85 + 0.15 * bk(fr) : 1;
    x.save(); x.translate(w / 2, y + 55); x.scale(e, e); x.translate(-w / 2, -(y + 55));
    x.fillStyle = "#ffffff"; rr(x, 36, y, w - 72, 110, 28); tick(x, 96, y + 55, 34); x.fillStyle = "#0b1220"; x.font = F(800, 55); x.fillText(a, 148, y + 58); x.textAlign = "right"; x.font = F(900, 62); x.fillText("$ " + pesos(p), w - 66, y + 58); x.textAlign = "left"; x.restore();
  });
  if (tot > 0) { const s = 0.9 + 0.1 * bk(tot); x.save(); x.translate(w / 2, 1000); x.scale(s, s); x.translate(-w / 2, -1000); x.fillStyle = "#16243d"; rr(x, 36, 892, w - 72, 214, 40); x.fillStyle = "#efeee5"; x.font = F(800, 56); x.fillText("Total confirmado", 78, 940); x.fillStyle = "#5ce611"; x.font = F(900, 128); x.fillText("$ 11.700", 74, 1036); x.restore(); }
  if (pav > 0) { const s = 0.9 + 0.1 * bk(pav); x.save(); x.translate(w / 2, 1190); x.scale(s, s); x.translate(-w / 2, -1190); x.fillStyle = "#5ce611"; rr(x, 36, 1126, w - 72, 134, 40); x.fillStyle = "#0b1220"; x.font = F(900, 62); x.fillText("4 agregados:", 72, 1196); x.textAlign = "right"; x.font = F(900, 84); x.fillText("$ 4.400", w - 68, 1196); x.textAlign = "left"; x.restore(); }
  pantTabT.needsUpdate = true;
}
// Q5t · cerrada: "Cobrado $ 11.700 ✓" y "Sin cobrar: $ 0"
function dibujarCobrado(u) {
  const k = `c|${Math.round(u * 10)}`; if (yaDib(pantTabT, k)) return;
  const { x } = pantTabT.userData, w = 960; cabOrden(x, w);
  x.fillStyle = "#ffffff"; rr(x, 36, 300, w - 72, 400, 46); x.fillStyle = "#0b1220"; x.font = F(800, 84); x.fillText("Cobrado", 84, 400); x.font = F(900, 152); x.fillText("$ 11.700", 78, 574); tick(x, w - 122, 566, 56);
  if (u > 0) { const s = 0.88 + 0.12 * bk(u); x.save(); x.translate(w / 2, 980); x.scale(s, s); x.translate(-w / 2, -980); x.fillStyle = "#5ce611"; rr(x, 36, 750, w - 72, 460, 50); x.fillStyle = "#0b1220"; x.font = F(900, 108); x.fillText("Sin cobrar:", 80, 872); x.font = F(900, 236); x.fillText("$ 0", 76, 1072); x.restore(); }
  pantTabT.needsUpdate = true;
}
// Q2 · el chat genérico de "Mecánica Óscar" (sin logo ni colores de ninguna app): el agregado, el total y [Confirmar]
const BTN_CONF = 852;
function dibujarChat(estado, p = -1, u = 1) {
  const k = `h|${estado}|${p}|${Math.round(u * 10)}`; if (yaDib(pantCelT, k)) return;
  const { x } = pantCelT.userData, w = 600;
  x.fillStyle = "#e4e2d6"; x.fillRect(0, 0, w, 1200);
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, 60); x.fillStyle = "#efeee5"; x.font = F(700, 34); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText("9:02", 34, 32); x.strokeStyle = "#efeee5"; x.lineWidth = 4; x.strokeRect(w - 84, 20, 44, 22); x.fillRect(w - 80, 24, 30, 14); x.fillRect(w - 38, 26, 5, 10);
  x.fillStyle = "#16243d"; x.fillRect(0, 60, w, 140); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(76, 130, 44, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 38); x.textAlign = "center"; x.fillText("MÓ", 76, 132); x.textAlign = "left"; x.fillStyle = "#efeee5"; x.font = F(800, 50); x.fillText("Mecánica Óscar", 138, 131);
  x.fillStyle = "#ffffff"; rr(x, 22, 236, w - 44, 520, 34);
  x.fillStyle = "#5d6b80"; x.font = F(800, 46); x.fillText("Agregado:", 58, 300);
  x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText("Luz de atrás", 56, 376); x.fillStyle = "#1f3254"; x.font = F(800, 50); x.fillText("15 min", 58, 456); x.textAlign = "right"; x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText("$ 400", w - 56, 454); x.textAlign = "left";
  x.fillStyle = "#d9d7c9"; x.fillRect(56, 514, w - 112, 5); x.fillStyle = "#5d6b80"; x.font = F(800, 50); x.fillText("Total:", 58, 576); x.fillStyle = "#0b1220"; x.font = F(900, 116); x.fillText("$ 7.700", 52, 676);
  if (estado < 2) { x.fillStyle = estado ? "#3fa60a" : "#5ce611"; rr(x, 22, BTN_CONF - 70, w - 44, 140, 70); x.fillStyle = "#0b1220"; x.font = F(900, 74); x.textAlign = "center"; x.fillText("Confirmar", w / 2, BTN_CONF + 3); x.textAlign = "left"; pulso(x, w / 2, BTN_CONF + 34, p, 1.7); }
  else { const s = 0.88 + 0.12 * bk(u); x.save(); x.translate(w / 2, 890); x.scale(s, s); x.translate(-w / 2, -890); x.fillStyle = "#5ce611"; rr(x, 22, 782, w - 44, 220, 40); x.fillStyle = "#0b1220"; x.font = F(900, 78); x.fillText("Confirmado", 50, 856); x.font = F(800, 60); x.fillText("9:02", 52, 944); tick(x, w - 86, 940, 38); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w - 86, 940, 38, 0, 7); x.fill(); tilde(x, w - 85, 942, 38, "#5ce611", 10); x.restore(); }
  pantCelT.needsUpdate = true;
}
