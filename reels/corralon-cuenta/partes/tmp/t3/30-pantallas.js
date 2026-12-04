
// =====================================================================================================
// LAS PANTALLAS: la tablet del mostrador (autorizados, retiro a cuenta, pedido de autorización) y el celular de Mónica
// (el aviso del retiro, el pedido de autorización, el estado de cuenta). Chat genérico: crema y navy, sin el verde ni el logo
// de WhatsApp. Textos ≥ 42 px en el lienzo (la tablet va al 94 % en el inserto, el celular 1:1).
// =====================================================================================================
function enc(x, W, titulo, sub) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 180); x.fillStyle = "#5ce611"; x.fillRect(0, 180, W, 10);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, titulo, 800, 70, W - 80); x.fillText(titulo, 40, 68);
  if (sub) { x.fillStyle = "#b9c3d3"; x.font = F(700, 46); x.fillText(sub, 42, 138); }
}
const boton = (x, X, Y, w, h, txt, { fondo = "#5ce611", tinta = "#0b1220", borde = "#0b1220", px = 58, ok = false } = {}) => {
  x.fillStyle = fondo; x.strokeStyle = borde; x.lineWidth = 8; x.beginPath(); x.roundRect(X, Y, w, h, h / 2); x.fill(); x.stroke();
  x.fillStyle = tinta; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, px);
  const tw = x.measureText(txt).width; x.fillText(txt, X + w / 2 - (ok ? px * 0.45 : 0), Y + h / 2 + 2);
  if (ok) tilde(x, X + w / 2 + tw / 2 + px * 0.2, Y + h / 2 + 2, px * 0.85, tinta, px * 0.2);
};
// en reposo: "Retiros a cuenta" y el botón "+ Nuevo retiro"
function dibujarReposoT(x, W, H) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "Retiros a cuenta", 900, 120, W - 80); x.fillText("Retiros a cuenta", W / 2, 360);
  x.fillStyle = "#5ce611"; x.fillRect(W / 2 - 300, 460, 600, 22);
  boton(x, 110, 760, W - 220, 300, "+ Nuevo retiro", { px: 104 });
}
// Q1t · la lista de autorizados de la obra: se escribe "Pepe" en el buscador y su fila se prende en verde
function dibujarAutorizados(x, W, H, { letras = 0, encontrado = 0 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  enc(x, W, "Obra Casa Mónica", "Titular: Mónica · 099 3·· ···");
  // el buscador
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(36, 220, W - 72, 120, 60); x.fill(); x.stroke();
  x.fillStyle = "#6b7080"; x.textAlign = "left"; x.font = F(800, 54); x.fillText("Retira:", 80, 282);
  x.fillStyle = "#0b1220"; x.font = F(900, 62); x.fillText("Pepe".slice(0, letras) + (letras < 4 ? "|" : ""), 290, 282);
  x.fillStyle = "#16243d"; x.font = F(800, 50); x.fillText("Autorizados a retirar", 44, 412);
  const fila = (y, cv, nombre, rol, prende) => {
    x.fillStyle = prende ? "#cfeebc" : "#ffffff"; x.strokeStyle = prende ? "#3fa60a" : "#b4b2a3"; x.lineWidth = prende ? 10 : 5; x.beginPath(); x.roundRect(36, y, W - 72, 190, 30); x.fill(); x.stroke();
    avatar(x, cv, 130, y + 95, 66);
    x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(900, 66); x.fillText(nombre, 230, y + 70); x.fillStyle = "#3a4256"; x.font = F(700, 48); x.fillText(rol, 232, y + 136);
    x.fillStyle = "#3fa60a"; x.beginPath(); x.arc(W - 120, y + 95, 52, 0, 7); x.fill(); tilde(x, W - 120, y + 97, 58, "#0b1220", 14);
  };
  fila(460, AVATAR.raul, "Raúl", "Capataz", false);
  fila(680, AVATAR.pepe, "Pepe", "Peón", encontrado > 0);
  x.fillStyle = "#3a4256"; x.textAlign = "left"; x.font = F(700, 44); x.fillText("Los carga Mónica desde su celular", 44, 940);
  boton(x, 36, 1196, W - 72, 150, "Nuevo retiro", { px: 64 });
}
// Q1f · el retiro a cuenta: material, quién, la firma (el mismo resorte, con el dedo), la foto, "Registrar" → registrado
function dibujarRetiro(x, W, H, { firma = 0, flash = 0, foto = 0, registrado = 0 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  enc(x, W, "Retiro a cuenta", "Obra Casa Mónica");
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(36, 214, W - 72, 210, 26); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(900, 58); x.fillText("40 bolsas portland", 70, 276);
  x.fillStyle = "#3a4256"; x.font = F(800, 48); x.fillText("25 kg · $ 20.800", 70, 352);
  avatar(x, AVATAR.pepe, 108, 512, 58); x.fillStyle = "#0b1220"; x.font = F(900, 58); x.fillText("Retira: Pepe", 186, 500); x.fillStyle = "#3fa60a"; x.font = F(800, 46); x.fillText("Autorizado", 188, 556); tilde(x, 188 + x.measureText("Autorizado").width + 40, 556, 40, "#3fa60a", 10);
  // la firma y la foto, lado a lado
  x.fillStyle = "#16243d"; x.font = F(800, 46); x.fillText("Firma", 44, 650); x.fillText("Foto", 530, 650);
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(36, 690, 450, 330, 24); x.fill(); x.stroke();
  x.save(); x.translate(261, 855); x.scale(0.62, 0.62); resorte(x, 0, 0, firma, { n: 7, ancho: 400, alto: 62, lw: 14 }); x.restore();
  x.beginPath(); x.roundRect(514, 690, 450, 330, 24); x.fill(); x.stroke();
  if (foto > 0) { x.save(); x.beginPath(); x.roundRect(520, 696, 438, 318, 20); x.clip(); x.drawImage(AVATAR.foto, 520, 696, 438, 328); x.restore(); }
  else { x.fillStyle = "#b4b2a3"; x.textAlign = "center"; x.font = F(800, 46); x.fillText("Sacar foto", 739, 855); x.textAlign = "left"; }
  if (flash > 0) { x.fillStyle = `rgba(255,255,255,${flash})`; x.beginPath(); x.roundRect(514, 690, 450, 330, 24); x.fill(); }
  if (registrado) {
    x.fillStyle = "#cfeebc"; x.strokeStyle = "#3fa60a"; x.lineWidth = 10; x.beginPath(); x.roundRect(36, 1060, W - 72, 290, 34); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(900, 66); x.fillText("Retiro registrado", 76, 1140); tilde(x, 76 + x.measureText("Retiro registrado").width + 52, 1140, 58, "#3fa60a", 15);
    x.fillStyle = "#3a4256"; x.font = F(800, 48); x.fillText("7:32 · Aviso enviado a Mónica", 78, 1236);
    x.font = F(700, 44); x.fillText("Quién, qué y para qué obra", 78, 1302);
  } else boton(x, 36, 1150, W - 72, 160, "Registrar", { px: 66 });
}
// Q3t · Tito no está en la lista: "Pedir autorización a Mónica" → "Esperando a Mónica…"; Q3b · "Rechazado"
function dibujarNoEsta(x, W, H, { pide = 0, rechazado = 0 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  enc(x, W, "Retiro a cuenta", "Obra Casa Mónica");
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(36, 214, W - 72, 210, 26); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(900, 58); x.fillText("12 hierros del 8", 70, 276);
  x.fillStyle = "#3a4256"; x.font = F(800, 48); x.fillText("$ 4.560", 70, 352);
  avatar(x, AVATAR.tito, 108, 512, 58); x.fillStyle = "#0b1220"; x.font = F(900, 58); x.fillText("Retira: Tito", 186, 512);
  // el aviso (navy, no rojo: es el sistema funcionando)
  x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(36, 610, W - 72, 300, 34); x.fill();
  x.fillStyle = "#efeee5"; x.font = F(900, 62); x.fillText("No está en la lista", 76, 700);
  x.fillStyle = "#b9c3d3"; x.font = F(800, 48); x.fillText("de autorizados de", 78, 790); x.fillText("Obra Casa Mónica", 78, 852);
  if (rechazado) {
    x.fillStyle = "#d9d7c9"; x.strokeStyle = "#8a8f98"; x.lineWidth = 8; x.beginPath(); x.roundRect(36, 980, W - 72, 300, 34); x.fill(); x.stroke();
    x.fillStyle = "#3a4256"; x.font = F(900, 74); x.fillText("Rechazado", 76, 1070);
    x.font = F(800, 50); x.fillText("No se cargó a la cuenta", 78, 1170); x.font = F(700, 44); x.fillText("Mónica: «No lo reconozco»", 78, 1236);
  } else if (pide) {
    boton(x, 36, 1010, W - 72, 160, "Esperando a Mónica…", { fondo: "#ffffff", px: 58 });
  } else boton(x, 36, 1010, W - 72, 160, "Pedir autorización", { px: 62 });
}
// ---- el celular de Mónica (inserto) ----
const CW = 740, CH = 1290;
function cabecera(x, W, cv, nombre, sub) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 176); x.fillStyle = "#5ce611"; x.fillRect(0, 176, W, 8);
  x.strokeStyle = "#efeee5"; x.lineWidth = 9; x.lineCap = "round"; x.beginPath(); x.moveTo(52, 70); x.lineTo(30, 92); x.lineTo(52, 114); x.stroke();
  avatar(x, cv, 124, 92, 54);
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; ajustar(x, nombre, 800, 52, W - 230); x.fillText(nombre, 196, 70);
  x.fillStyle = "#b9c3d3"; x.font = F(700, 38); x.fillText(sub, 198, 126);
}
const fecha = (x, W, Y, txt) => { x.font = F(800, 38); const w = x.measureText(txt).width + 60; x.fillStyle = "#d9d7c9"; rr(x, W / 2 - w / 2, Y, w, 60, 30); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, W / 2, Y + 31); x.textAlign = "left"; };
// Q2c · el aviso del retiro con la foto y los dos botones; ok → "Confirmado ✓"
function dibujarAviso(x, W, H, { llega = 1, ok = 0 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  fecha(x, W, 214, "HOY 7:32");
  const dy = (1 - eo(Math.min(1, llega))) * 60, X = 26, Y = 300 + dy, w = W - 52;
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(X, Y, w, 930, [8, 34, 34, 34]); x.fill(); x.stroke();
  x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(X + 20, Y + 20, w - 40, 80, 18); x.fill();
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 46); x.fillText("Retiro a tu cuenta", X + 46, Y + 61);
  x.save(); x.beginPath(); x.roundRect(X + 20, Y + 120, w - 40, 380, 20); x.clip(); x.drawImage(AVATAR.foto, X + 20, Y + 120, w - 40, (w - 40) * 0.75); x.restore();
  x.fillStyle = "#0b1220"; x.font = F(900, 54); x.fillText("Retiró: Pepe", X + 30, Y + 560);
  x.fillStyle = "#3a4256"; x.font = F(800, 44); x.fillText("40 bolsas de portland", X + 30, Y + 626); x.fillText("$ 20.800 · Obra Casa Mónica", X + 30, Y + 684);
  if (ok) {
    x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 7; x.beginPath(); x.roundRect(X + 20, Y + 740, w - 40, 160, 34); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.font = F(900, 62); x.fillText("Confirmado", X + 60, Y + 822); tilde(x, X + 60 + x.measureText("Confirmado").width + 56, Y + 822, 56, "#0b1220", 14);
  } else {
    boton(x, X + 20, Y + 732, w - 40, 76, "OK", { px: 50 });
    boton(x, X + 20, Y + 826, w - 40, 76, "No lo reconozco", { fondo: "#ffffff", tinta: "#16243d", borde: "#16243d", px: 46 });
  }
  cabecera(x, W, AVATAR.gustavo, "Materiales Gustavo", "en línea");
}
// Q3c · el pedido de autorización (Tito, 12 hierros): toca "No lo reconozco" → "No autorizado · no se cargó"
function dibujarAutoriza(x, W, H, { pulsa = 0, no = 0 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  fecha(x, W, 214, "HOY 16:11");
  const X = 26, Y = 300, w = W - 52;
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(X, Y, w, 900, [8, 34, 34, 34]); x.fill(); x.stroke();
  avatar(x, AVATAR.tito, X + 110, Y + 120, 76);
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 52); x.fillText("¿Autorizás a Tito", X + 210, Y + 92); x.fillText("a retirar?", X + 210, Y + 152);
  x.fillStyle = "#3a4256"; x.font = F(800, 46); x.fillText("12 hierros del 8 · $ 4.560", X + 30, Y + 270); x.fillText("A tu cuenta: Obra Casa Mónica", X + 30, Y + 330);
  x.fillStyle = "#6b7080"; x.font = F(700, 40); x.fillText("No está en tu lista de autorizados", X + 30, Y + 400);
  if (no) {
    x.fillStyle = "#d9d7c9"; x.strokeStyle = "#8a8f98"; x.lineWidth = 7; x.beginPath(); x.roundRect(X + 20, Y + 470, w - 40, 260, 34); x.fill(); x.stroke();
    x.fillStyle = "#3a4256"; x.font = F(900, 62); x.fillText("No autorizado", X + 60, Y + 560); x.font = F(800, 46); x.fillText("No se carga a tu cuenta", X + 60, Y + 650);
  } else {
    boton(x, X + 20, Y + 480, w - 40, 110, "Autorizar", { px: 54 });
    boton(x, X + 20, Y + 620, w - 40, 110, "No lo reconozco", { fondo: pulsa ? "#d9d7c9" : "#ffffff", tinta: "#16243d", borde: "#16243d", px: 50 });
  }
  cabecera(x, W, AVATAR.gustavo, "Materiales Gustavo", "en línea");
}
// Q4c · el estado de cuenta de noviembre: cada retiro con quién y qué; Tito rechazado en gris; total; "Pagar" → "Pagado ✓"
function dibujarEstado(x, W, H, { n = 4, pulsa = 0, pagado = 0 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 176); x.fillStyle = "#5ce611"; x.fillRect(0, 176, W, 8);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 58); x.fillText("Estado de cuenta", 36, 70); x.fillStyle = "#b9c3d3"; x.font = F(700, 42); x.fillText("Casa Mónica · Noviembre", 38, 132);
  const R = [["12/11", AVATAR.pepe, "Pepe", "40 portland", "$ 20.800", 1], ["18/11", AVATAR.tito, "Tito", "12 hierros", "Rechazado", 0], ["22/11", AVATAR.raul, "Raúl", "3 m³ arena", "$ 7.200", 1], ["27/11", AVATAR.pepe, "Pepe", "2 m³ pedregullo", "$ 5.800", 1]];
  R.forEach(([f, cv, q, m, pe, ok], i) => {
    if (i >= n) return; const y = 214 + i * 176;
    x.fillStyle = ok ? "#ffffff" : "#e3e0d2"; x.strokeStyle = ok ? "#b4b2a3" : "#c9c6bb"; x.lineWidth = 4; x.beginPath(); x.roundRect(22, y, W - 44, 160, 24); x.fill(); x.stroke();
    avatar(x, cv, 92, y + 80, 50);
    x.fillStyle = ok ? "#0b1220" : "#6b7080"; x.textAlign = "left"; x.font = F(900, 46); x.fillText(`${f} · ${q}`, 162, y + 52); x.font = F(700, 42); x.fillStyle = ok ? "#3a4256" : "#6b7080"; x.fillText(m, 164, y + 112);
    x.textAlign = "right"; x.font = F(900, ok ? 44 : 40); x.fillStyle = ok ? "#0b1220" : "#6b7080"; x.fillText(pe, W - (ok ? 92 : 44), y + 52);
    if (ok) { x.fillStyle = "#3fa60a"; x.beginPath(); x.arc(W - 62, y + 112, 26, 0, 7); x.fill(); tilde(x, W - 62, y + 113, 30, "#0b1220", 8); }
  });
  x.fillStyle = "#16243d"; rr(x, 22, 930, W - 44, 130, 26);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.font = F(800, 50); x.fillText("Total", 56, 996); x.fillStyle = "#5ce611"; x.textAlign = "right"; x.font = F(900, 70); x.fillText("$ 33.800", W - 56, 996);
  x.fillStyle = "#3fa60a"; x.textAlign = "left"; x.font = F(900, 48); x.fillText("Reconocidos: 3 de 3", 30, 1104); tilde(x, 30 + x.measureText("Reconocidos: 3 de 3").width + 40, 1104, 40, "#3fa60a", 10);
  if (pagado) boton(x, 22, 1150, W - 44, 116, "Pagado $ 33.800", { px: 52, ok: true });
  else boton(x, 22, 1150, W - 44, 116, "Pagar", { fondo: pulsa ? "#3fa60a" : "#5ce611", px: 58 });
}
// ---- los insertos a pantalla (pegados a la cámara): la tablet y el celular, con el fondo plano detrás ----
