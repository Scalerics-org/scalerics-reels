// =====================================================================================================
// OBJETOS: sobres, recibos, celulares, manos abiertas
// =====================================================================================================
const ROJO = "#e8897d", ROJO_T = "#c0483c", VERDE = "#5ce611";
// ---- el sobre de papel madera (0,56 x 0,42), frente a +z. Cuatro versiones: FINAL, FINAL 2, FINAL FINAL y SUELDOS solo ----
const SOB_W = 0.56, SOB_H = 0.42;
function texSobre(lineas, tachado = 0) {
  return lienzo(1120, 840, (x, w, h) => {
    x.fillStyle = "#d3ae73"; x.fillRect(0, 0, w, h); semilla = 41; for (let i = 0; i < 500; i++) { x.fillStyle = `rgba(120,84,40,${0.05 + az() * 0.08})`; x.fillRect(az() * w, az() * h, 3 + az() * 10, 2); }
    x.strokeStyle = "#a8824a"; x.lineWidth = 10; x.beginPath(); x.moveTo(0, 0); x.lineTo(w / 2, 150); x.lineTo(w, 0); x.stroke();
    x.fillStyle = "#efeee5"; rr(x, 70, 170, w - 140, h - 240, 26); x.strokeStyle = "#16243d"; x.lineWidth = 12; x.beginPath(); x.roundRect(70, 170, w - 140, h - 240, 26); x.stroke();
    x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#0b1220";
    if (lineas.length === 1) { ajustar(x, lineas[0], 900, 250, w - 220); x.fillText(lineas[0], w / 2, 480); }
    else { ajustar(x, lineas[0], 800, 150, w - 240); x.fillText(lineas[0], w / 2, 300); x.fillStyle = lineas[2] ?? ROJO_T; ajustar(x, lineas[1], 900, 270, w - 210); x.fillText(lineas[1], w / 2, 560); }
    if (tachado) { x.strokeStyle = ROJO_T; x.lineWidth = 34; x.lineCap = "round"; x.beginPath(); x.moveTo(130, 690); x.lineTo(w - 130, 230); x.moveTo(150, 250); x.lineTo(w - 150, 700); x.stroke(); }
  });
}
function crearSobre(tex) {
  const g = new THREE.Group(); g.add(caja(SOB_W, SOB_H, 0.022, M.kraft, 0, 0, 0, 0.006)); g.add(plano(SOB_W - 0.006, SOB_H - 0.006, tex, 0, 0, 0.0118)); g.userData.cara = g.children[1]; return sombras(g);
}
const SOBRES = { final: crearSobre(texSobre(["SUELDOS", "FINAL"])), final2: crearSobre(texSobre(["SUELDOS", "FINAL 2"])), limpio: crearSobre(texSobre(["SUELDOS"])) };
for (const k in SOBRES) scene.add(SOBRES[k]);
// la pila de P4 sobre el escritorio (acostados): FINAL y FINAL 2 tachados y FINAL FINAL encima
const PILA = new THREE.Group(); OF.add(PILA);
const PIL = [crearSobre(texSobre(["SUELDOS", "FINAL"], 1)), crearSobre(texSobre(["SUELDOS", "FINAL 2"], 1)), crearSobre(texSobre(["SUELDOS", "FINAL FINAL"]))];
PIL.forEach((s, i) => { s.rotation.x = -Math.PI / 2; const g = new THREE.Group(); g.add(s); g.position.set([-0.265, 0.265, 0][i], MESA_Y + 0.013 + i * 0.026, [-0.1, -0.06, 0.24][i]); g.rotation.y = [0.08, -0.07, 0.02][i]; PILA.add(g); });
const TABLA = caja(4, 0.03, 4, mat(0xe9e2cc, 0.8), 0, MESA_Y - 0.0135, 0.5, 0.004); OF.add(TABLA);   // la mesa entera, solo para el cenital
// ---- el recibo de sueldo (0,34 x 0,4), frente a +z, sin montos ----
M.blancoP = mat(0xf4f2e8, 0.8);
const REC_W = 0.34, REC_H = 0.4;
function crearRecibo(nombre, mes, color) {
  const tex = lienzo(850, 1000, (x, w, h) => {
    x.fillStyle = "#fbfaf4"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; ajustar(x, "RECIBO DE SUELDO", 800, 84, w - 80); x.fillText("RECIBO DE SUELDO", w / 2, 80);
    x.fillStyle = "#0b1220"; ajustar(x, nombre, 900, 200, w - 70); x.fillText(nombre, w / 2, 292);
    x.fillStyle = color; x.fillRect(0, 420, w, 210); x.fillStyle = "#0b1220"; ajustar(x, mes, 900, 170, w - 60); x.fillText(mes, w / 2, 532);
    x.fillStyle = "#c9c6b8"; for (let i = 0; i < 4; i++) { rr(x, 60, 690 + i * 66, 380 - (i % 2) * 70, 28, 14); rr(x, 560, 690 + i * 66, 230, 28, 14); }
    x.strokeStyle = "#16243d"; x.lineWidth = 14; x.strokeRect(7, 7, w - 14, h - 14);
  });
  const g = new THREE.Group(); g.add(caja(REC_W, REC_H, 0.006, M.blancoP, 0, 0, 0, 0.002)); const p = plano(REC_W - 0.002, REC_H - 0.002, tex, 0, 0, 0.0036); p.material.emissive = new THREE.Color(0xffffff); p.material.emissiveMap = tex; p.material.emissiveIntensity = 0.12; g.add(p); const P = [-1, 1].map((s) => { const m = mesh(new THREE.CapsuleGeometry(0.0165, 0.022, 6, 16), mat(PIEL.media, 0.55), s * (REC_W / 2 - 0.012), -0.07, 0.013); m.rotation.z = Math.PI / 2 - s * 0.3; m.scale.z = 0.7; m.add(mesh(new THREE.SphereGeometry(1, 14, 10).scale(0.0095, 0.0105, 0.004), mat(0xf0cdb4, 0.4), 0, s * 0.014, 0.0145)); m.visible = false; g.add(m); return m; });
  g.userData.pulgar = P; scene.add(g); return sombras(g);   // (r1) el pulgar por delante de la hoja; los dedos quedan detrás
}
const REC = { brian: crearRecibo("BRIAN", "Noviembre", "#cfe3f5"), nov: crearRecibo("RODRIGO", "Noviembre", "#cfe3f5"), oct: crearRecibo("RODRIGO", "Octubre", "#f3cfc8") };
// ---- los celulares: el de Adriana (funda crema; parado en un soporte crema en el escritorio) y el de Marcelo (funda verde oscuro) ----
const CW = 740, CH = 1290, pantA = lienzo(CW, CH, () => {}), pantMar = lienzo(CW, CH, () => {});
const celA = crearCelular(pantA, MARCA.cr, 0.115, 0.21), celM = crearCelular(pantMar, 0x2f5a1c, 0.125, 0.225); scene.add(celA, celM);
const SOPORTE = new THREE.Group(); OF.add(SOPORTE); SOPORTE.add(caja(0.12, 0.02, 0.1, M.cr2, 0, 0.01, 0, 0.006)); { const r = caja(0.05, 0.12, 0.012, M.cr2, 0, 0.065, -0.035, 0.004); r.rotation.x = -0.3; SOPORTE.add(r); } sombras(SOPORTE);
// ---- la bandeja de horno en las manos de Marcelo (P1b) ----
const BANDEJA_H = new THREE.Group(); scene.add(BANDEJA_H); BANDEJA_H.add(caja(0.62, 0.02, 0.34, M.acero, 0, 0, 0, 0.008)); for (const s of [-1, 1]) BANDEJA_H.add(caja(0.02, 0.045, 0.34, M.acero, s * 0.31, 0.012, 0, 0.006)); BANDEJA_H.add(caja(0.62, 0.045, 0.02, M.acero, 0, 0.012, 0.17, 0.006));
for (let i = 0; i < 5; i++) { const p = crearPanFlauta(0.3); p.position.set(-0.22 + i * 0.11, 0.045, 0); p.rotation.y = Math.PI / 2; p.scale.setScalar(1.25); BANDEJA_H.add(p); } sombras(BANDEJA_H);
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
function crearManoAgarra(piel, izq = false, c1 = 0.75, c2 = 0.85, pul = 0.95) {   // c1, c2: cuánto dobla cada falange. Uñas y nudillos en el dorso (-z)
  const un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.5).getHex(), 0.4), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  const g = new THREE.Group(), m = mat(piel, 0.55); g.add(mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0));
  for (let i = 0; i < 4; i++) { const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.106, 0.002); f.rotation.x = c1; f.rotation.z = 0.1 - i * 0.066; f.add(mesh(new THREE.CapsuleGeometry(0.0158, 0.034, 5, 12), m, 0, 0.018, 0)); const h = new THREE.Group(); h.position.y = 0.038; h.rotation.x = c2; h.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.0105, 0.012, 0.005), un, 0, 0.032, -0.0135)); if (i) g.add(caja(0.0035, 0.034, 0.005, som, -0.0615 + i * 0.031, 0.1, -0.0225, 0.001)); h.add(mesh(new THREE.CapsuleGeometry(0.0152, 0.03 + (i === 1 || i === 2 ? 0.008 : 0), 5, 12), m, 0, 0.018, 0)); f.add(h); g.add(f); }
  const p = new THREE.Group(); p.position.set(0.058, 0.035, 0.008); p.rotation.set(pul, 0, -0.45 - 0.3 * (0.95 - pul)); p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1; return sombras(g);
}
