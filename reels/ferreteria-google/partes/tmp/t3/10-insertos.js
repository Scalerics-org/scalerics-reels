// ---- los insertos a pantalla (pegados a la cámara) ----
// INS_B: el celular de Rulo en el baño (azulejos detrás) · INS_T: la tablet con el mostrador detrás (de tarde) · INS_O: el
// celular de Rulo en la obra (revoque, contrapiso) · INS_K: el ticket sobre la mesada de madera

function fondoAzulejos(g) {
  const az = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#b4b2a3"; x.fillRect(0, 0, w, h); for (let f = 0; f < 4; f++) for (let c = 0; c < 4; c++) { x.fillStyle = (f + c) % 5 === 2 ? "#e6e4d8" : "#efeee5"; x.fillRect(c * 128 + 6, f * 128 + 6, 116, 116); } });
  az.wrapS = az.wrapT = THREE.RepeatWrapping; az.repeat.set(1400 / 300, 2400 / 300);
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ map: az })); bg.position.z = -0.06; g.add(bg);
  const fr = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 40 / PXK), new THREE.MeshBasicMaterial({ color: 0x1f3254 })); fr.position.set(0, (960 - 300) / PXK, -0.059); g.add(fr);
}
const INS_B = { g: new THREE.Group() }; fondoAzulejos(INS_B.g);
const CELB = crearCelInserto(CW, CH, 540, 1010, 34, { camara: true, funda: 0x1f3254 }); INS_B.g.add(CELB.g);
const INS_T = { g: new THREE.Group() }; crearFondoInserto(INS_T.g);
const TAB = crearCelInserto(Math.round(TW * 0.94), Math.round(TH * 0.94), 540, 1000, 36, { funda: 0x0b1220 }); INS_T.g.add(TAB.g);
const INS_O = { g: new THREE.Group() };
{
  const g = INS_O.g;
  const cie = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ color: 0xd6d3c8 })); cie.position.z = -0.06; g.add(cie);
  const bl = new THREE.Mesh(new THREE.PlaneGeometry(520 / PXK, 900 / PXK), new THREE.MeshBasicMaterial({ color: 0xaeaca3 })); bl.position.set(-460 / PXK, (960 - 700) / PXK, -0.059); g.add(bl);
  const ti = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 360 / PXK), new THREE.MeshBasicMaterial({ color: 0xb9b6ac })); ti.position.set(0, (960 - 1860) / PXK, -0.058); g.add(ti);
}
const CELO = crearCelInserto(CW, CH, 540, 1010, 34, { camara: true, funda: 0x1f3254 }); INS_O.g.add(CELO.g);
const INS_K = { g: new THREE.Group() };
const tickT = lienzo(KW, KH, () => {});
{
  const g = INS_K.g;
  const me = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ color: 0xb08a5e })); me.position.z = -0.06; g.add(me);
  for (let i = -6; i <= 6; i++) { const v = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 7 / PXK), new THREE.MeshBasicMaterial({ color: 0xa27c52 })); v.position.set(0, (i * 190 + 40) / PXK, -0.059); g.add(v); }
  const fr = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 34 / PXK), new THREE.MeshBasicMaterial({ color: 0x5ce611 })); fr.position.set(0, (960 - 1885) / PXK, -0.057); g.add(fr);
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(KW / PXK, KH / PXK), new THREE.MeshBasicMaterial({ map: tickT, transparent: true, toneMapped: false })); pl.position.set(0, (960 - 900) / PXK, -0.03); g.add(pl);
}
for (const I of [INS_B, INS_T, INS_O, INS_K]) { pegarACamara(I.g, camera, 10); I.g.visible = false; }
let claveTab = "", claveTab3 = "", claveCel = "", claveTick = "";
const q = (v, n = 8) => Math.round(cl(v) * n) / n;
// el editor en la tablet (inserto Q1i y la tablet 3D)
function estadoEditor(t) { return { hor: q(sg(t, T.hor, T.hor + 0.55), 10), tel: q(sg(t, T.tel, T.tel + 0.55), 10), web: t >= T.web ? 1 : 0, guarda: t >= T.guarda ? 1 : 0 }; }
function dibujarTabInserto(t) {
  const e = estadoEditor(t), k = JSON.stringify(e); if (k === claveTab) return; claveTab = k;
  const x = TAB.tex.userData.x; x.save(); x.setTransform(TAB.IW / TW, 0, 0, TAB.IH / TH, 0, 0); dibujarEditor(x, TW, TH, e); x.restore(); TAB.tex.needsUpdate = true;
}
// la tablet 3D: el editor (Q1) o la página "Abierto ahora" (cierre)
function ponerTablet3D(t, cual) {
  const e = cual === "pag" ? { pag: 1 } : estadoEditor(t), k = JSON.stringify(e); if (k === claveTab3) return; claveTab3 = k;
  const x = tabT.userData.x;
  if (cual === "pag") { x.save(); x.setTransform(TW / CW, 0, 0, TH / CH, 0, 0); dibujarPagina(x, CW, CH, {}); x.restore(); }
  else dibujarEditor(x, TW, TH, e);
  tabT.needsUpdate = true;
}
// el celular: P1i la ficha vieja (baño) · Q2i ficha nueva → página → chat (obra), deslizándose
function dibujarCelInserto(t, pa) {
  let I, e, f;
  if (pa === "P1i") { I = CELB; e = { v: 1 }; f = (x) => dibujarFicha(x, CW, CH, {}); }
  else if (pa === "Q2i") {
    I = CELO;
    const u1 = q(sg(t, T.pag, T.pag + 0.28), 10), u2 = q(sg(t, T.chat, T.chat + 0.28), 10);
    e = { u1, u2, toca: q(sg(t, T.toca, T.toca + 0.3), 6), toca2: q(sg(t, T.wa, T.wa + 0.3), 6), msg: q(sg(t, T.msg, T.msg + 0.25), 6), resp: q(sg(t, T.g15 - 0.05, T.g15 + 0.2), 6) };
    f = (x) => {
      const W = CW, ee = eio;
      if (e.u1 < 1) { dibujarFicha(x, W, CH, { nueva: 1, toca: e.toca, ox: -W * ee(e.u1) }); if (e.u1 > 0) dibujarPagina(x, W, CH, { ox: W * (1 - ee(e.u1)) }); }
      else if (e.u2 < 1) { dibujarPagina(x, W, CH, { ox: -W * ee(e.u2), toca: e.toca2 }); if (e.u2 > 0) dibujarChat(x, W, CH, { ox: W * (1 - ee(e.u2)), msg: e.msg, resp: e.resp }); }
      else dibujarChat(x, W, CH, { msg: e.msg, resp: e.resp });
    };
  } else return;
  const k = pa + JSON.stringify(e); if (k === claveCel) return; claveCel = k;
  f(I.tex.userData.x); I.tex.needsUpdate = true;
}
function dibujarTicketInserto(t) {
  const e = { sale: q(sg(t, T.q3k, T.q3k + 0.32), 10), circ: q(sg(t, T.rotQ3, T.rotQ3 + 0.25), 6) };
  const k = JSON.stringify(e); if (k === claveTick) return; claveTick = k;
  dibujarTicket(tickT.userData.x, e); tickT.needsUpdate = true;
}

// =====================================================================================================
// LAS TARJETAS DE ESTE REEL (globos en dos tiempos: la "a" hasta CORTE, después la entera)
// =====================================================================================================
const ROJO = { fondo: "#c7655b", borde: C.navy };
const VERDE = { fondo: "#5ce611", borde: C.navy };
// el globo de la señora, con el tubo de teléfono verde a la izquierda (es una voz por el altavoz)
function crearGloboTel(lineas, px = 74) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px);
  const anchoT = Math.max(...lineas.map((l) => med.measureText(l.replace(/[[\]]/g, "")).width + (l.includes("[") ? px * 0.5 : 0)));
  const IC = px * 1.5, Wg = Math.round(anchoT + px * 1.2 + IC), H = Math.round(lineas.length * px * 1.22 + px * 0.75);
  return crearTarjeta(Wg, H, (x, w, h) => {
    x.fillStyle = "#3fa60a"; x.beginPath(); x.arc(px * 0.55 + IC / 2 - 6, h / 2, IC * 0.42, 0, 7); x.fill();
    x.save(); x.translate(px * 0.55 + IC / 2 - 6, h / 2); x.rotate(-0.6); x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(-IC * 0.27, -IC * 0.07, IC * 0.54, IC * 0.14, IC * 0.07); x.fill(); for (const s of [-1, 1]) { x.beginPath(); x.roundRect(s * IC * 0.2 - IC * 0.08, -IC * 0.04, IC * 0.16, IC * 0.2, IC * 0.05); x.fill(); } x.restore();
    lineas.forEach((l, i) => textoSel(x, l, IC + (w - IC) / 2, h / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px));
  });
}
const GL = {
  r1: crearGlobo(["Acá dice que Gustavo", "abre a las [diez.]"], 70),
  s2: crearGlobo(["Ese es el horario", "del [padre.]"], 76),
  v3a: crearGloboTel(["No, m'hijo."], 74), v3: crearGloboTel(["No, m'hijo.", "Hace años que", "me piden [tornillos.]"], 70),
  r4: crearGlobo(["Gustavo,", "¿tenés [teflón?]"], 80),
  g5: crearGlobo(["Linda [bolsa.]"], 88),
  r6: crearGlobo(["Abrías a", "las [diez.]"], 84),
  g7: crearGlobo(["Hace [once años]", "que abro a las", "siete y media."], 72),
  r8: crearGlobo(["Avisale a", "la [señora.]"], 84),
  g9: crearGlobo(["¿Qué [señora?]"], 92),
  g11a: crearGlobo(["Chau,"], 84), g11: crearGlobo(["Chau, horario", "de [papá.]"], 80),
  g12: crearGlobo(["Y el teléfono,", "el [mío.]"], 80),
  t13a: crearGlobo(["Rulo,"], 80), t13: crearGlobo(["Rulo, ¿quién abre", "a [esta hora?]"], 72),
  r14a: crearGlobo(["Gustavo."], 84), r14: crearGlobo(["Gustavo.", "[Abierto.]"], 84),
  g16: crearGlobo(["Linda [bolsa.]"], 88),
  r17: crearGlobo(["Y con [teflón.]"], 84),
  r18: crearGlobo(["¿Y la [señora?]"], 88),
  g19: crearGlobo(["Duerme hasta", "las [diez.]"], 84),
  rotP1: crearRotulo([["El horario:", "#efeee5", 58], ["de hace once años", "#efeee5", 58]], 58, ROJO),
  rotP3a: crearRotulo([["En el buscador:", "#efeee5", 52], ["Cerrado", "#efeee5", 96]], 60, ROJO),
  rotP3b: crearRotulo([["Abierto", "#0b1220", 96], ["desde las 7:30", "#0b1220", 58]], 60, VERDE),
  rotP4: crearRotulo([["En la otra: $ 3.900", "#efeee5", 62], ["Acá: un teflón, $ 90", "#efeee5", 62]], 62, ROJO),
  rotQ1: crearRotulo([["El horario de verdad,", null, 54], ["en el buscador [y en el mapa]", null, 54]], 54),
  rotQ2: crearRotulo([["Horario, rubros, mapa", null, 54], ["y [WhatsApp]: en el celular", null, 54]], 54),
  rotQ3: crearRotulo([["Todo acá: $ 3.990", "#0b1220", 72]], 72, VERDE),
  rotQ4: crearRotulo([["Llamadas por tornillos:", "#0b1220", 58], ["0", "#0b1220", 120]], 60, VERDE),
};
const GUIAS = [crearGuia(), crearGuia()];
