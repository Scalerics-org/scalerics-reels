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
const txtA = (x, s, X, Y, w, px, ancho, color, al = "center") => txt(x, s, X, Y, w, ajustar(x, s, w, px, ancho), color, al);
const onda = (x, X, Y, W, H, t, color) => { x.fillStyle = color; const n = Math.floor(W / 26); for (let i = 0; i < n; i++) { const h = H * (0.18 + 0.82 * Math.abs(Math.sin(i * 1.7 + 0.6) * Math.sin(i * 0.61 + t * 9))); rr(x, X + i * 26, Y - h / 2, 14, h, 7); } };
const marco = (x, X, Y, W, H, R, l = 10, c = "#0b1220") => { x.strokeStyle = c; x.lineWidth = l; x.beginPath(); x.roundRect(X, Y, W, H, R); x.stroke(); };
// ---- la tablet del atril (960 x 1280) ----
const pantTabT = lienzo(960, 1280, () => {});
const tablet = crearTablet(pantTabT, 0.36, 0.49, 0.3); scene.add(tablet); tablet.children.forEach((o) => (o.visible = o === tablet.userData.pivote)); { const at = caja(0.3, 0.045, 0.1, M.madera, 0, 0.02, 0.035, 0.012); tablet.add(at); }   // (r1) apoyada en un taco de madera: el pie de antes eran dos barras
const cabTab = (x, a, b) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, 960, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 200); x.fillStyle = "#5ce611"; x.fillRect(0, 200, 960, 12); txt(x, a, 44, 74, 700, 60, "#efeee5"); txt(x, b, 44, 146, 900, 72, "#5ce611"); };
// Q2t · la revisión: seis tildes, la correa aprobada y, enorme, el día. n = cuántas tildes · c = la correa · f = la fecha
function dibujarRevision(n, c, f) {
  const k = `r|${n}|${[c, f].map((v) => Math.round(v * 12))}`; if (yaDib(pantTabT, k)) return; const { x } = pantTabT.userData;
  cabTab(x, "SBC 4127 · Walter", "Viaja el sábado 9");
  ["Frenos", "Luces", "Cubiertas", "Auxilio", "Líquidos", "Batería"].forEach((s, i) => { const X = 36 + (i % 2) * 452, Y = 244 + Math.floor(i / 2) * 132; x.fillStyle = "#ffffff"; rr(x, X, Y, 436, 116, 30); txt(x, s, X + 26, Y + 61, 800, 57); if (i < n) tick(x, X + 378, Y + 58, 36); });
  if (c > 0) { const e = eo(c); x.save(); const q = 0.86 + 0.14 * bk(c); x.translate(480, 752); x.scale(q, q); x.translate(-480, -752); x.fillStyle = "#16243d"; rr(x, 36, 652, 888, 200, 38); txt(x, "Correa · $ 2.700", 72, 712, 900, 70, "#efeee5"); txt(x, "Aprobada por Walter", 72, 796, 800, 60, "#5ce611"); tilde(x, 852, 794, 54, "#5ce611", 15); x.restore(); }
  if (f > 0) { const s = 0.8 + 0.2 * bk(f); x.save(); x.translate(480, 1062); x.scale(s, s); x.fillStyle = "#5ce611"; rr(x, -444, -182, 888, 364, 48); txt(x, "Pronto:", 0, -98, 900, 104, "#0b1220", "center"); txtA(x, "miércoles 6", 0, 56, 900, 160, 830, "#0b1220"); x.restore(); }
  pantTabT.needsUpdate = true;
}
// Q3 · la semana: los cinco días, "9 con turno" y lo cobrado. d = días que entraron (0..5) · v = la plata que cuenta
function dibujarSemana(d, u) {
  let v = 0; [2, 2, 2, 2, 1].forEach((n, i) => { for (let j = 0; j < n; j++) if (cl(cl(d - i) * 2 - j) > 0) v += 2400; });   // (r1) la plata = tildes que se ven x 2.400
  const k = `s|${Math.round(d * 12)}|${Math.round(u * 12)}|${v}`; if (yaDib(pantTabT, k)) return; const { x } = pantTabT.userData; cabTab(x, "Revisiones de viaje", "4 al 8 de enero");
  [["Lun", 2], ["Mar", 2], ["Mié", 2], ["Jue", 2], ["Vie", 1]].forEach(([s, n], i) => { const X = 36 + i * 180, e = cl(d - i); x.fillStyle = "#ffffff"; rr(x, X, 244, 168, 330, 30); txt(x, s, X + 84, 298, 800, 60, "#0b1220", "center"); for (let j = 0; j < n; j++) { const q = cl(e * 2 - j) ; if (q <= 0) continue; const a = 96 * (0.6 + 0.4 * bk(q)); x.fillStyle = "#5ce611"; rr(x, X + 84 - a / 2, 392 + j * 110 - a / 2, a, a, 24); tilde(x, X + 86, 394 + j * 110, 46, "#0b1220", 13); } });
  { const e = eo(u); x.save(); const q = 0.86 + 0.14 * bk(u); x.translate(480, 692); x.scale(q, q); x.translate(-480, -692); if (u > 0) { x.fillStyle = "#16243d"; rr(x, 36, 604, 888, 176, 40); txt(x, "9 con turno", 480, 696, 900, 116, "#efeee5", "center"); } x.restore(); }
  x.fillStyle = "#5ce611"; rr(x, 36, 810, 888, 430, 48); txtA(x, `$ ${pesos(v)}`, 480, 960, 900, 210, 830, "#0b1220"); txt(x, "cobrados", 480, 1134, 900, 116, "#0b1220", "center"); pantTabT.needsUpdate = true;
}
// ---- el celular a pantalla llena (Q2): un plano pegado a la cámara. Arranca en y = 300: arriba va el chip ----
const celT = lienzo(1080, 1920, () => {});
const CELU = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: celT, transparent: false, depthTest: false, toneMapped: false })); CELU.renderOrder = 30; CELU.layers.set(1); camera.add(CELU);
// e = { m: el primer mensaje · si: tocó Sí · q: "¿Qué día salís?" · d: "Sábado 9" · t: el turno · r: reservado · p1, p2: los toques }
function dibujarCel(e) {
  const k = "c|" + Object.values(e).map((v) => Math.round(v * 14)).join("|"); if (yaDib(celT, k)) return; const { x } = celT.userData; x.fillStyle = "#2c4268"; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = "rgba(5,10,20,0.45)"; rr(x, 64, 326, 980, 1640, 104); x.fillStyle = "#0b1220"; rr(x, 46, 300, 988, 1700, 104); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(49, 303, 982, 1700, 101); x.stroke();
  x.save(); x.beginPath(); x.roundRect(78, 332, 924, 1660, 76); x.clip(); x.fillStyle = "#efeee5"; x.fillRect(78, 332, 924, 1660); x.fillStyle = "#16243d"; x.fillRect(78, 332, 924, 178); x.fillStyle = "#5ce611"; x.fillRect(78, 510, 924, 10);
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(178, 424, 50, 0, 7); x.fill(); txt(x, "Ó", 178, 428, 900, 66, "#0b1220", "center"); txt(x, "Mecánica Óscar", 254, 398, 900, 74, "#efeee5"); txt(x, "Aviso automático", 254, 468, 800, 50, "#5ce611");
  x.beginPath(); x.rect(78, 520, 924, 1472); x.clip();
  const T1 = eio(cl(e.t)), sube = -1500 * T1;   // el chat se va para arriba cuando entra el turno
  x.save(); x.translate(0, sube);
  { const y0 = 700 * (1 - eo(cl(e.m))); x.save(); x.translate(0, y0); x.fillStyle = "#ffffff"; rr(x, 108, 560, 864, 370, 48); txt(x, "Hola, Walter.", 150, 666, 700, 88); txtA(x, "¿Viajás en enero?", 150, 812, 900, 104, 780, "#0b1220", "left");
    const b = (X, W, s, on) => { x.fillStyle = on ? "#5ce611" : "#ffffff"; rr(x, X, 966, W, 184, 58); marco(x, X, 966, W, 184, 58, 8); txt(x, s, X + W / 2, 1062, 900, 108, "#0b1220", "center"); }; b(108, 420, "Sí", true); b(552, 420, "No", false); pulsoV(x, 318, 1058, e.p1, 2.1); x.restore(); }
  if (e.q > 0) { x.save(); x.translate(0, 400 * (1 - eo(cl(e.q)))); x.fillStyle = "#ffffff"; rr(x, 108, 1196, 864, 210, 48); txtA(x, "¿Qué día salís?", 150, 1304, 900, 100, 740, "#0b1220", "left"); x.restore(); }
  if (e.d > 0) { const s = 0.7 + 0.3 * bk(cl(e.d)); x.save(); x.translate(972, 1442); x.scale(s, s); x.fillStyle = "#5ce611"; rr(x, -640, 0, 640, 216, 56); txtA(x, "Sábado 9", -320, 112, 900, 124, 550, "#0b1220"); x.restore(); }
  x.restore();
  if (e.t > 0) { x.save(); x.translate(0, 1500 * (1 - T1)); x.fillStyle = "#ffffff"; rr(x, 106, 552, 868, 850, 50);
    txt(x, "Tu turno", 540, 640, 800, 84, "#4a586e", "center"); txtA(x, "Lunes 4", 540, 794, 900, 190, 800, "#0b1220"); txt(x, "8:30", 540, 982, 900, 204, "#0b1220", "center");
    x.fillStyle = "#5ce611"; rr(x, 136, 1096, 808, 118, 56); txtA(x, "5 días antes de salir", 540, 1158, 900, 82, 740, "#0b1220"); txtA(x, "Revisión de viaje · $ 2.400", 540, 1310, 800, 66, 810, "#0b1220");
    if (e.r <= 0) { x.fillStyle = "#5ce611"; rr(x, 106, 1436, 868, 196, 64); marco(x, 106, 1436, 868, 196, 64, 7); txt(x, "Reservar", 540, 1538, 900, 118, "#0b1220", "center"); } else { const s = 0.84 + 0.16 * bk(cl(e.r)); x.save(); x.translate(540, 1534); x.scale(s, s); x.fillStyle = "#0b1220"; rr(x, -434, -98, 868, 196, 64); txt(x, "Reservado", -72, 4, 900, 106, "#5ce611", "center"); tilde(x, 334, 2, 88, "#5ce611", 24); x.restore(); }
    pulsoV(x, 540, 1534, e.p2, 2.1); x.restore(); }
  x.restore(); celT.needsUpdate = true;
}
function ponerCelu(on) { CELU.visible = on; if (!on) return; const k = halfK(); CELU.position.set(0, 0, -1); CELU.scale.set(1080 * k, 1920 * k, 1); }
// ---- lo que se ve en el celular de la mano (Walter, Q1 y Q1g): 450 x 900 ----
const MANO_W = lienzo(450, 900, (x) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, 450, 900); x.fillStyle = "#16243d"; x.fillRect(0, 0, 450, 120); x.fillStyle = "#5ce611"; x.fillRect(0, 120, 450, 10); txt(x, "Mecánica Óscar", 225, 66, 900, 53, "#efeee5", "center"); x.fillStyle = "#ffffff"; rr(x, 20, 160, 410, 230, 30); txt(x, "¿Viajás", 225, 230, 900, 80, "#0b1220", "center"); txt(x, "en enero?", 225, 320, 900, 74, "#0b1220", "center"); x.fillStyle = "#5ce611"; rr(x, 20, 420, 196, 110, 36); txt(x, "Sí", 118, 478, 900, 66, "#0b1220", "center"); x.fillStyle = "#ffffff"; rr(x, 234, 420, 196, 110, 36); txt(x, "No", 332, 478, 900, 66, "#0b1220", "center"); });
