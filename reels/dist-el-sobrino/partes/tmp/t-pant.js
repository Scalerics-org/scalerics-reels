// =====================================================================================================
// PANTALLAS: el monitor vertical (lienzo 1280 × 1472, ~0,78 px finales por px de lienzo), el celular de Rubén (atril) y el de Rafa
// (acostado, apaisado). La planilla es genérica: grilla gris, sin barra verde, íconos ni tipografía de ninguna marca.
// =====================================================================================================
const CW = 700, CH = 1215, CEL = { W: 0.1, H: 0.172 }, AMA = "#d9b84a";
function crearCel(tex, funda, W = CEL.W, H = CEL.H) {
  const g = new THREE.Group();
  g.add(caja(W + 0.008, H + 0.008, 0.014, mat(funda, 0.5), 0, 0, 0, 0.012));
  const p = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.004, H - 0.006), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); p.position.z = 0.0075; g.add(p);
  g.userData = { W, H }; return sombras(g);
}
const pantR = lienzo(CW, CH, () => {}), pantT = lienzo(CH, CW, () => {});
const celR = crearCel(pantR, C.cr), celT = crearCel(pantT, C.navy, CEL.H, CEL.W); scene.add(celR, celT);
// ---- el celular de Rubén: la llamada a Rafa ----
let claveR = "";
function dibujarR(t) {
  const u = t < P2 ? t - T.f4 : t - T.f21, hab = u >= -0.05, k = hab ? "h" + Math.floor(Math.max(0, u)) : "llama"; if (k === claveR) return; claveR = k; const x = pantR.userData.x;
  x.textBaseline = "middle"; x.textAlign = "center"; x.fillStyle = "#16243d"; x.fillRect(0, 0, CW, CH); avatar(x, AVATAR.rafa, CW / 2, 330, 210);
  x.fillStyle = "#efeee5"; x.font = F(900, 190); x.fillText("Rafa", CW / 2, 670); x.fillStyle = "#5ce611"; x.font = F(900, 104); x.fillText(hab ? "en altavoz" : "llamando", CW / 2, 830); x.fillStyle = "#c7655b"; x.beginPath(); x.arc(CW / 2, 1035, 100, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.beginPath(); x.roundRect(CW / 2 - 52, 1020, 104, 30, 15); x.fill();
  pantR.needsUpdate = true;
}
// ---- el celular de Rafa: "Tío Rubén" ----
let claveT = "";
function dibujarT(t) {
  const u = t < P2 ? t - T.f4 : t - T.f21, hab = u >= -0.05, k = hab ? "h" : "llama"; if (k === claveT) return; claveT = k; const x = pantT.userData.x, w = CH, h = CW;
  x.textBaseline = "middle"; x.textAlign = "center"; x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; ajustar(x, "Tío Rubén", 900, 300, w - 150); x.fillText("Tío Rubén", w / 2, 225);
  // (r1) que se lea como un celular: la foto, el estado, el botón rojo de cortar, las esquinas redondeadas y el borde oscuro
  avatar(x, AVATAR.ruben, 200, 520, 118); x.fillStyle = "#5ce611"; ajustar(x, hab ? "en altavoz" : "llamando", 900, 118, 500); x.fillText(hab ? "en altavoz" : "llamando", 608, 524);
  x.fillStyle = "#d8473a"; x.beginPath(); x.arc(1015, 520, 108, 0, 7); x.fill(); x.save(); x.translate(1015, 528); x.fillStyle = "#ffffff"; x.beginPath(); x.arc(0, 26, 74, Math.PI * 1.13, Math.PI * 1.87); x.arc(0, 26, 40, Math.PI * 1.87, Math.PI * 1.13, true); x.closePath(); x.fill(); for (const s of [-1, 1]) { x.beginPath(); x.roundRect(s * 52 - 23, -14, 46, 38, 10); x.fill(); } x.restore();
  x.fillStyle = "#060a12"; x.beginPath(); x.rect(0, 0, w, h); x.roundRect(20, 20, w - 40, h - 40, 90); x.fill("evenodd");
  pantT.needsUpdate = true;
}
// ---- el monitor ----
const MW = 1280, MH = 1472;
function grilla(x, celda = false) {
  x.fillStyle = "#e4e4e1"; x.fillRect(0, 0, MW, MH); const cx = [90, 330, 570, 810, 1050, 1280], fh = 92; semilla = 77;
  x.fillStyle = "#c4c6c8"; x.fillRect(0, 0, MW, 84); x.fillRect(0, 0, 90, MH);
  x.fillStyle = "#8b8f94"; x.font = F(700, 48); x.textAlign = "center"; x.textBaseline = "middle"; ["A", "B", "C", "D", "E"].forEach((l, i) => x.fillText(l, (cx[i] + cx[i + 1]) / 2, 44));
  for (let j = 0; j < 16; j++) { const y = 84 + j * fh; x.fillStyle = "#8b8f94"; x.font = F(700, 42); x.fillText(String(j + 1), 45, y + fh / 2 + 2); for (let i = 0; i < 5; i++) { const q = az(); if (q < 0.16) continue; x.fillStyle = q > 0.75 ? "#a4a8ad" : "#bbbec2"; const an = 70 + az() * 110; x.beginPath(); x.roundRect(i === 0 ? cx[i] + 22 : cx[i + 1] - 22 - an, y + 30, an, 32, 8); x.fill(); } }
  x.strokeStyle = "#b9bbbd"; x.lineWidth = 4; x.beginPath(); for (let j = 0; j <= 16; j++) { x.moveTo(0, 84 + j * fh); x.lineTo(MW, 84 + j * fh); } for (const c of cx) { x.moveTo(c, 0); x.lineTo(c, MH); } x.stroke();
  if (celda) { const x0 = 150, y0 = 560, w = 980, h = 330; x.fillStyle = AMA; x.fillRect(x0, y0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 14; x.strokeRect(x0, y0, w, h); x.fillStyle = "#0b1220"; ajustar(x, "NO TOCAR", 900, 190, w - 70); x.fillText("NO TOCAR", MW / 2, y0 + h / 2 + 6); x.fillRect(x0 + w - 24, y0 + h - 24, 40, 40); }
}
function cartelError(x, n, dx = 0) {
  const x0 = 90 + dx, y0 = 410, w = 1100, h = 640; x.fillStyle = "rgba(11,18,32,0.35)"; x.fillRect(x0 + 24, y0 + 28, w, h); x.fillStyle = "#efeee5"; x.fillRect(x0, y0, w, h); x.fillStyle = "#c7655b"; x.fillRect(x0, y0, w, 66); x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.strokeRect(x0, y0, w, h);
  x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#a8453b"; ajustar(x, `ERROR ${n}`, 900, 268, w - 60); x.fillText(`ERROR ${n}`, x0 + w / 2, y0 + 206); x.fillStyle = "#0b1220"; x.font = F(900, 136); x.fillText("Llamar a Rafa", x0 + w / 2, y0 + 390);
  x.fillStyle = "#d9d7c9"; x.beginPath(); x.roundRect(x0 + w / 2 - 210, y0 + 488, 420, 118, 18); x.fill(); x.lineWidth = 7; x.stroke(); x.fillStyle = "#0b1220"; x.font = F(800, 74); x.fillText("Aceptar", x0 + w / 2, y0 + 550);
}
const cabM = (x, a, b, h = 230) => { x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, MW, MH); x.fillStyle = "#16243d"; x.fillRect(0, 0, MW, h); x.fillStyle = "#5ce611"; x.fillRect(0, h, MW, 12); x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; if (b) { x.font = F(900, 112); x.fillText(a, 50, 78); x.fillStyle = "#5ce611"; x.font = F(900, 84); x.fillText(b, 50, 178); } else { x.font = F(900, 112); x.fillText(a, 50, h / 2 + 4); } };
function cursor(x, cx, cy, k = 1) { x.save(); x.translate(cx, cy); x.scale(1.5 * k, 1.5 * k); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 78); x.lineTo(19, 62); x.lineTo(33, 94); x.lineTo(50, 86); x.lineTo(36, 56); x.lineTo(60, 54); x.closePath(); x.fillStyle = "#ffffff"; x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.lineJoin = "round"; x.stroke(); x.restore(); }
function dibFactura(x, t, conCursor) {
  cabM(x, "Pedido 0418", "Súper Héctor"); x.textAlign = "right"; x.fillStyle = "#1f3254"; x.font = F(800, 60); x.fillText("Lista mayorista", MW - 56, 322);
  [["Fideos", "12", "$ 14.400"], ["Arroz", "12", "$ 13.800"], ["Aceite", "10", "$ 13.500"], ["Flete", "", "sin cargo"]].forEach(([a, n, p], i) => { const y = 446 + i * 97; tarjeta(x, 30, y, MW - 60, 90, "#ffffff"); x.fillStyle = "#0b1220"; x.font = F(900, 74); x.textAlign = "left"; x.fillText(a, 70, y + 48); x.textAlign = "center"; x.fillText(n, 590, y + 48); x.textAlign = "right"; if (!n) x.fillStyle = "#2f7a08"; x.fillText(p, MW - 70, y + 48); });
  x.fillStyle = "#1f3254"; x.fillRect(30, 842, MW - 60, 7); x.textAlign = "left"; x.fillStyle = "#0b1220"; x.font = F(900, 100); x.fillText("Total", 70, 920); x.textAlign = "right"; x.font = F(900, 140); x.fillText("$ 41.700", MW - 70, 922); x.textAlign = "left";
  const ok = t >= T.clic, u = sg(t, T.clic, T.clic + 0.16), g = ok ? 1 + 0.05 * Math.sin(u * Math.PI) : 1; x.save(); x.translate(MW / 2, 1080); x.scale(g, g); x.translate(-MW / 2, -1080);
  boton(x, 60, 990, MW - 120, 180, ok ? "" : "Facturar", ok ? "#5ce611" : AMA, "#0b1220", 118); if (ok) { x.fillStyle = "#0b1220"; x.font = F(900, 118); x.textAlign = "center"; x.fillText("Facturado", MW / 2 - 100, 1084); x.lineWidth = 22; x.strokeStyle = "#0b1220"; x.lineCap = x.lineJoin = "round"; x.beginPath(); x.moveTo(925, 1082); x.lineTo(965, 1122); x.lineTo(1040, 1034); x.stroke(); } x.restore();
  x.fillStyle = "#16243d"; x.fillRect(0, 1312, MW, 160); x.font = F(900, 76); x.textAlign = "center"; ["Pedidos", "Precios", "Reglas"].forEach((l, i) => { x.fillStyle = i ? "#efeee5" : "#5ce611"; x.fillText(l, 220 + i * 420, 1392); }); x.fillStyle = "#5ce611"; x.fillRect(70, 1312, 300, 12); x.textAlign = "left";
  if (conCursor) {   // duda: se acerca, frena, retrocede un poco y toca
    const P = [[T.q1i, 500, 1290], [T.q1i + 0.55, 560, 1225], [T.q1i + 0.8, 560, 1225], [T.q1i + 1.02, 530, 1270], [T.clic - 0.06, 640, 1112], [T.clic + 0.35, 640, 1112], [T.clic + 0.75, 540, 1235]]; let i = 0; while (i < P.length - 2 && P[i + 1][0] <= t) i++; const v = eio(sg(t, P[i][0], P[i + 1][0])), tb = en(t, T.q1i + 0.5, T.clic - 0.12) ? Math.sin(t * 60) * 5 : 0;
    toqueAnillo(x, t, T.clic, 640, 1112); cursor(x, lerp(P[i][1], P[i + 1][1], v) + tb, lerp(P[i][2], P[i + 1][2], v), en(t, T.clic - 0.06, T.clic + 0.1) ? 0.86 : 1);
  }
}
function dibPanel(x, t) {
  cabM(x, "Lunes · 26 pedidos", null, 190); const L = [["nico", "Nico · celular", "tomó el 0426"], ["dario", "Darío · depósito", "armó el 0419"], ["ruben", "Rubén · oficina", "facturó el 0418"]];
  L.forEach(([k, a, b], i) => { const u = sg(t, T.reng[i], T.reng[i] + 0.16); if (u <= 0) return; const y = 226 + i * 262, dx = (1 - eo(u)) * 260; x.globalAlpha = u; tarjeta(x, 30 + dx, y, MW - 60, 242, "#ffffff"); avatar(x, AVATAR[k], 160 + dx, y + 121, 96); x.textAlign = "left"; x.fillStyle = "#1f3254"; x.font = F(800, 74); x.fillText(a, 296 + dx, y + 72); x.fillStyle = "#0b1220"; x.font = F(900, 104); x.fillText(b, 296 + dx, y + 172); x.globalAlpha = 1; });
  const n = Math.round(26 * cl(sg(t, T.q2 + 0.12, T.n26))), ok = n >= 26, y = 1022; tarjeta(x, 30, y, MW - 60, 416, ok ? "#5ce611" : "#ffffff", "#0b1220"); x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(900, 270); x.fillText(String(n), 76, y + 214); x.font = F(900, 134); x.fillText(`$ ${fmt(n * 30000)}`, 486, y + 144); x.font = F(900, 90); x.fillText("facturados", 490, y + 296); if (ok) tildeV(x, 1116, y + 292, 64);
}
function dibRegla(x, t) {
  cabM(x, "Reglas", null, 190); x.textAlign = "left"; tarjeta(x, 30, 226, MW - 60, 128, "#ffffff"); x.fillStyle = "#7d879b"; x.font = F(800, 72); x.fillText("Lista mayorista", 70, 292);
  const ab = eo(sg(t, T.q3i + 0.1, T.q3i + 0.32)); tarjeta(x, 30, 380, MW - 60, 236 + 700 * ab, "#ffffff", "#0b1220"); x.fillStyle = AMA; x.beginPath(); x.roundRect(34, 384, MW - 68, 228, [24, 24, ab > 0.02 ? 0 : 24, ab > 0.02 ? 0 : 24]); x.fill(); x.fillStyle = "#0b1220"; ajustar(x, "Flete sin cargo", 900, 146, MW - 150); x.fillText("Flete sin cargo", 70, 500);
  x.save(); x.beginPath(); x.rect(30, 612, MW - 60, 700 * ab); x.clip(); x.fillStyle = "#0b1220"; x.font = F(900, 128); x.fillText("Desde $ 30.000", 70, 724); x.fillStyle = "#d9d7c9"; x.fillRect(70, 822, MW - 140, 7);
  x.fillStyle = "#2f7a08"; ajustar(x, "Pedido 0418: $ 41.700", 900, 100, MW - 270); x.fillText("Pedido 0418: $ 41.700", 70, 926); { const q = bk(sg(t, T.tilde, T.tilde + 0.2)); if (q > 0.05) tildeV(x, MW - 110, 922, 54 * q); } x.fillStyle = "#d9d7c9"; x.fillRect(70, 1024, MW - 140, 7); x.fillStyle = "#1f3254"; avatar(x, AVATAR.ruben, 140, 1168, 76); x.textAlign = "left"; x.fillStyle = "#1f3254"; x.font = F(900, 88); x.fillText("Lo cambió Rubén,", 250, 1120); x.fillText("hoy 11:10", 250, 1222); x.restore();
}
let claveM = "";
function dibujarMon(t, pa) {
  let k; if (t < P2) k = pa === "P2i" ? "celda" : t < T.abre ? "e7" : t < T.vuelve ? "abre" + Math.floor((t - T.abre) * 22) : t < T.vuelve + 0.14 ? "g" + Math.floor((t - T.vuelve) * 30) : "e8";
  else k = pa === "Q1i" ? "f" + Math.round(t * 60) : pa === "Q2" ? "p" + Math.round(t * 60) : pa === "Q3i" ? "r" + Math.min(90, Math.round((t - T.q3i) * 60)) : t < T.q1i ? "f" : t < T.q3 ? "fok" : pa === "C" || t >= T.q4 ? "pf" : "rf";
  if (k === claveM) return; claveM = k; const x = pantMon.userData.x; x.lineJoin = "miter"; x.lineCap = "butt"; x.globalAlpha = 1;
  if (k === "celda") grilla(x, true); else if (k === "e7") { grilla(x); cartelError(x, 7); } else if (k === "e8") { grilla(x); cartelError(x, 8); }
  else if (k[0] === "g") { const n = +k.slice(1); grilla(x); cartelError(x, 8, n % 2 ? 34 : -28); x.fillStyle = "rgba(199,101,91,0.35)"; x.fillRect(0, 300 + n * 190, MW, 70); }
  else if (k.startsWith("abre")) { const n = +k.slice(4); grilla(x); x.fillStyle = "rgba(228,228,225,0.72)"; x.fillRect(0, 0, MW, MH); tarjeta(x, 170, 560, MW - 340, 330, "#efeee5", "#0b1220"); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 108); x.fillText("Abriendo", MW / 2, 664); x.fillStyle = "#c4c6c8"; x.fillRect(250, 770, MW - 500, 54); x.fillStyle = "#6d7683"; x.fillRect(250, 770, (MW - 500) * cl(0.12 + n * 0.09, 0, 0.97), 54); }
  else if (k === "f" || k === "fok" || /^f\d/.test(k)) dibFactura(x, k === "f" ? 0 : t, /^f\d/.test(k)); else if (k[0] === "p") dibPanel(x, k === "pf" ? 1e6 : t); else dibRegla(x, k === "rf" ? 1e6 : t);
  pantMon.needsUpdate = true;
}
