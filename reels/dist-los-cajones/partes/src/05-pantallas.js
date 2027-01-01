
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
// ---- el celular a pantalla llena (1080 x 1920): dos planos opacos pegados a la cámara ; la mano va por delante ----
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
// el dibujito de un cajón (frente), en (X, Y) de ancho w. lleno: verde; si no, apagado
function cajIco(x, X, Y, w, on = 1, color = "#1f3254") { const h = w * 0.58; x.save(); x.translate(X, Y); x.globalAlpha = on ? 1 : 0.22; x.fillStyle = color; rr(x, 0, 0, w, h, w * 0.1); x.fillStyle = "#5ce611"; x.fillRect(w * 0.06, h * 0.78, w * 0.88, h * 0.13); x.fillStyle = "#efeee5"; rr(x, w * 0.3, h * 0.24, w * 0.4, h * 0.2, h * 0.1); x.restore(); }
const grilla = (x, n, cols, y0, w, gap, salto = 0) => { const filas = Math.ceil(n / cols), X0 = 540 - (cols * w + (cols - 1) * gap) / 2; for (let i = 0; i < n; i++) cajIco(x, X0 + (i % cols) * (w + gap), y0 + Math.floor(i / cols) * (w * 0.58 + gap), w); return y0 + filas * (w * 0.58 + gap); };
const cabecera = (x, a, b) => { txtA(x, a, 540, b ? 300 : 340, 900, b ? 76 : 96, 860, "#efeee5", "center"); if (b) txtA(x, b, 540, 384, 800, 62, 850, "#5ce611", "center"); };
// Q1c · el celular de Héctor: "Tenés 12 cajones" · [Confirmar] → "Confirmado ✓"
function dibujarTenes(u, c, p) {
  const k = `ten|${Math.round(u * 12)}|${Math.round(c * 12)}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marco(x, 276); cabecera(x, "Distribuidora Rubén", "Súper Héctor");
  txt(x, "Tenés", 540, 566, 900, 120, "#16243d", "center"); const e = 0.82 + 0.18 * bk(u); x.save(); x.translate(540, 846); x.scale(e, e); txt(x, "12", 0, 0, 900, 440, "#0b1220", "center"); x.restore(); txt(x, "cajones", 540, 1104, 900, 198, "#0b1220", "center");
  grilla(x, 12, 6, 1220, 118, 22);
  const on = c > 0, q = on ? 1 + 0.03 * Math.sin(Math.min(1, c) * Math.PI) : 1; x.save(); x.translate(540, 1578); x.scale(q, q); x.fillStyle = on ? "#16243d" : "#5ce611"; rr(x, -424, -106, 848, 212, 60); x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.beginPath(); x.roundRect(-424, -106, 848, 212, 60); x.stroke();
  if (on) { txt(x, "Confirmado", -372, 6, 900, 104, "#5ce611"); const t = bk(c); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(330, 0, 62 * t, 0, 7); x.fill(); if (t > 0.3) tilde(x, 332, 4, 62 * t, "#0b1220", 17 * t); } else txt(x, "Confirmar", 0, 6, 900, 124, "#0b1220", "center"); x.restore();
  pulsoV(x, 540, 1578, p, 2); celT.needsUpdate = true;
}
// Q2 · el celular de Walter: el aviso automático y los 20 cajones
function dibujarAviso(a, u) {
  const k = `avi|${Math.round(a * 12)}|${Math.round(u * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marco(x, 214); txtA(x, "Distribuidora Rubén", 540, 310, 900, 82, 860, "#efeee5", "center");
  x.fillStyle = "#5ce611"; x.fillRect(66, 402, 948, 104); txt(x, "Aviso automático", 540, 458, 900, 72, "#0b1220", "center");
  const e = 0.9 + 0.1 * bk(a); x.save(); x.translate(540, 660); x.scale(e, e); x.fillStyle = "#ffffff"; rr(x, -424, -116, 848, 232, 48); x.strokeStyle = "#c9c6b8"; x.lineWidth = 6; x.beginPath(); x.roundRect(-424, -116, 848, 232, 48); x.stroke(); txt(x, "Hola, Walter.", -378, -46, 800, 74, "#16243d"); txt(x, "El lunes pasa el Ruso.", -378, 50, 800, 64, "#16243d"); x.restore();
  txt(x, "Para devolver:", 540, 862, 900, 96, "#2b4775", "center"); const f = 0.82 + 0.18 * bk(u); x.save(); x.translate(540, 1098); x.scale(f, f); txt(x, "20", 0, 0, 900, 400, "#0b1220", "center"); x.restore(); txt(x, "cajones", 540, 1352, 900, 198, "#0b1220", "center"); grilla(x, 20, 10, 1524, 76, 14); celT.needsUpdate = true;
}
// Q3c · el celular del Ruso: se lleva 20, deja 12, Walter tiene 12, confirmado
function dibujarEntrega(u, c) {
  const k = `ent|${Math.round(u * 12)}|${Math.round(c * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marco(x, 214); txtA(x, "Bar Walter", 540, 312, 900, 120, 860, "#efeee5", "center");
  [["Se lleva", "20", "vacíos", 110], ["Deja", "12", "llenos", 552]].forEach(([a, b, d, X]) => { x.fillStyle = "#ffffff"; rr(x, X, 444, 418, 480, 48); x.strokeStyle = "#16243d"; x.lineWidth = 8; x.beginPath(); x.roundRect(X, 444, 418, 480, 48); x.stroke(); txt(x, a, X + 209, 526, 800, 82, "#2b4775", "center"); txt(x, b, X + 209, 690, 900, 220, "#0b1220", "center"); txt(x, d, X + 209, 850, 900, 92, "#0b1220", "center"); });
  const e = 0.86 + 0.14 * bk(u); x.save(); x.translate(540, 1236); x.scale(e, e); x.fillStyle = "#5ce611"; rr(x, -430, -258, 860, 516, 60); x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.beginPath(); x.roundRect(-430, -258, 860, 516, 60); x.stroke(); txt(x, "Walter tiene", 0, -158, 900, 116, "#0b1220", "center"); txt(x, "12", 0, 66, 900, 330, "#0b1220", "center"); x.restore();
  x.fillStyle = c > 0 ? "#16243d" : "#d9d7c9"; rr(x, 110, 1536, 860, 176, 54); txt(x, c > 0 ? "Confirmado por Walter" : "Esperando a Walter…", 150, 1628, 900, c > 0 ? 56 : 66, c > 0 ? "#5ce611" : "#6c6a5e"); if (c > 0) { const t = bk(c); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(898, 1624, 48 * t, 0, 7); x.fill(); if (t > 0.3) tilde(x, 900, 1627, 48 * t, "#0b1220", 14 * t); } celT.needsUpdate = true;
}
// Q4 · la tablet: la semana de los cajones
function dibujarSemana(u) {
  const k = `sem|${Math.round(u * 24)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marcoTab(x, 160); txtA(x, "Cajones · esta semana", 540, 310, 900, 88, 850, "#efeee5", "center");
  x.fillStyle = "#ffffff"; rr(x, 106, 424, 868, 176, 44); txt(x, "Para devolver:", 146, 515, 800, 70, "#2b4775"); txt(x, "140", 934, 517, 900, 116, "#0b1220", "right");
  const v = bk(Math.min(1, u * 1.6)), e = 0.88 + 0.12 * v; x.save(); x.translate(540, 920); x.scale(e, e); x.fillStyle = "#5ce611"; rr(x, -434, -280, 868, 560, 64); x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.beginPath(); x.roundRect(-434, -280, 868, 560, 64); x.stroke(); txt(x, "Volvieron", 0, -178, 900, 136, "#0b1220", "center"); txt(x, "138", 0, 76, 900, 400, "#0b1220", "center"); x.restore();
  x.fillStyle = "#ffffff"; rr(x, 106, 1240, 868, 196, 44); txt(x, "Panadería Rosa", 146, 1302, 900, 74, "#0b1220"); txt(x, "Avisada", 146, 1386, 800, 56, "#3a7d12"); txt(x, "2", 934, 1342, 900, 140, "#0b1220", "right");
  x.fillStyle = "#16243d"; rr(x, 106, 1472, 868, 190, 44); txt(x, "Comprados", 146, 1530, 900, 74, "#efeee5"); txt(x, "este mes", 146, 1608, 800, 58, "#b9cde0"); txt(x, "0", 934, 1570, 900, 150, "#5ce611", "right"); celT.needsUpdate = true;
}
