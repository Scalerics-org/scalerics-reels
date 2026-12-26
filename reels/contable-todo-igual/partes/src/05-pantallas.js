// =====================================================================================================
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir)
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
const sello = (x, cx, cy, r) => { x.fillStyle = "#0b1220"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); txt(x, "EA", cx, cy + r * 0.07, 900, r * 0.92, "#5ce611", "center"); };
// ---- el celular a pantalla llena: un plano pegado a la cámara ----
const celT = lienzo(1080, 1920, () => {});
const CELU = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: celT, transparent: true, depthTest: false, toneMapped: false })); CELU.renderOrder = 30; CELU.layers.set(1); camera.add(CELU);
const X0 = 78, X1 = 1002, Y0 = 118, Y1 = 1792;   // la pantalla útil
function marco(x) {
  x.clearRect(0, 0, 1080, 1920); x.fillStyle = "#dcd8c6"; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = "rgba(11,18,32,0.35)"; rr(x, 62, 104, 984, 1734, 108); x.fillStyle = "#2f5a1c"; rr(x, 42, 82, 996, 1746, 110); x.fillStyle = "#0b1220"; rr(x, 56, 96, 968, 1718, 98);
  x.fillStyle = "#efeee5"; rr(x, X0, Y0, X1 - X0, Y1 - Y0, 76);
}
const cabCel = (x, alto, color = "#16243d") => { x.save(); x.beginPath(); x.roundRect(X0, Y0, X1 - X0, Y1 - Y0, 76); x.clip(); x.fillStyle = color; x.fillRect(X0, Y0, X1 - X0, alto); x.fillStyle = "#5ce611"; x.fillRect(X0, Y0 + alto, X1 - X0, 10); x.restore(); x.fillStyle = "#0b1220"; rr(x, 430, 134, 220, 40, 20); };
// 1 · el mensaje de WhatsApp del estudio, con el botón que abre la lista (genérico, sin logo)
function dibujarMensaje(p) {
  const k = `m|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marco(x); cabCel(x, 232);
  sello(x, 172, 262, 62); x.strokeStyle = "#5ce611"; x.lineWidth = 6; x.beginPath(); x.arc(172, 262, 62, 0, 7); x.stroke();
  txt(x, "Estudio Adriana", 262, 232, 900, 74, "#efeee5"); txt(x, "Mensaje de WhatsApp", 262, 308, 700, 52, "#5ce611");
  x.fillStyle = "#d9d7c9"; rr(x, 400, 396, 280, 74, 37); txt(x, "Hoy 9:12", 540, 435, 700, 48, "#3a4256", "center");
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 7; x.beginPath(); x.roundRect(110, 510, 850, 890, [12, 56, 56, 56]); x.fill(); x.stroke();
  txt(x, "Marcelo, antes de", 164, 606, 800, 82); txt(x, "los sueldos:", 164, 706, 800, 82); txt(x, "¿cómo estuvo", 164, 846, 900, 96); txt(x, "tu gente en", 164, 962, 900, 96); txt(x, "noviembre?", 164, 1078, 900, 96);
  x.fillStyle = "#5ce611"; rr(x, 150, 1176, 770, 176, 60); x.strokeStyle = "#0b1220"; x.lineWidth = 9; x.beginPath(); x.roundRect(150, 1176, 770, 176, 60); x.stroke(); txt(x, "Abrir la lista", 535, 1268, 900, 96, "#0b1220", "center");
  pulsoV(x, 884, 1300, p, 0.8);
  x.fillStyle = "#ffffff"; x.strokeStyle = "#b4b2a3"; x.lineWidth = 6; x.beginPath(); x.roundRect(110, 1600, 700, 120, 60); x.fill(); x.stroke(); txt(x, "Mensaje", 164, 1662, 700, 56, "#8a93a3"); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(896, 1660, 60, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.beginPath(); x.moveTo(872, 1630); x.lineTo(930, 1660); x.lineTo(872, 1690); x.closePath(); x.fill();
  celT.needsUpdate = true;
}
// 2 · la lista de la gente: cada fila arranca con cuatro opciones; al tocar queda la elegida. El botón cuenta las que faltan
const GENTE = [["Nadia", 1, "Faltó", "6 días"], ["Brian", 2, "Horas extra", "8 horas"], ["Rodrigo", 3, "Ya no trabaja", "desde setiembre"], ["Elena", 0, "Sin novedades"], ["Tito", 0, "Sin novedades"], ["Luján", 0, "Sin novedades"]];
const OPC = ["Sin novedades", "Faltó / licencia", "Horas extra", "Ya no trabaja"];
const AF = 128, AA = 316, GAPF = 10, YL = 356;   // alto de fila cerrada, abierta, separación, arranque
// n: cuántas ya están; ab: 0..1 cuánto se abrió la fila n; pt: el toque en la opción de la fila n; pc: el toque en Confirmar; pe: en "+ Entró alguien"
function dibujarLista(n, ab, pt, pc = -1, pe = -1, dic = 0) {
  const k = `l|${n}|${Math.round(ab * 14)}|${pt}|${pc}|${pe}|${dic}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marco(x); cabCel(x, 216);
  txt(x, "Panadería Marcelo", 124, 232, 900, 78, "#efeee5"); txt(x, dic ? "Diciembre" : "Noviembre", 124, 304, 800, 56, "#5ce611"); txt(x, "Tu gente", 956, 304, 700, 50, "#b9c3d3", "right");
  let y = YL, toque = null;
  // dic: 1 = diciembre, cinco sin marcar · 2 = ya se sumó la fila de Rodrigo
  (dic ? [...GENTE.filter(([g]) => g !== "Rodrigo"), ...(dic === 2 ? [["Rodrigo", 0, "", ""]] : [])] : GENTE).forEach(([nom, op, est, det], i) => {
    const hecho = i < n, act = !dic && i === n, nuevo = dic === 2 && i === 5, h = act ? lerp(AF, AA, ab) : AF, nov = op > 0;
    x.fillStyle = hecho ? (nov ? "#fff3cf" : "#e3f7d4") : "#ffffff"; x.strokeStyle = act || nuevo ? "#5ce611" : hecho ? (nov ? "#c99a2e" : "#3fa60a") : "#c9c6b8"; x.lineWidth = act || nuevo ? 12 : 6; x.beginPath(); x.roundRect(104, y, 872, h, 34); x.fill(); x.stroke();
    x.fillStyle = act || nuevo ? "#5ce611" : "#16243d"; x.beginPath(); x.arc(174, y + 64, 42, 0, 7); x.fill(); txt(x, nom[0], 174, y + 68, 900, 54, act || nuevo ? "#0b1220" : "#efeee5", "center");
    txt(x, nom, 238, y + 68, 900, act ? 80 : 68);
    if (hecho) { if (det) { txt(x, est, 946, y + 42, 900, 52, "#0b1220", "right"); txt(x, det, 946, y + 94, 700, 46, "#5b4310", "right"); } else { txt(x, est, 868, y + 68, 800, 50, "#1f5a06", "right"); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(920, y + 64, 30, 0, 7); x.fill(); tilde(x, 921, y + 66, 32, "#0b1220", 9); } }
    if (act && ab > 0.2) { x.save(); x.beginPath(); x.rect(104, y, 872, h - 8); x.clip(); x.globalAlpha = sg(ab, 0.2, 0.6); OPC.forEach((o, j) => { const X = 128 + (j % 2) * 414, Y = y + 122 + Math.floor(j / 2) * 92, on = pt >= 0 && j === op; x.fillStyle = on ? "#5ce611" : "#efeee5"; rr(x, X, Y, 402, 82, 26); x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(X, Y, 402, 82, 26); x.stroke(); txt(x, o, X + 201, Y + 43, 800, ajustar(x, o, 800, 48, 366), "#0b1220", "center"); if (on) toque = [X + 396, Y + 84]; }); x.restore(); }
    y += h + GAPF;
  });
  y += 6; x.setLineDash([18, 14]); x.strokeStyle = pe >= 0 ? "#0b1220" : "#16243d"; x.lineWidth = 6; x.fillStyle = pe >= 0 ? "#5ce611" : "rgba(255,255,255,0)"; x.beginPath(); x.roundRect(104, y, 872, 104, 34); x.fill(); x.stroke(); x.setLineDash([]); txt(x, "+ Entró alguien", 540, y + 55, 900, 62, "#16243d", "center"); if (pe >= 0) pulsoV(x, 872, y + 56, pe, 1.1);
  const f = (dic === 1 ? 5 : 6) - n, on = f === 0, yb = 1486; x.fillStyle = on ? "#5ce611" : "#c9c6b8"; rr(x, 104, yb, 872, 152, 60); if (on) { x.strokeStyle = "#0b1220"; x.lineWidth = 9; x.beginPath(); x.roundRect(104, yb, 872, 152, 60); x.stroke(); }
  txt(x, on ? "Confirmar" : `Confirmar · faltan ${f}`.replace("faltan 1", "falta 1"), 540, yb + 80, 900, on ? 92 : 66, on ? "#0b1220" : "#5a5f6b", "center"); pulsoV(x, 878, yb + 78, pc, 1.3);
  x.fillStyle = "#b4b2a3"; rr(x, 400, 1744, 280, 14, 7);
  if (toque) pulsoV(x, toque[0], toque[1], pt, 0.62);   // (r2) entero, encima de las filas y al costado del texto
  celT.needsUpdate = true;
}
// 3 · confirmado
function dibujarEnviado(u) {
  const k = `e|${Math.round(u * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marco(x); cabCel(x, 216);
  txt(x, "Panadería Marcelo", 124, 232, 900, 78, "#efeee5"); txt(x, "Noviembre", 124, 304, 800, 56, "#5ce611");
  const s = 0.7 + 0.3 * bk(u); x.save(); x.translate(540, 700); x.scale(s, s); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(0, 0, 170, 0, 7); x.fill(); tilde(x, 6, 10, 170, "#0b1220", 42); x.restore();
  txt(x, "Enviado", 540, 1000, 900, 150, "#0b1220", "center"); txt(x, "al estudio", 540, 1140, 900, 120, "#0b1220", "center");
  x.fillStyle = "#16243d"; rr(x, 120, 1290, 840, 230, 50); txt(x, "Podés cambiarlo", 540, 1362, 800, 70, "#efeee5", "center"); txt(x, "hasta el lunes 30", 540, 1450, 900, 76, "#5ce611", "center"); celT.needsUpdate = true;
}
function ponerCelu(on, k2 = 1, dy = 0) { CELU.visible = on; if (!on) return; const k = halfK(); CELU.position.set(0, -dy * k, -1); CELU.scale.set(1080 * k * k2, 1920 * k * k2, 1); }
// ---- las pantallas chicas (en la mano o en el escritorio) ----
function dibujarPantA(modo) {   // llamada · audio · una hora ("11:00")
  if (yaDib(pantA, modo)) return; const { x } = pantA.userData; x.fillStyle = "#16243d"; x.fillRect(0, 0, CW, CH); x.fillStyle = "#0b1220"; x.fillRect(0, 0, CW, 130);
  if (modo.includes(":")) { txt(x, modo, CW / 2, 420, 900, 210, "#efeee5", "center"); }
  else { avatarCirc(x, CW / 2, 430, 190); txt(x, "Marcelo", CW / 2, 740, 900, 130, "#efeee5", "center"); if (modo === "llamada") { txt(x, "en altavoz", CW / 2, 870, 800, 88, "#5ce611", "center"); x.fillStyle = "#c7655b"; x.beginPath(); x.arc(CW / 2, 1090, 96, 0, 7); x.fill(); } else { x.fillStyle = "#5ce611"; rr(x, 60, 880, CW - 120, 210, 80); x.fillStyle = "#0b1220"; for (let i = 0; i < 17; i++) { const h = 40 + Math.abs(Math.sin(i * 0.9)) * 100; rr(x, 120 + i * 30, 985 - h / 2, 16, h, 8); } } }
  pantA.needsUpdate = true;
}
function dibujarPantM(modo) {   // llamada · reposo · mensaje · lista (noviembre) · lista12 (diciembre)
  if (yaDib(pantMar, modo)) return; const { x } = pantMar.userData; x.fillStyle = "#efeee5"; x.fillRect(0, 0, CW, CH); x.fillStyle = modo === "reposo" ? "#efeee5" : "#16243d"; x.fillRect(0, 0, CW, 210);
  if (modo === "reposo") { x.fillStyle = "#16243d"; x.fillRect(0, 0, CW, CH); txt(x, "9:12", CW / 2, 420, 900, 230, "#efeee5", "center"); }
  else if (modo === "llamada") { x.fillStyle = "#16243d"; x.fillRect(0, 0, CW, CH); sello(x, CW / 2, 400, 190); x.strokeStyle = "#5ce611"; x.lineWidth = 14; x.beginPath(); x.arc(CW / 2, 400, 190, 0, 7); x.stroke(); txt(x, "Adriana", CW / 2, 740, 900, 140, "#efeee5", "center"); txt(x, "en altavoz", CW / 2, 880, 800, 96, "#5ce611", "center"); x.fillStyle = "#c7655b"; x.beginPath(); x.arc(CW / 2, 1090, 96, 0, 7); x.fill(); }
  else if (modo === "mensaje") { sello(x, 110, 110, 70); x.fillStyle = "#ffffff"; rr(x, 50, 280, CW - 100, 560, 60); x.fillStyle = "#16243d"; for (let i = 0; i < 4; i++) rr(x, 100, 350 + i * 100, 540 - (i % 2) * 120, 50, 20); x.fillStyle = "#5ce611"; rr(x, 90, 700 + 180, CW - 180, 180, 70); }
  else { const dic = modo.startsWith("lista12"), fil = modo === "lista12" ? 5 : 6; txt(x, dic ? "Diciembre" : "Noviembre", 50, 110, 900, 100, "#5ce611"); for (let i = 0; i < fil; i++) { x.fillStyle = "#ffffff"; rr(x, 40, 250 + i * 128, CW - 80, 112, 30); x.fillStyle = "#16243d"; x.beginPath(); x.arc(104, 306 + i * 128, 38, 0, 7); x.fill(); rr(x, 170, 284 + i * 128, 260, 44, 16); } x.fillStyle = dic ? "#c9c6b8" : "#5ce611"; rr(x, 40, 1050, CW - 80, 170, 60); }
  pantMar.needsUpdate = true;
}
// ---- el panel "Novedades de noviembre" (monitor de Adriana). u: cuánto entró la respuesta de Súper Héctor ----
const XL = 62, XR = 1378;
function dibujarPanel(u) {
  const k = `p|${Math.round(u * 12)}`; if (yaDib(pantMon, k)) return; const { x } = pantMon.userData, w = MW, on = u > 0;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, MH); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 262); x.fillStyle = "#5ce611"; x.fillRect(0, 262, w, 12);
  txt(x, "Novedades de noviembre", XL, 84, 900, 92, "#efeee5"); txt(x, "Confirmaron", XL, 192, 800, 72, "#b9c3d3"); x.font = F(800, 72); const a = x.measureText("Confirmaron ").width; const e0 = on ? 1 + 0.1 * Math.sin(Math.PI * u) : 1; txt(x, on ? "24" : "23", XL + a, 188, 900, 116 * e0, "#5ce611"); x.font = F(900, 116); const b = x.measureText("24 ").width; txt(x, "de 25", XL + a + b, 192, 800, 72, "#b9c3d3");
  const FILAS = [["Panadería Marcelo", "3 novedades", 1], ["Ferretería Fernández", "Sin novedades", 1], ["Súper Héctor", on ? "Sin novedades" : "Recordatorio enviado", on], ["Taller Rolo", "Recordatorio enviado", 0]];
  FILAS.forEach(([n, est, ok], i) => {
    const y = 296 + i * 224, nuevo = i === 2 && on; x.fillStyle = "#ffffff"; x.strokeStyle = ok ? "#3fa60a" : "#8a93a3"; x.lineWidth = nuevo ? 14 : 7; if (nuevo) x.fillStyle = "#e3f7d4"; x.beginPath(); x.roundRect(XL - 22, y, XR - XL + 44, 206, 34); x.fill(); x.stroke();
    txt(x, n, XL + 14, y + 60, 900, 78); x.font = F(800, 64); const tw = x.measureText(est).width + (ok ? 150 : 76); x.fillStyle = ok ? "#5ce611" : "#16243d"; rr(x, XL + 10, y + 110, tw, 84, 42); txt(x, est, XL + 48, y + 154, 800, 64, ok ? "#0b1220" : "#efeee5"); if (ok) tilde(x, XL + 10 + tw - 62, y + 152, 54, "#0b1220", 14);
  });
  pantMon.needsUpdate = true;
}
