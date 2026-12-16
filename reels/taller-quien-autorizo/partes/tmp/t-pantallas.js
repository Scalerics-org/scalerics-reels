// =====================================================================================================
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir)
// =====================================================================================================
const pantOT = lienzo(600, 1200, () => {}), pantWT = lienzo(600, 1200, () => {});
const celO = crearCelular(pantOT, MARCA.navy3, 0.075, 0.152); scene.add(celO);
const celW = crearCelular(pantWT, 0x3a3f4a, 0.075, 0.152); scene.add(celW);
// el dorso del celular de Walter (se ve boca abajo): la cámara de atrás
{ const cam = caja(0.024, 0.034, 0.006, mat(0x1d2026, 0.4), -0.018, 0.05, -0.009, 0.005); celW.add(cam); const l = mesh(new THREE.CircleGeometry(0.007, 14), mat(0x0b1220, 0.2), -0.018, 0.056, -0.0125); l.rotation.y = Math.PI; celW.add(l); }
// el borde iluminado cuando vibra boca abajo (la luz de la pantalla que se escapa por los costados)
const brilloT = lienzo(256, 400, (x, w, h) => { x.clearRect(0, 0, w, h); x.shadowColor = "rgba(160,225,255,1)"; x.shadowBlur = 40; x.fillStyle = "rgba(190,235,255,1)"; for (let i = 0; i < 3; i++) { x.beginPath(); x.roundRect(48, 48, w - 96, h - 96, 30); x.fill(); } });
const BRILLO = mesh(new THREE.PlaneGeometry(0.13, 0.205), new THREE.MeshBasicMaterial({ map: brilloT, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); BRILLO.castShadow = false; scene.add(BRILLO);
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
// el toque: un anillo navy sin relleno apoyado en el borde derecho del botón; al tocar se abre y se va (de taller-te-transfiero r3)
function pulso(x, cx, cy, u, k = 1) {
  if (u < 0 || u >= 1) return;
  x.save();
  if (u > 0) { x.globalAlpha = 0.45 * (1 - u); x.fillStyle = "#ffffff"; x.beginPath(); x.arc(cx, cy, k * (20 + 26 * u), 0, 7); x.fill(); }
  x.globalAlpha = 1 - u; x.strokeStyle = "#0b1220"; x.lineWidth = 8 * k; x.beginPath(); x.arc(cx, cy, k * (26 + 18 * u), 0, 7); x.stroke();
  x.restore();
}
const pu = (v) => (v < 0 || v > 1 ? -1 : Math.round(v * 12) / 12);
const barraCel = (x, w, hora = "9:40") => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, 56); x.fillStyle = "#efeee5"; x.font = F(700, 36); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText(hora, 24, 30); };
// la FOTO de la pastilla (la que saca Maxi con la tablet): el disco gris, la pinza roja arriba, la pastilla con la chapa en
// el hierro y el círculo verde que la marca
function dibujarFoto(x, X, Y, W, H, marca = 1) {
  x.save(); x.beginPath(); x.roundRect(X, Y, W, H, 22); x.clip();
  x.fillStyle = "#20252f"; x.fillRect(X, Y, W, H);
  const cx = X + W * 0.42, cy = Y + H * 0.98, R = H * 0.86;
  x.fillStyle = "#aeb5bd"; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.fill();
  x.strokeStyle = "#4e545c"; x.lineWidth = Math.max(3, W * 0.008); for (const k of [0.62, 0.75, 0.87]) { x.beginPath(); x.arc(cx, cy, R * k, 0, 7); x.stroke(); }
  x.strokeStyle = "#8a6450"; x.lineWidth = W * 0.02; x.beginPath(); x.arc(cx, cy, R * 0.985, 0, 7); x.stroke();
  x.fillStyle = "#5a616b"; x.beginPath(); x.arc(cx, cy, R * 0.42, 0, 7); x.fill();
  // la pinza (rojo apagado) abrazando el disco arriba a la derecha
  x.save(); x.translate(cx + R * 0.36, cy - R * 0.72); x.rotate(0.45);
  x.fillStyle = "#b5574d"; x.beginPath(); x.roundRect(-W * 0.2, -H * 0.2, W * 0.4, H * 0.3, 18); x.fill();
  x.fillStyle = "#8f4038"; x.fillRect(-W * 0.2, H * 0.02, W * 0.4, H * 0.08);
  // la pastilla: la chapa de acero brillante, sin material, con el filo raspado
  x.fillStyle = "#d9dee4"; x.beginPath(); x.roundRect(-W * 0.17, -H * 0.31, W * 0.34, H * 0.1, 8); x.fill();
  x.fillStyle = "#d28a52"; x.fillRect(-W * 0.12, -H * 0.235, W * 0.24, H * 0.02);
  x.restore();
  if (marca > 0) { x.save(); x.globalAlpha = Math.min(1, marca); x.strokeStyle = "#5ce611"; x.lineWidth = Math.max(8, W * 0.022); x.beginPath(); x.ellipse(cx + R * 0.36 + W * 0.02, cy - R * 0.72 - H * 0.24, W * 0.24 * (0.6 + 0.4 * Math.min(1, marca)), H * 0.15 * (0.6 + 0.4 * Math.min(1, marca)), 0.45, 0, 7); x.stroke(); x.restore(); }
  x.restore();
}
// ---- Óscar llama a Walter (su celular, en la oreja: la pantalla de llamada saliente) ----
function dibujarLlamaO() {
  if (yaDib(pantOT, "llama")) return;
  const { x } = pantOT.userData, w = 600, h = 1200;
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); barraCel(x, w, "9:41");
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 70); x.fillText("Walter", w / 2, 300); x.font = F(700, 40); x.fillText("llamando…", w / 2, 380);
  x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2, 1000, 70, 0, 7); x.fill(); x.textAlign = "left"; pantOT.needsUpdate = true;
}
// ---- Walter · la llamada entrante de "Mecánica Óscar" (P3i): rojo para cortar, verde para atender; el pulso en el rojo ----
const BTN_ROJO = { x: 150, y: 960 };
function dibujarEntrante(cortada, p = -1) {
  if (yaDib(pantWT, `e|${cortada}|${p}`)) return;
  const { x } = pantWT.userData, w = 600, h = 1200;
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); barraCel(x, w, "18:11");
  x.textAlign = "center"; x.textBaseline = "middle";
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2, 300, 92, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 74); x.fillText("MÓ", w / 2, 304);
  x.fillStyle = "#efeee5"; x.font = F(900, 60); x.fillText("Mecánica Óscar", w / 2, 480, w - 40);
  x.font = F(700, 42); x.fillStyle = cortada ? "#c7655b" : "#efeee5"; x.fillText(cortada ? "Llamada rechazada" : "llamando…", w / 2, 556);
  if (!cortada) { x.fillStyle = "#c9ccd2"; x.font = F(700, 38); x.fillText("5 llamadas perdidas", w / 2, 660); }   // (r1) rechazada no suma perdidas
  if (!cortada) {
    x.fillStyle = "#c7655b"; x.beginPath(); x.arc(BTN_ROJO.x, BTN_ROJO.y, 78, 0, 7); x.fill();
    x.strokeStyle = "#efeee5"; x.lineWidth = 14; x.lineCap = "round"; x.beginPath(); x.moveTo(BTN_ROJO.x - 32, BTN_ROJO.y + 8); x.quadraticCurveTo(BTN_ROJO.x, BTN_ROJO.y - 18, BTN_ROJO.x + 32, BTN_ROJO.y + 8); x.stroke();
    x.fillStyle = "#3fa60a"; x.beginPath(); x.arc(w - BTN_ROJO.x, BTN_ROJO.y, 78, 0, 7); x.fill();
    x.strokeStyle = "#efeee5"; x.beginPath(); x.moveTo(w - BTN_ROJO.x - 32, BTN_ROJO.y - 8); x.quadraticCurveTo(w - BTN_ROJO.x, BTN_ROJO.y + 18, w - BTN_ROJO.x + 32, BTN_ROJO.y - 8); x.stroke();
    // (r1) sin anillo: el pulgar 3D toca el rojo
  }
  x.textAlign = "left"; pantWT.needsUpdate = true;
}
// ---- Walter · el chat genérico de "Mecánica Óscar" (no es WhatsApp: sin logo ni su verde) con la foto y dos botones ----
const BTN_APR = 820;
function chatCab(x, w, hora) {
  barraCel(x, w, hora); x.fillStyle = "#16243d"; x.fillRect(0, 56, w, 130);
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(72, 121, 40, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 36); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("MÓ", 72, 123);
  x.textAlign = "left"; x.fillStyle = "#efeee5"; x.font = F(800, 46); x.fillText("Mecánica Óscar", 130, 121);
  x.fillStyle = "#e4e2d6"; x.fillRect(0, 186, w, 1014);
}
function dibujarChat(estado, p = -1) {
  // estado: 0 llegó (botones), 1 Aprobar apretado, 2 "Aprobado ✓"
  if (yaDib(pantWT, `c|${estado}|${p}`)) return;
  const { x } = pantWT.userData, w = 600;
  chatCab(x, w, "10:42");
  x.fillStyle = "#ffffff"; rr(x, 16, 200, w - 32, 560, 26);
  dibujarFoto(x, 30, 214, w - 60, 250, 1);
  x.fillStyle = "#0b1220"; x.textBaseline = "middle"; x.textAlign = "left";
  x.font = F(800, 40); x.fillText("Pastillas delanteras:", 40, 506); x.fillStyle = "#c7655b"; x.fillText("en el hierro.", 40, 556);
  x.fillStyle = "#0b1220"; x.font = F(900, 52); x.fillText("Cambio: $ 9.200", 40, 628);
  x.fillStyle = "#1f3254"; x.font = F(700, 38); x.fillText("Total con lo pedido: $ 16.500", 40, 702, w - 80);
  if (estado < 2) {
    x.fillStyle = estado ? "#3fa60a" : "#5ce611"; rr(x, 28, BTN_APR - 58, w - 56, 116, 58); x.fillStyle = "#0b1220"; x.font = F(900, 60); x.textAlign = "center"; x.fillText("Aprobar", w / 2, BTN_APR + 2);
    x.fillStyle = "#efeee5"; rr(x, 28, 912, w - 56, 104, 52); x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(28, 912, w - 56, 104, 52); x.stroke();
    x.fillStyle = "#16243d"; x.font = F(800, 44); x.fillText("Solo lo pedido", w / 2, 966); x.textAlign = "left";
    pulso(x, w - 100, BTN_APR, p);
  } else {
    x.fillStyle = "#5ce611"; rr(x, 28, 780, w - 56, 200, 30); x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText("Aprobado", 64, 856); tick(x, 64 + x.measureText("Aprobado").width + 48, 856, 34);
    x.font = F(700, 40); x.fillText("10:42 · queda en la orden", 64, 930, w - 110);
  }
  pantWT.needsUpdate = true;
}
// ---- las tablets: la de mano (Maxi saca la foto, Óscar la gira en Q4) y la del atril en el banco (Q3t) ----
const pantTabT = lienzo(900, 1280, () => {});
const tabletO = new THREE.Group(); scene.add(tabletO);
// (r1) el dorso de la tablet: navy con borde crema, la cámara y la etiqueta "MECÁNICA ÓSCAR" (no un rectángulo negro)
const dorsoT = lienzo(470, 660, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.strokeStyle = "#b4b2a3"; x.lineWidth = 14; x.beginPath(); x.roundRect(7, 7, w - 14, h - 14, 34); x.stroke(); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(70, 70, 30, 0, 7); x.fill(); x.fillStyle = "#3a5480"; x.beginPath(); x.arc(70, 70, 14, 0, 7); x.fill(); x.fillStyle = "#5ce611"; rr(x, 60, h / 2 - 60, w - 120, 120, 24); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "MECÁNICA ÓSCAR", 900, 52, w - 160); x.fillText("MECÁNICA ÓSCAR", w / 2, h / 2 + 2); x.textAlign = "left"; });
{ tabletO.add(caja(0.235, 0.33, 0.014, M.navy3, 0, 0, 0, 0.014)); { const d = plano(0.225, 0.32, dorsoT, 0, 0, -0.0075); d.rotation.y = Math.PI; tabletO.add(d); } const p = new THREE.Mesh(new THREE.PlaneGeometry(0.215, 0.31), new THREE.MeshBasicMaterial({ map: pantTabT, toneMapped: false })); p.position.z = 0.0075; tabletO.add(p); tabletO.add(mesh(new THREE.CircleGeometry(0.008, 12), mat(0x1d2026, 0.3), 0.07, 0.135, -0.0075).rotateY(Math.PI)); sombras(tabletO); }
const pantBancoT = lienzo(960, 1280, () => {});
const tabletBanco = crearTablet(pantBancoT, 0.25, 0.35, 0.3); scene.add(tabletBanco);
// la orden 1.640 en la tablet de mano (Q1t): estado 0 lo pedido, la foto que entra (f 0..1), lo encontrado y el botón;
// 1 apretado; 2 "Enviado 9:42 · Esperando aprobación"
function dibujarOrden(estado, f = 1, p = -1, tex = pantTabT) {
  const k = `o|${estado}|${Math.round(f * 10)}|${p}`; if (yaDib(tex, k)) return;
  const { x } = tex.userData, w = tex.userData.c.width, h = 1280;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  cabecera(x, w, 180, "Orden 1.640", "SBC 4127 · Walter");
  x.fillStyle = "#ffffff"; rr(x, 24, 214, w - 48, 120, 24);
  x.fillStyle = "#5d6b80"; x.font = F(700, 40); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText("Pedido: aceite y filtro", 50, 274, w - 300); x.textAlign = "right"; x.fillStyle = "#0b1220"; x.font = F(800, 46); x.fillText("$ 7.300", w - 50, 274); x.textAlign = "left";
  // lo encontrado: recuadro con borde rojo apagado, la foto y los renglones
  x.strokeStyle = "#c7655b"; x.lineWidth = 8; x.fillStyle = "#ffffff"; rr(x, 24, 360, w - 48, 690, 26); x.beginPath(); x.roundRect(24, 360, w - 48, 690, 26); x.stroke();
  x.fillStyle = "#c7655b"; x.font = F(900, 46); x.fillText("Encontrado", 52, 412);
  if (f > 0) { x.save(); x.globalAlpha = Math.min(1, f * 1.5); dibujarFoto(x, 52, 450, w - 104, 330, f); x.restore(); }
  else { x.fillStyle = "#d9d7c9"; rr(x, 52, 450, w - 104, 330, 22); }
  const fila = (y, a, b, px = 46, peso = 800) => { x.fillStyle = "#0b1220"; x.font = F(peso, px); x.textAlign = "left"; x.fillText(a, 52, y); x.textAlign = "right"; x.fillText(b, w - 52, y); x.textAlign = "left"; };
  fila(830, "Pastillas delanteras", "$ 6.800", 44, 700); fila(890, "Mano de obra", "$ 2.400", 44, 700);
  x.fillStyle = "#d9d7c9"; x.fillRect(52, 928, w - 104, 4);
  fila(990, "Total encontrado", "$ 9.200", 54, 900);
  if (estado < 2) { x.fillStyle = estado ? "#3fa60a" : "#5ce611"; rr(x, 40, 1086, w - 80, 150, 75); x.fillStyle = "#0b1220"; x.font = F(900, 64); x.textAlign = "center"; x.fillText("Enviar a Walter", w / 2, 1162); x.textAlign = "left"; pulso(x, w - 120, 1161, p, 1.4); }
  else { x.fillStyle = "#16243d"; rr(x, 40, 1076, w - 80, 170, 30); x.fillStyle = "#efeee5"; x.font = F(900, 54); x.fillText("Enviado 9:42", 74, 1126); x.font = F(800, 46); x.fillStyle = "#5ce611"; x.fillText("Esperando aprobación…", 74, 1194); }   // (r1) más contraste
  tex.needsUpdate = true;
}
// Q1f · la tablet de Maxi como cámara: el visor con la pastilla (u = el obturador)
function dibujarVisor(u) {
  const k = `v|${u > 0 ? 1 : 0}`; if (yaDib(pantTabT, k)) return;
  const { x } = pantTabT.userData, w = 900, h = 1280;
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h);
  dibujarFoto(x, 0, 120, w, 900, 0);
  x.strokeStyle = "#efeee5"; x.lineWidth = 12; const c = (X, Y, sx, sy) => { x.beginPath(); x.moveTo(X, Y + sy * 90); x.lineTo(X, Y); x.lineTo(X + sx * 90, Y); x.stroke(); };
  c(90, 210, 1, 1); c(w - 90, 210, -1, 1); c(90, 930, 1, -1); c(w - 90, 930, -1, -1);
  x.fillStyle = "#efeee5"; x.font = F(800, 46); x.textBaseline = "middle"; x.textAlign = "center"; x.fillText("FOTO · Orden 1.640", w / 2, 60);
  x.beginPath(); x.arc(w - 160, 1110, 70, 0, 7); x.fill(); x.fillStyle = u > 0 ? "#5ce611" : "#0b1220"; x.beginPath(); x.arc(w - 160, 1110, 54, 0, 7); x.fill(); x.textAlign = "left";
  pantTabT.needsUpdate = true;
}
// Q3t: la tablet del atril: "Aprobado por Walter · 10:42 ✓" (u: el verde que entra) y después el panel "Esperando aprobación"
function dibujarAprobadoBanco(u) {
  const k = `a|${Math.round(u * 10)}`; if (yaDib(pantBancoT, k)) return;
  const { x } = pantBancoT.userData, w = 960;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280);
  cabecera(x, w, 200, "Orden 1.640", "SBC 4127 · Walter");
  x.fillStyle = "#ffffff"; rr(x, 26, 240, w - 52, 300, 28); dibujarFoto(x, 50, 262, w - 100, 256, 1);
  x.fillStyle = "#0b1220"; x.font = F(800, 52); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText("Pastillas delanteras", 56, 610); x.textAlign = "right"; x.font = F(900, 58); x.fillText("$ 9.200", w - 56, 610); x.textAlign = "left";
  const s = 0.85 + 0.15 * bk(u);
  x.save(); x.translate(w / 2, 860); x.scale(s, s); x.translate(-w / 2, -860);
  x.fillStyle = u > 0 ? "#5ce611" : "#c9ccd2"; rr(x, 26, 690, w - 52, 340, 34);
  x.fillStyle = "#0b1220"; x.font = F(900, 92); x.fillText(u > 0 ? "Aprobado" : "Esperando…", 66, 790); if (u > 0) tick(x, 66 + x.measureText("Aprobado").width + 70, 790, 50);
  x.font = F(800, 58); x.fillText(u > 0 ? "por Walter · 10:42" : "enviado 9:42", 66, 900);
  x.font = F(700, 46); x.fillStyle = "#1f3254"; x.fillText(u > 0 ? "mar 15/12 · queda en la orden" : "", 66, 980);
  x.restore();
  pantBancoT.needsUpdate = true;
}
// el panel "Esperando aprobación": un renglón por auto, cada uno con su estado y su hora
const PANEL = [["SBC 4127 · Walter", "Pastillas $ 9.200", "Aprobado 10:42", "ok"], ["SAF 2290 · Graciela", "Filtro de aire $ 1.900", "Solo lo pedido 10:20", "cr"], ["SAF 7713 · Sergio", "Correa $ 12.600", "Enviado 10:35", "gris"]];
function dibujarPanel(n) {
  if (yaDib(pantBancoT, `p|${n}`)) return;
  const { x } = pantBancoT.userData, w = 960;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280);
  cabecera(x, w, 170, "Esperando aprobación");
  PANEL.forEach(([a, b, c, tipo], i) => {
    if (i >= n) return;
    const y = 206 + i * 330;
    x.fillStyle = "#ffffff"; rr(x, 24, y, w - 48, 300, 28);
    x.fillStyle = "#0b1220"; x.font = F(900, 60); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText(a, 54, y + 64, w - 108);
    x.fillStyle = "#1f3254"; x.font = F(700, 52); x.fillText(b, 54, y + 136);
    const fondo = tipo === "ok" ? "#5ce611" : tipo === "cr" ? "#e2dfcf" : "#c9ccd2";
    x.font = F(900, 50); const tw = x.measureText(c).width + (tipo === "ok" ? 110 : 60);
    x.fillStyle = fondo; rr(x, 54, y + 180, tw, 92, 46); x.fillStyle = "#0b1220"; x.fillText(c, 84, y + 228); if (tipo === "ok") tick(x, 84 + x.measureText(c).width + 44, y + 226, 28);
  });
  pantBancoT.needsUpdate = true;
}
// Q4i: la orden 1.640 en la tablet de mano, con el registro de la aprobación
function dibujarRegistro() {
  if (yaDib(pantTabT, "reg")) return;
  const { x } = pantTabT.userData, w = 900;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280);
  cabecera(x, w, 180, "Orden 1.640", "SBC 4127 · Walter");
  x.fillStyle = "#ffffff"; rr(x, 24, 214, w - 48, 420, 26); dibujarFoto(x, 48, 236, w - 96, 260, 1);
  x.fillStyle = "#0b1220"; x.font = F(800, 46); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText("Pastillas delanteras", 50, 560); x.textAlign = "right"; x.font = F(900, 50); x.fillText("$ 9.200", w - 50, 560); x.textAlign = "left";
  x.fillStyle = "#5ce611"; rr(x, 24, 670, w - 48, 520, 34);
  x.fillStyle = "#0b1220"; x.font = F(900, 90); x.fillText("Aprobado", 60, 770); tick(x, 60 + x.measureText("Aprobado").width + 66, 770, 46);
  x.font = F(800, 64); x.fillText("por Walter", 60, 880);
  x.font = F(900, 112); x.fillText("10:42", 60, 1010);
  x.font = F(700, 52); x.fillStyle = "#1f3254"; x.fillText("martes 15/12 · con foto", 60, 1120);
  pantTabT.needsUpdate = true;
}
