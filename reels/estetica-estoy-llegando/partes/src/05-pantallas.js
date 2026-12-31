// =====================================================================================================
// PANTALLAS: un lienzo a pantalla llena pegado a la cámara (celulares y tablet), redibujado por estado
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
const txtA = (x, s, X, Y, w, px, ancho, color = "#0b1220") => { const p = ajustar(x, s, w, px, ancho); txt(x, s, X, Y, w, p, color); };
const pantT = lienzo(1080, 1920, () => {});
const PANT = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: pantT, depthTest: false, toneMapped: false })); PANT.renderOrder = 30; PANT.layers.set(1); camera.add(PANT);
function ponerPant(on) { PANT.visible = on; if (!on) return; const k = halfK(); PANT.position.set(0, 0, -1); PANT.scale.set(1080 * k, 1920 * k, 1); }
const SX = 92, SW = 896;   // la pantalla del celular
function marco(x, fondo, titulo, sub, cuerpo = "#f3f1e6", e = 1, dy = 0) {
  x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = fondo; x.fillRect(0, 0, 1080, 1920); x.setTransform(e, 0, 0, e, 540 * (1 - e), 960 * (1 - e) + dy);
  x.fillStyle = "rgba(5,10,20,0.4)"; rr(x, 80, 178, 956, 1600, 100); x.fillStyle = "#0b1220"; rr(x, 60, 150, 960, 1600, 100); x.strokeStyle = "#7f97bd"; x.lineWidth = 6; x.beginPath(); x.roundRect(63, 153, 954, 1594, 97); x.stroke();
  x.save(); x.beginPath(); x.roundRect(SX, 182, SW, 1536, 72); x.clip(); x.fillStyle = cuerpo; x.fillRect(SX, 182, SW, 1536); x.fillStyle = "#16243d"; x.fillRect(SX, 182, SW, 290); x.fillStyle = "#5ce611"; x.fillRect(SX, 472, SW, 12); x.restore();
  x.fillStyle = "#0b1220"; rr(x, 430, 198, 220, 40, 20);
  txt(x, titulo, 140, 318, 900, 86, "#efeee5"); txt(x, sub, 140, 414, 800, 62, "#5ce611"); x.fillStyle = "#b4b2a3"; rr(x, 400, 1682, 280, 14, 7);
}
const FCEL = "#33506e";
const boton = (x, y, H, s, on, px = 72) => { x.fillStyle = on ? "#5ce611" : "#ffffff"; rr(x, 126, y, 828, H, 38); x.strokeStyle = on ? "#0b1220" : "#3fa60a"; x.lineWidth = on ? 10 : 6; x.beginPath(); x.roundRect(126, y, 828, H, 38); x.stroke(); txt(x, s, 540, y + H / 2 + 5, 900, px, "#0b1220", "center"); };
// 1 · el chat: la pregunta. u = cuánto entró el globo, b = los botones, on = tocó "Llego tarde", p = el toque
function dibujarPregunta(u, b, on, p) {
  const k = `p|${u.toFixed(2)}|${b.toFixed(2)}|${on}|${p}`; if (yaDib(pantT, k)) return; const { x } = pantT.userData; pantT.needsUpdate = true; marco(x, FCEL, "Lorena Estética", "en línea", "#dfe3d4");
  if (u > 0.01) { const e = 0.86 + 0.14 * u; x.save(); x.translate(126, 1100); x.scale(e, e); x.translate(-126, -1100); x.globalAlpha = Math.min(1, u * 1.6);
    x.fillStyle = "rgba(5,10,20,0.18)"; rr(x, 134, 552, 828, 562, 44); x.fillStyle = "#ffffff"; rr(x, 126, 540, 828, 562, 44);
    txt(x, "Hola, Carolina.", 164, 620, 800, 66, "#16243d"); txt(x, "Tu turno es a las 15:00.", 164, 712, 700, 62, "#16243d");
    txt(x, "¿Llegás", 164, 852, 900, 124); txt(x, "en hora?", 164, 984, 900, 124); txt(x, "14:30", 916, 1056, 700, 44, "#8f8d80", "right"); x.restore(); }
  if (b > 0.01) { x.save(); x.globalAlpha = Math.min(1, b * 1.4); x.translate(0, 50 * (1 - b)); boton(x, 1140, 154, "Llego en hora", false); boton(x, 1312, 154, "Llego tarde", on); boton(x, 1484, 154, "Hoy no puedo", false); x.restore(); }
  pulsoV(x, 846, 1389, p, 2.2);
}
// 2 · la hora
function dibujarHora(u, on, p) {
  const k = `h|${u.toFixed(2)}|${on}|${p}`; if (yaDib(pantT, k)) return; const { x } = pantT.userData; pantT.needsUpdate = true; marco(x, FCEL, "Lorena Estética", "Martes 12", "#dfe3d4");
  txt(x, "¿A qué hora", 140, 612, 900, 104); txt(x, "llegás?", 140, 730, 900, 104);
  ["15:10", "15:25", "15:40"].forEach((h, i) => { const v = cl(u * 2.2 - i * 0.5), y = 840 + i * 252; if (v <= 0) return; x.save(); x.globalAlpha = v; x.translate(0, 40 * (1 - v)); boton(x, y, 222, h, i === 1 && on, 150); x.restore(); });
  pulsoV(x, 850, 1203, p, 2.4);
}
// 3 · lo que entra a esa hora. ok = la confirmación
function dibujarEntra(u, on, p, ok) {
  const k = `e|${u.toFixed(2)}|${on}|${p}|${ok.toFixed(2)}`; if (yaDib(pantT, k)) return; const { x } = pantT.userData; pantT.needsUpdate = true; marco(x, FCEL, "Lorena Estética", "Martes 12", "#dfe3d4");
  txt(x, "A esa hora entra:", 140, 580, 900, 86);
  const fila = (y, H, v, sel, f) => { if (v <= 0) return; x.save(); x.globalAlpha = Math.min(1, v * 1.4); x.translate(0, 50 * (1 - v)); x.fillStyle = "#ffffff"; rr(x, 126, y, 828, H, 38); x.strokeStyle = sel ? "#5ce611" : "#9aa9bf"; x.lineWidth = sel ? 16 : 6; x.beginPath(); x.roundRect(126, y, 828, H, 38); x.stroke(); f(); x.restore(); };
  fila(650, 330, cl(u * 2), on, () => { txt(x, "Limpieza exprés", 164, 734, 900, 84); txt(x, "30 min", 164, 876, 900, 84, "#2f7d08"); txt(x, "$ 1.000", 916, 876, 900, 84, "#0b1220", "right"); });
  fila(1008, 350, cl(u * 2 - 0.8), false, () => { txt(x, "Completa · 1 h", 164, 1086, 800, 72, "#16243d"); txt(x, "Jueves 14, 16:00", 164, 1186, 800, 66, "#4a586e"); txt(x, "$ 1.800", 164, 1288, 900, 84, "#4a586e"); });
  pulsoV(x, 540, 876, p, 2.4);
  if (ok > 0.01) { const e = 0.8 + 0.2 * ok; x.save(); x.globalAlpha = Math.min(1, ok * 1.6); x.translate(540, 1520); x.scale(e, e); x.translate(-540, -1520); x.fillStyle = "#5ce611"; rr(x, 126, 1392, 828, 266, 44); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(126, 1392, 828, 266, 44); x.stroke(); txt(x, "Te esperamos", 172, 1462, 800, 74); txt(x, "15:25", 172, 1572, 900, 146); tilde(x, 820, 1530, 140, "#0b1220", 40); x.restore(); }
}
// 4 · la tarde en la tablet: la misma función para la de la mano y para el inserto. us = cuánto entró cada tilde; c = el cambio de hora
const DIA = [["15:25", "Carolina", "Exprés, 30 min"], ["16:00", "María Noel", "igual"], ["16:20", "Mario", "igual"], ["16:40", "María del Carmen", "igual"], ["19:00", "Último turno", ""]];
function filasDia(x, X, Y, W, H, us, c, gap = 18) {
  DIA.forEach(([h, n, d], i) => {
    const y = Y + i * (H + gap), u = us[i], prim = i === 0, v = prim && c > 0.5; x.fillStyle = v ? "#5ce611" : "#ffffff"; rr(x, X, y, W, H, 32); x.fillStyle = v ? "#0b1220" : "#16243d"; rr(x, X, y, 262, H, 32);
    if (prim && c > 0.5) { txt(x, "15:00", X + 131, y + H * 0.24, 800, 50, "#c9ccd2", "center"); x.strokeStyle = "#f08476"; x.lineWidth = 9; x.lineCap = "round"; x.beginPath(); x.moveTo(X + 56, y + H * 0.25); x.lineTo(X + 206, y + H * 0.22); x.stroke(); const e = 0.7 + 0.3 * bk(cl(c * 2 - 1)); x.save(); x.translate(X + 131, y + H * 0.66); x.scale(e, e); txt(x, h, 0, 0, 900, 84, "#5ce611", "center"); x.restore(); }
    else txt(x, prim ? "15:00" : h, X + 131, y + H / 2 + 4, 900, 80, "#efeee5", "center");
    const s2 = prim ? (v ? d : "Limpieza, 1 h") : d, an = W - 262 - 172; txtA(x, n, X + 288, y + (s2 ? H * 0.33 : H * 0.52), 900, 76, an); if (s2 && (prim || u > 0.02)) txt(x, s2, X + 288, y + H * 0.72, 700, 58, v ? "#0b1220" : "#4a586e"); if (u > 0.02) { const r = 46 * bk(u); if (v) { x.save(); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(X + W - 74, y + H / 2, r, 0, 7); x.fill(); tilde(x, X + W - 72, y + H / 2 + 2, r, "#5ce611", r * 0.26); x.restore(); } else tick(x, X + W - 74, y + H / 2, r); }
  });
}
{ const { x } = agendaT.userData; x.fillStyle = "#e6e4d8"; x.fillRect(0, 0, 960, 1200); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 170); x.fillStyle = "#5ce611"; x.fillRect(0, 170, 960, 12); txt(x, "Martes 12", 40, 90, 900, 104, "#efeee5"); filasDia(x, 28, 206, 904, 180, [1, 1, 1, 1, 1], 1); agendaT.needsUpdate = true; }
function dibujarDia(us, c) {
  const k = `d|${us.map((u) => u.toFixed(2))}|${c.toFixed(2)}`; if (yaDib(pantT, k)) return; const { x } = pantT.userData; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = "#4d6b55"; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = "rgba(5,10,20,0.4)"; rr(x, 34, 184, 1040, 1232, 70); x.fillStyle = "#0b1220"; rr(x, 18, 160, 1044, 1232, 70); x.save(); x.beginPath(); x.roundRect(46, 188, 988, 1176, 48); x.clip(); x.fillStyle = "#e6e4d8"; x.fillRect(46, 188, 988, 1176); x.fillStyle = "#16243d"; x.fillRect(46, 188, 988, 180); x.fillStyle = "#5ce611"; x.fillRect(46, 368, 988, 12); x.restore();
  txt(x, "Martes 12", 96, 284, 900, 112, "#efeee5"); filasDia(x, 68, 402, 944, 172, us, c, 18); pantT.needsUpdate = true;
}
