// =====================================================================================================
// LAS PANTALLAS (canvas; 1 px del canvas = 1 px del cuadro): el celular de Nacho y la tablet de Mauro
// =====================================================================================================
const CW = 860, CH = 1440, CCY = 1042, TW = 984, TH = 1400, TCY = 1040, FUNDA = "#0b1220";
const txt = (x, s, X, Y, peso, px, color, al = "left") => { x.fillStyle = color; x.font = F(peso, px); x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y); };
const caja2d = (x, X, Y, W, H, R, fondo, borde = null, lw = 7) => { x.fillStyle = fondo; x.beginPath(); x.roundRect(X, Y, W, H, R); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = lw; x.stroke(); } };
function pulsoV(x, cx, cy, u, k = 1) {   // el toque: un anillo verde que se abre y se va
  if (u < 0 || u >= 1) return;
  x.save(); x.globalAlpha = 0.55 * (1 - u); x.fillStyle = "#ffffff"; x.beginPath(); x.arc(cx, cy, k * (24 + 40 * u), 0, 7); x.fill();
  x.globalAlpha = 1 - u * u; x.strokeStyle = "#0b1220"; x.lineWidth = 15 * k; x.beginPath(); x.arc(cx, cy, k * (30 + 34 * u), 0, 7); x.stroke(); x.strokeStyle = "#5ce611"; x.lineWidth = 8 * k; x.stroke(); x.restore();
}
function celular(x, W, H, hora, titulo) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 226); txt(x, hora, 62, 52, 800, 46, "#efeee5"); x.fillStyle = "#efeee5"; x.beginPath(); x.roundRect(W - 128, 34, 66, 34, 9); x.fill(); x.fillRect(W - 60, 44, 7, 14); x.fillStyle = FUNDA; x.beginPath(); x.roundRect(W / 2 - 120, 18, 240, 56, 28); x.fill();
  txt(x, titulo, W / 2, 156, 900, titulo[0] === "¿" ? 76 : 84, "#efeee5", "center"); x.fillStyle = "#5ce611"; x.fillRect(0, 226, W, 10);
}
function esquinas(x, W, H, R, rayita = true) { if (rayita) { x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(W / 2 - 140, H - 30, 280, 12, 6); x.fill(); } x.fillStyle = FUNDA; x.beginPath(); x.rect(-2, -2, W + 4, H + 4); x.roundRect(0, 0, W, H, R); x.fill("evenodd"); }
// A · cuánta gente hay ahora
function dibujarAhora(x, W, H, { n = 40 } = {}) {
  celular(x, W, H, "18:30", "Estudio Mauro"); txt(x, "Ahora hay", W / 2, 352, 800, 104, "#0b1220", "center");
  txt(x, String(n), W / 2, 680, 900, 580, "#0b1220", "center"); txt(x, "personas", W / 2, 990, 800, 104, "#0b1220", "center");
  caja2d(x, 40, 1110, W - 80, 226, 56, "#a9483f", "#0b1220", 10); txt(x, "Lleno", W / 2, 1226, 900, 150, "#fff7f0", "center"); esquinas(x, W, H, 92);
}
// B · ¿a qué hora venís? → reservado
function dibujarReserva(x, W, H, { ap = -1, res = 0 } = {}) {
  celular(x, W, H, "18:30", res ? "Lunes, 21:00" : "¿A qué hora venís?");
  if (!res) {
    [["19:00", "Lleno", "#d5d2c4", "#7a7d84", "#7a7d84"], ["20:00", "22 anotados", "#ffffff", "#0b1220", "#2c3a54"], ["21:00", "8 anotados", "#5ce611", "#0b1220", "#0b1220"]].forEach(([h, d, f, c1, c2], i) => {
      const Y = 290 + i * 366; caja2d(x, 36, Y, W - 72, 326, 52, f, "#0b1220", 9); txt(x, h, 84, Y + 112, 900, 150, c1); txt(x, d, 86, Y + 244, 800, 88, c2); });
    pulsoV(x, 640, 1190, ap, 1.9);
  } else {
    caja2d(x, 36, 284, W - 72, 300, 56, "#16243d", "#0b1220", 9); txt(x, "Reservado", 74, 436, 900, 106, "#5ce611"); tilde(x, W - 118, 432, 78, "#5ce611", 24);
    caja2d(x, 36, 626, W - 72, 690, 56, "#5ce611", "#0b1220", 10); txt(x, "Sos el", W / 2, 744, 900, 136, "#0b1220", "center"); txt(x, "9", W / 2, 1052, 900, 480, "#0b1220", "center");
  }
  esquinas(x, W, H, 92);
}
// Q3 · A: el lunes a las 19, antes (sombra gris) y un mes después (verde). u 0..1
const HORAS = [7, 10, 15, 17, 19, 21], ANTES = [4, 6, 3, 14, 40, 9], DESPUES = [11, 8, 10, 16, 26, 14];
function flecha(x, X, Y, L, c, lw) { x.strokeStyle = c; x.lineWidth = lw; x.lineCap = x.lineJoin = "round"; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + L, Y); x.moveTo(X + L * 0.56, Y - L * 0.36); x.lineTo(X + L, Y); x.lineTo(X + L * 0.56, Y + L * 0.36); x.stroke(); }
function dibujarHoras(x, W, H, { u = 1, tot = 1 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, W, 10); txt(x, "Gente los lunes a las 19", W / 2, 80, 900, 72, "#efeee5", "center");
  txt(x, "40", 70, 330, 900, 260, "#8b8e94"); if (u > 0.12) flecha(x, 458, 330, 130, "#0b1220", 30); if (u > 0.12) txt(x, "26", W - 60, 330, 900, 260, "#2f7d08", "right");
  const Y0 = 1130, w = 124, sep = 22, X0 = (W - 6 * w - 5 * sep) / 2, K = 14.6;
  HORAS.forEach((h, i) => { const X = X0 + i * (w + sep), a = ANTES[i] * K, v = lerp(ANTES[i], DESPUES[i], u) * K, pico = i === 4;
    x.fillStyle = "#b9b7aa"; x.beginPath(); x.roundRect(X, Y0 - a, w, a, [18, 18, 0, 0]); x.fill();
    if (u > 0) { x.fillStyle = pico ? "#5ce611" : "#4bc00f"; x.strokeStyle = "#0b1220"; x.lineWidth = 7; x.beginPath(); x.roundRect(X, Y0 - v, w, v, [18, 18, 0, 0]); x.fill(); x.stroke(); }
    if (pico) { txt(x, "40", X + w / 2, Y0 - a - 44, 900, 74, "#6c7078", "center"); if (u > 0.5) txt(x, "26", X + w / 2, Y0 - v + 56, 900, 78, "#0b1220", "center"); }
    txt(x, String(h), X + w / 2, Y0 + 58, 900, 68, "#0b1220", "center"); });
  x.fillStyle = "#0b1220"; x.fillRect(X0 - 14, Y0, W - 2 * X0 + 28, 9); if (tot) { caja2d(x, 36, 1246, W - 72, 124, 36, "#5ce611", "#0b1220", 8); txt(x, "Sumando las seis: 76", 66, 1310, 900, 60, "#0b1220"); flecha(x, 752, 1310, 56, "#0b1220", 15); txt(x, "85", W - 66, 1310, 900, 60, "#0b1220", "right"); } esquinas(x, W, H, 52, false);
}
// Q3 · B: el plan tranquilo
const miles = (n) => "$ " + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
function dibujarPlan(x, W, H, { u = 1 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 190); x.fillStyle = "#5ce611"; x.fillRect(0, 190, W, 10); txt(x, "Plan tranquilo", W / 2, 100, 900, 118, "#efeee5", "center");
  txt(x, "De 14 a 17", W / 2, 320, 900, 136, "#0b1220", "center");
  caja2d(x, 36, 430, W - 72, 360, 52, "#ffffff", "#0b1220", 9); txt(x, "12 socios nuevos", W / 2, 540, 900, 96, "#0b1220", "center"); txt(x, "× $ 1.400", W / 2, 678, 900, 120, "#0b1220", "center");
  caja2d(x, 24, 840, W - 48, 500, 56, "#5ce611", "#0b1220", 10); txt(x, miles(16800 * u), W / 2, 1030, 900, 190, "#0b1220", "center"); txt(x, "por mes", W / 2, 1230, 900, 120, "#0b1220", "center"); esquinas(x, W, H, 52, false);
}
// los insertos, pegados a la cámara
function fondoInserto(g) { const P = (w, h, c, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w / PXK, h / PXK), new THREE.MeshBasicMaterial({ color: c, toneMapped: false })); m.position.set(0, y / PXK, z); g.add(m); }; P(1400, 2400, AZUL, 0, -0.06); P(1400, 620, 0xddd8c8, -930, -0.0595); P(1400, 26, 0x0b1220, -622, -0.059); }
// (r1) la casa de Nacho: pared verde grisácea, el respaldo del sillón y una lámpara colgante prendida
function fondoCasa(g) { const A = (geo, c, x, y, z) => { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: c, toneMapped: false })); m.position.set(x / PXK, y / PXK, z); g.add(m); return m; }, R = (w, h, c, x, y, z) => A(new THREE.PlaneGeometry(w / PXK, h / PXK), c, x, y, z);
  R(1400, 2400, 0xb9c6a8, 0, 0, -0.06); A(new THREE.CircleGeometry(0.25, 48), 0xd3dcc2, 388, 740, -0.0597); R(10, 200, 0x0b1220, 388, 960, -0.0594);
  const s = new THREE.Shape(); s.moveTo(-0.07, 0.07); s.lineTo(0.07, 0.07); s.lineTo(0.17, -0.09); s.lineTo(-0.17, -0.09); s.closePath(); A(new THREE.ShapeGeometry(s), 0x2c4268, 388, 800, -0.0592); R(340, 16, 0xfff3c9, 388, 704, -0.0591);
  A(rbox(1.5, 0.5, 0.004, 0.09, 4), 0x2c4268, 0, -850, -0.0586); R(1400, 14, 0x16243d, 0, -742, -0.056); }
const inserto = (W, H, cy, marco, fondo = fondoInserto) => { const I = { g: new THREE.Group() }; fondo(I.g); I.cel = crearCelInserto(W, H, 540, cy, marco, {}); I.g.add(I.cel.g); pegarACamara(I.g, camera, 10); I.g.visible = false; return I; };
const INS = { Q1i: inserto(CW, CH, CCY, 24, fondoCasa), Q3: inserto(TW, TH, TCY, 22) };
const INSERTO = { Q1i: "Q1i", Q1j: "Q1i", Q3: "Q3", Q3b: "Q3" };
// la mano que toca (de gym-no-veo-cambios): con profundidad propia, por encima del inserto
const MANO_T = (() => { const piel = ELENCO.nachoGym.piel, g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  g.add(mesh(rbox(0.12, 0.115, 0.055, 0.024, 4), m, 0, 0.055, 0)); g.add(mesh(new THREE.CapsuleGeometry(0.0185, 0.1, 6, 14), m, -0.038, 0.16, 0.004)); g.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.012, 0.014, 0.005), un, -0.038, 0.207, 0.0205));
  for (let i = 0; i < 3; i++) { g.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.022, 5, 12).rotateX(0.9), m, 0.0 + i * 0.03, 0.118 - i * 0.005, -0.008)); if (i) g.add(caja(0.0035, 0.03, 0.006, som, -0.015 + i * 0.03, 0.112, 0.022, 0.001)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0185, 0.055, 5, 12), m, -0.078, 0.07, -0.004); p.rotation.z = 0.8; g.add(p); g.add(mesh(new THREE.CapsuleGeometry(0.05, 1.2, 6, 20), m, 0, -0.62, 0.002));
  g.userData.punta = V3(-0.038, 0.228, 0); return g; })();
MANO_T.traverse((o) => { if (o.isMesh) { o.material.transparent = true; o.renderOrder = 60; o.castShadow = o.receiveShadow = false; } }); camera.add(MANO_T); MANO_T.visible = false;
function dibujarInterfaz(t, pa) {
  const q = (v, n = 30) => Math.round(v * n) / n;
  if (pa === "Q1i") { const e = { n: 40 }; pintar("a" + JSON.stringify(e), INS.Q1i, (x) => dibujarAhora(x, CW, CH, e)); }
  if (pa === "Q1j") { const u = sg(t, T.toca, T.toca + 0.35), e = { ap: t >= T.toca && u < 1 ? q(u) + 0.001 : -1, res: t >= T.res ? 1 : 0 }; pintar("b" + JSON.stringify(e), INS.Q1i, (x) => dibujarReserva(x, CW, CH, e)); }
  if (pa === "Q3") { const e = { u: q(eio(sg(t, T.baja, T.baja + 0.55)), 60), tot: t >= T.tot ? 1 : 0 }; pintar("h" + JSON.stringify(e), INS.Q3, (x) => dibujarHoras(x, TW, TH, e)); }
  if (pa === "Q3b") { const e = { u: 1 }; pintar("p" + JSON.stringify(e), INS.Q3, (x) => dibujarPlan(x, TW, TH, e)); }
}
function ponerMano(t, pa) {
  const a = T.toca - 0.42, b = T.res + 0.06; MANO_T.visible = pa === "Q1j" && t > a && t < b + 0.3; if (!MANO_T.visible) return;
  const u = eo(sg(t, a, T.toca - 0.06)) * (1 - ei(sg(t, b, b + 0.3))), ap = Math.max(0, 1 - Math.abs(t - T.toca) / 0.09), px = lerp(1000, 720, u), py = lerp(2150, 1520, u) , kk = halfK(), D = 0.9;
  MANO_T.scale.setScalar(1.05 * (kk * 1920) / 0.74); MANO_T.rotation.set(-0.15 - 0.1 * ap, 0, 0.3); MANO_T.position.set((px - 540) * kk * D, (960 - py) * kk * D, -D); MANO_T.updateMatrix(); const d = MANO_T.userData.punta.clone().multiply(MANO_T.scale).applyEuler(MANO_T.rotation); MANO_T.position.sub(d).setZ(-D - 0.01 * ap);
}
