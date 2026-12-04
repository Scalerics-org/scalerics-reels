
// =====================================================================================================
// LOS INSERTOS DE ESTE REEL (pegados a la cámara)
// =====================================================================================================
const TIW = Math.round(TW * 0.89), TIH = Math.round(TH * 0.89);
const INS = {
  Q1i: inserto("vera", TIW, TIH, 540, 980, 36, { funda: 0x0b1220 }),                     // la ficha en la tablet de Vera
  Q2c: inserto("oficina", CW, CH, 540, 900, 34, { camara: true, funda: 0x365f28 }),       // el chat en el celular de Flor
  Q3: inserto("vera", CW, CH, 540, 930, 34, { camara: true, funda: 0x0b1220 }),           // la lista en el celular de Vera
};
// el panel del mes (Q4, mitad de abajo de la pantalla partida): tablet apaisada sobre el fondo de lo de Vera (solo esa mitad)
const PANEL = { g: new THREE.Group() };
{ const P = (w, h, c, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w / PXK, h / PXK), new THREE.MeshBasicMaterial({ color: c })); m.position.set(x / PXK, y / PXK, z); PANEL.g.add(m); };
  P(1080, 960, 0x16243d, 0, -480, -0.06); P(1080, 34, 0x5ce611, 0, -945, -0.059);
  PANEL.cel = crearCelInserto(PW, PH, 540, 1470, 30, { funda: 0x0b1220 }); PANEL.g.add(PANEL.cel.g); pegarACamara(PANEL.g, camera, 10); PANEL.g.visible = false; }
const cacheIns = {};
function pintar(clave, I, dibujo, sx = 1, sy = 1) { if (cacheIns[I.cel.tex.uuid] === clave) return; cacheIns[I.cel.tex.uuid] = clave; const x = I.cel.tex.userData.x; x.setTransform(sx, 0, 0, sy, 0, 0); dibujo(x); x.setTransform(1, 0, 0, 1, 0, 0); I.cel.tex.needsUpdate = true; }
function dibujarInterfaz(t, pa) {
  if (pa === "Q1i") { const e = { n: Math.round(sg(t, T.q1i + 0.08, T.guarda - 0.25) * NOMBRE_F.length), pulsa: t >= T.guarda - 0.07 ? 1 : 0, ok: t >= T.guarda ? 1 : 0 }; pintar(JSON.stringify(e), INS.Q1i, (x) => dibujarFicha(x, TW, TH, e), TIW / TW, TIH / TH); }
  if (pa === "Q2c") { const e = { pulsa: t >= T.toca - 0.07 ? 1 : 0, ok: t >= T.reserva ? 1 : 0 }; pintar(JSON.stringify(e), INS.Q2c, (x) => dibujarChat(x, CW, CH, e)); }
  if (pa === "Q3") { const e = { pulsa: t >= T.llamar - 0.07 ? 1 : 0, ok: 0 }; pintar(JSON.stringify(e), INS.Q3, (x) => dibujarLista(x, CW, CH, e)); }
  if (pa === "Q4") { const n = T.filas.filter((f) => t >= f).length, e = { n: Math.min(8, Math.round(n * 8 / 5)) }; pintar(JSON.stringify(e), PANEL, (x) => dibujarPanel(x, PW, PH, e)); }
}
let cTab3 = "";
function ponerTablet3D(t, pa) {
  const e = pa === "Q1" ? "ficha" : "reposo"; if (e === cTab3) return; cTab3 = e;
  const x = tabT.userData.x; x.setTransform(0.5, 0, 0, 0.5, 0, 0); if (e === "ficha") dibujarFicha(x, TW, TH, { n: 9 }); else dibujarReposoV(x, TW, TH); x.setTransform(1, 0, 0, 1, 0, 0); tabT.needsUpdate = true;
}

// =====================================================================================================
// LAS TARJETAS DE ESTE REEL (globos por etapas: "a" hasta cada CORTE, después la entera)
// =====================================================================================================
const ROJO = { fondo: "#c7655b", borde: C.navy };
const TEL = { fondo: "#dfe6f1" };   // la voz que sale del celular (la gomería, Pilar)
function crearNoti(lineas, px = 52) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px);
  const W = Math.round(Math.max(...lineas.map((l) => med.measureText(l).width)) + px * 1.4 + 20), H = Math.round(lineas.length * px * 1.25 + px * 2.0);
  return crearTarjeta(W, H, (x, w, h) => {
    x.textBaseline = "middle"; x.textAlign = "left";
    avV(x, px * 1.0, px * 0.95, px * 0.52);
    x.fillStyle = "#3f5270"; x.font = F(800, px * 0.78); x.fillText("Estudio Vera", px * 1.75, px * 0.96);
    x.fillStyle = "#0b1220"; x.font = F(800, px); lineas.forEach((l, i) => x.fillText(l, px * 0.6, px * 1.9 + i * px * 1.25 + px * 0.25));
  });
}
function redibujar(g, dibujo) { const { tex, fondo, W: Wg, H } = g.userData; const x = tex.userData.x; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = fondo; x.fillRect(0, 0, Wg * 2, H * 2); x.save(); x.scale(2, 2); dibujo(x, Wg, H); x.restore(); tex.needsUpdate = true; }
// la caja de comentario genérica del final (crema, sin corazones ni íconos de ninguna red)
const COM_W = 940, COM_H = 190;
function dibujarComent(x, w, h, { n = 0, env = 0 }) {
  x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(26, 32, w - 200, h - 64, (h - 64) / 2); x.fill(); x.stroke();
  const txt = "PRUEBA".slice(0, n);
  if (!n) { x.fillStyle = "#8a93a3"; x.font = F(700, 52); x.fillText("Agregá un comentario…", 66, h / 2 + 2); }
  else { x.fillStyle = "#0b1220"; x.font = F(900, 72); x.fillText(txt, 66, h / 2 + 4); if (!env) x.fillRect(72 + x.measureText(txt).width, h / 2 - 34, 6, 68); }
  const cx = w - 92, cy = h / 2; x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 7; x.beginPath(); x.arc(cx, cy, 62, 0, 7); x.fill(); x.stroke();
  if (env) tilde(x, cx - 2, cy + 4, 62, "#0b1220", 14); else { x.fillStyle = "#0b1220"; x.beginPath(); x.moveTo(cx - 24, cy - 30); x.lineTo(cx + 34, cy); x.lineTo(cx - 24, cy + 30); x.lineTo(cx - 12, cy); x.closePath(); x.fill(); }
}
const GL = {
  m1a: crearGlobo(["Flor…"], 84), m1: crearGlobo(["Flor…", "¿o [Flavia?]"], 80),
  g2: crearGlobo(["Gomería,", "buenas."], 76, TEL),
  m3: crearGlobo(["Perdón."], 80),
  f4a: crearGlobo(["¡Me mató!"], 80), f4: crearGlobo(["¡Me mató!", "[Me encantó.]"], 78),
  m5: crearGlobo(["¿Esa no es", "[Flor?]"], 78),
  g6a: crearGlobo(["Se anotó enfrente."], 64), g6: crearGlobo(["Se anotó enfrente.", "Le escribieron", "al [otro día.]"], 64),
  m7: crearGlobo(["Pero la clase", "se la di [yo.]"], 76),
  g8: crearGlobo(["Y la [botella.]"], 80),
  f10a: crearGlobo(["Ah, mirá."], 78), f10: crearGlobo(["Ah, mirá.", "Se [acordaron.]"], 76),
  v11a: crearGlobo(["¿Pilar?"], 80), v11: crearGlobo(["¿Pilar? Soy Vera,", "del estudio."], 66),
  pilar: crearGlobo(["¡Justo te iba", "a escribir!"], 68, TEL),
  v12: crearGlobo(["Linda [botella.]"], 76),
  f13: crearGlobo(["Me la regaló", "el de [enfrente.]"], 72),
  m15: crearGlobo(["[Prueba.]"], 84),
  rot3a: crearRotulo([["Enero: 12 vinieron a probar", "#efeee5", 52], ["Se anotaron 2", "#efeee5", 66]], 52, ROJO),
  rot3b: crearRotulo([["10 × $ 1.900 = $ 19.000", "#efeee5", 58], ["por mes que no entraron", "#efeee5", 50]], 52, ROJO),
  rot3c: crearRotulo([["Mensajes después de la prueba: 0", "#efeee5", 48]], 48, ROJO),
  rotQ1: crearRotulo([["Cada prueba queda cargada,", null, 54], ["[con su celular]", null, 60]], 54),
  rotQ2: crearRotulo([["Al otro día, el mensaje", null, 54], ["[sale solo]", null, 64], ["Lo escribe la dueña una vez", "#b9c3d3", 42]], 54),
  rotQ3: crearRotulo([["Si no contesta: recordatorio.", null, 50], ["Si sigue sin contestar,", null, 50], ["[te avisa]", null, 60]], 50),
  rotQ4: crearRotulo([["Pruebas → socios,", null, 56], ["[mes a mes]", null, 62]], 56),
  rotAnoto: crearRotulo([["Pilar · [Se anotó ✓]", null, 64]], 64),
  noti: crearNoti(["Hola, Flor. ¿Cómo te sentiste", "ayer en Funcional? ¿Te guardo", "lugar el lunes a las 19?"], 46),
  coment: crearTarjeta(COM_W, COM_H, (x, w, h) => dibujarComent(x, w, h, { n: 0 })),
};
const GUIAS = [crearGuia(), crearGuia()];
// la costura de la pantalla partida (franja navy con un filo crema), pegada a la cámara principal
const COSTURA = (() => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: C.navy })); g.add(b); const l = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: C.cr })); l.position.z = 0.001; g.add(l); g.userData = { b, l }; return pegarACamara(g, camera, 36); })();
function ponerCostura(y) {   // y: px de pantalla (centro de la franja) o null
  COSTURA.visible = y !== null; if (y === null) return;
  const k = halfK(); COSTURA.position.set(0, (960 - y) * k, -1); COSTURA.scale.setScalar(k);
  COSTURA.userData.b.scale.set(1100, 16, 1); COSTURA.userData.l.scale.set(1100, 4, 1);
}
