// =====================================================================================================
// LOS PERSONAJES: Rubén (ELENCO.ruben), Nico (ELENCO.empleado), Chela (ELENCO.chela, nueva) y Héctor (ELENCO.hector, campera crema)
// =====================================================================================================
const ruben = crearPersonaje({ ...ELENCO.ruben, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeosExtra: [1.2, r2(T.c3 + 0.6), r2(P2 + 0.7), r2(T.q2d + 1.2)] });
const nico = crearPersonaje({ ...ELENCO.empleado, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeosExtra: [1.7, r2(T.n6 + 1.25)] });
const chela = crearPersonaje({ ...ELENCO.chela, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeosExtra: [r2(T.r2 + 0.7), r2(T.q1j - 0.5)] });
const hector = crearPersonaje({ ...ELENCO.hector, cuello: null, lentesCerca: 1.05, campera: { color: C.cr, cuello: C.cr2, cierre: C.cr3, abierta: true }, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeosExtra: [] });
// Chela: ondas blancas en la línea del pelo, lentes redondos crema con filo navy, patitas de gallo y las líneas de la sonrisa
{
  const R0 = 0.3, CC0 = R0 * 0.92, pm = mat(0xf4f2ec, 0.8), pm2 = mat(0xe2dfd6, 0.85), bola = new THREE.SphereGeometry(1, 16, 12);
  const sup = (a, e, k = 1) => V3(R0 * k * Math.sin(a) * Math.cos(e), CC0 + R0 * 0.97 * k * Math.sin(e), R0 * 0.95 * k * Math.cos(a) * Math.cos(e));
  semilla = 33;
  for (let i = 0; i < 15; i++) { const u = (i / 14) * 2 - 1, a = u * 1.5, e = 0.86 - 0.62 * Math.pow(Math.abs(u), 2.2); const p = sup(a, e, 1.0), m = mesh(bola, i % 3 ? pm : pm2, p.x, p.y, p.z); m.scale.set(0.055, 0.04, 0.042); m.lookAt(p.clone().multiplyScalar(2)); m.rotation.z += -u * 0.7; chela.cabeza.add(m); }
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const p = sup(s * (1.42 + k * 0.18), 0.14 - k * 0.06, 1.0), m = mesh(bola, k % 2 ? pm2 : pm, p.x, p.y, p.z); m.scale.set(0.035, 0.05, 0.04); chela.cabeza.add(m); }
  // (r1) el casquete cerrado contra la nuca y los costados: dos filas de ondas siguen su borde (de perfil no queda un casco con punta)
  for (const [n, k0, dy, sz] of [[19, 1.0, 0.0, 0.052], [15, 0.99, -0.1, 0.042]]) for (let i = 0; i < n; i++) { const a = 1.42 + (i / (n - 1)) * (Math.PI * 2 - 2.84), e = 0.1 + 0.43 * Math.min(0, Math.cos(a)) + dy * Math.sin((i / (n - 1)) * Math.PI); const p = sup(a, e, k0), m = mesh(bola, (i + n) % 3 ? pm : pm2, p.x, p.y, p.z); m.scale.set(sz * 1.1, sz * 0.95, sz * 0.75); m.lookAt(V3(p.x * 2, p.y, p.z * 2)); chela.cabeza.add(m); }
  // (r1) la nariz más chica y un poco más abajo; los lentes adelante: los dos aros completos y el puente apoyado en la nariz
  const nz = chela.cabeza.children.find((o) => o.isMesh && Math.abs(o.scale.x - ELENCO.chela.nariz) < 1e-6 && Math.abs(o.position.x) < 1e-6); if (nz) nz.position.copy(sup(0, -0.15, 1.0));
  const aroN = new THREE.TorusGeometry(0.087, 0.0115, 12, 40), aroC = new THREE.TorusGeometry(0.087, 0.0088, 12, 40), nm = mat(C.navy3, 0.35), cm = mat(C.cr, 0.3);
  chela.lentesM = []; const KL = 1.17;
  for (const s of [-1, 1]) { const g = new THREE.Group(), p = sup(s * 0.35, 0.075, KL); g.position.copy(p); g.lookAt(sup(s * 0.14, 0.05, 3)); g.add(mesh(aroN, nm), mesh(aroC, cm, 0, 0, 0.0055)); chela.cabeza.add(g);
    const q = g.localToWorld ? (g.updateMatrix(), V3(s * 0.087, 0.012, 0).applyMatrix4(g.matrix)) : p; const pts = [q, sup(s * 0.98, 0.1, 1.12), sup(s * 1.42, 0.07, 1.04)]; const pat = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.0075, 6), nm); chela.cabeza.add(pat); chela.lentesM.push({ s, g, pat }); }
  { const G0 = chela.lentesM[0].g, G1 = chela.lentesM[1].g; G0.updateMatrix(); G1.updateMatrix(); const a = V3(0.084, 0.018, 0).applyMatrix4(G0.matrix), b = V3(-0.084, 0.018, 0).applyMatrix4(G1.matrix), m = a.clone().lerp(b, 0.5).add(V3(0, 0.012, 0.004)); chela.cabeza.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a, m, b]), 12, 0.0095, 8), nm)); }
  // dos arcos finos en la comisura (la sonrisa de siempre)
  for (const s of [-1, 1]) { const q = [sup(s * 0.33, -0.235, 1.0), sup(s * 0.385, -0.31, 1.001), sup(s * 0.36, -0.385, 0.999)]; chela.cabeza.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(q), 12, 0.0032, 5), mat(0xdba489, 0.75))); }
  const oj = chela.ojoLejano; chela.ojoLejano = (cam) => { oj(cam); const h = chela.cabeza.getWorldPosition(V3(0, 0, 0)), f = V3(0, 0, 1).transformDirection(chela.cabeza.matrixWorld), c = cam.clone().sub(h); f.y = c.y = 0; const x = V3(1, 0, 0).transformDirection(chela.cabeza.matrixWorld), ang = f.angleTo(c), lado = Math.sign(x.dot(c)) || 1; for (const L of chela.lentesM) { L.g.visible = !(ang > 0.75 && L.s !== lado); L.pat.visible = !(ang > 0.55 && L.s !== lado); } };
}
