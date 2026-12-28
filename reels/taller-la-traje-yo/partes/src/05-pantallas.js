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
const recta = (x, X, Y, W, H, R, borde, lw = 10) => { x.strokeStyle = borde; x.lineWidth = lw; x.beginPath(); x.roundRect(X, Y, W, H, R); x.stroke(); };
const VOSC = "#2f7d10", GRIS = "#3b4759", ROJO_T = "#a5473d";
// ---- a pantalla llena (1080 x 1920): un plano opaco pegado a la cámara ----
const celT = lienzo(1080, 1920, () => {});
const CELU = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: celT, toneMapped: false })); CELU.renderOrder = 30; CELU.layers.set(1); camera.add(CELU);
function ponerCelu(on, z = 1) { CELU.visible = on; if (!on) return; const k = halfK() * z; CELU.position.set(0, 0, -1); CELU.scale.set(1080 * k, 1920 * k, 1); }
// el marco del celular: útil x 92..988, y 262..1690. Cabecera navy con dos renglones
function marco(x, a, b, { pxA = 90, pxB = 62, colB = "#5ce611", bg = "#2c4268" } = {}) {
  x.fillStyle = bg; x.fillRect(0, 0, 1080, 1920); x.fillStyle = "rgba(5,10,20,0.45)"; rr(x, 78, 196, 960, 1580, 104); x.fillStyle = "#0b1220"; rr(x, 60, 170, 960, 1580, 104); recta(x, 63, 173, 954, 1574, 101, "#5b78a6", 6);
  x.fillStyle = "#efeee5"; rr(x, 92, 202, 896, 1516, 76); x.save(); x.beginPath(); x.roundRect(92, 202, 896, 1516, 76); x.clip(); x.fillStyle = "#16243d"; x.fillRect(92, 202, 896, 318); x.fillStyle = "#5ce611"; x.fillRect(92, 520, 896, 12); x.restore();
  x.fillStyle = "#0b1220"; rr(x, 430, 218, 220, 40, 20); txt(x, a, 138, 350, 900, pxA, "#efeee5"); txt(x, b, 138, 454, 800, pxB, colB); x.fillStyle = "#b4b2a3"; rr(x, 400, 1680, 280, 14, 7);
}
// la caja con su etiqueta, dibujada (la foto que manda Walter)
function fotoCaja(x, X, Y, W, H, cod, fondo = "#1d2f50") {
  x.save(); x.beginPath(); x.roundRect(X, Y, W, H, 40); x.clip(); x.fillStyle = fondo; x.fillRect(X, Y, W, H); x.fillStyle = "#efeee5"; x.fillRect(X, Y + H * 0.8, W, H * 0.2); const bx = X + W * 0.09, by = Y + H * 0.1, bw = W * 0.82, bh = H * 0.8; x.fillStyle = "rgba(5,10,20,0.35)"; x.fillRect(bx + 14, by + 16, bw, bh); x.fillStyle = "#cfa869"; x.fillRect(bx, by, bw, bh); x.fillStyle = "#5ce611"; x.fillRect(X + W / 2 - 46, by, 92, bh * 0.16);
  x.fillStyle = "#ffffff"; rr(x, bx + 34, by + bh * 0.2, bw - 68, bh * 0.7, 20); txt(x, cod, X + W / 2, by + bh * 0.45, 900, Math.min(160, bh * 0.4), "#0b1220", "center"); { semilla = 33; let q = bx + 90; x.fillStyle = "#0b1220"; while (q < bx + bw - 100) { const a = 5 + az() * 12; x.fillRect(q, by + bh * 0.68, a, bh * 0.15); q += a + 6 + az() * 10; } } x.restore(); recta(x, X, Y, W, H, 40, "#0b1220", 10);
}
// P3i · la tienda (genérica): "Compatible con tu auto ✓" → el dedo baja un renglón → "Tu auto guardado: Sedán rojo 2009". v: 0..1 el desplazamiento; s: el recuadro se marca
function dibujarTienda(v, s) {
  const k = `t|${Math.round(v * 30)}|${Math.round(s * 10)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marco(x, "Discos de freno", "Tu compra en internet", { colB: "#c9ccd2" });
  x.save(); x.beginPath(); x.rect(92, 532, 896, 1140); x.clip(); x.translate(0, -466 * v);
  x.save(); x.translate(540, 770); x.scale(2.05, -2.05); x.fillStyle = "#8f98a3"; x.beginPath(); x.arc(0, 0, 92, 0, 7); x.fill(); x.fillStyle = "#b9c0c8"; x.beginPath(); x.arc(0, 0, 84, 0, 7); x.fill(); x.fillStyle = "#dde2e7"; x.beginPath(); x.arc(0, 0, 50, 0, 7); x.fill(); x.restore();   // el disco del aviso, de costado los agujeros no se ven: sería el chiste antes de tiempo
  x.fillStyle = "#5ce611"; rr(x, 122, 1010, 836, 300, 56); recta(x, 122, 1010, 836, 300, 56, "#0b1220", 12); txt(x, "Compatible", 176, 1100, 900, 112); txt(x, "con tu auto", 176, 1222, 900, 100); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(866, 1222, 58, 0, 7); x.fill(); tilde(x, 868, 1226, 58, "#5ce611", 17);
  const e = 1 + 0.03 * Math.sin(Math.PI * s); x.save(); x.translate(540, 1710); x.scale(e, e); x.fillStyle = "#ffffff"; rr(x, -418, -340, 836, 760, 56); recta(x, -418, -340, 836, 760, 56, s > 0 ? "#a5473d" : "#16243d", 14); txt(x, "Tu auto guardado:", 0, -254, 800, 82, GRIS, "center"); txt(x, "Sedán rojo", 0, -132, 900, 128, "#0b1220", "center"); txt(x, "2009", 0, 10, 900, 142, "#0b1220", "center"); dibujarSedan(x, 0, 330, 270); x.restore();
  x.restore(); celT.needsUpdate = true;
}
// Q1 · el presupuesto → toca "Los consigo yo" (p) → "Mandanos foto de la caja" (u)
function dibujarPres(ent, sel, p, u) {
  const k = `q1|${Math.round(ent * 12)}|${sel}|${p}|${Math.round(u * 14)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marco(x, "Mecánica Óscar", "Presupuesto · SBC 4127", { pxA: 96 });
  x.fillStyle = "#ffffff"; rr(x, 122, 562, 836, 470, 44); txt(x, "2 discos delanteros", 160, 632, 800, 66); txt(x, "$ 6.400", 920, 730, 900, 92, "#0b1220", "right");
  { const s = 0.92 + 0.08 * bk(ent); x.save(); x.translate(540, 892); x.scale(s, s); x.fillStyle = "#5ce611"; rr(x, -390, -104, 780, 212, 36); recta(x, -390, -104, 780, 212, 36, "#0b1220", 10); txt(x, "Código D4-256", 0, -42, 900, 92, "#0b1220", "center"); txt(x, "4 agujeros", 0, 56, 900, 84, "#0b1220", "center"); x.restore(); }
  x.fillStyle = "#ffffff"; rr(x, 122, 1050, 836, 118, 36); txt(x, "Mano de obra", 160, 1112, 800, 60); txt(x, "$ 2.400", 920, 1112, 900, 72, "#0b1220", "right");
  const bot = (y, t, on) => { x.fillStyle = on ? "#5ce611" : "#ffffff"; rr(x, 122, y, 836, 158, 60); recta(x, 122, y, 836, 158, 60, "#0b1220", 10); txt(x, t, 540, y + 83, 900, 78, "#0b1220", "center"); }; bot(1196, "Los pone el taller", false); bot(1376, "Los consigo yo", sel); pulsoV(x, 540, 1456, p, 2.4);
  if (u > 0) { x.save(); x.beginPath(); x.roundRect(92, 202, 896, 1516, 76); x.clip(); x.fillStyle = `rgba(11,18,32,${0.55 * u})`; x.fillRect(92, 202, 896, 1516); x.translate(0, 900 * (1 - eo(u))); x.fillStyle = "#16243d"; rr(x, 92, 860, 896, 900, 70); x.fillStyle = "#5ce611"; x.fillRect(92, 930, 0, 0); txt(x, "Mandanos foto", 540, 990, 900, 108, "#efeee5", "center"); txt(x, "de la caja", 540, 1118, 900, 128, "#5ce611", "center"); txt(x, "antes de venir", 540, 1240, 900, 100, "#efeee5", "center");
    x.fillStyle = "#5ce611"; rr(x, 390, 1370, 300, 214, 50); rr(x, 470, 1336, 140, 70, 24); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(540, 1480, 76, 0, 7); x.fill(); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(540, 1480, 44, 0, 7); x.fill(); x.restore(); }
  celT.needsUpdate = true;
}
// el aviso entrante del taller (Q3 y Q3b): la foto arriba y la respuesta enorme. ok: false | true; u: la respuesta entra; v: el turno (solo ok)
function dibujarResp(ok, u, v, p) {
  const k = `r|${ok}|${Math.round(u * 12)}|${Math.round(v * 12)}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marco(x, "Mecánica Óscar", "Tu foto de la caja", { pxA: 96 });
  fotoCaja(x, 122, 562, 836, ok ? 360 : 400, ok ? "D4-256" : "D5-280"); const s = 0.8 + 0.2 * bk(u);
  if (ok) {
    if (u > 0) { x.save(); x.translate(540, 1080); x.scale(s, s); x.fillStyle = "#5ce611"; rr(x, -418, -130, 836, 260, 60); recta(x, -418, -130, 836, 260, 60, "#0b1220", 12); txt(x, "Le sirve", -374, 6, 900, 142); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(336, 0, 62, 0, 7); x.fill(); tilde(x, 338, 5, 62, "#5ce611", 18); x.restore(); }
    txt(x, "Elegí tu turno", 540, 1296, 900, 88, "#0b1220", "center"); x.fillStyle = v > 0 ? "#16243d" : "#ffffff"; rr(x, 122, 1372, 836, 220, 56); recta(x, 122, 1372, 836, 220, 56, v > 0 ? "#5ce611" : "#0b1220", 12); txt(x, "Jueves 9:00", v > 0 ? 166 : 540, 1486, 900, 98, v > 0 ? "#efeee5" : "#0b1220", v > 0 ? "left" : "center"); if (v > 0) { const r = 56 * bk(v); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(870, 1482, r, 0, 7); x.fill(); tilde(x, 872, 1486, r, "#0b1220", 16); } pulsoV(x, 870, 1482, p, 2.0);
  } else if (u > 0) {
    x.save(); x.translate(540, 1130); x.scale(s, s); x.fillStyle = ROJO_T; rr(x, -418, -128, 836, 256, 60); recta(x, -418, -128, 836, 256, 60, "#0b1220", 12); txt(x, "No le sirve.", 0, 6, 900, 126, "#ffffff", "center"); x.restore();
    txt(x, "El tuyo lleva 4 agujeros.", 540, 1348, 900, 64, "#0b1220", "center"); txt(x, "Este trae 5:", 540, 1444, 800, 72, "#0b1220", "center"); txt(x, "es de otro auto.", 540, 1544, 900, 84, ROJO_T, "center");
  }
  celT.needsUpdate = true;
}
// ---- la tablet del taller, a pantalla llena ----
function marcoTab(x, a, b) {
  x.fillStyle = "#c9c6b8"; x.fillRect(0, 0, 1080, 1920); x.fillStyle = "rgba(5,10,20,0.35)"; rr(x, 44, 254, 1020, 1420, 70); x.fillStyle = "#0b1220"; rr(x, 26, 230, 1028, 1420, 70); x.fillStyle = "#efeee5"; rr(x, 66, 272, 948, 1336, 34);
  x.save(); x.beginPath(); x.roundRect(66, 272, 948, 1336, 34); x.clip(); x.fillStyle = "#16243d"; x.fillRect(66, 272, 948, b ? 250 : 210); x.fillStyle = "#5ce611"; x.fillRect(66, b ? 522 : 482, 948, 12); x.restore(); txt(x, a, 110, b ? 356 : 380, 900, 82, "#efeee5"); if (b) txt(x, b, 110, 462, 800, 64, "#5ce611");
}
// Q2 · los dos códigos lado a lado (uno abajo del otro). u1, u2: entran los renglones; m: se marca el "5"
function dibujarCompara(u1, u2, m, p = -1) {
  const k = `c|${Math.round(u1 * 12)}|${Math.round(u2 * 12)}|${Math.round(m * 12)}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marcoTab(x, "Foto del cliente", "SBC 4127 · Walter");
  const fila = (y, t, cod, n, u, mal) => { if (u <= 0) return; const s = 0.9 + 0.1 * bk(u); x.save(); x.translate(540, y); x.scale(s, s); x.fillStyle = "#ffffff"; rr(x, -440, -190, 880, 380, 48); recta(x, -440, -190, 880, 380, 48, mal ? ROJO_T : "#5ce611", 14); txt(x, t, -396, -122, 800, 60, GRIS); txt(x, cod, -396, -6, 900, 128); txt(x, "agujeros", -396, 118, 900, 78); const r = 128 * (mal ? 1 + 0.12 * Math.sin(Math.PI * m) : 1); x.fillStyle = mal ? ROJO_T : "#5ce611"; x.beginPath(); x.arc(278, 20, r, 0, 7); x.fill(); txt(x, n, 278, 30, 900, 200, mal ? "#ffffff" : "#0b1220", "center"); x.restore(); };
  fila(762, "SBC 4127 lleva:", "D4-256", "4", u1, false); fila(1172, "La caja trae:", "D5-280", "5", u2, true);
  x.fillStyle = "#ffffff"; rr(x, 100, 1398, 400, 170, 50); recta(x, 100, 1398, 400, 170, 50, "#0b1220", 10); txt(x, "Le sirve", 300, 1487, 900, 74, "#0b1220", "center"); x.fillStyle = ROJO_T; rr(x, 524, 1398, 456, 170, 50); recta(x, 524, 1398, 456, 170, 50, "#0b1220", 10); txt(x, "No le sirve", 752, 1487, 900, 74, "#ffffff", "center"); pulsoV(x, 752, 1483, p, 2.4); celT.needsUpdate = true;
}
// Q5 · el panel: lo confirmado, el 0 enorme y "Cobrado"
function dibujarPanel(u, c) {
  const k = `p|${Math.round(u * 14)}|${Math.round(c * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marcoTab(x, "", null); x.fillStyle = "#16243d"; x.fillRect(66, 482, 948, 110); x.fillStyle = "#5ce611"; x.fillRect(66, 586, 948, 12); txt(x, "Repuestos que", 110, 366, 900, 92, "#efeee5"); txt(x, "trae el cliente", 110, 486, 900, 92, "#5ce611");
  x.fillStyle = "#ffffff"; rr(x, 100, 630, 880, 190, 44); txt(x, "Confirmados", 140, 690, 800, 62); txt(x, "antes de venir", 140, 762, 800, 58); txt(x, "3 de 3", 944, 728, 900, 92, VOSC, "right");
  x.fillStyle = "#16243d"; rr(x, 100, 846, 880, 520, 56); txt(x, "Autos trabados", 540, 930, 900, 88, "#efeee5", "center"); { const s = 0.7 + 0.3 * bk(u); x.save(); x.translate(540, 1160); x.scale(s, s); txt(x, "0", 0, 6, 900, 380, "#5ce611", "center"); x.restore(); }
  x.fillStyle = c > 0 ? "#5ce611" : "#ffffff"; rr(x, 100, 1394, 880, 180, 50); recta(x, 100, 1394, 880, 180, 50, "#0b1220", 10); txt(x, "SBC 4127", 140, 1488, 900, 68); txt(x, "Cobrado", c > 0 ? 832 : 944, 1488, 900, 70, "#0b1220", "right"); if (c > 0) { const r = 48 * bk(c); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(900, 1484, r, 0, 7); x.fill(); tilde(x, 902, 1487, r, "#5ce611", 14); } celT.needsUpdate = true;
}
// Q1f · la cámara del celular de Walter: la etiqueta de la caja en el visor. ap: 0..1 el botón se aprieta
function dibujarCamara(u, ap) {
  const k = `cam|${Math.round(u * 20)}|${Math.round(ap * 8)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; x.fillStyle = "#1d2f50"; x.fillRect(0, 0, 1080, 1920); x.fillStyle = "rgba(5,10,20,0.45)"; rr(x, 78, 196, 960, 1580, 104); x.fillStyle = "#0b1220"; rr(x, 60, 170, 960, 1580, 104); recta(x, 63, 173, 954, 1574, 101, "#5b78a6", 6);
  x.save(); x.beginPath(); x.roundRect(92, 202, 896, 1516, 76); x.clip(); x.fillStyle = "#1d2f50"; x.fillRect(92, 202, 896, 1516); x.fillStyle = "#efeee5"; x.fillRect(92, 1130, 896, 300); const s = lerp(0.95, 1.0, eo(u)); x.translate(540, 830); x.scale(s, s); x.rotate(-0.02); x.fillStyle = "rgba(5,10,20,0.3)"; x.fillRect(-392, -262, 830, 590); x.fillStyle = "#cfa869"; x.fillRect(-415, -290, 830, 590); x.fillStyle = "#5ce611"; x.fillRect(-60, -290, 120, 84); x.fillStyle = "#ffffff"; rr(x, -370, -180, 740, 430, 24); recta(x, -370, -180, 740, 430, 24, "#0b1220", 12); txt(x, "D5-280", 0, -50, 900, 176, "#0b1220", "center"); semilla = 33; let q = -290; x.fillStyle = "#0b1220"; while (q < 280) { const a = 6 + az() * 14; x.fillRect(q, 66, a, 130); q += a + 7 + az() * 12; } x.restore();
  x.strokeStyle = "#5ce611"; x.lineWidth = 14; x.lineCap = "round"; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const X = 540 + a * 400, Y = 830 + b * 360; x.beginPath(); x.moveTo(X, Y - b * 90); x.lineTo(X, Y); x.lineTo(X - a * 90, Y); x.stroke(); }
  x.fillStyle = "#0b1220"; x.save(); x.beginPath(); x.roundRect(92, 202, 896, 1516, 76); x.clip(); x.fillRect(92, 1400, 896, 330); x.restore(); x.strokeStyle = "#ffffff"; x.lineWidth = 14; x.beginPath(); x.arc(540, 1550, 100, 0, 7); x.stroke(); x.fillStyle = ap > 0 ? "#5ce611" : "#ffffff"; x.beginPath(); x.arc(540, 1550, 78 - 12 * Math.sin(Math.PI * ap), 0, 7); x.fill(); x.fillStyle = "#0b1220"; rr(x, 430, 218, 220, 40, 20); celT.needsUpdate = true;
}
