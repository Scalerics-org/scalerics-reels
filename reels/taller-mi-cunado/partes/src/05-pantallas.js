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
const cabTab = (x, a, b) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, 960, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 200); x.fillStyle = "#5ce611"; x.fillRect(0, 200, 960, 12); txt(x, a, 44, 78, 900, 84, "#efeee5"); txt(x, b, 44, 154, 700, 54, "#5ce611"); };
// Q1t · la orden: dos renglones. a = entra lo que pidió · b = entra el bloque vacío · l = latido del borde · p = el toque en Grabar video
function dibujarOrden(a, b, l, p) {
  const k = `o|${[a, b, l].map((v) => Math.round(v * 14))}|${p}`; if (yaDib(pantTabT, k)) return; const { x } = pantTabT.userData; cabTab(x, "Orden 1.731", "SBC 4127 · Walter");
  const caja_ = (Y, H, u, f) => { const q = 0.9 + 0.1 * bk(cl(u)); if (u <= 0) return; x.save(); x.translate(480, Y + H / 2); x.scale(q, q); x.translate(-480, -Y - H / 2); f(); x.restore(); };
  x.fillStyle = "#e2dfcf"; rr(x, 36, 248, 888, 356, 46); txt(x, "Lo que pidió", 80, 334, 900, 88, "#4a586e");
  caja_(390, 180, a, () => { x.fillStyle = "#ffffff"; rr(x, 66, 400, 828, 170, 36); txtA(x, "Cambiar la batería", 480, 488, 900, 92, 770, "#0b1220"); });
  caja_(640, 400, b, () => { x.fillStyle = "#ffffff"; rr(x, 36, 640, 888, 380, 46); x.globalAlpha = 0.35 + 0.65 * l; marco(x, 43, 647, 874, 366, 42, 16, "#3fa60a"); x.globalAlpha = 1; txtA(x, "Lo que encontramos", 480, 742, 900, 88, 800, "#0b1220"); x.setLineDash([26, 20]); marco(x, 84, 822, 792, 156, 30, 6, "#8d98a8"); x.setLineDash([]); txt(x, "Falta la prueba", 480, 904, 800, 78, "#5b6675", "center"); });
  x.fillStyle = "#5ce611"; rr(x, 36, 1056, 888, 180, 60); marco(x, 36, 1056, 888, 180, 60, 7); x.fillStyle = "#c7655b"; x.beginPath(); x.arc(178, 1146, 36, 0, 7); x.fill(); marco(x, 142, 1110, 72, 72, 36, 6); txtA(x, "Grabar video", 556, 1150, 900, 92, 640, "#0b1220"); pulsoV(x, 480, 1146, p, 2);
  pantTabT.needsUpdate = true;
}
// ---- el celular de Walter a pantalla llena: un plano pegado a la cámara. Arranca en y = 300: arriba va el chip ----
const celT = lienzo(1080, 1920, () => {});
const CELU = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: celT, transparent: false, depthTest: false, toneMapped: false })); CELU.renderOrder = 30; CELU.layers.set(1); camera.add(CELU);
// el video: el parlante prendido en el baúl, con ▶ y "0:12"
const CUADRO = await new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = "assets/video-cuadro.png"; });
function miniVideo(x, X, Y, W, H, R = 34) {
  x.save(); x.beginPath(); x.roundRect(X, Y, W, H, R); x.clip(); x.fillStyle = "#16243d"; x.fillRect(X, Y, W, H);
  if (CUADRO) { const k = Math.max(W / CUADRO.width, H / CUADRO.height), w = CUADRO.width * k, h = CUADRO.height * k; x.drawImage(CUADRO, X + (W - w) / 2, Y + (H - h) / 2, w, h); }
  const q = Math.min(58, H * 0.2); x.fillStyle = "rgba(11,18,32,0.9)"; x.beginPath(); x.arc(X + W / 2, Y + H * 0.44, q, 0, 7); x.fill(); x.fillStyle = "#ffffff"; x.beginPath(); const cy = Y + H * 0.44; x.moveTo(X + W / 2 - q * 0.34, cy - q * 0.5); x.lineTo(X + W / 2 + q * 0.56, cy); x.lineTo(X + W / 2 - q * 0.34, cy + q * 0.5); x.closePath(); x.fill();
  if (W > 400) { x.fillStyle = "rgba(11,18,32,0.9)"; rr(x, X + W - 172, Y + H - 86, 150, 66, 20); txt(x, "0:12", X + W - 97, Y + H - 51, 800, 52, "#ffffff", "center"); } x.restore();
}
function marcoCel(x, titulo, sub, ini, colIni = "#5ce611") {
  x.fillStyle = "#2c4268"; x.fillRect(0, 0, 1080, 1920); x.fillStyle = "rgba(5,10,20,0.45)"; rr(x, 64, 326, 980, 1640, 104); x.fillStyle = "#0b1220"; rr(x, 46, 300, 988, 1700, 104); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(49, 303, 982, 1700, 101); x.stroke();
  x.beginPath(); x.roundRect(78, 332, 924, 1660, 76); x.clip(); x.fillStyle = "#efeee5"; x.fillRect(78, 332, 924, 1660); x.fillStyle = "#16243d"; x.fillRect(78, 332, 924, 178); x.fillStyle = colIni; x.fillRect(78, 510, 924, 10);
  x.beginPath(); x.arc(178, 424, 50, 0, 7); x.fill(); txt(x, ini, 178, 428, 900, 66, "#0b1220", "center"); if (sub) { txt(x, titulo, 254, 398, 900, 74, "#efeee5"); txt(x, sub, 254, 468, 800, 50, colIni); } else txtA(x, titulo, 254, 426, 900, 92, 680, "#efeee5", "left");
  x.beginPath(); x.rect(78, 520, 924, 1472); x.clip();
}
const boton = (x, Y, s, on, H = 236) => { x.fillStyle = on ? "#5ce611" : "#ffffff"; rr(x, 108, Y, 864, H, 60); marco(x, 108, Y, 864, H, 60, 8); txtA(x, s, 540, Y + H / 2 + 6, 900, 90, 790, "#0b1220"); };
// Q3c / Q3b · el mensaje del taller. e = entra el bloque verde · s = sube a las opciones · p = el toque en Compartir
function dibujarMsj(e, s, p) {
  const k = `m|${[e, s].map((v) => Math.round(v * 16))}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData; x.save(); marcoCel(x, "Mecánica Óscar", null, "Ó"); const S = eio(s);
  x.save(); x.translate(0, -1420 * S);
  x.fillStyle = "#d5d3c6"; rr(x, 106, 548, 868, 238, 44); txt(x, "Lo que pediste", 148, 618, 800, 64, "#4a586e"); txtA(x, "Batería nueva · $ 6.900", 148, 714, 900, 84, 790, "#2f3a4c", "left");
  if (e > 0) { const q = 0.9 + 0.1 * bk(cl(e)); x.translate(540, 1230); x.scale(q, q); x.translate(-540, -1230); x.fillStyle = "#ffffff"; rr(x, 106, 814, 868, 866, 44); marco(x, 114, 822, 852, 850, 38, 16, "#5ce611"); txtA(x, "Lo que encontramos", 540, 896, 900, 80, 780, "#0b1220"); miniVideo(x, 150, 956, 780, 330); txt(x, "El parlante", 540, 1362, 900, 100, "#0b1220", "center"); txtA(x, "queda prendido", 540, 1466, 900, 100, 780, "#0b1220"); x.fillStyle = "#5ce611"; rr(x, 150, 1536, 780, 112, 40); txt(x, "Arreglo · $ 2.400", 540, 1595, 900, 82, "#0b1220", "center"); }
  x.restore();
  if (S > 0) { x.save(); x.translate(0, 1420 * (1 - S)); opciones(x); pulsoV(x, 540, 1518, p, 2.2); x.restore(); }
  x.restore(); celT.needsUpdate = true;
}
function opciones(x) { txtA(x, "¿Qué hacemos?", 540, 666, 900, 116, 830, "#0b1220"); boton(x, 800, "Lo que encontraron", false); boton(x, 1086, "Lo que pedí", false); x.fillStyle = "#dfe6ee"; rr(x, 108, 1400, 864, 236, 60); marco(x, 108, 1400, 864, 236, 60, 8); x.translate(0, 62); txt(x, "Compartir", 490, 1463, 900, 90, "#0b1220", "center"); x.strokeStyle = "#0b1220"; x.lineWidth = 16; x.lineCap = x.lineJoin = "round"; x.beginPath(); x.moveTo(790, 1490); x.quadraticCurveTo(796, 1436, 862, 1436); x.moveTo(834, 1404); x.lineTo(868, 1436); x.lineTo(834, 1470); x.stroke(); x.translate(0, -62); }
// Q4 · el chat con el cuñado: sale el video · "escribiendo…" va y viene · una sola burbuja. v = sale el video · w = escribiendo · y = la respuesta
function dibujarChat(v, w, y) {
  const k = `h|${[v, w, y].map((q) => Math.round(q * 16))}`; if (yaDib(celT, k)) return; const { x } = celT.userData; x.save(); marcoCel(x, "Cuñado", null, "C", "#b4b2a3");
  if (v > 0) { const u = eo(v); x.save(); x.translate(0, 260 * (1 - u)); x.globalAlpha = cl(v * 2); x.fillStyle = "#c3d0e2"; rr(x, 262, 566, 710, 490, 50); miniVideo(x, 288, 592, 658, 372); txt(x, "10:31", 940, 1012, 700, 48, "#4a586e", "right"); x.restore(); }
  if (w > 0) { x.globalAlpha = w; x.fillStyle = "#ffffff"; rr(x, 108, 1116, 560, 150, 60); txt(x, "escribiendo…", 388, 1190, 700, 76, "#5b6675", "center"); x.globalAlpha = 1; }
  if (y > 0) { const q = 0.72 + 0.28 * eo(cl(y)); x.save(); x.translate(108, 1116); x.scale(q, q); x.fillStyle = "#ffffff"; rr(x, 0, 0, 864, 400, 80); marco(x, 0, 0, 864, 400, 80, 8); txtA(x, "Yo te dije.", 432, 206, 900, 150, 760, "#0b1220"); x.restore(); }
  x.restore(); celT.needsUpdate = true;
}
// Q4b · elige lo que encontraron. p = el toque · c = la confirmación
function dibujarElige(p, c) {
  const k = `e|${p}|${Math.round(c * 16)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; x.save(); marcoCel(x, "Mecánica Óscar", null, "Ó");
  if (c <= 0) { opciones(x); pulsoV(x, 540, 918, p, 2.2); } else { const q = 0.9 + 0.1 * bk(cl(c)); x.translate(540, 1100); x.scale(q, q); x.translate(-540, -1100); x.fillStyle = "#5ce611"; rr(x, 106, 570, 868, 560, 56); marco(x, 106, 570, 868, 560, 56, 8); txt(x, "Elegiste:", 540, 670, 800, 96, "#0b1220", "center"); txtA(x, "el arreglo", 540, 828, 900, 160, 800, "#0b1220"); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(540, 1010, 78, 0, 7); x.fill(); tilde(x, 544, 1014, 84, "#5ce611", 22);
    x.fillStyle = "#ffffff"; rr(x, 106, 1168, 868, 262, 50); txt(x, "La batería:", 540, 1246, 800, 80, "#4a586e", "center"); txtA(x, "se carga, no se cambia", 540, 1350, 900, 80, 810, "#0b1220"); txtA(x, "10:34 · queda en la orden", 540, 1514, 700, 62, 820, "#4a586e"); }
  x.restore(); celT.needsUpdate = true;
}
function ponerCelu(on) { CELU.visible = on; if (!on) return; const k = halfK(); CELU.position.set(0, 0, -1); CELU.scale.set(1080 * k, 1920 * k, 1); }
// ---- lo que se ve en los celulares de mano: sin textos chicos (450 x 900) ----
const iconoBat = (x, cx, cy, s) => { x.fillStyle = "#16243d"; rr(x, cx - 130 * s, cy - 70 * s, 260 * s, 160 * s, 22 * s); rr(x, cx - 92 * s, cy - 104 * s, 54 * s, 44 * s, 8 * s); rr(x, cx + 38 * s, cy - 104 * s, 54 * s, 44 * s, 8 * s); x.fillStyle = "#efeee5"; x.fillRect(cx - 88 * s, cy + 2 * s, 50 * s, 16 * s); x.fillRect(cx + 38 * s, cy + 2 * s, 50 * s, 16 * s); x.fillRect(cx + 55 * s, cy - 15 * s, 16 * s, 50 * s); };
const iconoAlt = (x, cx, cy) => { x.fillStyle = "#16243d"; x.fillRect(cx - 148, cy - 16, 40, 32); rr(x, cx - 128, cy - 62, 32, 124, 10); rr(x, cx - 92, cy - 92, 200, 184, 44); x.fillStyle = "#d07a2e"; for (let i = 0; i < 4; i++) rr(x, cx - 58 + i * 36, cy - 62, 20, 124, 8); x.fillStyle = "#16243d"; rr(x, cx - 14, cy - 126, 48, 50, 12); rr(x, cx - 14, cy + 76, 48, 50, 12); };
const iconoBur = (x, cx, cy) => { x.fillStyle = "#16243d"; rr(x, cx - 70, cy - 20, 200, 124, 26); rr(x, cx - 30, cy - 92, 140, 62, 22); x.fillRect(cx + 20, cy - 36, 34, 22); rr(x, cx - 106, cy + 2, 40, 80, 8); x.fillRect(cx - 146, cy + 32, 50, 20); x.fillStyle = "#5b6675"; rr(x, cx - 40, cy + 8, 22, 68, 8); rr(x, cx + 76, cy + 8, 22, 68, 8); };
const manoC = (icono) => lienzo(450, 900, (x) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, 450, 900); x.fillStyle = "#2c4268"; x.fillRect(0, 0, 450, 210); x.fillStyle = "#efeee5"; x.beginPath(); x.arc(225, 84, 42, 0, 7); x.fill(); x.beginPath(); x.ellipse(225, 200, 88, 62, 0, Math.PI, 0); x.fill(); x.fillStyle = "#ffffff"; rr(x, 34, 270, 382, 340, 44); marco(x, 34, 270, 382, 340, 44, 8, "#b4b2a3"); icono(x, 225, 440, 1.15); x.fillStyle = "#c3d0e2"; rr(x, 150, 650, 266, 120, 40); });
const MANO_C = manoC(iconoBat), MANO_A = manoC(iconoAlt), MANO_B = manoC(iconoBur);
const MANO_T = lienzo(450, 900, (x) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, 450, 900); x.fillStyle = "#16243d"; x.fillRect(0, 0, 450, 130); x.fillStyle = "#5ce611"; x.fillRect(0, 130, 450, 12); x.beginPath(); x.arc(70, 66, 38, 0, 7); x.fill(); x.fillStyle = "#d5d3c6"; rr(x, 26, 176, 398, 130, 30); x.fillStyle = "#ffffff"; rr(x, 26, 336, 398, 470, 30); marco(x, 32, 342, 386, 458, 26, 12, "#5ce611"); miniVideo(x, 52, 372, 346, 220, 20); });
const MANO_V = lienzo(450, 900, (x) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, 450, 900); x.fillStyle = "#55667f"; x.fillRect(0, 130, 450, 560); x.fillStyle = "#f6f5ef"; x.fillRect(0, 600, 450, 90); x.fillStyle = "#141f38"; rr(x, 24, 190, 402, 360, 30); for (const cx of [126, 324]) { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, 350, 92, 0, 7); x.fill(); x.fillStyle = "#e9e4d2"; x.beginPath(); x.arc(cx, 350, 70, 0, 7); x.fill(); x.fillStyle = "#b9b39e"; x.beginPath(); x.arc(cx, 350, 30, 0, 7); x.fill(); } x.fillStyle = "#c7655b"; x.beginPath(); x.arc(225, 795, 56, 0, 7); x.fill(); x.strokeStyle = "#ffffff"; x.lineWidth = 12; x.beginPath(); x.arc(225, 795, 74, 0, 7); x.stroke(); });
