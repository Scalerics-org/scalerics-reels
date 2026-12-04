
// =====================================================================================================
// LOS PERSONAJES: Mauro y Graciela (de gym-baja / gym-cupo), Flor y Vera (nuevas), tres alumnos de relleno en lo de Vera
// =====================================================================================================
const mauro = crearPersonaje({ ...ELENCO.mauro, peinado: "corto", cortoMechas: true, franja: null, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
{ const f = mesh(new THREE.TorusGeometry(0.222, 0.011, 6, 40, Math.PI * 0.9), mat(MARCA.g, 0.5), 0, 0.33, 0); f.rotation.set(Math.PI / 2, 0, Math.PI * 0.05); f.scale.set(1, 0.875, 2.6); f.castShadow = false; mauro.cuerpo.add(f); }
const graciela = crearPersonaje({ ...ELENCO.clienta, lentes: null, camisa: MARCA.cr, cuello: MARCA.cr2, cuelloFino: true, cuelloBotones: false, pollera: null, pantalon: MARCA.navy, zapatos: MARCA.cr, aros: null, dedos: true, parpadeoCada: 999 });
const flor = crearPersonaje({ ...ELENCO.flor, dedos: true, parpadeoCada: 999 });
const florO = crearPersonaje({ ...ELENCO.florOfi, dedos: true, parpadeoCada: 999 });
const vera = crearPersonaje({ ...ELENCO.vera, dedos: true, parpadeoCada: 999 });
const alu = [crearPersonaje({ ...ELENCO.majo, parpadeoCada: 999 }), crearPersonaje({ ...ELENCO.joaco, parpadeoCada: 999 }), crearPersonaje({ ...ELENCO.sole, parpadeoCada: 999 })];
const TODOS = [mauro, graciela, flor, florO, vera, ...alu];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// "VERA" chico en crema en el pecho de la musculosa
{ const t = lienzo(256, 96, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.font = F(900, 70); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("VERA", w / 2, h / 2 + 4); });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.045), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.8 })); p.position.set(0, 0.42, 0.245); p.rotation.x = -0.12; vera.cuerpo.add(p); }
// las toallas: la de Mauro crema lisa al cuello; la de Graciela verde (de gym-baja)
function crearCinta(pts, ancho, { dir = null, n = 44, m = 7, onda = 0.01, franjas = [0.1, 0.9], color = MARCA.g, rayaC = 0xf3f1e8, flecos = true } = {}) {
  const cu = new THREE.CatmullRomCurve3(pts.map((p) => V3(...p)));
  const pos = [], col = [], idx = [], cG = new THREE.Color(color), cC = new THREE.Color(rayaC);
  for (let i = 0; i <= n; i++) {
    const u = i / n, P = cu.getPoint(u), Tg = cu.getTangent(u);
    let W; if (dir) W = V3(...dir).normalize(); else { const N = V3(P.x, 0, P.z).normalize(); W = Tg.clone().cross(N).normalize(); }
    const Nn = Tg.clone().cross(W).normalize();
    const raya = franjas.some((f) => Math.abs(u - f) < 0.025);
    for (let j = 0; j <= m; j++) { const v = j / m - 0.5, q = P.clone().addScaledVector(W, v * ancho).addScaledVector(Nn, onda * Math.sin(v * Math.PI * 3 + u * 9)); pos.push(q.x, q.y, q.z); const c = raya ? cC : cG; col.push(c.r, c.g, c.b); }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); geo.setIndex(idx); geo.computeVertexNormals();
  const g = new THREE.Group(); const tela = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide })); tela.castShadow = true; g.add(tela);
  const fm = mat(rayaC, 0.9);
  if (flecos) for (const u of [0, 1]) { const P = cu.getPoint(u), Tg = cu.getTangent(u).multiplyScalar(u ? 1 : -1); const W = dir ? V3(...dir).normalize() : Tg.clone().cross(V3(P.x, 0, P.z).normalize()).normalize();
    for (let j = 0; j < 6; j++) { const f = mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.03, 4), fm); f.position.copy(P).addScaledVector(W, (j / 5 - 0.5) * ancho * 0.9).addScaledVector(Tg, 0.014); f.quaternion.setFromUnitVectors(V3(0, 1, 0), Tg); g.add(f); } }
  return g;
}
const crearToallaCuello = (k = 1, o = {}) => { const g = crearCinta([[0.1, 0.26, 0.225], [0.11, 0.4, 0.2], [0.135, 0.51, 0.06], [0.07, 0.56, -0.1], [-0.07, 0.56, -0.1], [-0.135, 0.51, 0.06], [-0.11, 0.4, 0.2], [-0.095, 0.29, 0.225]], 0.11, { onda: 0.006, franjas: [0.12, 0.88], ...o }); g.scale.setScalar(k); return g; };
mauro.cuerpo.add(crearToallaCuello(1.0, { color: 0xf3f1e8, rayaC: 0xf3f1e8, franjas: [], flecos: false }));
graciela.cuerpo.add(crearToallaCuello(1.05));
{ const v = mesh(new THREE.TorusGeometry(0.29, 0.03, 10, 40), mat(MARCA.g, 0.8), 0, 0.33, -0.015); v.rotation.x = Math.PI / 2 - 0.42; v.scale.set(1.04, 1.06, 0.62); v.castShadow = false; graciela.cabeza.add(v); }
// el rubor del esfuerzo de Flor (en las dos pruebas): dos manchas más fuertes sobre las mejillas
const RUBOR = [];
{ const rm = new THREE.MeshStandardMaterial({ color: 0xd9665e, roughness: 0.8, transparent: true, opacity: 0.45, depthWrite: false });
  for (const s of [-1, 1]) { const r = mesh(new THREE.SphereGeometry(1, 16, 10), rm, s * 0.16, 0.2, 0.255); r.scale.set(0.055, 0.035, 0.02); r.lookAt(r.position.clone().multiplyScalar(3)); r.scale.set(0.055, 0.035, 0.02); r.castShadow = false; flor.cabeza.add(r); RUBOR.push(r); } }
