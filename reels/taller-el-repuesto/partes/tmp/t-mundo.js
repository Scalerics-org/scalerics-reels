// =====================================================================================================
// LO NUEVO DE taller-el-repuesto
// =====================================================================================================
const CAVF = (s, w = 700) => `${w} ${s}px "Caveat", cursive`;
const ROJO = "#c7655b", VERDE = "#5ce611";
// ---- autos: el de Walter (hatchback blanco SBC 4127, con el vano motor), el de Graciela (sedán crema) ----
const autoW = crearAuto(0xf3f2ec, "SBC 4127", { hatch: true, puerta: true, vano: true }); scene.add(autoW);
const autoG = crearAuto(0xe2dfcf, "SAF 2290", {}); scene.add(autoG);
const CARW = { x: -0.5, z: -1.75 };   // el lugar al lado del elevador
// ---- el frente sin radiador: el hueco oscuro detrás de la parrilla, el canal vacío arriba, dos mangueras sueltas ----
const HUECO_M = mat(0x10151f, 0.95);
const SIN_RAD = new THREE.Group();
const RAD_PUESTO = new THREE.Group();   // el radiador nuevo (parte 2, Q4: el auto armado)
{
  const ud = autoW.userData, L = ud.L, W = ud.W, v = ud.vano;
  // el radiador viejo era la barra de acero del vano (z 0.43): se saca
  for (const o of v.children.slice()) if (o.isMesh && o.material === M.acero && Math.abs(o.position.z - 0.43) < 0.01) v.remove(o);
  autoW.add(SIN_RAD); autoW.add(RAD_PUESTO);
  // detrás de la parrilla: oscuro (se ve el agujero por entre las barras)
  SIN_RAD.add(mesh(new THREE.PlaneGeometry(0.62, 0.2), HUECO_M, 0, 0.645, L / 2 + 0.006));
  // arriba, con el capó abierto: el canal vacío donde va el radiador
  SIN_RAD.add(caja(W - 0.34, 0.012, 0.14, HUECO_M, 0, 0.79, L / 2 - 0.15, 0.004));
  // dos mangueras negras sueltas que cuelgan del motor hacia el hueco
  const mang = (pts, r = 0.022) => { const tub = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([a, b, c]) => V3(a, b, c))), 20, r, 10), M.goma); SIN_RAD.add(tub); SIN_RAD.add(mesh(new THREE.CylinderGeometry(r * 1.25, r * 1.25, 0.03, 12), M.acero, ...pts.at(-1))); };
  mang([[-0.25, 0.86, L / 2 - 0.62], [-0.3, 0.9, L / 2 - 0.4], [-0.33, 0.84, L / 2 - 0.22], [-0.36, 0.7, L / 2 - 0.16]]);
  mang([[0.18, 0.84, L / 2 - 0.62], [0.24, 0.89, L / 2 - 0.42], [0.3, 0.83, L / 2 - 0.25], [0.34, 0.68, L / 2 - 0.18]]);
  // el radiador nuevo (Q4): panel de aletas gris con el depósito navy arriba (se ve por la parrilla)
  const aletasT = lienzo(256, 128, (x, w, h) => { x.fillStyle = "#6f767f"; x.fillRect(0, 0, w, h); x.fillStyle = "#4e545c"; for (let i = 0; i < w; i += 8) x.fillRect(i, 0, 3, h); });
  RAD_PUESTO.add(mesh(new THREE.PlaneGeometry(0.62, 0.2), new THREE.MeshStandardMaterial({ map: aletasT, roughness: 0.5, metalness: 0.4 }), 0, 0.645, L / 2 + 0.006));
  RAD_PUESTO.add(caja(W - 0.34, 0.03, 0.1, M.navy3, 0, 0.795, L / 2 - 0.15, 0.008));
  // el papel "ESPERA RADIADOR" pegado en el parabrisas (adentro, de cara a la cámara)
  const papT = lienzo(512, 300, (x, w, h) => { x.fillStyle = "#fbf8ec"; x.fillRect(0, 0, w, h); x.fillStyle = "#c7655b"; x.fillRect(0, 0, w, 26); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "ESPERA", 900, 104, w - 50); x.fillText("ESPERA", w / 2, 108); ajustar(x, "RADIADOR", 900, 96, w - 40); x.fillText("RADIADOR", w / 2, 216); });
  const pap = plano(0.56, 0.33, papT, 0.2, 0.03, 0.022); pap.castShadow = false; ud.para.add(pap); SIN_RAD.userData.papel = pap;   // (r1) más grande
  // (r2) otro papel pegado del lado de adentro del capó abierto (se lee en el cuadro 0)
  const pap2 = plano(0.62, 0.36, papT, 0, -0.046, 0.62); pap2.rotation.x = Math.PI / 2; pap2.rotation.z = Math.PI; pap2.castShadow = false; pap2.visible = false; ud.capot.add(pap2); SIN_RAD.userData.papel2 = pap2;   // (r2) probado: desde el general se lee espejado y cortado; queda apagado
}
// ---- la caja del radiador: chata, ancha y larga (0,8 × 0,24 × 0,55 m), cartón kraft con cinta; arriba la etiqueta
// "RADIADOR · MECÁNICA ÓSCAR" y el remito de Hugo pegado; el círculo del mate (parte 1) ----
const CAJA_D = { w: 0.8, h: 0.24, d: 0.55 };
const kraftT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); semilla = 311; for (let i = 0; i < 900; i++) { x.fillStyle = az() > 0.5 ? "rgba(120,86,40,0.10)" : "rgba(240,220,170,0.10)"; x.fillRect(az() * w, az() * h, 2 + az() * 10, 1 + az() * 2); } });
const KRAFT = new THREE.MeshStandardMaterial({ map: kraftT, roughness: 0.88 });
const CINTA = mat(0xd9bd88, 0.35);
function dibujarTapa(x, w, h, conMate) {
  x.drawImage(kraftT.userData.c, 0, 0, w, h);
  // la cinta de embalar por la costura (a lo largo)
  x.fillStyle = "rgba(226,204,150,0.95)"; x.fillRect(0, h * 0.44, w, h * 0.12); x.fillStyle = "rgba(255,255,255,0.18)"; x.fillRect(0, h * 0.455, w, h * 0.02);
  // la etiqueta blanca (izquierda): "RADIADOR" / "MECÁNICA ÓSCAR"
  x.save(); x.translate(w * 0.3, h * 0.47); x.rotate(-0.025);
  x.fillStyle = "rgba(11,18,32,0.25)"; rr(x, -w * 0.25 + 10, -h * 0.3 + 12, w * 0.5, h * 0.6, 22);
  x.fillStyle = "#ffffff"; rr(x, -w * 0.25, -h * 0.3, w * 0.5, h * 0.6, 22);
  x.fillStyle = "#16243d"; rr(x, -w * 0.25, -h * 0.3, w * 0.5, h * 0.17, 22); x.fillRect(-w * 0.25, -h * 0.2, w * 0.5, h * 0.07);
  x.textAlign = "center"; x.textBaseline = "middle";
  x.fillStyle = "#efeee5"; ajustar(x, "REPUESTO", 800, 64, w * 0.44); x.fillText("REPUESTO", 0, -h * 0.215);
  x.fillStyle = "#0b1220"; ajustar(x, "RADIADOR", 900, 150, w * 0.46); x.fillText("RADIADOR", 0, -h * 0.02);
  x.fillStyle = "#3fa60a"; x.fillRect(-w * 0.21, h * 0.085, w * 0.42, 8);
  x.fillStyle = "#16243d"; ajustar(x, "MECÁNICA ÓSCAR", 900, 84, w * 0.44); x.fillText("MECÁNICA ÓSCAR", 0, h * 0.18);
  x.restore();
  // el remito (derecha), pegado con dos tiras de cinta
  x.save(); x.translate(w * 0.77, h * 0.5); x.rotate(0.05);
  x.fillStyle = "rgba(11,18,32,0.22)"; x.fillRect(-w * 0.17 + 10, -h * 0.4 + 12, w * 0.34, h * 0.8);
  x.fillStyle = "#fbf8ec"; x.fillRect(-w * 0.17, -h * 0.4, w * 0.34, h * 0.8);
  x.fillStyle = "#c7655b"; x.fillRect(-w * 0.17, -h * 0.4, w * 0.34, h * 0.11);
  x.textAlign = "left"; x.textBaseline = "middle";
  x.fillStyle = "#fbf8ec"; ajustar(x, "REMITO", 900, 62, w * 0.3); x.fillText("REMITO", -w * 0.15, -h * 0.345);
  x.fillStyle = "#16243d"; ajustar(x, "Hugo Repuestos", 800, 56, w * 0.3); x.fillText("Hugo Repuestos", -w * 0.15, -h * 0.22);
  x.fillStyle = "#5d6b80"; ajustar(x, "Entregado:", 700, 54, w * 0.3); x.fillText("Entregado:", -w * 0.15, -h * 0.09);
  x.fillStyle = "#0b1220"; ajustar(x, "mar 15/12", 900, 74, w * 0.3); x.fillText("mar 15/12", -w * 0.15, h * 0.03);
  x.fillStyle = "#c7655b"; ajustar(x, "11:10", 900, 96, w * 0.3); x.fillText("11:10", -w * 0.15, h * 0.17);
  x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.moveTo(-w * 0.14, h * 0.31); x.bezierCurveTo(-w * 0.1, h * 0.24, -w * 0.06, h * 0.36, -w * 0.02, h * 0.28); x.bezierCurveTo(w * 0.02, h * 0.22, w * 0.05, h * 0.34, w * 0.12, h * 0.3); x.stroke();
  x.fillStyle = "rgba(226,204,150,0.9)"; x.fillRect(-w * 0.07, -h * 0.44, w * 0.14, h * 0.07); x.fillRect(-w * 0.07, h * 0.37, w * 0.14, h * 0.07);
  x.restore();
  // la marca del mate (parte 1): un aro marrón
  if (conMate) { x.strokeStyle = "rgba(92,60,30,0.45)"; x.lineWidth = 12; x.beginPath(); x.arc(w * 0.56, h * 0.82, 52, 0, 7); x.stroke(); }
}
const tapaT1 = lienzo(1600, 1100, (x, w, h) => dibujarTapa(x, w, h, true));
const tapaT2 = lienzo(1600, 1100, (x, w, h) => dibujarTapa(x, w, h, false));
// el frente de la caja: kraft con dos flechas "este lado arriba" y la cinta que baja
const frenteT = lienzo(1024, 320, (x, w, h) => { x.drawImage(kraftT.userData.c, 0, 0, w, h); x.fillStyle = "rgba(226,204,150,0.95)"; x.fillRect(w * 0.44, 0, w * 0.12, h * 0.4); x.strokeStyle = "#16243d"; x.fillStyle = "#16243d"; x.lineWidth = 16; for (const cx of [w * 0.12, w * 0.24]) { x.beginPath(); x.moveTo(cx, h * 0.8); x.lineTo(cx, h * 0.35); x.stroke(); x.beginPath(); x.moveTo(cx - 34, h * 0.42); x.lineTo(cx, h * 0.22); x.lineTo(cx + 34, h * 0.42); x.fill(); } x.fillRect(w * 0.08, h * 0.86, w * 0.2, 10); });
function crearCajaRad(tapaT) {
  const g = new THREE.Group(), { w, h, d } = CAJA_D;
  const frenteM = new THREE.MeshStandardMaterial({ map: frenteT, roughness: 0.88 }), tapaM = new THREE.MeshStandardMaterial({ map: tapaT, roughness: 0.85 });
  const cuerpo = new THREE.Mesh(rbox(w, h, d, 0.012, 2), [KRAFT, KRAFT, tapaM, KRAFT, frenteM, KRAFT]); cuerpo.position.y = h / 2; cuerpo.castShadow = cuerpo.receiveShadow = true; g.add(cuerpo);
  // la cinta que baja por los costados (x) y las solapas marcadas
  for (const s of [-1, 1]) g.add(caja(0.004, h * 0.4, d * 0.12, CINTA, s * (w / 2 + 0.002), h * 0.8, 0.0, 0.001));
  g.add(caja(w * 0.98, 0.004, 0.006, mat(0x9c7a46, 0.9), 0, h + 0.001, d * 0.47, 0.001));
  return sombras(g);
}
const CAJA = crearCajaRad(tapaT1); scene.add(CAJA);        // parte 1 (con la marca del mate)
const CAJA2 = crearCajaRad(tapaT2); scene.add(CAJA2);      // parte 2 (Hugo la trae y la apoya en el banco)
const CAJA_POS = { x: 1.62, z: -2.3 };                      // al lado del banco, donde se sienta Óscar
// la caja aplastada (Q4): el cartón plano doblado, con la etiqueta a la vista
const CAJA_PLANA = new THREE.Group(); scene.add(CAJA_PLANA);
{
  const tm = new THREE.MeshStandardMaterial({ map: tapaT2, roughness: 0.85 });
  CAJA_PLANA.add(new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.55, 0.012), [KRAFT, KRAFT, KRAFT, KRAFT, tm, KRAFT]));
  const solapa = caja(0.8, 0.2, 0.01, KRAFT, 0, -0.33, -0.03, 0.003); solapa.rotation.x = 0.5; CAJA_PLANA.add(solapa);
  sombras(CAJA_PLANA);
}
// ---- el banquito de taller nuevo: asiento redondo acolchado navy con vivo crema, tres patas cromadas, aro para los pies ----
const BANQ = new THREE.Group(); scene.add(BANQ);
const BANQ_ALTO = 0.5;
{
  const cromo = mat(0xd5d8de, 0.18, { metalness: 0.85 });
  BANQ.add(mesh(new THREE.CylinderGeometry(0.2, 0.19, 0.08, 32), mat(C.navy2, 0.35), 0, BANQ_ALTO - 0.04, 0));
  const vivo = mesh(new THREE.TorusGeometry(0.198, 0.008, 8, 40), M.cr, 0, BANQ_ALTO - 0.005, 0); vivo.rotation.x = Math.PI / 2; BANQ.add(vivo);
  BANQ.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 16), cromo, 0, BANQ_ALTO - 0.1, 0));
  for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + 0.5; const p = mesh(new THREE.CylinderGeometry(0.015, 0.015, BANQ_ALTO - 0.08, 10), cromo, Math.cos(a) * 0.12, (BANQ_ALTO - 0.08) / 2 + 0.02, Math.sin(a) * 0.12); BANQ.add(p); BANQ.add(mesh(new THREE.CylinderGeometry(0.024, 0.026, 0.025, 12), mat(C.navy, 0.6), Math.cos(a) * 0.12, 0.0125, Math.sin(a) * 0.12)); }
  const aro = mesh(new THREE.TorusGeometry(0.12, 0.009, 8, 36), cromo, 0, 0.17, 0); aro.rotation.x = Math.PI / 2; BANQ.add(aro);
  sombras(BANQ);
}
// ---- la sombrilla de Walter (cerrada, al hombro): palo navy3, la tela en 8 gajos verde de marca / crema, punta navy ----
const SOMBRILLA = new THREE.Group(); scene.add(SOMBRILLA);
{
  SOMBRILLA.add(mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.5, 10), M.navy3, 0, 0.4, 0));   // origen en la mano; el palo va de -0,35 a 1,15
  const tela = [mat(C.g, 0.7, { side: THREE.DoubleSide }), mat(C.cr, 0.75, { side: THREE.DoubleSide })];
  for (let i = 0; i < 8; i++) { const gj = mesh(new THREE.CylinderGeometry(0.03, 0.15, 0.95, 6, 1, true, (i * Math.PI) / 4, Math.PI / 4), tela[i % 2], 0, 0.62, 0); gj.rotation.y = 0; SOMBRILLA.add(gj); }
  SOMBRILLA.add(mesh(new THREE.ConeGeometry(0.03, 0.12, 8), M.navy, 0, 1.15, 0));
  SOMBRILLA.add(mesh(new THREE.TorusGeometry(0.115, 0.014, 6, 20), M.navy, 0, 0.45, 0).rotateX(Math.PI / 2));                    // el cierre de la tela
  SOMBRILLA.add(mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.14, 12), M.navy, 0, -0.32, 0)); // la empuñadura
  sombras(SOMBRILLA);
}
// ---- la heladerita (navy, tapa crema, manija verde) ----
const HELADERA = new THREE.Group(); scene.add(HELADERA);
{
  HELADERA.add(caja(0.36, 0.26, 0.24, M.navy3, 0, -0.2, 0, 0.03));
  HELADERA.add(caja(0.38, 0.05, 0.26, M.cr, 0, -0.05, 0, 0.02));
  const asa = mesh(new THREE.TorusGeometry(0.1, 0.012, 8, 20, Math.PI), M.g, 0, -0.03, 0); HELADERA.add(asa);
  sombras(HELADERA);
}
// ---- los lentes de sol (subidos a la cabeza de Walter) ----
const LENTES = new THREE.Group();
{
  const vid = mat(0x141a26, 0.15, { metalness: 0.5 }), arm = mat(C.navy, 0.4);
  for (const s of [-1, 1]) { const l = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.018, 20), vid, s * 0.075, 0, 0); l.rotation.x = Math.PI / 2; l.scale.set(1.1, 1, 0.85); LENTES.add(l); const p = caja(0.012, 0.012, 0.24, arm, s * 0.15, 0.0, -0.12, 0.004); LENTES.add(p); }
  LENTES.add(caja(0.04, 0.012, 0.012, arm, 0, 0.02, 0, 0.004));
  sombras(LENTES);
}
// ---- el mate (Óscar) y el termo en el banco ----
const MATE = crearMate(); scene.add(MATE);
const TERMO = crearTermo(); TERMO.position.set(BANCO.x + 0.66, BANCO.alto, BANCO.z + 0.16); scene.add(TERMO);
// ---- el trapo de Maxi, el lector de código, la llave con llavero verde ----
const trapoT = lienzo(256, 256, (x, w) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, w); x.fillStyle = "rgba(58,63,74,0.55)"; for (const [cx, cy, r] of [[70, 80, 34], [170, 160, 26], [120, 200, 18]]) { x.beginPath(); x.ellipse(cx, cy, r, r * 0.7, 0.5, 0, 7); x.fill(); } x.strokeStyle = "#1f3254"; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, w - 10); });
const TRAPO = new THREE.Group(); scene.add(TRAPO);
{ const tp = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.2, 4, 4), new THREE.MeshStandardMaterial({ map: trapoT, roughness: 0.95, side: THREE.DoubleSide })); const pp = tp.geometry.attributes.position; for (let i = 0; i < pp.count; i++) pp.setZ(i, Math.sin(pp.getX(i) * 30) * 0.012 + Math.cos(pp.getY(i) * 20) * 0.01); tp.geometry.computeVertexNormals(); tp.position.y = -0.09; TRAPO.add(tp); sombras(TRAPO); }
const LECTOR = new THREE.Group(); scene.add(LECTOR);
{
  LECTOR.add(caja(0.05, 0.056, 0.15, M.cr2, 0, 0, 0.04, 0.016)); LECTOR.add(caja(0.052, 0.012, 0.12, M.g, 0, 0.03, 0.03, 0.004));   // (r2) cuerpo crema con franja verde: se distingue del mostrador navy
  const mg = caja(0.04, 0.12, 0.046, M.navy, 0, -0.07, -0.005, 0.012); mg.rotation.x = 0.38; LECTOR.add(mg);
  LECTOR.add(caja(0.014, 0.034, 0.02, M.g, 0, -0.035, 0.05, 0.004));
  LECTOR.add(caja(0.044, 0.04, 0.008, mat(0xc7655b, 0.3, { emissive: 0xc7655b, emissiveIntensity: 0.5 }), 0, 0.0, 0.116, 0.004));
  sombras(LECTOR);
}
const HAZ_L = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 1, 6), new THREE.MeshBasicMaterial({ color: 0xff5a4a, toneMapped: false, transparent: true, opacity: 0.85 })); scene.add(HAZ_L);
const LINEA_L = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.014), new THREE.MeshBasicMaterial({ color: 0xff3b2a, toneMapped: false, side: THREE.DoubleSide })); scene.add(LINEA_L);
const LLAVE = new THREE.Group(); scene.add(LLAVE);
{ LLAVE.add(caja(0.035, 0.05, 0.012, M.navy, 0, 0, 0, 0.008)); LLAVE.add(caja(0.012, 0.05, 0.004, M.acero, 0, -0.045, 0, 0.002)); const ar = mesh(new THREE.TorusGeometry(0.018, 0.004, 6, 16), M.acero, 0, 0.035, 0); LLAVE.add(ar); LLAVE.add(caja(0.04, 0.03, 0.01, M.g, 0.0, 0.07, 0, 0.006)); sombras(LLAVE); }
// =====================================================================================================
// HUGO REPUESTOS (lejos, x = -20): pared navy2/crema con el cartel, la estantería de cajas, el mostrador
// =====================================================================================================
const HX = -20;
const HUGOS = new THREE.Group(); scene.add(HUGOS);
const MOSTR = { x: HX, z: 0.5, alto: 1.0 };
{
  const piso = mesh(new THREE.PlaneGeometry(8, 8), mat(0xb4b2a3, 0.9), HX, 0, 0); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; HUGOS.add(piso);
  const fondo = mesh(new THREE.BoxGeometry(8, 1.2, 0.12), M.navy2, HX, 0.6, -1.4); fondo.castShadow = false; HUGOS.add(fondo);
  const arriba = mesh(new THREE.BoxGeometry(8, 2.6, 0.12), M.pared, HX, 2.5, -1.4); arriba.castShadow = false; HUGOS.add(arriba);
  HUGOS.add(caja(8, 0.05, 0.14, M.g, HX, 1.2, -1.38, 0.01));
  const carT = lienzo(1024, 220, (x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, h - 22, w, 22); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "HUGO REPUESTOS", 900, 130, w - 70); x.fillText("HUGO REPUESTOS", w / 2, h / 2 - 8); });
  HUGOS.add(plano(2.0, 0.43, carT, HX, 2.28, -1.33));   // (r1) más bajo: entra en cuadro
  // la estantería con cajas crema (etiquetas del atlas)
  for (const y of [0.95, 1.45, 1.95]) HUGOS.add(caja(3.2, 0.035, 0.42, M.navy3, HX, y, -1.1, 0.006));
  semilla = 77; let k = 5;
  for (const y of [0.97, 1.47, 1.97]) for (let xx = HX - 1.5; xx < HX + 1.4; xx += 0.42) { const c = crearCajaRep(0.34, 0.24 + az() * 0.1, 0.32, etiquetaCelda(NOMBRES[k++ % NOMBRES.length]), cajaCr[Math.floor(az() * 3)]); c.rotation.y = -Math.PI / 2; c.position.set(xx + 0.17, y + 0.018, -1.1); HUGOS.add(c); }
  // el mostrador
  HUGOS.add(caja(2.6, MOSTR.alto - 0.05, 0.6, M.navy3, HX, (MOSTR.alto - 0.05) / 2, MOSTR.z, 0.02));
  HUGOS.add(caja(2.7, 0.05, 0.68, M.cr, HX, MOSTR.alto - 0.025, MOSTR.z, 0.01));
  HUGOS.add(caja(2.6, 0.06, 0.02, M.g, HX, MOSTR.alto - 0.2, MOSTR.z + 0.305, 0.005));
  // una caja larga y una pila de remitos en el mostrador
  HUGOS.add(caja(0.5, 0.14, 0.32, KRAFT, HX - 0.75, MOSTR.alto + 0.07, MOSTR.z - 0.05, 0.01));
  HUGOS.add(caja(0.2, 0.03, 0.28, mat(0xfbf8ec, 0.8), HX + 0.7, MOSTR.alto + 0.015, MOSTR.z, 0.004));
  sombras(HUGOS);
}
// =====================================================================================================
// LA OFICINA DE WALTER (lejos, x = 20): la mesa de quien-autorizo como escritorio, la pantalla con un gráfico, la taza
// =====================================================================================================
const OFX = 20;
const OF = new THREE.Group(); scene.add(OF);
const MESA = { x: OFX, z: 0, y: 0.72 };
{
  const piso = mesh(new THREE.PlaneGeometry(9, 9), mat(0x9aa3ad, 0.9), OFX, 0, 0); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; OF.add(piso);
  const pared = (w, x, z, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; OF.add(g); const b = mesh(new THREE.BoxGeometry(w, 1.1, 0.12), M.navy3, 0, 0.55, 0); b.castShadow = false; g.add(b); const c = mesh(new THREE.BoxGeometry(w, 2.4, 0.12), M.pared, 0, 2.3, 0); c.castShadow = false; g.add(c); g.add(caja(w, 0.05, 0.14, M.g, 0, 1.1, 0, 0.01)); };
  pared(9, OFX, -2.0, 0); pared(9, OFX - 3.2, 0, Math.PI / 2); pared(9, OFX + 3.2, 0, -Math.PI / 2); pared(9, OFX, 4.0, Math.PI);
  const grafT = lienzo(800, 450, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.font = F(800, 44); x.textBaseline = "middle"; x.fillText("Ventas · trimestre", 40, 56); const hs = [120, 170, 150, 230, 260, 300]; hs.forEach((v, i) => { x.fillStyle = i === 5 ? "#5ce611" : "#2c4268"; x.fillRect(70 + i * 115, 410 - v, 80, v); }); x.fillStyle = "#b4b2a3"; x.fillRect(50, 412, w - 100, 4); });
  OF.add(caja(1.62, 0.94, 0.05, M.navy, OFX - 2.0, 1.75, -1.9, 0.02));
  OF.add(plano(1.54, 0.866, grafT, OFX - 2.0, 1.75, -1.87, true));   // (r1) fuera del cuadro de Walter
  OF.add(caja(1.6, 0.05, 0.8, mat(0xd9b98a, 0.65), MESA.x, MESA.y, MESA.z, 0.02));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) OF.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, MESA.y, 10), M.navy3, MESA.x + sx * 0.72, MESA.y / 2, MESA.z + sz * 0.32));
  const taza = new THREE.Group(); taza.position.set(OFX - 0.45, MESA.y + 0.025, -0.1); OF.add(taza);
  taza.add(mesh(new THREE.CylinderGeometry(0.04, 0.034, 0.09, 20), mat(0xf6f5f0, 0.4), 0, 0.045, 0));
  { const asa = mesh(new THREE.TorusGeometry(0.024, 0.007, 8, 16), mat(0xf6f5f0, 0.4), 0.045, 0.05, 0); taza.add(asa); }
  taza.add(mesh(new THREE.CircleGeometry(0.034, 16).rotateX(-Math.PI / 2), mat(0x4a3022, 0.3), 0, 0.085, 0));
  OF.add(caja(0.16, 0.012, 0.22, M.navy2, OFX + 0.45, MESA.y + 0.031, -0.12, 0.004));
  OF.add(caja(0.15, 0.004, 0.21, mat(0xf6f5f0, 0.8), OFX + 0.45, MESA.y + 0.039, -0.12, 0.002));
  // la notebook cerrada
  OF.add(caja(0.34, 0.02, 0.24, M.navy3, OFX - 0.05, MESA.y + 0.035, -0.2, 0.006));
  sombras(OF);
}
const SOMB_OF = SOMBRILLA.clone(); scene.add(SOMB_OF); SOMB_OF.position.set(OFX + 0.75, 0.36, -1.85); SOMB_OF.rotation.set(-0.1, 0.3, -0.16);   // apoyada contra la pared, atrás
const HEL_OF = HELADERA.clone(); scene.add(HEL_OF); HEL_OF.position.set(OFX + 1.05, 0.31, -1.6);
function crearSillaOf() {
  const g = new THREE.Group(), m = mat(0x2c4268, 0.45);
  g.add(caja(0.46, 0.06, 0.44, m, 0, 0.44, 0, 0.02));
  const resp = caja(0.46, 0.5, 0.05, m, 0, 0.72, -0.21, 0.03); resp.rotation.x = -0.12; g.add(resp);
  g.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.4, 10), mat(0x8f969f, 0.3, { metalness: 0.6 }), 0, 0.22, 0));
  for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; const p = caja(0.3, 0.025, 0.04, M.navy, Math.cos(a) * 0.14, 0.03, Math.sin(a) * 0.14, 0.01); p.rotation.y = -a; g.add(p); }
  return sombras(g);
}
const sillaW = crearSillaOf(); sillaW.position.set(OFX, 0, -0.62); scene.add(sillaW);
