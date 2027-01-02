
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
// el celular más chico y más abajo, para que entre el chip arriba (r1): escala CE, corrido OY; bg = el fondo
const CE = 0.9, OX = 54, OY = 228;
function chico(x, bg) { x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = bg; x.fillRect(0, 0, 1080, 1920); x.setTransform(CE, 0, 0, CE, OX, OY); }
function marco(x, hc, bg = "#2c4268") {
  if (bg) { x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = bg; x.fillRect(0, 0, 1080, 1920); } x.fillStyle = "#0b1220"; rr(x, 34, 144, 1012, 1660, 104); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(37, 147, 1006, 1654, 101); x.stroke();
  x.fillStyle = "#efeee5"; rr(x, 66, 176, 948, 1596, 76); x.save(); x.beginPath(); x.roundRect(66, 176, 948, 1596, 76); x.clip(); x.fillStyle = "#16243d"; x.fillRect(66, 176, 948, hc); x.fillStyle = "#5ce611"; x.fillRect(66, 176 + hc, 948, 12); x.restore(); x.fillStyle = "#0b1220"; rr(x, 430, 192, 220, 38, 19);
}
// el marco de la tablet del depósito: rectangular, bisel ancho, sin muesca, con la cámara chica arriba. Zona útil: x 96..984, y 230..1700
function marcoTab(x, hc) {
  x.fillStyle = "#0b1220"; rr(x, 22, 156, 1036, 1610, 56); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(25, 159, 1030, 1604, 53); x.stroke(); x.fillStyle = "#3a5688"; x.beginPath(); x.arc(540, 190, 10, 0, 7); x.fill();
  x.fillStyle = "#efeee5"; x.fillRect(76, 226, 928, 1470); x.fillStyle = "#16243d"; x.fillRect(76, 226, 928, hc); x.fillStyle = "#5ce611"; x.fillRect(76, 226 + hc, 928, 12);
}
const esp_ = (x, px, f) => { x.letterSpacing = px + "px"; f(); x.letterSpacing = "0px"; };
const txtA = (x, s, X, Y, w, px, ancho, color, al = "left") => { x.textBaseline = "middle"; x.textAlign = al; x.fillStyle = color; ajustar(x, s, w, px, ancho); x.fillText(s, X, Y); x.textAlign = "left"; };
const cabecera = (x, a) => txtA(x, a, 540, 318, 900, 92, 840, "#efeee5", "center");
const borde = (x, X, Y, W, H, R, c = "#0b1220", lw = 10) => { x.strokeStyle = c; x.lineWidth = lw; x.beginPath(); x.roundRect(X, Y, W, H, R); x.stroke(); };
const boton = (x, cy, h, s, px, { fondo = "#5ce611", tinta = "#0b1220", tic = false, e = 1 } = {}) => { x.save(); x.translate(540, cy); x.scale(e, e); x.fillStyle = fondo; rr(x, -410, -h / 2, 820, h, 54); borde(x, -410, -h / 2, 820, h, 54); x.font = F(900, px); const w = x.measureText(s).width, r = px * 0.44, t = tic ? r * 2 + 36 : 0; txt(x, s, -(w + t) / 2, 6, 900, px, tinta); if (tic) { x.fillStyle = "#5ce611"; x.beginPath(); x.arc((w + t) / 2 - r, 0, r, 0, 7); x.fill(); tilde(x, (w + t) / 2 - r + 2, 3, r, "#0b1220", r * 0.28); } x.restore(); };
// Q1 · el celular del Ruso: quién recibe, quién paga (el número se escribe solo) · [Mandar prueba] → "Enviada ✓"
const NUM = "09• ••• •14";
function dibujarQuien(n, c, p) {
  const k = `qui|${n}|${Math.round(c * 12)}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData; chico(x, "#2c4268"); marco(x, 236, null); cabecera(x, "Súper Héctor");
  x.fillStyle = "#ffffff"; rr(x, 106, 466, 868, 300, 48); txt(x, "El que recibe", 154, 542, 800, 74, "#3d5a8c"); txt(x, "Héctor", 154, 666, 900, 124, "#0b1220"); tick(x, 888, 660, 50);
  x.fillStyle = "#ffffff"; rr(x, 106, 812, 868, 400, 48); borde(x, 106, 812, 868, 400, 48, "#5ce611", 14); txt(x, "El que paga", 154, 910, 900, 104, "#16243d"); x.fillStyle = "#efeee5"; rr(x, 146, 1000, 788, 168, 34); const s = NUM.slice(0, n); txt(x, s, 186, 1088, 900, 118, "#0b1220"); x.font = F(900, 118); if (n < NUM.length || c <= 0) { x.fillStyle = "#3fa60a"; const X = 196 + x.measureText(s).width; if (X < 916) x.fillRect(X, 1026, 9, 116); }
  const on = c > 0, e = on ? 1 + 0.03 * Math.sin(Math.min(1, c) * Math.PI) : 1; if (on) boton(x, 1400, 216, "Enviada", 128, { fondo: "#16243d", tinta: "#5ce611", tic: true, e }); else boton(x, 1400, 216, "Mandar prueba", 88, { e });
  pulsoV(x, 540, 1400, p, 2); celT.needsUpdate = true;
}
// Q2 · el celular de Héctor: el total, el día antes · [Pagar ahora] [Ya transferí] → "Pagado ✓"
function dibujarTotal(a, p, ok) {
  const k = `tot|${Math.round(a * 12)}|${p}|${Math.round(ok * 14)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; chico(x, "#3fa60a"); marco(x, 236, null); cabecera(x, "Distribuidora Rubén");
  if (ok <= 0) {
    txtA(x, "Tu pedido sale mañana", 540, 522, 900, 78, 820, "#16243d", "center"); txt(x, "12 cajas de fideos", 540, 630, 800, 74, "#3d5a8c", "center");
    x.fillStyle = "#ffffff"; x.fillRect(66, 712, 948, 320); x.fillStyle = "#16243d"; x.fillRect(66, 704, 948, 10); x.fillRect(66, 1030, 948, 10); const e = 0.9 + 0.1 * bk(a); x.save(); x.translate(540, 872); x.scale(e, e); esp_(x, -9, () => txt(x, "$ 26.400", -4, 12, 900, 200, "#0b1220", "center")); x.restore();
    boton(x, 1208, 214, "Pagar ahora", 104); boton(x, 1448, 176, "Ya transferí", 82, { fondo: "#ffffff", tinta: "#16243d" }); pulsoV(x, 540, 1208, p, 2);
  } else {
    const v = bk(Math.min(1, ok * 1.3)), r = 196 * v; x.fillStyle = "#5ce611"; x.beginPath(); x.arc(540, 744, Math.max(1, r), 0, 7); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 14; x.stroke(); if (v > 0.3) tilde(x, 546, 756, 196 * v, "#0b1220", 54 * v);
    const e = 0.86 + 0.14 * v; x.save(); x.translate(540, 1124); x.scale(e, e); esp_(x, -6, () => txt(x, "Pagado", -3, 0, 900, 212, "#2f7d0a", "center")); x.restore(); txt(x, "$ 26.400", 540, 1320, 900, 116, "#0b1220", "center"); txt(x, "Lunes, 18:04", 540, 1452, 800, 72, "#3d5a8c", "center");
  }
  celT.needsUpdate = true;
}
// Q3 · la tablet del depósito: quién ya pagó, antes de cargar
function dibujarReparto(u, f) {
  const k = `rep|${Math.round(u * 20)}|${Math.round(f * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; chico(x, "#24375c"); marcoTab(x, 236); txtA(x, "Reparto del martes", 540, 306, 900, 76, 860, "#efeee5", "center"); txt(x, "16 pedidos", 540, 402, 800, 68, "#5ce611", "center");
  const v = bk(Math.min(1, u * 1.5)), e = 0.9 + 0.1 * v; x.save(); x.translate(540, 796); x.scale(e, e); x.fillStyle = "#5ce611"; rr(x, -434, -268, 868, 536, 60); borde(x, -434, -268, 868, 536, 60, "#0b1220", 12); txt(x, "14", 0, -112, 900, 268, "#0b1220", "center"); txt(x, "pagados", 0, 72, 900, 164, "#0b1220", "center"); txt(x, "antes de salir", 0, 206, 800, 74, "#0b1220", "center"); x.restore();
  x.fillStyle = "#ffffff"; rr(x, 106, 1112, 868, 186, 44); if (f > 0) { borde(x, 106, 1112, 868, 186, 44, "#5ce611", 12); } txt(x, "Súper Héctor", 146, 1208, 900, 58, "#0b1220"); const g = 0.9 + 0.1 * bk(f); x.save(); x.translate(926, 1206); x.scale(g, g); tick(x, -32, 0, 32); txt(x, "Pagado", -78, 3, 900, 58, "#2f7d0a", "right"); x.restore();
  x.fillStyle = "#16243d"; rr(x, 106, 1340, 868, 176, 44); txt(x, "Pagan al recibir:", 146, 1431, 800, 72, "#efeee5"); txt(x, "2", 924, 1431, 900, 120, "#efeee5", "right"); celT.needsUpdate = true;
}
