// =====================================================================================================
// PANTALLAS: un plano pegado a la cámara (el celular de Héctor, la hoja de ruta, el panel); se redibuja por estado (clave)
// =====================================================================================================
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
function pulsoV(x, cx, cy, u, k = 1) {
  if (u < 0 || u >= 1) return;
  x.save(); x.globalAlpha = 0.55 * (1 - u); x.fillStyle = "#ffffff"; x.beginPath(); x.arc(cx, cy, k * (24 + 40 * u), 0, 7); x.fill();
  x.globalAlpha = 1 - u * u; x.strokeStyle = "#0b1220"; x.lineWidth = 15 * k; x.beginPath(); x.arc(cx, cy, k * (30 + 34 * u), 0, 7); x.stroke(); x.strokeStyle = "#5ce611"; x.lineWidth = 8 * k; x.stroke(); x.restore();
}
const pu = (v) => (v <= 0 || v >= 1 ? -1 : Math.round(v * 14) / 14);
const txt = (x, s, X, Y, w, px, color = "#0b1220", al = "left") => { x.fillStyle = color; x.textAlign = al; x.textBaseline = "middle"; x.font = F(w, px); x.fillText(s, X, Y); x.textAlign = "left"; };
const celT = lienzo(1080, 1920, () => {});
const CELU = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: celT, transparent: true, depthTest: false, toneMapped: false })); CELU.renderOrder = 30; CELU.layers.set(1); camera.add(CELU);
function ponerCelu(on, s = 1, dy = 0) { CELU.visible = on; if (!on) return; const k = halfK(); CELU.position.set(0, -dy * k, -1); CELU.scale.set(1080 * k * s, 1920 * k * s, 1); }
// el marco: x 60-1020, y 150-1770. La pantalla: 92-988 x 182-1738
const PA = { x: 92, y: 182, w: 896, h: 1556 };
function baseCel(x, a, b, alto = 250, fondo = "#efeee5") {
  x.clearRect(0, 0, 1080, 1920); x.fillStyle = "rgba(5,10,20,0.4)"; rr(x, 80, 176, 960, 1620, 104); x.fillStyle = "#0b1220"; rr(x, 60, 150, 960, 1620, 104); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(63, 153, 954, 1614, 101); x.stroke();
  x.fillStyle = fondo; rr(x, PA.x, PA.y, PA.w, PA.h, 76); x.save(); x.beginPath(); x.roundRect(PA.x, PA.y, PA.w, PA.h, 76); x.clip(); x.fillStyle = "#16243d"; x.fillRect(PA.x, PA.y, PA.w, alto); x.fillStyle = "#5ce611"; x.fillRect(PA.x, PA.y + alto, PA.w, 12); x.restore();
  ajustar(x, a, 900, 82, 800); x.fillStyle = "#efeee5"; x.textBaseline = "middle"; x.textAlign = "left"; x.fillText(a, 140, PA.y + alto * 0.42); if (b) txt(x, b, 140, PA.y + alto * 0.78, 700, 54, "#5ce611");
}
const globoCh = (x, X, Y, W, H, lineas) => { x.fillStyle = "#ffffff"; rr(x, X, Y, W, H, 44); x.beginPath(); x.moveTo(X + 10, Y + 60); x.lineTo(X - 26, Y + 26); x.lineTo(X + 60, Y + 14); x.fill(); lineas.forEach(([s, w, px, dy]) => txt(x, s, X + 44, Y + dy, w, px)); };
const botonCh = (x, Y, H, s, sel) => { x.fillStyle = sel ? "#5ce611" : "#ffffff"; rr(x, 134, Y, 812, H, 48); x.strokeStyle = sel ? "#0b1220" : "#8fa3c4"; x.lineWidth = 9; x.beginPath(); x.roundRect(134, Y, 812, H, 48); x.stroke(); txt(x, s, 190, Y + H / 2 + 4, 900, 82); if (sel) { x.fillStyle = "#0b1220"; x.beginPath(); x.arc(862, Y + H / 2, 52, 0, 7); x.fill(); tilde(x, 863, Y + H / 2 + 2, 52, "#5ce611", 14); } };
const NOMB = "Distribuidora Rubén";
function dibPregunta(sel, p) {
  const k = `p|${sel}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x, NOMB, "ahora");
  globoCh(x, 146, 520, 780, 400, [["Hola, Héctor.", 700, 74, 100], ["¿Cerrás", 900, 118, 218], ["en enero?", 900, 118, 330]]);
  botonCh(x, 1020, 200, "Sí, cierro", sel); botonCh(x, 1260, 200, "No, abro", false); pulsoV(x, 640, 1124, p, 1.9); celT.needsUpdate = true;
}
function dibCalendario(n, p) {   // n = cuántos días marcados (0-14), desde el lunes 4
  const k = `c|${n}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x, "¿Qué días cerrás?", "Enero");
  const cw = 118, x0 = 540 - cw * 3.5, y0 = 640; ["L", "M", "M", "J", "V", "S", "D"].forEach((d, i) => txt(x, d, x0 + (i + 0.5) * cw, 540, 800, 58, "#4a586e", "center"));
  const Y = (f) => y0 + f * 122;
  for (let f = 0; f < 2; f++) { const c = cl(n - f * 7, 0, 7); if (c > 0) { x.fillStyle = "#5ce611"; rr(x, x0 + 4, Y(f + 1) - 54, c * cw - 8, 108, 54); } }
  for (let d = 1; d <= 31; d++) { const q = d + 3, i = q % 7, f = Math.floor(q / 7), m = d >= 4 && d < 4 + n; txt(x, String(d), x0 + (i + 0.5) * cw, Y(f), m ? 900 : 700, 66, m ? "#0b1220" : d < 4 ? "#9aa0a8" : "#1f3254", "center"); }
  x.fillStyle = "#16243d"; rr(x, 134, 1310, 812, 330, 50); txt(x, "Cierro", 540, 1390, 700, 70, "#efeee5", "center"); txt(x, n >= 14 ? "Del 4 al 17" : "…", 540, 1526, 900, 132, "#5ce611", "center"); pulsoV(x, x0 + 6.5 * cw, Y(2), p, 1.6); celT.needsUpdate = true;
}
function dibPedido(sel, p) {
  const k = `d|${sel}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x, NOMB, "ahora");
  globoCh(x, 146, 520, 780, 400, [["¿Y tu pedido", 900, 104, 146], ["de los martes?", 900, 90, 278]]);
  botonCh(x, 1020, 200, "Antes de cerrar", false); botonCh(x, 1260, 200, "Para la vuelta", sel); pulsoV(x, 640, 1364, p, 1.9); celT.needsUpdate = true;
}
function dibAnotado(u) {
  const k = `a|${Math.round(u * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x, NOMB, "ahora");
  const s = 0.7 + 0.3 * bk(u); x.save(); x.translate(540, 800); x.scale(s, s); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(0, 0, 200, 0, 7); x.fill(); tilde(x, 6, 10, 200, "#0b1220", 48); x.restore();
  txt(x, "Anotado", 540, 1150, 900, 168, "#0b1220", "center"); txt(x, "Va el lunes 18.", 540, 1330, 800, 100, "#0b1220", "center"); celT.needsUpdate = true;
}
// la hoja de ruta del Ruso (Q2i)
function dibRuta(n) {
  const k = `r|${n}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x, "Hoy: 5 paradas", "Martes 5 de enero", 330);
  x.fillStyle = "#16243d"; x.fillRect(PA.x + 20, PA.y + 60, PA.w - 40, 130); ajustar(x, "Hoy: 5 paradas", 900, 116, 810); x.fillStyle = "#5ce611"; x.textBaseline = "middle"; x.fillText("Hoy: 5 paradas", 136, PA.y + 140); x.fillStyle = "#16243d"; x.fillRect(PA.x + 20, PA.y + 210, PA.w - 40, 100); txt(x, "Martes 5 de enero", 140, PA.y + 258, 700, 62, "#efeee5");
  const fila = (i, num, a, b, on) => { const Y = 556 + i * 224; x.fillStyle = on ? "#ffffff" : "#d5d3c8"; rr(x, 124, Y, 832, 200, 40); if (on) { x.strokeStyle = "#5ce611"; x.lineWidth = 9; x.beginPath(); x.roundRect(124, Y, 832, 200, 40); x.stroke(); } x.fillStyle = on ? "#5ce611" : "#9a9c9f"; x.beginPath(); x.arc(212, Y + 100, 58, 0, 7); x.fill(); if (num) txt(x, num, 212, Y + 104, 900, 68, "#0b1220", "center"); else { x.fillStyle = "#efeee5"; rr(x, 180, Y + 90, 64, 20, 10); } ajustar(x, a, 900, 68, 640); x.fillStyle = on ? "#0b1220" : "#5c6066"; x.textBaseline = "middle"; x.fillText(a, 298, Y + 68); txt(x, b, 298, Y + 142, 700, 56, on ? "#3a6a1c" : "#7d5a4e"); };
  fila(0, "1", "Panadería Nelly", "abierto", true);
  if (n > 0) fila(1, "", "Rotisería Graciela", "licencia", false); if (n > 1) fila(2, "", "Kiosco Susana", "licencia", false); if (n > 2) fila(3, "", "Súper Héctor", "licencia hasta el 17", false); fila(4, "2", "Cantina del Club", "abierto", true);
  celT.needsUpdate = true;
}
// el panel (Q4p): el 0 enorme
function dibPanel(n, u) {
  const k = `n|${n}|${Math.round(u * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x, "Pedidos de los martes", "14 comercios");
  [["Abiertos", "5"], ["Antes de cerrar", "6"], ["Para la vuelta", "3"]].forEach(([a, b], i) => { if (i >= n) return; const Y = 494 + i * 176; x.fillStyle = "#ffffff"; rr(x, 124, Y, 832, 156, 38); txt(x, a, 168, Y + 82, 800, 76); x.fillStyle = "#0b1220"; txt(x, b, 910, Y + 82, 900, 116, "#0b1220", "right"); });
  x.fillStyle = "#0b1220"; rr(x, 124, 1034, 832, 640, 52); x.strokeStyle = "#5ce611"; x.lineWidth = 12; x.beginPath(); x.roundRect(124, 1034, 832, 640, 52); x.stroke(); txt(x, "De vuelta al depósito", 540, 1120, 800, 72, "#efeee5", "center");
  if (u > 0) { const s = 0.6 + 0.4 * bk(u); x.save(); x.translate(540, 1406); x.scale(s, s); x.font = F(900, 460); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#5ce611"; x.fillText("0", 0, 20); x.restore(); x.textAlign = "left"; } celT.needsUpdate = true;
}
{ // el monitor de la oficina
  const { x } = pantMon.userData; x.fillStyle = "#efeee5"; x.fillRect(0, 0, 1200, 900); x.fillStyle = "#16243d"; x.fillRect(0, 0, 1200, 190); x.fillStyle = "#5ce611"; x.fillRect(0, 190, 1200, 14); txt(x, "Pedidos de los martes", 50, 100, 900, 92, "#efeee5"); x.fillStyle = "#0b1220"; rr(x, 60, 270, 1080, 570, 50); txt(x, "0", 330, 570, 900, 470, "#5ce611", "center"); txt(x, "de vuelta", 540, 500, 900, 116, "#efeee5"); txt(x, "al depósito", 540, 640, 900, 104, "#efeee5"); pantMon.needsUpdate = true;
}
// el celular 3D de Héctor en la mano (Q1): la pantalla con el mensaje
const pantH = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 110); x.fillStyle = "#5ce611"; x.fillRect(0, 110, w, 8); x.fillStyle = "#ffffff"; rr(x, 24, 160, 250, 170, 20); x.fillStyle = "#16243d"; x.fillRect(48, 200, 180, 22); x.fillRect(48, 246, 140, 22); x.fillStyle = "#5ce611"; rr(x, 24, 380, 250, 70, 30); });
const CELH = new THREE.Group(); scene.add(CELH); { CELH.add(caja(0.1, 0.19, 0.016, M.navy, 0, 0, 0, 0.014)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.178), new THREE.MeshBasicMaterial({ map: pantH, toneMapped: false })); p.position.z = 0.0088; CELH.add(p); CELH.add(caja(0.03, 0.03, 0.006, M.navy3, -0.022, 0.06, -0.01, 0.008)); sombras(CELH); }
