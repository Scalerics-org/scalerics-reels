
// =====================================================================================================
// LAS PANTALLAS (canvas, Lexend): la cuota que se paga sola, el aviso de 10 días con el mensaje listo, el chat de Nacho,
// la asistencia registrada, el panel "Dejaron de venir" y la ficha del socio. Chat genérico (crema y navy, sin el verde ni
// el logo de WhatsApp)
// =====================================================================================================
const CW = 740, CH = 1290;
const pill = (x, X, Y, w, h, color, txt, tinta, px) => { x.fillStyle = color; rr(x, X, Y, w, h, h / 2); x.fillStyle = tinta; x.font = F(900, px); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, X + w / 2, Y + h / 2 + 2); };
const MENSAJE = ["Nacho, te extrañamos", "en la de las 19.", "¿Te guardo la bici", "el martes?"];
// P2 · la pantalla de bloqueo con la notificación de la cuota (el ✓ en crema: es parte del problema). 600 x 640
const QW = 600, QH = 640;
function dibujarCuota(x, W, H, { mes, k = 1 }) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 86); x.fillText("1 de " + mes, W / 2, 96);
  x.fillStyle = "#8a93a3"; x.font = F(700, 42); x.fillText("09:00", W / 2, 176);
  const y = 232 + (1 - k) * 60; x.globalAlpha = Math.min(1, 0.2 + k);
  x.fillStyle = "#0b1220"; x.strokeStyle = "#efeee5"; x.lineWidth = 6; x.beginPath(); x.roundRect(22, y, W - 44, 372, 36); x.fill(); x.stroke();
  x.fillStyle = "#efeee5"; rr(x, 50, y + 30, 64, 64, 16); x.fillStyle = "#0b1220"; x.font = F(900, 34); x.fillText("EM", 82, y + 64);
  x.textAlign = "left"; x.fillStyle = "#b9c3d3"; x.font = F(800, 42); x.fillText("Estudio Mauro", 134, y + 64);
  x.fillStyle = "#efeee5"; x.font = F(900, 58); x.fillText("Cuota de " + mes, 50, y + 152);
  x.font = F(900, 74); x.fillText("$ 1.900", 50, y + 236);
  x.font = F(800, 44); x.fillText("Pagada", 50, y + 318); tilde(x, 50 + x.measureText("Pagada").width + 40, y + 318, 40, "#efeee5", 10);
  x.fillStyle = "#b9c3d3"; x.font = F(700, 38); x.textAlign = "right"; x.fillText("débito automático", W - 50, y + 320);
  x.globalAlpha = 1;
}
// Q1c · el celular de Mauro: "Dejaron de venir": Nacho · 10 días sin venir, el mensaje listo y el botón
function dibujarAviso(x, W, H, { pulsa = 0, ok = 0 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 176); x.fillStyle = "#5ce611"; x.fillRect(0, 176, W, 8);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 56); x.fillText("Dejaron de venir", 40, 70); x.fillStyle = "#b9c3d3"; x.font = F(700, 38); x.fillText("Estudio Mauro", 42, 130);
  // la tarjeta del socio
  x.fillStyle = "#16243d"; rr(x, 26, 214, W - 52, 330, 34);
  avatar(x, AVATAR.nacho, 112, 300, 58);
  x.fillStyle = "#efeee5"; x.font = F(900, 70); x.fillText("Nacho", 196, 300);
  pill(x, 50, 384, W - 100, 86, "#efeee5", "10 días sin venir", "#0b1220", 54);
  x.textAlign = "left"; x.fillStyle = "#b9c3d3"; x.font = F(700, 37); x.fillText("Última clase: 4 de marzo · Spinning 19:00", 50, 508);
  // el mensaje listo
  x.fillStyle = "#3a4256"; x.font = F(800, 42); x.fillText("Mensaje listo:", 40, 600);
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(26, 640, W - 52, 360, 30); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.font = F(800, 52); MENSAJE.forEach((l, i) => x.fillText(l, 56, 706 + i * 76));
  // el botón
  const by = 1040; x.fillStyle = pulsa && !ok ? "#3fa60a" : "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.beginPath(); x.roundRect(26, by, W - 52, 150, 75); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 60);
  if (ok) { x.fillText("Enviado", W / 2 - 34, by + 78); tilde(x, W / 2 + 130, by + 78, 54, "#0b1220", 13); } else x.fillText("Enviar por WhatsApp", W / 2, by + 78);
}
// los chats
function cabecera(x, W, cv, nombre, sub) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 176); x.fillStyle = "#5ce611"; x.fillRect(0, 176, W, 8);
  x.strokeStyle = "#efeee5"; x.lineWidth = 9; x.lineCap = "round"; x.beginPath(); x.moveTo(52, 70); x.lineTo(30, 92); x.lineTo(52, 114); x.stroke();
  avatar(x, cv, 124, 92, 54);
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; ajustar(x, nombre, 800, 52, W - 230); x.fillText(nombre, 196, 70);
  x.fillStyle = "#b9c3d3"; x.font = F(700, 38); x.fillText(sub, 198, 126);
}
function burbujaTxt(x, Y, lineas, { px = 46, hora = "", yo = false, verde = false, tildes = 0 } = {}) {
  x.font = F(800, px); const w = Math.min(CW - 60, Math.max(...lineas.map((l) => x.measureText(l).width), 200) + 80), h = 34 + lineas.length * px * 1.26 + 44;
  const X = yo ? CW - 26 - w : 26;
  x.fillStyle = yo ? (verde ? "#cfeebc" : "#dfe6f1") : "#ffffff"; x.strokeStyle = verde ? "#3fa60a" : "#16243d"; x.lineWidth = verde ? 7 : 5; x.beginPath(); x.roundRect(X, Y, w, h, yo ? [34, 8, 34, 34] : [8, 34, 34, 34]); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; lineas.forEach((l, i) => x.fillText(l, X + 30, Y + 22 + px * 0.62 + i * px * 1.26));
  x.fillStyle = "#6b7080"; x.font = F(700, 36); x.textAlign = "right"; x.fillText(hora, X + w - 24 - (tildes ? 70 : 0), Y + h - 26);
  if (tildes) { tilde(x, X + w - 62, Y + h - 28, 26, "#1f3254", 6); tilde(x, X + w - 42, Y + h - 28, 26, "#1f3254", 6); }
  return h;
}
// Q2c · el celular de Nacho: el mensaje de Mauro, entero; Nacho escribe "Dale. El martes." y lo manda
const RESP = "Dale. El martes.";
function dibujarChatNacho(x, W, H, { n = 0, enviado = 0 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  let Y = 214;
  x.fillStyle = "#d9d7c9"; rr(x, W / 2 - 100, Y, 200, 60, 30); x.fillStyle = "#16243d"; x.font = F(800, 36); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("HOY", W / 2, Y + 31); Y += 92;
  Y += burbujaTxt(x, Y, MENSAJE, { px: 56, hora: "20:14" }) + 34;
  if (enviado) burbujaTxt(x, Y, [RESP], { px: 60, yo: true, verde: true, hora: "20:15", tildes: 1 });
  // la barra de escribir
  const by = H - 150; x.fillStyle = "#d9d7c9"; x.fillRect(0, by - 24, W, 174);
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(22, by, W - 170, 104, 52); x.fill(); x.stroke();
  x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.arc(W - 78, by + 52, 52, 0, 7); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.beginPath(); x.moveTo(W - 98, by + 26); x.lineTo(W - 46, by + 52); x.lineTo(W - 98, by + 78); x.lineTo(W - 88, by + 52); x.closePath(); x.fill();
  x.textAlign = "left"; x.font = F(800, 52);
  if (!enviado) { const s = RESP.slice(0, n); x.fillStyle = "#0b1220"; x.fillText(s, 56, by + 54); x.fillRect(58 + x.measureText(s).width, by + 26, 5, 54); } else { x.fillStyle = "#8a93a3"; x.fillText("Mensaje", 56, by + 54); }
  cabecera(x, W, AVATAR.mauro, "Mauro · Estudio Mauro", "en línea");
}
// Q3c · el celular de Nacho sobre el QR: "Asistencia registrada ✓"
function dibujarAsistencia(x, W, H, { k = 1 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 176); x.fillStyle = "#5ce611"; x.fillRect(0, 176, W, 8);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 56); x.fillText("Estudio Mauro", 40, 92);
  const cy = 440, r = 150 * (0.6 + 0.4 * k);
  x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.beginPath(); x.arc(W / 2, cy, r, 0, 7); x.fill(); x.stroke();
  tilde(x, W / 2 - 6, cy + 6, r * 0.95, "#0b1220", r * 0.2);
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 78); x.fillText("Asistencia", W / 2, 700); x.fillText("registrada", W / 2, 790);
  x.fillStyle = "#16243d"; rr(x, 40, 880, W - 80, 300, 34);
  avatar(x, AVATAR.nacho, 128, 960, 56);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.font = F(900, 66); x.fillText("Nacho", 210, 960);
  x.font = F(800, 50); x.fillText("Spinning 19:00", 70, 1064); x.fillStyle = "#5ce611"; x.font = F(900, 50); x.fillText("Martes", 70, 1132);
}
// la tablet (1000 x 1300): encabezado común
function enc(x, W, titulo, sub) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 180); x.fillStyle = "#5ce611"; x.fillRect(0, 180, W, 10);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, titulo, 800, 74, W - 80); x.fillText(titulo, 40, 68);
  if (sub) { x.fillStyle = "#b9c3d3"; x.font = F(700, 44); x.fillText(sub, 42, 138); }
}
// Q4 · el panel "Dejaron de venir": a quién se le avisó y quién volvió
const SOCIOS = [["Nacho", "avisado", 1], ["Nati", "avisada", 1], ["Caro", "avisada", 1], ["Vicky", "avisada", 1], ["Tincho", "avisado", 1], ["Pablo", "avisado", 0]];
function dibujarPanel(x, W, H, { filas = 6, vol = 5 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  enc(x, W, "Dejaron de venir", "Junio · Estudio Mauro");
  SOCIOS.forEach(([n, av, v], i) => {
    const y = 214 + i * 122; if (i >= filas) { x.fillStyle = "#e3e0d2"; rr(x, 36, y, W - 72, 106, 22); return; }
    x.fillStyle = v ? "#ffffff" : "#e3e0d2"; x.strokeStyle = v ? "#3fa60a" : "#b4b2a3"; x.lineWidth = v ? 7 : 5; x.beginPath(); x.roundRect(36, y, W - 72, 106, 22); x.fill(); x.stroke();
    x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = v ? "#0b1220" : "#6b7080"; x.font = F(900, 56); x.fillText(n, 64, y + 55);
    x.fillStyle = "#6b7080"; x.font = F(700, 40); x.fillText(av, 300, y + 57);
    if (v) { x.fillStyle = "#3fa60a"; x.font = F(900, 54); x.textAlign = "right"; x.fillText("Volvió", W - 130, y + 55); tilde(x, W - 92, y + 55, 46, "#3fa60a", 12); }
    else { x.fillStyle = "#6b7080"; x.font = F(800, 44); x.textAlign = "right"; x.fillText("Baja · se mudó", W - 64, y + 56); }
  });
  // los contadores
  const y = 966, w3 = (W - 72 - 40) / 3;
  const cont = (i, titulo, n, fondo, borde, tinta) => { const X = 36 + i * (w3 + 20); x.fillStyle = fondo; x.strokeStyle = borde; x.lineWidth = 8; x.beginPath(); x.roundRect(X, y, w3, 190, 28); x.fill(); x.stroke(); x.fillStyle = tinta; x.textAlign = "center"; x.font = F(800, 42); x.fillText(titulo, X + w3 / 2, y + 48); x.font = F(900, 108); x.fillText(String(n), X + w3 / 2, y + 126); };
  cont(0, "Avisados", Math.min(6, filas), "#ffffff", "#16243d", "#0b1220"); cont(1, "Volvieron", vol, "#5ce611", "#0b1220", "#0b1220"); cont(2, "Bajas", filas >= 6 ? 1 : 0, "#e3e0d2", "#b4b2a3", "#3a4256");
  x.fillStyle = "#16243d"; rr(x, 36, 1176, W - 72, 100, 28);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.font = F(900, 58); x.fillText(plata(vol * 1900), 64, 1228); const wm = x.measureText(plata(vol * 1900)).width; x.fillStyle = "#b9c3d3"; x.font = F(700, 40); x.fillText("por mes que siguen entrando", 64 + wm + 22, 1231);
}
// Q5 · la ficha del socio: Nacho · Junio: 9 clases · Última clase: hoy ✓ · la barra de asistencia de 4 semanas
function dibujarFicha(x, W, H) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  enc(x, W, "Ficha del socio", "Estudio Mauro");
  x.fillStyle = "#16243d"; rr(x, 36, 220, W - 72, 300, 34);
  avatar(x, AVATAR.nacho, 180, 370, 104);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 120); x.fillText("Nacho", 320, 345); x.fillStyle = "#b9c3d3"; x.font = F(700, 48); x.fillText("Spinning 19:00", 324, 448);
  x.fillStyle = "#cfeebc"; x.strokeStyle = "#3fa60a"; x.lineWidth = 10; x.beginPath(); x.roundRect(36, 552, W - 72, 250, 34); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.font = F(800, 62); x.fillText("Junio:", 72, 640); x.font = F(900, 128); x.fillText("9 clases", 72, 736);
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(36, 834, W - 72, 130, 30); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.font = F(800, 58); x.fillText("Última clase:", 72, 901); const w1 = x.measureText("Última clase: ").width; x.fillStyle = "#3fa60a"; x.font = F(900, 62); x.fillText("hoy", 72 + w1, 901); tilde(x, 72 + w1 + x.measureText("hoy").width + 50, 901, 54, "#3fa60a", 14);
  // la barra de 4 semanas (2, 2, 3, 2 clases)
  x.fillStyle = "#3a4256"; x.font = F(800, 44); x.fillText("Asistencia · últimas 4 semanas", 40, 1024);
  [2, 2, 3, 2].forEach((n, i) => { const X = 36 + i * ((W - 72 - 60) / 4 + 20), w = (W - 72 - 60) / 4; x.fillStyle = "#d9d7c9"; rr(x, X, 1066, w, 190, 22); x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 6; const hh = 50 * n + 20; x.beginPath(); x.roundRect(X + 14, 1066 + 190 - hh - 12, w - 28, hh, 14); x.fill(); x.stroke(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 52); x.fillText(String(n), X + w / 2, 1066 + 190 - hh / 2 - 8); x.textAlign = "left"; });
}
// la tablet 3D en reposo (parte 1 y casi toda la 2): "Estudio Mauro" y la agenda del día
function dibujarReposo(x, W, H) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 150); x.fillText("ESTUDIO", W / 2, 300); x.fillText("MAURO", W / 2, 470);
  x.fillStyle = "#5ce611"; x.fillRect(W / 2 - 300, 590, 600, 24);
  x.fillStyle = "#1f3254"; rr(x, 90, 720, W - 180, 380, 50); x.fillStyle = "#efeee5"; x.font = F(800, 96); x.fillText("Spinning", W / 2, 850); x.fillStyle = "#5ce611"; x.font = F(900, 140); x.fillText("19:00", W / 2, 1000);
}

// ---- los insertos a pantalla (pegados a la cámara): el celular y la tablet, con un fondo plano detrás ----
function crearFondoInserto(g, tipo) {
  const P = (w, h, c, x, y, z, rz = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w / PXK, h / PXK), new THREE.MeshBasicMaterial({ color: c })); m.position.set(x / PXK, y / PXK, z); m.rotation.z = rz; g.add(m); return m; };
  if (tipo === "living") { P(1400, 2400, 0xe6e1cf, 0, 0, -0.06); P(1400, 900, 0x16243d, 0, -820, -0.059); P(1400, 60, 0x1f3254, 0, -360, -0.058); }
  else {   // la recepción: pared navy con la franja crema, el mostrador crema abajo
    P(1400, 2400, 0x0b1220, 0, 0, -0.06); P(2600, 230, 0xefeee5, 0, 350, -0.059, 0.42); P(1400, 26, 0x5ce611, 0, 1000, -0.057);
    P(1400, 820, 0xefeee5, 0, -860, -0.0585); P(1400, 560, 0x1f3254, 0, -1000, -0.058); P(1400, 30, 0x5ce611, 0, -720, -0.0578);
  }
}
function crearCelInserto(IW, IH, cx, cy, marcoR = 30, opc = {}) {
  const tex = lienzo(IW, IH, () => {});
  const g = new THREE.Group();
  const sombra = new THREE.Mesh(rbox((IW + 2 * marcoR) / PXK, (IH + 2 * marcoR) / PXK, 0.01, 80 / PXK, 3), new THREE.MeshBasicMaterial({ color: 0x050a14 })); sombra.position.set((cx - 540 + 18) / PXK, (960 - cy - 22) / PXK, -0.04); g.add(sombra);
  const marco = new THREE.Mesh(rbox((IW + 2 * marcoR) / PXK, (IH + 2 * marcoR) / PXK, 0.01, 80 / PXK, 3), new THREE.MeshBasicMaterial({ color: opc.funda ?? 0x0b1220 })); marco.position.set((cx - 540) / PXK, (960 - cy) / PXK, -0.03); g.add(marco);
  const pan = new THREE.Mesh(new THREE.PlaneGeometry(IW / PXK, IH / PXK), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); pan.position.set((cx - 540) / PXK, (960 - cy) / PXK, -0.02); g.add(pan);
  if (opc.camara) { const cam = new THREE.Mesh(new THREE.CircleGeometry(Math.max(8, marcoR * 0.35) / PXK, 20), new THREE.MeshBasicMaterial({ color: 0x050a14 })); cam.position.set((cx - 540) / PXK, (960 - cy + IH / 2 + marcoR * 0.5) / PXK, -0.019); g.add(cam); }
  return { g, tex, IW, IH };
}
const inserto = (tipo, IW, IH, cx, cy, marcoR, opc) => { const I = { g: new THREE.Group() }; if (tipo) crearFondoInserto(I.g, tipo); I.cel = crearCelInserto(IW, IH, cx, cy, marcoR, opc); I.g.add(I.cel.g); pegarACamara(I.g, camera, 10); I.g.visible = false; return I; };
const TIW = Math.round(TW * 0.94), TIH = Math.round(TH * 0.94);
const INS = {
  Q1c: inserto("recepcion", CW, CH, 540, 990, 34, { camara: true, funda: 0x1f3254 }),    // el aviso en el celular de Mauro
  Q2c: inserto("living", CW, CH, 540, 990, 34, { camara: true, funda: C2.verdeA }),      // el chat en el celular de Nacho
  Q3c: inserto("recepcion", CW, CH, 540, 990, 34, { camara: true, funda: C2.verdeA }),   // la asistencia en el celular de Nacho
  Q4: inserto("recepcion", TIW, TIH, 540, 985, 36, { funda: 0x0b1220 }),                 // el panel en la tablet
  Q5t: inserto("recepcion", TIW, TIH, 540, 985, 36, { funda: 0x0b1220 }),                // la ficha en la tablet
};
// el celular de la cuota (P2): chico, abajo, sin fondo (los lockers siguen detrás)
const CUOTA = inserto(null, QW, QH, 540, 1510, 28, { camara: true, funda: 0x1a1c20 });
const cacheIns = {};
function pintar(clave, I, dibujo, sx = 1, sy = 1) { if (cacheIns[I.cel.tex.uuid] === clave) return; cacheIns[I.cel.tex.uuid] = clave; const x = I.cel.tex.userData.x; x.setTransform(sx, 0, 0, sy, 0, 0); dibujo(x); x.setTransform(1, 0, 0, 1, 0, 0); I.cel.tex.needsUpdate = true; }
const MESES = ["marzo", "abril", "mayo", "junio"];
function dibujarInterfaz(t, pa) {
  const q = (v, n = 6) => Math.round(v * n) / n;
  if (pa === "Q1c") { const e = { pulsa: t >= T.toca - 0.07 ? 1 : 0, ok: t >= T.enviado ? 1 : 0 }; pintar(JSON.stringify(e), INS.Q1c, (x) => dibujarAviso(x, CW, CH, e)); }
  if (pa === "Q2c") { const e = { n: Math.round(sg(t, T.q2c + 0.05, T.manda - 0.05) * RESP.length), enviado: t >= T.manda ? 1 : 0 }; pintar(JSON.stringify(e), INS.Q2c, (x) => dibujarChatNacho(x, CW, CH, e)); }
  if (pa === "Q3c") { const e = { k: q(bk(sg(t, T.q3c, T.q3c + 0.25)), 8) }; pintar(JSON.stringify(e), INS.Q3c, (x) => dibujarAsistencia(x, CW, CH, e)); }
  if (pa === "Q4") { const e = { filas: T.filasP.filter((f) => t >= f).length, vol: T.filasP.slice(0, 5).filter((f) => t >= f + 0.08).length }; pintar(JSON.stringify(e), INS.Q4, (x) => dibujarPanel(x, TW, TH, e), TIW / TW, TIH / TH); }
  if (pa === "Q5t") pintar("ficha", INS.Q5t, (x) => dibujarFicha(x, TW, TH), TIW / TW, TIH / TH);
  if (pa === "P2") { const i = T.mes.filter((m) => t >= m).length - 1; if (i >= 1) { const e = { mes: MESES[i], k: q(eo(sg(t, T.mes[i] + 0.04, T.mes[i] + 0.22)), 8) }; pintar(JSON.stringify(e), CUOTA, (x) => dibujarCuota(x, QW, QH, e)); } }
}
// la tablet 3D del mostrador: en reposo; desde Q5t, la ficha de Nacho
let cTab3 = "";
function ponerTablet3D(t) {
  const e = t >= T.q5t ? "ficha" : "reposo"; if (e === cTab3) return; cTab3 = e;
  const x = tabT.userData.x; x.setTransform(0.5, 0, 0, 0.5, 0, 0); if (e === "ficha") dibujarFicha(x, TW, TH); else dibujarReposo(x, TW, TH); x.setTransform(1, 0, 0, 1, 0, 0); tabT.needsUpdate = true;
}

// =====================================================================================================
// LAS TARJETAS DE ESTE REEL (globos por etapas: "a", "b"… hasta cada CORTE, después la entera)
// =====================================================================================================
const ROJO = { fondo: "#c7655b", borde: C.navy };
// la notificación que le llega a Nacho en el sillón (Q2): remitente + el mensaje entero
function crearNoti(nombre, lineas, px = 54) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px);
  const W = Math.round(Math.max(...lineas.map((l) => med.measureText(l).width)) + px * 1.4 + 20), H = Math.round(lineas.length * px * 1.25 + px * 2.0);
  return crearTarjeta(W, H, (x, w, h) => {
    x.textBaseline = "middle"; x.textAlign = "left";
    avatar(x, AVATAR.mauro, px * 1.0, px * 0.95, px * 0.52);
    x.fillStyle = "#3f5270"; x.font = F(800, px * 0.72); x.fillText(nombre, px * 1.75, px * 0.96);
    x.fillStyle = "#0b1220"; x.font = F(800, px); lineas.forEach((l, i) => x.fillText(l, px * 0.6, px * 1.9 + i * px * 1.25 + px * 0.25));
  });
}
const GL = {
  n1: crearGlobo(["Mauro, vengo a", "darme de [baja.]"], 70),
  m2a: crearGlobo(["¿Baja?"], 78), m2b: crearGlobo(["¿Baja? ¿Vos?"], 78), m2: crearGlobo(["¿Baja? ¿Vos?", "¡Si venís [siempre!]"], 72),
  n3: crearGlobo(["No vengo", "desde [marzo.]"], 72),
  m4: crearGlobo(["¿Y seguiste", "[pagando?]"], 74),
  n5: crearGlobo(["Iba a arrancar", "el [lunes.]"], 74),
  n6a: crearGlobo(["Mirá."], 74), n6: crearGlobo(["Mirá. La [banana]", "no faltó nunca."], 70),
  n8a: crearGlobo(["Dale."], 78), n8: crearGlobo(["Dale. El [martes.]"], 78),
  n9a: crearGlobo(["De la tarde."], 68), n9: crearGlobo(["De la tarde.", "Me paso a la", "de las [siete.]"], 68),
  rot3: crearRotulo([["3 cuotas pagas · 0 clases", "#efeee5", 62]], 62, ROJO),
  rotB: crearRotulo([["6 bajas × $ 1.900 =", "#efeee5", 58], ["$ 11.400 menos por mes", "#efeee5", 66]], 58, ROJO),
  rotA: crearRotulo([["Avisos de que faltaban: 0", "#efeee5", 60]], 60, ROJO),
  rotQ1: crearRotulo([["A los [10 días] sin venir,", null, 58], ["te avisa", null, 58]], 58),
  rotQ1b: crearRotulo([["Con el mensaje listo:", null, 56], ["lo mandás con [un toque]", null, 56]], 56),
  rotQ3: crearRotulo([["La asistencia queda", null, 58], ["[registrada sola]", null, 58]], 58),
  rotQ4: crearRotulo([["Quién dejó de venir", null, 56], ["y quién [volvió]", null, 56]], 56),
  noti: crearNoti("Mauro · Estudio Mauro", MENSAJE, 58),
};
const GUIAS = [crearGuia(), crearGuia()];
