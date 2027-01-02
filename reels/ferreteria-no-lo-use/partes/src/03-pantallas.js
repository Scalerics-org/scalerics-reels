// =====================================================================================================
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir)
// =====================================================================================================
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
const tabT = lienzo(960, 1280, () => {});
const TABLET = crearTablet(tabT, 0.27, 0.37, 0.3); scene.add(TABLET); TABLET.children[1].visible = false; { const t_ = TABLET.children[3]; t_.scale.set(0.62, 1.5, 3.4); t_.position.set(0, 0.014, 0.0); }   // (r1) una sola base
const txt = (x, s, X, Y, peso, px, color = "#0b1220", max = 860) => { x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = color; const p = ajustar(x, s, peso, px, max); x.font = F(peso, p); x.fillText(s, X, Y); return x.measureText(s).width; };
const cen = (x, s, cx, Y, peso, px, color = "#0b1220", max = 860) => { x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = color; const p = ajustar(x, s, peso, px, max); x.font = F(peso, p); x.fillText(s, cx, Y); return x.measureText(s).width; };
const FONDO = "#d3dbe6", OSC = "#2f7d08";
// ---- el celular de Walter a pantalla llena (lienzo 1000 x 1700, casi 1:1) ----
const CW = 1000, CH = 1700, celT = lienzo(CW, CH, () => {}), KC = 0.0005;
const CEL = new THREE.Group(); scene.add(CEL); { const w = CW * KC, h = CH * KC; CEL.add(caja(w + 0.03, h + 0.034, 0.03, M.navy, 0, 0, -0.018, 0.036)); CEL.add(caja(w + 0.044, h + 0.048, 0.022, M.g, 0, 0, -0.022, 0.042)); const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: celT, toneMapped: false })); p.position.z = 0.0002; CEL.add(p); }
const cabT = (x, hora) => { x.fillStyle = FONDO; x.fillRect(0, 0, CW, CH); x.fillStyle = "#16243d"; x.fillRect(0, 0, CW, 292); x.fillStyle = "#5ce611"; x.fillRect(0, 292, CW, 12); txt(x, "Materiales Gustavo", 50, 212, 900, 88, "#efeee5", 900); txt(x, hora, 60, 86, 700, 50, "#b9c4d6"); x.fillStyle = "#b9c4d6"; rr(x, 850, 64, 78, 42, 10); x.fillStyle = "#16243d"; rr(x, 908, 72, 12, 26, 3); x.fillStyle = "#8c98ab"; rr(x, 350, 1648, 300, 14, 7); };
const onda = (x, X, Y, u) => { if (u <= 0 || u >= 1) return; x.strokeStyle = `rgba(63,166,10,${1 - u})`; x.lineWidth = 16; x.beginPath(); x.arc(X, Y, 34 + 110 * u, 0, 7); x.stroke(); };
// Q1a: el catálogo. u = 0..1 el toque
function dibujarCatalogo(u) {
  const k = Math.round(u * 20) / 20; if (yaDib(celT, `a|${k}`)) return; const { x } = celT.userData; cabT(x, "21:04");
  txt(x, "Alquiler de", 50, 392, 900, 112); txt(x, "herramientas", 50, 508, 900, 112);
  const t = u > 0; x.fillStyle = "#ffffff"; rr(x, 42, 596, CW - 84, 690, 48); if (t) { x.strokeStyle = "#3fa60a"; x.lineWidth = 14; x.beginPath(); x.roundRect(42, 596, CW - 84, 690, 48); x.stroke(); }
  x.fillStyle = "#e4eaf2"; rr(x, 78, 632, CW - 156, 320, 34); dibTaladro(x, CW / 2 - 56, 714, 1.05);
  txt(x, "Taladro + mecha", 88, 1032, 800, 92, "#0b1220", 830); const w = txt(x, "$ 490", 86, 1176, 900, 168, OSC); txt(x, "por día", 86 + w + 34, 1194, 800, 78, "#16243d", 270);
  x.fillStyle = "#ffffff"; rr(x, 42, 1326, CW - 84, 420, 48); x.fillStyle = "#e4eaf2"; rr(x, 78, 1362, 220, 220, 30); dibHidro(x, 160, 1478, 0.46); txt(x, "Hidrolavadora", 336, 1470, 800, 82, "#0b1220", 590);
  onda(x, 760, 1150, k); celT.needsUpdate = true;
}
// Q1b: el día. e = Vie elegido, n = renglones, u y v = los toques (Vie, Pagar)
function dibujarDia(e, n, u, v) {
  const a = Math.round(u * 20) / 20, b = Math.round(v * 20) / 20; if (yaDib(celT, `b|${e}|${n}|${a}|${b}`)) return; const { x } = celT.userData; cabT(x, "21:05");
  txt(x, "¿Qué día?", 50, 420, 900, 160);
  [["Jue", 0], ["Vie", 1], ["Sáb", 2]].forEach(([s, i]) => { const X = 42 + i * 312, W = 292, oc = i === 0, el = i === 1 && e; x.fillStyle = oc ? "#bcc5d2" : el ? "#5ce611" : "#ffffff"; rr(x, X, 548, W, 270, 40); if (!oc) { x.strokeStyle = el ? "#16243d" : "#8c98ab"; x.lineWidth = el ? 10 : 6; x.beginPath(); x.roundRect(X, 548, W, 270, 40); x.stroke(); }
    cen(x, s, X + W / 2, oc ? 650 : 640, 900, 124, oc ? "#5f6c80" : "#0b1220", 250); if (oc) { x.strokeStyle = "#5f6c80"; x.lineWidth = 12; x.beginPath(); x.moveTo(X + 30, 652); x.lineTo(X + W - 30, 652); x.stroke(); cen(x, "alquilado", X + W / 2, 758, 700, 54, "#465264", 250); } else if (el) tilde(x, X + W / 2, 754, 70, "#0b1220", 20); else cen(x, "libre", X + W / 2, 752, 700, 56, "#3a4a63", 250); });
  const fila = (Y, l, r) => { x.fillStyle = "#ffffff"; rr(x, 42, Y, CW - 84, 184, 36); txt(x, l, 84, Y + 44, 700, 54, "#3a4a63"); txt(x, r, 84, Y + 122, 900, 86, "#0b1220", 830); };
  if (n >= 1) fila(866, "Retirás", "viernes, 16:00"); if (n >= 2) fila(1074, "Devolvés", "sábado, 12:00");
  x.fillStyle = n >= 2 ? (v > 0 ? "#0b1220" : "#16243d") : "#aab5c5"; rr(x, 42, 1306, CW - 84, 210, 54); cen(x, "Pagar $ 490", CW / 2, 1416, 900, 128, n >= 2 ? "#5ce611" : "#dfe5ee", 800);
  onda(x, 500, 700, a); onda(x, 790, 1412, b); celT.needsUpdate = true;
}
// Q1c: reservado. u = 0..1, el tilde que entra
function dibujarReserva(u) {
  const k = Math.round(u * 20) / 20; if (yaDib(celT, `c|${k}`)) return; const { x } = celT.userData; cabT(x, "21:05"); x.fillStyle = "#5ce611"; x.fillRect(0, 304, CW, CH - 304);
  x.fillStyle = "#16243d"; x.beginPath(); x.arc(CW / 2, 590, 175 * (0.7 + 0.3 * k), 0, 7); x.fill(); tilde(x, CW / 2, 594, 200 * (0.6 + 0.4 * k), "#5ce611", 44);
  cen(x, "Reservado", CW / 2, 880, 900, 168, "#0b1220", 900); x.fillStyle = "#ffffff"; rr(x, 42, 1000, CW - 84, 560, 48); dibTaladro(x, 180, 1096, 0.8); txt(x, "Viernes,", 450, 1104, 900, 112, "#0b1220", 470); txt(x, "16:00", 450, 1236, 900, 136, "#0b1220", 470);
  { const w = cen(x, "Pagado: $ 490", CW / 2 - 40, 1384, 900, 84, OSC, 760); tilde(x, CW / 2 - 40 + w / 2 + 56, 1382, 58, OSC, 17); } cen(x, "Garantía: al retirar", CW / 2, 1490, 800, 74, "#16243d", 830); x.fillStyle = "#16243d"; rr(x, 350, 1648, 300, 14, 7); celT.needsUpdate = true;
}
// Q3a: lo alquilado. a = aviso enviado
function dibujarAlquiladas(n, a) { const num = 4 - n;
  if (yaDib(tabT, `l|${n}|${a}`)) return; const { x } = tabT.userData; x.fillStyle = FONDO; x.fillRect(0, 0, 960, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 210); x.fillStyle = "#5ce611"; x.fillRect(0, 210, 960, 12); { const w = txt(x, "Alquiladas:", 44, 112, 900, 118, "#efeee5"); txt(x, String(num), 44 + w + 34, 110, 900, 160, "#5ce611"); }
  const fila = (i, Y, t, q, r, ok) => { x.fillStyle = "#ffffff"; rr(x, 28, Y, 904, 190, 32); txt(x, t, 64, Y + 58, 900, 70, "#0b1220", 840); const w = txt(x, q, 64, Y + 136, 700, 60, "#3a4a63"); if (ok === null) return; if (ok) { x.font = F(900, 60); const wr = x.measureText(r).width; x.fillStyle = "#5ce611"; rr(x, 896 - wr - 150, Y + 102, wr + 130, 78, 39); txt(x, r, 896 - wr - 118, Y + 142, 900, 58); tilde(x, 896 - 62, Y + 140, 44, "#0b1220", 13); } else { x.textAlign = "right"; x.font = F(900, 60); x.fillStyle = "#0b1220"; x.fillText(r, 896, Y + 136); } void w; void i; };
  fila(0, 240, "Taladro 1", "Walter", "volvió", n >= 1 || null); fila(1, 444, "Hidrolavadora", "Susana", "volvió", n >= 2 || null);
  x.fillStyle = a ? "#16243d" : "#aab5c5"; rr(x, 28, 660, 904, 590, 36); fila(2, 676, "Amoladora", "Rulo", "lunes, 9:00", false); fila(3, 876, "Escalera", "Graciela", "lunes, 18:00", false);
  cen(x, "Aviso de devolución:", 480, 1116, 800, 62, a ? "#efeee5" : "#5f6c80"); if (a) { const w = cen(x, "enviado", 450, 1194, 900, 76, "#5ce611"); tilde(x, 450 + w / 2 + 52, 1192, 54, "#5ce611", 16); } else cen(x, "· · ·", 480, 1194, 900, 70, "#5f6c80"); tabT.needsUpdate = true;
}
// Q3b: el mismo taladro. n = alquileres contados, ok = el total
function dibujarTotal(n, ok) {
  if (yaDib(tabT, `t|${n}|${ok}`)) return; const { x } = tabT.userData; x.fillStyle = FONDO; x.fillRect(0, 0, 960, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 250); x.fillStyle = "#5ce611"; x.fillRect(0, 250, 960, 12); cen(x, "El mismo taladro,", 480, 78, 900, 94, "#efeee5", 870); cen(x, "en 3 meses", 480, 184, 900, 102, "#5ce611", 870);
  dibTaladro(x, 412, 370, 1.22); cen(x, `${n} alquileres × $ 490`, 480, 714, 900, 84, "#0b1220", 880);
  x.fillStyle = ok ? "#5ce611" : "#ffffff"; rr(x, 28, 790, 904, 300, 48); const s = `$ ${pesos(n * 490)}`; cen(x, s, 480, 950, 900, 232, "#0b1220", 840); cen(x, "Nuevo costaba $ 4.290", 480, 1180, 800, 76, "#3a4a63", 880); tabT.needsUpdate = true;
}
