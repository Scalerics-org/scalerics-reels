
// =====================================================================================================
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir)
// =====================================================================================================
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
function pulsoV(x, cx, cy, u, k = 1) {   // el toque: un anillo verde que se abre y se va
  if (u < 0 || u >= 1) return;
  x.save(); x.globalAlpha = 0.55 * (1 - u); x.fillStyle = "#ffffff"; x.beginPath(); x.arc(cx, cy, k * (24 + 40 * u), 0, 7); x.fill();
  x.globalAlpha = 1 - u * u; x.strokeStyle = "#0b1220"; x.lineWidth = 15 * k; x.beginPath(); x.arc(cx, cy, k * (30 + 34 * u), 0, 7); x.stroke();
  x.strokeStyle = "#5ce611"; x.lineWidth = 8 * k; x.stroke(); x.restore();
}
const pu = (v) => (v <= 0 || v >= 1 ? -1 : Math.round(v * 14) / 14);
const txt = (x, s, X, Y, w, px, color = "#0b1220", al = "left") => { x.fillStyle = color; x.textAlign = al; x.textBaseline = "middle"; x.font = F(w, px); x.fillText(s, X, Y); x.textAlign = "left"; };
// ---- el celular a pantalla llena (1080 x 1920): dos planos opacos pegados a la cámara (el de Graciela y el de Héctor, para el barrido); la mano va por delante ----
const mkPant = (tex) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); p.renderOrder = 30; p.layers.set(1); camera.add(p); return p; };
const celT = lienzo(1080, 1920, () => {}), celT2 = lienzo(1080, 1920, () => {}), CELU = mkPant(celT), CELU2 = mkPant(celT2);
const ponerPant = (p, on, dx = 0) => { p.visible = on; if (!on) return; const k = halfK(); p.position.set(dx * k, 0, -1); p.scale.set(1080 * k, 1920 * k, 1); };
// el marco: fondo navy claro, cuerpo negro, pantalla crema con cabecera navy. Zona útil: x 66..1014, y 176..1770
function marco(x, hc) {
  x.fillStyle = "#2c4268"; x.fillRect(0, 0, 1080, 1920); x.fillStyle = "#0b1220"; rr(x, 34, 144, 1012, 1660, 104); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(37, 147, 1006, 1654, 101); x.stroke();
  x.fillStyle = "#efeee5"; rr(x, 66, 176, 948, 1596, 76); x.save(); x.beginPath(); x.roundRect(66, 176, 948, 1596, 76); x.clip(); x.fillStyle = "#16243d"; x.fillRect(66, 176, 948, hc); x.fillStyle = "#5ce611"; x.fillRect(66, 176 + hc, 948, 12); x.restore(); x.fillStyle = "#0b1220"; rr(x, 430, 192, 220, 38, 19);
}
// el marco de la tablet del depósito: rectangular, bisel ancho, sin muesca, con la cámara chica arriba. Zona útil: x 96..984, y 230..1700
function marcoTab(x, hc) {
  x.fillStyle = "#24375c"; x.fillRect(0, 0, 1080, 1920); x.fillStyle = "#0b1220"; rr(x, 22, 156, 1036, 1610, 56); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(25, 159, 1030, 1604, 53); x.stroke(); x.fillStyle = "#3a5688"; x.beginPath(); x.arc(540, 190, 10, 0, 7); x.fill();
  x.fillStyle = "#efeee5"; x.fillRect(76, 226, 928, 1470); x.fillStyle = "#16243d"; x.fillRect(76, 226, 928, hc); x.fillStyle = "#5ce611"; x.fillRect(76, 226 + hc, 928, 12);
}
const txtA = (x, s, X, Y, w, px, ancho, color, al = "left") => { x.textBaseline = "middle"; x.textAlign = al; x.fillStyle = color; ajustar(x, s, w, px, ancho); x.fillText(s, X, Y); x.textAlign = "left"; };
const rrs = (x, X, Y, W, H, R, lw, c) => { x.strokeStyle = c; x.lineWidth = lw; x.beginPath(); x.roundRect(X, Y, W, H, R); x.stroke(); };
// Q1c · el portal en el celular de Héctor. a = la factura crece desde su tarjeta (0..1), b = "PDF bajado" (0..1); p1, p2 = los pulsos de los dos toques
const TAR = [{ y: 806, n: "Factura 1048", m: "$ 144.000", v: "Vence el viernes" }, { y: 1168, n: "Factura 1055", m: "$ 84.000", v: "Vence en 18 días" }], TAR_H = 336;
const BOT_PDF = [106, 1344, 424, 170], BOT_PAG = [550, 1344, 424, 170];
function dibujarPortal(a, b, p1, p2, rot, ban = b) {
  const k = `portal|${Math.round(a * 14)}|${Math.round(b * 12)}|${p1}|${p2}|${Math.round(rot * 12)}|${Math.round(ban * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marco(x, 262);
  txtA(x, "Distribuidora Rubén", 112, 296, 900, 76, 850, "#efeee5"); txtA(x, "Hola, Súper Héctor", 112, 380, 800, 62, 850, "#5ce611");
  txt(x, "Tu saldo", 112, 528, 800, 70, "#2b4775"); txtA(x, "$ 228.000", 104, 672, 900, 190, 860, "#0b1220");
  TAR.forEach(({ y, n, m, v }, i) => { x.fillStyle = "#ffffff"; rr(x, 106, y, 868, TAR_H, 44); rrs(x, 106, y, 868, TAR_H, 44, i ? 6 : 12, i ? "#c9c6b8" : "#3fa60a"); txt(x, n, 152, y + 63, 800, 62, "#2b4775"); txt(x, m, 148, y + 172, 900, 128); txt(x, v, 152, y + 276, 800, 60, i ? "#2b4775" : "#2f7f08"); x.strokeStyle = i ? "#b4b2a3" : "#0b1220"; x.lineWidth = 16; x.lineCap = x.lineJoin = "round"; x.beginPath(); x.moveTo(884, y + 128); x.lineTo(924, y + 168); x.lineTo(884, y + 208); x.stroke(); });
  if (rot > 0) { const e = 0.85 + 0.15 * bk(rot); x.save(); x.translate(540, 1632); x.scale(e, e); x.fillStyle = "#0b1220"; rr(x, -434, -80, 868, 160, 46); txtA(x, "Ya estaba acá: aparece sola", 0, 4, 900, 74, 800, "#5ce611", "center"); x.restore(); }
  if (p1 >= 0) pulsoV(x, 800, TAR[0].y + 170, p1, 2);
  if (a > 0) {   // la factura abierta: el mismo papel que la lona
    const e = eo(a); x.save(); x.beginPath(); x.roundRect(66, 176, 948, 1596, 76); x.clip();  x.fillStyle = "#e3e1d4"; x.fillRect(66, 176, 948, 1596); x.fillStyle = "#16243d"; x.fillRect(66, 176, 948, 158); x.fillStyle = "#5ce611"; x.fillRect(66, 334, 948, 12); txtA(x, "Vence el viernes", 540, 284, 900, 66, 850, "#efeee5", "center"); x.globalAlpha = 1;
    const X = 106, Y = lerp(TAR[0].y, 386, e), W = 868, H = lerp(TAR_H, 924, e), f = Math.min(1, H / 924); x.fillStyle = "#fbf7ea"; x.fillRect(X, Y, W, H); x.strokeStyle = "#16243d"; x.lineWidth = 10; x.strokeRect(X + 16, Y + 16, W - 32, H - 32);
    x.save(); x.beginPath(); x.rect(X, Y, W, H); x.clip(); x.translate(540, Y); x.scale(1, f); for (const [s, y, px, an, c] of [["FACTURA", 170, 190, 770, "#0b1220"], ["SÚPER HÉCTOR", 390, 120, 740, "#0b1220"], ["120 cajas", 560, 110, 700, "#16243d"], ["$ 144.000", 760, 170, 760, "#0b1220"]]) txtA(x, s, 0, y, 900, px, an, c, "center"); x.fillStyle = "#16243d"; x.fillRect(-370, 278, 740, 9); x.restore();
    if (a > 0.6) { const q = bk(sg(a, 0.6, 1)); for (const [[bx, by, bw, bh], s, f2, c] of [[BOT_PDF, b > 0 ? "PDF ✓" : "Bajar PDF", "#16243d", "#efeee5"], [BOT_PAG, "Pagar", "#5ce611", "#0b1220"]]) { x.save(); x.translate(bx + bw / 2, by + bh / 2); x.scale(q, q); x.fillStyle = f2; rr(x, -bw / 2, -bh / 2, bw, bh, 40); if (f2 !== "#16243d") rrs(x, -bw / 2, -bh / 2, bw, bh, 40, 9, "#0b1220"); if (s === "PDF ✓") { txt(x, "PDF", -52, 5, 900, 76, c, "center"); tilde(x, 84, 2, 62, "#5ce611", 17); } else txt(x, s, 0, 5, 900, s === "Pagar" ? 80 : 66, c, "center"); x.restore(); } }
    if (p2 >= 0) pulsoV(x, BOT_PDF[0] + 212, BOT_PDF[1] + 85, p2, 2);
    if (ban > 0) { const q = 0.85 + 0.15 * bk(ban); x.save(); x.translate(540, 1670); x.scale(q, q); x.fillStyle = "#5ce611"; rr(x, -434, -68, 868, 136, 44); txt(x, "PDF bajado", -60, 5, 900, 84, "#0b1220", "center"); tilde(x, 260, 2, 74, "#0b1220", 20); x.restore(); }
    x.restore();
  }
  celT.needsUpdate = true;
}
// Q2t · la tablet de Rubén: "Abierta 3 veces". u = entra el bloque; n = cuántas visitas se ven (0..3)
function dibujarVisto(u, n) {
  const k = `visto|${Math.round(u * 12)}|${n}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marcoTab(x, 236); txtA(x, "Súper Héctor", 116, 304, 900, 96, 850, "#efeee5"); txtA(x, "Factura 1048", 118, 398, 800, 70, 850, "#5ce611");
  const e = 0.86 + 0.14 * bk(u); x.save(); x.translate(540, 720); x.scale(e, e); x.fillStyle = "#5ce611"; rr(x, -434, -215, 868, 430, 56); rrs(x, -434, -215, 868, 430, 56, 12, "#0b1220"); txt(x, "Abierta", 0, -112, 900, 140, "#0b1220", "center"); txtA(x, "3 veces", 0, 76, 900, 214, 740, "#0b1220", "center"); x.restore();
  [["Lunes", "9:02"], ["Martes", "13:40"], ["Jueves", "23:15"]].forEach(([d, h], i) => { const y = 958 + i * 132, on = i < n; x.fillStyle = on ? "#ffffff" : "#e0ddcf"; rr(x, 106, y, 868, 118, 36); if (!on) return; x.fillStyle = "#16243d"; x.beginPath(); x.arc(184, y + 59, 40, 0, 7); x.fill(); txt(x, String(i + 1), 184, y + 63, 900, 54, "#5ce611", "center"); txt(x, d, 258, y + 63, 900, 76); txt(x, h, 934, y + 63, 900, 76, "#2b4775", "right"); });
  x.fillStyle = "#16243d"; rr(x, 106, 1362, 868, 112, 40); txtA(x, "Reenvíos de la semana: 0", 540, 1421, 800, 60, 810, "#efeee5", "center"); celT.needsUpdate = true;
}
// Q3c · Pagar. u = "Pagada", s = el saldo ya bajó, p = el pulso
function dibujarPago(u, s, p) {   // s = el saldo en pantalla (baja contando)
  const k = `pago|${Math.round(u * 14)}|${s}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marco(x, 262); txtA(x, "Distribuidora Rubén", 112, 296, 900, 76, 850, "#efeee5"); txtA(x, "Súper Héctor", 112, 380, 800, 62, 850, "#5ce611");
  x.fillStyle = "#ffffff"; rr(x, 106, 490, 868, 500, 48); rrs(x, 106, 490, 868, 500, 48, 8, u > 0 ? "#3fa60a" : "#c9c6b8"); txt(x, "Factura 1048", 540, 580, 900, 100, "#0b1220", "center"); txt(x, u > 0 ? "Pagada hoy" : "Vence hoy", 540, 700, 900, 86, "#2f7f08", "center"); txtA(x, "$ 144.000", 540, 868, 900, 190, 800, "#0b1220", "center");
  const e = u > 0 ? 1 + 0.07 * Math.sin(Math.min(1, u) * Math.PI) : 1; x.save(); x.translate(540, 1196); x.scale(e, e); x.fillStyle = "#5ce611"; rr(x, -434, -150, 868, 300, 60); rrs(x, -434, -150, 868, 300, 60, 12, "#0b1220"); if (u > 0) { const q = bk(u); txtA(x, "Pagada", -110, 8, 900, 184, 600, "#0b1220", "center"); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(322, 0, 84 * q, 0, 7); x.fill(); if (q > 0.3) tilde(x, 324, 5, 84 * q, "#5ce611", 23 * q); } else txt(x, "Pagar", 0, 8, 900, 170, "#0b1220", "center"); x.restore();
  if (p >= 0) pulsoV(x, 700, 1196, p, 2.2);
  x.fillStyle = "#16243d"; rr(x, 106, 1410, 868, 300, 56); txt(x, "Tu saldo", 540, 1484, 800, 72, "#efeee5", "center"); txt(x, "$ " + s + ".000", 540, 1612, 900, 150, s < 228 ? "#5ce611" : "#efeee5", "center"); celT.needsUpdate = true;
}
// la tablet en la mano: lo mismo, simplificado
function dibujarTab() {
  if (yaDib(tabT, "v")) return; const { x } = tabT.userData, w = 840; x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1120); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 190); x.fillStyle = "#5ce611"; x.fillRect(0, 190, w, 14); txtA(x, "Factura 1048", 48, 100, 900, 104, 760, "#efeee5"); x.fillStyle = "#5ce611"; rr(x, 40, 250, w - 80, 440, 48); txt(x, "Abierta", w / 2, 360, 900, 140, "#0b1220", "center"); txt(x, "3 veces", w / 2, 548, 900, 162, "#0b1220", "center"); for (let i = 0; i < 3; i++) { x.fillStyle = "#ffffff"; rr(x, 40, 730 + i * 124, w - 80, 106, 30); x.fillStyle = "#8d96a5"; rr(x, 84, 768 + i * 124, [300, 360, 330][i], 30, 15); rr(x, w - 230, 768 + i * 124, 140, 30, 15); } tabT.needsUpdate = true;
}
