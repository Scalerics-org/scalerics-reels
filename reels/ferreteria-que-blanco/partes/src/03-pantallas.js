// =====================================================================================================
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir)
// =====================================================================================================
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
const lupa = (x, cx, cy, r, c) => { x.strokeStyle = c; x.lineWidth = r * 0.34; x.lineCap = "round"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke(); x.beginPath(); x.moveTo(cx + r * 0.75, cy + r * 0.75); x.lineTo(cx + r * 1.6, cy + r * 1.6); x.stroke(); };
const tabT = lienzo(960, 1280, () => {}), celT = lienzo(720, 1440, () => {});
const TABLET = crearTablet(tabT, 0.27, 0.37, 0.3); scene.add(TABLET);
const CEL = crearCelular(celT, MARCA.g); scene.add(CEL);
const MONO = (x) => { x.textAlign = "left"; x.textBaseline = "middle"; };
const txt = (x, s, X, Y, peso, px, color = "#0b1220", max = 860) => { MONO(x); x.fillStyle = color; const p = ajustar(x, s, peso, px, max); x.font = F(peso, p); x.fillText(s, X, Y); return x.measureText(s).width; };
const base = (x, tit) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, 960, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 176); x.fillStyle = "#5ce611"; x.fillRect(0, 176, 960, 12); txt(x, tit, 48, 92, 900, 86, "#efeee5"); };
const muestra = (x, X, Y, W, H, c, R = 28) => { x.fillStyle = c; x.strokeStyle = "#0b1220"; x.lineWidth = 7; x.beginPath(); x.roundRect(X, Y, W, H, R); x.fill(); x.stroke(); };
const boton = (x, Y, s, hecho) => { x.fillStyle = hecho ? "#5ce611" : "#16243d"; rr(x, 40, Y, 880, 156, 44); x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 88); x.fillStyle = hecho ? "#0b1220" : "#efeee5"; x.fillText(s, hecho ? 430 : 480, Y + 82); if (hecho) tilde(x, 762, Y + 80, 76, "#0b1220", 20); };
// Q1t: "Nuevo color": n = filas a la vista (1 cliente, 2 ambiente, 3 color, 4 pintura, 5 fórmula, 6 fecha), k = letras de "Living"
function dibujarNuevo(n, k, est) {
  if (yaDib(tabT, `n|${n}|${k}|${est}`)) return; const { x } = tabT.userData; base(x, "Nuevo color"); txt(x, n >= 6 ? "14/9" : "", 700, 92, 800, 78, "#5ce611");
  x.fillStyle = "#ffffff"; rr(x, 40, 226, 880, 330, 40); if (n >= 1) txt(x, "Susana", 84, 312, 800, 104, "#3a4a63"); if (n >= 2) { const w = txt(x, "Living".slice(0, k), 80, 454, 900, 184); if (k < 6) { x.fillStyle = "#3fa60a"; x.fillRect(92 + w, 370, 12, 160); } }
  if (n >= 3) { muestra(x, 44, 594, 180, 150, BL.tiza); txt(x, "Blanco tiza", 262, 670, 900, 118, "#0b1220", 640); }
  if (n >= 4) { txt(x, "Látex interior mate", 48, 822, 700, 76); txt(x, "4 litros", 48, 910, 800, 76); }
  if (n >= 5) { x.fillStyle = "#dcead0"; rr(x, 40, 964, 880, 112, 30); txt(x, "Base 1 · Ocre 6 · Negro 2", 72, 1022, 800, 66, "#0b1220", 820); }
  boton(x, 1100, est ? "Guardado" : "Guardar", est); tabT.needsUpdate = true;
}
// Q2b: el buscador: k letras de "Susana", c fichas, sel la tocada
function dibujarBusca(k, c, sel) {
  if (yaDib(tabT, `b|${k}|${c}|${sel}`)) return; const { x } = tabT.userData; x.fillStyle = "#efeee5"; x.fillRect(0, 0, 960, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 236); x.fillStyle = "#5ce611"; x.fillRect(0, 236, 960, 12);
  x.fillStyle = "#ffffff"; rr(x, 34, 40, 892, 156, 46); lupa(x, 104, 112, 28, "#16243d"); const w = txt(x, "Susana".slice(0, k), 180, 122, 800, 104); if (c < 2) { x.fillStyle = "#3fa60a"; x.fillRect(190 + w, 68, 10, 100); }
  [["Living", "Blanco tiza", BL.tiza], ["Cocina", "Blanco leche", BL.leche]].slice(0, c).forEach(([a, b, col], i) => { const Y = 300 + i * 440, on = i === sel; x.fillStyle = on ? "#5ce611" : "#ffffff"; rr(x, 34, Y, 892, 400, 44); if (on) { x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.beginPath(); x.roundRect(34, Y, 892, 400, 44); x.stroke(); } txt(x, a, 80, Y + 130, 900, 176, "#0b1220", 800); muestra(x, 80, Y + 242, 150, 116, col, 24); txt(x, b, 264, Y + 304, 700, 88, "#0b1220", 620); });
  tabT.needsUpdate = true;
}
// la ficha guardada (Q2b, Q2d, Q4)
function dibujarFicha() {
  if (yaDib(tabT, "f")) return; const { x } = tabT.userData; base(x, "Susana"); ficha(x, "Living"); tabT.needsUpdate = true;
}
function ficha(x, amb) { txt(x, amb, 44, 332, 900, 220, "#0b1220", 870); muestra(x, 44, 478, 220, 190, BL.tiza); txt(x, "Blanco tiza", 304, 576, 900, 114, "#0b1220", 610); x.fillStyle = "#ffffff"; rr(x, 34, 720, 892, 330, 40); txt(x, "Fórmula", 78, 786, 700, 62, "#4b5a70"); txt(x, "Base 1 · Ocre 6", 78, 876, 900, 98, "#0b1220", 810); txt(x, "Negro 2", 78, 980, 900, 98); x.fillStyle = "#16243d"; rr(x, 34, 1084, 892, 156, 40); txt(x, "4 litros · 14/9", 82, 1166, 900, 98, "#efeee5", 800); }
// Q3i: repetir
function dibujarRepetir(on) {
  if (yaDib(tabT, `r|${on}`)) return; const { x } = tabT.userData; base(x, "Susana · Living"); txt(x, "Repetir", 48, 316, 900, 170); txt(x, "fórmula", 48, 482, 900, 170); muestra(x, 48, 616, 200, 170, BL.tiza); txt(x, "Blanco tiza", 288, 704, 900, 112, "#0b1220", 620); x.fillStyle = "#ffffff"; rr(x, 34, 836, 892, 226, 40); txt(x, "1 litro", 78, 952, 900, 124); txt(x, "$ 650", 520, 952, 900, 136, "#0b1220", 380); boton(x, 1092, on ? "Listo" : "Repetir", on); tabT.needsUpdate = true;
}
// Q4i: el cambio de nombre. fase 0: "Susana · Living" · 1: se borra (q de 1 a 0) · 2: se escribe (q de 0 a 1) · 3: guardado
function dibujarNombre(f, q) {
  const A = ["Susana", "Living"], B = ["Graciela", "Dormitorio"], P = f < 2 ? A : B, n = P[0].length + P[1].length, m = f === 0 || f === 3 ? n : Math.round(n * q), a = P[0].slice(0, m), b = P[1].slice(0, Math.max(0, m - P[0].length));
  if (yaDib(tabT, `x|${a}|${b}|${f}`)) return; const { x } = tabT.userData; base(x, "Ficha de color");
  x.fillStyle = "#ffffff"; rr(x, 34, 224, 892, 440, 44); x.strokeStyle = f === 3 ? "#5ce611" : "#16243d"; x.lineWidth = 12; x.stroke(); let w = txt(x, a, 76, 344, 900, 170, f < 2 ? "#6a7585" : "#0b1220", 810), Y = 344; if (b) { w = txt(x, b, 76, 540, 900, 160, f < 2 ? "#6a7585" : "#0b1220", 810); Y = 540; } if (f === 1 || f === 2) { x.fillStyle = "#3fa60a"; x.fillRect(92 + w, Y - 80, 14, 150); }
  muestra(x, 44, 708, 200, 170, BL.tiza); txt(x, "Blanco tiza", 284, 796, 900, 114, "#0b1220", 620); txt(x, "4 litros", 48, 986, 800, 104); txt(x, "$ 2.200", 520, 986, 900, 116, "#0b1220", 390); boton(x, 1084, f === 3 ? "Guardado" : "Guardar", f === 3); tabT.needsUpdate = true;
}
// el celular de Graciela: la foto que le mandó Susana (la escena del living renderizada una vez, ver 06)
const FOTOS = {};
function dibujarCel(k) { if (yaDib(celT, `c|${k}|${!!FOTOS[k]}`)) return; const { x } = celT.userData; x.fillStyle = "#16243d"; x.fillRect(0, 0, 720, 1440); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(96, 128, 52, 0, 7); x.fill(); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText("S", 96, 132); txt(x, "Susana", 176, 132, 800, 84, "#efeee5", 500); if (FOTOS[k]) x.drawImage(FOTOS[k], 0, 220, 720, 1220); celT.needsUpdate = true; }
