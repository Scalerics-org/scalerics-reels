// =====================================================================================================
// LAS PANTALLAS: la tienda de Materiales Gustavo en el celular de Mónica (calculadora, partida y compra, cocina) y la tablet
// del mostrador (el pedido web). Textos ≥ 44 px en el lienzo (se ven a ~1:1). Sin íconos ni colores de tiendas conocidas.
// =====================================================================================================
function baldosaDib(x, X, Y, S, k) {   // la baldosa de frente, con el mismo dibujo que la 3D
  x.fillStyle = "rgba(11,18,32,0.25)"; x.fillRect(X + 10, Y + 12, S, S); x.drawImage(balT[k].userData.c, X, Y, S, S); x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.strokeRect(X, Y, S, S);
}
function tienda(x, W) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 130); x.fillStyle = "#5ce611"; x.fillRect(0, 130, W, 8);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "Materiales Gustavo", 800, 58, W - 80); x.fillText("Materiales Gustavo", 40, 70);
}
const txt = (x, s, X, Y, w, px, color = "#0b1220", al = "left", max = 0) => { x.fillStyle = color; x.textAlign = al; x.textBaseline = "middle"; if (max) ajustar(x, s, w, px, max); else x.font = F(w, px); x.fillText(s, X, Y); };
// 1 · la calculadora
function dibujarCalc(x, W, H, { m2 = "", cortes = 0, cajas = 0 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); tienda(x, W);
  baldosaDib(x, 40, 170, 200, "a"); txt(x, "Porcelanato", 280, 206, 900, 60); txt(x, "crema 60 × 60", 280, 276, 800, 54); txt(x, "$ 1.440 la caja", 280, 344, 700, 48, "#3a4256");
  txt(x, "¿Cuántos m²?", 40, 446, 900, 62);
  x.fillStyle = "#ffffff"; x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.beginPath(); x.roundRect(40, 490, W - 80, 160, 26); x.fill(); x.stroke();
  txt(x, m2 || "", 80, 576, 900, 126); x.font = F(900, 130); const wm = x.measureText(m2 || "").width; if (m2.length < 2) { x.fillStyle = "#3fa60a"; x.fillRect(90 + wm, 516, 8, 108); } txt(x, "m²", W - 80, 580, 800, 76, "#3a4256", "right");
  if (cortes) { x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(40, 680, W - 80, 168, 26); x.fill(); txt(x, "+10 % para cortes", W / 2, 728, 900, 62, "#5ce611", "center", W - 120); txt(x, "= 17,6 m²", W / 2, 802, 900, 66, "#efeee5", "center"); }
  x.fillStyle = cajas >= 13 ? "#5ce611" : "#d9d7c9"; x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(40, 878, W - 80, 372, 40); x.fill(); x.stroke();
  if (cajas) { txt(x, String(cajas), W / 2, 1010, 900, 240, "#0b1220", "center"); txt(x, "cajas", W / 2, 1176, 900, 92, "#0b1220", "center"); } else { txt(x, "11", W / 2, 1010, 900, 240, "#b4b2a3", "center"); txt(x, "cajas", W / 2, 1176, 900, 92, "#8a8a80", "center"); }
}
// 2 · la partida y la compra
function dibujarPartida(x, W, H, { toca = 0, res = 0, coc = false }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); tienda(x, W);
  if (coc) { txt(x, "Cocina · 11 m²", 40, 204, 800, 60, "#16243d"); txt(x, "9 cajas", 40, 308, 900, 124); baldosaDib(x, W / 2 - 185, 392, 370, "b"); txt(x, "Porcelanato 60 × 60", W / 2, 816, 800, 54, "#3a4256", "center"); txt(x, "Partida 0512", W / 2, 892, 900, 84, "#0b1220", "center", W - 80); txt(x, "Todas del mismo tono", W / 2, 976, 800, 54, "#2f7d08", "center"); }
  else { baldosaDib(x, W / 2 - 230, 180, 460, "a"); txt(x, "Partida 0427", W / 2, 720, 900, 92, "#0b1220", "center", W - 80); txt(x, "Todas del mismo tono", W / 2, 812, 800, 56, "#2f7d08", "center");
    x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(40, 868, W - 80, 128, 30); x.fill(); txt(x, "Quedan 21 cajas", W / 2, 934, 900, 70, "#efeee5", "center"); }
  const by = 1050; boton(x, 36, by, W - 72, 170, res ? "Compradas" : coc ? "Comprar 9 · $ 12.960" : "Comprar 13 · $ 18.720", { px: res ? 78 : 54, ok: !!res, fondo: toca && !res ? "#3fa60a" : "#5ce611" });
  if (toca > 0 && toca < 1) { x.strokeStyle = `rgba(11,18,32,${1 - toca})`; x.lineWidth = 10; x.beginPath(); x.arc(W - 110, by + 130, 30 + 90 * toca, 0, 7); x.stroke(); }
}
// 3 · la tablet: el pedido web
const TW = 1000, TH = 1430;
const tabT = lienzo(TW, TH, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); });
const TABLET = crearTablet(tabT, 0.3, 0.43, 0.2); scene.add(TABLET);
function dibujarPedido(x, W, H, { n = 21 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 190); x.fillStyle = "#5ce611"; x.fillRect(0, 190, W, 12); txt(x, "Pedido web 1.208", 44, 98, 900, 96, "#efeee5", "left", W - 80);
  txt(x, "Mónica · 13 cajas", 44, 300, 900, 88, "#0b1220", "left", W - 80);
  baldosaDib(x, 44, 390, 230, "a"); txt(x, "Partida", 320, 450, 800, 70, "#3a4256"); txt(x, "0427", 320, 556, 900, 128); x.font = F(900, 128); tilde(x, 320 + x.measureText("0427").width + 90, 556, 110, "#3fa60a", 26);
  x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(44, 690, W - 88, 690, 44); x.fill();
  txt(x, "Quedan de la partida", W / 2, 780, 800, 66, "#efeee5", "center"); txt(x, String(n), W / 2, 1030, 900, 380, n === 8 ? "#5ce611" : "#efeee5", "center"); txt(x, "cajas", W / 2, 1280, 900, 96, "#efeee5", "center");
}
// ---- el celular 3D de Mónica ----
let claveCel3 = "";
function celular3D(t, pa) {
  const k = t < P2 || pa.startsWith("Q3") ? "llam" : pa === "Q4m" ? "coc" : "calc"; if (k === claveCel3) return; claveCel3 = k;
  const x = celMoT.userData.x, w = 400, h = 810;
  if (k === "llam") { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2, 250, 110, 0, 7); x.fill(); txt(x, "G", w / 2, 256, 900, 130, "#0b1220", "center"); txt(x, "Gustavo", w / 2, 450, 900, 70, "#efeee5", "center"); txt(x, "altavoz", w / 2, 530, 800, 48, "#5ce611", "center"); x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2, 690, 56, 0, 7); x.fill(); }
  else { x.save(); x.scale(w / CW, h / CH); if (k === "coc") dibujarPartida(x, CW, CH, { coc: true }); else dibujarCalc(x, CW, CH, { m2: "", cortes: 0 }); x.restore(); }
  celMoT.needsUpdate = true;
}
// ---- los insertos a pantalla: el celular con el living detrás (planos lisos) y la tablet en el mostrador ----
const INS_T = { g: new THREE.Group() }; crearFondoInserto(INS_T.g);
const TAB = crearCelInserto(Math.round(TW * 0.92), Math.round(TH * 0.92), 540, 980, 36, { funda: 0x0b1220 }); INS_T.g.add(TAB.g);
const INS_L = { g: new THREE.Group() };
{ const g = INS_L.g; const p = (w, h, y, c, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w / PXK, h / PXK), new THREE.MeshBasicMaterial({ color: c })); m.position.set(0, (960 - y) / PXK, z); g.add(m); return m; };
  p(1400, 2400, 960, 0x23375a, -0.06); INS_L.piso = p(1400, 700, 1790, 0xa6a7a2, -0.059); INS_L.zoc = p(1400, 44, 1440, 0xe9e7dc, -0.058); }
const CELO = crearCelInserto(CW, CH, 540, 850, 34, { camara: true, funda: 0x0b1220 }); INS_L.g.add(CELO.g);
for (const I of [INS_T, INS_L]) { pegarACamara(I.g, camera, 10); I.g.visible = false; I.g.traverse((o) => { if (o.isMesh) o.renderOrder = 10 + Math.round((o.position.z + 0.06) * 200); }); }
let claveTab = "", claveCel = "", claveTab3 = "";
const q = (v, n = 8) => Math.round(cl(v) * n) / n;
function dibujarInsertos(t, pa) {
  if (pa === "Q2t") { const n = t < T.baja8 - 0.26 ? 21 : t >= T.baja8 ? 8 : Math.round(lerp(21, 8, sg(t, T.baja8 - 0.26, T.baja8))); if (claveTab === "" + n) return; claveTab = "" + n; const x = TAB.tex.userData.x; x.save(); x.scale(TAB.IW / TW, TAB.IH / TH); dibujarPedido(x, TW, TH, { n }); x.restore(); TAB.tex.needsUpdate = true; return; }
  let e, f;
  if (pa === "Q1i") { e = { m2: t >= T.tec2 ? "16" : t >= T.tec1 ? "1" : "", cortes: t >= T.cortes ? 1 : 0, cajas: t >= T.caj13 ? 13 : t >= T.caj12 ? 12 : t >= T.caj11 ? 11 : 0 }; f = dibujarCalc; }
  else if (pa === "Q1j") { e = { toca: q(sg(t, T.compra, T.compra + 0.35), 10), res: t >= T.reserva ? 1 : 0 }; f = dibujarPartida; }
  else if (pa === "Q4i") { e = { toca: q(sg(t, T.compra2, T.compra2 + 0.35), 10), res: t >= T.reserva2 ? 1 : 0, coc: true }; f = dibujarPartida; }
  else return;
  const k = pa + JSON.stringify(e); if (k === claveCel) return; claveCel = k; f(CELO.tex.userData.x, CW, CH, e); CELO.tex.needsUpdate = true;
}
function ponerTablet3D(t) { const n = t >= T.q2t ? 8 : 21; if (claveTab3 === "" + n) return; claveTab3 = "" + n; dibujarPedido(tabT.userData.x, TW, TH, { n }); tabT.needsUpdate = true; }

// =====================================================================================================
// LAS TARJETAS DE ESTE REEL (globos en dos tiempos: la "a" hasta CORTE, después la entera)
// =====================================================================================================
const ROJO = { fondo: "#c7655b", borde: C.navy };
const GL = {
  m1: crearGlobo(["Gustavo, me [falta una.]"], 66), g2: crearGlobo(["¿Una [caja?]"], 86), m3: crearGlobo(["Una [baldosa.]"], 82),
  g4: crearGlobo(["Es la [misma.]"], 86), m5: crearGlobo(["Es [prima.]"], 96), g6: crearGlobo(["De esa [partida]", "no queda."], 76), p7: crearGlobo(["¿Y si me", "[paro acá?]"], 82),
  t8a: crearGlobo(["Quedó [divino]", "el piso."], 72), t8: crearGlobo(["Quedó divino", "el piso. ¿Y [Pepe?]"], 68), m9: crearGlobo(["No lo [muevas.]"], 84),
  p11: crearGlobo(["Cuatro", "[por cuatro.]"], 78), m12a: crearGlobo(["¿[Trece] cajas?"], 82), m12: crearGlobo(["¿Trece cajas? A mí", "me daban [doce.]"], 68), p13: crearGlobo(["Te faltan", "los [cortes.]"], 82),
  g14a: crearGlobo(["Trece."], 90), g14: crearGlobo(["Trece. Todas", "[hermanas.]"], 80), m15: crearGlobo(["Gustavo, me [sobraron tres.]"], 58), g16: crearGlobo(["¿Tres [cajas?]"], 86), m17: crearGlobo(["Tres [baldosas.]"], 80), g18: crearGlobo(["Guardalas", "de [repuesto.]"], 80),
  p19: crearGlobo(["[Sentado.]"], 100), m20: crearGlobo(["Ahora voy por", "la [cocina.]"], 78),
  rot1: crearRotulo([["12 cajas = 48 baldosas", "#ffffff", 62], ["El piso lleva 49", "#ffffff", 84]], 62, ROJO),
  rot4: crearRotulo([["La cocina se la", "#ffffff", 68], ["compró a otro:", "#ffffff", 68], ["$ 12.960", "#ffffff", 128]], 60, ROJO),
  rotQ1: crearRotulo([["Con los [cortes] incluidos,", null, 60], ["de la misma partida", null, 60]], 60),
  rotQ4: crearRotulo([["El piso de la cocina,", null, 60], ["también acá: [$ 12.960]", null, 62]], 60),
};
const GUIA = crearGuia();
