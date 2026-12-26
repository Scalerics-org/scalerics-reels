
// =====================================================================================================
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir)
// =====================================================================================================
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
const AMBAR = "#f5b82e";
function pulsoV(x, cx, cy, u, k = 1) {   // el toque: un anillo verde que se abre y se va
  if (u < 0 || u >= 1) return;
  x.save(); x.globalAlpha = 0.55 * (1 - u); x.fillStyle = "#ffffff"; x.beginPath(); x.arc(cx, cy, k * (24 + 40 * u), 0, 7); x.fill();
  x.globalAlpha = 1 - u * u; x.strokeStyle = "#0b1220"; x.lineWidth = 15 * k; x.beginPath(); x.arc(cx, cy, k * (30 + 34 * u), 0, 7); x.stroke();
  x.strokeStyle = "#5ce611"; x.lineWidth = 8 * k; x.stroke(); x.restore();
}
const pu = (v) => (v <= 0 || v >= 1 ? -1 : Math.round(v * 14) / 14);
const txt = (x, s, X, Y, w, px, color = "#0b1220", al = "left") => { x.fillStyle = color; x.textAlign = al; x.textBaseline = "middle"; x.font = F(w, px); x.fillText(s, X, Y); x.textAlign = "left"; };
const boton = (x, Y, H, s, px, fondo = "#5ce611", tinta = "#0b1220") => { x.fillStyle = fondo; rr(x, 130, Y, 820, H, H / 2); x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.beginPath(); x.roundRect(130, Y, 820, H, H / 2); x.stroke(); txt(x, s, 540, Y + H / 2 + 5, 900, px, tinta, "center"); };
// ---- el celular a pantalla llena (Q1c, Q2c): un plano pegado a la cámara ----
const celT = lienzo(1080, 1920, () => {});
const CELU = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: celT, depthTest: false, toneMapped: false })); CELU.renderOrder = 30; CELU.layers.set(1); camera.add(CELU);
const baseCel = (x, a, b) => {
  x.fillStyle = "#2c4268"; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = "rgba(5,10,20,0.45)"; rr(x, 78, 136, 960, 1690, 104); x.fillStyle = "#0b1220"; rr(x, 60, 110, 960, 1690, 104); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(63, 113, 954, 1684, 101); x.stroke();
  x.fillStyle = "#efeee5"; rr(x, 92, 142, 896, 1626, 76); x.save(); x.beginPath(); x.roundRect(92, 142, 896, 1626, 76); x.clip(); x.fillStyle = "#16243d"; x.fillRect(92, 142, 896, 340); x.fillStyle = "#5ce611"; x.fillRect(92, 482, 896, 12); x.restore();
  x.fillStyle = "#0b1220"; rr(x, 430, 158, 220, 44, 22);
  txt(x, a, 140, 300, 900, 84, "#efeee5"); txt(x, b, 140, 410, 800, 58, "#5ce611"); x.fillStyle = "#b4b2a3"; rr(x, 400, 1728, 280, 14, 7);
};
const chapa = (x, Y, H, fondo) => { x.fillStyle = fondo; rr(x, 126, Y, 828, H, 48); };
// Q1c · el celular de Nati. paso 0: la ficha · 1: el aviso ámbar · 2: avisado · 3: el de enfrente
function dibujarCelNati(paso, u, p1, p2) {
  const k = `n|${paso}|${Math.round(u * 12)}|${p1}|${p2}`; if (yaDib(celT, k)) return; const { x } = celT.userData; const e = 0.85 + 0.15 * bk(u);
  if (paso === 3) {
    baseCel(x, "Enfrente", "Sin vendedor"); x.save(); x.translate(540, 880); x.scale(e, e); x.translate(-540, -880);
    chapa(x, 580, 640, "#ffffff"); x.strokeStyle = "#3fa60a"; x.lineWidth = 12; x.beginPath(); x.roundRect(126, 580, 828, 640, 48); x.stroke(); x.save(); x.translate(0, 40);
    // la fachada del bar
    x.fillStyle = "#16243d"; rr(x, 330, 720, 420, 190, 20); for (let i = 0; i < 6; i++) { x.fillStyle = i % 2 ? "#efeee5" : "#5ce611"; x.fillRect(310 + i * 77, 650, 77, 84); } x.fillStyle = "#f5b82e"; x.fillRect(370, 762, 130, 100); x.fillStyle = "#c89a64"; x.fillRect(570, 762, 110, 148);
    x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.strokeRect(310, 650, 462, 84); txt(x, "Bar Walter", 540, 1040, 900, 122, "#0b1220", "center"); x.restore(); x.restore();
    boton(x, 1310, 230, "Visitar", 110); celT.needsUpdate = true; return;
  }
  baseCel(x, "Rotisería Graciela", "Celular de Nati");
  if (paso === 0) { chapa(x, 590, 560, "#ffffff"); txt(x, "Bidón 5 L", 190, 730, 800, 92, "#4a586e"); txt(x, "$ 540", 190, 950, 900, 236); boton(x, 1280, 250, "Pasar precio", 108); pulsoV(x, 540, 1405, p1, 2.2); }
  else {
    x.save(); x.translate(540, 800); x.scale(paso === 1 ? e : 1, paso === 1 ? e : 1); x.translate(-540, -800); chapa(x, 560, 520, AMBAR); x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.beginPath(); x.roundRect(126, 560, 828, 520, 48); x.stroke();
    x.fillStyle = "#0b1220"; x.beginPath(); x.moveTo(250, 606); x.lineTo(322, 734); x.lineTo(178, 734); x.closePath(); x.lineJoin = "round"; x.lineWidth = 16; x.strokeStyle = "#0b1220"; x.stroke(); x.fill(); txt(x, "!", 250, 696, 900, 92, AMBAR, "center");
    txt(x, "Ya la atiende", 360, 680, 900, 76); txt(x, "Nico", 180, 840, 900, 176); txt(x, "Lunes: le pasó $ 540", 180, 990, 800, 68); x.restore();
    if (paso === 1) { boton(x, 1180, 210, "Avisarle a Nico", 92); pulsoV(x, 540, 1285, p2, 2.2); }
    else { x.save(); x.translate(540, 1290); x.scale(e, e); x.translate(-540, -1290); chapa(x, 1120, 270, "#16243d"); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(246, 1256, 76, 0, 7); x.fill(); tilde(x, 249, 1261, 78, "#0b1220", 22); txt(x, "Avisado", 356, 1202, 900, 104, "#5ce611"); txt(x, "por WhatsApp", 356, 1316, 800, 76, "#efeee5"); x.restore(); }
  }
  celT.needsUpdate = true;
}
// Q2c · el celular de Nico: la ficha con su nombre y el pedido (u: entra "Pedido ✓")
function dibujarCelNico(u, p) {
  const k = `p|${Math.round(u * 12)}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x, "Rotisería Graciela", "Su vendedor: Nico");
  chapa(x, 560, 340, "#ffffff"); txt(x, "Su precio", 180, 650, 800, 70, "#4a586e"); txt(x, "$ 540", 180, 790, 900, 168);
  chapa(x, 930, 340, "#ffffff"); txt(x, "40 bidones", 180, 1020, 800, 70, "#4a586e"); txt(x, "$ 21.600", 180, 1160, 900, 160);
  if (u <= 0) { boton(x, 1330, 240, "Mandar pedido", 96); pulsoV(x, 540, 1450, p, 2.2); } else { const s = 0.8 + 0.2 * bk(u); x.save(); x.translate(540, 1450); x.scale(s, s); x.translate(-540, -1450); x.fillStyle = "#16243d"; rr(x, 130, 1330, 820, 240, 60); txt(x, "Pedido", 210, 1455, 900, 134, "#5ce611"); tilde(x, 838, 1449, 110, "#5ce611", 32); x.restore(); }
  celT.needsUpdate = true;
}
function ponerCelu(on) { CELU.visible = on; if (!on) return; const k = halfK(); CELU.position.set(0, 0, -1); CELU.scale.set(1080 * k, 1920 * k, 1); }
// ---- Q4 · el panel del monitor, en la mitad de arriba ----
const panT = lienzo(1080, 960, () => {});
const PANEL = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: panT, depthTest: false, toneMapped: false })); PANEL.renderOrder = 30; PANEL.layers.set(1); camera.add(PANEL);
function dibujarPanelV(u) {
  const k = `v|${Math.round(u * 12)}`; if (yaDib(panT, k)) return; const { x } = panT.userData;
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, 1080, 960); x.fillStyle = "#efeee5"; rr(x, 34, 96, 1012, 836, 30); x.save(); x.beginPath(); x.roundRect(34, 96, 1012, 836, 30); x.clip(); x.fillStyle = "#16243d"; x.fillRect(34, 96, 1012, 214); x.fillStyle = "#5ce611"; x.fillRect(34, 306, 1012, 10); x.restore();
  txt(x, "Clientes por vendedor", 540, 246, 900, 76, "#efeee5", "center");
  const fila = (X, n, c) => { x.fillStyle = "#ffffff"; rr(x, X, 344, 470, 132, 32); txt(x, n, X + 36, 412, 800, 76, "#4a586e"); txt(x, c, X + 434, 414, 900, 108, "#0b1220", "right"); }; fila(62, "Nico", "62"); fila(548, "Nati", "59");
  x.fillStyle = "#ffffff"; rr(x, 62, 496, 956, 116, 32); txt(x, "Bar Walter · nuevo", 98, 556, 900, 74); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(944, 554, 42, 0, 7); x.fill(); tilde(x, 946, 557, 44, "#0b1220", 13);
  // u 0: "20" grande · 0..0.5 el tachón · 0.5..1 entra el "0"
  x.fillStyle = "#16243d"; rr(x, 62, 632, 956, 276, 40); txt(x, "Clientes con", 104, 724, 900, 68, "#efeee5"); txt(x, "dos vendedores", 104, 816, 900, 68, "#efeee5");
  const raya = (cx, cy, an, uu, lw) => { x.strokeStyle = "#f0897b"; x.lineWidth = lw; x.lineCap = "round"; x.beginPath(); x.moveTo(cx - an / 2, cy + an * 0.12); x.lineTo(lerp(cx - an / 2, cx + an / 2, uu), lerp(cy + an * 0.12, cy - an * 0.12, uu)); x.stroke(); };
  if (u < 0.5) { txt(x, "20", 868, 778, 900, 190, "#efeee5", "center"); if (u > 0) raya(868, 772, 250, u * 2, 24); }
  else { txt(x, "20", 752, 700, 900, 82, "#b9c0cc", "center"); raya(752, 698, 118, 1, 12); const s = 0.5 + 0.5 * bk(u * 2 - 1); x.save(); x.translate(900, 780); x.scale(s, s); txt(x, "0", 0, 0, 900, 270, "#5ce611", "center"); x.restore(); }
  panT.needsUpdate = true;
}
function ponerPanel(on, z = 1) { PANEL.visible = on; if (!on) return; const k = halfK(); PANEL.position.set(0, 480 * k, -1); PANEL.scale.set(1080 * k * z, 960 * k * z, 1); }
// ---- P5 / Q5 · la llamada en altavoz de Graciela, en el celular del escritorio ----
function dibujarLlamada(cv) {   // apaisada
  const { x } = llamadaT.userData, w = 1456, h = 720; x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h);
  x.save(); x.beginPath(); x.arc(320, 360, 236, 0, 7); x.clip(); x.drawImage(cv, 84, 124, 472, 472); x.restore(); x.strokeStyle = "#5ce611"; x.lineWidth = 18; x.beginPath(); x.arc(320, 360, 236, 0, 7); x.stroke();
  x.fillStyle = "#5ce611"; rr(x, 640, 84, 640, 136, 68); txt(x, "En altavoz", 960, 156, 900, 100, "#0b1220", "center"); txt(x, "Rotisería", 640, 350, 900, 160, "#efeee5"); txt(x, "Graciela", 640, 530, 900, 160, "#efeee5"); llamadaT.needsUpdate = true;
}
