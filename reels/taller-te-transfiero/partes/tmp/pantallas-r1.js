// (r1) barra de estado con la hora de la escena; textos de interfaz ≥ 36 px en el lienzo (el celular se ve ~1:1)
const barraCel = (x, w, hora = "18:30") => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, 56); x.fillStyle = "#efeee5"; x.font = F(700, 36); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText(hora, 24, 30); };
// ---- Óscar · la app del banco (genérica, sin marca): el circulito de actualizar gira y el contenido baja con el dedo ----
function dibujarBanco(ang, baja) {
  const k = `b|${Math.round(ang * 10)}|${Math.round(baja)}`; if (yaDib(pantOT, k)) return;
  const { x } = pantOT.userData, w = 600, h = 1200;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  const y0 = 220 + baja;
  if (baja > 4 || ang > 0) { const cx = w / 2, cy = 220 + Math.max(56, baja * 0.6); x.strokeStyle = "#16243d"; x.lineWidth = 16; x.lineCap = "round"; x.beginPath(); x.arc(cx, cy, 44, ang, ang + 4.6); x.stroke(); }
  x.fillStyle = "#ffffff"; rr(x, 22, y0 + 40, w - 44, 220, 26);
  x.fillStyle = "#1f3254"; x.font = F(700, 40); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText("Saldo", 50, y0 + 96);
  x.fillStyle = "#c7655b"; x.font = F(900, 96); x.fillText("$ 9.300", 50, y0 + 196);
  x.fillStyle = "#1f3254"; x.font = F(800, 44); x.fillText("Movimientos", 30, y0 + 320);
  const mov = (i, a, b, c) => { const y = y0 + 360 + i * 160; x.fillStyle = "#ffffff"; rr(x, 22, y, w - 44, 144, 22); x.fillStyle = "#5d6b80"; x.font = F(700, 36); x.textAlign = "left"; x.fillText(a, 46, y + 42); x.fillStyle = "#0b1220"; x.font = F(800, 40); x.fillText(b, 46, y + 102); x.textAlign = "right"; x.fillStyle = "#c7655b"; x.font = F(900, 40); x.fillText(c, w - 46, y + 102); x.textAlign = "left"; };
  mov(0, "Jue 26/11", "Proveedor", "−$ 12.400"); mov(1, "Mié 25/11", "Luz", "−$ 3.180"); mov(2, "Mar 24/11", "Alquiler", "−$ 38.000");
  // la cabecera tapa el contenido que baja
  x.fillStyle = "#16243d"; x.fillRect(0, 56, w, 164); barraCel(x, w, "10:00"); x.fillStyle = "#efeee5"; x.font = F(900, 60); x.textBaseline = "middle"; x.fillText("Mi banco", 30, 140);
  if (baja > 4 || ang > 0) { const cx = w / 2, cy = 220 + Math.max(56, baja * 0.6); x.fillStyle = "#efeee5"; x.beginPath(); x.arc(cx, cy, 62, 0, 7); x.fill(); x.strokeStyle = "#16243d"; x.lineWidth = 16; x.lineCap = "round"; x.beginPath(); x.arc(cx, cy, 40, ang, ang + 4.6); x.stroke(); }
  pantOT.needsUpdate = true;
}
// ---- Óscar · transferir $ 64.000 a Hugo (Q4) ----
const BTN = { conf: 665, pagarW: 660, pagarD: 726 };   // la y (lienzo 600 × 1200) de cada botón, para que el dedo toque ahí
function dibujarTransferir(estado) {
  if (yaDib(pantOT, `t|${estado}`)) return;
  const { x } = pantOT.userData, w = 600, h = 1200;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); barraCel(x, w, "9:01");
  x.fillStyle = "#16243d"; x.fillRect(0, 56, w, 150); x.fillStyle = "#efeee5"; x.font = F(900, 58); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText("Transferir", 30, 132);
  x.fillStyle = "#ffffff"; rr(x, 22, 240, w - 44, 300, 26); x.fillStyle = "#1f3254"; x.font = F(700, 40); x.fillText("A: Hugo · Repuestos", 50, 300);
  x.fillStyle = "#0b1220"; x.font = F(900, 100); x.fillText("$ 64.000", 50, 430);
  if (estado < 2) { x.fillStyle = estado ? "#3fa60a" : "#5ce611"; rr(x, 40, BTN.conf - 65, w - 80, 130, 65); x.fillStyle = "#0b1220"; x.font = F(900, 56); x.textAlign = "center"; x.fillText("Confirmar", w / 2, BTN.conf); x.textAlign = "left"; }
  else { x.fillStyle = "#5ce611"; rr(x, 40, BTN.conf - 65, w - 80, 130, 30); x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText("Enviado", 80, BTN.conf); tick(x, 80 + x.measureText("Enviado").width + 50, BTN.conf, 32); }
  pantOT.needsUpdate = true;
}
// ---- un chat genérico (no es WhatsApp: sin logo ni su verde): cabecera "Mecánica Óscar" y burbujas ----
function chatCab(x, w, hora) {
  barraCel(x, w, hora); x.fillStyle = "#16243d"; x.fillRect(0, 56, w, 130);
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(72, 121, 40, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 36); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("MÓ", 72, 123);
  x.textAlign = "left"; x.fillStyle = "#efeee5"; x.font = F(800, 46); x.fillText("Mecánica Óscar", 130, 121);
  x.fillStyle = "#e4e2d6"; x.fillRect(0, 186, w, 1014);
}
// ---- Walter · el detalle de la orden con "Pagar" (Q1) · estado: 0 detalle, 1 el botón apretado, 2 "Pago recibido ✓" ----
function dibujarWalter(estado) {
  if (yaDib(pantWT, `w|${estado}`)) return;
  const { x } = pantWT.userData, w = 600;
  chatCab(x, w, "18:31");
  x.fillStyle = "#ffffff"; rr(x, 18, 206, w - 36, 680, 28);
  x.fillStyle = "#0b1220"; x.font = F(900, 46); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText("Tu auto está pronto", 40, 260); tick(x, 40 + x.measureText("Tu auto está pronto").width + 30, 260, 22);
  x.fillStyle = "#1f3254"; x.font = F(700, 38); x.fillText("SBC 4127 · Orden 1.612", 40, 320);
  const fila = (y, a, b) => { x.fillStyle = "#1f3254"; x.font = F(700, 38); x.textAlign = "left"; x.fillText(a, 40, y); x.textAlign = "right"; x.fillStyle = "#0b1220"; x.font = F(800, 40); x.fillText(b, w - 40, y); x.textAlign = "left"; };
  fila(392, "Pastillas y discos", "$ 9.800"); fila(450, "Mano de obra", "$ 8.600");
  x.fillStyle = "#d9d7c9"; x.fillRect(40, 488, w - 80, 4);
  x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText("Total", 40, 545); x.textAlign = "right"; x.fillText("$ 18.400", w - 40, 545); x.textAlign = "left";
  x.fillStyle = estado >= 1 ? "#3fa60a" : "#5ce611"; rr(x, 40, BTN.pagarW - 60, w - 80, 120, 60); x.fillStyle = "#0b1220"; x.font = F(900, 58); x.textAlign = "center"; x.fillText("Pagar", w / 2, BTN.pagarW);
  x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(40, 744, w - 80, 104, 52); x.stroke(); x.font = F(800, 38); x.fillStyle = "#16243d"; x.fillText("Datos para transferir", w / 2, 797); x.textAlign = "left";
  if (estado >= 2) { x.fillStyle = "#5ce611"; rr(x, 40, 920, w - 60, 170, 28); x.fillStyle = "#0b1220"; x.font = F(900, 52); x.fillText("Pago recibido", 70, 984); tick(x, 70 + x.measureText("Pago recibido").width + 40, 984, 28); x.font = F(700, 38); x.fillText("$ 18.400 · Orden 1.612", 70, 1050); }
  pantWT.needsUpdate = true;
}
// ---- Daniel · el recordatorio amable (Q2) · 0, 1 apretado, 2 pagado ----
function dibujarDaniel(estado) {
  if (yaDib(pantDT, `d|${estado}`)) return;
  const { x } = pantDT.userData, w = 600;
  chatCab(x, w, "10:00");
  x.fillStyle = "#ffffff"; rr(x, 18, 206, w - 36, 660, 28);
  x.fillStyle = "#0b1220"; x.font = F(800, 42); x.textBaseline = "middle"; x.textAlign = "left";
  ["Hola Daniel, ¿cómo", "anda la camioneta?", "Te quedó pendiente", "la orden 1.598:"].forEach((l, i) => x.fillText(l, 40, 262 + i * 58));
  x.font = F(900, 80); x.fillText("$ 31.500", 40, 528);
  x.font = F(700, 40); x.fillStyle = "#1f3254"; x.fillText("Cuando puedas:", 40, 612);
  x.fillStyle = estado >= 1 ? "#3fa60a" : "#5ce611"; rr(x, 40, BTN.pagarD - 60, w - 80, 120, 60); x.fillStyle = "#0b1220"; x.font = F(900, 58); x.textAlign = "center"; x.fillText("Pagar", w / 2, BTN.pagarD); x.textAlign = "left";
  if (estado >= 2) { x.fillStyle = "#5ce611"; rr(x, 40, 900, w - 60, 170, 28); x.fillStyle = "#0b1220"; x.font = F(900, 52); x.fillText("Pago recibido", 70, 964); tick(x, 70 + x.measureText("Pago recibido").width + 40, 964, 28); x.font = F(700, 38); x.fillText("$ 31.500 · Orden 1.598", 70, 1030); }
  pantDT.needsUpdate = true;
}
// ---- Hugo · la notificación de la transferencia (Q4): "Transferencia" / "recibida ✓" en dos renglones ----
function dibujarHugo(llego) {
  if (yaDib(pantHT, `h|${llego}`)) return;
  const { x } = pantHT.userData, w = 600, h = 1200;
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(300, 150); x.fillText("9:01", w / 2, 210); x.font = F(700, 38); x.fillText("lunes 30 de noviembre", w / 2, 310);
  if (llego) {
    x.fillStyle = "#efeee5"; rr(x, 24, 400, w - 48, 440, 34);
    x.textAlign = "left"; x.fillStyle = "#1f3254"; x.font = F(800, 38); x.fillText("Mi banco · ahora", 56, 456);
    x.fillStyle = "#0b1220"; x.font = F(900, 52); x.fillText("Transferencia", 56, 530); x.fillText("recibida", 56, 592); tick(x, 56 + x.measureText("recibida").width + 38, 592, 26);
    x.font = F(900, 88); x.fillText("$ 64.000", 56, 690); x.font = F(700, 40); x.fillStyle = "#1f3254"; x.fillText("de Mecánica Óscar", 56, 780);
  }
  x.textAlign = "left"; pantHT.needsUpdate = true;
}
