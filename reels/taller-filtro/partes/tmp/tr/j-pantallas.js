
// ================= PANTALLAS =================
const pesos = (n) => Math.round(n).toLocaleString("es-UY").replace(/,/g, ".");
const tick = (x, cx, cy, r) => { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); tilde(x, cx + r * 0.04, cy + r * 0.06, r * 1.02, "#0b1220", r * 0.26); };
const cabecera = (x, w, alto, a, b) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, alto); x.fillStyle = "#5ce611"; x.fillRect(0, alto, w, 12); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; ajustar(x, a, 900, 74, w - 70); x.fillText(a, 36, b ? alto * 0.36 : alto * 0.52); if (b) { x.fillStyle = "#5ce611"; ajustar(x, b, 700, 54, w - 70); x.fillText(b, 36, alto * 0.75); } };
const pill = (x, X, Y, txt, fondo, tinta, px = 50, peso = 900) => { x.font = F(peso, px); const tw = x.measureText(txt).width + px * 1.1; x.fillStyle = fondo; rr(x, X, Y, tw, px * 1.75, px * 0.88); x.fillStyle = tinta; x.textBaseline = "middle"; x.fillText(txt, X + px * 0.55, Y + px * 0.92); return X + tw + 16; };
const fotoFiltro = (x, cx, cy, r) => {
  // el filtro dibujado (cilindro navy con la base de chapa y la junta)
  x.fillStyle = "#1f3254"; rr(x, cx - r, cy - r * 0.9, r * 2, r * 1.8, r * 0.25);
  x.fillStyle = "#0b1220"; for (let i = -1; i <= 1; i++) x.fillRect(cx - r, cy + i * r * 0.45 - 3, r * 2, 6);
  x.fillStyle = "#b4b8bf"; rr(x, cx - r * 1.02, cy - r * 1.08, r * 2.04, r * 0.32, r * 0.12);
  x.fillStyle = "#23262c"; rr(x, cx - r * 0.7, cy - r * 1.2, r * 1.4, r * 0.16, r * 0.08);
};
// ---- la tablet del banco · la orden del turno con el filtro reservado (Q1i) ----
let claveBanco = "";
function dibujarOrdenTurno(u) {
  const k = u >= 1 ? 2 : u > 0 ? 1 : 0, clave = `t|${k}`; if (clave === claveBanco) return; claveBanco = clave;
  const { x } = pantBancoT.userData, w = 960, h = 1280;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  cabecera(x, w, 200, "Turno · martes 8:00", "SBC 4127 · Walter");
  x.fillStyle = "#ffffff"; rr(x, 26, 238, w - 52, 150, 30);
  x.fillStyle = "#0b1220"; x.font = F(800, 62); x.textBaseline = "middle"; x.fillText("Cambio de aceite", 56, 290); x.fillStyle = "#1f3254"; x.font = F(700, 54); x.fillText("y filtro · 20 min", 56, 352);
  x.fillStyle = "#1f3254"; x.font = F(800, 56); x.fillText("Repuestos", 40, 452);
  x.fillStyle = k >= 1 ? "#5ce611" : "#ffffff"; rr(x, 26, 494, w - 52, 330, 30);
  fotoFiltro(x, 130, 640, 64);
  x.fillStyle = "#0b1220"; x.font = F(900, 72); x.fillText("Filtro de aceite", 236, 572);
  if (k >= 1) { x.font = F(900, 72); x.fillText("Reservado", 236, 668); tick(x, 640, 668, 40); x.font = F(700, 52); x.fillText("desde el lunes 18:10", 236, 760); }
  else { x.fillStyle = "#5d6b80"; x.font = F(700, 56); x.fillText("En estante: 4", 236, 668); }
  x.fillStyle = "#ffffff"; rr(x, 26, 856, w - 52, 150, 30);
  x.fillStyle = "#0b1220"; x.font = F(800, 62); x.fillText("Aceite 4 L", 56, 931); tick(x, w - 96, 931, 40);
  x.fillStyle = "#16243d"; x.fillRect(0, 1060, w, 220); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.font = F(800, 64); x.fillText("Todo en el estante", w / 2 - 40, 1170); tick(x, w / 2 + 300, 1170, 40); x.textAlign = "left";
  pantBancoT.needsUpdate = true;
}
// ---- la tablet del banco · los turnos de mañana con sus repuestos y "Comprado de apuro este mes: $ 0" (Q3) ----
function dibujarManana(t) {
  const v = t < T.cero0 ? 690 : t >= T.cero ? 0 : Math.round(lerp(690, 0, eio(sg(t, T.cero0, T.cero))) / 10) * 10;
  const clave = `m|${v}`; if (clave === claveBanco) return; claveBanco = clave;
  const { x } = pantBancoT.userData, w = 960, h = 1280;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  cabecera(x, w, 200, "Turnos de mañana", "Repuestos de cada uno");
  const fila = (y, hora, mat2, rep, est, verde = true, sub = null) => {
    x.fillStyle = "#ffffff"; rr(x, 24, y, w - 48, sub ? 252 : 196, 28);
    x.fillStyle = "#0b1220"; x.textBaseline = "middle"; x.font = F(900, 62); x.fillText(hora, 50, y + 56); const hw = x.measureText(hora).width;
    x.font = F(800, 58); x.fillStyle = "#1f3254"; x.fillText("· " + mat2, 50 + hw + 16, y + 56);
    x.fillStyle = "#0b1220"; ajustar(x, rep, 800, 56, w - 230); x.fillText(rep, 50, y + 134);
    if (verde) tick(x, w - 86, y + 134, 38);
    if (sub) { x.fillStyle = "#3fa60a"; ajustar(x, sub, 800, 50, w - 110); x.fillText(sub, 50, y + 206); }
  };
  fila(226, "8:00", "SAF 2290", "Pastillas de freno", true);
  fila(440, "9:30", "SCD 7315", "Correa de distribución", true, "Pedida el lunes · llega 7:30");
  fila(710, "11:00", "SBA 5518", "Filtro de aire", true);
  x.fillStyle = "#16243d"; x.fillRect(0, 940, w, 340);
  x.textAlign = "center"; x.fillStyle = "#efeee5"; x.font = F(700, 56); x.fillText("Comprado de apuro este mes:", w / 2, 1030, w - 60);
  x.fillStyle = v > 0 ? "#c7655b" : "#5ce611"; x.font = F(900, 150); x.fillText("$ " + pesos(v), w / 2, 1160); x.textAlign = "left";
  pantBancoT.needsUpdate = true;
}
// ---- la tablet de mano · el stock del filtro: 4 → 3, mínimo 3, el aviso y el pedido armado; "Enviar" → "Enviado" (Q2) ----
let claveTab = "";
function dibujarStock(t) {
  const n = t >= T.usa ? 3 : 4, av = t >= T.minimo ? 1 : 0, ped = t >= T.pedido ? 1 : 0, env = t >= T.envia ? 1 : 0, toque = t >= T.usa - 0.12 && t < T.usa + 0.1 ? 1 : 0, bt = t >= T.envia - 0.1 && t < T.envia + 0.08 ? 1 : 0;
  const clave = `s|${n}|${av}|${ped}|${env}|${toque}|${bt}`; if (clave === claveTab) return; claveTab = clave;
  const { x } = pantTabT.userData, w = 900, h = 1280;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  cabecera(x, w, 160, "Filtro de aceite");
  x.fillStyle = "#ffffff"; rr(x, 24, 190, w - 48, 300, 30);
  x.fillStyle = "#1f3254"; x.font = F(800, 56); x.textBaseline = "middle"; x.fillText("En estante", 56, 250);
  x.fillStyle = n < 4 ? "#b07a1e" : "#0b1220"; x.font = F(900, 190); x.fillText(String(n), 56, 380);
  x.fillStyle = "#1f3254"; x.font = F(800, 60); x.fillText("Mínimo: 3", 330, 330); if (!av) { x.font = F(700, 50); x.fillStyle = "#5d6b80"; x.fillText("SBC 4127 · orden 1.530", 330, 410, w - 380); }
  if (av) { x.fillStyle = "#e9b949"; rr(x, 330, 372, 500, 84, 42); x.fillStyle = "#0b1220"; x.font = F(900, 50); x.fillText("Llegó al mínimo", 362, 416); }
  if (!ped) {
    x.fillStyle = toque ? "#3fa60a" : "#16243d"; rr(x, 24, 520, w - 48, 150, 30); x.fillStyle = "#efeee5"; x.font = F(800, 58); x.fillText("Usado en la orden 1.530", 60, 597, w - 120);
  } else {
    x.fillStyle = "#ffffff"; rr(x, 24, 520, w - 48, 560, 30); x.strokeStyle = env ? "#5ce611" : "#16243d"; x.lineWidth = 8; x.beginPath(); x.roundRect(24, 520, w - 48, 560, 30); x.stroke();
    x.fillStyle = "#1f3254"; x.font = F(800, 56); x.fillText("Pedido al proveedor", 60, 590);
    x.fillStyle = "#0b1220"; x.font = F(900, 74); x.fillText("Filtro de aceite × 10", 60, 690, w - 120);
    x.fillStyle = "#1f3254"; x.font = F(700, 58); x.fillText("$ 420 c/u", 60, 790); x.fillStyle = "#0b1220"; x.font = F(900, 74); x.textAlign = "right"; x.fillText("$ 4.200", w - 60, 790); x.textAlign = "left";
    if (!env) { x.fillStyle = bt ? "#3fa60a" : "#5ce611"; rr(x, 60, 870, w - 120, 160, 80); x.fillStyle = "#0b1220"; x.font = F(900, 84); x.textAlign = "center"; x.fillText("Enviar", w / 2, 952); x.textAlign = "left"; }
    else { x.fillStyle = "#5ce611"; rr(x, 60, 862, w - 120, 182, 40); x.fillStyle = "#0b1220"; x.font = F(900, 70); x.fillText("Enviado", 96, 922); tick(x, 420, 922, 36); x.font = F(800, 54); x.fillText("llega el jueves 17/12", 96, 1000, w - 200); }
  }
  pantTabT.needsUpdate = true;
}
// ---- la tablet de mano · el panel de repuestos (Q5t, Óscar la gira a cámara) ----
function dibujarRepuestos() {
  if (claveTab === "r") return; claveTab = "r";
  const { x } = pantTabT.userData, w = 900, h = 1280;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  cabecera(x, w, 160, "Repuestos");
  x.fillStyle = "#16243d"; rr(x, 24, 190, w - 48, 300, 30); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 200); x.fillText("46", w / 2, 320); x.font = F(700, 56); x.fillText("en el estante, contados", w / 2, 440); x.textAlign = "left";
  const fila = (y, a, b) => { x.fillStyle = "#ffffff"; rr(x, 24, y, w - 48, 170, 30); x.fillStyle = "#0b1220"; x.font = F(800, 60); x.fillText(a, 56, y + 86); x.font = F(900, 92); x.textAlign = "right"; x.fillText(b, w - 150, y + 86); x.textAlign = "left"; tick(x, w - 86, y + 86, 38); };
  fila(520, "Bajo el mínimo", "0"); fila(718, "Pedidos en camino", "2");
  x.fillStyle = "#1f3254"; x.font = F(700, 52); x.fillText("Filtros × 10 · jueves 17/12", 56, 960); x.fillText("Correa · mañana 7:30", 56, 1040);
  x.fillStyle = "#5ce611"; x.fillRect(0, 1110, w, 170); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 70); x.fillText("Comprado de apuro: $ 0", w / 2, 1196, w - 60); x.textAlign = "left";
  pantTabT.needsUpdate = true;
}
