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
const onda = (x, X, Y, W, H, t, color) => { x.fillStyle = color; const n = Math.floor(W / 26); for (let i = 0; i < n; i++) { const h = H * (0.18 + 0.82 * Math.abs(Math.sin(i * 1.7 + 0.6) * Math.sin(i * 0.61 + t * 9))); rr(x, X + i * 26, Y - h / 2, 14, h, 7); } };
// las fotos (moñito y paragolpes): se sacan UNA vez, al arrancar, con la misma escena (capturar, en 08)
const MINI = { w: null, g: null };
const ponerMini = (x, k, X, Y, W, H, R = 36) => { x.save(); x.beginPath(); x.roundRect(X, Y, W, H, R); x.clip(); x.fillStyle = "#16243d"; x.fillRect(X, Y, W, H); const m = MINI[k]; if (m) { const e = Math.max(W / m.width, H / m.height), w = m.width * e, h = m.height * e; x.drawImage(m, X + (W - w) / 2, Y + (H - h) / 2, w, h); } x.restore(); };
const marco = (x, X, Y, W, H, R, l = 10, c = "#0b1220") => { x.strokeStyle = c; x.lineWidth = l; x.beginPath(); x.roundRect(X, Y, W, H, R); x.stroke(); };
// ---- la tablet del atril (960 x 1280) ----
const pantTabT = lienzo(960, 1280, () => {});
const tablet = crearTablet(pantTabT, 0.36, 0.49, 0.3); scene.add(tablet);
const cabTab = (x, a, b) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, 960, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 200); x.fillStyle = "#5ce611"; x.fillRect(0, 200, 960, 12); txt(x, a, 44, 74, 700, 60, "#efeee5"); txt(x, b, 44, 146, 900, 72, "#5ce611"); };
// Q1t · la ficha: la foto, el trabajo, el precio y la fecha. g = 0 [Guardar] · 1 [Guardado ✓]; p = el toque
function dibujarFicha(u, g, p) {
  const k = `f|${Math.round(u * 12)}|${g}|${p}`; if (yaDib(pantTabT, k)) return; const { x } = pantTabT.userData;
  cabTab(x, "SBC 4127 · Walter", "Quedó para después"); ponerMini(x, "w", 36, 240, 888, 560); marco(x, 36, 240, 888, 560, 36);
  txt(x, "Soportes de escape", 44, 862, 800, 70); txt(x, "$ 2.600", 40, 976, 900, 128);
  { const e = eo(u); x.save(); x.globalAlpha = e; x.fillStyle = "#16243d"; rr(x, 580, 916, 344, 128, 30); txt(x, "Lunes 16,", 752, 952, 800, 50, "#efeee5", "center"); txt(x, "8:30", 752, 1010, 900, 58, "#5ce611", "center"); x.restore(); }
  x.fillStyle = g ? "#0b1220" : "#5ce611"; rr(x, 36, 1078, 888, 160, 48); if (g) { txt(x, "Guardado", 420, 1160, 900, 92, "#5ce611", "center"); tilde(x, 720, 1160, 74, "#5ce611", 20); } else txt(x, "Guardar", 480, 1160, 900, 92, "#0b1220", "center");
  pulsoV(x, 480, 1158, p, 1.7); pantTabT.needsUpdate = true;
}
// Q4t · "Para después · 2026": hechos, con turno y, lo más grande, "Sin fecha: 0". u1..u3 entran; n = la plata que cuenta
function dibujarPanel(u1, u2, u3, n) {
  const k = `p|${[u1, u2, u3].map((v) => Math.round(v * 12))}|${n}`; if (yaDib(pantTabT, k)) return; const { x } = pantTabT.userData; cabTab(x, "Mecánica Óscar", "Para después · 2026");
  const fila = (y, H, u, fondo, f) => { if (u <= 0) return; x.save(); x.translate((1 - eo(u)) * 960, 0); x.fillStyle = fondo; rr(x, 34, y, 892, H, 40); f(y); x.restore(); };
  fila(240, 380, u1, "#16243d", (y) => { txt(x, "Hechos: 10", 76, y + 78, 900, 80, "#efeee5"); txt(x, `$ ${pesos(n)}`, 68, y + 206, 900, 164, "#5ce611"); txt(x, "cobrados", 76, y + 324, 800, 66, "#efeee5"); });
  fila(644, 190, u2, "#ffffff", (y) => { txt(x, "Con turno: 2", 76, y + 62, 900, 72); txt(x, "$ 13.800", 76, y + 138, 800, 66, "#4a586e"); });
  fila(858, 384, u3, "#5ce611", (y) => { txt(x, "Sin fecha:", 70, y + 120, 900, 100); txt(x, "0", 892, y + 206, 900, 360, "#0b1220", "right"); tilde(x, 190, y + 278, 120, "#0b1220", 34); });
  pantTabT.needsUpdate = true;
}
// ---- el celular a pantalla llena (Q2): un plano pegado a la cámara. Arranca en y = 300: arriba va el chip ----
const celT = lienzo(1080, 1920, () => {});
const CELU = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: celT, transparent: false, depthTest: false, toneMapped: false })); CELU.renderOrder = 30; CELU.layers.set(1); camera.add(CELU);
function dibujarCel(ok, p, u = 1, e1 = 1, e2 = 1, e3 = 1) {   // e1: entra el mensaje · e2: el precio · e3: los botones
  const k = `c|${ok}|${p}|${[u, e1, e2, e3].map((v) => Math.round(v * 12))}`; if (yaDib(celT, k)) return; const { x } = celT.userData; x.fillStyle = "#2c4268"; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = "rgba(5,10,20,0.45)"; rr(x, 64, 326, 980, 1640, 104); x.fillStyle = "#0b1220"; rr(x, 46, 300, 988, 1700, 104); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(49, 303, 982, 1700, 101); x.stroke();
  x.save(); x.beginPath(); x.roundRect(78, 332, 924, 1660, 76); x.clip(); x.fillStyle = "#efeee5"; x.fillRect(78, 332, 924, 1660); x.fillStyle = "#16243d"; x.fillRect(78, 332, 924, 178); x.fillStyle = "#5ce611"; x.fillRect(78, 510, 924, 10); x.restore();
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(178, 424, 50, 0, 7); x.fill(); txt(x, "Ó", 178, 428, 900, 66, "#0b1220", "center"); txt(x, "Mecánica Óscar", 254, 426, 900, 76, "#efeee5");
  x.save(); x.beginPath(); x.rect(78, 520, 924, 1472); x.clip(); x.save(); x.translate(0, 900 * (1 - eo(e1))); x.fillStyle = "#ffffff"; rr(x, 110, 556, 860, 760, 44); ponerMini(x, "w", 134, 580, 812, 420, 30);
  txt(x, "Tu escape quedó provisorio.", 540, 1056, 800, 56, "#0b1220", "center"); txt(x, "Los soportes nuevos, colocados:", 540, 1130, 700, 50, "#0b1220", "center"); if (e2 > 0) { const q = 0.6 + 0.4 * bk(e2); x.save(); x.translate(540, 1240); x.scale(q, q); txt(x, "$ 2.600", 0, 0, 900, 134, "#0b1220", "center"); x.restore(); } x.restore();
  x.translate(0, 700 * (1 - eo(e3))); if (!ok) { x.fillStyle = "#5ce611"; rr(x, 110, 1350, 860, 168, 60); marco(x, 110, 1350, 860, 168, 60, 7); txt(x, "Reservar lunes 8:30", 540, 1437, 900, 78, "#0b1220", "center"); x.fillStyle = "#ffffff"; rr(x, 110, 1546, 860, 136, 56); marco(x, 110, 1546, 860, 136, 56, 6, "#16243d"); txt(x, "Otro día", 540, 1617, 800, 66, "#16243d", "center"); }
  else { const s = 0.8 + 0.2 * bk(u); x.save(); x.translate(540, 1516); x.scale(s, s); x.fillStyle = "#0b1220"; rr(x, -430, -166, 860, 332, 60); txt(x, "Reservado", -50, -56, 900, 116, "#5ce611", "center"); tilde(x, 330, -58, 92, "#5ce611", 24); txt(x, "Lunes 16, 8:30", 0, 78, 800, 84, "#efeee5", "center"); x.restore(); }
  pulsoV(x, 540, 1436, p, 2.0); x.restore(); celT.needsUpdate = true;
}
function ponerCelu(on) { CELU.visible = on; if (!on) return; const k = halfK(); CELU.position.set(0, 0, -1); CELU.scale.set(1080 * k, 1920 * k, 1); }
// ---- lo que se ve en el celular de la mano (Walter y Graciela): 450 x 900 ----
const manoT = (k) => { const t = lienzo(450, 900, () => {}); t.userData.pinta = () => { const { x } = t.userData; x.fillStyle = "#efeee5"; x.fillRect(0, 0, 450, 900); x.fillStyle = "#16243d"; x.fillRect(0, 0, 450, 120); x.fillStyle = "#5ce611"; x.fillRect(0, 120, 450, 10); txt(x, "Mecánica Óscar", 225, 66, 900, 53, "#efeee5", "center"); ponerMini(x, k, 18, 152, 414, 430, 24); txt(x, k === "g" ? "Tu paragolpes" : "Tu escape", 234, 642, 900, 53, "#0b1220", "center"); x.fillStyle = "#5ce611"; rr(x, 24, 700, 402, 130, 44); txt(x, "Reservar", 225, 767, 900, 72, "#0b1220", "center"); t.needsUpdate = true; }; return t; };
const MANO_W = manoT("w"), MANO_G = manoT("g");
