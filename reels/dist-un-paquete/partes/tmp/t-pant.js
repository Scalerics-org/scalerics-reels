// =====================================================================================================
// CELULARES Y PANTALLAS (canvas 700 × 1215 por celular; todo el texto ≥ 40 px medidos en el cuadro final)
// Chat genérico: fondo crema, burbujas navy (propias) y blancas, sin logo ni verde de ninguna app.
// =====================================================================================================
const CW = 700, CH = 1215, CEL = { W: 0.1, H: 0.172 };
function crearCel(tex, funda, W = CEL.W, H = CEL.H) {
  const g = new THREE.Group();
  g.add(caja(W + 0.008, H + 0.008, 0.014, mat(funda, 0.5), 0, 0, 0, 0.012));
  const p = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.004, H - 0.006), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); p.position.z = 0.0075; g.add(p);
  g.add(caja(0.03, 0.03, 0.004, M.navy, -W * 0.28, H * 0.36, -0.008, 0.006)); g.userData = { W, H }; return sombras(g);
}
const pantR = lienzo(CW, CH, () => {}), pantC = lienzo(CW, CH, () => {}), pantN = lienzo(CW, CH, () => {}), pantH = lienzo(CW, CH, () => {});
const celR = crearCel(pantR, C.navy3), celC = crearCel(pantC, C.g), celN = crearCel(pantN, C.cr), celH = crearCel(pantH, C.navy); scene.add(celR, celC, celN, celH);
const partir = (x, txt, ancho) => { const L = []; let l = ""; for (const w of txt.split(" ")) { const p = l ? l + " " + w : w; if (x.measureText(p).width > ancho && l) { L.push(l); l = w; } else l = p; } if (l) L.push(l); return L; };
const cabecera = (x, w, a, b, colB = "#5ce611") => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 158); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, a, 900, 62, w - 70); x.fillText(a, 34, b ? 58 : 82); if (b) { x.fillStyle = colB; ajustar(x, b, 800, 48, w - 70); x.fillText(b, 34, 120); } };
// una burbuja del chat; devuelve la y de abajo. lado "I" (la que llega, blanca) o "D" (la propia, navy)
function burb(x, y, txt, { lado = "I", px = 50, quien = null, hora = null, ancho = 560, borde = null, tilde = false } = {}) {
  x.font = F(700, px); const L = partir(x, txt, ancho - 60), alto = L.length * px * 1.22 + (quien ? 58 : 0) + (hora ? 46 : 0) + 34;
  const wq = quien ? (x.font = F(900, 44), x.measureText(quien).width) : 0; x.font = F(700, px);
  const w = Math.max(...L.map((l) => x.measureText(l).width), wq, hora ? 150 : 0) + 60 + (tilde ? 96 : 0), x0 = lado === "I" ? 24 : CW - 24 - w, nv = lado === "D";
  tarjeta(x, x0, y, w, alto, nv ? "#1f3254" : "#ffffff", borde);
  let yy = y + 17 + px * 0.6; x.textAlign = "left";
  if (quien) { x.font = F(900, 44); x.fillStyle = nv ? "#5ce611" : "#2f7a08"; x.fillText(quien, x0 + 30, y + 42); yy += 58; }
  x.font = F(700, px); x.fillStyle = nv ? "#efeee5" : "#0b1220"; for (const l of L) { x.fillText(l, x0 + 30, yy); yy += px * 1.22; }
  if (tilde) tildeV(x, x0 + w - 58, y + alto / 2 + (quien ? 24 : 0), 30);
  if (hora) { x.font = F(800, 44); x.fillStyle = nv ? "#efeee5" : "#16243d"; x.textAlign = "right"; x.fillText(hora, x0 + w - 26, y + alto - 32); x.textAlign = "left"; }
  return y + alto + 18;
}
// la nota de voz (propia): el triángulo, las barritas y la duración
function notaVoz(x, y, { seg = "0:02", nueva = 0, lado = "D", nombre = null } = {}) {
  const w = 440, h = nombre ? 158 : 108, x0 = lado === "D" ? CW - 24 - w : 24, nv = lado === "D"; tarjeta(x, x0, y, w, h, nv ? "#1f3254" : "#ffffff");
  if (nombre) { x.font = F(900, 44); x.fillStyle = "#0b1220"; x.fillText(nombre, x0 + 30, y + 40); }
  const c = y + h - 54; x.fillStyle = nv ? "#5ce611" : "#1f3254"; x.beginPath(); x.moveTo(x0 + 34, c - 26); x.lineTo(x0 + 34, c + 26); x.lineTo(x0 + 78, c); x.closePath(); x.fill();
  for (let i = 0; i < 15; i++) { const k = 10 + 24 * Math.abs(Math.sin(i * 1.9 + 0.6) * Math.cos(i * 0.7)); x.fillStyle = i / 15 < nueva ? "#5ce611" : nv ? "#b9cde0" : "#7d879b"; x.fillRect(x0 + 100 + i * 14, c - k, 8, 2 * k); }
  x.font = F(800, 44); x.fillStyle = nv ? "#efeee5" : "#0b1220"; x.textAlign = "right"; x.fillText(seg, x0 + w - 24, c + 2); x.textAlign = "left"; return y + h + 18;
}
const pin = (x, cx, cy, r, col) => { x.fillStyle = col; x.strokeStyle = "#0b1220"; x.lineWidth = r * 0.22; x.beginPath(); x.arc(cx, cy - r * 1.5, r, Math.PI * 0.85, Math.PI * 2.15); x.lineTo(cx, cy); x.closePath(); x.fill(); x.stroke(); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(cx, cy - r * 1.5, r * 0.36, 0, 7); x.fill(); };
// el mapa dibujado (manzanas, calles crema, la ruta verde de 3 cuadras); u = cuánto de la ruta
function mapa(x, x0, y0, w, h, ruta = null, u = 1) {
  x.save(); x.beginPath(); x.roundRect(x0, y0, w, h, 24); x.clip(); x.fillStyle = "#ffffff"; x.fillRect(x0, y0, w, h);
  for (let i = -1; i < 6; i++) for (let j = -1; j < 5; j++) { x.fillStyle = (i * 3 + j * 5) % 7 === 0 ? "#a9d39a" : (i + j) % 2 ? "#c9d3e0" : "#d9d7c9"; x.fillRect(x0 + 20 + i * 142, y0 + 16 + j * 118, 118, 94); }
  if (ruta) { const P = ruta.map(([a, b]) => [x0 + a, y0 + b]); let L = 0; const seg = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])); const tot = seg.reduce((a, b) => a + b, 0) * u;
    for (const [gr, col] of [[30, "#0b1220"], [18, "#5ce611"]]) { L = 0; x.strokeStyle = col; x.lineWidth = gr; x.lineCap = x.lineJoin = "round"; x.beginPath(); x.moveTo(...P[0]); seg.forEach((s, i) => { if (L >= tot) return; const k = Math.min(1, (tot - L) / s); x.lineTo(lerp(P[i][0], P[i + 1][0], k), lerp(P[i][1], P[i + 1][1], k)); L += s; }); x.stroke(); } }
  x.restore(); x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.roundRect(x0, y0, w, h, 24); x.stroke();
}
const etiq = (x, cx, cy, txt, px = 44, fondo = "#0b1220", tinta = "#efeee5") => { x.font = F(900, px); const w = x.measureText(txt).width + 36; x.fillStyle = fondo; x.beginPath(); x.roundRect(cx - w / 2, cy - px * 0.72, w, px * 1.44, 16); x.fill(); x.fillStyle = tinta; x.textAlign = "center"; x.fillText(txt, cx, cy + 2); x.textAlign = "left"; };
const fondoChat = (x) => { x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#e3dfcd"; x.fillRect(0, 0, CW, CH); };
// ---- el celular de Rubén / el del atril ----
let claveR = "";
function dibujarR(t, pa) {
  let k;
  if (pa === "P2i") k = "lista" + (t >= T.sergio ? 1 : 0) + (t >= T.medio ? 1 : 0);
  else if (pa === "P3i") k = "sergio" + (t >= T.gracias ? 1 : 0);
  else if (pa === "Q2i" || pa === "Q2f") k = "agente" + T.chat.filter((c) => t >= c).length;
  else if (t >= P2) k = t >= T.q2 ? "agente4" : "auto" + (t >= T.escucha ? 1 + Math.floor((t - T.escucha) * 4) % 3 : 0); else k = t >= T.p3 ? "lista11" : "pocos";
  if (k === claveR) return; claveR = k; const x = pantR.userData.x; fondoChat(x);
  if (k.startsWith("lista") || k === "pocos") {
    const s = k[5] === "1", m = k[6] === "1", n = 23;
    x.fillStyle = "#16243d"; x.fillRect(0, 0, CW, 158); x.fillStyle = "#efeee5"; x.font = F(900, 58); x.fillText("Consultas", 32, 52); x.fillStyle = "#e7a59d"; x.font = F(900, 52); x.fillText(`Sin contestar: ${n}`, 32, 118);
    const filas = [["Chela", "Audio 0:02", null], ["Marta", "¿Me vendés un aceite?", null]];
    if (s) filas.unshift(["Sergio", "Tengo 4 cantinas. ¿Venden por mayor?", "10:05"]); if (m) filas.unshift(["Chela", "¿Y medio paquete?", "10:06"]);
    let y = 180; for (const [q, txt, h] of filas) {
      const S = q === "Sergio", alto = S ? 330 : 190; tarjeta(x, 20, y, CW - 40, alto, "#ffffff", S ? "#c7655b" : null);
      x.fillStyle = S ? "#1f3254" : "#8fa3bf"; x.beginPath(); x.arc(84, y + 74, 44, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.font = F(900, 52); x.textAlign = "center"; x.fillText(q[0], 84, y + 78); x.textAlign = "left";
      x.fillStyle = "#0b1220"; x.font = F(900, 50); x.fillText(q, 148, y + 50); if (h) { x.fillStyle = "#16243d"; x.font = F(800, 46); x.textAlign = "right"; x.fillText(h, CW - 46, y + 50); x.textAlign = "left"; }
      x.fillStyle = "#0b1220"; if (S) { x.font = F(900, 56); x.fillText("Tengo 4 cantinas.", 46, y + 150); x.fillText("¿Venden por mayor?", 46, y + 216); x.fillStyle = "#9c3f36"; x.font = F(900, 46); x.fillText("● sin leer", 46, y + 286); } else { ajustar(x, txt, 700, 48, CW - 190); x.fillText(txt, 148, y + 124); }
      y += alto + 16;
    }
  } else if (k.startsWith("sergio")) {
    cabecera(x, CW, "Sergio", "nadie le contestó", "#e7a59d"); let y = 190;
    y = burb(x, y, "Tengo 4 cantinas. ¿Venden por mayor?", { px: 60, hora: "10:05", ancho: 640 });
    if (k[6] === "1") y = burb(x, y + 14, "Ya conseguí. Gracias igual.", { px: 66, hora: "11:20", ancho: 600, borde: "#c7655b" });
  } else if (k.startsWith("auto")) {
    const n = +k[4]; cabecera(x, CW, "Chela", null);   // (r1) el agente escucha el audio apenas llega: se ve en el atril
    x.save(); x.translate(24, 190); x.scale(1.45, 1.45); x.translate(-24, 0); notaVoz(x, 0, { lado: "I", nueva: n ? 0.35 * n : 0 }); x.restore();
    if (n) { tarjeta(x, 24, 400, CW - 48, 330, "#5ce611", "#0b1220"); x.fillStyle = "#0b1220"; x.font = F(900, 84); x.fillText("Agente de IA", 60, 490); x.font = F(800, 78); x.fillText("escuchando", 60, 610); for (let i = 0; i < 3; i++) { x.globalAlpha = i < n ? 1 : 0.25; x.beginPath(); x.arc(540 + i * 42, 628, 14, 0, 7); x.fill(); } x.globalAlpha = 1; }
  } else {
    const n = +k[6]; cabecera(x, CW, "Sergio", "contesta el agente de IA"); let y = 180;
    if (n > 0) y = burb(x, y, "Tengo 4 cantinas. ¿Venden por mayor?", { px: 50, ancho: 620, hora: "10:05" });
    if (n > 1) y = burb(x, y, "¡Sí! ¿Cómo te llamás y qué llevás?", { lado: "D", px: 50, ancho: 610, quien: "Agente de IA" });
    if (n > 2) y = burb(x, y, "Sergio, La Blanqueada. Fideos, arroz y aceite.", { px: 50, ancho: 640 });
    if (n > 3) y = burb(x, y, "Va el catálogo. Te llama Nico.", { lado: "D", px: 58, ancho: 540, quien: "Agente de IA", tilde: true });
  }
  pantR.needsUpdate = true;
}
// ---- el celular de Chela ----
let claveC = "";
function dibujarC(t, pa) {
  let k; if (pa === "Q1j") k = "hector" + Math.round(eo(sg(t, T.q1j + 0.35, T.q1j + 1.0)) * 10); else if (pa === "Q1c") k = "zona119"; else if (pa === "Q1i") k = "zona" + (t >= T.ag1 ? 1 : 0) + (t >= T.ubic ? 1 : 0) + (t >= T.c3b ? Math.min(9, Math.floor((t - T.c3b) * 5)) : "-"); else k = t < P2 ? "parte1" : "audio";
  if (k === claveC) return; claveC = k; const x = pantC.userData.x; fondoChat(x); cabecera(x, CW, "Distribuidora Rubén", k === "parte1" ? null : "Agente de IA");   // (r1) en la parte 1 todavía no hay agente
  if (k === "audio" || k === "parte1") notaVoz(x, 190);
  else if (k.startsWith("zona")) {
    let y = notaVoz(x, 178, {}); if (k[4] === "1") y = burb(x, y, "¡Hola! Vendemos por fardo. ¿Por qué zona andás? Te digo dónde hay por paquete.", { quien: "Agente de IA", px: 56, ancho: 645 });
    if (k[5] === "1") { const x0 = CW - 24 - 480; mapa(x, x0, y, 480, 190); pin(x, x0 + 92, y + 150, 32, "#5ce611"); etiq(x, x0 + 300, y + 98, "Mi ubicación", 44); y += 208; if (k[6] !== "-") notaVoz(x, y, { nueva: +k[6] / 9 }); }
  } else {
    let y = burb(x, 180, "¡Muy bien llevados! Por paquete los vende Súper Héctor, a 3 cuadras.", { quien: "Agente de IA", px: 54, ancho: 645 });
    const u = +k.slice(6) / 10, x0 = 24, w = CW - 48, h = 440; mapa(x, x0, y, w, h, [[110, 370], [110, 238], [394, 238], [536, 238], [536, 150]], u);
    pin(x, x0 + 110, y + 372, 32, "#efeee5"); etiq(x, x0 + 200, y + 408, "Vos", 44); pin(x, x0 + 536, y + 158, 38, "#5ce611"); etiq(x, x0 + 318, y + 72, "Súper Héctor", 48);
    boton(x, 24, y + h + 22, CW - 48, 118, "Cómo llegar", "#5ce611", "#0b1220", 60);
  }
  pantC.needsUpdate = true;
}
// ---- el celular de Nico: la ficha del comercio nuevo → la llamada ----
let claveN = "";
function dibujarN(t, pa) {
  const k = t < P2 ? "sergio" : t >= T.llama + 0.12 ? "llamada" : "ficha" + (t >= T.llama - 0.08 ? 1 : 0); if (k === claveN) return; claveN = k; const x = pantN.userData.x; fondoChat(x);
  if (k === "sergio") { cabecera(x, CW, "Sergio", "sin contestar", "#e7a59d"); burb(x, 190, "Tengo 4 cantinas. ¿Venden por mayor?", { px: 58, hora: "10:05", ancho: 640 }); }
  else if (k === "llamada") {
    x.fillStyle = "#16243d"; x.fillRect(0, 0, CW, CH); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(CW / 2, 330, 150, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 190); x.fillText("S", CW / 2, 342); x.fillStyle = "#efeee5"; x.font = F(900, 110); x.fillText("Sergio", CW / 2, 590); x.fillStyle = "#5ce611"; x.font = F(900, 80); x.fillText("en altavoz", CW / 2, 710); x.fillStyle = "#c7655b"; x.beginPath(); x.arc(CW / 2, 980, 90, 0, 7); x.fill(); x.textAlign = "left";
  } else {
    x.fillStyle = "#16243d"; x.fillRect(0, 0, CW, 158); x.fillStyle = "#5ce611"; ajustar(x, "COMERCIO NUEVO", 900, 74, CW - 60); x.fillText("COMERCIO NUEVO", 32, 84);
    tarjeta(x, 24, 190, CW - 48, 720, "#ffffff", "#0b1220"); x.fillStyle = "#0b1220"; x.font = F(900, 108); x.fillText("Sergio", 60, 280); x.fillStyle = "#2f7a08"; x.font = F(900, 84); x.fillText("4 cantinas", 60, 400); x.fillStyle = "#1f3254"; x.font = F(800, 62); x.fillText("La Blanqueada", 60, 510);
    x.fillStyle = "#d9d7c9"; x.fillRect(60, 566, CW - 120, 6); x.fillStyle = "#1f3254"; x.font = F(800, 56); x.fillText("Lleva", 60, 622); x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText("Fideos, arroz", 60, 706); x.fillText("y aceite", 60, 788);
    boton(x, 24, 950, CW - 48, 160, "Llamar", k === "ficha1" ? "#3fa60a" : "#5ce611", "#0b1220", 88);
  }
  pantN.needsUpdate = true;
}
{ const x = pantH.userData.x; x.textBaseline = "middle"; x.fillStyle = "#16243d"; x.fillRect(0, 0, CW, CH); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(CW / 2, 330, 150, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 190); x.fillText("R", CW / 2, 342); x.fillStyle = "#efeee5"; x.font = F(900, 120); x.fillText("Rubén", CW / 2, 600); pantH.needsUpdate = true; }
// ---- el monitor vertical: "Consultas de hoy · 23" ----
let claveM = "";
function dibujarMon(t, pa) {
  const n = pa === "Q3" ? T.reng.filter((r) => t >= r).length : t >= P2 ? 4 : 0, k = (t < P2 ? "a" : "b") + n; if (k === claveM) return; claveM = k; const { x } = pantMon.userData, w = 1280, h = 1472;
  x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 200); x.fillStyle = "#5ce611"; x.fillRect(0, 200, w, 12); x.fillStyle = "#efeee5"; x.font = F(900, 100); x.fillText(t < P2 ? "Pedidos de hoy" : "Consultas de hoy: 23", 48, 104);
  if (t < P2) { for (let i = 0; i < 6; i++) { tarjeta(x, 30, 250 + i * 200, w - 60, 176, "#ffffff"); x.fillStyle = "#c9cdd4"; x.fillRect(66, 312 + i * 200, 480 - i * 40, 50); x.fillRect(w - 330, 312 + i * 200, 250, 50); } }
  else [["Querían uno solo", "19", "→ a un comercio cercano"], ["Comercios nuevos", "3", "→ a Nico"], ["Para vos, Rubén", "1", "→ el banco"], ["Sin contestar", "0", null]].forEach(([a, b, c], i) => {
    if (i >= n) return; const y = 244 + i * 304, alto = 284, v = i === 3; tarjeta(x, 30, y, w - 60, alto, v ? "#5ce611" : "#ffffff", v ? "#0b1220" : null);
    x.fillStyle = "#0b1220"; ajustar(x, a, 900, v ? 104 : 88, 740); x.fillText(a, 66, y + (c ? 96 : alto / 2)); if (c) { x.fillStyle = "#2f7a08"; ajustar(x, c, 800, 72, 740); x.fillText(c, 66, y + 204); }
    x.fillStyle = "#0b1220"; x.font = F(900, 168); x.textAlign = "right"; x.fillText(b, w - 200, y + alto / 2 + 6); x.textAlign = "left"; if (i !== 2) tildeV(x, w - 112, y + alto / 2, 54);
  });
  pantMon.needsUpdate = true;
}
