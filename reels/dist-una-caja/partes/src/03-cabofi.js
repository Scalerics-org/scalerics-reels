// =====================================================================================================
// LA CABINA (x = 140), de frente y sin parabrisas. Van hacia +z: el Ruso maneja en x +0,5; Rubén de copiloto en x -0,5; la vereda a -x
// =====================================================================================================
const BX = 140, CAB = new THREE.Group(); CAB.position.x = BX; scene.add(CAB);
const ASIENTO = mat(0x5a7bab, 0.8), ASIENTO2 = mat(0x486898, 0.85), INT = mat(0x2c4268, 0.85), INT2 = mat(0x24375c, 0.9);
for (const k in CLON) fusionar(CLON[k]);
let VOLANTE; const ESPEJO = new THREE.Group(); CAB.add(ESPEJO); const FILA = new THREE.Group(), PARADO = new THREE.Group(); const PASO_F = 6.7 * 3;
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
  ESPEJO.add(caja(0.34, 0.13, 0.04, M.navy, 0.02, 1.9, 0.8, 0.03)); ESPEJO.add(plano(0.3, 0.09, lienzo(64, 32, (x, w, h) => { x.fillStyle = "#cfe2f2"; x.fillRect(0, 0, w, h); x.fillStyle = "#ffffff"; x.fillRect(8, 0, 12, h); }), 0.02, 1.9, 0.822)); ESPEJO.add(caja(0.03, 0.2, 0.03, M.navy, 0.02, 2.03, 0.78, 0.01));
  fusionar(CAB, [VOLANTE, ESPEJO]);
  // afuera: vereda y locales a -x (la pared mira a +x), calzada
  const Y = -0.95; const ca = mesh(new THREE.PlaneGeometry(60, 80), M.asfalto, 20, Y - 0.14, 0); ca.rotation.x = -Math.PI / 2; ca.castShadow = false; CAB.add(ca);
  const ve = mesh(new THREE.PlaneGeometry(3.4, 80), mat(0xd6d2c4, 0.9), -3.6, Y, 0); ve.rotation.x = -Math.PI / 2; ve.castShadow = false; CAB.add(ve);
  for (let r = -1; r < 3; r++) ["g", "s", "w"].forEach((k, i) => { const q = CLON[k].clone(); q.rotation.y = Math.PI / 2; q.position.set(-4.7, Y, -(r * 3 + i) * 6.7); FILA.add(q); });
  CAB.add(FILA);
  for (const [k, z] of [["g", 0], ["s", -6.7], ["w", 6.7], ["g", -13.4]]) { const q = CLON[k].clone(); q.rotation.y = Math.PI / 2; q.position.set(-4.7, Y, z); PARADO.add(q); } CAB.add(PARADO);
  for (const G of [FILA, PARADO]) { G.traverse((o) => { if (o.isMesh) o.castShadow = false; }); }
}
// ---- (r1) EL CINTURÓN DE LA CAJA: una cinta ancha y plana (crema con filo navy) que sigue la caja; y suelto, que cuelga blando. Coordenadas de la cabina ----
const PUESTO = { x: -0.52, y: 0.485, z: 0.03, giro: 0.72 };   // la cajita en el asiento del acompañante
const W_C = 0.088, cintaT = lienzo(64, 64, (x, w, h) => { x.fillStyle = "#f4f1e2"; x.fillRect(0, 0, w, h); x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, 7); x.fillRect(0, h - 7, w, 7); });
const cintoM = new THREE.MeshStandardMaterial({ map: cintaT, roughness: 0.7, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: cintaT, emissiveIntensity: 0.12 });
// puntos [V3, normal]: la cinta mira hacia la normal en cada punto
function cintaPlana(g, P, w = W_C, suave = false) {
  let Q = P; if (suave) { const c = new THREE.CatmullRomCurve3(P.map((p) => p[0])), n = new THREE.CatmullRomCurve3(P.map((p) => p[1])); Q = Array.from({ length: 49 }, (_, i) => [c.getPoint(i / 48), n.getPoint(i / 48)]); }
  const pos = [], uv = [], idx = []; Q.forEach(([p, n], i) => { const t = Q[Math.min(Q.length - 1, i + 1)][0].clone().sub(Q[Math.max(0, i - 1)][0]).normalize(), l = new THREE.Vector3().crossVectors(n, t).normalize().multiplyScalar(w / 2); for (const s of [-1, 1]) { const v = p.clone().addScaledVector(l, s); pos.push(v.x, v.y, v.z); uv.push(0.5, s > 0 ? 1 : 0); } if (i < Q.length - 1) { const e = i * 2; idx.push(e, e + 1, e + 2, e + 1, e + 3, e + 2); } });
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); G.setIndex(idx); G.computeVertexNormals(); g.add(mesh(G, cintoM));
}
const EJE = V3(0, 1, 0), cajaL = (x, y, z) => V3(x, y, z).applyAxisAngle(EJE, PUESTO.giro).add(V3(PUESTO.x, PUESTO.y, PUESTO.z)), dirL = (x, y, z) => V3(x, y, z).applyAxisAngle(EJE, PUESTO.giro);
const CINTO_P = new THREE.Group(), CINTO_S = new THREE.Group(); CAB.add(CINTO_P, CINTO_S);
const ANCLA = V3(-1.06, 1.62, -0.6);
const hebilla = (g, p, q) => { const h = new THREE.Group(); h.position.copy(p); h.rotation.set(0, q, 0); h.add(caja(0.105, 0.085, 0.03, M.g, 0, 0, 0, 0.014)); h.add(caja(0.07, 0.026, 0.012, M.navy, 0, 0.012, 0.016, 0.004)); g.add(h); };
{
  const e = 0.007, hx = CB.x / 2, hz = CB.z / 2, Y = CB.y, f = dirL(0, 0, 1), d = dirL(1, 0, 0), up = V3(0, 1, 0);
  // cruzado (r2): del parante al canto de la caja, y dobla en cada canto sin quebrarse (el ancho va SOBRE el canto): tapa → frente → costado
  { const w = W_C / 2, x0 = -0.12, yD = Y - 0.108, n = d.clone().multiplyScalar(-1), B = cajaL(x0, Y + 0.012, -hz * 0.75), tA = B.clone().sub(ANCLA).normalize(), lB = n.clone().addScaledVector(tA, -n.dot(tA)).normalize().multiplyScalar(w), lC = new THREE.Vector3().crossVectors(V3(1.9, 0.5, 2.0), tA).normalize().multiplyScalar(w), R = []; if (lC.dot(lB) < 0) lC.negate();
    for (let i = 0; i < 24; i++) { const l = lC.clone().lerp(lB, eio(i / 24)).normalize().multiplyScalar(w); R.push([ANCLA.clone().lerp(B, i / 24), l]); }
    const L = (z, k) => [cajaL(x0, Y + e, z), n.clone().multiplyScalar(k)], b = 0.05; R.push([B, lB], L(-hz * 0.45, w), L(hz * 0.35, w), L(hz * 0.7, 0.056), L(hz + e, 0.09), [cajaL(hx + e, yD, hz + e), V3(0, -b, 0)], [cajaL(hx + e, yD - 0.1, -hz), V3(0, -b, 0)], [cajaL(hx + 0.01, yD - 0.12, -hz - 0.06), V3(0, -b, 0)]);
    const pos = [], uv = [], idx = []; R.forEach(([p, l], i) => { for (const s of [-1, 1]) { pos.push(p.x + s * l.x, p.y + s * l.y, p.z + s * l.z); uv.push(0.5, s > 0 ? 1 : 0); } if (i < R.length - 1) { const q = i * 2; idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } });
    let G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); G.setIndex(idx); G = G.toNonIndexed(); G.computeVertexNormals(); CINTO_P.add(mesh(G, cintoM)); }
  // el de la falda: abajo de todo, con la hebilla
  cintaPlana(CINTO_P, [[cajaL(-hx - e, 0.045, -hz), dirL(-1, 0, 0)], [cajaL(-hx - e, 0.045, hz - 0.012), dirL(-1, 0, 0)], [cajaL(-hx + 0.012, 0.045, hz + e), f], [cajaL(hx - 0.012, 0.045, hz + e), f], [cajaL(hx + e, 0.045, hz - 0.012), d], [cajaL(hx + e, 0.045, -hz), d]], 0.074);
  hebilla(CINTO_P, cajaL(hx * 0.62, 0.042, hz + 0.02), PUESTO.giro);
  // suelto: cae blando del parante, hace una panza y descansa sobre el asiento
  cintaPlana(CINTO_S, [[ANCLA, V3(0.5, 0.1, 0.85)], [V3(-1.03, 1.3, -0.5), V3(0.55, 0.1, 0.83)], [V3(-0.99, 0.98, -0.4), V3(0.6, 0.1, 0.8)], [V3(-0.93, 0.7, -0.24), V3(0.6, 0.35, 0.72)], [V3(-0.82, 0.535, -0.04), V3(0.35, 0.9, 0.3)], [V3(-0.68, 0.505, 0.1), V3(0.05, 1, 0.05)], [V3(-0.52, 0.515, 0.08), V3(-0.1, 1, 0)], [V3(-0.42, 0.5, -0.02), V3(0, 1, 0)]], W_C, true);
  { const l = caja(0.08, 0.014, 0.1, M.acero, -0.4, 0.504, -0.04, 0.006); l.rotation.y = -0.785; CINTO_S.add(l); }
  { const h = new THREE.Group(); CINTO_S.add(h); h.position.set(-0.27, 0.5, 0.12); h.rotation.set(-0.9, 0.5, 0); h.add(caja(0.1, 0.1, 0.035, M.g, 0, 0, 0, 0.012)); h.add(caja(0.06, 0.022, 0.012, M.navy, 0, 0.012, 0.019, 0.004)); }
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
  // la ventana a la playa de carga, con el cielo de la tarde
  { const vt = lienzo(800, 480, (x, w, h) => { const d = x.createLinearGradient(0, 0, 0, h); d.addColorStop(0, "#9fc0dc"); d.addColorStop(1, "#f3cf9c"); x.fillStyle = d; x.fillRect(0, 0, w, h); x.fillStyle = "#3c5680"; x.fillRect(0, h - 130, w, 130); x.fillStyle = "#5ce611"; x.fillRect(0, h - 130, w, 12); });
    OFI.add(caja(1.92, 1.2, 0.08, M.navy3, 0, 2.42, PZ + 0.03, 0.02)); const v = plano(1.78, 1.06, vt, 0, 2.42, PZ + 0.075, true); v.receiveShadow = false; OFI.add(v); OFI.add(cajaS(0.05, 1.08, 0.03, M.navy3, 0, 2.42, PZ + 0.09)); }
  fusionar(OFI);
  MONITOR = new THREE.Group(); MONITOR.position.set(-1.35, 0.785, PZ + 0.6); MONITOR.rotation.y = 0.2; OFI.add(MONITOR); MONITOR.add(caja(0.3, 0.02, 0.22, M.navy, 0, 0.01, 0)); MONITOR.add(caja(0.08, 0.2, 0.05, M.navy, 0, 0.1, -0.03)); MONITOR.add(caja(1.02, 0.78, 0.05, M.navy, 0, 0.55, 0, 0.02)); { const q = new THREE.Mesh(new THREE.PlaneGeometry(0.96, 0.72), new THREE.MeshBasicMaterial({ map: pantMon, toneMapped: false })); q.position.set(0, 0.55, 0.027); MONITOR.add(q); }
}

