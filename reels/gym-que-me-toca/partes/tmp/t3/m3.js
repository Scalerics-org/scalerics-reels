
// =====================================================================================================
// LAS PANTALLAS (canvas, Lexend): "Estudio Mauro · Rutinas". Pantallas genéricas con los colores de Scalerics.
// =====================================================================================================
const CW = 740, CH = 1290, TW = 900, TH = 1250;
const GRIS = "#3a4256";
function encApp(x, W, tit, sub, alto = 176) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, alto); x.fillStyle = "#5ce611"; x.fillRect(0, alto, W, 8);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 58); x.fillText(tit, 36, alto * 0.36); x.fillStyle = "#b9c3d3"; x.font = F(800, 42); x.fillText(sub, 38, alto * 0.76);
}
function barraSem(x, X, Y0, w, n) { for (let i = 0; i < 4; i++) { x.fillStyle = i < n ? "#5ce611" : "#d9d7c9"; x.strokeStyle = "#0b1220"; x.lineWidth = 4; x.beginPath(); x.roundRect(X + i * (w / 4), Y0, w / 4 - 10, 26, 13); x.fill(); x.stroke(); } }
const casillero = (x, X, Y0, s, ok) => { x.fillStyle = ok ? "#5ce611" : "#ffffff"; x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.roundRect(X, Y0, s, s, 14); x.fill(); x.stroke(); if (ok) tilde(x, X + s / 2, Y0 + s / 2 + 2, s * 0.62, "#0b1220", 10); };
// Q1 / Q4 · el celular de Graciela: su rutina de hoy (hechos: cuántos ejercicios tildó)
const EJ_G = [["Sentadilla con mancuerna", "3 × 12 · 8 kg"], ["Estocadas", "3 × 10"], ["Puente de glúteos", "3 × 15"], ["Gemelos", "3 × 15"], ["Plancha", "3 × 30 s"]];
function dibujarRutinaG(x, W, H, { hechos = 0, pulsa = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  encApp(x, W, "Estudio Mauro", "Hola, Graciela");
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(22, 206, W - 44, 206, 28); x.fill(); x.stroke();
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = GRIS; x.font = F(800, 40); x.fillText("Hoy te toca:", 50, 248); x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText("Día 2 · Piernas", 50, 314);
  x.fillStyle = GRIS; x.font = F(800, 40); x.fillText("Semana 2 de 4", 50, 376); barraSem(x, 370, 363, 320, 2);
  EJ_G.forEach(([n, d], i) => { const Y0 = 430 + i * 122; x.fillStyle = i < hechos ? "#cfeebc" : "#ffffff"; x.strokeStyle = i < hechos ? "#3fa60a" : "#b4b2a3"; x.lineWidth = 5; x.beginPath(); x.roundRect(22, Y0, W - 44, 110, 22); x.fill(); x.stroke();
    casillero(x, 40, Y0 + 23, 64, i < hechos); x.textAlign = "left"; x.fillStyle = "#0b1220"; x.font = F(900, 44); x.fillText(n, 124, Y0 + 36); x.fillStyle = GRIS; x.font = F(800, 40); x.fillText(d, 124, Y0 + 82);
    if (pulsa && i === hechos) dedo(x, 72, Y0 + 55, 1); });
  x.fillStyle = "#e4dcc2"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(22, 1046, W - 44, 138, 22); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.font = F(900, 40); x.fillText("Nota de Mauro:", 44, 1084); x.font = F(800, 40); x.fillText("cuidá la rodilla, bajá hasta el banco.", 44, 1140);
  x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(22, 1198, W - 44, 78, 26); x.fill(); x.fillStyle = hechos ? "#5ce611" : "#efeee5"; x.font = F(900, 48); x.textAlign = "center"; x.fillText(`${hechos} de 5`, W / 2 - (hechos ? 26 : 0), 1239); if (hechos) tilde(x, W / 2 + 96, 1236, 40, "#5ce611", 10);
}
// Q2 · el celular de Nacho: la rutina nueva
function dibujarRutinaN(x, W, H, { aviso = 1 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  encApp(x, W, "Estudio Mauro", "Hola, Nacho");
  if (aviso) { x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.roundRect(22, 204, W - 44, 96, 26); x.fill(); x.stroke(); x.fillStyle = "#0b1220"; x.font = F(900, 50); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("Rutina nueva · de Mauro", W / 2, 254); }
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(22, 322, W - 44, 236, 28); x.fill(); x.stroke();
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#0b1220"; x.font = F(900, 110); x.fillText("Rutina B", 50, 404); x.fillStyle = GRIS; x.font = F(800, 44); x.fillText("Semana 1 de 4", 52, 506); barraSem(x, 390, 493, 300, 1);
  [["Balanceo con pesa rusa", "3 × 15", 1], ["Remo", "3 × 12 · 45 kg", 1], ["Press banco", "3 × 10", 0], ["Plancha", "3 × 45 s", 1]].forEach(([n, d, nuevo], i) => { const Y0 = 582 + i * 134; x.fillStyle = "#ffffff"; x.strokeStyle = nuevo ? "#3fa60a" : "#b4b2a3"; x.lineWidth = nuevo ? 7 : 5; x.beginPath(); x.roundRect(22, Y0, W - 44, 120, 22); x.fill(); x.stroke();
    casillero(x, 40, Y0 + 28, 64, false); x.fillStyle = "#0b1220"; x.font = F(900, 46); x.textAlign = "left"; x.fillText(n, 124, Y0 + 40); x.fillStyle = nuevo ? "#2f7d08" : GRIS; x.font = F(nuevo ? 900 : 800, 42); x.fillText(d, 124, Y0 + 88); });
  x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(22, 1140, W - 44, 110, 26); x.fill(); x.fillStyle = "#efeee5"; x.font = F(900, 46); x.textAlign = "center"; x.fillText("Cambia en: 4 semanas", W / 2, 1196);
}
// Q2 · la tablet, panel "Rutinas": a quién le toca cambio hoy
const CAMBIO = [["Nacho", "Rutina A · semana 4 de 4", "hizo 11 de 12"], ["Majo", "Rutina A · semana 4 de 4", "hizo 12 de 12"], ["Sole", "Rutina B · semana 4 de 4", "hizo 9 de 12"]];
function dibujarPanelR(x, W, H, { foco = 0, pulsa = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  encApp(x, W, "Rutinas", "Turno 19:00 · 23 en sala", 190);
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#0b1220"; x.font = F(900, 60); x.fillText("Hoy les toca cambio:", 36, 268); const wt = x.measureText("Hoy les toca cambio: ").width;
  x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.roundRect(36 + wt, 226, 96, 84, 20); x.fill(); x.stroke(); x.fillStyle = "#0b1220"; x.font = F(900, 66); x.textAlign = "center"; x.fillText("3", 36 + wt + 48, 270);
  CAMBIO.forEach(([n, r, h], i) => { const Y0 = 336 + i * 262, f = foco && i === 0; x.fillStyle = f ? "#e3f4d6" : "#ffffff"; x.strokeStyle = f ? "#3fa60a" : "#16243d"; x.lineWidth = f ? 9 : 6; x.beginPath(); x.roundRect(24, Y0, W - 48, 240, 28); x.fill(); x.stroke();
    x.textAlign = "left"; x.fillStyle = "#0b1220"; x.font = F(900, 70); x.fillText(n, 54, Y0 + 62); x.fillStyle = GRIS; x.font = F(800, 44); x.fillText(r, 56, Y0 + 132); x.fillText(h, 56, Y0 + 190);
    const p = pulsa && i === 0; pill(x, W - 300, Y0 + 30, 250, 92, p ? "#3fa60a" : "#5ce611", "Cambiar", "#0b1220", 48, "#0b1220"); if (p) dedo(x, W - 150, Y0 + 80, 1); });
  x.fillStyle = "#7a8296"; x.font = F(800, 46); x.textAlign = "left"; x.fillText("Al día: 20", 40, 1168);
}
// Q2 · la tablet, el editor: los mismos renglones de la ficha de cartón, que cambian con un dedo
function dibujarEditor(x, W, H, { paso = 0, pulsa = 0, enviada = 0, arrastra = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  encApp(x, W, "Nacho", paso >= 1 ? "Rutina A → Rutina B" : "Rutina A · semana 4 de 4", 190);
  const R = [paso >= 1 ? ["Balanceo con pesa rusa", "3 × 15", 1] : ["Sentadilla", "3 × 12", 0], ["Remo", paso >= 2 ? "3 × 12 · 45 kg" : "3 × 12 · 40 kg", paso >= 2 ? 1 : 0], ["Press banco", "3 × 10", 0], ["Plancha", paso >= 3 ? "3 × 45 s" : "3 × 30 s", paso >= 3 ? 1 : 0]];
  R.forEach(([n, d, nuevo], i) => { const Y0 = 226 + i * 172 + (i === 0 ? -14 * arrastra : 0), X0 = 24 + (i === 0 ? 26 * arrastra : 0); x.fillStyle = nuevo ? "#e3f4d6" : "#ffffff"; x.strokeStyle = nuevo ? "#3fa60a" : "#16243d"; x.lineWidth = nuevo ? 8 : 6; x.beginPath(); x.roundRect(X0, Y0, W - 48, 156, 26); x.fill(); x.stroke();
    x.fillStyle = "#9aa0ae"; for (let k = 0; k < 3; k++) rr(x, X0 + 26, Y0 + 52 + k * 22, 46, 9, 4);
    x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#0b1220"; x.font = F(900, 54); x.fillText(n, X0 + 100, Y0 + 52); x.fillStyle = nuevo ? "#2f7d08" : GRIS; x.font = F(nuevo ? 900 : 800, 46); x.fillText(d, X0 + 100, Y0 + 112);
    if (i === 0 && arrastra > 0) dedo(x, X0 + 50, Y0 + 78, 1);
    if (pulsa === i + 1 && i > 0) dedo(x, X0 + 100 + 330, Y0 + 112, 1); });
  x.fillStyle = GRIS; x.font = F(800, 46); x.textAlign = "left"; x.fillText("Cambia en: 4 semanas", 40, 950);
  if (!enviada) { pill(x, 24, 1010, W - 48, 150, pulsa === 9 ? "#3fa60a" : "#5ce611", "Guardar y enviar", "#0b1220", 68, "#0b1220"); if (pulsa === 9) dedo(x, W / 2 + 210, 1088, 1); }
  else { x.fillStyle = "#cfeebc"; x.strokeStyle = "#3fa60a"; x.lineWidth = 8; x.beginPath(); x.roundRect(24, 1000, W - 48, 190, 30); x.fill(); x.stroke(); x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(900, 68); const s = "Enviada a Nacho"; const w0 = x.measureText(s).width; x.fillText(s, 60, 1066); tilde(x, 60 + w0 + 56, 1062, 56, "#3fa60a", 14); x.fillStyle = GRIS; x.font = F(800, 50); x.fillText("19:02", 62, 1140); }
}
// Q3 · la tablet, el panel del turno: el MISMO contador "¿Qué me toca?" de la parte 1, ahora en 0
function dibujarTurno(x, W, H, { n = 23, filas = 3 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  encApp(x, W, "Turno 19:00", "23 en sala", 190);
  // el contador (la misma caja navy de la parte 1)
  x.fillStyle = "#0b1220"; x.strokeStyle = "#5ce611"; x.lineWidth = 8; x.beginPath(); x.roundRect(24, 232, W - 48, 250, 30); x.fill(); x.stroke();
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; x.font = F(900, 74); x.fillText("¿Qué me toca?:", 54, 360); x.fillStyle = "#5ce611"; x.font = F(900, 190); x.textAlign = "right"; x.fillText("0", W - 64, 366);
  const fila = (Y0, et, val, ok) => { x.fillStyle = "#cfeebc"; x.strokeStyle = "#3fa60a"; x.lineWidth = 7; x.beginPath(); x.roundRect(24, Y0, W - 48, 250, 30); x.fill(); x.stroke(); x.textAlign = "left"; x.fillStyle = GRIS; x.font = F(800, 50); x.fillText(et, 54, Y0 + 66); x.fillStyle = "#0b1220"; x.font = F(900, 110); x.fillText(val, 54, Y0 + 168); if (ok) { const w0 = x.measureText(val).width; tilde(x, 54 + w0 + 70, Y0 + 160, 76, "#3fa60a", 18); } };
  if (filas >= 2) fila(508, "Ya marcaron ejercicios", `${n} de 23`, n >= 23);
  if (filas >= 3) fila(784, "Con la rutina vencida", "0", true);
  x.fillStyle = "#7a8296"; x.font = F(800, 44); x.textAlign = "left"; x.fillText("Lunes · 19:35", 40, 1130);
}

// =====================================================================================================
// LOS INSERTOS (pegados a la cámara): celulares, tablet y LA FICHA DE NACHO (se da vuelta de verdad)
// =====================================================================================================
function fondoInserto(g, tipo) {
  const P = (w, h, c, x, y, z, rz = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w / PXK, h / PXK), new THREE.MeshBasicMaterial({ color: c })); m.position.set(x / PXK, y / PXK, z); m.rotation.z = rz; g.add(m); return m; };
  if (tipo === "sala") { P(1500, 2600, 0x16243d, 0, 0, -0.06); P(2800, 240, 0x1f3254, 0, 380, -0.059, 0.42); P(1500, 16, 0x5ce611, 0, 930, -0.058); P(1500, 520, 0x0b1220, 0, -1020, -0.0585); }
  if (tipo === "mostrador") { P(1500, 2600, 0x16243d, 0, 0, -0.06); P(1500, 760, 0xd9d7c9, 0, -1000, -0.059); P(1500, 30, 0x5ce611, 0, -625, -0.058); }
}
const ESC_I = { Q1i: 0.93, Q4c: 0.93, Q2c: 0.93, Q2i: 0.95, Q2e: 0.95, Q3: 0.95 }, CY_I = 1056;
const inserto = (k, tipo, IW, IH, marcoR, opc) => { const I = { g: new THREE.Group() }; if (tipo) fondoInserto(I.g, tipo); I.cel = crearCelInserto(IW, IH, 540, 960 + (CY_I - 960) / ESC_I[k], marcoR, opc); I.g.add(I.cel.g); pegarACamara(I.g, camera, 10); I.g.visible = false; return I; };
const INS = {
  Q1i: inserto("Q1i", "sala", CW, CH, 34, { camara: true, funda: 0x8f7fa6 }),
  Q4c: inserto("Q4c", "sala", CW, CH, 34, { camara: true, funda: 0x8f7fa6 }),
  Q2c: inserto("Q2c", "sala", CW, CH, 34, { camara: true, funda: 0x365f28 }),
  Q2i: inserto("Q2i", "mostrador", TW, TH, 40, {}),
  Q2e: inserto("Q2e", "mostrador", TW, TH, 40, {}),
  Q3: inserto("Q3", "mostrador", TW, TH, 40, {}),
};
// ---- la ficha de Nacho, grande: frente / dorso; la segunda ficha abrochada asoma por abajo; el dedo de Mauro cuenta ----
const FICHA = new THREE.Group(); const FICHA_PIV = new THREE.Group(); FICHA.add(FICHA_PIV);
const FCY = 740;   // el centro de la ficha principal en pantalla (px)
const FI = {};
{ fondoInserto(FICHA, "mostrador");
  FICHA_PIV.position.set(0, (960 - FCY) / PXK, -0.02);
  const hoja = (tex, lado, orden) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(FW / PXK, FH / PXK), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, side: THREE.FrontSide })); if (lado < 0) m.rotation.y = Math.PI; m.userData.orden = orden; return m; };
  const borde = (orden) => { const m = new THREE.Mesh(new THREE.PlaneGeometry((FW + 16) / PXK, (FH + 16) / PXK), new THREE.MeshBasicMaterial({ color: 0x0b1220, side: THREE.DoubleSide })); m.userData.orden = orden; return m; };
  const g2 = new THREE.Group(); g2.position.set(26 / PXK, -FDY / PXK, 0); g2.rotation.z = -0.045; FICHA_PIV.add(g2);
  FI.b2 = borde(0); FI.f2 = hoja(ficha2FT, 1, 1); FI.d2 = hoja(ficha2DT, -1, 1); g2.add(FI.b2, FI.f2, FI.d2);
  FI.b1 = borde(2); FI.f1 = hoja(fichaFT, 1, 3); FI.d1 = hoja(fichaDT, -1, 3); FICHA_PIV.add(FI.b1, FI.f1, FI.d1);
  // el broche metálico (une las dos, abajo a la izquierda de la principal)
  FI.br = new THREE.Mesh(new THREE.PlaneGeometry(74 / PXK, 16 / PXK), new THREE.MeshBasicMaterial({ color: 0xc4c8cf, side: THREE.DoubleSide })); FI.br.position.set((-FW / 2 + 120) / PXK, (-FH / 2 + 52) / PXK, 0.0006); FI.br.rotation.z = 0.12; FI.br.userData.orden = 5; FICHA_PIV.add(FI.br);
  FI.brs = new THREE.Mesh(new THREE.PlaneGeometry(82 / PXK, 24 / PXK), new THREE.MeshBasicMaterial({ color: 0x4a5266, side: THREE.DoubleSide })); FI.brs.position.copy(FI.br.position); FI.brs.rotation.z = 0.12; FI.brs.userData.orden = 4; FICHA_PIV.add(FI.brs);
  // el dedo de Mauro (cápsula color piel con borde y uña)
  const dg = new THREE.Group(); FICHA.add(dg); FI.dedo = dg;
  const piel = new THREE.Color(PIEL.trigueña);
  const d0 = new THREE.Mesh(new THREE.CapsuleGeometry(46 / PXK, 420 / PXK, 6, 16), new THREE.MeshBasicMaterial({ color: 0x0b1220 })); d0.userData.orden = 7; d0.position.y = -(210 + 0) / PXK; dg.add(d0);
  const d1 = new THREE.Mesh(new THREE.CapsuleGeometry(38 / PXK, 420 / PXK, 6, 16), new THREE.MeshBasicMaterial({ color: piel })); d1.userData.orden = 8; d1.position.y = -210 / PXK; dg.add(d1);
  const un = new THREE.Mesh(new THREE.CircleGeometry(20 / PXK, 18), new THREE.MeshBasicMaterial({ color: piel.clone().lerp(new THREE.Color(0xffffff), 0.45) })); un.userData.orden = 9; un.position.set(0, -6 / PXK, 0.001); un.scale.set(1, 1.25, 1); dg.add(un);
  pegarACamara(FICHA, camera, 12); FICHA.visible = false; }
// dónde está en pantalla el casillero k (0..34) del dorso: 0-19 en la ficha principal, 20-34 en la abrochada
function casilleroPx(k) {
  if (k < 20) { const tx = GR.x0 + (k % 10) * GR.dx + GR.s / 2, ty = 116 + Math.floor(k / 10) * 96 + GR.s / 2; return [540 + (tx - FW / 2), FCY + (ty - FH / 2)]; }
  const j = k - 20, tx = GR.x0 + (j % 10) * GR.dx + GR.s / 2, ty = 100 + Math.floor(j / 10) * 96 + GR.s / 2; const lx = tx - FW / 2, ly = ty - FH / 2, a = -0.045;
  return [540 - 26 + lx * Math.cos(a) - ly * Math.sin(a), FCY + FDY + lx * Math.sin(a) + ly * Math.cos(a)];
}
function ponerFicha(t, pa) {
  FICHA.visible = !LIMPIO && (pa === "P3f" || pa === "P3d"); if (!FICHA.visible) return;
  const kk = halfK(), t0 = pa === "P3f" ? T.p3f : T.p3d, pop0 = pa === "P3f" ? 0.9 + 0.1 * eo(sg(t, t0, t0 + 0.16)) : 1;
  FICHA.position.set(0, 0, -1); FICHA.scale.setScalar(kk * PXK * pop0 * lerp(1.0, 1.03, sg(t, T.p3f, T.p3m)));
  const giro = pa === "P3d" ? Math.PI * eio(sg(t, T.p3d - 0.02, T.p3d + 0.3)) : 0, dorso = giro > Math.PI / 2;
  FICHA_PIV.rotation.set(0.0, giro, pa === "P3f" ? -0.03 + 0.012 * Math.sin(t * 2.1) : 0.012 * Math.sin(t * 2.1));
  // de frente la principal tapa a la abrochada; de dorso la abrochada (con sus 15 tildes) queda encima
  const ord = dorso ? { b1: 0, f1: 1, d1: 1, b2: 2, f2: 3, d2: 3 } : { b2: 0, f2: 1, d2: 1, b1: 2, f1: 3, d1: 3 };
  for (const k in ord) FI[k].renderOrder = 12 + ord[k]; FI.brs.renderOrder = 16; FI.br.renderOrder = 17;
  // el dedo recorre las tildes durante la pausa: 0 → 34
  const u = sg(t, T.p3d + 0.32, T.m6 - 0.05); FI.dedo.visible = dorso && t > T.p3d + 0.26;
  if (FI.dedo.visible) { const k = Math.min(34, u * 34.999), i = Math.floor(k), f = k - i, [ax, ay] = casilleroPx(i), [bx, by] = casilleroPx(Math.min(34, i + 1)); const salto = Math.abs(by - ay) > 30 ? eio(f) : f;
    const px = lerp(ax, bx, salto), py = lerp(ay, by, salto) + 34 - 10 * Math.abs(Math.sin(k * Math.PI)); FI.dedo.position.set((px - 540 + 18) / PXK, (960 - py) / PXK, -0.019); FI.dedo.rotation.z = 0.42; }
  FI.dedo.traverse((o) => { if (o.isMesh) o.renderOrder = 12 + o.userData.orden; });
}
function dibujarInterfaz(t, pa) {
  if (pa === "Q1i") { const e = { hechos: t >= T.ok1 ? 1 : 0, pulsa: t >= T.toca - 0.22 && t < T.ok1 + 0.12 ? 1 : 0 }; pintar(JSON.stringify(e), INS.Q1i, (x) => dibujarRutinaG(x, CW, CH, e)); }
  if (pa === "Q4c") { const e = { hechos: t >= T.ok3 ? 3 : 2, pulsa: t >= T.ok3 - 0.2 && t < T.ok3 + 0.12 ? 1 : 0 }; pintar(JSON.stringify(e), INS.Q4c, (x) => dibujarRutinaG(x, CW, CH, e)); }
  if (pa === "Q2c") pintar("n", INS.Q2c, (x) => dibujarRutinaN(x, CW, CH, {}));
  if (pa === "Q2i") { const e = { foco: t >= T.m11 + (CORTE.m11[0] ?? 0.6) - 0.1 ? 1 : 0, pulsa: 0 }; pintar(JSON.stringify(e), INS.Q2i, (x) => dibujarPanelR(x, TW, TH, e)); }
  if (pa === "Q2e") { const E = T.ed, paso = t < E[0] ? 0 : t < E[1] ? 1 : t < E[2] ? 2 : 3; const pul = (a) => t >= a - 0.18 && t < a + 0.06;
    const e = { paso, arrastra: t < E[0] ? Math.round(eo(sg(t, T.q2e + 0.1, E[0])) * 5) / 5 : 0, pulsa: pul(E[1]) ? 2 : pul(E[2]) ? 4 : t >= T.guarda - 0.2 && t < T.enviada ? 9 : 0, enviada: t >= T.enviada ? 1 : 0 }; pintar(JSON.stringify(e), INS.Q2e, (x) => dibujarEditor(x, TW, TH, e)); }
  if (pa === "Q3") { const e = { n: Math.round(23 * eo(sg(t, T.q3 + 0.25, T.q3 + 0.95))), filas: 3 }; pintar(JSON.stringify(e), INS.Q3, (x) => dibujarTurno(x, TW, TH, e)); }
}

// =====================================================================================================
// LAS TARJETAS: burbujas (por etapas), burbujas mudas, rótulos, el contador, el reloj que corre, el cronómetro
// =====================================================================================================
const ROJO = { fondo: "#c7655b", borde: C.navy };
const GL = {
  g1: [crearGlobo(["Mauro, ¿qué me", "[toca] hoy?"], 78)],
  m2: [crearGlobo(["Ya te digo."], 76), crearGlobo(["Ya te digo.", "Busco tu [ficha.]"], 76)],
  n3: [crearGlobo(["Mauro, ¿me cambiás", "la [rutina?]"], 72)],
  m4: [crearGlobo(["Acá dice:"], 74), crearGlobo(["Acá dice: cambiar", "en [cuatro semanas.]"], 72)],
  n5: [crearGlobo(["¿Y [cuántas] van?"], 84)],
  m6: [crearGlobo(["…[Treinta y cinco.]"], 84)],
  m7: [crearGlobo(["Graciela, la tuya", "no aparece."], 72), crearGlobo(["Graciela, la tuya", "no aparece.", "Hacé la de [Nacho.]"], 72)],
  g8: [crearGlobo(["Esa la sé", "de [memoria.]"], 82)],
  m9: [crearGlobo(["Graciela, ¿qué te", "[toca] hoy?"], 78)],
  g10: [crearGlobo(["Piernas."], 82), crearGlobo(["Piernas.", "[Acá la tengo.]"], 82)],
  m11: [crearGlobo(["Nacho."], 80), crearGlobo(["Nacho.", "Semana [cuatro.]"], 78), crearGlobo(["Nacho. Semana cuatro.", "[Te toca cambio.]"], 70)],
  n12: [crearGlobo(["¿Ya?"], 84), crearGlobo(["¿Ya?", "¿[Cuántas] van?"], 84)],
  m13: [crearGlobo(["[Cuatro.]"], 84)],
  g14: [crearGlobo(["Nacho, ¿y [eso?]"], 84)],
  n15: [crearGlobo(["[Rutina nueva.]"], 82)],
  g16: [crearGlobo(["Esa [no] la sé."], 84)],
  m17: [crearGlobo(["Dale [cuatro semanas.]"], 72)],
};
const MUDAS = [0, 1, 2, 3, 4, 5].map(() => crearGlobo(["¿Qué me toca?"], 50));
const NUMS = ["1…", "2…", "3…"].map((s) => crearGlobo([s], 62));
const ROT = {
  p2: crearRotulo([["23 socios · 35 min", "#efeee5", 64], ["buscando fichas", "#efeee5", 64]], 64, ROJO),
  r1: crearRotulo([["La misma rutina", "#efeee5", 60], ["hace 8 meses", "#efeee5", 78]], 64, ROJO),
  r2: crearRotulo([["Este año se fueron 4", "#efeee5", 62], ["con la rutina del primer día", "#efeee5", 50]], 60, ROJO),
  r3: crearRotulo([["4 × $ 1.900 =", "#efeee5", 58], ["$ 7.600 por mes", "#efeee5", 84]], 66, ROJO),
  q1: crearRotulo([["Cada socio, su rutina", null, 58], ["[en el celular]", null, 66]], 58),
  q2: crearRotulo([["El profe la cambia", null, 58], ["[desde el panel]", null, 66]], 58),
  q2c: crearRotulo([["Le llega", null, 58], ["[al instante]", null, 66]], 58),
};
// el contador "¿Qué me toca?: n" (rojo apagado; en la parte 2 vuelve en 0 dentro del panel)
const CONT = crearTarjeta(760, 130, () => {}, { fondo: "#0b1220", borde: C.cr });
let cCont = -1;
function ponerCont(t, cx, cy) {
  const n = [1, 9, 23][T.cont.filter((c) => t >= c).length - 1]; if (!n) return;
  if (n !== cCont) { cCont = n; redibujar(CONT, (x, W, H) => { x.textBaseline = "middle"; x.fillStyle = "#efeee5"; x.textAlign = "left"; x.font = F(900, 62); x.fillText("¿Qué me toca?:", 30, H / 2 + 2); x.fillStyle = "#e0796d"; x.textAlign = "right"; x.font = F(900, 96); x.fillText(String(n), W - 30, H / 2 + 4); }); }
  const ti = T.cont.filter((c) => t >= c).at(-1); ponerGlobo(CONT, cx, cy, 0.94 + 0.06 * bk(sg(t, ti, ti + 0.14)), null, 3);
}
// el reloj que corre de 19:00 a 19:35 (tarjeta roja)
const RELOJ_L = crearTarjeta(300, 116, () => {}, { fondo: "#c7655b", borde: C.navy });
let cRelL = "";
function ponerRelojL(t, cx, cy) {
  const m = Math.round(35 * sg(t, T.p2b + 0.1, T.cont[2] + 0.1)), s = `19:${String(m).padStart(2, "0")}`;
  if (s !== cRelL) { cRelL = s; redibujar(RELOJ_L, (x, w, h) => { x.fillStyle = "#efeee5"; x.font = F(900, 84); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(s, w / 2, h / 2 + 4); }); }
  ponerGlobo(RELOJ_L, cx, cy, 1, null, 3);
}
// el inserto chico del cronómetro (0:14 corriendo en P1; 0:30 ✓ verde en Q1)
const CRONO_C = crearTarjeta(330, 130, () => {}, { fondo: "#0b1220", borde: C.cr });
const CRONO_OK = crearTarjeta(400, 130, (x, W, H) => { x.fillStyle = "#5ce611"; x.font = F(900, 92); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("0:30", 34, H / 2 + 4); tilde(x, 318, H / 2, 64, "#5ce611", 16); }, { fondo: "#0b1220", borde: C.g });
let cCr = "";
function ponerCrono(t, q, cx, cy, desde) {
  const s = q ? Math.min(30, 27 + Math.floor((t - T.q1) / ((T.crono - T.q1) / 3))) : 14 + Math.floor(t / 1.0);
  if (q && t >= T.crono) { ponerGlobo(CRONO_OK, cx, cy, 0.92 + 0.08 * bk(sg(t, T.crono, T.crono + 0.16)), null, 2); return; }
  const txt = `0:${String(s).padStart(2, "0")}`; if (txt !== cCr) { cCr = txt; redibujar(CRONO_C, (x, W, H) => { x.fillStyle = "#efeee5"; x.font = F(900, 92); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, W / 2, H / 2 + 4); }); }
  ponerGlobo(CRONO_C, cx, cy, 1, null, 2);
}
const GUIAS = [crearGuia(), crearGuia()];

// =====================================================================================================
// PLANOS (px, py, pz, mx, my, mz, fov) · cada plano: claves [t, ...cámara] (Catmull-Rom)
// =====================================================================================================
const CAM0 = [0.0, 1.12, 3.05, -0.12, 0.74, -1.3, 50];
const CAM_2S = [1.02, 1.5, -0.35, 1.02, 1.2, -4.2, 44];      // plano a dos en la esquina del mostrador
const CAM_N = [2.5, 1.5, -1.6, 0.52, 1.28, -3.82, 33];        // contraplano del que está en la esquina (Nacho / Graciela)
const CAM_M = [1.15, 1.52, -1.55, 1.52, 1.3, -4.5, 33];        // primer plano de Mauro detrás del mostrador
const CAM_SQ = [-0.05, 1.3, 2.3, -0.05, 0.86, -2.0, 50];       // la sentadilla a la par / la pesa rusa
const PLANOS = [];
function armarPlanos() {
  const P = (n, a, claves) => PLANOS.push([n, a, claves]);
  const mv = (c, d, f = 0) => c.map((v, i) => v + (d[i] ?? 0) + (i === 6 ? f : 0));
  P("P1", 0, [[0, ...CAM0], [T.para, ...mv(CAM0, [0, 0, -0.12], -1)], [T.para + 0.5, 0.05, 1.5, 2.85, 0.0, 1.06, -1.4, 50], [T.p2, 0.2, 1.56, 2.7, 0.3, 1.1, -1.6, 49]]);
  P("P2a", T.p2, [[T.p2, BOX.x + 0.26, Y + 0.6, BOX.z + 0.86, BOX.x + 0.0, Y + 0.14, BOX.z - 0.02, 36], [T.p2b, BOX.x + 0.22, Y + 0.56, BOX.z + 0.8, BOX.x, Y + 0.14, BOX.z - 0.02, 35]]);
  P("P2b", T.p2b, [[T.p2b, 1.62, 2.62, -5.12, 1.3, 0.85, -1.9, 62], [T.p3, 1.62, 2.56, -5.1, 1.3, 0.82, -1.9, 59]]);
  P("P3", T.p3, [[T.p3, ...mv(CAM_2S, [0, 0, 0.25], 1)], [T.p3f, ...CAM_2S]]);
  P("P3f", T.p3f, [[T.p3f, ...CAM_2S]]);
  P("P3n", T.p3n, [[T.p3n, ...CAM_N], [T.p3d, ...mv(CAM_N, [-0.05, 0, -0.06], -0.5)]]);
  P("P3d", T.p3d, [[T.p3d, ...CAM_2S]]);
  P("P3m", T.p3m, [[T.p3m, ...CAM_M], [T.p3x, ...mv(CAM_M, [0.0, 0, -0.12], -1)]]);
  P("P3x", T.p3x, [[T.p3x, ...mv(CAM_N, [-0.05, 0, -0.06], -0.5)], [T.p4, ...mv(CAM_N, [-0.12, 0, -0.16], -1.6)]]);
  P("P4", T.p4, [[T.p4, BOX.x + 0.5, Y + 0.95, BOX.z + 1.25, BOX.x + 0.12, Y + 0.02, BOX.z, 40], [T.p4m, BOX.x + 0.46, Y + 0.9, BOX.z + 1.18, BOX.x + 0.12, Y + 0.02, BOX.z, 39]]);
  P("P4m", T.p4m, [[T.p4m, ...mv(CAM_2S, [0, 0, 0.2], 1)], [T.p4g, ...CAM_2S]]);
  P("P4g", T.p4g, [[T.p4g, ...CAM_N], [T.p4s, ...mv(CAM_N, [-0.06, 0, -0.08], -0.8)]]);
  P("P4s", T.p4s, [[T.p4s, ...CAM_SQ], [P1, ...mv(CAM_SQ, [0, 0, -0.15], -1)]]);
  P("Q1", P2, [[P2, ...CAM0], [T.sube, ...mv(CAM0, [0, 0, -0.12], -1)], [T.sube + 0.5, 0.0, 1.5, 2.85, -0.12, 1.06, -1.4, 50], [T.q1i, -0.05, 1.52, 2.7, -0.2, 1.1, -1.5, 48]]);
  P("Q1i", T.q1i, [[T.q1i, ...CAM0]]);
  P("Q2", T.q2, [[T.q2, 1.45, 1.55, -1.0, 1.62, 1.12, -4.3, 40], [T.q2i, 1.47, 1.54, -1.2, 1.62, 1.12, -4.3, 39]]);
  P("Q2i", T.q2i, [[T.q2i, ...CAM_2S]]);
  P("Q2n", T.q2n, [[T.q2n, ...mv(CAM_2S, [0, 0, 0.2], 1)], [T.q2m, ...CAM_2S]]);
  P("Q2m", T.q2m, [[T.q2m, ...CAM_M], [T.q2e, ...mv(CAM_M, [0.0, 0, -0.08], -0.6)]]);
  P("Q2e", T.q2e, [[T.q2e, ...CAM_2S]]);
  P("Q2c", T.q2c, [[T.q2c, ...CAM_2S]]);
  P("Q3", T.q3, [[T.q3, ...CAM_2S]]);
  P("Q3s", T.q3s, [[T.q3s, -0.75, 1.3, 0.75, BANCO.x + 0.3, 0.84, BANCO.z + 0.4, 44], [T.q4, -0.78, 1.3, 0.55, BANCO.x + 0.3, 0.84, BANCO.z + 0.4, 43]]);
  P("Q4", T.q4, [[T.q4, ...CAM_SQ], [T.q4n, ...mv(CAM_SQ, [0, 0, -0.2], -1)]]);
  P("Q4n", T.q4n, [[T.q4n, 0.2, 1.4, 0.75, 0.42, 1.12, -1.9, 40], [T.q4g, 0.2, 1.4, 0.65, 0.42, 1.12, -1.9, 39.5]]);
  P("Q4g", T.q4g, [[T.q4g, -0.2, 1.42, 1.25, -0.2, 1.16, -2.2, 42], [T.q4c, -0.2, 1.42, 1.05, -0.2, 1.16, -2.2, 41]]);
  P("Q4c", T.q4c, [[T.q4c, ...CAM_SQ]]);
  P("C", T.c, [[T.c, CIERRE_M.x - 0.1, 1.5, -6.85, CIERRE_M.x - 0.1, 0.84, -3.2, 46], [DUR, CIERRE_M.x - 0.1, 1.5, -6.65, CIERRE_M.x - 0.1, 0.84, -3.2, 45]]);
}
armarPlanos();
const INSERTO = { Q1i: "Q1i", Q4c: "Q4c", Q2c: "Q2c", Q2i: "Q2i", Q2e: "Q2e", Q3: "Q3" };

// =====================================================================================================
// LUCES (la sala de noche: los paneles del techo, luz pareja)
// =====================================================================================================
function luces(pa) {
  scene.environmentIntensity = 0.38; cielo.intensity = 1.6; techoL.intensity = 1.2; relleno.intensity = 0.7; rim.intensity = 0.4; caraL.intensity = 0;
  if (pa === "C") { relleno.position.set(2.0, 2.2, -7); relleno.target.position.set(2.1, 1.2, -3.2); relleno.intensity = 1.0; ponerLuz(2.0, -2.0); }
  else if (/^(P2|P3|P4$|P4m|P4g|Q2)/.test(pa)) { relleno.position.set(1.0, 2.4, 0.5); relleno.target.position.set(1.2, 1, -4.2); ponerLuz(1.2, -3.2); }
  else { relleno.position.set(0.3, 2.4, 4); relleno.target.position.set(0, 1, -1.5); ponerLuz(0, -1.5); }
  relleno.target.updateMatrixWorld();
}

// =====================================================================================================
// LOS OBJETOS, POR TIEMPO
// =====================================================================================================
const _a = new THREE.Vector3(), _b = new THREE.Vector3();
const enManoDe = (obj, per, lado, off = V3(0, 0, 0)) => { const m = manoMundo(per, lado, _a); obj.position.copy(m).add(off); };
const mirarA = (obj, w) => { const o = new THREE.Object3D(); o.position.copy(obj.position); o.lookAt(w); obj.quaternion.copy(o.quaternion); };
function ponerObjetos(t, pa) {
  const q = t >= P2;
  // ---- la caja de zapatos: llena (hasta P4), dada vuelta (P4), vacía en las manos de Mauro (P4s), con BANDAS (parte 2) ----
  const volcada = !q && t >= T.p4, enManos = pa === "P4s";
  for (const m of ETQ_M) { const tex = (q ? ETQ.b : ETQ.f)[m.userData.i]; if (m.material.map !== tex) { m.material.map = tex; m.material.needsUpdate = true; } }
  FICHAS_IM.visible = SEPS.visible = !q && !volcada; BANDAS.visible = q; SUELTAS.visible = volcada; CAJA_Z.userData.tapa.visible = !enManos;
  CAJA_Z.rotation.set(0, 0, 0); CAJA_IN.rotation.set(0, 0, 0); CAJA_IN.position.set(0, 0.007, 0);
  if (enManos) { const a = manoMundo(mauro, "I", _a).clone(), b = manoMundo(mauro, "D", _b); CAJA_Z.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(0, -0.04, 0.02)); CAJA_Z.rotation.set(0.25, mauro.raiz.rotation.y + Math.PI / 2, 0); }
  else if (volcada) { CAJA_Z.position.set(BOX.x - 0.08, Y, BOX.z - 0.02); CAJA_Z.rotation.y = 0.5; CAJA_IN.rotation.set(0, 0, Math.PI - 0.16); CAJA_IN.position.set(0.02, BX.h + 0.03, 0); CAJA_Z.userData.tapa.visible = false; }
  else { CAJA_Z.position.set(q ? BOX.x - 0.12 : BOX.x, Y, q ? BOX.z + 0.02 : BOX.z); CAJA_Z.rotation.y = q ? 0.18 : 0; }
  // ---- la ficha que sube en el montaje ----
  FICHA_UP.visible = pa === "P2a" || pa === "P2b";
  if (FICHA_UP.visible) { const [i] = fichaArriba(pa === "P2a" ? t : T.p2b - 0.01); const tex = fichaNomT[Math.max(0, i)]; if (FICHA_UP.userData.p.material.map !== tex) { FICHA_UP.userData.p.material.map = tex; FICHA_UP.userData.p.material.needsUpdate = true; }
    FICHA_UP.position.copy(fichaUpPos(pa === "P2a" ? t : T.p2b - 0.01)); if (pa === "P2b") FICHA_UP.position.y += 0.03 * Math.abs(Math.sin(t * 9)); FICHA_UP.rotation.set(-0.1, 0, 0); FICHA_UP.visible = pa === "P2b" || t >= T.fichas[0]; }
  // ---- la ficha de Nacho en la mano de Mauro (planos a dos) ----
  FICHA_3D.visible = !q && t >= T.saca && t < T.p4;
  if (FICHA_3D.visible) { enManoDe(FICHA_3D, mauro, "D", V3(0, 0.07, 0)); const u = eio(sg(t, T.p3d, T.p3d + 0.3)); FICHA_3D.rotation.set(-0.2, mauro.raiz.rotation.y - 0.2 + Math.PI * u, 0.05); }
  // ---- el cronómetro: en la mano (P1, Q1) o colgado en el pecho ----
  { const enMano = pa === "P1" || pa === "Q1"; mauro.raiz.updateMatrixWorld(true);
    if (enMano) { enManoDe(CRONO, mauro, "D", V3(0, 0.05, 0)); mirarA(CRONO, mauro.cabeza.localToWorld(V3(0, 0.25, 0.3))); }
    else { CRONO.position.copy(mauro.cuerpo.localToWorld(V3(0, 0.2, 0.232))); CRONO.quaternion.copy(mauro.cuerpo.getWorldQuaternion(new THREE.Quaternion())); CRONO.rotateX(-0.12); } }
  // ---- Graciela: el bidón en la derecha (en el piso cuando hace sentadillas), el celular en la izquierda (Q1, final de Q4) ----
  const gEnSala = graciela.raiz.position.x < 100;
  BIDON.visible = gEnSala;
  if (pa === "P4s" || pa === "C") BIDON.position.set(graciela.raiz.position.x - 0.42, 0, graciela.raiz.position.z + 0.1);
  else if (pa === "Q3s") BIDON.position.set(BANCO.x - 0.45, BANCO.h, BANCO.z);
  else if (t >= T.q4 && t < T.c) BIDON.position.set(SQ_G.x - 0.42, 0, SQ_G.z + 0.1);
  else if (gEnSala) { enManoDe(BIDON, graciela, "D", V3(0, -0.3, 0.0)); }
  BIDON.rotation.set(0, graciela.raiz.rotation.y, 0);
  CEL_G.visible = pa === "Q1" || (t >= T.q4c - 0.3 && t < T.c);
  if (CEL_G.visible) { enManoDe(CEL_G, graciela, "I", V3(0, 0.07, 0)); graciela.raiz.updateMatrixWorld(true); const hacia = pa === "Q1" && t >= T.g10 + 0.1 ? mauro.cabeza.localToWorld(V3(0, 0.25, 0.3)) : graciela.cabeza.localToWorld(V3(0, 0.25, 0.3)); mirarA(CEL_G, hacia); }
  CEL_N.visible = false;
  TOALLA_N.visible = (t >= T.p3 && t < T.p4) || (q && t >= T.levanta + 0.7 && t < T.q3);
  // ---- la tablet: en su atril (parte 2); bajo el brazo de Mauro en Q4 ----
  const bajoBrazo = q && t >= T.q4 && t < T.c;
  TABLET.visible = q && !bajoBrazo; TABLET.position.set(TAB.x, Y, TAB.z); TABLET.rotation.y = Math.PI;
  TAB2.visible = bajoBrazo; if (bajoBrazo) { enManoDe(TAB2, mauro, "I", V3(0, 0.12, 0)); TAB2.rotation.set(0, mauro.raiz.rotation.y + Math.PI / 2, 0.12); }
  // ---- la mancuerna de Graciela (Q3s), la pesa rusa de Nacho (Q4, C), las mancuernas de los que hacen curl ----
  MANC_G.visible = pa === "Q3s"; if (MANC_G.visible) { const a = manoMundo(graciela, "I", _a).clone(), b = manoMundo(graciela, "D", _b); MANC_G.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(0, 0.04, 0.02)); MANC_G.rotation.set(Math.PI / 2, graciela.raiz.rotation.y, 0); }
  KETTLE_N.visible = (t >= T.q4 && t < T.c) || pa === "C";
  if (KETTLE_N.visible) { const a = manoMundo(nacho, "I", _a).clone(), b = manoMundo(nacho, "D", _b), m = a.add(b).multiplyScalar(0.5); nacho.raiz.updateMatrixWorld(true); const h = nacho.cuerpo.localToWorld(V3(0, 0.44, 0)); const dir = m.clone().sub(h).normalize(); KETTLE_N.position.copy(m).addScaledVector(dir, 0.21 * 1.15); KETTLE_N.quaternion.setFromUnitVectors(V3(0, -1, 0), dir); }
  let k = 0; for (const [i, r] of RELLENO.entries()) { const L = lugarSocio(i, t, pa); if (L && L[3] === "curl" && k < 4) { for (const lado of ["I", "D"]) { const m = MANCS[k++]; if (!m) break; m.visible = true; enManoDe(m, r, lado, V3(0, 0, 0)); m.rotation.set(0, r.raiz.rotation.y + Math.PI / 2, 0); } } }
  for (; k < 4; k++) MANCS[k].visible = false;
  ponerReloj(19, (!q && t >= T.p3) || (q && t >= T.q3) ? 35 : 0);
  ASPAS.rotation.z = t * 9;
}

// =====================================================================================================
// RENDER
// =====================================================================================================
const coronillaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.56, 0))); };
function hablar(g, per, s, orden = 1, dx = 0, minArriba = 130) {
  const [hx, hy] = coronillaPx(per); const { H } = g.userData;
  const cy = Math.max(hy - 90 - H / 2, H / 2 + minArriba);
  ponerGlobo(g, hx + dx, cy, s, [hx, Math.max(hy + 6, cy + H / 2 + 40)], orden);
}
function camaraDe(pl, t) { const claves = pl[2]; if (claves.length === 1) return claves[0].slice(1); return catmull(claves, t); }
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual;
  // ---- personajes ----
  mauro.poner(poseMauro(t, pa)); mauro.raiz.updateMatrixWorld(true);
  graciela.poner(poseGraciela(t, pa)); graciela.raiz.updateMatrixWorld(true);
  if (pa === "Q3s") mauro.poner(poseMauro(t, pa));   // la mano de Mauro va al hombro de Graciela ya puesta
  nacho.poner(poseNacho(t, pa));
  RELLENO.forEach((r, i) => r.poner(poseSocio(r, i, t, pa)));
  for (const p of TODOS) { p.raiz.rotation.x = TUMBA.get(p) ?? 0; p.raiz.visible = p.raiz.position.x < 100; p.raiz.updateMatrixWorld(true); }
  ponerObjetos(t, pa);
  // ---- cámara ----
  const v = camaraDe(pl, t);
  ponerCam(v, t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (VER === "portada") ponerCam(CAM_PORTADA, t);
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano) p.ojoLejano(camera.position);
  // ---- insertos ----
  dibujarInterfaz(t, pa);
  for (const k in INS) INS[k].g.visible = !LIMPIO && INSERTO[pa] === k;
  const I = INS[INSERTO[pa]];
  if (I && I.g.visible) { const kk = halfK(), k0 = sg(t, pl[1], pl[1] + 1.6); const pop0 = 0.92 + 0.08 * eo(sg(t, pl[1], pl[1] + 0.16)); I.g.position.set(0, 0, -1); I.g.scale.setScalar(kk * PXK * ESC_I[pa] * pop0 * lerp(1.0, 1.025, eo(k0))); }
  ponerFicha(t, pa);
  // ---- tarjetas ----
  for (const k in GL) for (const g of GL[k]) g.visible = false;
  for (const k in ROT) ROT[k].visible = false;
  for (const g of [...MUDAS, ...NUMS, CONT, RELOJ_L, CRONO_C, CRONO_OK, ...GUIAS]) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    // la burbuja de la línea k (por etapas: CORTE dice dónde arranca cada frase); per = quién habla, o un cy fijo sin cola
    const decir = (k, per, { hasta = fin(k) + 0.45, dx = 0, orden = 1, minArriba = 130 } = {}) => {
      const ti = T[k]; if (t < ti - 0.04 || t >= hasta) return; const cs = CORTE[k] || [], gs = GL[k];
      let i = 0; while (i < gs.length - 1 && i < cs.length && t >= ti + cs[i] - 0.03) i++;
      const t0 = i === 0 ? ti - 0.04 : ti + cs[i - 1] - 0.03, s = i === 0 ? ent(t0) : 0.97 + 0.03 * bk(sg(t, t0, t0 + 0.16));
      if (typeof per === "number") ponerGlobo(gs[i], 540, per, s, null, orden); else hablar(gs[i], per, s, orden, dx, minArriba);
    };
    const muda = (g, per, ti, dx = 0, dy = 0) => { if (t < ti) return; const [hx, hy] = coronillaPx(per); ponerGlobo(g, hx + dx, hy - 70 + dy, ent(ti) * 0.9, [hx, hy + 4], 0); };
    const rot = (g, ti, cx, cy, hasta = 1e9) => { if (t >= ti && t < hasta) ponerGlobo(g, cx, cy, ent(ti), null, 2); };
    const crono = (q) => { const [hx, hy] = enPantalla(manoMundo(mauro, "D", _a)); const cx = hx + 250, cy = hy + 150; ponerCrono(t, q, cx, cy); ponerGuia(GUIAS[0], cx - 120, cy - 50, hx + 30, hy + 20, 1); };
    if (pa === "P1") {
      if (t < T.para - 0.05) crono(false);
      muda(MUDAS[0], RELLENO[0], 0, -40, 0); muda(MUDAS[1], RELLENO[1], 0, 60, -40);
      decir("g1", graciela, { minArriba: 420 }); decir("m2", mauro, { minArriba: 420 });
    }
    if (pa === "P2b") {
      COLA_QUIEN.forEach((q, k) => muda(MUDAS[k], RELLENO[q], T.p2b + 0.08 + k * 0.17, k % 2 ? 90 : -90, 0));
      ponerCont(t, 430, 250); ponerRelojL(t, 900, 420);
      rot(ROT.p2, T.rot2, 540, 1500);
    }
    if (pa === "P3") decir("n3", nacho);
    if (pa === "P3f") decir("m4", 250);
    if (pa === "P3n") decir("n5", nacho);
    if (pa === "P3m") { decir("m6", mauro, { hasta: T.p3x }); rot(ROT.r1, T.rot[0], 540, 1480); }
    if (pa === "P3x") { rot(ROT.r2, T.rot[1], 540, 1440, T.rot[2]); rot(ROT.r3, T.rot[2], 540, 1440); }
    if (pa === "P4m") decir("m7", mauro);
    if (pa === "P4g") decir("g8", graciela);
    if (pa === "P4s") { [graciela, nacho].forEach((p, i) => { const k = Math.min(1, Math.floor((t - T.p4s + 0.1) / 0.62)); if (k >= 0) muda(NUMS[k + (i ? 0 : 0)], p, T.p4s, 0, -20); }); }
    if (pa === "Q1") { if (t < T.sube + 0.5) crono(true); decir("m9", mauro, { minArriba: 150 }); decir("g10", graciela, { hasta: T.q1i, minArriba: 150 }); }
    if (pa === "Q1i") { decir("g10", 250, { hasta: fin("g10") + 0.25 }); rot(ROT.q1, T.rotQ1, 540, 250); }
    if (pa === "Q2i") decir("m11", 250, { hasta: T.q2n });
    if (pa === "Q2n") { decir("m11", mauro, { hasta: fin("m11") + 0.15 }); decir("n12", nacho); }
    if (pa === "Q2m") decir("m13", mauro, { hasta: T.q2e });
    if (pa === "Q2e") rot(ROT.q2, T.q2e + 0.3, 540, 250);
    if (pa === "Q2c") rot(ROT.q2c, T.q2c + 0.3, 540, 250);
    if (pa === "Q4") decir("g14", graciela, { hasta: T.q4n });
    if (pa === "Q4n") { decir("g14", 300, { hasta: Math.min(T.q4n + 0.01, fin("g14") + 0.3) }); decir("n15", nacho, { hasta: T.q4g }); }
    if (pa === "Q4g") { decir("g16", graciela, { hasta: T.m17 - 0.08 }); decir("m17", mauro, { hasta: T.q4c }); }
  }
  // ---- dibujar ----
  luces(pa);
  renderer.render(scene, camera);
}
const CAM_PORTADA = [1.62, 2.3, -5.6, 1.35, 1.0, -1.9, 60];

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, mauro: bocaPx(mauro).map(Math.round), graciela: bocaPx(graciela).map(Math.round), nacho: bocaPx(nacho).map(Math.round) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
