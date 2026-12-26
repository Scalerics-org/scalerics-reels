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
// ---- la tablet del atril (960 x 1280) ----
const pantTabT = lienzo(960, 1280, () => {});
const tablet = crearTablet(pantTabT, 0.36, 0.49, 0.3); scene.add(tablet);
const cabTab = (x, a, b, pa = 104) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, 960, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 236); x.fillStyle = "#5ce611"; x.fillRect(0, 236, 960, 12); txt(x, a, 48, 90, 900, pa, "#efeee5"); txt(x, b, 48, 188, 800, 66, "#5ce611"); };
// Q1t · la orden: [Cerrar orden] → "Aviso enviado a Walter" (u: cuánto entró el aviso; p = el toque)
function dibujarOrden(cerrada, u = 1, p = -1) {
  const k = `o|${cerrada}|${Math.round(u * 12)}|${p}`; if (yaDib(pantTabT, k)) return;
  const { x } = pantTabT.userData; cabTab(x, "Orden 1.318", "SBC 4127 · Walter");
  x.fillStyle = "#ffffff"; rr(x, 40, 296, 880, 480, 44); txt(x, "Trabajo", 88, 380, 800, 62, "#4a586e"); txt(x, "Terminado", 88, 468, 900, 92); tilde(x, 800, 440, 100, "#3fa60a", 26);
  x.fillStyle = "#d9d7c9"; x.fillRect(88, 544, 784, 6); txt(x, "Total", 88, 612, 800, 62, "#4a586e"); txt(x, "$ 14.800", 88, 704, 900, 104);
  if (!cerrada) { x.fillStyle = "#5ce611"; rr(x, 40, 860, 880, 230, 60); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(40, 860, 880, 230, 60); x.stroke(); txt(x, "Cerrar orden", 480, 980, 900, 116, "#0b1220", "center"); pulsoV(x, 480, 975, p, 2.4); }
  else { const e = 0.8 + 0.2 * bk(u); x.save(); x.translate(480, 1010); x.scale(e, e); x.fillStyle = "#16243d"; rr(x, -440, -190, 880, 380, 60); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(-310, 0, 82, 0, 7); x.fill(); tilde(x, -307, 5, 84, "#0b1220", 24); txt(x, "Aviso enviado", -196, -56, 900, 76, "#efeee5"); txt(x, "a Walter", -196, 56, 900, 100, "#5ce611"); x.restore(); }
  pantTabT.needsUpdate = true;
}
// Q2 · "Prontos sin retirar" (u: el renglón de Sergio pasa de "Recordatorio enviado" a "Mañana 9:00")
function dibujarPanel(u) {
  const k = `p|${Math.round(u * 12)}`; if (yaDib(pantTabT, k)) return;
  const { x } = pantTabT.userData; cabTab(x, "Prontos sin retirar", "Lugares ocupados: 2", 90);
  const fila = (y, n, d) => { x.fillStyle = "#ffffff"; rr(x, 34, y, 892, 470, 44); txt(x, n, 78, y + 84, 900, 98); txt(x, d, 78, y + 180, 700, 58, "#4a586e"); };
  const est = (y, t, on, px = 88) => { x.fillStyle = on ? "#5ce611" : "#16243d"; rr(x, 66, y, 828, 184, 40); txt(x, t, 104, y + 96, 900, px, on ? "#0b1220" : "#efeee5"); if (on) tilde(x, 820, y + 92, 74, "#0b1220", 20); };
  fila(284, "Walter", "SBC 4127 · desde hoy"); x.fillStyle = "#16243d"; rr(x, 590, 324, 300, 92, 30); txt(x, "Pagado", 740, 372, 900, 62, "#5ce611", "center"); est(534, "Hoy 17:30", true, 104);
  fila(784, "Sergio", "SAF 7713 · desde ayer");
  if (u <= 0) est(1034, "Recordatorio enviado", false, 64); else { const e = 0.9 + 0.1 * bk(u); x.save(); x.translate(480, 1126); x.scale(e, e); x.translate(-480, -1126); est(1034, "Mañana 9:00", true, 86); x.restore(); }
  pantTabT.needsUpdate = true;
}
// ---- el celular a pantalla llena (Q1c-e): un plano pegado a la cámara, con un hueco por donde se ve la escena (el visor) ----
const celT = lienzo(1080, 1920, () => {});
const CELU = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: celT, transparent: true, depthTest: false, toneMapped: false })); CELU.renderOrder = 30; CELU.layers.set(1); camera.add(CELU);
const baseCel = (x) => {
  x.clearRect(0, 0, 1080, 1920); x.fillStyle = "#2c4268"; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = "rgba(5,10,20,0.45)"; rr(x, 78, 136, 960, 1690, 104); x.fillStyle = "#0b1220"; rr(x, 60, 110, 960, 1690, 104); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(63, 113, 954, 1684, 101); x.stroke();
  x.fillStyle = "#efeee5"; rr(x, 92, 142, 896, 1626, 76); x.save(); x.beginPath(); x.roundRect(92, 142, 896, 1626, 76); x.clip(); x.fillStyle = "#16243d"; x.fillRect(92, 142, 896, 312); x.fillStyle = "#5ce611"; x.fillRect(92, 454, 896, 12); x.restore();
  x.fillStyle = "#0b1220"; rr(x, 430, 158, 220, 44, 22);
  txt(x, "Mecánica Óscar", 140, 290, 900, 88, "#efeee5"); txt(x, "Orden 1.318 · SBC 4127", 140, 390, 800, 62, "#5ce611"); x.fillStyle = "#b4b2a3"; rr(x, 400, 1728, 280, 14, 7);
};
// 1 · el aviso: total, pagar y las horas (pagado, sel: lo que ya tocó; pp, ph: los toques)
const HORAS = ["Hoy 17:30", "Mañana 9:00", "Otro día"];
function dibujarCelAviso(pagado, sel, pp, ph) {
  const k = `a|${pagado}|${sel}|${pp}|${ph}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x);
  txt(x, "Walter, tu auto", 140, 548, 900, 88); txt(x, "está pronto.", 140, 648, 900, 88, "#3fa60a");
  txt(x, "Total", 140, 772, 800, 66, "#4a586e"); txt(x, "$ 14.800", 940, 770, 900, 104, "#0b1220", "right");
  if (!pagado) { x.fillStyle = "#5ce611"; rr(x, 130, 842, 820, 156, 78); x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.beginPath(); x.roundRect(130, 842, 820, 156, 78); x.stroke(); txt(x, "Pagar", 540, 924, 900, 96, "#0b1220", "center"); }
  else { x.fillStyle = "#16243d"; rr(x, 130, 842, 820, 156, 78); txt(x, "Pagado", 480, 924, 900, 96, "#5ce611", "center"); tilde(x, 750, 920, 78, "#5ce611", 20); }
  pulsoV(x, 540, 920, pp, 1.9);
  txt(x, "¿A qué hora lo retirás?", 540, 1086, 900, 68, "#0b1220", "center");
  HORAS.forEach((o, i) => { const y = 1148 + i * 188, s = sel && i === 0; x.fillStyle = s ? "#5ce611" : "#ffffff"; rr(x, 130, y, 820, 164, 46); x.strokeStyle = s ? "#0b1220" : "#b4b2a3"; x.lineWidth = 8; x.beginPath(); x.roundRect(130, y, 820, 164, 46); x.stroke(); txt(x, o, 190, y + 86, s ? 900 : 800, 88, "#0b1220"); if (s) { x.fillStyle = "#0b1220"; x.beginPath(); x.arc(866, y + 82, 50, 0, 7); x.fill(); tilde(x, 867, y + 84, 50, "#5ce611", 14); } });
  pulsoV(x, 540, 1230, ph, 1.9); celT.needsUpdate = true;
}
// 2 · confirmado
function dibujarCelListo(u) {
  const k = `l|${Math.round(u * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x);
  const s = 0.7 + 0.3 * bk(u); x.save(); x.translate(540, 740); x.scale(s, s); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(0, 0, 170, 0, 7); x.fill(); tilde(x, 6, 10, 170, "#0b1220", 42); x.restore();
  txt(x, "Te esperamos", 540, 1030, 900, 112, "#0b1220", "center"); txt(x, "hoy 17:30", 540, 1180, 900, 150, "#0b1220", "center");
  x.fillStyle = "#16243d"; rr(x, 190, 1360, 700, 170, 50); txt(x, "Pagado $ 14.800", 540, 1448, 900, 74, "#5ce611", "center"); celT.needsUpdate = true;
}
function ponerCelu(on) { CELU.visible = on; if (!on) return; const k = halfK(); CELU.position.set(0, 0, -1); CELU.scale.set(1080 * k, 1920 * k, 1); }
