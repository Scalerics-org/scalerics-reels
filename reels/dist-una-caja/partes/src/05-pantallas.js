// =====================================================================================================
// PANTALLAS: un plano opaco pegado a la cámara (la tienda en el celular de Graciela, el panel en la tablet); se redibuja por estado (clave)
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
const CELU = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: celT, depthTest: false, toneMapped: false })); CELU.renderOrder = 30; CELU.layers.set(1); camera.add(CELU);
function ponerCelu(on, s = 1, dy = 0) { CELU.visible = on; if (!on) return; const k = halfK(); CELU.position.set(0, -dy * k, -1); CELU.scale.set(1080 * k * s, 1920 * k * s, 1); }
// el marco: x 60-1020, y 150-1770. La pantalla: 92-988 x 182-1738
const PA = { x: 92, y: 182, w: 896, h: 1556 };
function baseCel(x, a, b, alto = 250, fondo = "#efeee5") {
  x.fillStyle = "#2c4268"; x.fillRect(0, 0, 1080, 1920); x.fillStyle = "rgba(5,10,20,0.4)"; rr(x, 80, 176, 960, 1620, 104); x.fillStyle = "#0b1220"; rr(x, 60, 150, 960, 1620, 104); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(63, 153, 954, 1614, 101); x.stroke();
  x.fillStyle = fondo; rr(x, PA.x, PA.y, PA.w, PA.h, 76); x.save(); x.beginPath(); x.roundRect(PA.x, PA.y, PA.w, PA.h, 76); x.clip(); x.fillStyle = "#16243d"; x.fillRect(PA.x, PA.y, PA.w, alto); x.fillStyle = "#5ce611"; x.fillRect(PA.x, PA.y + alto, PA.w, 12); x.restore();
  ajustar(x, a, 900, 82, 800); x.fillStyle = "#efeee5"; x.textBaseline = "middle"; x.textAlign = "left"; x.fillText(a, 140, PA.y + alto * 0.42); if (b) txt(x, b, 140, PA.y + alto * 0.78, 700, 54, "#5ce611");
}
const AMBAR = "#efeee5", VOSC = "#2f7d10", GRISO = "#3b4759";
const carta = (x, Y, H, borde = null) => { x.fillStyle = "#ffffff"; rr(x, 128, Y, 824, H, 38); if (borde) { x.strokeStyle = borde; x.lineWidth = 9; x.beginPath(); x.roundRect(128, Y, 824, H, 38); x.stroke(); } };
// LA BARRA CON FORMA DE CAMIÓN: 6 lugares de $ 2.000 (la caja de aceitunas = 1). n = cuántos llenos (con fracción: el que está cayendo). Ocupa W x W * 0.3
function barraCamion(x, X, Y, W, n) {
  const k = W / 820; x.save(); x.translate(X, Y); x.scale(k, k);
  x.fillStyle = "#0b1220"; for (const c of [130, 250, 720]) { x.beginPath(); x.arc(c, 222, 34, 0, 7); x.fill(); } x.fillStyle = "#d9d7c9"; for (const c of [130, 250, 720]) { x.beginPath(); x.arc(c, 222, 14, 0, 7); x.fill(); }
  x.fillStyle = "#1f3254"; x.beginPath(); x.roundRect(640, 62, 176, 150, [18, 46, 14, 8]); x.fill(); x.fillStyle = "#b9d3e6"; x.beginPath(); x.roundRect(706, 84, 86, 58, [8, 30, 6, 6]); x.fill(); x.fillStyle = "#1f3254"; x.fillRect(600, 180, 60, 30);
  x.fillStyle = "#ffffff"; rr(x, 4, 4, 626, 204, 18); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(4, 4, 626, 204, 18); x.stroke();
  for (let i = 0; i < 6; i++) { const bx = 18 + i * 100.5, u = cl(n - i); x.fillStyle = "#e4e1d3"; rr(x, bx, 18, 94, 176, 12); if (u <= 0) continue; const s = 0.5 + 0.5 * bk(u); x.save(); x.translate(bx + 47, 106); x.scale(s, s); x.fillStyle = "#5ce611"; rr(x, -47, -88, 94, 176, 12); x.strokeStyle = "#2f7d10"; x.lineWidth = 7; x.beginPath(); x.roundRect(-43, -84, 86, 168, 10); x.stroke(); x.restore(); }
  x.restore();
}
const NOMB = "Distribuidora Rubén", ROTG = "Rotisería Graciela";
const pie = (x) => { x.fillStyle = "#b4b2a3"; rr(x, 400, 1706, 280, 12, 6); };
const faltan = (x, Y, H, s = 1) => { x.save(); x.translate(540, Y + H / 2); x.scale(s, s); x.fillStyle = "#0b1220"; rr(x, -412, -H / 2, 824, H, 50); x.strokeStyle = AMBAR; x.lineWidth = 12; x.beginPath(); x.roundRect(-412, -H / 2, 824, H, 50); x.stroke(); txt(x, "Te faltan", 0, -H / 2 + 88, 900, 116, "#5ce611", "center"); txt(x, "$ 10.000", 0, 28, 900, 152, AMBAR, "center"); txt(x, "para que salga con el camión", 0, H / 2 - 62, 700, 50, "#efeee5", "center"); x.restore(); };
// Q1c · la tienda: los datos entran de a uno (n = 1..4); v = el recuadro ámbar
function dibTienda(n, v) {
  const k = `t|${n}|${Math.round(v * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x, NOMB, "Tu lista · " + ROTG, 236);
  carta(x, 462, 160); txt(x, "Aceitunas", 166, 518, 900, 70); txt(x, "1 caja", 168, 586, 700, 50, GRISO); txt(x, "$ 2.000", 916, 544, 900, 74, "#0b1220", "right");
  if (n > 1) { txt(x, "Tu reparto:", 142, 684, 700, 48, GRISO); txt(x, "miércoles", 940, 684, 900, 66, "#0b1220", "right"); }
  if (n > 2) { txt(x, "Mínimo de tu zona:", 142, 774, 700, 48, GRISO); txt(x, "$ 12.000", 940, 774, 900, 64, "#0b1220", "right"); }
  barraCamion(x, 130, 838, 820, 1); if (v > 0) faltan(x, 1128, 430, 0.8 + 0.2 * bk(v)); else { carta(x, 1128, 430, "#b4b2a3"); txt(x, "Tu pedido", 540, 1240, 800, 84, GRISO, "center"); txt(x, "$ 2.000", 540, 1410, 900, 150, "#0b1220", "center"); }
  x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(128, 1586, 824, 100, 50); x.stroke(); txt(x, "Retiro yo en el depósito", 540, 1638, 800, 50, "#1f3254", "center"); celT.needsUpdate = true;
}
// Q2c · lo que lleva siempre y hoy no pidió
function dibSiempre(n, sel, p) {
  const k = `s|${n}|${sel}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x, NOMB, "Tu lista · " + ROTG, 236);
  txt(x, "Lo que llevás siempre", 138, 506, 900, 68); txt(x, "y hoy no pediste", 138, 592, 900, 68, VOSC);
  [["Harina", "4 cajas", "$ 2.800"], ["Aceite", "4 cajas", "$ 4.800"], ["Arroz", "2 cajas", "$ 2.400"]].forEach(([a, c, b], i) => { if (i >= n) return; const Y = 660 + i * 158; carta(x, Y, 142); txt(x, a, 166, Y + 50, 900, 72); txt(x, c, 168, Y + 110, 700, 48, GRISO); txt(x, b, 916, Y + 74, 900, 78, "#0b1220", "right"); });
  x.fillStyle = sel ? "#3fa60a" : "#5ce611"; rr(x, 128, 1152, 824, 190, 60); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(128, 1152, 824, 190, 60); x.stroke(); txt(x, "Sumar todo", 540, 1212, 900, 82, "#0b1220", "center"); txt(x, "$ 10.000", 540, 1294, 900, 70, "#0b1220", "center");
  barraCamion(x, 170, 1392, 740, 1); txt(x, "$ 2.000 de $ 12.000", 540, 1662, 800, 56, GRISO, "center"); pulsoV(x, 850, 1250, p, 1.8); celT.needsUpdate = true;
}
// Q2d · la barra se llena y "Sale el miércoles ✓"
function dibSale(n, u, v) {
  n = Math.round(n * 8) / 8; const k = `d|${n}|${Math.round(u * 12)}|${Math.round(v * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x, NOMB, "Tu lista · " + ROTG, 236);
  barraCamion(x, 130, 500, 820, n); { const s = u > 0 ? 0.88 + 0.12 * bk(u) : 0.88; x.save(); x.translate(540, 900); x.scale(s, s); txt(x, "$ " + Math.round(n) * 2 + ".000", u > 0 ? -66 : 0, 0, 900, 128, "#0b1220", "center"); if (u > 0) tick(x, 334, 0, 56); x.restore(); }
  txt(x, "Tu pedido", 540, 1030, 800, 66, GRISO, "center"); if (v <= 0) { carta(x, 1130, 460, "#b4b2a3"); txt(x, "Mínimo de tu zona", 540, 1270, 800, 70, GRISO, "center"); txt(x, "$ 12.000", 540, 1430, 900, 140, "#0b1220", "center"); }
  if (v > 0) { const s = 0.75 + 0.25 * bk(v); x.save(); x.translate(540, 1360); x.scale(s, s); x.fillStyle = "#5ce611"; rr(x, -412, -230, 824, 460, 60); x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.beginPath(); x.roundRect(-412, -230, 824, 460, 60); x.stroke(); txt(x, "Sale el", 0, -112, 900, 140, "#0b1220", "center"); txt(x, "miércoles", -58, 74, 900, 124, "#0b1220", "center"); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(330, 72, 48, 0, 7); x.fill(); tilde(x, 332, 76, 48, "#5ce611", 14); x.restore(); }
  pie(x); celT.needsUpdate = true;
}
// el panel (tablet): lo que cuesta el reparto y lo que deja la carga
function dibPanel(n, u) {
  const k = `n|${n}|${Math.round(u * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; x.fillStyle = "#2c4268"; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = "rgba(5,10,20,0.4)"; rr(x, 62, 286, 984, 1390, 60); x.fillStyle = "#0b1220"; rr(x, 44, 262, 992, 1390, 60); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(47, 265, 986, 1384, 58); x.stroke(); x.fillStyle = "#5b78a6"; x.beginPath(); x.arc(540, 288, 8, 0, 7); x.fill();
  x.fillStyle = "#efeee5"; rr(x, 86, 312, 908, 1290, 26); x.save(); x.beginPath(); x.roundRect(86, 312, 908, 1290, 26); x.clip(); x.fillStyle = "#16243d"; x.fillRect(86, 312, 908, 250); x.fillStyle = "#5ce611"; x.fillRect(86, 562, 908, 12); x.restore();
  ajustar(x, "Reparto del miércoles", 900, 84, 820); x.fillStyle = "#efeee5"; x.textBaseline = "middle"; x.fillText("Reparto del miércoles", 130, 402); txt(x, "12 pedidos · un solo reparto", 130, 500, 800, 52, "#5ce611");
  if (n > 0) { x.fillStyle = "#ffffff"; rr(x, 124, 620, 832, 250, 44); txt(x, "El reparto cuesta:", 172, 692, 800, 62, GRISO); txt(x, "$ 9.600", 172, 794, 900, 108); }
  x.fillStyle = "#0b1220"; rr(x, 104, 914, 872, 640, 52); x.strokeStyle = "#5ce611"; x.lineWidth = 12; x.beginPath(); x.roundRect(104, 914, 872, 640, 52); x.stroke(); txt(x, "La carga deja:", 540, 1040, 900, 96, "#efeee5", "center");
  if (u > 0) { const s = 0.7 + 0.3 * eo(u); x.save(); x.translate(540, 1290); x.scale(s, s); txt(x, "$ 27.000", 0, 0, 900, 170, "#5ce611", "center"); x.restore(); } celT.needsUpdate = true;
}
{ // el monitor de la oficina: los pedidos del día
  const { x } = pantMon.userData; x.fillStyle = "#efeee5"; x.fillRect(0, 0, 1200, 900); x.fillStyle = "#16243d"; x.fillRect(0, 0, 1200, 190); x.fillStyle = "#5ce611"; x.fillRect(0, 190, 1200, 14); txt(x, "Pedidos", 50, 100, 900, 104, "#efeee5"); [["Marta", 1], ["Héctor", 1], ["Graciela", 0]].forEach(([a, b], i) => { x.fillStyle = "#ffffff"; rr(x, 50, 250 + i * 210, 1100, 180, 40); txt(x, a, 100, 344 + i * 210, 900, 100); x.fillStyle = b ? "#5ce611" : AMBAR; rr(x, 760, 290 + i * 210, 340, 100, 50); }); pantMon.needsUpdate = true;
}
// los celulares 3D
function crearCel(tex, funda = C.navy) { const g = new THREE.Group(); g.add(caja(0.098, 0.2, 0.014, mat(funda, 0.45), 0, 0, 0, 0.013)); if (tex) { const p = plano(0.088, 0.186, tex, 0, 0, 0.0078, true); p.receiveShadow = false; g.add(p); } g.add(caja(0.03, 0.045, 0.006, M.edge, -0.025, 0.065, -0.009, 0.006)); scene.add(g); return sombras(g); }
const llamT = lienzo(220, 465, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.beginPath(); x.arc(110, 140, 56, 0, 7); x.fill(); x.fillStyle = "#b7a9c9"; x.beginPath(); x.arc(110, 128, 34, 0, 7); x.fill(); txt(x, "Graciela", 110, 240, 900, 44, "#efeee5", "center"); x.fillStyle = "#5ce611"; rr(x, 24, 290, 172, 54, 27); txt(x, "Altavoz", 110, 319, 900, 34, "#0b1220", "center"); x.fillStyle = "#c7655b"; x.beginPath(); x.arc(110, 400, 34, 0, 7); x.fill(); });
// el celular de Graciela, en cada momento: Q1, solo su pedido de aceitunas; Q2g, el camión lleno (r1)
const gBase = (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 190); x.fillStyle = "#5ce611"; x.fillRect(0, 190, w, 10); txt(x, "Tu pedido", w / 2, 100, 900, 78, "#efeee5", "center"); };
const tieT = lienzo(440, 930, (x, w, h) => { gBase(x, w, h); x.fillStyle = "#ffffff"; rr(x, 20, 236, w - 40, 260, 30); txt(x, "Aceitunas", w / 2, 316, 900, 72, "#0b1220", "center"); txt(x, "1 caja", w / 2, 420, 800, 70, GRISO, "center"); for (const y of [530, 690]) { x.fillStyle = "#dddacb"; rr(x, 20, y, w - 40, 130, 26); } });
const tieT2 = lienzo(440, 930, (x, w, h) => { gBase(x, w, h); barraCamion(x, 18, 240, 404, 6); x.fillStyle = "#5ce611"; rr(x, 20, 420, w - 40, 330, 40); txt(x, "$ 12.000", w / 2, 520, 900, 84, "#0b1220", "center"); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w / 2, 650, 56, 0, 7); x.fill(); tilde(x, w / 2, 654, 56, "#5ce611", 16); });
const pedT = lienzo(660, 1395, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 330); x.fillStyle = "#5ce611"; x.fillRect(0, 330, w, 14); txt(x, "Pedido", w / 2, 106, 900, 110, "#efeee5", "center"); txt(x, "sin cerrar", w / 2, 230, 900, 100, "#efeee5", "center"); txt(x, "Rotisería Graciela", w / 2, 410, 800, 62, "#0b1220", "center"); barraCamion(x, 40, 470, 580, 1); x.fillStyle = "#0b1220"; rr(x, 24, 700, w - 48, 470, 54); x.strokeStyle = "#5ce611"; x.lineWidth = 12; x.beginPath(); x.roundRect(24, 700, w - 48, 470, 54); x.stroke(); txt(x, "Le faltan", w / 2, 820, 900, 108, "#5ce611", "center"); txt(x, "$ 10.000", w / 2, 1010, 900, 110, "#efeee5", "center"); });
const CEL_G = crearCel(tieT, C.navy3), CEL_G2 = crearCel(tieT2, C.navy3), CEL_R = crearCel(llamT, C.navy), CEL_P = crearCel(pedT, C.navy);
