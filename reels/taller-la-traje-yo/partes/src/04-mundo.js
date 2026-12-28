// =====================================================================================================
// LO NUEVO DE taller-la-traje-yo
// =====================================================================================================
const ROJO = "#e07c70", VERDE = "#5ce611", ROJO_F = "#a5473d";
const S_AUTO = 1.22;
// ---- el hatchback de Walter ----
const autoW = crearAuto(0xf3f2ec, "SBC 4127", { hatch: true, limpia: true }); autoW.scale.setScalar(S_AUTO); scene.add(autoW);
const SOMBRA_A = new THREE.Mesh(new THREE.PlaneGeometry(1.9 * S_AUTO, 3.5 * S_AUTO), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: lienzo(128, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.filter = "blur(12px)"; x.fillStyle = "rgba(20,24,34,0.8)"; x.fillRect(24, 26, w - 48, h - 52); }) })); SOMBRA_A.rotation.order = "YXZ"; SOMBRA_A.renderOrder = 2; scene.add(SOMBRA_A);
const H_ARR = 1.65;                                                   // alto del elevador arriba
const AUTO_6 = { x: 1.95, z: -6.6, giro: -1.02 };                     // Q6: abajo, fuera del elevador
// ---- LOS DISCOS: cara a +z, radio 1,7 (dm). Plato de acero, campana con los agujeros navy (n) y el centro ----
const RD = 0.17, RB_ = 0.062, RCAMP = 0.1;
const aceroD = lienzo(512, 512, (x, w) => { const c = w / 2; x.fillStyle = "#b9c0c8"; x.fillRect(0, 0, w, w); x.lineWidth = 2; for (let r = 90; r < 256; r += 5) { x.strokeStyle = r % 2 ? "rgba(120,128,138,0.55)" : "rgba(235,240,245,0.5)"; x.beginPath(); x.arc(c, c, r, 0, 7); x.stroke(); } });
const viejoD = lienzo(512, 512, (x, w) => { const c = w / 2; x.fillStyle = "#7b6a5f"; x.fillRect(0, 0, w, w); for (const [r, col, l] of [[250, "#8a5a42", 18], [225, "#5d5650", 7], [205, "#4c4743", 9], [182, "#5d5650", 6], [160, "#8a6450", 10], [140, "#4c4743", 6]]) { x.strokeStyle = col; x.lineWidth = l; x.beginPath(); x.arc(c, c, r, 0, 7); x.stroke(); } semilla = 91; for (let i = 0; i < 60; i++) { x.fillStyle = i % 2 ? "rgba(150,84,50,0.55)" : "rgba(60,54,50,0.5)"; x.beginPath(); x.arc(az() * w, az() * w, 5 + az() * 16, 0, 7); x.fill(); } });
const uvPlano = (g, R) => { const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / (2 * R) + 0.5, p.getY(i) / (2 * R) + 0.5); return g; };
const circ = (R, x = 0, y = 0) => { const h = new THREE.Path(); h.absarc(x, y, R, 0, Math.PI * 2, true); return h; };
const angAguj = (n) => Array.from({ length: n }, (_, i) => (n === 4 ? Math.PI / 4 : Math.PI / 2) + (i * 2 * Math.PI) / n);
function crearDisco(n) {
  const g = new THREE.Group(), cara = new THREE.MeshStandardMaterial({ map: aceroD, roughness: 0.32, metalness: 0.45 }), canto = mat(0x7d858f, 0.4, { metalness: 0.5 }), camp = mat(0xdde2e7, 0.42, { metalness: 0.25 });
  for (const z of [-0.013, 0.004]) { const s = new THREE.Shape(); s.absarc(0, 0, RD, 0, Math.PI * 2, false); s.holes.push(circ(0.088)); g.add(mesh(uvPlano(new THREE.ExtrudeGeometry(s, { depth: 0.009, bevelEnabled: false, curveSegments: 64 }), RD), [cara, canto], 0, 0, z)); }   // ventilado: dos platos
  { const v = mesh(new THREE.CylinderGeometry(RD * 0.96, RD * 0.96, 0.01, 56, 1, true), mat(0x3a4048, 0.8)); v.rotation.x = Math.PI / 2; g.add(v); }
  const s = new THREE.Shape(); s.absarc(0, 0, RCAMP, 0, Math.PI * 2, false); s.holes.push(circ(0.026)); for (const a of angAguj(n)) s.holes.push(circ(0.0165, Math.cos(a) * RB_, Math.sin(a) * RB_));
  g.add(mesh(new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelSize: 0.003, bevelThickness: 0.003, bevelSegments: 2, curveSegments: 40 }), camp, 0, 0, 0.012));
  const f = mesh(new THREE.CircleGeometry(RCAMP - 0.004, 40), mat(C.navy, 0.9), 0, 0, 0.018); f.castShadow = false; g.add(f); g.userData.fondo = f;
  for (const a of angAguj(n)) { const r = mesh(new THREE.TorusGeometry(0.0178, 0.0022, 8, 28), mat(C.navy2, 0.5), Math.cos(a) * RB_, Math.sin(a) * RB_, 0.0455); g.add(r); }
  return sombras(g);
}
// el viejo: el mismo, opaco y con óxido, en dos pedazos con la rotura quebrada (izq / der)
function crearMedioDisco(lado) {
  const quiebre = [[0.172, 0.004], [0.13, -0.016], [0.1, 0.012], [0.062, -0.014], [0.03, 0.01], [-0.03, -0.012], [-0.065, 0.014], [-0.098, -0.008], [-0.13, 0.016], [-0.172, -0.004]].map(([y, x]) => [x, y]);
  const medio = (R, rI) => {   // borde de afuera (de abajo hacia arriba), la rotura, el centro y la rotura
    const s = new THREE.Shape(), q = quiebre.filter(([, y]) => Math.abs(y) < R * 0.97 && Math.abs(y) > rI + 0.004), H = Math.PI / 2; s.moveTo(0, -R);
    if (lado > 0) s.absarc(0, 0, R, -H, H, false); else s.absarc(0, 0, R, -H, -3 * H, true);
    for (const [x, y] of q) if (y > 0) s.lineTo(x, y); if (lado > 0) s.absarc(0, 0, rI, H, -H, true); else s.absarc(0, 0, rI, H, 3 * H, false); for (const [x, y] of q) if (y < 0) s.lineTo(x, y); s.closePath(); return s; };
  const g = new THREE.Group(), cara = new THREE.MeshStandardMaterial({ map: viejoD, roughness: 0.85, metalness: 0.1 }), canto = mat(0x5a4438, 0.9);
  g.add(mesh(uvPlano(new THREE.ExtrudeGeometry(medio(RD, 0.085), { depth: 0.026, bevelEnabled: false, curveSegments: 48 }), RD), [cara, canto], 0, 0, -0.013));
  g.add(mesh(new THREE.ExtrudeGeometry(medio(RCAMP, 0.026), { depth: 0.03, bevelEnabled: true, bevelSize: 0.003, bevelThickness: 0.003, bevelSegments: 1, curveSegments: 32 }), mat(0x6e5a4d, 0.9), 0, 0, 0.012));
  for (const a of angAguj(4)) { const X = Math.cos(a) * RB_, Y = Math.sin(a) * RB_; if (X * lado > 0) g.add(mesh(new THREE.CylinderGeometry(0.0165, 0.0165, 0.002, 24).rotateX(Math.PI / 2), mat(C.navy, 0.9), X, Y, 0.0458)); }
  return sombras(g);
}
const DISCO5 = crearDisco(5), DISCO4 = crearDisco(4), DISCO5b = crearDisco(5), VIEJO = [crearMedioDisco(-1), crearMedioDisco(1)]; scene.add(DISCO5b);
// ---- EL FRENO SIN RUEDA (en el auto, cara a +x): el arco oscuro, la maza con CUATRO espárragos verdes y la pinza colgada a un costado ----
const FRENO = new THREE.Group(), K_F = 1.42;
const ARCO = mesh(new THREE.CircleGeometry(0.375, 40, 0, Math.PI), mat(0x141a26, 0.95)); ARCO.castShadow = false;
{
  const fz = mat(0x77818d, 0.5, { metalness: 0.3 }), cil = (r, h, m, z) => { const c = mesh(new THREE.CylinderGeometry(r, r, h, 40).rotateX(Math.PI / 2), m, 0, 0, z); FRENO.add(c); return c; };
  cil(0.115, 0.012, mat(0x2a313b, 0.7), -0.03); cil(0.088, 0.026, fz, 0.0); cil(0.0245, 0.05, mat(0x59626e, 0.4, { metalness: 0.5 }), 0.022);
  for (const a of angAguj(4)) { const e = mesh(new THREE.CylinderGeometry(0.0118, 0.0118, 0.075, 18).rotateX(Math.PI / 2), M.g, Math.cos(a) * RB_, Math.sin(a) * RB_, 0.045); FRENO.add(e); FRENO.add(mesh(new THREE.TorusGeometry(0.0125, 0.0022, 6, 18), M.gd, Math.cos(a) * RB_, Math.sin(a) * RB_, 0.066)); }
  const pz = new THREE.Group(); pz.position.set(0.2, 0.17, 0.0); pz.rotation.z = -0.22; FRENO.add(pz); const pm = mat(0x59637a, 0.55);   // la pinza, colgada hacia la trompa
  pz.add(caja(0.062, 0.13, 0.055, pm, 0, 0, 0.012, 0.014)); pz.add(caja(0.05, 0.034, 0.075, pm, 0, 0.04, 0.03, 0.01)); pz.add(caja(0.05, 0.034, 0.075, pm, 0, -0.04, 0.03, 0.01)); pz.add(mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.12, 10), M.cr3, 0, 0.11, 0.0));
  FRENO.userData.pinza = pz; sombras(FRENO);
  const ud = autoW.userData, zR = ud.L / 2 - 0.58; FRENO.scale.setScalar(K_F); FRENO.position.set(ud.W / 2 + 0.03, 0.3, zR); FRENO.rotation.y = Math.PI / 2; autoW.add(FRENO); FRENO.add(DISCO5, DISCO4, ...VIEJO);
  ARCO.position.set(ud.W / 2 + 0.004, 0.27, zR); ARCO.rotation.y = Math.PI / 2; autoW.add(ARCO); const ar2 = mesh(new THREE.CircleGeometry(0.375, 40, Math.PI, Math.PI), ARCO.material); ar2.scale.y = 0.12; ar2.castShadow = false; ARCO.add(ar2);
  ud.ruedaF = ud.ruedas.find((r) => r.userData.sx === 1 && r.userData.sz === 1);
}
const RUEDA_SUELTA = crearRueda(); RUEDA_SUELTA.scale.setScalar(S_AUTO); scene.add(RUEDA_SUELTA);
// arriba: 0..1 el elevador; rueda: puesta o no; Q6: el auto fuera del elevador
function ponerAuto(donde, rueda) {
  const on = donde !== null; autoW.visible = SOMBRA_A.visible = on; RUEDA_SUELTA.visible = on && !rueda; ELEV.g.visible = true; ponerElevador(donde === "arriba" ? H_ARR + 0.12 : 0.02, donde === "arriba" ? 0 : 1); if (!on) return;
  const c = donde === "arriba" ? { x: ELP.x, z: ELP.z, giro: ELP.giro, y: H_ARR } : { ...AUTO_6, y: 0 }; autoW.position.set(c.x, c.y, c.z); autoW.rotation.set(0, c.giro, 0);
  SOMBRA_A.position.set(c.x, 0.012, c.z); SOMBRA_A.rotation.set(-Math.PI / 2, c.giro, 0); SOMBRA_A.material.opacity = donde === "arriba" ? 0.45 : 1;
  FRENO.visible = ARCO.visible = !rueda; autoW.userData.ruedaF.visible = rueda; RUEDA_SUELTA.position.set(2.3, 0.135, -5.4); RUEDA_SUELTA.rotation.set(0, 0.3, Math.PI / 2);
}
// ---- LA CAJA: cartón, cinta verde (sellada), "2 DISCOS DE FRENO" adelante; la etiqueta con el código va ATRÁS (se ve en la cocina) ----
const CAJA_W = 0.5, CAJA_H = 0.34, CAJA_D = 0.22;
function crearCajaD({ codigo, chip }) {
  const g = new THREE.Group(), k = mat(0xcfa869, 0.85), W = CAJA_W, H = CAJA_H, D = CAJA_D;
  const fr = lienzo(1000, 680, (x, w, h) => { x.fillStyle = "#cfa869"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(w / 2 - 75, 0, 150, 132); x.fillStyle = "rgba(11,18,32,0.18)"; x.fillRect(w / 2 - 75, 126, 150, 8); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "2 DISCOS", 900, 206, w - 110); x.fillText("2 DISCOS", w / 2, chip ? 246 : 280); ajustar(x, "DE FRENO", 900, 206, w - 110); x.fillText("DE FRENO", w / 2, chip ? 420 : 490); if (chip) { x.fillStyle = "#0b1220"; rr(x, 170, 532, 660, 128, 34); x.fillStyle = "#5ce611"; x.font = F(900, 112); x.fillText(chip, w / 2, 600); } });
  const de = lienzo(1000, 680, (x, w, h) => { x.fillStyle = "#cfa869"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(w / 2 - 75, 0, 150, 96); x.fillStyle = "#ffffff"; rr(x, 60, 128, w - 120, 500, 26); x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.beginPath(); x.roundRect(60, 128, w - 120, 500, 26); x.stroke(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 200); x.fillText(codigo, w / 2, 290); semilla = 33; let X = 160; while (X < w - 170) { const a = 5 + az() * 14; x.fillRect(X, 420, a, 150); X += a + 6 + az() * 12; } });
  const m = (t) => new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 }); g.add(caja(W, H, D, k, 0, 0, 0, 0.012)); g.add(plano(W - 0.012, H - 0.012, fr, 0, 0, D / 2 + 0.0012)); { const p = plano(W - 0.012, H - 0.012, de, 0, 0, -D / 2 - 0.0012); p.rotation.y = Math.PI; g.add(p); } g.userData.frente = fr; g.userData.dorso = de;
  g.add(caja(0.076, 0.003, D + 0.003, M.g, 0, H / 2 + 0.001, 0, 0.001)); g.add(caja(W * 0.99, 0.002, 0.004, mat(0x9a7a46, 0.9), 0, H / 2 + 0.0006, 0, 0.0005)); return sombras(g);
}
const CAJA5 = crearCajaD({ codigo: "D5-280" }), CAJA4 = crearCajaD({ codigo: "D4-256", chip: "D4-256" }); scene.add(CAJA5, CAJA4);
// la caja ya abierta (P2m, P3): las solapas levantadas, la cinta cortada, el otro disco adentro
const CAJA_AB = new THREE.Group(); scene.add(CAJA_AB);
{ const k = mat(0xcfa869, 0.85, { side: THREE.DoubleSide }), W = CAJA_W, H = CAJA_H, D = 0.26, e = 0.01; for (const s of [-1, 1]) { CAJA_AB.add(caja(e, H, D, k, s * W / 2, H / 2, 0, 0.003)); const so = new THREE.Group(); so.position.set(0, H, s * D / 2); so.rotation.x = s * 0.62; so.add(caja(W, D / 2, e, k, 0, D / 4, 0, 0.003)); so.add(caja(0.076, D / 2, e + 0.004, M.g, 0, D / 4, 0, 0.002)); CAJA_AB.add(so); }
  CAJA_AB.add(plano(W - 0.012, H - 0.004, CAJA5.userData.frente, 0, H / 2, D / 2 + 0.0065)); CAJA_AB.add(caja(W, H, e, k, 0, H / 2, D / 2, 0.003), caja(W, H, e, k, 0, H / 2, -D / 2, 0.003), caja(W - 0.02, 0.01, D - 0.02, mat(0x5b4526, 0.95), 0, H * 0.55, 0, 0.002)); sombras(CAJA_AB); }
// ---- EL SEDÁN ROJO: la misma silueta en el celular (dibujo) y en el llavero (extruida) ----
const SEDAN = [[-1, 0.0], [-0.98, 0.26], [-0.62, 0.34], [-0.36, 0.62], [0.28, 0.62], [0.56, 0.34], [0.9, 0.26], [1, 0.12], [1, 0.0]];
function dibujarSedan(x, cx, cy, k) {
  x.save(); x.translate(cx, cy); x.scale(k, -k); x.fillStyle = "#b9493d"; x.lineJoin = "round"; x.beginPath(); SEDAN.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); x.fill(); x.strokeStyle = "#b9493d"; x.lineWidth = 0.06; x.stroke();
  x.fillStyle = "#efeee5"; x.beginPath(); x.moveTo(-0.5, 0.35); x.lineTo(-0.31, 0.54); x.lineTo(-0.06, 0.54); x.lineTo(-0.06, 0.35); x.closePath(); x.fill(); x.beginPath(); x.moveTo(0.02, 0.35); x.lineTo(0.02, 0.54); x.lineTo(0.24, 0.54); x.lineTo(0.42, 0.35); x.closePath(); x.fill();
  for (const X of [-0.58, 0.58]) { x.fillStyle = "#0b1220"; x.beginPath(); x.arc(X, 0.0, 0.185, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.beginPath(); x.arc(X, 0, 0.085, 0, 7); x.fill(); } x.restore();
}
function crearSedanLlavero(k) {
  const g = new THREE.Group(), s = new THREE.Shape(); SEDAN.forEach(([a, b], i) => (i ? s.lineTo(a * k, b * k) : s.moveTo(a * k, b * k))); s.closePath();
  g.add(mesh(new THREE.ExtrudeGeometry(s, { depth: 0.2 * k, bevelEnabled: true, bevelSize: 0.035 * k, bevelThickness: 0.035 * k, bevelSegments: 2 }), mat(0xb9493d, 0.4), 0, 0, -0.1 * k));
  for (const z of [-1, 1]) { const v = (P) => { const t = new THREE.Shape(); P.forEach(([a, b], i) => (i ? t.lineTo(a * k, b * k) : t.moveTo(a * k, b * k))); const o = mesh(new THREE.ShapeGeometry(t), mat(C.cr, 0.6, { side: THREE.DoubleSide }), 0, 0, z * 0.142 * k); o.castShadow = false; g.add(o); }; v([[-0.5, 0.35], [-0.31, 0.54], [-0.06, 0.54], [-0.06, 0.35]]); v([[0.02, 0.35], [0.02, 0.54], [0.24, 0.54], [0.42, 0.35]]); }
  for (const X of [-0.58, 0.58]) { g.add(mesh(new THREE.CylinderGeometry(0.185 * k, 0.185 * k, 0.36 * k, 26).rotateX(Math.PI / 2), M.navy, X * k, 0, 0)); g.add(mesh(new THREE.CylinderGeometry(0.085 * k, 0.085 * k, 0.375 * k, 20).rotateX(Math.PI / 2), M.cr, X * k, 0, 0)); } return sombras(g);
}
// la llave con control: el cuerpo hacia +y, la hoja plegada a un costado, el llavero cuelga (grupo `col`, se mantiene vertical)
function crearLlave(tipo) {
  const g = new THREE.Group(); g.add(caja(0.042, 0.082, 0.018, M.navy, 0, 0, 0, 0.012)); g.add(caja(0.036, 0.074, 0.02, M.edge, 0, 0, 0, 0.01));
  { const led = mesh(new THREE.SphereGeometry(0.0062, 14, 10), new THREE.MeshBasicMaterial({ color: 0x5a1f1a, toneMapped: false }), 0, 0.0345, 0.0105); led.castShadow = false; g.add(led); g.userData.led = led; }
  for (let i = 0; i < 2; i++) { const b = mesh(new THREE.CylinderGeometry(0.0095, 0.0095, 0.004, 20).rotateX(Math.PI / 2), i ? M.cr : M.g, 0, 0.014 - i * 0.026, 0.0115); g.add(b); if (!i) g.userData.bot = b; } g.add(mesh(new THREE.CylinderGeometry(0.004, 0.006, 0.012, 10), M.navy, 0, 0.046, 0));
  const col = new THREE.Group(); col.position.set(0, -0.042, 0); g.add(col); col.add(mesh(new THREE.TorusGeometry(0.015, 0.0028, 8, 24), M.acero, 0, -0.012, 0)); for (let i = 0; i < 2; i++) { const t = mesh(new THREE.TorusGeometry(0.007, 0.002, 6, 16), M.acero, 0, -0.033 - i * 0.012, 0); t.rotation.y = i * 1.2; col.add(t); } { const t = mesh(new THREE.TorusGeometry(0.0075, 0.0022, 6, 16), M.acero, 0, -0.057, 0); col.add(t); }
  if (tipo === "sedan") { const s = crearSedanLlavero(0.05); s.position.y = -0.091; col.add(s); } else col.add(caja(0.034, 0.062, 0.01, M.g, 0, -0.086, 0, 0.008)); g.userData.col = col; return sombras(g);
}
const LLAVE_R = crearLlave("sedan"), LLAVE_V = crearLlave("verde"); scene.add(LLAVE_R, LLAVE_V);
// ---- el celular en la mano (varias pantallas chicas) ----
const celMini = (dib) => lienzo(344, 680, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); dib(x, w, h); });
const MINI = {
  si: celMini((x, w) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 120); x.fillStyle = "#5ce611"; rr(x, 24, 160, w - 48, 380, 44); tilde(x, w / 2, 300, 150, "#0b1220", 38); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 50); x.fillText("Compatible", w / 2, 470); x.fillStyle = "#c9c6b8"; rr(x, 24, 575, w - 48, 34, 14); rr(x, 24, 625, w - 130, 34, 14); }),
  otra: celMini((x, w) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 120); x.fillStyle = "#ffffff"; rr(x, 24, 160, w - 48, 380, 44); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(24, 160, w - 48, 380, 44); x.stroke(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 62); x.fillText("Llega el", w / 2, 290); x.font = F(900, 74); x.fillText("jueves", w / 2, 400); x.fillStyle = "#5ce611"; rr(x, 24, 575, w - 48, 80, 30); }),
  pedir: celMini((x, w) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 120); x.fillStyle = "#b9c0c8"; x.beginPath(); x.arc(w / 2, 300, 110, 0, 7); x.fill(); x.fillStyle = "#dde2e7"; x.beginPath(); x.arc(w / 2, 300, 62, 0, 7); x.fill(); x.fillStyle = "#5ce611"; rr(x, 24, 470, w - 48, 130, 40); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 80); x.fillText("Pedir", w / 2, 562); }),
  foto: celMini((x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#cfa869"; x.fillRect(20, 170, w - 40, 240); x.fillStyle = "#fff"; x.fillRect(44, 214, w - 88, 150); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 60); x.fillText("D5-280", w / 2, 310); x.fillStyle = "#fff"; x.beginPath(); x.arc(w / 2, h - 90, 48, 0, 7); x.fill(); }),
};
const CELMANO = new THREE.Group(); scene.add(CELMANO); CELMANO.add(caja(0.104, 0.2, 0.014, M.navy, 0, 0, 0, 0.014)); const CEL_P = plano(0.09, 0.179, MINI.si, 0, 0, 0.0082, true); CELMANO.add(CEL_P); { const c = caja(0.032, 0.05, 0.005, M.edge, 0.026, 0.066, -0.008, 0.008); CELMANO.add(c); CELMANO.add(mesh(new THREE.SphereGeometry(0.009, 12, 10), M.navy, 0.026, 0.076, -0.0105)); }
// ---- la maza de Óscar (golpes al disco viejo): el mango entra desde abajo a la derecha. Pivote en el codo ----
const MAZA = new THREE.Group(); scene.add(MAZA);
// ---- la tablet en la mano (Q2) y el carrito con el atril (Q5 no lo usa: va a pantalla llena) ----
const CAR_H = 0.84, CARRO = new THREE.Group(); scene.add(CARRO);
{
  const W = 0.7, D = 0.44;
  CARRO.add(caja(W, 0.05, D, M.cr2, 0, CAR_H - 0.025, 0, 0.015)); CARRO.add(caja(W + 0.03, 0.035, 0.02, M.navy, 0, CAR_H - 0.03, D / 2 + 0.005, 0.008)); CARRO.add(caja(W - 0.05, 0.62, D - 0.05, M.navy3, 0, 0.48, 0, 0.02));
  for (let i = 0; i < 3; i++) { CARRO.add(caja(W - 0.12, 0.165, 0.02, M.edge, 0, 0.685 - i * 0.19, D / 2 - 0.018, 0.01)); CARRO.add(caja(0.26, 0.028, 0.03, M.g, 0, 0.72 - i * 0.19, D / 2 + 0.0, 0.008)); }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const r = mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.045, 20), M.goma, sx * (W / 2 - 0.09), 0.075, sz * (D / 2 - 0.08)); r.rotation.z = Math.PI / 2; CARRO.add(r); }
  sombras(CARRO);
}
// ---- la mano ABIERTA (palma hacia +z, dedos hacia +y): reemplaza el puño ----
function crearManoAbierta(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  g.add(mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0));
  for (let i = 0; i < 4; i++) { const L = [0.058, 0.072, 0.068, 0.05][i]; const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.108, 0); f.rotation.z = 0.16 - i * 0.105; f.rotation.x = 0.16; f.add(mesh(new THREE.CapsuleGeometry(0.0155, L, 5, 12), m, 0, L / 2, 0)); g.add(f); }
  for (let i = 0; i < 3; i++) g.add(caja(0.0035, 0.03, 0.004, som, -0.031 + i * 0.031, 0.1, 0.0225, 0.001));   // los pliegues entre dedos
  const p = new THREE.Group(); p.position.set(0.055, 0.035, 0.006); p.rotation.z = -0.85; p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1;
  return sombras(g);
}
// ---- mano que toca con el índice: +y = hacia donde apunta, +z = el dorso. Origen en la muñeca. El pulgar abierto, los otros tres doblados ----
function crearManoToque(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  g.add(mesh(rbox(0.12, 0.115, 0.055, 0.024, 4), m, 0, 0.055, 0));
  const ind = mesh(new THREE.CapsuleGeometry(0.0185, 0.1, 6, 14), m, -0.038, 0.16, 0.004); g.add(ind); g.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.012, 0.014, 0.005), un, -0.038, 0.207, 0.0205));
  for (let i = 0; i < 3; i++) { g.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.022, 5, 12).rotateX(0.9), m, 0.0 + i * 0.03, 0.118 - i * 0.005, -0.008)); if (i) g.add(caja(0.0035, 0.03, 0.006, som, -0.015 + i * 0.03, 0.112, 0.022, 0.001)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0185, 0.055, 5, 12), m, -0.078, 0.07, -0.004); p.rotation.z = 0.8; g.add(p);
  if (izq) g.scale.x = -1;
  g.userData.punta = V3(-0.038, 0.228, 0); return sombras(g);
}
// ---- un brazo suelto (hombro, codo y muñeca donde se diga): para tocar la tablet POR DELANTE, que la cinemática del personaje no llega ----
function crearBrazoLibre(piel, manga, izq = false) {
  const g = new THREE.Group(), mg = mat(manga, 0.7), hueso = () => mesh(new THREE.CylinderGeometry(1, 1, 1, 18), mg), b = { g, a: hueso(), c: mesh(new THREE.SphereGeometry(0.058, 18, 14), mg), d: hueso(), h: mesh(new THREE.SphereGeometry(0.066, 18, 14), mg), puno: mesh(new THREE.TorusGeometry(0.05, 0.017, 10, 24), mg), mano: crearManoToque(piel, izq), izq };
  for (const o of [b.a, b.c, b.d, b.h, b.puno, b.mano]) g.add(o); scene.add(g); g.visible = false; return b;
}
const _Y = V3(0, 1, 0);
function ponerHueso(o, p, q, r) { const d = q.clone().sub(p), L = d.length(); o.position.copy(p).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(_Y, d.normalize()); o.scale.set(r, L, r); }
// S, E, W en el mundo; la mano apunta a `dir` con el dorso hacia `dorso`
function ponerBrazoLibre(b, S, E, W, dir, dorso, k = 1.15) {
  b.g.visible = true; b.h.position.copy(S); b.c.position.copy(E); ponerHueso(b.a, S, E, 0.056); ponerHueso(b.d, E, W, 0.05); b.puno.position.copy(W); b.puno.quaternion.setFromUnitVectors(V3(0, 0, 1), W.clone().sub(E).normalize());
  b.mano.position.copy(W); b.mano.scale.set((b.izq ? -1 : 1) * k, k, k); const y = dir.clone().normalize(), z = dorso.clone().addScaledVector(y, -dorso.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z); b.mano.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
// ---- la mano que AGARRA: la abierta con los dedos en dos falanges, curvados hacia la palma (+z) ----
function crearManoAgarra(piel, izq = false, c1 = 0.75, c2 = 0.85, pul = 0.95) {   // c1, c2: cuánto dobla cada falange. Uñas y nudillos en el dorso (-z)
  const un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.5).getHex(), 0.4), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  const g = new THREE.Group(), m = mat(piel, 0.55); g.add(mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0));
  for (let i = 0; i < 4; i++) { const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.106, 0.002); f.rotation.x = c1; f.rotation.z = 0.1 - i * 0.066; f.add(mesh(new THREE.CapsuleGeometry(0.0158, 0.034, 5, 12), m, 0, 0.018, 0)); const h = new THREE.Group(); h.position.y = 0.038; h.rotation.x = c2; h.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.0105, 0.012, 0.005), un, 0, 0.032, -0.0135)); if (i) g.add(caja(0.0035, 0.034, 0.005, som, -0.0615 + i * 0.031, 0.1, -0.0225, 0.001)); h.add(mesh(new THREE.CapsuleGeometry(0.0152, 0.03 + (i === 1 || i === 2 ? 0.008 : 0), 5, 12), m, 0, 0.018, 0)); f.add(h); g.add(f); }
  const p = new THREE.Group(); p.position.set(0.058, 0.035, 0.008); p.rotation.set(pul, 0, -0.45 - 0.3 * (0.95 - pul)); p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1; return sombras(g);
}
// ---- la mano de los insertos (sostiene el disco o la llave): palma, cuatro dedos doblados y el pulgar ----
function crearManoInserto(piel, manga) {
  // (r2) mano que se lee como mano: palma, cuatro dedos doblados (los nudillos de frente, con surcos) y el pulgar en dos
  // falanges con uña, apoyado en diagonal (antes: un bulto con un solo cilindro)
  const g = new THREE.Group(), m = mat(piel, 0.55), sombra = mat(new THREE.Color(piel).multiplyScalar(0.78).getHex(), 0.6);
  const palma = mesh(new THREE.SphereGeometry(1, 20, 14), m, 0.038, -0.045, -0.03); palma.scale.set(0.05, 0.05, 0.03); g.add(palma);
  for (let i = 0; i < 4; i++) {
    const d = mesh(new THREE.CapsuleGeometry(0.0115 - i * 0.0008, 0.034 - i * 0.003, 4, 12), i % 2 ? sombra : m, 0.05 - i * 0.002, -0.012 - i * 0.022, -0.004 + i * 0.001);
    d.rotation.z = Math.PI / 2 + 0.08; g.add(d);
  }
  const pul = new THREE.Group(); g.add(pul); pul.position.set(0.014, -0.012, 0.006); pul.rotation.z = -0.32;
  pul.add(mesh(new THREE.CapsuleGeometry(0.0125, 0.026, 4, 12), m, 0, 0.012, 0));
  const f2 = mesh(new THREE.CapsuleGeometry(0.0108, 0.02, 4, 12), m, 0.002, 0.042, 0.002); f2.rotation.z = -0.12; pul.add(f2);
  const una = mesh(new THREE.SphereGeometry(1, 12, 8), mat(0xf2d9c8, 0.35), 0.003, 0.05, 0.0105); una.scale.set(0.0062, 0.0075, 0.0018); una.position.z = 0.0125; pul.add(una);
  const mg = mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.22, 16), mat(manga, 0.6), 0.05, -0.17, -0.035); mg.rotation.z = 0.25; g.add(mg);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  g.userData.pulgar = pul;
  return g;
}

{
  const pi = ELENCO.oscar.piel, mg = mat(MARCA.navy3, 0.7), H = crearManoAgarra(pi, false, 1.35, 1.5, 1.15); H.scale.setScalar(1.25); H.rotation.set(0, 0, Math.PI / 2); H.position.set(0.02, 0.0, 0.0);
  const br = mesh(new THREE.CylinderGeometry(0.056, 0.07, 0.9, 22).rotateZ(Math.PI / 2), mg, 0.5, 0, -0.01); MAZA.add(br); MAZA.add(mesh(new THREE.TorusGeometry(0.056, 0.02, 10, 26).rotateY(Math.PI / 2), mg, 0.045, 0, -0.01)); MAZA.add(H);
  MAZA.add(mesh(new THREE.CylinderGeometry(0.019, 0.022, 0.5, 18), M.madera, -0.075, 0.11, 0.045)); const cz = mesh(rbox(0.21, 0.105, 0.105, 0.014, 3), mat(0x59626e, 0.35, { metalness: 0.5 }), -0.085, 0.38, 0.045); MAZA.add(cz); for (const s of [-1, 1]) MAZA.add(caja(0.012, 0.112, 0.112, mat(0x9aa3ad, 0.3, { metalness: 0.6 }), -0.085 + s * 0.1, 0.38, 0.045, 0.004)); sombras(MAZA);
}
// ---- (r1) la mano de Maxi que AGARRA el disco por el borde: palma y dedos por detrás del borde, pulgar adelante, puño y manga verdes. +y = hacia el centro del disco, +z = a cámara, origen en el borde ----
function crearManoBorde(piel, manga, esp) {
  const g = new THREE.Group(), m = mat(piel, 0.55), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4), mg = mat(manga, 0.7), k = esp ? -1 : 1;
  const cap = (r, a, c, mt = m) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 8, 18), mt); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); g.add(o); return o; };
  { const p = mesh(new THREE.SphereGeometry(1, 28, 20), m, 0, -0.075, -0.012); p.scale.set(0.078, 0.07, 0.046); g.add(p); }
  for (let i = 0; i < 4; i++) { const x = k * (-0.06 + i * 0.037); cap(0.0195, V3(x, -0.07, -0.02), V3(x * 1.08, 0.035, -0.05)); }   // los dedos, por detrás
  cap(0.0235, V3(k * -0.045, -0.075, 0.02), V3(k * -0.03, -0.005, 0.05)); cap(0.0215, V3(k * -0.03, -0.005, 0.05), V3(k * 0.004, 0.062, 0.05));   // el pulgar, adelante
  { const o = mesh(new THREE.SphereGeometry(1, 16, 12), un, k * 0.005, 0.066, 0.069); o.scale.set(0.0135, 0.0165, 0.005); o.rotation.z = -k * 0.45; g.add(o); }
  cap(0.044, V3(0, -0.11, -0.012), V3(0, -0.17, -0.012)); { const t = mesh(new THREE.TorusGeometry(0.056, 0.021, 12, 30), mg, 0, -0.17, -0.012); t.rotation.x = Math.PI / 2; g.add(t); } { const c = mesh(new THREE.CylinderGeometry(0.06, 0.082, 1.1, 26), mg, 0, -0.72, -0.012); g.add(c); }
  return sombras(g);
}
// ---- (r1) el disco viejo partido, sobre el carrito de Maxi (P2m) ----
const ROTOS = new THREE.Group(); scene.add(ROTOS); { const a = crearMedioDisco(-1), b = crearMedioDisco(1); a.position.set(-0.09, 0.0, 0); a.rotation.z = 0.5; b.position.set(0.12, -0.02, 0.03); b.rotation.z = -0.55; ROTOS.add(a, b); }
// ---- (r1) el candado cerrado que salta sobre el auto cuando el control no lo abre (Q6) ----
const CANDADO = crearTarjeta(210, 230, (x, w, h) => { x.strokeStyle = "#a5473d"; x.lineWidth = 24; x.beginPath(); x.arc(w / 2, 92, 40, Math.PI, 0); x.lineTo(w / 2 + 40, 122); x.moveTo(w / 2 - 40, 92); x.lineTo(w / 2 - 40, 122); x.stroke(); x.fillStyle = "#a5473d"; rr(x, w / 2 - 66, 112, 132, 96, 18); x.fillStyle = "#efeee5"; x.beginPath(); x.arc(w / 2, 150, 14, 0, 7); x.fill(); x.fillRect(w / 2 - 6, 152, 12, 34); });
