// =====================================================================================================
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir). Todo a ≥ 54 px de lienzo (≥ 45 px en el cuadro)
// =====================================================================================================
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
const pantBancoT = lienzo(960, 1280, () => {});
const tabletBanco = crearTablet(pantBancoT, 0.27, 0.37, 0.3); scene.add(tabletBanco);
const mini10 = (x, cx, cy, k, tinta = "#16243d") => { // una llavecita dibujada
  x.save(); x.translate(cx, cy); x.rotate(0.5); x.scale(k, k); x.strokeStyle = tinta; x.lineWidth = 16; x.beginPath(); x.moveTo(0, -46); x.lineTo(0, 46); x.stroke(); x.lineWidth = 13; x.beginPath(); x.arc(0, 66, 20, 0, 7); x.stroke(); x.beginPath(); x.arc(0, -70, 24, -0.9, Math.PI + 0.9); x.stroke(); x.restore(); };
// la ficha de la herramienta (Q1t y Q2t). u: 0 "Escaneando…", 1 la ficha
function dibujarFicha(u) {
  const k = `f|${Math.round(u * 10)}`; if (yaDib(pantBancoT, k)) return;
  const { x } = pantBancoT.userData, w = 960;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 250); x.fillStyle = "#5ce611"; x.fillRect(0, 250, w, 14);
  x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; x.font = F(900, 118); x.fillText("Llave de 10", 48, 136); mini10(x, w - 92, 126, 1.05, "#5ce611");
  if (u <= 0) { x.fillStyle = "#ffffff"; rr(x, 36, 310, w - 72, 420, 40); x.fillStyle = "#5d6b80"; x.font = F(800, 76); x.textAlign = "center"; x.fillText("Escaneando…", w / 2, 520); x.textAlign = "left"; pantBancoT.needsUpdate = true; return; }
  const s = 0.9 + 0.1 * bk(u);
  x.save(); x.translate(w / 2, 500); x.scale(s, s); x.translate(-w / 2, -500);
  x.fillStyle = "#5ce611"; rr(x, 36, 304, w - 72, 372, 44); x.fillStyle = "#0b1220"; x.font = F(800, 72); x.fillText("La tiene:", 84, 392); x.font = F(900, 190); x.fillText("Maxi", 78, 556); x.restore();
  x.fillStyle = "#ffffff"; rr(x, 36, 716, w - 72, 296, 40); x.fillStyle = "#5d6b80"; x.font = F(800, 62); x.fillText("Auto:", 84, 790); x.fillStyle = "#0b1220"; ajustar(x, "SBC 4127 · Walter", 900, 88, w - 170); x.fillText("SBC 4127 · Walter", 84, 910);
  x.fillStyle = "#ffffff"; rr(x, 36, 1050, w - 72, 190, 40); x.fillStyle = "#5d6b80"; x.font = F(800, 70); x.fillText("Salió", 84, 1148); x.fillStyle = "#0b1220"; x.font = F(900, 106); x.textAlign = "right"; x.fillText("9:31", w - 84, 1148); x.textAlign = "left";
  pantBancoT.needsUpdate = true;
}
// cerrar la orden (Q3t / Q3d). estado: 0 la orden, 1 el botón apretado, 2 "Falta devolver: 1", 3 devuelta, 4 orden cerrada
function dibujarCierre(estado, u = 1, p = -1) {
  const k = `c|${estado}|${Math.round(u * 10)}|${p}`; if (yaDib(pantBancoT, k)) return;
  const { x } = pantBancoT.userData, w = 960;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 240); x.fillStyle = "#5ce611"; x.fillRect(0, 240, w, 12);
  x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; x.font = F(900, 96); x.fillText("Orden 1.684", 48, 90); x.fillStyle = "#5ce611"; x.font = F(800, 64); x.fillText("SBC 4127 · Walter", 48, 184);
  const boton = (y, txt, f, t) => { x.fillStyle = f; rr(x, 48, y, w - 96, 190, 95); x.fillStyle = t; x.font = F(900, 92); x.textAlign = "center"; x.fillText(txt, w / 2, y + 100); x.textAlign = "left"; };
  if (estado < 2) {
    { const y = 340; x.fillStyle = "#ffffff"; rr(x, 48, y, w - 96, 330, 44); x.fillStyle = "#0b1220"; x.font = F(900, 104); x.fillText("Cambio", 92, y + 110); x.fillText("de batería", 92, y + 228); tick(x, w - 150, y + 165, 62); }
    boton(860, "Cerrar orden", estado ? "#3fa60a" : "#5ce611", "#0b1220"); pulso(x, w / 2, 1100, p, 1.5);
  } else if (estado === 2) {
    const s = 0.88 + 0.12 * bk(u);
    x.save(); x.translate(w / 2, 720); x.scale(s, s); x.translate(-w / 2, -720);
    x.fillStyle = "#ffffff"; rr(x, 36, 300, w - 72, 640, 46); x.strokeStyle = "#c7655b"; x.lineWidth = 22; x.beginPath(); x.roundRect(36, 300, w - 72, 640, 46); x.stroke();
    x.fillStyle = "#c7655b"; x.font = F(900, 106); x.fillText("Falta devolver:", 84, 412, w - 170); x.font = F(900, 190); x.fillText("1", 84, 570); mini10(x, 330, 570, 1.15, "#c7655b");
    x.fillStyle = "#0b1220"; x.font = F(900, 98); x.fillText("Llave de 10", 84, 728); x.font = F(800, 74); x.fillStyle = "#1f3254"; x.fillText("Maxi · desde 9:31", 84, 850);
    x.restore();
    boton(1010, "Cerrar orden", "#d3d1c4", "#77807f");
  } else {
    const s = 0.9 + 0.1 * bk(u);
    x.save(); x.translate(w / 2, 530); x.scale(s, s); x.translate(-w / 2, -530);
    x.fillStyle = "#ffffff"; rr(x, 36, 310, w - 72, 430, 46); x.fillStyle = "#0b1220"; x.font = F(900, 98); x.fillText("Llave de 10", 84, 430); x.fillStyle = "#2c7a05"; x.font = F(900, 90); x.fillText("Devuelta 9:56", 84, 600, 660); tick(x, w - 120, 594, 54);
    x.restore();
    if (estado >= 4) { x.fillStyle = "#5ce611"; rr(x, 36, 800, w - 72, 270, 60); x.fillStyle = "#0b1220"; x.font = F(900, 90); x.fillText("Orden cerrada", 78, 938, 680); x.save(); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w - 118, 934, 54, 0, 7); x.fill(); tilde(x, w - 116, 938, 54, "#5ce611", 15); x.restore(); }
    else boton(840, "Cerrar orden", "#5ce611", "#0b1220");
  }
  pantBancoT.needsUpdate = true;
}
// "Herramientas afuera: 2" (Q4). paso 1: la de 10 ya en su lugar · 2 y 3: se marcan las dos que siguen afuera
function dibujarAfuera(paso) {
  const k = `a|${paso}`; if (yaDib(pantBancoT, k)) return;
  const { x } = pantBancoT.userData, w = 960;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 330); x.fillStyle = "#5ce611"; x.fillRect(0, 330, w, 12);
  x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; x.font = F(900, 92); x.fillText("Herramientas", 48, 108); x.fillText("afuera:", 48, 228);
  x.fillStyle = "#5ce611"; x.font = F(900, 260); x.textAlign = "center"; x.fillText("2", w - 150, 184); x.textAlign = "left";
  const fila = (y, a, b, ok, marca) => { x.fillStyle = ok ? "#5ce611" : "#ffffff"; rr(x, 36, y, w - 72, 270, 40); if (marca) { x.strokeStyle = "#16243d"; x.lineWidth = 14; x.beginPath(); x.roundRect(36, y, w - 72, 270, 40); x.stroke(); } x.fillStyle = "#0b1220"; x.font = F(900, 104); x.fillText(a, 80, y + 94); x.font = F(800, 82); x.fillStyle = ok ? "#0b1220" : "#1f3254"; x.fillText(b, 80, y + 198); if (ok) { x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w - 128, y + 135, 54, 0, 7); x.fill(); tilde(x, w - 126, y + 139, 54, "#5ce611", 15); } };
  fila(376, "Llave de 10", "En su lugar", true, false); fila(674, "Crique", "Lo tiene Maxi", false, paso >= 2); fila(972, "Torquímetro", "Lo tiene Óscar", false, paso >= 3);
  pantBancoT.needsUpdate = true;
}
