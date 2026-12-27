// =====================================================================================================
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir)
// =====================================================================================================
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
const lupa = (x, cx, cy, r, c) => { x.strokeStyle = c; x.lineWidth = r * 0.34; x.lineCap = "round"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke(); x.beginPath(); x.moveTo(cx + r * 0.75, cy + r * 0.75); x.lineTo(cx + r * 1.6, cy + r * 1.6); x.stroke(); };
const tabT = lienzo(960, 1280, () => {}), celT = lienzo(720, 1440, () => {});
const TABLET = crearTablet(tabT, 0.27, 0.37, 0.3); scene.add(TABLET);
// el dorso de la tablet: panel navy con borde y la cámara (de atrás parecía un monitor)
{ const [W_, H_] = TABLET.userData.tam, p = TABLET.userData.pivote; p.add(caja(W_ * 0.93, H_ * 0.94, 0.006, M.edge, 0, H_ / 2, -0.0065, 0.012)); p.add(caja(0.05, 0.05, 0.004, M.navy, W_ * 0.34, H_ * 0.86, -0.011, 0.012)); const l = mesh(new THREE.SphereGeometry(0.012, 16, 10), M.cr3, W_ * 0.34, H_ * 0.86, -0.013); l.scale.z = 0.4; p.add(l); }
const CEL = crearCelular(celT, MARCA.g); scene.add(CEL);
const MONO = (x) => { x.textAlign = "left"; x.textBaseline = "middle"; };
const txt = (x, s, X, Y, peso, px, color = "#0b1220", max = 860) => { MONO(x); x.fillStyle = color; const p = ajustar(x, s, peso, px, max); x.font = F(peso, p); x.fillText(s, X, Y); return x.measureText(s).width; };
const FONDO = "#d3dbe6";
const base = (x, tit) => { x.fillStyle = FONDO; x.fillRect(0, 0, 960, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 176); x.fillStyle = "#5ce611"; x.fillRect(0, 176, 960, 12); txt(x, tit, 48, 92, 900, 86, "#efeee5"); };
// la muestra: un tarrito abierto con la pintura que se ve arriba y chorrea por el frente
const muestra = (x, X, Y, W, H, c) => { const w = Math.min(W, H * 1.08), cx = X + W / 2, l = cx - w / 2, ry = H * 0.17, yt = Y + ry + H * 0.03, yb = Y + H - ry * 0.75; x.lineJoin = "round"; x.fillStyle = "#6f7d90"; x.strokeStyle = "#16243d"; x.lineWidth = H * 0.05;
  x.beginPath(); x.moveTo(l, yt); x.lineTo(l + w * 0.04, yb); x.ellipse(cx, yb, w * 0.46, ry * 0.7, 0, Math.PI, 0, true); x.lineTo(l + w, yt); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = c; x.beginPath(); x.ellipse(cx, yt, w * 0.49, ry, 0, 0, Math.PI * 2); x.fill(); for (const [p, L] of [[0.13, 0.34], [0.32, 0.6], [0.52, 0.42], [0.72, 0.24]]) { x.beginPath(); x.roundRect(l + w * p, yt, w * 0.17, H * L, w * 0.085); x.fill(); }
  x.beginPath(); x.ellipse(cx, yt, w * 0.5, ry, 0, Math.PI, Math.PI * 2); x.stroke(); };
const boton = (x, Y, s, hecho) => { x.fillStyle = hecho ? "#5ce611" : "#16243d"; rr(x, 40, Y, 880, 156, 44); x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 88); x.fillStyle = hecho ? "#0b1220" : "#efeee5"; x.fillText(s, hecho ? 430 : 480, Y + 82); if (hecho) tilde(x, 762, Y + 80, 76, "#0b1220", 20); };
// Q1t: "Nuevo color": n = filas a la vista (1 cliente, 2 ambiente, 3 color, 4 pintura, 5 fórmula, 6 fecha), k = letras de "Living"
function dibujarNuevo(n, k, est) {
  if (yaDib(tabT, `n|${n}|${k}|${est}`)) return; const { x } = tabT.userData; base(x, "Nuevo color"); txt(x, n >= 6 ? "14/9" : "", 700, 92, 800, 78, "#5ce611");
  x.fillStyle = "#ffffff"; rr(x, 40, 226, 880, 330, 40); if (n >= 1) txt(x, "Susana", 84, 312, 800, 104, "#3a4a63"); if (n >= 2) { const w = txt(x, "Living".slice(0, k), 80, 454, 900, 184); if (k < 6) { x.fillStyle = "#3fa60a"; x.fillRect(92 + w, 370, 12, 160); } }
  if (n >= 3) { muestra(x, 44, 594, 180, 150, BL.tiza); txt(x, "Blanco tiza", 262, 670, 900, 118, "#0b1220", 640); }
  if (n >= 4) { txt(x, "Látex interior mate", 48, 822, 700, 76); txt(x, "4 litros", 48, 910, 800, 76); }
  if (n >= 5) { x.fillStyle = "#ffffff"; rr(x, 40, 964, 880, 112, 30); txt(x, "Base 1 · Ocre 6 · Negro 2", 72, 1022, 800, 66, "#0b1220", 820); }
  boton(x, 1100, est ? "Guardado" : "Guardar", est); tabT.needsUpdate = true;
}
// Q2b: el buscador: k letras de "Susana", c fichas, sel la tocada
function dibujarBusca(k, c, sel) {
  if (yaDib(tabT, `b|${k}|${c}|${sel}`)) return; const { x } = tabT.userData; x.fillStyle = FONDO; x.fillRect(0, 0, 960, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 236); x.fillStyle = "#5ce611"; x.fillRect(0, 236, 960, 12);
  x.fillStyle = "#ffffff"; rr(x, 34, 40, 892, 156, 46); lupa(x, 104, 112, 28, "#16243d"); const w = txt(x, "Susana".slice(0, k), 180, 122, 800, 104); if (c < 2) { x.fillStyle = "#3fa60a"; x.fillRect(190 + w, 68, 10, 100); }
  [["Living", "Blanco tiza", BL.tiza], ["Cocina", "Blanco leche", BL.leche]].slice(0, c).forEach(([a, b, col], i) => { const Y = 300 + i * 440, on = i === sel; x.fillStyle = on ? "#5ce611" : "#ffffff"; rr(x, 34, Y, 892, 400, 44); if (on) { x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.beginPath(); x.roundRect(34, Y, 892, 400, 44); x.stroke(); } txt(x, a, 80, Y + 130, 900, 176, "#0b1220", 800); muestra(x, 76, Y + 236, 190, 132, col); txt(x, b, 296, Y + 304, 700, 86, "#0b1220", 590); });
  tabT.needsUpdate = true;
}
// la ficha guardada (Q2b, Q2d, Q4)
function dibujarFicha() {
  if (yaDib(tabT, "f")) return; const { x } = tabT.userData; base(x, "Susana"); ficha(x, "Living"); tabT.needsUpdate = true;
}
function ficha(x, amb) { txt(x, amb, 44, 332, 900, 220, "#0b1220", 870); muestra(x, 44, 478, 220, 190, BL.tiza); txt(x, "Blanco tiza", 304, 576, 900, 114, "#0b1220", 610); x.fillStyle = "#ffffff"; rr(x, 34, 720, 892, 330, 40); txt(x, "Fórmula", 78, 786, 700, 62, "#4b5a70"); txt(x, "Base 1 · Ocre 6", 78, 876, 900, 98, "#0b1220", 810); txt(x, "Negro 2", 78, 980, 900, 98); x.fillStyle = "#16243d"; rr(x, 34, 1084, 892, 156, 40); txt(x, "4 litros · 14/9", 82, 1166, 900, 98, "#efeee5", 800); }
// Q3i: repetir (con el tarro de 1 litro dibujado)
function dibujarRepetir(on) {
  if (yaDib(tabT, `r|${on}`)) return; const { x } = tabT.userData; base(x, "Susana · Living"); txt(x, "Repetir", 48, 312, 900, 176); txt(x, "fórmula", 48, 482, 900, 176); x.fillStyle = "#ffffff"; rr(x, 34, 606, 892, 446, 44);
  { const X = 82, Y = 664, W = 330, H = 336; x.fillStyle = "#8b97a6"; rr(x, X, Y, W, H, 26); x.fillStyle = "#c3cbd6"; rr(x, X - 12, Y - 8, W + 24, 34, 17); rr(x, X - 12, Y + H - 22, W + 24, 30, 15); x.fillStyle = "#0b1220"; rr(x, X + 26, Y + 62, W - 52, 212, 26); x.fillStyle = "#5ce611"; rr(x, X + 34, Y + 70, W - 68, 196, 20); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 55); x.fillText("SUSANA", X + W / 2, Y + 126); x.fillText("LIVING", X + W / 2, Y + 212); }
  txt(x, "Blanco tiza", 466, 706, 900, 84, "#0b1220", 430); txt(x, "1 litro", 466, 824, 900, 124); txt(x, "$ 650", 466, 960, 900, 136, "#0b1220", 420); boton(x, 1088, on ? "Listo" : "Repetir", on); tabT.needsUpdate = true;
}
// Q4i: la ficha NUEVA de Graciela, copiada de la de Susana (que no se toca). q = lo escrito, 0..1
function dibujarNombre(q, ok) {
  const P = ["Graciela", "Dormitorio"], m = Math.round(18 * q), a = P[0].slice(0, m), b = P[1].slice(0, Math.max(0, m - 8));
  if (yaDib(tabT, `x|${a}|${b}|${ok}`)) return; const { x } = tabT.userData; base(x, "Nueva ficha");
  x.fillStyle = "#16243d"; rr(x, 34, 218, 892, 104, 30); txt(x, "Copiada de: Susana · Living", 68, 272, 700, 62, "#efeee5", 824);
  x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(34, 350, 892, 384, 44); x.fill(); x.strokeStyle = ok ? "#5ce611" : "#16243d"; x.lineWidth = 12; x.stroke(); let w = 0, Y = 454; x.font = F(900, 160); if (a) w = txt(x, a, 76, 454, 900, 160, "#0b1220", 800); if (b) { w = txt(x, b, 76, 630, 900, 150, "#0b1220", 800); Y = 630; } if (!ok) { x.fillStyle = "#3fa60a"; x.fillRect(80 + w, Y - 72, 14, 136); }
  muestra(x, 44, 764, 160, 130, BL.tiza); txt(x, "Blanco tiza", 240, 836, 900, 112, "#0b1220", 660); txt(x, "4 litros", 48, 990, 800, 104); txt(x, "$ 2.200", 520, 990, 900, 116, "#0b1220", 390); boton(x, 1084, ok ? "Guardada" : "Guardar", ok); tabT.needsUpdate = true;
}
// el celular de Graciela: la foto que le mandó Susana (la escena del living renderizada una vez, ver 06)
const FOTOS = {};
function dibujarCel(k) { if (yaDib(celT, `c|${k}|${!!FOTOS[k]}`)) return; const { x } = celT.userData; x.fillStyle = "#16243d"; x.fillRect(0, 0, 720, 1440); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(96, 128, 52, 0, 7); x.fill(); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText("S", 96, 132); txt(x, "Susana", 176, 132, 800, 84, "#efeee5", 500); if (FOTOS[k]) x.drawImage(FOTOS[k], 0, 220, 720, 1220); celT.needsUpdate = true; }
