// =====================================================================================================
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir)
// =====================================================================================================
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
const tabT = lienzo(960, 1280, () => {});
const TABLET = crearTablet(tabT, 0.27, 0.37, 0.3); scene.add(TABLET);
{ const [W_, H_] = TABLET.userData.tam, p = TABLET.userData.pivote; p.add(caja(W_ * 0.93, H_ * 0.94, 0.006, M.edge, 0, H_ / 2, -0.0065, 0.012)); p.add(caja(0.05, 0.05, 0.004, M.navy, W_ * 0.34, H_ * 0.86, -0.011, 0.012)); const l = mesh(new THREE.SphereGeometry(0.012, 16, 10), M.cr3, W_ * 0.34, H_ * 0.86, -0.013); l.scale.z = 0.4; p.add(l); }
const txt = (x, s, X, Y, peso, px, color = "#0b1220", max = 860) => { x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = color; const p = ajustar(x, s, peso, px, max); x.font = F(peso, p); x.fillText(s, X, Y); return x.measureText(s).width; };
const FONDO = "#d3dbe6", ROJO_ = "#c7655b";
const flecha = (x, X, Y, L, c, lw = 14) => { x.strokeStyle = c; x.lineWidth = lw; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + L, Y); x.moveTo(X + L - 26, Y - 26); x.lineTo(X + L, Y); x.lineTo(X + L - 26, Y + 26); x.stroke(); };
// Q1t: la lista. n = cuántas filas (0 cabecera y productos, 1 "Cambian 38", 2 candado, 3 rige, 4 caja y mostrador, 5 botón)
function dibujarLista(n, num = 38) {
  if (yaDib(tabT, `l|${n}|${num}`)) return; const { x } = tabT.userData; x.fillStyle = FONDO; x.fillRect(0, 0, 960, 1280);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 196); x.fillStyle = "#5ce611"; x.fillRect(0, 196, 960, 10); txt(x, "Lista del proveedor", 44, 66, 900, 80, "#efeee5"); { const w = txt(x, "cargada", 44, 148, 800, 70, "#5ce611"); tilde(x, 44 + w + 52, 146, 50, "#5ce611", 14); }
  txt(x, "1.200 productos", 44, 262, 800, 74, "#3a4a63");
  if (n >= 1) { x.fillStyle = "#0b1220"; rr(x, 30, 316, 900, 316, 44); txt(x, "Cambian", 74, 476, 900, 122, "#efeee5", 460); txt(x, String(num), 540, 484, 900, 320, "#5ce611", 380); }
  if (n >= 2) { x.fillStyle = "#ffffff"; rr(x, 30, 656, 900, 206, 36); txt(x, "Candado 50 mm", 70, 710, 700, 64, "#3a4a63"); const w = txt(x, "$ 820", 70, 800, 800, 92, "#5a6a80"); flecha(x, 70 + w + 36, 800, 92, "#16243d"); txt(x, "$ 900", 70 + w + 172, 800, 900, 104, "#2f8a06"); }
  if (n >= 3) txt(x, "Rige: mañana, 7:30", 44, 926, 800, 78);
  if (n >= 4) { let X = 44; for (const s of ["Caja", "Mostrador"]) { const w = txt(x, s, X, 1018, 800, 74); tilde(x, X + w + 50, 1016, 52, "#2f8a06", 15); X += w + 122; } }
  if (n >= 5) { x.fillStyle = "#5ce611"; rr(x, 30, 1086, 900, 160, 44); x.textAlign = "center"; x.fillStyle = "#0b1220"; x.font = F(900, 68); x.fillText("Imprimir 38 etiquetas", 480, 1168); }
  // renglones que todavía no llegaron: barras grises (la pantalla nunca queda vacía)
  x.fillStyle = "#b9c4d3"; if (n < 3) rr(x, 44, 896, 620, 54, 27); if (n < 4) rr(x, 44, 990, 760, 54, 27); if (n < 5) { x.fillStyle = "#c3ccd9"; rr(x, 30, 1086, 900, 160, 44); }
  tabT.needsUpdate = true;
}
// Q1u: debajo del costo. ok = corregido
function dibujarCosto(ok) {
  if (yaDib(tabT, `c|${ok}`)) return; const { x } = tabT.userData, c = ok ? "#5ce611" : ROJO_; x.fillStyle = FONDO; x.fillRect(0, 0, 960, 1280);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 170); x.fillStyle = c; x.fillRect(0, 170, 960, 10); txt(x, "Lista del proveedor", 44, 88, 900, 80, "#efeee5");
  x.fillStyle = c; rr(x, 30, 216, 900, 288, 44); txt(x, "Debajo", 72, 306, 900, 118, ok ? "#0b1220" : "#ffffff", 600); txt(x, "del costo:", 72, 424, 900, 118, ok ? "#0b1220" : "#ffffff", 600); txt(x, ok ? "0" : "1", 690, 368, 900, 270, ok ? "#0b1220" : "#ffffff", 220);
  txt(x, "Canilla de jardín", 44, 590, 900, 96);
  x.fillStyle = "#ffffff"; rr(x, 30, 660, 900, 270, 40); txt(x, "Cuesta $ 480", 72, 738, 800, 92, "#3a4a63"); const w = txt(x, "Se vende a $ 450", 72, 854, 800, 92, ok ? "#8a96a8" : ROJO_); if (ok) { x.strokeStyle = "#8a96a8"; x.lineWidth = 10; x.beginPath(); x.moveTo(66, 856); x.lineTo(78 + w, 856); x.stroke(); }
  x.fillStyle = ok ? "#5ce611" : "#16243d"; rr(x, 30, 976, 900, 262, 48); txt(x, "Nuevo precio", 74, 1050, 800, 78, ok ? "#0b1220" : "#efeee5"); txt(x, "$ 690", 74, 1160, 900, 142, ok ? "#0b1220" : "#efeee5"); if (ok) tilde(x, 770, 1112, 130, "#0b1220", 34);
  tabT.needsUpdate = true;
}
// Q2b: la tablet del mostrador
function dibujarMostrador(nuevo) {
  if (yaDib(tabT, `m|${nuevo}`)) return; const { x } = tabT.userData; x.fillStyle = nuevo ? "#5ce611" : "#efeee5"; x.fillRect(0, 0, 960, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 330); txt(x, "Candado", 60, 112, 900, 150, "#efeee5"); txt(x, "50 mm", 60, 250, 900, 120, "#efeee5"); x.textAlign = "center"; x.fillStyle = "#0b1220"; const s = nuevo ? "$ 900" : "$ 820"; const p = ajustar(x, s, 900, 340, 880); x.font = F(900, p); x.fillText(s, 480, 810); tabT.needsUpdate = true;
}
