// =====================================================================================================
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir)
// =====================================================================================================
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
const tabT = lienzo(960, 1280, () => {});
const TABLET = crearTablet(tabT, 0.27, 0.37, 0.3); scene.add(TABLET);
{ const [W_, H_] = TABLET.userData.tam, p = TABLET.userData.pivote; p.add(caja(W_ * 0.93, H_ * 0.94, 0.006, M.edge, 0, H_ / 2, -0.0065, 0.012)); p.add(caja(0.05, 0.05, 0.004, M.navy, W_ * 0.34, H_ * 0.86, -0.011, 0.012)); }
const MONO = (x) => { x.textAlign = "left"; x.textBaseline = "middle"; };
const txt = (x, s, X, Y, peso, px, color = "#0b1220", max = 860) => { MONO(x); x.fillStyle = color; const p = ajustar(x, s, peso, px, max); x.font = F(peso, p); x.fillText(s, X, Y); return x.measureText(s).width; };
const cen = (x, s, cx, Y, peso, px, color = "#0b1220", max = 860) => { x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = color; const p = ajustar(x, s, peso, px, max); x.font = F(peso, p); x.fillText(s, cx, Y); };
const FONDO = "#d3dbe6";
// ---- el celular de Walter a pantalla llena: propio, más ancho que uno real para que se lea (lienzo 1000 x 1700, casi 1:1) ----
const CW = 1000, CH = 1700, celT = lienzo(CW, CH, () => {}), KC = 0.0005;
const CEL = new THREE.Group(); scene.add(CEL); { const w = CW * KC, h = CH * KC; CEL.add(caja(w + 0.03, h + 0.034, 0.03, M.navy, 0, 0, -0.018, 0.036)); CEL.add(caja(w + 0.044, h + 0.048, 0.022, M.g, 0, 0, -0.022, 0.042)); const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: celT, toneMapped: false })); p.position.z = 0.0002; CEL.add(p); }
const cabT = (x) => { x.fillStyle = FONDO; x.fillRect(0, 0, CW, CH); x.fillStyle = "#16243d"; x.fillRect(0, 0, CW, 312); x.fillStyle = "#5ce611"; x.fillRect(0, 312, CW, 12); txt(x, "Materiales Gustavo", 50, 236, 900, 88, "#efeee5", 900); txt(x, "21:04", 60, 86, 700, 50, "#b9c4d6"); x.fillStyle = "#b9c4d6"; rr(x, 850, 64, 78, 42, 10); x.fillStyle = "#16243d"; rr(x, 908, 72, 12, 26, 3); x.fillStyle = "#8c98ab"; rr(x, 350, 1648, 300, 14, 7); };
// el dibujo del estante, a escala, con las cotas. a = ancho en cm dibujado, f = fondo en cm dibujado
function dibEstante(x, cx, y0, a, f, k, cotas) {
  const w = a * k, p = f * k * 0.62, sk = p * 0.55, e = 34, l = cx - (w + sk) / 2;
  x.lineJoin = "round"; x.lineWidth = 9; x.strokeStyle = "#0b1220";
  x.fillStyle = "#f1d3a0"; x.beginPath(); x.moveTo(l + sk, y0); x.lineTo(l + sk + w, y0); x.lineTo(l + w, y0 + p); x.lineTo(l, y0 + p); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = "#d6a765"; x.fillRect(l, y0 + p, w, e); x.strokeRect(l, y0 + p, w, e); x.fillStyle = "#c08f4e"; x.beginPath(); x.moveTo(l + w, y0 + p); x.lineTo(l + w + sk, y0); x.lineTo(l + w + sk, y0 + e); x.lineTo(l + w, y0 + p + e); x.closePath(); x.fill(); x.stroke();
  x.strokeStyle = "rgba(140,88,36,0.4)"; x.lineWidth = 5; for (const q of [0.3, 0.62]) { x.beginPath(); x.moveTo(l + sk * (1 - q) + 20, y0 + p * q); x.lineTo(l + sk * (1 - q) + w - 30, y0 + p * q); x.stroke(); }
  if (cotas) { x.strokeStyle = "#0b1220"; x.lineWidth = 9; const y = y0 + p + e + 46; x.beginPath(); x.moveTo(l, y); x.lineTo(l + w, y); for (const X of [l, l + w]) { x.moveTo(X, y - 24); x.lineTo(X, y + 24); } x.stroke(); x.fillStyle = "#ffffff"; rr(x, l + w / 2 - 96, y - 58, 192, 116, 24); cen(x, "82", l + w / 2, y + 4, 900, 118, "#2f7d08"); if (cotas > 1) cen(x, "25", l + sk * 0.3 - 66, y0 + p * 0.38, 900, 88, "#2f7d08"); }
}
const campo = (x, Y, nom, v, cursor) => { x.fillStyle = "#ffffff"; x.strokeStyle = cursor ? "#3fa60a" : "#16243d"; x.lineWidth = 9; x.beginPath(); x.roundRect(46, Y, CW - 92, 172, 34); x.fill(); x.stroke(); txt(x, nom, 92, Y + 90, 700, 80, "#3a4a63"); if (v) { x.textAlign = "right"; x.font = F(900, 128); x.fillStyle = "#0b1220"; x.fillText(v + " cm", CW - 92, Y + 92); } else if (cursor) { x.fillStyle = "#3fa60a"; x.fillRect(CW - 330, Y + 34, 12, 104); } };
// Q1c: la medida. a = lo escrito en ancho, f = en fondo, d y e = 0..1, el dibujo se estira a lo ancho y a lo hondo
function dibujarMedida(a, f, d, e) {
  if (yaDib(celT, `m|${a}|${f}|${d}|${e}`)) return; const { x } = celT.userData; cabT(x);
  txt(x, "Cortes a medida", 50, 412, 900, 104, "#0b1220", 900); txt(x, "Estante de pino · 18 mm", 50, 512, 700, 66, "#3a4a63", 900);
  campo(x, 584, "Ancho", a, !f && a.length < 2); campo(x, 786, "Fondo", f, a.length === 2 && f.length < 2);
  x.fillStyle = "#ffffff"; rr(x, 46, 996, CW - 92, 420, 40); dibEstante(x, CW / 2 + 40, 1050 + 50 * (1 - e), lerp(46, 82, d), lerp(12, 25, e), 7.9, d >= 1 ? (e >= 1 ? 2 : 1) : 0);
  cen(x, "¿Va entre paredes? Poné la más chica.", CW / 2, 1472, 700, 50, "#16243d", 900); celT.needsUpdate = true;
}
// Q1d: el precio y la compra. n = cosas a la vista, toca = 0..1 el toque, ok = pedido hecho
function dibujarCompra(n, toca, ok) {
  if (yaDib(celT, `c|${n}|${toca}|${ok}`)) return; const { x } = celT.userData; cabT(x);
  x.fillStyle = "#ffffff"; rr(x, 46, 366, CW - 92, 396, 40); dibEstante(x, CW / 2, 410, 82, 25, 6.6, 0); cen(x, "82 × 25 cm", CW / 2, 672, 900, 168, "#0b1220", 850);
  txt(x, "$ 700", 56, 862, 900, 160); txt(x, "corte incluido", 582, 876, 800, 54, "#3a4a63", 372);
  x.fillStyle = "#16243d"; rr(x, 46, 966, CW - 92, 128, 34); cen(x, "Pronto: jueves, 10:00", CW / 2, 1034, 900, 78, "#efeee5", 850);
  txt(x, "Retiro en el local", 160, 1168, 900, 66); tick(x, 96, 1164, 40); txt(x, "Envío a casa", 160, 1256, 700, 66, "#5a6880"); x.strokeStyle = "#5a6880"; x.lineWidth = 8; x.beginPath(); x.arc(96, 1252, 36, 0, 7); x.stroke();
  const Y = 1320; x.fillStyle = ok ? "#5ce611" : toca ? "#0b1220" : "#16243d"; rr(x, 46, Y, CW - 92, 190, 50); if (ok) { cen(x, "Pedido", CW / 2 - 70, Y + 100, 900, 116); tilde(x, CW / 2 + 226, Y + 94, 92, "#0b1220", 24); } else { cen(x, "Así se corta:", CW / 2, Y + 62, 700, 64, "#efeee5"); cen(x, "comprar", CW / 2, Y + 132, 900, 82, "#5ce611"); }
  if (toca > 0 && toca < 1) { x.strokeStyle = `rgba(92,230,17,${1 - toca})`; x.lineWidth = 14; x.beginPath(); x.arc(CW - 190, Y + 100, 30 + 90 * toca, 0, 7); x.stroke(); } celT.needsUpdate = true;
}
// Q2t: la orden de corte en la tablet de Gustavo. n = renglones a la vista
function dibujarOrden(n) {
  if (yaDib(tabT, `o|${n}`)) return; const { x } = tabT.userData; x.fillStyle = FONDO; x.fillRect(0, 0, 960, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 186); x.fillStyle = "#5ce611"; x.fillRect(0, 186, 960, 12); txt(x, "Orden de corte 214", 48, 98, 900, 86, "#efeee5", 864);
  if (n === 3) { txt(x, "WALTER", 48, 312, 900, 156); x.fillStyle = "#ffffff"; rr(x, 34, 430, 892, 128, 34); txt(x, "Pino · 18 mm", 78, 498, 800, 80); x.fillStyle = "#0b1220"; rr(x, 34, 730, 892, 500, 44); cen(x, "82 × 25", 480, 950, 900, 232, "#5ce611", 830); cen(x, "cm", 480, 1134, 900, 130, "#5ce611"); tabT.needsUpdate = true; return; }   // Q2g: el dedo cae en el borde de arriba del recuadro
  txt(x, "WALTER", 48, 312, 900, 156); x.fillStyle = "#0b1220"; rr(x, 34, 424, 892, 372, 44); cen(x, "82 × 25", 480, 566, 900, 232, "#5ce611", 830); cen(x, "cm", 480, 722, 900, 110, "#5ce611");
  if (n >= 1) { x.fillStyle = "#ffffff"; rr(x, 34, 836, 892, 128, 34); txt(x, "Pino · 18 mm", 78, 904, 800, 80); }
  if (n >= 2) { txt(x, "Pago", 50, 1056, 900, 92); tick(x, 366, 1052, 44); txt(x, "Retira el jueves", 50, 1176, 900, 92, "#0b1220", 860); } tabT.needsUpdate = true;
}
