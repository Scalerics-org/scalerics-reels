// =====================================================================================================
// LOS PERSONAJES: Rubén (ELENCO.ruben), Nico (ELENCO.empleado), Chela (ELENCO.chela, nueva) y Héctor (ELENCO.hector, campera crema)
// =====================================================================================================
const ruben = crearPersonaje({ ...ELENCO.ruben, dedos: true, parpadeoCada: 999, parpadeosExtra: [1.2, r2(T.c3 + 0.6), r2(T.p2c - 0.02), r2(P2 + 1.3), r2(T.q2d + 1.2)] });
const nico = crearPersonaje({ ...ELENCO.empleado, dedos: true, parpadeoCada: 999, parpadeosExtra: [1.7, r2(T.r4 + 1.0), r2(T.s13 + 0.4)] });
const chela = crearPersonaje({ ...ELENCO.chela, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.r2 + 0.7), r2(T.p2c + 0.02), r2(T.p4b + 0.1)] });
const hector = crearPersonaje({ ...ELENCO.hector, cuello: null, lentesCerca: 1.05, campera: { color: C.cr, cuello: C.cr2, cierre: C.cr3, abierta: true }, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
// Chela: ondas blancas en la línea del pelo, lentes redondos crema con filo navy, patitas de gallo y las líneas de la sonrisa
{
  const R0 = 0.3, CC0 = R0 * 0.92, pm = mat(0xf4f2ec, 0.8), pm2 = mat(0xe2dfd6, 0.85), bola = new THREE.SphereGeometry(1, 16, 12);
  const sup = (a, e, k = 1) => V3(R0 * k * Math.sin(a) * Math.cos(e), CC0 + R0 * 0.97 * k * Math.sin(e), R0 * 0.95 * k * Math.cos(a) * Math.cos(e));
  semilla = 33;
  for (let i = 0; i < 15; i++) { const u = (i / 14) * 2 - 1, a = u * 1.5, e = 0.86 - 0.62 * Math.pow(Math.abs(u), 2.2); const p = sup(a, e, 1.0), m = mesh(bola, i % 3 ? pm : pm2, p.x, p.y, p.z); m.scale.set(0.055, 0.04, 0.042); m.lookAt(p.clone().multiplyScalar(2)); m.rotation.z += -u * 0.7; chela.cabeza.add(m); }
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const p = sup(s * (1.42 + k * 0.18), 0.14 - k * 0.06, 1.0), m = mesh(bola, k % 2 ? pm2 : pm, p.x, p.y, p.z); m.scale.set(0.035, 0.05, 0.04); chela.cabeza.add(m); }
  const aroN = new THREE.TorusGeometry(0.094, 0.0125, 10, 32), aroC = new THREE.TorusGeometry(0.094, 0.0095, 10, 32), nm = mat(C.navy3, 0.35), cm = mat(C.cr, 0.3);
  chela.lentesM = [];
  for (const s of [-1, 1]) { const g = new THREE.Group(), p = sup(s * 0.345, 0.05, 1.1); g.position.copy(p); g.lookAt(sup(s * 0.2, 0.03, 3)); const a = mesh(aroN, nm), b = mesh(aroC, cm, 0, 0, 0.006); g.add(a, b); chela.cabeza.add(g);
    const pts = [sup(s * 0.66, 0.08, 1.1), sup(s * 1.05, 0.09, 1.09), sup(s * 1.45, 0.06, 1.03)]; const pat = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 14, 0.0085, 6), nm); chela.cabeza.add(pat); chela.lentesM.push({ s, g, pat }); }
  { const pts = [sup(-0.055, 0.075, 1.12), sup(0, 0.1, 1.13), sup(0.055, 0.075, 1.12)]; chela.cabeza.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 10, 0.01, 6), nm)); }
  const am = mat(0xd39a7c, 0.7);
  for (const s of [-1, 1]) {
    const q = [sup(s * 0.27, -0.2, 1.003), sup(s * 0.36, -0.3, 1.004), sup(s * 0.37, -0.42, 1.0)]; chela.cabeza.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(q), 10, 0.0045, 5), am));
  }
  const oj = chela.ojoLejano; chela.ojoLejano = (cam) => { oj(cam); const h = chela.cabeza.getWorldPosition(V3(0, 0, 0)), f = V3(0, 0, 1).transformDirection(chela.cabeza.matrixWorld), c = cam.clone().sub(h); f.y = c.y = 0; const x = V3(1, 0, 0).transformDirection(chela.cabeza.matrixWorld), ang = f.angleTo(c), lado = Math.sign(x.dot(c)) || 1; for (const L of chela.lentesM) { L.g.visible = !(ang > 0.75 && L.s !== lado); L.pat.visible = !(ang > 0.55 && L.s !== lado); } };
}
