// =====================================================================================================
// LA CABINA (x = 140), de frente y sin parabrisas. Van hacia +z: el Ruso maneja en x +0,5; Rubén de copiloto en x -0,5; la vereda a -x
// =====================================================================================================
const BX = 140, CAB = new THREE.Group(); CAB.position.x = BX; scene.add(CAB);
const ASIENTO = mat(0x5a7bab, 0.8), ASIENTO2 = mat(0x486898, 0.85), INT = mat(0x2c4268, 0.85), INT2 = mat(0x24375c, 0.9);
for (const k in CLON) fusionar(CLON[k]);
let VOLANTE; const FILA = new THREE.Group(), PARADO = new THREE.Group(); const PASO_F = 6.7 * 3;
{
  const A = 1.14, YT = 2.16;
  // (corte de maqueta: sin parantes de adelante ni la puerta del chofer, para ver a los dos y la ventanilla)
  CAB.add(caja(0.1, 0.86, 1.75, INT, -A, 0.5, 0.02, 0.03)); CAB.add(caja(0.14, 0.05, 1.7, M.navy, -A + 0.02, 0.94, 0.05, 0.02)); CAB.add(caja(0.12, 1.34, 0.18, M.navy3, -A, 1.52, -0.72, 0.03));
  CAB.add(caja(2 * A + 0.12, 0.14, 1.85, M.navy3, 0, YT + 0.08, 0.02, 0.05)); CAB.add(cajaS(2 * A, 0.05, 1.7, new THREE.MeshBasicMaterial({ color: 0xcfd6de }), 0, YT - 0.01, 0.0));
  CAB.add(caja(2 * A + 0.1, 2.2, 0.1, mat(0x7f97bd, 0.9), 0, 1.1, -0.82, 0.02)); CAB.add(caja(2 * A, 0.04, 1.8, INT2, 0, 0.1, 0, 0.01));
  for (const sx of [-1, 1]) { CAB.add(caja(0.58, 0.16, 0.56, ASIENTO, sx * 0.54, 0.4, 0.0, 0.06)); CAB.add(caja(0.58, 0.94, 0.16, ASIENTO, sx * 0.54, 0.9, -0.38, 0.07)); CAB.add(caja(0.42, 0.7, 0.02, ASIENTO2, sx * 0.54, 0.88, -0.295, 0.03)); CAB.add(caja(0.36, 0.22, 0.12, ASIENTO, sx * 0.54, 1.5, -0.4, 0.05)); }
  CAB.add(caja(2 * A, 0.34, 0.34, M.navy3, 0, 0.6, 0.9, 0.08)); CAB.add(caja(2 * A - 0.06, 0.05, 0.32, INT, 0, 0.785, 0.88, 0.02));
  VOLANTE = new THREE.Group(); VOLANTE.position.set(0.5, 0.94, 0.47); VOLANTE.rotation.x = -0.42; CAB.add(VOLANTE);
  VOLANTE.add(mesh(new THREE.TorusGeometry(0.21, 0.024, 12, 36), M.navy, 0, 0, 0)); VOLANTE.add(caja(0.38, 0.05, 0.03, M.navy, 0, 0, 0, 0.012)); VOLANTE.add(caja(0.05, 0.19, 0.03, M.navy, 0, -0.09, 0, 0.012)); VOLANTE.add(mesh(new THREE.SphereGeometry(0.055, 16, 12).scale(1, 1, 0.5), M.navy3, 0, 0, 0));
  // la trompa abajo
  CAB.add(caja(2 * A + 0.3, 0.9, 0.3, M.navy3, 0, 0.12, 1.18, 0.1)); CAB.add(caja(2 * A + 0.06, 0.05, 0.12, M.navy, 0, 0.6, 1.12, 0.02)); for (const sx of [-1, 1]) CAB.add(caja(0.34, 0.2, 0.06, mat(0xf6f3e6, 0.3, { emissive: 0xf6f3e6, emissiveIntensity: 0.25 }), sx * 0.92, 0.2, 1.33, 0.04));
  // el espejo, arriba al medio
  CAB.add(caja(0.34, 0.13, 0.04, M.navy, 0.02, 1.9, 0.8, 0.03)); CAB.add(plano(0.3, 0.09, lienzo(64, 32, (x, w, h) => { x.fillStyle = "#cfe2f2"; x.fillRect(0, 0, w, h); x.fillStyle = "#ffffff"; x.fillRect(8, 0, 12, h); }), 0.02, 1.9, 0.822)); CAB.add(caja(0.03, 0.2, 0.03, M.navy, 0.02, 2.03, 0.78, 0.01));
  fusionar(CAB, [VOLANTE]);
  // afuera: vereda y locales a -x (la pared mira a +x), calzada
  const Y = -0.95; const ca = mesh(new THREE.PlaneGeometry(60, 80), M.asfalto, 20, Y - 0.14, 0); ca.rotation.x = -Math.PI / 2; ca.castShadow = false; CAB.add(ca);
  const ve = mesh(new THREE.PlaneGeometry(3.4, 80), mat(0xd6d2c4, 0.9), -3.6, Y, 0); ve.rotation.x = -Math.PI / 2; ve.castShadow = false; CAB.add(ve);
  for (let r = -1; r < 3; r++) ["g", "s", "w"].forEach((k, i) => { const q = CLON[k].clone(); q.rotation.y = Math.PI / 2; q.position.set(-4.7, Y, -(r * 3 + i) * 6.7); FILA.add(q); });
  CAB.add(FILA);
  for (const [k, z] of [["g", 0], ["s", -6.7], ["w", 6.7], ["g", -13.4]]) { const q = CLON[k].clone(); q.rotation.y = Math.PI / 2; q.position.set(-4.7, Y, z); PARADO.add(q); } CAB.add(PARADO);
  for (const G of [FILA, PARADO]) { G.traverse((o) => { if (o.isMesh) o.castShadow = false; }); }
}
// ---- EL CINTURÓN DE LA CAJA: cintas planas crema con filo navy, a medida de la caja, y la versión suelta (Q5). Coordenadas de la cabina ----
const PUESTO = { x: -0.5, y: 0.485, z: 0.05, giro: 0.62 };   // la cajita en el asiento del acompañante
const cintoM = mat(0xf7f4e6, 0.6, { emissive: 0xf7f4e6, emissiveIntensity: 0.14 }), W_C = 0.058;
function tramo(g, a, b, n, w = W_C) {   // una cinta de a hasta b, con la cara hacia n
  const t = b.clone().sub(a), L = t.length(); t.normalize(); const z = n.clone().addScaledVector(t, -n.dot(t)).normalize(), y = new THREE.Vector3().crossVectors(z, t), G = new THREE.Group(); G.position.copy(a).add(b).multiplyScalar(0.5); G.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(t, y, z));
  G.add(mesh(new THREE.BoxGeometry(L + 0.012, w, 0.007), cintoM)); for (const s of [-1, 1]) G.add(mesh(new THREE.BoxGeometry(L + 0.012, 0.011, 0.0085), M.navy3, 0, s * (w / 2 - 0.005), 0)); g.add(G);
}
const cajaL = (x, y, z) => V3(x, y, z).applyAxisAngle(V3(0, 1, 0), PUESTO.giro).add(V3(PUESTO.x, PUESTO.y, PUESTO.z)), dirL = (x, y, z) => V3(x, y, z).applyAxisAngle(V3(0, 1, 0), PUESTO.giro);
const hebilla = (g, p, ry = 0) => { const h = new THREE.Group(); h.position.copy(p); h.rotation.set(-0.25, ry, 0); h.add(caja(0.09, 0.1, 0.035, M.g, 0, 0, 0, 0.012)); h.add(caja(0.056, 0.022, 0.012, M.navy, 0, 0.018, 0.018, 0.004)); h.add(caja(0.05, 0.12, 0.022, M.navy3, 0, -0.1, -0.004, 0.006)); g.add(h); };
const CINTO_P = new THREE.Group(), CINTO_S = new THREE.Group(); CAB.add(CINTO_P, CINTO_S);
const ANCLA = V3(-1.05, 1.58, -0.52);
{
  const e = 0.008, hx = CB.x / 2, hz = CB.z / 2, A = cajaL(-hx * 0.55, CB.y + e, -hz - 0.005), B = cajaL(-hx * 0.28, CB.y + e, hz + e), D = cajaL(hx + e, 0.06, hz + e), H = V3(-0.17, 0.53, 0.05);
  tramo(CINTO_P, ANCLA, A, V3(0.6, 0.5, 0.6)); tramo(CINTO_P, A, B, V3(0, 1, 0)); tramo(CINTO_P, B, D, dirL(0, 0, 1)); tramo(CINTO_P, D, H, dirL(0.7, 0.2, 0.4));
  const L0 = V3(-0.87, 0.5, 0.0), L1 = cajaL(-hx - e, 0.05, hz + e), L2 = cajaL(hx + e, 0.035, hz + e); tramo(CINTO_P, L0, L1, dirL(-1, 0, 0.3)); tramo(CINTO_P, L1, L2, dirL(0, 0, 1)); hebilla(CINTO_P, H, 0.7);
  // suelto: cuelga del parante, con la lengüeta; la hebilla queda parada al lado del asiento
  const S = [ANCLA, V3(-0.93, 1.22, -0.27), V3(-0.86, 0.9, -0.2), V3(-0.8, 0.62, -0.1), V3(-0.72, 0.52, 0.12)]; for (let i = 0; i < 4; i++) tramo(CINTO_S, S[i], S[i + 1], i < 3 ? V3(0.55, 0.15, 0.8) : V3(0.2, 1, 0.2)); const le = caja(0.05, 0.016, 0.08, M.acero, -0.695, 0.52, 0.17, 0.006); CINTO_S.add(le); hebilla(CINTO_S, H, 0.7);
}
// =====================================================================================================
// LA OFICINA DE LA PLAYA DE CARGA (x = 220), Q1b: pared crema, escritorio, estante
// =====================================================================================================
const OX = 220, OFI = new THREE.Group(); OFI.position.x = OX; scene.add(OFI);
const pantMon = lienzo(1200, 900, () => {}); let MONITOR;
const PZ = -4.2;
{
  const pared = mat(0xefe6cf, 0.92), madera = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#c79d6c"; x.fillRect(0, 0, w, h); x.strokeStyle = "#ad8557"; x.lineWidth = 6; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.stroke(); } }); madera.wrapS = madera.wrapT = THREE.RepeatWrapping; madera.repeat.set(3, 3);
  const p = mesh(new THREE.PlaneGeometry(6.4, 4.4), new THREE.MeshStandardMaterial({ map: madera, roughness: 0.7 }), 0, 0, -2.1); p.rotation.x = -Math.PI / 2; p.castShadow = false; OFI.add(p);
  const d = mesh(new THREE.PlaneGeometry(9, 5), mat(0x9aa2ae, 0.8), 0, 0, 2.5); d.rotation.x = -Math.PI / 2; d.castShadow = false; OFI.add(d);
  OFI.add(cajaS(6.4, 3.8, 0.1, pared, 0, 1.9, PZ - 0.05)); for (const s of [-1, 1]) OFI.add(cajaS(0.1, 3.8, 4.4, pared, s * 3.2, 1.9, -2.1)); OFI.add(cajaS(6.4, 0.1, 4.4, new THREE.MeshBasicMaterial({ color: 0xe9e2cf }), 0, 3.75, -2.1)); OFI.add(cajaS(6.4, 0.14, 0.04, M.navy3, 0, 0.07, PZ + 0.02));
  // el escritorio con el monitor (atrás a la izquierda), estante, reloj, planta, almanaque
  OFI.add(caja(1.7, 0.05, 0.72, mat(0xe9e6dc, 0.6), -1.5, 0.76, PZ + 0.62, 0.015)); OFI.add(caja(1.64, 0.62, 0.05, M.navy3, -1.5, 0.42, PZ + 0.95, 0.01)); for (const s of [-1, 1]) OFI.add(caja(0.06, 0.74, 0.66, M.navy3, -1.5 + s * 0.8, 0.37, PZ + 0.62, 0.01));
  for (const y of [1.55, 2.05]) OFI.add(caja(1.5, 0.05, 0.3, M.navy3, 1.7, y, PZ + 0.18, 0.01)); for (let j = 0; j < 2; j++) for (let i = 0; i < 11; i++) OFI.add(caja(0.095, 0.34 - 0.03 * ((i * 5) % 3), 0.24, [M.navy2, M.g, M.cr2, M.red, M.edge][(i * 3 + j) % 5], 1.08 + i * 0.122, 1.745 + j * 0.5, PZ + 0.2, 0.01));
  { const mac = mesh(new THREE.CylinderGeometry(0.17, 0.13, 0.36, 18), M.navy3, 2.6, 0.18, PZ + 0.5); OFI.add(mac); const hm = mat(0x4f8a3a, 0.8); for (let i = 0; i < 11; i++) { const a = i * 0.62; const h = mesh(new THREE.SphereGeometry(1, 10, 8), hm, 2.6 + Math.cos(a) * 0.15, 0.55 + (i % 5) * 0.13, PZ + 0.5 + Math.sin(a) * 0.15); h.scale.set(0.17, 0.05, 0.08); h.rotation.set(0.3, a, 0.6); OFI.add(h); } }
  // la pizarra: el día de reparto de cada zona
  { const bt = lienzo(1200, 560, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#5ce611"; x.font = F(900, 92); x.fillText("REPARTO", 50, 76); x.fillRect(50, 138, w - 100, 10); [["Centro", "lunes"], ["Costa", "miércoles"], ["Norte", "viernes"]].forEach(([a, b], i) => { x.fillStyle = "#efeee5"; x.font = F(700, 88); x.fillText(a, 50, 220 + i * 126); x.font = F(900, 88); x.textAlign = "right"; x.fillText(b, w - 50, 220 + i * 126); x.textAlign = "left"; }); });
    OFI.add(caja(2.5, 1.2, 0.05, M.cr3, 0, 2.78, PZ + 0.03, 0.02)); OFI.add(plano(2.4, 1.12, bt, 0, 2.78, PZ + 0.062)); }
  fusionar(OFI);
  MONITOR = new THREE.Group(); MONITOR.position.set(-1.35, 0.785, PZ + 0.6); MONITOR.rotation.y = 0.2; OFI.add(MONITOR); MONITOR.add(caja(0.3, 0.02, 0.22, M.navy, 0, 0.01, 0)); MONITOR.add(caja(0.08, 0.2, 0.05, M.navy, 0, 0.1, -0.03)); MONITOR.add(caja(1.02, 0.78, 0.05, M.navy, 0, 0.55, 0, 0.02)); { const q = new THREE.Mesh(new THREE.PlaneGeometry(0.96, 0.72), new THREE.MeshBasicMaterial({ map: pantMon, toneMapped: false })); q.position.set(0, 0.55, 0.027); MONITOR.add(q); }
}

