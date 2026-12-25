// =====================================================================================================
// LA CABINA (x = 140), de frente y sin parabrisas. Van hacia +z: el Ruso maneja en x +0,5; Rubén de copiloto en x -0,5; la vereda a -x
// =====================================================================================================
const BX = 140, CAB = new THREE.Group(); CAB.position.x = BX; scene.add(CAB);
const ASIENTO = mat(0x5a7bab, 0.8), ASIENTO2 = mat(0x486898, 0.85), INT = mat(0x2c4268, 0.85), INT2 = mat(0x24375c, 0.9);
let VOLANTE; const FILA = new THREE.Group(), PARADO = new THREE.Group(); const PASO_F = 6.7 * 3;
{
  const A = 1.14, YT = 2.16;
  // (corte de maqueta: sin parantes de adelante ni la puerta del chofer, para ver a los dos y la ventanilla)
  CAB.add(caja(0.1, 0.86, 1.75, INT, -A, 0.5, 0.02, 0.03)); CAB.add(caja(0.14, 0.05, 1.7, M.navy, -A + 0.02, 0.94, 0.05, 0.02)); CAB.add(caja(0.12, 1.34, 0.18, M.navy3, -A, 1.52, -0.72, 0.03));
  CAB.add(caja(2 * A + 0.12, 0.14, 1.85, M.navy3, 0, YT + 0.08, 0.02, 0.05)); CAB.add(cajaS(2 * A, 0.05, 1.7, new THREE.MeshBasicMaterial({ color: 0xcfd6de }), 0, YT - 0.01, 0.0));
  CAB.add(caja(2 * A + 0.1, 2.2, 0.1, mat(0x7f97bd, 0.9), 0, 1.1, -0.82, 0.02)); CAB.add(caja(2 * A, 0.04, 1.8, INT2, 0, 0.1, 0, 0.01));
  for (const sx of [-1, 1]) { CAB.add(caja(0.58, 0.16, 0.56, ASIENTO, sx * 0.54, 0.4, 0.0, 0.06)); CAB.add(caja(0.58, 0.94, 0.16, ASIENTO, sx * 0.54, 0.9, -0.38, 0.07)); CAB.add(caja(0.42, 0.7, 0.02, ASIENTO2, sx * 0.54, 0.88, -0.295, 0.03)); CAB.add(caja(0.36, 0.22, 0.12, ASIENTO, sx * 0.54, 1.5, -0.4, 0.05)); }
  CAB.add(caja(2 * A, 0.34, 0.34, M.navy3, 0, 0.6, 0.9, 0.08)); CAB.add(caja(2 * A - 0.06, 0.05, 0.32, INT, 0, 0.785, 0.88, 0.02)); CAB.add(caja(0.42, 0.13, 0.2, M.navy, 0.52, 0.83, 0.86, 0.05));
  VOLANTE = new THREE.Group(); VOLANTE.position.set(0.5, 0.94, 0.47); VOLANTE.rotation.x = -0.42; CAB.add(VOLANTE);
  VOLANTE.add(mesh(new THREE.TorusGeometry(0.21, 0.024, 12, 36), M.navy, 0, 0, 0)); VOLANTE.add(caja(0.38, 0.05, 0.03, M.navy, 0, 0, 0, 0.012)); VOLANTE.add(caja(0.05, 0.19, 0.03, M.navy, 0, -0.09, 0, 0.012)); VOLANTE.add(mesh(new THREE.SphereGeometry(0.055, 16, 12).scale(1, 1, 0.5), M.navy3, 0, 0, 0));
  // la trompa abajo
  CAB.add(caja(2 * A + 0.3, 0.9, 0.3, M.navy3, 0, 0.12, 1.18, 0.1)); CAB.add(caja(2 * A + 0.06, 0.05, 0.12, M.navy, 0, 0.6, 1.12, 0.02)); for (const sx of [-1, 1]) CAB.add(caja(0.34, 0.2, 0.06, mat(0xf6f3e6, 0.3, { emissive: 0xf6f3e6, emissiveIntensity: 0.25 }), sx * 0.92, 0.2, 1.33, 0.04));
  // sobre el tablero: el soporte con la hoja de ruta, un termo y los remitos
  CAB.add(caja(0.2, 0.3, 0.03, M.navy, -0.12, 1.0, 0.92, 0.02)); { const rt = lienzo(340, 520, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 120); x.fillStyle = "#5ce611"; x.font = F(900, 58); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("5 paradas", w / 2, 64); [1, 0, 0, 0, 1].forEach((v, i) => { x.fillStyle = v ? "#5ce611" : "#b9b8b0"; rr(x, 24, 146 + i * 72, w - 48, 56, 14); }); }); CAB.add(plano(0.175, 0.268, rt, -0.12, 1.0, 0.9365, true)); } CAB.add(caja(0.05, 0.12, 0.05, M.navy, -0.12, 0.85, 0.9, 0.01));
  CAB.add(mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.27, 24), M.cr, -0.72, 0.945, 0.9)); CAB.add(mesh(new THREE.CylinderGeometry(0.042, 0.052, 0.07, 24), M.g, -0.72, 1.11, 0.9));
  fusionar(CAB, [VOLANTE]);
  // afuera: vereda y locales a -x (la pared mira a +x), calzada
  const Y = -0.95; const ca = mesh(new THREE.PlaneGeometry(60, 80), M.asfalto, 20, Y - 0.14, 0); ca.rotation.x = -Math.PI / 2; ca.castShadow = false; CAB.add(ca);
  const ve = mesh(new THREE.PlaneGeometry(3.4, 80), mat(0xd6d2c4, 0.9), -3.6, Y, 0); ve.rotation.x = -Math.PI / 2; ve.castShadow = false; CAB.add(ve);
  for (let r = -1; r < 3; r++) ["g", "s", "w"].forEach((k, i) => { const q = CLON[k].clone(); q.rotation.y = Math.PI / 2; q.position.set(-4.7, Y, -(r * 3 + i) * 6.7); FILA.add(q); });
  CAB.add(FILA);
  { const q = CLON.h; q.rotation.y = Math.PI / 2; q.position.set(-4.7, Y, 0); PARADO.add(q); for (const [k, z] of [["w", 6.7], ["g", -6.7], ["s", -13.4]]) { const v = CLON[k].clone(); v.rotation.y = Math.PI / 2; v.position.set(-4.7, Y, z); PARADO.add(v); } CAB.add(PARADO); }
  for (const G of [FILA, PARADO]) { G.traverse((o) => { if (o.isMesh) o.castShadow = false; }); }
}
// en la ventanilla de Q3 la hoja de Héctor ya está pegada (el título y el paquete doblado)
const HOJA_V = (() => { const h = crearHoja([[["CERRADO POR", 0.3, 205], ["LICENCIA", 0.72, 232]], [["", 0.5, 100]]]); CAL.remove(h); ponerHoja(h, 0); const g = new THREE.Group(); g.add(h); h.position.set(0, HOJA_Y, 0.02); h.scale.setScalar(1.25); CLON.h.add(g); return h; })();
// =====================================================================================================
// LA OFICINA DE RUBÉN (x = 220): el frente vidriado en z = 0 con la puerta al medio; adentro (z < 0) Rubén; afuera (z > 0) el descanso
// =====================================================================================================
const OX = 220, OFI = new THREE.Group(); OFI.position.x = OX; scene.add(OFI);
const pantMon = lienzo(1200, 900, () => {}); let MONITOR; const VIDRIOS = new THREE.Group();
const PZ = -4.2;
{
  const pared = mat(0xefe6cf, 0.92), madera = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#c79d6c"; x.fillRect(0, 0, w, h); x.strokeStyle = "#ad8557"; x.lineWidth = 6; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.stroke(); } }); madera.wrapS = madera.wrapT = THREE.RepeatWrapping; madera.repeat.set(3, 3);
  const p = mesh(new THREE.PlaneGeometry(6.4, 4.4), new THREE.MeshStandardMaterial({ map: madera, roughness: 0.7 }), 0, 0, -2.1); p.rotation.x = -Math.PI / 2; p.castShadow = false; OFI.add(p);
  const d = mesh(new THREE.PlaneGeometry(9, 5), mat(0x9aa2ae, 0.8), 0, 0, 2.5); d.rotation.x = -Math.PI / 2; d.castShadow = false; OFI.add(d);
  OFI.add(cajaS(6.4, 3.2, 0.1, pared, 0, 1.6, PZ - 0.05)); for (const s of [-1, 1]) OFI.add(cajaS(0.1, 3.2, 4.4, pared, s * 3.2, 1.6, -2.1)); OFI.add(cajaS(6.4, 0.1, 4.4, new THREE.MeshBasicMaterial({ color: 0xe9e2cf }), 0, 3.2, -2.1)); OFI.add(cajaS(6.4, 0.14, 0.04, M.navy3, 0, 0.07, PZ + 0.02));
  // el frente: parantes navy, dintel alto; la puerta (0,55 de medio ancho)
  for (const x of [-2.4, -0.66, 0.66, 2.4]) OFI.add(caja(0.09, 2.72, 0.1, M.navy2, x, 1.36, 0, 0.01)); OFI.add(caja(6.4, 0.1, 0.12, M.navy2, 0, 2.72, 0, 0.01)); OFI.add(cajaS(9, 1.4, 0.12, mat(0x4a6690, 0.9), 0, 3.46, 0)); for (const x of [-1.53, 1.53]) OFI.add(caja(1.74, 0.09, 0.1, M.navy2, x, 0.05, 0, 0.01));
  for (const s of [-1, 1]) OFI.add(cajaS(2.4, 4.2, 0.12, mat(0x4a6690, 0.9), s * 3.6, 2.1, 0.0));
  OFI.add(caja(1.24, 0.1, 0.06, M.navy3, 0, 0.09, 0, 0.01)); OFI.add(caja(1.24, 0.08, 0.06, M.navy3, 0, 2.62, 0, 0.01)); for (const s of [-1, 1]) OFI.add(caja(0.07, 2.56, 0.06, M.navy3, s * 0.58, 1.34, 0, 0.01)); OFI.add(caja(0.035, 0.34, 0.07, M.cr3, 0.5, 1.12, 0.05, 0.012));
  // el escritorio con el monitor (atrás a la izquierda), estante, reloj, planta, almanaque
  OFI.add(caja(1.7, 0.05, 0.72, mat(0xe9e6dc, 0.6), -1.5, 0.76, PZ + 0.62, 0.015)); OFI.add(caja(1.64, 0.62, 0.05, M.navy3, -1.5, 0.42, PZ + 0.95, 0.01)); for (const s of [-1, 1]) OFI.add(caja(0.06, 0.74, 0.66, M.navy3, -1.5 + s * 0.8, 0.37, PZ + 0.62, 0.01));
  for (const y of [1.55, 2.05]) OFI.add(caja(1.5, 0.05, 0.3, M.navy3, 1.7, y, PZ + 0.18, 0.01)); for (let j = 0; j < 2; j++) for (let i = 0; i < 11; i++) OFI.add(caja(0.095, 0.34 - 0.03 * ((i * 5) % 3), 0.24, [M.navy2, M.g, M.cr2, M.red, M.edge][(i * 3 + j) % 5], 1.08 + i * 0.122, 1.745 + j * 0.5, PZ + 0.2, 0.01));
  { const mac = mesh(new THREE.CylinderGeometry(0.17, 0.13, 0.36, 18), M.navy3, 2.6, 0.18, PZ + 0.5); OFI.add(mac); const hm = mat(0x4f8a3a, 0.8); for (let i = 0; i < 11; i++) { const a = i * 0.62; const h = mesh(new THREE.SphereGeometry(1, 10, 8), hm, 2.6 + Math.cos(a) * 0.15, 0.55 + (i % 5) * 0.13, PZ + 0.5 + Math.sin(a) * 0.15); h.scale.set(0.17, 0.05, 0.08); h.rotation.set(0.3, a, 0.6); OFI.add(h); } }
  fusionar(OFI);
  for (const [x, w] of [[-1.53, 1.65], [0, 1.1], [1.53, 1.65]]) { const v = new THREE.Mesh(new THREE.PlaneGeometry(w, 2.56), new THREE.MeshBasicMaterial({ color: 0xdbeaf6, transparent: true, opacity: 0.09, depthWrite: false })); v.position.set(x, 1.36, 0); v.renderOrder = 3; VIDRIOS.add(v); const b = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 2.9), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.13, depthWrite: false })); b.position.set(x + w * 0.28, 1.36, 0.002); b.rotation.z = -0.35; b.scale.y = 0.55; b.renderOrder = 4; VIDRIOS.add(b); }
  OFI.add(VIDRIOS);
  MONITOR = new THREE.Group(); MONITOR.position.set(-1.35, 0.785, PZ + 0.6); MONITOR.rotation.y = 0.2; OFI.add(MONITOR); MONITOR.add(caja(0.3, 0.02, 0.22, M.navy, 0, 0.01, 0)); MONITOR.add(caja(0.08, 0.2, 0.05, M.navy, 0, 0.1, -0.03)); MONITOR.add(caja(1.02, 0.78, 0.05, M.navy, 0, 0.55, 0, 0.02)); { const q = new THREE.Mesh(new THREE.PlaneGeometry(0.96, 0.72), new THREE.MeshBasicMaterial({ map: pantMon, toneMapped: false })); q.position.set(0, 0.55, 0.027); MONITOR.add(q); }
}
const RELOJ = crearReloj(0.24); RELOJ.position.set(OX + 0.25, 2.35, PZ + 0.04); scene.add(RELOJ);
// el sillón de Rubén (se reclina con él) y la caja donde apoya los pies
const SILLON = new THREE.Group(); scene.add(SILLON);
{ const n = mat(0x35507f, 0.75); SILLON.add(caja(0.58, 0.1, 0.54, n, 0, 0.44, 0.02, 0.04)); SILLON.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.36, 12), M.navy, 0, 0.24, 0)); for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; const r = caja(0.32, 0.035, 0.05, M.navy, Math.cos(a) * 0.16, 0.05, Math.sin(a) * 0.16, 0.01); r.rotation.y = -a; SILLON.add(r); } const res = new THREE.Group(); res.position.set(0, 0.5, -0.2); res.add(caja(0.56, 0.84, 0.1, n, 0, 0.42, -0.06, 0.05)); SILLON.add(res); SILLON.userData.res = res; for (const s of [-1, 1]) SILLON.add(caja(0.06, 0.05, 0.36, M.navy, s * 0.33, 0.64, 0.0, 0.02)); sombras(SILLON); }
const CAJA_P = crearCajaK([M.kraft, M.kraft, M.kraft, M.kraft, M.kraft, M.kraft]); scene.add(CAJA_P);
// el cartel de la oficina: en la puerta (Q5) y en la mano (cierre)
const LIN_O = [["CERRADO POR", 0.17, 196], ["LICENCIA", 0.42, 224], ["Vuelvo 14:30.", 0.76, 200]];
const CARTEL_O = crearCartel(1.02, 0.76, LIN_O); CARTEL_O.position.set(OX, 2.06, 0.05); CARTEL_O.rotation.z = -0.02; scene.add(CARTEL_O);
const CARTEL_M = crearCartel(0.62, 0.46, LIN_O, false); scene.add(CARTEL_M);
