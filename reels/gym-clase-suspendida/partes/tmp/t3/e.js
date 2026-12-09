
// =====================================================================================================
// LAS PANTALLAS (canvas, Lexend). Chat y grupos genéricos: burbujas crema y navy, sin el verde ni el logo de ninguna app
// =====================================================================================================
const CW = 740, CH = 1290;
const fin = (k) => T[k] + LEN[{ r1b: "r1", m2b: "m2", g5b: "g5" }[k] ?? k];
const avatar = (x, cx, cy, r, letra, fondo = "#5ce611", tinta = "#0b1220") => { x.fillStyle = fondo; x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.stroke(); x.fillStyle = tinta; x.font = F(900, r * 1.1); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(letra, cx, cy + r * 0.06); };
// el encabezado de un chat: flecha, avatar, nombre y subtítulo
function encChat(x, W, nombre, sub, letra = "M", fondoAv = "#5ce611") {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 176); x.fillStyle = "#5ce611"; x.fillRect(0, 176, W, 8);
  x.strokeStyle = "#efeee5"; x.lineWidth = 9; x.lineCap = "round"; x.beginPath(); x.moveTo(52, 70); x.lineTo(30, 92); x.lineTo(52, 114); x.stroke();
  avatar(x, 124, 92, 54, letra, fondoAv);
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; ajustar(x, nombre, 800, 54, W - 230); x.fillText(nombre, 196, 70);
  x.fillStyle = "#b9c3d3"; x.font = F(700, 40); x.fillText(sub, 198, 128);
}
// una burbuja de chat genérica: devuelve el alto. quien: nombre arriba (en grupo), yo: a la derecha
function burbuja(x, Y, lineas, { px = 46, quien = "", colorQuien = "#3a6a1e", yo = false, hora = "", ancho = null } = {}) {
  x.font = F(800, px); const wT = Math.max(...lineas.map((l) => x.measureText(l).width), quien ? (x.font = F(800, 34), x.measureText(quien).width) : 0, 160); x.font = F(800, px);
  const w = Math.min(CW - 70, ancho ?? wT + 70), h = 26 + (quien ? 44 : 0) + lineas.length * px * 1.24 + (hora ? 40 : 10);
  const X = yo ? CW - 24 - w : 24;
  x.fillStyle = yo ? "#dfe6f1" : "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(X, Y, w, h, yo ? [30, 8, 30, 30] : [8, 30, 30, 30]); x.fill(); x.stroke();
  let y = Y + 20; x.textAlign = "left"; x.textBaseline = "middle";
  if (quien) { x.fillStyle = colorQuien; x.font = F(800, 34); x.fillText(quien, X + 26, y + 18); y += 44; }
  x.fillStyle = "#0b1220"; x.font = F(800, px); lineas.forEach((l, i) => x.fillText(l, X + 26, y + px * 0.62 + i * px * 1.24));
  if (hora) { x.fillStyle = "#4a5266"; x.font = F(700, 32); x.textAlign = "right"; x.fillText(hora, X + w - 22, Y + h - 24); }
  return h;
}
// el sticker del perro con la pesa (dibujo propio, navy y crema)
function sticker(x, X, Y, s = 1) {
  x.save(); x.translate(X, Y); x.scale(s, s);
  x.fillStyle = "#c9a26b"; x.strokeStyle = "#0b1220"; x.lineWidth = 8;
  x.beginPath(); x.ellipse(110, 120, 78, 70, 0, 0, 7); x.fill(); x.stroke();                                         // la cabeza
  for (const sx of [-1, 1]) { x.beginPath(); x.ellipse(110 + sx * 70, 80, 26, 46, sx * 0.4, 0, 7); x.fillStyle = "#8a6a44"; x.fill(); x.stroke(); }   // las orejas
  x.fillStyle = "#efeee5"; x.beginPath(); x.ellipse(110, 150, 40, 30, 0, 0, 7); x.fill(); x.stroke();               // el hocico
  x.fillStyle = "#0b1220"; x.beginPath(); x.arc(110, 136, 12, 0, 7); x.fill(); for (const sx of [-1, 1]) { x.beginPath(); x.arc(110 + sx * 30, 104, 9, 0, 7); x.fill(); }
  x.fillStyle = "#16243d"; x.fillRect(0, 196, 220, 16); for (const sx of [0, 1]) { x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(sx ? 180 : -8, 172, 48, 64, 10); x.fill(); x.stroke(); }   // la pesa
  x.restore();
}
// P2 · el grupo SOCIOS (183): el aviso de Mauro y la catarata que lo tapa. n: cuántos mensajes llegaron (fraccionario: scroll)
const FLOOD = [
  { t: ["Buen día"], q: "Marta" }, { t: ["Buen día"], q: "Carlos" }, { stk: 1, q: "Pocho" }, { t: ["Buen día"], q: "Lucía" },
  { t: ["¿Alguien perdió una", "toalla azul?"], q: "Fede" }, { t: ["Buen día"], q: "Rosa" },
  ...["Marta", "Carlos", "Lucía", "Rosa", "Pocho", "Fede", "Ana", "Beto", "Sole", "Raúl", "Majo", "Tito"].map((q) => ({ t: ["¡Feliz cumple, Graciela!"], q })),
];
const AVISO = { yo: 1, t: ["HOY NO HAY SPINNING", "7:00. Romi está enferma."] };
const altoMsg = (m) => (m.stk ? 290 : 26 + (m.yo ? 0 : 44) + m.t.length * 46 * 1.24 + 50);
function dibujarGrupo(x, W, H, { enviado = 1, n = 0, aviso = true, sub = "183 participantes" } = {}) {
  x.fillStyle = "#e4e1d4"; x.fillRect(0, 0, W, H);
  const lista = [...(aviso && enviado ? [AVISO] : []), ...FLOOD.slice(0, Math.ceil(n))];
  const frac = n - Math.floor(n);
  // de abajo para arriba: el último pegado a la barra de escribir (sube con frac)
  let y = H - 150 - 16; const base = n > 0 && frac > 0 ? (1 - eo(frac)) * altoMsg(lista[lista.length - 1]) : 0; y += base;
  for (let i = lista.length - 1; i >= 0 && y > 0; i--) {
    const m = lista[i], h = altoMsg(m); y -= h + 16;
    if (m.stk) { x.fillStyle = "#3a6a1e"; x.font = F(800, 34); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(m.q, 34, y + 20); sticker(x, 40, y + 46, 1.0); }
    else burbuja(x, y, m.t, { quien: m.yo ? "" : m.q, colorQuien: ["#3a6a1e", "#7a3fa0", "#a0522d", "#1f5aa0"][i % 4], yo: !!m.yo, hora: m.yo ? "6:12 ✓" : "6:1" + Math.min(9, 2 + (i % 7)) });
  }
  x.fillStyle = "#ffffff"; x.fillRect(0, H - 150, W, 150); x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(24, H - 124, W - 170, 96, 48); x.stroke();
  x.fillStyle = "#8a93a3"; x.font = F(700, 40); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Escribí un mensaje", 60, H - 76);
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(W - 76, H - 76, 48, 0, 7); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.stroke();
  encChat(x, W, "ESTUDIO MAURO · SOCIOS", sub, "EM", "#efeee5");
}
// P2 · la lista de la clase (reservados) con las tildes a mano: k avisados
const NOMBRES = ["Graciela", "Nacho", "Marta", "Fede", "Lucía", "Carlos", "Rosa", "Ana", "Pocho", "Beto", "Sole", "Raúl", "Majo", "Tito"];
function dibujarLista(x, W, H, { k = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 200); x.fillStyle = "#5ce611"; x.fillRect(0, 200, W, 8);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 62); x.fillText("Spinning 7:00", 36, 72); x.font = F(800, 46); x.fillStyle = "#b9c3d3"; x.fillText("Reservados: 14", 38, 148);
  for (let i = 0; i < 9; i++) {
    const Y = 232 + i * 116, av = i < k;
    x.fillStyle = av ? "#f6e3df" : "#ffffff"; x.strokeStyle = av ? "#c7655b" : "#b4b2a3"; x.lineWidth = av ? 6 : 4; x.beginPath(); x.roundRect(20, Y, W - 40, 100, 22); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.font = F(800, 50); x.textAlign = "left"; x.fillText(NOMBRES[i], 48, Y + 52);
    if (av) { x.fillStyle = "#c7655b"; x.font = F(800, 36); x.textAlign = "right"; x.fillText("avisado", W - 110, Y + 52); tilde(x, W - 66, Y + 52, 40, "#c7655b", 10); }
    else { x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.arc(W - 70, Y + 50, 24, 0, 7); x.stroke(); }
  }
}
// P2 · el chat de Nacho: la foto (un plano de la escena de la puerta, en render target) y "¿Abrís?"
const FOTO = { W: 620, H: 520, y: 250 };
function dibujarChatNacho(x, W, H) {
  x.fillStyle = "#e4e1d4"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(24, FOTO.y - 20, FOTO.W + 40, FOTO.H + 100, [8, 30, 30, 30]); x.fill(); x.stroke();
  x.fillStyle = "#4a5266"; x.font = F(700, 32); x.textAlign = "right"; x.textBaseline = "middle"; x.fillText("6:58", 24 + FOTO.W + 20, FOTO.y + FOTO.H + 46);
  burbuja(x, FOTO.y + FOTO.H + 110, ["¿Abrís?"], { px: 84, hora: "6:58" });
  encChat(x, W, "Nacho", "en línea", "N", "#a9c1d9");
}
// Q1 · la app "Estudio Mauro · Reservas": e = { paso: 0 lista · 1 tocó Suspender (opciones) · 2 tocó Avisar · 3 enviado }
function dibujarApp(x, W, H, { paso = 0, pulsa = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 190); x.fillStyle = "#5ce611"; x.fillRect(0, 190, W, 8);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 60); x.fillText("Estudio Mauro", 36, 70); x.fillStyle = "#b9c3d3"; x.font = F(800, 44); x.fillText("Reservas · Hoy", 38, 142);
  // la tarjeta de la clase
  x.fillStyle = "#ffffff"; x.strokeStyle = paso >= 3 ? "#c7655b" : "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(24, 226, W - 48, 250, 30); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText("Spinning 7:00", 56, 290); x.font = F(800, 44); x.fillStyle = "#3a4256"; x.fillText("Profe: Romi", 58, 360); x.fillText("Reservados: 14", 58, 420);
  if (paso >= 3) { x.fillStyle = "#c7655b"; x.font = F(900, 38); x.textAlign = "right"; x.fillText("SUSPENDIDA", W - 52, 290); x.textAlign = "left"; }
  if (paso === 0) { pill(x, 24, 510, W - 48, 120, pulsa ? "#d9a49d" : "#ffffff", "Suspender clase", "#a8473d", 58, "#c7655b"); return; }
  if (paso <= 2) {
    x.fillStyle = "#0b1220"; x.font = F(900, 52); x.fillText("Ofrecerles:", 40, 548);
    const op = (Y, txt, sub) => { x.fillStyle = "#cfeebc"; x.strokeStyle = "#3fa60a"; x.lineWidth = 6; x.beginPath(); x.roundRect(24, Y, W - 48, 140, 26); x.fill(); x.stroke(); x.fillStyle = "#0b1220"; x.font = F(900, 52); x.fillText(txt, 60, Y + 52); x.font = F(800, 38); x.fillStyle = "#3a4256"; x.fillText(sub, 62, Y + 106); tilde(x, W - 82, Y + 70, 50, "#3fa60a", 12); };
    op(590, "Hoy 19:00", "12 lugares libres"); op(752, "Otro día", "guarda la clase");
    pill(x, 24, 940, W - 48, 150, paso === 2 || pulsa ? "#3fa60a" : "#5ce611", "Avisar a los 14", "#0b1220", 66, "#0b1220");
    return;
  }
  // enviado
  x.fillStyle = "#cfeebc"; x.strokeStyle = "#3fa60a"; x.lineWidth = 8; x.beginPath(); x.roundRect(24, 520, W - 48, 330, 30); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 84); x.fillText("Enviado a 14", W / 2 - 40, 640); tilde(x, W / 2 + 268, 636, 66, "#3fa60a", 16);
  x.font = F(800, 52); x.fillStyle = "#3a4256"; x.fillText("6:11", W / 2, 760);
  x.textAlign = "left"; x.font = F(800, 40); x.fillStyle = "#3a4256"; x.fillText("Cada uno recibe un WhatsApp", 40, 930); x.fillText("con su nombre.", 40, 984);
}
// Q2 · el WhatsApp de Graciela: el mensaje del estudio con dos botones → "Pasarme a las 19" → "Listo ✓ · Spinning 19:00 · bici 2"
function dibujarWaG(x, W, H, { pulsa = 0, ok = 0 } = {}) {
  x.fillStyle = "#e4e1d4"; x.fillRect(0, 0, W, H);
  let Y = 214;
  Y += burbuja(x, Y, ["Hola, Graciela.", "Hoy la clase de las 7 no", "va: Romi está enferma.", "¿Te pasamos a la de", "las 19?"], { px: 50, hora: "6:11" }) + 22;
  if (!ok) {
    pill(x, 24, Y, W - 48, 124, pulsa ? "#3fa60a" : "#5ce611", "Pasarme a las 19", "#0b1220", 58, "#0b1220"); Y += 144;
    pill(x, 24, Y, W - 48, 112, "#ffffff", "Usar otro día", "#3a4256", 52, "#b4b2a3");
  } else {
    Y += burbuja(x, Y, ["Pasarme a las 19"], { px: 52, yo: true, hora: "6:14" }) + 22;
    x.fillStyle = "#ffffff"; x.strokeStyle = "#3fa60a"; x.lineWidth = 8; x.beginPath(); x.roundRect(24, Y, W - 48, 250, [8, 30, 30, 30]); x.fill(); x.stroke();
    x.fillStyle = "#3fa60a"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 72); x.fillText("Listo", 60, Y + 66); tilde(x, 60 + x.measureText("Listo").width + 50, Y + 64, 56, "#3fa60a", 14);
    x.fillStyle = "#0b1220"; x.font = F(900, 54); x.fillText("Spinning 19:00", 60, Y + 140); x.font = F(800, 48); x.fillText("bici 2", 60, Y + 206);
  }
  encChat(x, W, "Estudio Mauro", "Reservas", "EM", "#efeee5");
}
// Q3 · el panel "Clase suspendida" (n: cuántos se pasaron a las 19, filas: cuántas filas se ven)
function dibujarPanel(x, W, H, { filas = 4, n = 12 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 200); x.fillStyle = "#5ce611"; x.fillRect(0, 200, W, 8);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 60); x.fillText("Clase suspendida", 36, 72); x.fillStyle = "#b9c3d3"; x.font = F(800, 42); x.fillText("Spinning martes 7:00", 38, 146);
  const fila = (Y, et, val, verde, tildeOk) => { x.fillStyle = verde ? "#cfeebc" : "#ffffff"; x.strokeStyle = verde ? "#3fa60a" : "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(24, Y, W - 48, 190, 28); x.fill(); x.stroke(); x.fillStyle = "#3a4256"; x.font = F(800, 44); x.textAlign = "left"; x.fillText(et, 56, Y + 54); x.fillStyle = "#0b1220"; x.font = F(900, 84); x.fillText(val, 56, Y + 132); if (tildeOk) { x.font = F(900, 84); tilde(x, 56 + x.measureText(val).width + 56, Y + 128, 60, "#3fa60a", 15); } };
  if (filas >= 1) fila(240, "Avisados", "14/14", true, true);
  if (filas >= 2) fila(450, "Se pasaron a las 19", String(n), true, n >= 12);
  if (filas >= 3) fila(660, "Eligieron otro día", "2", false, false);
  if (filas >= 4) { x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(24, 880, W - 48, 150, 28); x.fill(); x.fillStyle = "#efeee5"; x.font = F(900, 52); x.textAlign = "left"; x.fillText("19:00 · 14/14 · llena", 56, 955); tilde(x, W - 80, 952, 54, "#5ce611", 14); }
}

// =====================================================================================================
// LOS INSERTOS (pegados a la cámara): el celular grande con su pantalla
// =====================================================================================================
function fondoInserto(g, tipo) {
  const P = (w, h, c, x, y, z, rz = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w / PXK, h / PXK), new THREE.MeshBasicMaterial({ color: c })); m.position.set(x / PXK, y / PXK, z); m.rotation.z = rz; g.add(m); return m; };
  if (tipo === "dorm") { P(1400, 2400, 0x16243d, 0, 0, -0.06); P(2600, 200, 0x1f3254, 0, 420, -0.059, 0.42); P(1400, 700, 0x0b1220, 0, -900, -0.0585); }
}
const inserto = (tipo, IW, IH, cx, cy, marcoR, opc) => { const I = { g: new THREE.Group() }; if (tipo) fondoInserto(I.g, tipo); I.cel = crearCelInserto(IW, IH, cx, cy, marcoR, opc); I.g.add(I.cel.g); pegarACamara(I.g, camera, 10); I.g.visible = false; return I; };
const INS = {
  P2: inserto(null, CW, CH, 540, 1090, 34, { camara: true, funda: MARCA.g }),          // el celular de Mauro (montaje)
  Q1i: inserto(null, CW, CH, 540, 1010, 34, { camara: true, funda: MARCA.g }),         // la app de reservas
  Q2i: inserto(null, CW, CH, 540, 1000, 34, { camara: true, funda: 0x8f7fa6 }),        // el WhatsApp de Graciela
  Q3: inserto("dorm", CW, CH, 540, 1010, 34, { camara: true, funda: MARCA.g }),        // el panel
  Q4c: inserto(null, CW, CH, 540, 1120, 34, { camara: true, funda: MARCA.g }),         // el celular del manubrio
};
// la foto de Nacho (P2): un plano de la puerta en un render target, pegado arriba de la pantalla del inserto
const FOTO_RT = new THREE.WebGLRenderTarget(620, 520, { samples: 4 }); FOTO_RT.texture.colorSpace = THREE.SRGBColorSpace;
const FOTO_M = new THREE.Mesh(new THREE.PlaneGeometry(FOTO.W / PXK, FOTO.H / PXK), new THREE.MeshBasicMaterial({ map: FOTO_RT.texture, toneMapped: false }));
{ const ox = 540 - CW / 2 + 44 + FOTO.W / 2, oy = 1090 - CH / 2 + FOTO.y + FOTO.H / 2; FOTO_M.position.set((ox - 540) / PXK, (960 - oy) / PXK, -0.019); INS.P2.cel.g.add(FOTO_M); pegarACamara(FOTO_M, camera, 11); INS.P2.cel.g.add(FOTO_M); }
let fotoLista = false;
function dibujarInterfaz(t, pa) {
  if (pa === "P2") {
    if (t < T.p2l) { const n = t < T.tapan ? 0 : Math.min(FLOOD.length, 1 + (t - T.tapan) * 26), e = { enviado: t >= T.envia ? 1 : 0, n: Math.round(n * 4) / 4 }; pintar("g" + JSON.stringify(e), INS.P2, (x) => dibujarGrupo(x, CW, CH, e)); }
    else if (t < T.p2f) { const e = { k: T.marcas.filter((m) => t >= m).length }; pintar("l" + JSON.stringify(e), INS.P2, (x) => dibujarLista(x, CW, CH, e)); }
    else pintar("f", INS.P2, (x) => dibujarChatNacho(x, CW, CH));
    FOTO_M.visible = t >= T.p2f;
  }
  if (pa === "Q1i") { const e = { paso: t < T.suspende ? 0 : t < T.avisar ? 1 : t < T.enviado ? 2 : 3, pulsa: (t >= T.suspende - 0.08 && t < T.suspende) || (t >= T.avisar - 0.08 && t < T.avisar) ? 1 : 0 }; pintar(JSON.stringify(e), INS.Q1i, (x) => dibujarApp(x, CW, CH, e)); }
  if (pa === "Q2i") { const e = { pulsa: t >= T.tocaG - 0.08 ? 1 : 0, ok: t >= T.listo ? 1 : 0 }; pintar(JSON.stringify(e), INS.Q2i, (x) => dibujarWaG(x, CW, CH, e)); }
  if (pa === "Q3") { const f = T.filas.filter((m) => t >= m).length, n = Math.round(12 * eo(sg(t, T.filas[1], T.filas[1] + 0.6))), e = { filas: f, n }; pintar(JSON.stringify(e), INS.Q3, (x) => dibujarPanel(x, CW, CH, e)); }
  if (pa === "Q4c") pintar("q4c", INS.Q4c, (x) => dibujarGrupo(x, CW, CH, { enviado: 0, aviso: false, n: FLOOD.length, sub: "183 participantes" }));
}

// =====================================================================================================
// LAS TARJETAS DE ESTE REEL: burbujas (por etapas, con CORTE), burbujas del micrófono, rótulos, contadores, chips de grupo
// =====================================================================================================
const ROJO = { fondo: "#c7655b", borde: C.navy };
// el micrófono (iconito navy) a la izquierda de las burbujas de Mauro por la vincha (de gym-cupo)
function microfono(x, cx, cy, s) {
  x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(cx - 14 * s, cy - 40 * s, 28 * s, 50 * s, 14 * s); x.fill();
  x.strokeStyle = "#0b1220"; x.lineWidth = 7 * s; x.lineCap = "round"; x.beginPath(); x.arc(cx, cy - 6 * s, 24 * s, 0.1, Math.PI - 0.1); x.stroke();
  x.beginPath(); x.moveTo(cx, cy + 18 * s); x.lineTo(cx, cy + 36 * s); x.stroke(); x.beginPath(); x.moveTo(cx - 16 * s, cy + 38 * s); x.lineTo(cx + 16 * s, cy + 38 * s); x.stroke();
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, cy - 26 * s, 6 * s, 0, 7); x.fill();
}
function crearGloboMic(lineas, px = 84) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px);
  const limpio = (l) => l.replace(/[[\]]/g, ""), izq = px * 1.15;
  const anchoT = Math.max(...lineas.map((l) => med.measureText(limpio(l)).width + (l.includes("[") ? px * 0.5 : 0)));
  const Wg = Math.round(anchoT + px * 1.1 + izq), H = Math.round(lineas.length * px * 1.22 + px * 0.72);
  return crearTarjeta(Wg, H, (x, w, h) => { microfono(x, px * 0.75, h / 2 + 4, px / 62); lineas.forEach((l, i) => textoSel(x, l, izq / 2 + w / 2, h / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px)); });
}
// el audio de Romi: avatar R verde, "Romi · profe", la onda que avanza y el texto que aparece con la voz (3 frases)
const AUD_W = 900, AUD_H = 420;
function dibujarAudio(x, w, h, { k = 0, n = 3 } = {}) {
  avatar(x, 70, 70, 44, "R"); x.fillStyle = "#3a4256"; x.font = F(800, 44); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Romi · profe", 132, 70);
  // el botón de play y la onda
  x.fillStyle = "#16243d"; x.beginPath(); x.arc(70, 168, 40, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.fillRect(56, 150, 10, 36); x.fillRect(76, 150, 10, 36);
  for (let i = 0; i < 34; i++) { const hh = 14 + ((i * 37) % 9) * 6 + (i % 3) * 5; x.fillStyle = i / 34 <= k ? "#3fa60a" : "#b4b2a3"; x.beginPath(); x.roundRect(132 + i * 21, 168 - hh / 2, 12, hh, 6); x.fill(); }
  const L = ["Mauro… me quedé sin voz.", "La de las siete no la doy."];
  x.fillStyle = "#0b1220"; x.font = F(800, 56);
  if (n >= 1) { const s = n >= 2 ? L[0] : "Mauro…"; x.fillText(s, 40, 272); }
  if (n >= 3) x.fillText(L[1], 40, 352);
}
const AUDIO = crearTarjeta(AUD_W, AUD_H, (x, w, h) => dibujarAudio(x, w, h, {}));
let cAudio = "";
function ponerAudio(t, t0, larga, cy) {
  const k = cl((t - t0) / larga), n = t < t0 + CORTE.r1[0] - 0.05 ? 1 : t < t0 + CORTE.r1[1] - 0.05 ? 2 : 3;
  const clave = `${Math.round(k * 34)}|${n}`; if (clave !== cAudio) { cAudio = clave; redibujar(AUDIO, (x, w, h) => dibujarAudio(x, w, h, { k, n })); }
  ponerGlobo(AUDIO, 540, cy, t < t0 ? 0 : 0.75 + 0.25 * bk(sg(t, t0 - 0.05, t0 + 0.13)), null, 1);
}
// los contadores (estilo gym-cupo): filas [etiqueta, valor, color]
function dibujarContador(x, W, H, filas) {
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, W, H); x.textBaseline = "middle";
  filas.forEach(([et, n, color], i) => {
    const y = 58 + i * 92;
    x.fillStyle = "#efeee5"; x.textAlign = "left"; x.font = F(900, et.length > 10 ? 44 : 50); x.fillText(et, 26, y);
    x.fillStyle = color; x.textAlign = "right"; x.font = F(900, 78); x.fillText(String(n), W - 28, y + 2);
    if (i < filas.length - 1) { x.fillStyle = "#2c4268"; x.fillRect(24, y + 44, W - 48, 4); }
  });
}
const CONT3 = crearTarjeta(520, 298, (x, W, H) => dibujarContador(x, W, H, []), { fondo: "#0b1220", borde: C.cr });
const CONT_Q4 = crearTarjeta(520, 206, (x, W, H) => dibujarContador(x, W, H, [["Reservados", "14", "#efeee5"], ["Vinieron", "14 ✓", "#5ce611"]]), { fondo: "#0b1220", borde: C.cr });
let cCont = -1;
function ponerCont3(t, cx, cy) {
  const n = T.cont.filter((c) => t >= c).length; if (n === 0) { CONT3.visible = false; return; }
  if (n !== cCont) { cCont = n; redibujar(CONT3, (x, W, H) => dibujarContador(x, W, H, [["Reservados", "14", "#efeee5"], ["Avisados", "5", "#e0a59c"], ["En la puerta", "9", "#e0796d"]].slice(0, n))); }
  ponerGlobo(CONT3, cx, cy, 1, null, 2);
}
// el chip de un grupo de WhatsApp: el iconito de grupo (dos cabezas) y el nombre; el de AVISOS con la campanita tachada
function crearChipGrupo(txt, silenciado = false) {
  const px = 56, med = document.createElement("canvas").getContext("2d"); med.font = F(900, px);
  const W = Math.round(med.measureText(txt).width + px * 2.3 + (silenciado ? px * 1.1 : 0)), H = Math.round(px * 1.75);
  return crearTarjeta(W, H, (x, w, h) => {
    const cx = px * 0.85, cy = h / 2; x.fillStyle = "#16243d"; x.beginPath(); x.arc(cx, cy, px * 0.52, 0, 7); x.fill();
    x.fillStyle = "#efeee5"; for (const [dx, r] of [[-0.16, 0.13], [0.16, 0.13]]) { x.beginPath(); x.arc(cx + dx * px, cy - 0.08 * px, r * px, 0, 7); x.fill(); x.beginPath(); x.ellipse(cx + dx * px, cy + 0.24 * px, 0.2 * px, 0.13 * px, 0, Math.PI, 0); x.fill(); }
    x.fillStyle = "#0b1220"; x.font = F(900, px); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(txt, px * 1.6, cy + 3);
    if (silenciado) { const bx = w - px * 0.85; x.strokeStyle = "#c7655b"; x.lineWidth = 6; x.fillStyle = "#c7655b"; x.beginPath(); x.moveTo(bx - 16, cy + 12); x.quadraticCurveTo(bx - 16, cy - 22, bx, cy - 22); x.quadraticCurveTo(bx + 16, cy - 22, bx + 16, cy + 12); x.closePath(); x.fill(); x.beginPath(); x.moveTo(bx - 24, cy - 26); x.lineTo(bx + 24, cy + 22); x.stroke(); }
  });
}
const CHIPS_G = [crearChipGrupo("SOCIOS (183)"), crearChipGrupo("SPINNING MAÑANA"), crearChipGrupo("FUNCIONAL"), crearChipGrupo("AVISOS", true)];
const GL = {
  m2a: crearGlobo(["Tranquila, Romi."], 74), m2: crearGlobo(["Tranquila, Romi.", "[Yo aviso.]"], 74),
  g3: crearGlobo(["Mauro, ¿y la [clase?]"], 76),
  m4a: crearGlobo(["¡La suspendí!"], 76), m4: crearGlobo(["¡La suspendí!", "¿No vieron el [grupo?]"], 72),
  g5: crearGlobo(["¿Cuál de los [cuatro?]"], 84),
  n6: crearGlobo(["¿No estaba", "[suspendida?]"], 76),
  m7: crearGloboMic(["La de las [siete.]"], 84),
  g9a: crearGlobo(["Bueno."], 80), g9: crearGlobo(["Bueno.", "Vuelvo a la [cama.]"], 76),
  g10: crearGlobo(["Mauro, ¿y el [grupo?]"], 76),
  m11: crearGloboMic(["Quedó para los [memes.]"], 72),
  m12: crearGloboMic(["Los [cuatro.]"], 84),
  rotAviso: crearRotulo([["Tu aviso:", "#efeee5", 52], ["40 mensajes más arriba", "#efeee5", 60]], 56, ROJO),
  rotLista: crearRotulo([["Avisados a mano: 5 de 14", "#efeee5", 56]], 56, ROJO),
  rotQ1: crearRotulo([["Un toque: le avisa", null, 56], ["[a cada reservado]", null, 62]], 56),
  rotQ2: crearRotulo([["Le llega a cada uno,", null, 56], ["[con su nombre]", null, 62]], 56),
  rotQ3: crearRotulo([["Cada uno elige", null, 58], ["[con un toque]", null, 64]], 58),
  rotPuerta: crearRotulo([["En la puerta: [0]", "#efeee5", 76]], 76),
};
// el reloj de la lista a mano (6:20 → 6:51): tarjeta roja que se redibuja
const RELOJ_L = crearTarjeta(300, 120, (x, w, h) => {}, { fondo: "#c7655b", borde: C.navy });
let cRelL = "";
function ponerRelojL(t) {
  const u = sg(t, T.p2l, T.marcas[4] + 0.1), m = Math.round(20 + 31 * u), s = `6:${String(m).padStart(2, "0")}`;
  if (s !== cRelL) { cRelL = s; redibujar(RELOJ_L, (x, w, h) => { x.fillStyle = "#efeee5"; x.font = F(900, 86); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(s, w / 2, h / 2 + 4); }); }
  ponerGlobo(RELOJ_L, 880, 300, 1, null, 2);
}
let cRotL = -1;
function ponerRotLista(t) {
  const k = T.marcas.filter((m) => t >= m).length; if (k === 0) return;
  if (k !== cRotL) { cRotL = k; redibujar(GL.rotLista, (x, w, h) => { x.fillStyle = "#efeee5"; x.font = F(800, 56); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(`Avisados a mano: ${k} de 14`, w / 2, 56 * 0.3 + 56 * 0.62); }); }
  ponerGlobo(GL.rotLista, 540, 2 * 960 - 70 - 60, 1, null, 2);
}
const GUIAS = [crearGuia()];
