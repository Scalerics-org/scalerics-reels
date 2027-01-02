// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const R0 = 0.3, CC0 = R0 * 0.92;
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.12, parpadeosExtra: cfg.parp ?? [] });
const gustavo = mkP({ nombre: "Gustavo", piel: PIEL.media, pelo: 0x3a3330, peinado: "texturado", texturaAlto: 0.35, cejasColor: 0x2e2724, cejaGruesa: true,
  barba: 0x3a3330, barbaLarga: 0.35, barbaOpacidad: 0.35, barbaBigote: false, mejillasBajas: true,
  camisa: MARCA.cr, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false, cuelloAlto: 0.04, chaleco: { color: MARCA.navy2, botones: MARCA.g },
  nucaSuave: true, torsoSuave: true, pantalon: 0x3a3f4a, zapatos: 0x3b2a20, panza: 1.08, nariz: 0.062, mejillas: 0xd08a72, alto: 1.03, parp: [T.p2 + 1.0, T.p3 + 2.35, T.q4 + 1.0, T.q4h + 0.95, T.c + 1.7] });
// Susana, mojada de la cabeza a los pies: pelo aplastado y oscuro, campera navy claro brillosa
const S_PELO = 0x8b8984, S_CAMP = 0x3d5a8c, S_CAMP2 = 0x2f4770;
const susana = mkP({ nombre: "Susana", piel: PIEL.clara, pelo: S_PELO, peinado: "texturado", texturaAlto: 0.3, cejasColor: 0x7d776e, cejaFina: true,
  pestanas: 0x2a2424, cuelloFino: true, torsoSuave: true, camisa: 0xcfcdc0, mangas: "largas", cuello: 0xcfcdc0, cuelloBotones: false, cuelloAlto: 0.05,
  campera: { color: S_CAMP, cuello: S_CAMP2, cierre: S_CAMP2, abierta: true },
  pantalon: MARCA.navy, zapatos: 0x3b2a20, panza: 1.04, nariz: 0.05, mejillas: 0xe8968a, labios: 0xa8555a, aros: MARCA.navy2, alto: 0.95 });
const sobreC = (m, azi, el, k) => { const r = R0 * k; m.position.set(Math.sin(azi) * Math.cos(el) * r, CC0 + Math.sin(el) * r, Math.cos(azi) * Math.cos(el) * r); m.lookAt(m.position.clone().multiplyScalar(2).setY(m.position.y + Math.sin(el) * 0.3)); };
{
  const pm = mat(S_PELO, 0.22);
  for (let i = 0; i < 14; i++) { const azi = Math.PI * 0.45 + (i / 13) * Math.PI * 1.1, el = 0.0 + (i % 2) * 0.22; const m = mesh(new THREE.SphereGeometry(1, 14, 10), pm); m.scale.set(0.1, 0.13, 0.026); sobreC(m, azi, el, 1.0); susana.cabeza.add(m); }
  for (let i = 0; i < 11; i++) { const azi = -1.15 + (i / 10) * 2.3, el = 0.55 + (i % 2) * 0.07; const m = mesh(new THREE.SphereGeometry(1, 14, 10), pm); m.scale.set(0.085, 0.06, 0.022); sobreC(m, azi, el, 1.015); susana.cabeza.add(m); }
  // mechones pegados: bajan por la frente y los costados, terminan en punta
  for (const [a, e0, e1, r] of [[-0.62, 0.62, 0.3, 0.02], [-0.2, 0.66, 0.4, 0.017], [0.3, 0.66, 0.36, 0.019], [0.72, 0.6, 0.24, 0.02], [-1.12, 0.5, -0.42, 0.027], [1.12, 0.5, -0.42, 0.027], [-1.34, 0.4, -0.5, 0.026], [1.34, 0.4, -0.5, 0.026]]) {
    const N = 10, pts = []; for (let i = 0; i <= N; i++) { const u = i / N, el = lerp(e0, e1, u), az_ = a + 0.05 * Math.sin(u * 5 + a * 3); pts.push(V3(Math.sin(az_) * Math.cos(el) * R0 * 1.02, CC0 + Math.sin(el) * R0, Math.cos(az_) * Math.cos(el) * R0 * 0.975)); }
    const c = new THREE.CatmullRomCurve3(pts), g = new THREE.TubeGeometry(c, 20, r, 8), p = g.attributes.position; for (let i = 0; i <= 20; i++) { const q = c.getPointAt(i / 20), k = i > 11 ? 1 - ((i - 11) / 9) * 0.86 : 1; for (let j = 0; j <= 8; j++) { const n = i * 9 + j; p.setXYZ(n, lerp(q.x, p.getX(n), k), lerp(q.y, p.getY(n), k), lerp(q.z, p.getZ(n), k * 0.9)); } } g.computeVertexNormals(); susana.cabeza.add(mesh(g, pm)); }
  susana.cabeza.traverse((o) => { if (o.isMesh && o.material?.color?.getHex() === S_PELO) { o.material.roughness = 0.22; } });
  susana.cuerpo.traverse((o) => { if (o.isMesh && [S_CAMP, S_CAMP2, 0xcfcdc0].includes(o.material?.color?.getHex?.())) o.material.roughness = 0.24; });
  susana.cuerpo.traverse((o) => { if (o.isMesh && o.geometry.type === "TubeGeometry" && Math.abs(o.geometry.parameters.radius - 0.017) < 1e-4) o.visible = false; });
  susana.cuerpo.traverse((o) => { if (o.isMesh && o.geometry.type === "LatheGeometry") o.parent.scale.set(1.035, 1, 1.05); });
}
// Walter (el de ferreteria-la-medida: campera crema, sin corbata)
const walter = mkP({ ...ELENCO.walter, ojeras: null, mejillasBajas: true, nucaSuave: true, corbata: null, parp: [T.p2w + 1.32, T.p4 + 0.78, T.q1 + 0.25, T.q4 + 1.9, T.q4f + 1.25] });
const TODOS = [walter, gustavo, susana];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
for (const s of [-1, 1]) { const pts = [[0.482, 0.166], [0.42, 0.232], [0.3, 0.262], [0.2, 0.275], [0.1, 0.272], [0.02, 0.249], [-0.045, 0.236]].map(([y, r]) => V3(s * Math.sin(0.345) * r, y, Math.cos(0.345) * r * 0.865)); gustavo.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.017, 10), M.navy2)); }   // la solapa del chaleco: borde limpio
for (const per of [gustavo, susana]) per.cuerpo.traverse((o) => { if (!o.isMesh || o.geometry.type !== "LatheGeometry" || o === per.cuerpo.children[0]) return; const p = o.geometry.attributes.position; for (let k = 0; k < p.count; k++) { const y = p.getY(k); if (y > 0.4) { const q = 1 + 0.16 * Math.min(1, (y - 0.4) / 0.05); p.setX(k, p.getX(k) * q); p.setZ(k, p.getZ(k) * q); } } p.needsUpdate = true; o.geometry.computeVertexNormals(); });
gustavo.cuerpo.children.slice().forEach((o) => {
  const g = o.geometry, P_ = g?.parameters; if (!o.isMesh || !P_) return;
  if (g.type === "LatheGeometry" && P_.phiStart > 0.1) { const pts = [[0.232, -0.045], [0.245, 0.02], [0.268, 0.1], [0.271, 0.2], [0.258, 0.3], [0.244, 0.37], [0.226, 0.42], [0.188, 0.462], [0.158, 0.482]].map(([r, y]) => new THREE.Vector2(r, y)); o.geometry = new THREE.LatheGeometry(new THREE.SplineCurve(pts).getPoints(48), 96, P_.phiStart, P_.phiLength); const r = 0.232, c = []; for (let i = 0; i <= 60; i++) { const a = P_.phiStart + (P_.phiLength * i) / 60; c.push(V3(Math.sin(a) * r, -0.045, Math.cos(a) * r * 0.86)); } gustavo.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c), 90, 0.011, 8), M.navy2)); }
  if (g.type === "TubeGeometry" && Math.abs(P_.radius - 0.014) < 1e-4) o.visible = false;
  if (g.type === "TorusGeometry" && P_.arc < 6 && P_.arc > 5) o.visible = false;
  if (g.type === "TorusGeometry" && Math.abs(P_.radius - 0.075) < 1e-4) { o.geometry = new THREE.TorusGeometry(0.082, 0.016, 12, 36); o.position.x = Math.sign(o.position.x) * 0.2; o.position.y = 0.395; }
});
susana.cuerpo.traverse((o) => { if (o.isMesh && o.geometry.type === "CylinderGeometry" && Math.abs(o.geometry.parameters.radiusTop - 0.13) < 1e-4) { o.scale.x *= 1.16; o.scale.z *= 1.2; o.position.y -= 0.008; } });
for (const s of [-1, 1]) { const pts = [[0.505, 0.143], [0.47, 0.172], [0.43, 0.216], [0.36, 0.243], [0.28, 0.262], [0.18, 0.278], [0.08, 0.274], [-0.03, 0.232]].map(([y, r]) => V3(s * Math.sin(0.41) * r, y, Math.cos(0.41) * r * 0.9)), sm = mat(S_CAMP2, 0.24); susana.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.031, 14), sm)); susana.cuerpo.add(mesh(new THREE.SphereGeometry(0.031, 16, 12), sm, pts[0].x, pts[0].y, pts[0].z)); }
gustavo.cabeza.traverse((o) => { if (o.isMesh && Math.abs((o.geometry.parameters?.width ?? 0) - 0.14) < 1e-4) o.position.z += 0.012; });
{
  const c = walter.campera; c.children[1].scale.multiply(V3(1.1, 0.8, 1.16)); c.children[1].position.y = 0.492; c.children[2].scale.multiplyScalar(1.045); c.children[2].position.y = -0.03; c.children[2].visible = false;
  walter.cuerpo.children.forEach((o) => { if (o.isMesh && o.geometry.type === "TorusGeometry" && Math.abs(o.position.y - 0.5) < 0.01) { o.scale.multiplyScalar(0.86); o.position.y = 0.515; } });
}
// ---- EL POLVO DE LADRILLO PEGADO A WALTER: nivel 1 (P1 a P4), nivel 2 (Q2, también en la cara), 0 (limpio) ----
const LAD = [0xb9532f, 0xcc6b45, 0xdc8a66].map((c) => mat(c, 0.95));
const MUGRE = { h1: [], h2: [] }; const PELO_W = []; const PELO_LIMPIO = new THREE.Color(PELO.castaño), PELO_LAD = new THREE.Color(0xa8644a);
walter.cabeza.traverse((o) => { if (o.isMesh && o.material?.color?.getHex?.() === PELO.castaño) { if (!PELO_W.includes(o.material)) PELO_W.push(o.material); } });
{
  const disco = new THREE.SphereGeometry(1, 8, 6), grano = new THREE.DodecahedronGeometry(1);
  const grupo = (padre, niv) => { const g = new THREE.Group(); padre.add(g); MUGRE[niv].push(g); return g; };
  const gauss = () => (az() + az() + az() - 1.5) * 0.8;      // más junto al medio, suelto en los bordes: se lee polvo y no lunares
  // el pelo: una película de motitas chatas y algunos granitos
  const cab = (n, niv, sem) => { semilla = sem; const G_ = grupo(walter.cabeza, niv); for (let i = 0; i < n; i++) { const a = (az() - 0.5) * 4.6, el = 0.66 + az() * 0.85, g = az() < 0.22, m = mesh(g ? grano : disco, LAD[Math.floor(az() * 3)]); const r = g ? 0.005 + az() * 0.006 : 0.005 + Math.pow(az(), 2) * 0.017; m.position.set(Math.sin(a) * Math.cos(el) * R0 * 1.05, CC0 + Math.sin(el) * R0 * 1.085 + 0.004, Math.cos(a) * Math.cos(el) * R0 * 1.05); m.lookAt(m.position.clone().multiplyScalar(3).setY(m.position.y + (m.position.y - CC0) * 2)); m.scale.set(r, r * (0.6 + az() * 0.4), g ? r : 0.006); G_.add(m); } fusionar(G_); };
  cab(210, "h1", 4021); cab(260, "h2", 977);
  const cuer = (lista, niv, sem) => { semilla = sem; const G_ = grupo(walter.cuerpo, niv); for (const [a, y, r, n] of lista) for (let k = 0; k < n; k++) { const A = a + gauss() * r * 5.5, Y = y + gauss() * r * 1.9; if (Math.abs(A) < 0.47) continue; const R = (Y > 0.36 ? lerp(0.241, 0.16, (Y - 0.36) / 0.11) : Y > 0.22 ? lerp(0.263, 0.241, (Y - 0.22) / 0.14) : 0.263) + 0.003, m = mesh(disco, LAD[Math.floor(az() * 3)]); const q = 0.0035 + Math.pow(az(), 2.2) * 0.013; m.position.set(Math.sin(A) * R, Y, Math.cos(A) * R * 0.87); m.lookAt(m.position.clone().multiplyScalar(3).setY(Y + (Y > 0.38 ? 0.5 : 0))); m.scale.set(q, q * (0.55 + az() * 0.5), 0.004); G_.add(m); } fusionar(G_); };
  cuer([[0.78, 0.3, 0.07, 46], [-0.72, 0.33, 0.065, 46], [0.95, 0.12, 0.05, 26], [-0.9, 0.14, 0.05, 26]], "h1", 611);
  cuer([[0.72, 0.22, 0.1, 70], [-0.72, 0.24, 0.1, 70], [0.8, 0.04, 0.07, 44], [-0.85, 0.05, 0.07, 44], [1.2, 0.3, 0.07, 40], [-1.2, 0.3, 0.07, 40]], "h2", 733);
  for (const [niv, n, sem] of [["h1", 62, 21], ["h2", 80, 37]]) { const G_ = grupo(walter.cuerpo, niv); for (const b of walter.brazos) { semilla = sem + b.s * 5; for (let k = 0; k < n; k++) { const m = mesh(disco, LAD[Math.floor(az() * 3)]), a = az() * 6.28, r = Math.sqrt(az()) * 0.062, q = 0.0035 + Math.pow(az(), 2) * 0.012; const d = V3(Math.cos(a) * r, 0.0, Math.sin(a) * r).add(V3(b.s * 0.008, 0, 0.014)); d.y = Math.sqrt(Math.max(0.0004, 0.0775 ** 2 - d.x * d.x - d.z * d.z)); m.position.copy(b.hombro).add(d); m.lookAt(b.hombro.clone().add(d.clone().multiplyScalar(3))); m.scale.set(q, q * 0.7, 0.005); G_.add(m); } } fusionar(G_); }
  // la cara (solo nivel 2): frente, mejillas y la punta de la nariz
  { semilla = 88; const G_ = grupo(walter.cabeza, "h2"); for (const [a, el, r, n] of [[0.3, 0.5, 0.05, 24], [-0.7, -0.14, 0.05, 30], [0.74, -0.26, 0.042, 22], [0.0, -0.06, 0.016, 12]]) for (let k = 0; k < n; k++) { const nar = Math.abs(a) < 0.1, A = a + gauss() * r * 4, E = el + gauss() * r * 3, q = 0.0035 + Math.pow(az(), 2) * 0.009, K = nar ? 1.19 : 1.004, m = mesh(disco, LAD[1 + (k % 2)]); m.position.set(Math.sin(A) * Math.cos(E) * R0 * K, CC0 + Math.sin(E) * R0 * 0.97, Math.cos(A) * Math.cos(E) * R0 * 0.95 * K); m.lookAt(m.position.x * 3, CC0 + (m.position.y - CC0) * 3, m.position.z * 3); m.scale.set(q, q * 0.75, 0.003); G_.add(m); } fusionar(G_); }
}
function ensuciar(n) { for (const m of MUGRE.h1) m.visible = n >= 1; for (const m of MUGRE.h2) m.visible = n >= 2; for (const m of PELO_W) m.color.copy(PELO_LIMPIO).lerp(PELO_LAD, n === 0 ? 0 : n === 1 ? 0.3 : 0.6); }
// el polvo que le quedó a Gustavo en la nariz (después de la nube)
const NARIZ_G = new THREE.Group(); gustavo.cabeza.add(NARIZ_G); { semilla = 19; for (let k = 0; k < 26; k++) { const a = (az() - 0.5) * 1.9, e = 0.05 + az() * 1.2, m = mesh(new THREE.SphereGeometry(1, 10, 8), LAD[1 + (k % 2)]), n = V3(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)), q = 0.003 + Math.pow(az(), 1.6) * 0.0075; m.position.set(0, CC0 - R0 * 0.0975, R0 * 0.945).addScaledVector(n, 0.0575); m.position.add(V3(0, 0, 0)); m.lookAt(m.position.clone().add(n)); m.scale.set(q, q * 0.8, 0.004); NARIZ_G.add(m); } for (let k = 0; k < 30; k++) { const a = (k % 2 ? 0.58 : -0.56) + (az() - 0.5) * 0.3, e = -0.16 + (az() - 0.5) * 0.18, q = 0.003 + az() * az() * 0.008; const m = mesh(new THREE.SphereGeometry(1, 10, 8), LAD[1]); m.position.set(Math.sin(a) * Math.cos(e) * R0 * 1.006, CC0 + Math.sin(e) * R0 * 0.975, Math.cos(a) * Math.cos(e) * R0 * 0.956); m.lookAt(m.position.x * 3, CC0 + (m.position.y - CC0) * 3, m.position.z * 3); m.scale.set(q, q * 0.8, 0.003); NARIZ_G.add(m); } }
// =====================================================================================================
// EL POLVO QUE CAE: granitos con gravedad (salen del pelo en cada sacudida, caen por los costados y quedan apoyados)
// más unos copitos blandos. Todo función pura de t; el azar tiene semilla y se sortea una sola vez.
// =====================================================================================================
const GRAV = 3.3, MESA = MOS.h;
function crearGranos(n, sem, rA, rB, dz = [-0.62, -0.12]) { // cuatro tandas: una por cada ida de la cabeza
  const L = [], g = [new THREE.DodecahedronGeometry(1), new THREE.IcosahedronGeometry(1), new THREE.OctahedronGeometry(1)]; semilla = sem;
  for (let i = 0; i < n; i++) { const tanda = i % 4, lado = tanda % 2 ? -1 : 1, q = az() < 0.82 ? lado : -lado, el = 0.3 + az() * 0.75; const m = mesh(g[i % 3], LAD[Math.floor(az() * 3)]); m.castShadow = false; m.visible = false; scene.add(m);
    L.push({ m, t0: tanda * 0.14 + 0.04 + az() * 0.1, o: [q * Math.cos(el) * R0 * (1.04 + az() * 0.06), Math.sin(el) * R0 * 1.1, -0.06 + az() * 0.2], v: [q * (0.1 + az() * 0.5), 0.3 + az() * 0.75, dz[0] + az() * (dz[1] - dz[0])], r: rA + Math.pow(az(), 1.6) * (rB - rA), w: [az() * 9 - 4.5, az() * 9 - 4.5], a: [az() * 0.7 + 0.65, az() * 0.5 + 0.75] }); }
  return L;
}
// caja = { x0, x1, z0, z1, y }: la tapa donde también se apoyan
function ponerGranos(L, t, t0, C_, caja_) {
  for (const p of L) { const d = t - t0 - p.t0; p.m.visible = d > 0; if (d <= 0) continue;
    const X0 = C_.x + p.o[0], Y0 = C_.y + p.o[1], Z0 = C_.z + p.o[2], cae = (Y) => (p.v[1] + Math.sqrt(p.v[1] ** 2 + 2 * GRAV * Math.max(0, Y0 - Y))) / GRAV;
    let T_ = 9, Yf = -9; const prueba = (Y, f) => { const q = cae(Y), x = X0 + p.v[0] * q, z = Z0 + p.v[2] * q; if (q < T_ && f(x, z)) { T_ = q; Yf = Y; } };
    if (caja_) prueba(caja_.y, (x, z) => x > caja_.x0 && x < caja_.x1 && z > caja_.z0 && z < caja_.z1); prueba(MESA, (x, z) => z < MOS.P / 2 - 0.02 && z > -MOS.P / 2);
    const q = Math.min(d, T_), s = Math.min(1, d / 0.05); p.m.position.set(X0 + p.v[0] * q, Y0 + p.v[1] * q - 0.5 * GRAV * q * q, Z0 + p.v[2] * q); if (d >= T_) p.m.position.y = Yf + p.r * 0.45; if (p.m.position.y < 0.01) p.m.visible = false;
    p.m.rotation.set(p.w[0] * q, p.w[1] * q, 0); p.m.scale.set(p.r * p.a[0] * s, p.r * s * (d >= T_ ? 0.7 : 1), p.r * p.a[1] * s); }
}
const GRANOS_1 = crearGranos(96, 777, 0.0065, 0.019), GRANOS_2 = crearGranos(150, 1313, 0.008, 0.021, [-0.75, 0.25]), GRANOS_3 = crearGranos(36, 555, 0.008, 0.019, [0.0, 0.4]);   // los del 3 vuelan hasta delante de Gustavo
// copitos blandos: sprites con borde difuso
// (r1) cada copito es un puñado de motitas con huecos, no un disco liso: tres dibujos
const COPO_T = [11, 23, 47].map((sem) => lienzo(256, 256, (x) => { x.clearRect(0, 0, 256, 256); semilla = sem; for (let i = 0; i < 300; i++) { const a = az() * 6.283, r = Math.pow(az(), 0.8) * (66 + 50 * Math.abs(Math.sin(a * 1.5 + sem))), q = 1 - r / 120; x.fillStyle = `rgba(255,255,255,${0.12 + 0.5 * az() * Math.max(0, q)})`; x.beginPath(); x.ellipse(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, 2 + az() * (4 + 11 * Math.max(0, q)), 2 + az() * (3 + 8 * Math.max(0, q)), az() * 3, 0, 7); x.fill(); } }));
function crearCopos(n, sem, col) { semilla = sem; const L = []; for (let i = 0; i < n; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: COPO_T[i % 3], rotation: az() * 6.283, color: col[i % col.length], transparent: true, opacity: 0, depthWrite: false })); s.visible = false; s.renderOrder = 6; scene.add(s); L.push({ s, a: az() * 6.283, e: az(), k: az(), q: az(), j: az() }); } return L; }
const COPOS_1 = crearCopos(18, 41, [0xb9532f, 0xc4643c]), NUBE = crearCopos(54, 97, [0xb9532f, 0xcc6b45, 0xa84a2a]);
function ponerCopos(L, t, t0, C_, dur, op, tam) { L.forEach((p, i) => { const d = (t - t0 - 0.06 - (i % 4) * 0.14) / dur; p.s.visible = d > 0 && d < 1; if (!p.s.visible) return; const q = i % 2 ? -1 : 1, e = eo(d); p.s.position.set(C_.x + q * (R0 * 0.98 + (0.05 + 0.2 * p.k) * e), C_.y + R0 * (0.25 + 0.6 * p.e) - 0.5 * d * d * (0.6 + 0.5 * p.q), C_.z - 0.1 + 0.16 * p.j); p.s.scale.setScalar(tam * (0.55 + 0.9 * e) * (0.7 + 0.6 * p.q)); p.s.material.opacity = op * Math.min(1, d * 7) * (1 - d) ** 1.2; }); }
// la nube de Q2: revienta desde el pelo, tapa 0,3 s y baja hasta el mostrador
function ponerNube(t, t0, C_) { NUBE.forEach((p, i) => { const d = (t - t0 - 0.08 - (i % 5) * 0.03) / 1.0; p.s.visible = d > 0 && d < 1; if (!p.s.visible) return; const e = eo(sg(d, 0, 0.42)), R = 0.22 + 0.62 * p.k, b = Math.pow(sg(d, 0.2, 1), 1.5); p.s.position.set(C_.x + 0.12 * e + Math.cos(p.a) * R * e * 1.05, C_.y + 0.12 + Math.sin(p.a) * R * e * 0.6 + 0.08 * e - b * (0.75 + 0.4 * p.q), i % 5 < 2 ? C_.z + 0.42 : 0.15 + 0.1 * p.j); p.s.scale.setScalar((0.2 + 0.36 * e) * (0.55 + 0.95 * p.q)); p.s.material.opacity = (i % 5 < 2 ? 0.5 : 0.9) * (0.6 + 0.4 * p.e) * Math.min(1, d * 9) * (1 - sg(d, 0.24, 0.92)) ** 1.5; }); }
// la manchita que queda en el mostrador
const MANCHA = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.34), new THREE.MeshStandardMaterial({ map: lienzo(620, 340, (x, w, h) => { x.clearRect(0, 0, w, h); semilla = 63; for (let i = 0; i < 520; i++) { const a = az() * 6.283, r = Math.pow(az(), 0.75), X = w / 2 + Math.cos(a) * r * w * 0.46, Y = h / 2 + Math.sin(a) * r * h * 0.45; x.fillStyle = ["rgba(185,83,47,0.5)", "rgba(204,107,69,0.5)", "rgba(220,138,102,0.5)"][i % 3]; x.beginPath(); x.ellipse(X, Y, 3 + (1 - r) * 16 * az() + az() * 4, 3 + (1 - r) * 11 * az() + az() * 3, az() * 3, 0, 7); x.fill(); } }), transparent: true, roughness: 0.95, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); MANCHA.rotation.x = -Math.PI / 2; MANCHA.receiveShadow = true; scene.add(MANCHA);
// la mota del final: una sola, grande y lenta
const MOTAS = []; { semilla = 66; for (const [r, dx, dz, dt] of [[0.024, 0, 0, 0], [0.011, 0.03, 0.01, 0.05], [0.009, -0.028, 0.02, 0.09], [0.0075, 0.012, 0.035, 0.13]]) { const g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position, j = new Map(); for (let i = 0; i < p.count; i++) { const k = [0, 1, 2].map((q) => p.array[i * 3 + q].toFixed(3)).join(); if (!j.has(k)) j.set(k, 0.72 + az() * 0.42); const m = j.get(k); p.setXYZ(i, p.getX(i) * m, p.getY(i) * m * 0.8, p.getZ(i) * m); } g.computeVertexNormals(); const m = mesh(g, mat(0xd9734a, 0.95, { emissive: 0xb9532f, emissiveIntensity: 0.25 })); m.scale.setScalar(r); m.visible = false; scene.add(m); MOTAS.push({ m, r, dx, dz, dt }); } }
// ---- EL AGUA DE SUSANA: gotas que se forman y caen (ciclo fijo) y las que saltan cuando niega ----
const AGUA = new THREE.MeshStandardMaterial({ color: 0xbfe3f2, roughness: 0.04, metalness: 0.1, emissive: 0x6fa9c4, emissiveIntensity: 0.25 });
const GOTA_G = new THREE.SphereGeometry(1, 14, 12);
const GOTAS = []; for (let i = 0; i < 12; i++) { const m = mesh(GOTA_G, AGUA); m.visible = false; m.castShadow = false; scene.add(m); GOTAS.push(m); }
const SALTAN = []; { semilla = 207; for (let i = 0; i < 34; i++) { const m = mesh(GOTA_G, AGUA); m.visible = false; m.castShadow = false; scene.add(m); const tanda = i % 4, q = tanda % 2 ? -1 : 1, el = -0.1 + az() * 0.9; SALTAN.push({ m, t0: tanda * 0.14 + 0.03 + az() * 0.08, o: [q * Math.cos(el) * 0.33, Math.sin(el) * 0.32, -0.05 + az() * 0.15], v: [q * (0.35 + az() * 0.75), 0.25 + az() * 0.8, -0.3 + az() * 0.3], r: 0.0075 + az() * 0.0085 }); } }
function ponerAgua(per, t, tn) {
  const P_ = []; const cb = (a, el, k = 1.03) => per.cabeza.localToWorld(V3(Math.sin(a) * Math.cos(el) * R0 * k, CC0 + Math.sin(el) * R0 * k, Math.cos(a) * Math.cos(el) * R0 * k)); per.raiz.updateMatrixWorld(true);
  P_.push(cb(-1.14, -0.46), cb(1.14, -0.46), cb(0.05, -1.05, 1.0), cb(-1.36, -0.54), cb(1.36, -0.54)); for (const b of per.brazos) P_.push(per.cuerpo.localToWorld(b.codo.position.clone().add(V3(0, -0.065, 0)))); P_.push(per.cuerpo.localToWorld(V3(0.16, -0.05, 0.2)), per.cuerpo.localToWorld(V3(-0.14, -0.05, 0.21)));
  GOTAS.forEach((m, i) => { const p = P_[i % P_.length], per_ = 0.9 + (i % 5) * 0.13, f = ((t + i * 0.377) % per_) / per_, q = f < 0.45 ? 0 : (f - 0.45) * per_; m.visible = f > 0.06; const r = 0.0125 * Math.min(1, f / 0.4); m.scale.set(r, r * (q > 0 ? 1.7 : 1.3), r); m.position.set(p.x, p.y - r - 0.5 * 7 * q * q, p.z); if (m.position.y < 0.02) m.visible = false; });
  const C_ = per.cabeza.localToWorld(V3(0, CC0, 0)); for (const p of SALTAN) { const d = tn == null ? -1 : t - tn - p.t0; p.m.visible = d > 0 && d < 1.2; if (!p.m.visible) continue; p.m.position.set(C_.x + p.o[0] + p.v[0] * d, C_.y + p.o[1] + p.v[1] * d - 2.6 * d * d, C_.z + p.o[2] + p.v[2] * d); p.m.scale.set(p.r, p.r * 1.35, p.r); if (p.m.position.y < MESA + 0.01 && p.m.position.z < MOS.P / 2 && p.m.position.y > MESA - 0.2) p.m.visible = false; }
}
// gotas pegadas a la cara y la ropa de Susana (quietas)
{ semilla = 71; for (let i = 0; i < 15; i++) { const a = (az() - 0.5) * 2.1, e = [-0.45, 0.28, -0.25, -0.5, 0.36][i % 5] + (az() - 0.5) * 0.2; if (Math.abs(a) < 0.62 && e > -0.3 && e < 0.34) continue; const m = mesh(GOTA_G, AGUA); m.castShadow = false; const r = 0.007 + az() * 0.006; m.position.set(Math.sin(a) * Math.cos(e) * R0, CC0 + Math.sin(e) * R0 * 0.97, Math.cos(a) * Math.cos(e) * R0 * 0.95); m.scale.set(r, r * 1.5, r * 0.7); susana.cabeza.add(m); } }
// ---- MANOS ----
const MG = { puno: crearMano(PIEL.media, "agarre", 0.003), cuI: crearMano(PIEL.clara, "agarre", 0.016), cuD: crearMano(PIEL.clara, "agarre", 0.016), ind: crearMano(PIEL.media, "indice"), indS: crearMano(PIEL.clara, "indice") }; MG.indS.traverse((o) => { if (o.isMesh) o.receiveShadow = false; });
function manoSuelta(piel, tipo, manga) { const g = crearMano(piel, tipo); const pu = cil(0.052, 0.05, 0.05, mat(manga.puno, 0.7), 28); pu.position.y = -0.045; g.add(pu); const m = cil(0.056, 0.07, 0.6, mat(manga.color, 0.7), 28); m.position.y = -0.36; g.add(m); return sombras(g); }
const MS = { walter: manoSuelta(PIEL.clara, "indice", { color: MARCA.cr2, puno: 0xb4b2a3 }) };
const PAL = {}; for (const [k, per] of [["w", walter], ["g", gustavo], ["s", susana]]) for (const i of [0, 1]) { const h = crearManoAbierta(per.cfg.piel, i === 0); h.visible = false; scene.add(h); PAL[k + i] = h; }
// ================= DÓNDE ESTÁ CADA UNO =================
const CLI = { x: -0.47, z: 0.6 }, GUS = { x: 0.47, z: -0.66 }, GUS_C = { x: -0.205, z: -0.72 };
const CJ = { x: 0.01, z: 0.02, giro: 0.08 };                           // la caja, la valija
const WQ1 = { x: XC - 0.27, z: 0.75 };
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
GL.w1 = crearGlobo(["Vengo a devolver", "el [taladro.]"], 76);
GL.g2 = crearGlobo(["¿Lo usaste?"], 84);
GL.w3 = crearGlobo(["No."], 104);
GL.g4 = crearGlobo(["¿Y qué tal anda?"], 88);
GL.w5 = crearGlobo(["¡Una", "[maravilla!]"], 104);
GL.s6 = crearGlobo(["Ni la [mojé.]"], 92);
GL.w7 = crearGlobo(["Fue un", "[agujero] solo."], 92);
GL.w9 = crearGlobo(["¡Obvio!"], 112);
GL.s10 = crearGlobo(["Lavé hasta la vereda", "[de enfrente.]"], 74);
GL.g11 = crearGlobo(["¿Y el [agujero?]"], 88);
GL.w12 = crearGlobo(["[Ya estaba.]"], 104);
GL.g13 = crearGlobo(["¿Quién lo hizo?"], 92);
GL.w14 = crearGlobo(["El taladro", "[que no usé.]"], 88);
const ROJO = "#ee9a90", VER_ = "#5ce611";
const ROT_ = {
  p5a: crearRotulo([["Taladro nuevo: $ 4.290", null, 70], ["Así: $ 2.890", ROJO, 122]], 60),
  p5b: crearRotulo([["6 por mes:", null, 84], ["$ 8.400 menos", ROJO, 102]], 60),
  q2: crearRotulo([["Usado.", null, 92], ["Y cobrado ✓", VER_, 92]], 60),
  agu: crearRotulo([["Lo que quería:", null, 84], ["esto", VER_, 120]], 60),
};
const GUIA = crearGuia();
// ================= CÁMARA =================
let planoActual = "P1";
const CAM_N0 = [-0.13, 1.74, 4.26, -0.13, 1.35, -0.1, 41.5];      // EL ENCUADRE MADRE: P1, P3, Q2, Q2s, Q4, Q4f
const CAM_G = [0.35, 1.66, 1.72, 0.42, 1.4, -0.66, 46];          // Gustavo solo, la caja asoma abajo
const CAM_W = [-0.3, 1.6, -1.5, -0.4, 1.4, 0.6, 46];          // Walter, desde el lado de Gustavo
const CAM_W4 = [-0.34, 1.58, -1.45, -0.42, 1.41, 0.6, 44];
const CAM_AG = [AGU.x, AGU.y, 0.47, AGU.x, AGU.y, 0, 40];          // la pared enorme y el agujerito
const CAM_V = [XC + 0.46, 1.645, 1.88, XC + 0.46, 1.645, 0, 40];          // (r1) el velero colgado donde estaba la cruz y, libre, el agujero del lunes
const CAM_E1 = [XE - 0.6, 1.55, 3.78, XE, 1.31, 0, 41], CAM_E3 = [XE + 0.3, 1.48, 3.72, XE, 1.3, 0, 41];          // el estante: arriba, abajo y los seis
const CAM_Q1 = [XC - 0.04, 1.6, 4.5, XC - 0.04, 1.42, 0.5, 37];
const CAM_T = [0.08, 1.84, 2.5, 0.2, 1.4, -0.5, 47];      // Gustavo y la valija: toc, toc · "¿Y el agujero?"
const CAM_C = [0, 1.52, 1.55, 0, 1.05, -0.78, 53];
const PLANOS = [
  ["P1", 0, [[0, ...CAM_N0], [T.p2, ...push(CAM_N0, 0.03)]]],
  ["P2", T.p2, [[T.p2, ...CAM_G], [T.p2w, ...push(CAM_G, 0.04)]]],
  ["P2w", T.p2w, [[T.p2w, ...CAM_W], [T.p3, ...push(CAM_W, 0.06)]]],
  ["P3", T.p3, [[T.p3, ...CAM_N0], [T.p4, ...push(CAM_N0, 0.04)]]],
  ["P4", T.p4, [[T.p4, ...CAM_W4], [T.p4i, ...push(CAM_W4, 0.05)]]],
  ["P4i", T.p4i, [[T.p4i, ...push(CAM_AG, -0.3)], [T.p5, ...push(CAM_AG, 0.16)]]],
  ["P5", T.p5, "estante"],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_Q1], [T.q1a, ...push(CAM_Q1, 0.05)]]],
  ["Q1a", T.q1a, "catalogo"],
  ["Q1b", T.q1b, "dia"],
  ["Q1c", T.q1c, "reserva"],
  ["Q2", T.q2, [[T.q2, ...CAM_N0], [T.q2s, ...push(CAM_N0, 0.03)]]],
  ["Q2s", T.q2s, [[T.q2s, ...CAM_N0], [T.q3, ...push(CAM_N0, 0.04)]]],
  ["Q3", T.q3, "alquiladas"],
  ["Q3b", T.q3b, "total"],
  ["Q4", T.q4, [[T.q4, ...CAM_N0], [T.q4g, ...push(CAM_N0, 0.03)]]],
  ["Q4g", T.q4g, [[T.q4g, ...CAM_T], [T.q4w, ...push(CAM_T, 0.06)]]],
  ["Q4w", T.q4w, [[T.q4w, ...CAM_W4], [T.q4i, ...push(CAM_W4, 0.04)]]],
  ["Q4i", T.q4i, [[T.q4i, ...push(CAM_V, -0.04)], [T.q4h, ...push(CAM_V, 0.06)]]],
  ["Q4h", T.q4h, [[T.q4h, ...CAM_G], [T.q4f, ...push(CAM_G, 0.03)]]],
  ["Q4f", T.q4f, [[T.q4f, ...CAM_N0], [T.c, ...push(CAM_N0, 0.03)]]],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.02)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
