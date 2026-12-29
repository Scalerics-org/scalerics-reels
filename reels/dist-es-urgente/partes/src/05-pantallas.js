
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
// ---- el celular a pantalla llena (1080 x 1920): dos planos opacos pegados a la cámara (el de Graciela y el de Héctor, para el barrido); la mano va por delante ----
const mkPant = (tex) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); p.renderOrder = 30; p.layers.set(1); camera.add(p); return p; };
const celT = lienzo(1080, 1920, () => {}), celT2 = lienzo(1080, 1920, () => {}), CELU = mkPant(celT), CELU2 = mkPant(celT2);
const ponerPant = (p, on, dx = 0) => { p.visible = on; if (!on) return; const k = halfK(); p.position.set(dx * k, 0, -1); p.scale.set(1080 * k, 1920 * k, 1); };
// el marco: fondo navy claro, cuerpo negro, pantalla crema con cabecera navy. Zona útil: x 66..1014, y 176..1770
function marco(x, hc) {
  x.fillStyle = "#2c4268"; x.fillRect(0, 0, 1080, 1920); x.fillStyle = "#0b1220"; rr(x, 34, 144, 1012, 1660, 104); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(37, 147, 1006, 1654, 101); x.stroke();
  x.fillStyle = "#efeee5"; rr(x, 66, 176, 948, 1596, 76); x.save(); x.beginPath(); x.roundRect(66, 176, 948, 1596, 76); x.clip(); x.fillStyle = "#16243d"; x.fillRect(66, 176, 948, hc); x.fillStyle = "#5ce611"; x.fillRect(66, 176 + hc, 948, 12); x.restore(); x.fillStyle = "#0b1220"; rr(x, 430, 192, 220, 38, 19);
}
const txtA = (x, s, X, Y, w, px, ancho, color, al = "left") => { x.textBaseline = "middle"; x.textAlign = al; x.fillStyle = color; ajustar(x, s, w, px, ancho); x.fillText(s, X, Y); x.textAlign = "left"; };
// Q1c · ¿Para qué día? Cuatro renglones. sel = el tocado, u = cómo entra el tilde, comp = el martes se apaga (0..1), p = el pulso
const REN = { y0: 668, h: 206, paso: 220 }, renY = (i) => REN.y0 + i * REN.paso + REN.h / 2;
const DIAS_G = [["Martes", "Queda 1 lugar"], ["Miércoles", "Queda 1 lugar"], ["Jueves", "Quedan 2 lugares"], ["Viernes", "Quedan 2 lugares"]];
const DIAS_H = [DIAS_G[0], DIAS_G[1], DIAS_G[2], ["Viernes", "Queda 1 lugar"]];
function dibujarDias(tex, quien, sub, dias, sel, u, comp, p, banner) {
  const k = `dia|${quien}|${sel}|${Math.round(u * 12)}|${Math.round(comp * 10)}|${p}`; if (yaDib(tex, k)) return; const { x } = tex.userData; marco(x, 262);
  txtA(x, "Distribuidora Rubén", 112, 296, 900, 76, 850, "#efeee5"); txtA(x, quien, 112, 378, 800, 56, 850, "#5ce611"); if (sub) txtA(x, sub, 976, 378, 800, 48, 470, "#efeee5", "right");
  txtA(x, "¿Para qué día?", 540, 562, 900, 128, 880, "#0b1220", "center");
  dias.forEach(([d, l], i) => {
    const y = REN.y0 + i * REN.paso, s = sel === i && u > 0, off = s ? comp : 0; x.save(); x.translate(540, y + REN.h / 2); if (s) { const e = 1 + 0.025 * Math.sin(Math.min(1, u) * Math.PI); x.scale(e, e); }
    x.fillStyle = s ? (off > 0.5 ? "#c3c4bd" : "#5ce611") : "#ffffff"; rr(x, -434, -REN.h / 2, 868, REN.h, 44); x.strokeStyle = s ? (off > 0.5 ? "#8d96a5" : "#0b1220") : "#c9c6b8"; x.lineWidth = s ? 12 : 6; x.beginPath(); x.roundRect(-434, -REN.h / 2, 868, REN.h, 44); x.stroke();
    const t1 = off > 0.5 ? "#5d6675" : "#0b1220"; txt(x, d, -386, -34, 900, 96, t1); txt(x, off > 0.5 ? "Completo" : l, -386, 56, 800, off > 0.5 ? 66 : 58, off > 0.5 ? "#5d6675" : s ? "#0b1220" : "#2b4775");
    if (s && off <= 0.5) { const e = bk(u); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(342, 0, 62 * e, 0, 7); x.fill(); if (e > 0.3) tilde(x, 344, 4, 62 * e, "#5ce611", 17 * e); } else if (!s) { x.strokeStyle = "#b4b2a3"; x.lineWidth = 9; x.beginPath(); x.arc(342, 0, 46, 0, 7); x.stroke(); }
    else { x.fillStyle = "#5d6675"; rr(x, 304, -16, 76, 62, 12); x.strokeStyle = "#5d6675"; x.lineWidth = 11; x.beginPath(); x.arc(342, -18, 25, Math.PI, 0); x.stroke(); }
    x.restore();
  });
  pulsoV(x, 800, renY(sel < 0 ? 0 : sel), p, 2);
  const b = sg(u, 0.35, 1); if (b > 0) { const e = 0.85 + 0.15 * bk(b); x.save(); x.translate(540, 1638); x.scale(e, e); x.fillStyle = "#0b1220"; rr(x, -434, -76, 868, 152, 46); txtA(x, banner, -384, 4, 900, 74, 640, "#5ce611"); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(342, 0, 48, 0, 7); x.fill(); tilde(x, 344, 3, 48, "#0b1220", 14); x.restore(); }
  tex.needsUpdate = true;
}
// Q2t · la tablet del depósito: HOY 4, Súper Héctor primero; abajo, los otros días
function dibujarHoy(u) {
  const k = `hoy|${Math.round(u * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marco(x, 196); txtA(x, "Entregas del martes", 112, 312, 900, 78, 850, "#efeee5");
  x.fillStyle = "#5ce611"; rr(x, 106, 424, 868, 400, 56); x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.beginPath(); x.roundRect(106, 424, 868, 400, 56); x.stroke(); txt(x, "HOY", 156, 634, 900, 226); const e = 0.8 + 0.2 * bk(u); x.save(); x.translate(816, 634); x.scale(e, e); txt(x, "4", 0, 0, 900, 340, "#0b1220", "center"); x.restore();
  [["Súper Héctor", "30 cajas"], ["Cafetería Marta", "12 cajas"], ["Panadería Rosa", "18 cajas"], ["Kiosco Susana", "24 cajas"]].forEach(([a, b], i) => { const p0 = i === 0, y = [862, 1086, 1236, 1386][i], h = p0 ? 204 : 134; x.fillStyle = "#ffffff"; rr(x, 106, y, 868, h, 36); if (p0) { x.strokeStyle = "#3fa60a"; x.lineWidth = 12; x.beginPath(); x.roundRect(106, y, 868, h, 36); x.stroke(); } x.fillStyle = "#16243d"; x.beginPath(); x.arc(p0 ? 192 : 176, y + h / 2, p0 ? 56 : 40, 0, 7); x.fill(); txt(x, String(i + 1), p0 ? 192 : 176, y + h / 2 + 4, 900, p0 ? 72 : 50, "#5ce611", "center"); if (p0) { txt(x, a, 280, y + 68, 900, 84); txt(x, b, 280, y + 150, 800, 60, "#2b4775"); } else { txt(x, a, 246, y + h / 2 + 3, 800, 54); txt(x, b, 936, y + h / 2 + 3, 700, 48, "#2b4775", "right"); } });
  x.fillStyle = "#16243d"; rr(x, 106, 1548, 868, 148, 40); ["Miércoles 3", "Jueves 2", "Viernes 3"].forEach((s, i) => txt(x, s, [266, 554, 808][i], 1625, 800, 50, "#efeee5", "center")); celT.needsUpdate = true;
}
// la tablet en la mano: la misma lista, simplificada (martes = Darío, miércoles = Rubén: ayer, completo)
function dibujarTab(dia) {
  if (yaDib(tabT, dia)) return; const { x } = tabT.userData, w = 840; x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1120); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 180); x.fillStyle = "#5ce611"; x.fillRect(0, 180, w, 14); txt(x, "Entregas", 48, 96, 900, 104, "#efeee5");
  x.fillStyle = "#5ce611"; rr(x, 40, 240, w - 80, 330, 44); txt(x, "HOY", 84, 412, 900, 200); txt(x, dia === "mar" ? "4" : "3", 690, 412, 900, 270, "#0b1220", "center"); const L = dia === "mar" ? [["Miércoles", "3"], ["Jueves", "2"], ["Viernes", "3"]] : [["Jueves", "2"], ["Viernes", "3"], ["Ayer", "Completo"]];
  L.forEach(([a, b], i) => { const y = 610 + i * 166; x.fillStyle = i === 2 && dia !== "mar" ? "#c3c4bd" : "#ffffff"; rr(x, 40, y, w - 80, 146, 34); txt(x, a, 80, y + 76, 800, 84); txt(x, b, w - 156, y + 76, 900, b.length > 2 ? 72 : 84, "#0b1220", "right"); }); tabT.needsUpdate = true;
}
