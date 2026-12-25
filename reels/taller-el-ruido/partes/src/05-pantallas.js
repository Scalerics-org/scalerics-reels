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
const onda = (x, X, Y, W, H, t, color) => { x.fillStyle = color; const n = Math.floor(W / 26); for (let i = 0; i < n; i++) { const h = H * (0.18 + 0.82 * Math.abs(Math.sin(i * 1.7 + 0.6) * Math.sin(i * 0.61 + t * 9))); rr(x, X + i * 26, Y - h / 2, 14, h, 7); } };
// las miniaturas de los videos: se sacan UNA vez, al arrancar, con la misma escena (capturar, en 08)
const MINI = { a: null, t: null, s: null };
const ponerMini = (x, k, X, Y, W, H, R = 36) => { x.save(); x.beginPath(); x.roundRect(X, Y, W, H, R); x.clip(); x.fillStyle = "#16243d"; x.fillRect(X, Y, W, H); const m = MINI[k]; if (m) { const e = Math.max(W / m.width, H / m.height), w = m.width * e, h = m.height * e; x.drawImage(m, X + (W - w) / 2, Y + (H - h) / 2, w, h); } x.restore(); };
const boton = (x, cx, cy, r, tipo) => { x.fillStyle = "rgba(11,18,32,0.55)"; x.beginPath(); x.arc(cx + 5, cy + 7, r + 6, 0, 7); x.fill(); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.fillStyle = "#0b1220"; if (tipo === "play") { x.beginPath(); x.moveTo(cx - r * 0.32, cy - r * 0.46); x.lineTo(cx + r * 0.52, cy); x.lineTo(cx - r * 0.32, cy + r * 0.46); x.closePath(); x.fill(); } else { rr(x, cx - r * 0.4, cy - r * 0.42, r * 0.28, r * 0.84, 8); rr(x, cx + r * 0.12, cy - r * 0.42, r * 0.28, r * 0.84, 8); } };
// ---- la tablet del atril (960 x 1280) ----
const pantTabT = lienzo(960, 1280, () => {});
const tablet = crearTablet(pantTabT, 0.36, 0.49, 0.3); scene.add(tablet);
const cabTab = (x, a, b) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, 960, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 236); x.fillStyle = "#5ce611"; x.fillRect(0, 236, 960, 12); txt(x, a, 48, 90, 900, 104, "#efeee5"); txt(x, b, 48, 188, 800, 66, "#5ce611"); };
// una orden con su video. modo: "quieta" (▶), "suena" (pausa y onda), p = el toque
function ordenConVideo(x, { n, auto, hace, mini, dur, linea, sonido }, modo, tt, p) {
  cabTab(x, `Orden ${n}`, auto);
  txt(x, "Lo hace:", 48, 318, 800, 58, "#4a586e"); txt(x, hace, 48, 400, 900, hace.length > 16 ? 60 : 92);
  ponerMini(x, mini, 40, 470, 880, 560); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(40, 470, 880, 560, 36); x.stroke();
  if (modo === "suena") { x.fillStyle = "rgba(11,18,32,0.62)"; rr(x, 70, 850, 820, 150, 30); onda(x, 240, 925, 620, 110, tt, "#5ce611"); boton(x, 154, 925, 52, "pausa"); }
  else boton(x, 480, 740, 104, "play");
  x.fillStyle = "#0b1220"; rr(x, 716, 500, 176, 88, 24); txt(x, dur, 804, 546, 900, 60, "#efeee5", "center");
  if (sonido) { x.fillStyle = "rgba(11,18,32,0.82)"; rr(x, 70, 860, 820, 140, 30); txt(x, sonido, 480, 932, 900, 84, "#efeee5", "center"); }
  txt(x, "Video del ruido", 48, 1104, 900, 76); txt(x, linea, 48, 1194, 700, 58, "#4a586e");
  pulsoV(x, 480, 740, p, 2.1);
}
const O_WALTER = { n: "1.702", auto: "SBC 4127 · Walter", hace: "doblando", mini: "a", dur: "0:08", linea: "domingo 17:24" };
const O_SERGIO = { n: "1.703", auto: "SAF 7713 · Sergio", hace: "doblando a fondo, despacio", mini: "s", dur: "0:06", linea: "domingo 20:10" };
function dibujarOrden(modo, tt = 0, p = -1) {
  const k = `o|${modo}|${modo === "suena" ? Math.round(tt * 15) : 0}|${p}`; if (yaDib(pantTabT, k)) return;
  ordenConVideo(pantTabT.userData.x, O_WALTER, modo, tt, p); pantTabT.needsUpdate = true;
}
// Q3i · el video frenado, grande, con el círculo verde sobre lo que rueda (u: cuánto se dibujó el círculo)
function dibujarFrenado(u) {
  const k = `f|${Math.round(u * 24)}`; if (yaDib(pantTabT, k)) return;
  const { x } = pantTabT.userData; cabTab(x, "Orden 1.702", "SBC 4127 · Walter");
  ponerMini(x, "t", 30, 280, 900, 800); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(30, 280, 900, 800, 36); x.stroke();
  if (u > 0) { const [cx, cy] = MINI.pt || [560, 800], R = 236; for (const [c, l] of [["#0b1220", 40], ["#5ce611", 24]]) { x.strokeStyle = c; x.lineWidth = l; x.lineCap = "round"; x.beginPath(); x.ellipse(cx, cy, R * 0.66, R, -0.5, -2.2, -2.2 + Math.PI * 2 * u); x.stroke(); } }
  boton(x, 112, 1182, 62, "play"); x.fillStyle = "#c9c6b8"; rr(x, 210, 1168, 520, 28, 14); x.fillStyle = "#3fa60a"; rr(x, 210, 1168, 330, 28, 14); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(540, 1182, 30, 0, 7); x.fill(); txt(x, "0:05", 912, 1184, 900, 76, "#0b1220", "right");
  pantTabT.needsUpdate = true;
}
// Q4 · Maxi desliza: la 1.702 se va a la izquierda y entra la 1.703 (u), que suena clac-clac-clac (c: cuántos)
const lzA = lienzo(960, 1280, () => {}), lzB = lienzo(960, 1280, () => {});
function dibujarDesliza(u, c, tt) {
  const k = `d|${Math.round(u * 30)}|${c}|${c > 0 ? Math.round(tt * 15) : 0}`; if (yaDib(pantTabT, k)) return;
  const a = lzA.userData, b = lzB.userData, { x } = pantTabT.userData;
  if (u < 1) ordenConVideo(a.x, O_WALTER, "quieta", 0, -1);
  ordenConVideo(b.x, { ...O_SERGIO, sonido: c > 0 ? ["CLAC", "CLAC CLAC", "CLAC CLAC CLAC"][Math.min(c, 3) - 1] : null }, c > 0 ? "clac" : "quieta", tt, -1);
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, 960, 1280); if (u < 1) x.drawImage(a.c, -1000 * u, 0); x.drawImage(b.c, 1000 * (1 - u), 0); pantTabT.needsUpdate = true;
}
// Q4p · "Ruidos de hoy"
function dibujarPanel(u1, u2) {
  const k = `p|${Math.round(u1 * 12)}|${Math.round(u2 * 12)}`; if (yaDib(pantTabT, k)) return;
  const { x } = pantTabT.userData; cabTab(x, "Ruidos de hoy", "Lunes · 2 autos");
  const fila = (y, H, u, f) => { if (u <= 0) return; x.save(); x.translate((1 - eo(u)) * 960, 0); x.fillStyle = "#ffffff"; rr(x, 34, y, 892, H, 40); f(y); x.restore(); };
  fila(290, 420, u1, (y) => { txt(x, "Walter", 76, y + 84, 900, 98); txt(x, "doblando", 76, y + 186, 700, 66, "#4a586e"); x.fillStyle = "#5ce611"; rr(x, 66, y + 258, 560, 122, 34); txt(x, "Resuelto", 104, y + 322, 900, 78); tilde(x, 562, y + 318, 56, "#0b1220", 15); });
  fila(746, 490, u2, (y) => { txt(x, "Sergio", 76, y + 84, 900, 98); txt(x, "doblando a fondo", 76, y + 186, 700, 66, "#4a586e"); x.fillStyle = "#16243d"; rr(x, 66, y + 254, 828, 200, 34); txt(x, "Óscar: revisar", 104, y + 312, 800, 66, "#efeee5"); txt(x, "homocinética", 104, y + 396, 900, 88, "#5ce611"); });
  pantTabT.needsUpdate = true;
}
// ---- el celular a pantalla llena (Q1c-e): un plano pegado a la cámara, con un hueco por donde se ve la escena (el visor) ----
const celT = lienzo(1080, 1920, () => {});
const CELU = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: celT, transparent: true, depthTest: false, toneMapped: false })); CELU.renderOrder = 30; CELU.layers.set(1); camera.add(CELU);
const VISOR = { x: 128, y: 492, w: 824, h: 640 };
const baseCel = (x) => {
  x.clearRect(0, 0, 1080, 1920); x.fillStyle = "#2c4268"; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = "rgba(5,10,20,0.45)"; rr(x, 78, 136, 960, 1690, 104); x.fillStyle = "#0b1220"; rr(x, 60, 110, 960, 1690, 104); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(63, 113, 954, 1684, 101); x.stroke();
  x.fillStyle = "#efeee5"; rr(x, 92, 142, 896, 1626, 76); x.save(); x.beginPath(); x.roundRect(92, 142, 896, 1626, 76); x.clip(); x.fillStyle = "#16243d"; x.fillRect(92, 142, 896, 312); x.fillStyle = "#5ce611"; x.fillRect(92, 454, 896, 12); x.restore();
  x.fillStyle = "#0b1220"; rr(x, 430, 158, 220, 44, 22);
  txt(x, "Mecánica Óscar", 140, 290, 900, 88, "#efeee5"); txt(x, "Tu turno: lunes 9:00", 140, 390, 800, 62, "#5ce611"); x.fillStyle = "#b4b2a3"; rr(x, 400, 1728, 280, 14, 7);
};
function dibujarCelGraba(rec, seg, p) {
  const k = `g|${rec}|${seg}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x);
  x.clearRect(VISOR.x, VISOR.y, VISOR.w, VISOR.h); x.strokeStyle = rec ? ROJO : "#0b1220"; x.lineWidth = 14; x.beginPath(); x.roundRect(VISOR.x, VISOR.y, VISOR.w, VISOR.h, 6); x.stroke();
  if (rec) { x.fillStyle = "#0b1220"; rr(x, 160, 524, 236, 92, 26); x.fillStyle = ROJO; x.beginPath(); x.arc(210, 570, 22, 0, 7); x.fill(); txt(x, `0:0${seg}`, 250, 572, 900, 58, "#efeee5"); }
  x.fillStyle = rec ? ROJO : "#5ce611"; rr(x, 128, 1166, 824, 168, 84);
  if (rec) { x.fillStyle = "#efeee5"; rr(x, 210, 1216, 68, 68, 12); txt(x, "Grabando", 320, 1254, 900, 88, "#efeee5"); } else txt(x, "Grabar el ruido", 540, 1254, 900, 88, "#0b1220", "center");
  txt(x, "Que grabe el acompañante,", 540, 1406, 800, 58, "#0b1220", "center"); txt(x, "o con el auto frenado", 540, 1484, 800, 58, "#0b1220", "center");
  pulsoV(x, 540, 1330, p, 1.6); celT.needsUpdate = true;
}
const OPC = ["En frío", "Frenando", "A más de 40", "Doblando"];
function dibujarCelCuando(sel, p) {
  const k = `c|${sel}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x);
  txt(x, "¿Cuándo lo hace?", 540, 568, 900, 84, "#0b1220", "center");
  OPC.forEach((o, i) => { const y = 660 + i * 208, s = sel && i === 3; x.fillStyle = s ? "#5ce611" : "#ffffff"; rr(x, 140, y, 800, 172, 46); x.strokeStyle = s ? "#0b1220" : "#c9c6b8"; x.lineWidth = 8; x.beginPath(); x.roundRect(140, y, 800, 172, 46); x.stroke(); txt(x, o, 196, y + 90, s ? 900 : 700, 80, "#0b1220"); if (s) { x.fillStyle = "#0b1220"; x.beginPath(); x.arc(856, y + 86, 48, 0, 7); x.fill(); tilde(x, 857, y + 88, 48, "#5ce611", 13); } });
  pulsoV(x, 740, 660 + 3 * 208 + 96, p, 1.8); celT.needsUpdate = true;
}
function dibujarCelEnviado(u) {
  const k = `e|${Math.round(u * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x);
  const s = 0.7 + 0.3 * bk(u); x.save(); x.translate(540, 800); x.scale(s, s); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(0, 0, 190, 0, 7); x.fill(); tilde(x, 6, 10, 190, "#0b1220", 46); x.restore();
  txt(x, "Enviado", 540, 1124, 900, 168, "#0b1220", "center"); txt(x, "Queda en la orden", 540, 1290, 800, 78, "#0b1220", "center"); txt(x, "de tu auto", 540, 1386, 800, 78, "#0b1220", "center"); celT.needsUpdate = true;
}
function ponerCelu(on) { CELU.visible = on; if (!on) return; const k = halfK(); CELU.position.set(0, 0, -1); CELU.scale.set(1080 * k, 1920 * k, 1); }
// ---- la orden de papel (P1p), escrita a mano, con la birome: set aparte en x = 140 ----
const PX = 140, PAPEL = new THREE.Group(); PAPEL.position.set(PX, 1, 0); scene.add(PAPEL);
const papT = lienzo(1000, 1400, () => {});
{
  PAPEL.add(caja(1.0, 1.5, 0.03, mat(0x8a5f3a, 0.8), 0, 0, -0.03, 0.03)); const h = plano(0.92, 1.288, papT, 0, -0.04, 0.0); h.material.roughness = 0.95; PAPEL.add(h);
  PAPEL.add(caja(0.36, 0.09, 0.05, M.acero, 0, 0.64, 0.015, 0.02)); PAPEL.add(caja(0.16, 0.06, 0.05, M.navy, 0, 0.69, 0.02, 0.02));
  const f = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), mat(0x1f3254, 0.9)); f.position.z = -0.1; f.receiveShadow = true; PAPEL.add(f);
}
function dibujarPapel(n) {
  const k = `pp|${n}`; if (yaDib(papT, k)) return; const { x } = papT.userData;
  x.fillStyle = "#f6f4ea"; x.fillRect(0, 0, 1000, 1400); x.fillStyle = "#16243d"; x.fillRect(0, 110, 1000, 150); txt(x, "Orden de trabajo", 50, 188, 900, 92, "#efeee5");
  txt(x, "SBC 4127 · Walter", 50, 340, 800, 70); x.fillStyle = "#b9c6d8"; for (let i = 0; i < 4; i++) x.fillRect(50, 580 + i * 250, 900, 6);
  x.fillStyle = "#1f3a78"; x.textAlign = "left"; x.textBaseline = "alphabetic"; x.font = CAV(236); x.fillText("Hace", 60, 560); const ps = [[500, 556], [110, 806], [530, 812]]; for (let i = 0; i < n; i++) { x.save(); x.translate(ps[i][0], ps[i][1] + 10); x.rotate([-0.03, 0.03, -0.05][i]); x.font = CAV(246); x.fillText("TAC", 0, 0); x.restore(); }
  papT.needsUpdate = true;
}
const BIROME = new THREE.Group(); PAPEL.add(BIROME);
