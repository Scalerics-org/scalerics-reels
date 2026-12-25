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
const FCEL = "#3b5a8c";
// Q1c · 1: los horarios. p = el toque en 16:00, on = elegido
function dibujarHoras(p, on, e) {
  const k = `h|${p}|${on}|${e.toFixed(3)}`; if (yaDib(pantT, k)) return; const { x } = pantT.userData; pantT.needsUpdate = true; marco(x, FCEL, "Lorena Estética", "Miércoles 13", undefined, e);
  txt(x, "Elegí tu hora", 140, 566, 800, 66, "#4a586e");
  [["15:00", "Ocupado"], ["16:00", "Libre"], ["17:00", "Libre"], ["18:00", "Libre"]].forEach(([h, s], i) => {
    const y = 630 + i * 216, sel = i === 1 && on; x.fillStyle = i === 0 ? "#dcd9cb" : sel ? "#5ce611" : "#ffffff"; rr(x, 126, y, 828, 190, 38); if (i) { x.strokeStyle = sel ? "#0b1220" : "#b9c3d3"; x.lineWidth = 7; x.beginPath(); x.roundRect(126, y, 828, 190, 38); x.stroke(); }
    txt(x, h, 176, y + 98, 900, 118, i ? "#0b1220" : "#8f8d80"); txt(x, s, 912, y + 100, 800, 60, i ? (sel ? "#0b1220" : "#2f7d08") : "#8f8d80", "right");
    if (!i) { x.strokeStyle = "#8f8d80"; x.lineWidth = 11; x.beginPath(); x.moveTo(164, y + 100); x.lineTo(520, y + 100); x.stroke(); }
  });
  pulsoV(x, 640, 941, p, 2.2);
}
// Q1c · 2: el nombre. n = cuántas letras, falta = 0..1 el aviso rojo, ok = tilde, serv = la fila del tratamiento, p = toque en Reservar
const NOMBRE = "María Noel Techera";
function dibujarNombre(n, falta, ok, serv, p, ps) {
  const k = `n|${n}|${falta.toFixed(2)}|${ok}|${serv.toFixed(2)}|${p}|${ps}`; if (yaDib(pantT, k)) return; const { x } = pantT.userData; pantT.needsUpdate = true; marco(x, FCEL, "Lorena Estética", "Miércoles 13 · 16:00");
  const rojo = falta > 0.01; txt(x, "Nombre y apellido", 136, 580, 800, 72, "#16243d");
  x.fillStyle = "#ffffff"; rr(x, 126, 640, 828, 184, 34); x.strokeStyle = rojo ? "#c7655b" : ok ? "#5ce611" : "#7f97bd"; x.lineWidth = rojo || ok ? 13 : 7; x.beginPath(); x.roundRect(126, 640, 828, 184, 34); x.stroke();
  const s = NOMBRE.slice(0, n), px = n > 7 ? 70 : 104; x.font = F(900, px); txt(x, s, 164, 736, 900, px); if (!ok) { x.font = F(900, px); x.fillStyle = "#3fa60a"; x.fillRect(176 + x.measureText(s).width, 680, 8, 104); }
  if (ok) tick(x, 904, 640, 46);
  if (rojo) { const h = 118; x.save(); x.globalAlpha = Math.min(1, falta * 1.5); x.fillStyle = "#c7655b"; rr(x, 126, 850 - 14 * (1 - falta), 828, h, 30); txt(x, "Falta el apellido", 540, 912 - 14 * (1 - falta), 900, 88, "#ffffff", "center"); x.restore(); }
  if (serv > 0.01) { x.save(); x.globalAlpha = serv; x.translate(0, 40 * (1 - serv)); x.fillStyle = "#ffffff"; rr(x, 126, 1010, 828, 250, 34); txt(x, "Depilación de piernas", 164, 1092, 900, 66); txt(x, "45 min", 164, 1188, 800, 74, "#2f7d08"); tick(x, 880, 1184, 42); x.restore(); pulsoV(x, 880, 1184, ps, 1.6); }
  x.fillStyle = ok ? "#5ce611" : "#cfccbd"; rr(x, 126, 1330, 828, 190, 95); txt(x, "Reservar", 540, 1430, 900, 104, ok ? "#0b1220" : "#8f8d80", "center"); pulsoV(x, 540, 1425, p, 2.2);
}
// Q1c · 3: la confirmación en el chat (genérico). u = cuánto entró el globo
function dibujarConfirma(u, t2) {
  const k = `c|${u.toFixed(2)}|${t2}`; if (yaDib(pantT, k)) return; const { x } = pantT.userData; pantT.needsUpdate = true; marco(x, FCEL, "Lorena Estética", "en línea", "#dfe3d4");
  const e = 0.86 + 0.14 * u; x.save(); x.translate(126, 1290); x.scale(e, e); x.translate(-126, -1290); x.globalAlpha = Math.min(1, u * 1.6);
  x.fillStyle = "rgba(5,10,20,0.18)"; rr(x, 134, 572, 828, 726, 44); x.fillStyle = "#ffffff"; rr(x, 126, 560, 828, 726, 44);
  x.fillStyle = "#5ce611"; rr(x, 126, 560, 828, 170, 44); x.fillRect(126, 680, 828, 50); txt(x, "Reserva confirmada", 160, 646, 900, 62); tilde(x, 896, 644, 56, "#0b1220", 17);
  txtA(x, "María Noel Techera", 164, 818, 900, 78, 760); txt(x, "Miércoles 13", 164, 922, 800, 68, "#4a586e"); txt(x, "16:00", 164, 1040, 900, 132); txt(x, "Depilación de piernas", 164, 1158, 800, 62, "#4a586e"); txt(x, "45 min", 164, 1234, 800, 62, "#4a586e");
  txt(x, "21:11", 916, 1240, 700, 44, "#8f8d80", "right"); x.restore();
}
// ---- la agenda del miércoles en la tablet: la misma función para la que Lorena tiene en la mano y para el inserto ----
const DIA = [["15:00", "Mario Cabrera", "Limpieza facial", "1 h"], ["16:00", "María Noel Techera", "Depilación de piernas", "45 min"], ["17:00", "María José Píriz", "Limpieza facial", "1 h"], ["18:00", "María del Carmen Olivera", "Depilación de piernas", "45 min"]];
const DIA_B = [...DIA.slice(0, 3), ["18:00", "María del Carmen Olivera", "Depilación y mascarilla", "1 h 15"]];   // después de que ella agregó la mascarilla
function filasDia(x, X, Y, W, H, us, marca = 0, D = DIA) {
  D.forEach(([h, n, s, d], i) => {
    const u = us[i]; if (u <= 0) return; const y = Y + i * (H + 20); x.save(); x.globalAlpha = Math.min(1, u * 1.5); x.translate((1 - eo(u)) * 160, 0);
    x.fillStyle = i === marca ? "#5ce611" : "#ffffff"; rr(x, X, y, W, H, 34); x.fillStyle = i === marca ? "#0b1220" : "#16243d"; rr(x, X, y, 226, H, 34); txt(x, h, X + 113, y + H / 2 + 4, 900, 66, i === marca ? "#5ce611" : "#efeee5", "center");
    txtA(x, n, X + 256, y + H * 0.33, 900, 78, W - 284); const sp = ajustar(x, `${s} · ${d}`, 700, 52, W - 284); txt(x, `${s} · ${d}`, X + 256, y + H * 0.72, 700, sp, i === marca ? "#0b1220" : "#4a586e"); x.restore();
  });
}
function dibujarAgendaTab(b) { if (yaDib(agendaT, b)) return; const { x } = agendaT.userData; x.fillStyle = "#e6e4d8"; x.fillRect(0, 0, 960, 1200); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 190); x.fillStyle = "#5ce611"; x.fillRect(0, 190, 960, 12); txt(x, "Miércoles 13", 40, 100, 900, 104, "#efeee5"); filasDia(x, 28, 232, 904, 218, [1, 1, 1, 1], b ? 3 : 0, b ? DIA_B : DIA); agendaT.needsUpdate = true; }
dibujarAgendaTab(false);
function dibujarDia(us) {
  const k = `d|${us.map((u) => u.toFixed(2))}`; if (yaDib(pantT, k)) return; const { x } = pantT.userData; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = "#1f3254"; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = "rgba(5,10,20,0.45)"; rr(x, 34, 184, 1040, 1190, 70); x.fillStyle = "#0b1220"; rr(x, 18, 160, 1044, 1190, 70); x.save(); x.beginPath(); x.roundRect(46, 188, 988, 1134, 48); x.clip(); x.fillStyle = "#e6e4d8"; x.fillRect(46, 188, 988, 1134); x.fillStyle = "#16243d"; x.fillRect(46, 188, 988, 196); x.fillStyle = "#5ce611"; x.fillRect(46, 384, 988, 12); x.restore();
  txt(x, "Miércoles 13", 96, 292, 900, 112, "#efeee5"); x.save(); x.beginPath(); x.rect(46, 396, 988, 926); x.clip(); filasDia(x, 72, 418, 936, 204, us); x.restore(); pantT.needsUpdate = true;
}
// Q4i · el celular de María del Carmen: lo que reservó y lo que agregó ella
function dibujarAgrega(u, p) {
  const k = `a|${u.toFixed(2)}|${p}`; if (yaDib(pantT, k)) return; const { x } = pantT.userData; pantT.needsUpdate = true; marco(x, "#365f28", "Tu reserva", "Miércoles 13 · 18:00");
  const fila = (y, a, b, on, H = 270) => { x.fillStyle = on ? "#ffffff" : "#e9e7da"; rr(x, 126, y, 828, H, 38); x.strokeStyle = on ? "#5ce611" : "#b9c3d3"; x.lineWidth = on ? 12 : 7; x.beginPath(); x.roundRect(126, y, 828, H, 38); x.stroke(); txtA(x, a, 166, y + 88, 900, 80, 750); txt(x, b, 166, y + 192, 900, 92, "#2f7d08"); };
  fila(560, "Depilación de piernas", "$ 1.400", true); tick(x, 866, 746, 50);
  txt(x, "¿Agregás algo?", 136, 922, 900, 88, "#16243d");
  fila(1000, "Mascarilla", "$ 600", u > 0.02, 290); if (u > 0.02) tick(x, 860, 1150, 62 * bk(u)); else { x.strokeStyle = "#7f97bd"; x.lineWidth = 10; x.beginPath(); x.arc(860, 1150, 54, 0, 7); x.stroke(); }
  pulsoV(x, 860, 1150, p, 2);
}
