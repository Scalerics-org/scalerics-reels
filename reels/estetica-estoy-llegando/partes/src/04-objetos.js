// ================= MANOS (de taller-el-ruido) =================
const ROJO = "#c7655b", VERDE = "#5ce611";
function crearManoAbierta(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  g.add(mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0));
  for (let i = 0; i < 4; i++) { const L = [0.058, 0.072, 0.068, 0.05][i]; const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.108, 0); f.rotation.z = 0.16 - i * 0.105; f.rotation.x = 0.16; f.add(mesh(new THREE.CapsuleGeometry(0.0155, L, 5, 12), m, 0, L / 2, 0)); g.add(f); }
  for (let i = 0; i < 3; i++) g.add(caja(0.0035, 0.03, 0.004, som, -0.031 + i * 0.031, 0.1, 0.0225, 0.001));   // los pliegues entre dedos
  const p = new THREE.Group(); p.position.set(0.055, 0.035, 0.006); p.rotation.z = -0.85; p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1;
  return sombras(g);
}
function crearManoToque(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  g.add(mesh(rbox(0.12, 0.115, 0.055, 0.024, 4), m, 0, 0.055, 0));
  const ind = mesh(new THREE.CapsuleGeometry(0.0185, 0.1, 6, 14), m, -0.038, 0.16, 0.004); g.add(ind); g.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.012, 0.014, 0.005), un, -0.038, 0.207, 0.0205));
  for (let i = 0; i < 3; i++) { g.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.022, 5, 12).rotateX(0.9), m, 0.0 + i * 0.03, 0.118 - i * 0.005, -0.008)); if (i) g.add(caja(0.0035, 0.03, 0.006, som, -0.015 + i * 0.03, 0.112, 0.022, 0.001)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0185, 0.055, 5, 12), m, -0.078, 0.07, -0.004); p.rotation.z = 0.8; g.add(p);
  if (izq) g.scale.x = -1;
  g.userData.punta = V3(-0.038, 0.228, 0); return sombras(g);
}
function crearManoAgarra(piel, izq = false, c1 = 0.75, c2 = 0.85, pul = 0.95) {   // c1, c2: cuánto dobla cada falange. Uñas y nudillos en el dorso (-z)
  const un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.5).getHex(), 0.4), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  const g = new THREE.Group(), m = mat(piel, 0.55); g.add(mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0));
  for (let i = 0; i < 4; i++) { const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.106, 0.002); f.rotation.x = c1; f.rotation.z = 0.1 - i * 0.066; f.add(mesh(new THREE.CapsuleGeometry(0.0158, 0.034, 5, 12), m, 0, 0.018, 0)); const h = new THREE.Group(); h.position.y = 0.038; h.rotation.x = c2; h.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.0105, 0.012, 0.005), un, 0, 0.032, -0.0135)); if (i) g.add(caja(0.0035, 0.034, 0.005, som, -0.0615 + i * 0.031, 0.1, -0.0225, 0.001)); h.add(mesh(new THREE.CapsuleGeometry(0.0152, 0.03 + (i === 1 || i === 2 ? 0.008 : 0), 5, 12), m, 0, 0.018, 0)); f.add(h); g.add(f); }
  const p = new THREE.Group(); p.position.set(0.058, 0.035, 0.008); p.rotation.set(pul, 0, -0.45 - 0.3 * (0.95 - pul)); p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1; return sombras(g);
}
// ================= OBJETOS =================
const GRUPO = (padre = scene) => { const g = new THREE.Group(); padre.add(g); return g; };
// ================= LA TOALLA TURBANTE (la misma pieza para Carolina y para Lorena) =================
// un tubo de tela retorcida a lo largo de una curva: r(u) = radio, vueltas y lóbulos marcan los pliegues
function retorcido(P, rad, vueltas, lob, m, n = 90, k = 26, prof = 0.17) {
  const c = new THREE.CatmullRomCurve3(P.map((p) => V3(...p))), fr = c.computeFrenetFrames(n, false), pos = [], idx = [], uv = [];
  for (let i = 0; i <= n; i++) { const u = i / n, p = c.getPointAt(u); for (let j = 0; j <= k; j++) { const a = (j / k) * Math.PI * 2, s = Math.abs(Math.sin((lob * a) / 2 + vueltas * Math.PI * u)), r = rad(u) * (1 - prof + 2 * prof * Math.pow(s, 0.55)); const q = p.clone().addScaledVector(fr.normals[i], Math.cos(a) * r).addScaledVector(fr.binormals[i], Math.sin(a) * r); pos.push(q.x, q.y, q.z); uv.push(u * 5, (j / k) * 2); } }
  for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const a = i * (k + 1) + j, b = a + k + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return mesh(g, m);
}
const RIZO = lienzo(256, 256, (x) => { x.fillStyle = "#808080"; x.fillRect(0, 0, 256, 256); semilla = 21; for (let i = 0; i < 2600; i++) { const v = Math.round(70 + az() * 130); x.fillStyle = `rgb(${v},${v},${v})`; x.beginPath(); x.arc(az() * 256, az() * 256, 1.6 + az() * 2, 0, 7); x.fill(); } }); RIZO.wrapS = RIZO.wrapT = THREE.RepeatWrapping; RIZO.colorSpace = THREE.NoColorSpace;
function crearToalla() {
  const g = new THREE.Group(), R = 0.3, CC = R * 0.92, m = new THREE.MeshStandardMaterial({ color: 0xfaf7ec, roughness: 1, bumpMap: RIZO, bumpScale: 1.6, side: THREE.DoubleSide }), m2 = new THREE.MeshStandardMaterial({ color: 0xeee9da, roughness: 1, bumpMap: RIZO, bumpScale: 1.6 });
  const cas = new THREE.Group(); cas.position.set(0, CC + 0.012, -0.02); cas.rotation.x = -0.5; g.add(cas);
  // el casquete: pliegues en diagonal que van de la frente a la nuca
  const geo = new THREE.SphereGeometry(1, 72, 34, 0, Math.PI * 2, 0, Math.PI * 0.5), ps = geo.attributes.position;
  for (let i = 0; i < ps.count; i++) { const x = ps.getX(i), y = ps.getY(i), z = ps.getZ(i), a = Math.atan2(x, z), l = Math.sqrt(Math.max(0, 1 - y * y)); const f = 1 + 0.045 * l * Math.pow(Math.abs(Math.sin(a * 3.5 + y * 2.2)), 0.6); ps.setXYZ(i, x * R * 1.1 * f, y * R * 1.12, z * R * 1.12 * f); }
  geo.computeVertexNormals(); cas.add(mesh(geo, m));
  // (r2) el borde: UN solo rollo cerrado (torno) que nace adentro del casquete y vuelve a entrar en la cabeza: sin ranura ni reverso a la vista. Los pliegues, en diagonal
  const P = [[0.9, 0.13], [1.08, 0.115], [1.17, 0.08], [1.215, 0.03], [1.2, -0.02], [1.13, -0.06], [1.03, -0.07], [0.9, -0.05]], cu = new THREE.SplineCurve(P.map(([r, y]) => new THREE.Vector2(r * R, y)));
  const bg = new THREE.LatheGeometry(cu.getPoints(26), 120), bp = bg.attributes.position;
  for (let i = 0; i < bp.count; i++) { const x = bp.getX(i), y = bp.getY(i), z = bp.getZ(i), a = Math.atan2(x, z), r = Math.hypot(x, z), k = cl((r / R - 0.98) / 0.16), f = 1 + 0.05 * k * (Math.pow(Math.abs(Math.sin(a * 3 + y * 14 + 0.9)), 0.5) - 0.75); bp.setXYZ(i, x * f, y + 0.014 * Math.sin(a + 0.6), z * f); }
  bg.computeVertexNormals(); { const n = bg.attributes.normal, w = 27; for (let j = 0; j < w; j++) { const e = 120 * w + j, q = V3(n.getX(j) + n.getX(e), n.getY(j) + n.getY(e), n.getZ(j) + n.getZ(e)).normalize(); n.setXYZ(j, q.x, q.y, q.z); n.setXYZ(e, q.x, q.y, q.z); } }
  cas.add(mesh(bg, m));
  // el rollo: nace en la frente, sube, y cae hacia atrás y a un costado
  g.add(retorcido([[0.0, CC + 0.2, 0.27], [0.0, CC + 0.37, 0.2], [0.02, CC + 0.47, 0.02], [0.07, CC + 0.41, -0.2], [0.11, CC + 0.22, -0.35], [0.12, CC + 0.0, -0.39]], (u) => (u < 0.12 ? lerp(0.05, 0.1, u / 0.12) : u < 0.55 ? lerp(0.1, 0.115, (u - 0.12) / 0.43) : lerp(0.115, 0.05, (u - 0.55) / 0.45)), 5, 3, m, 110, 30, 0.2));
  return sombras(g);
}
// ---- los celulares (sin logo): la pantalla mira hacia +z; el lomo, hacia -z ----
function crearCel(funda) { const g = GRUPO(), f = mat(funda, 0.45); g.add(caja(0.105, 0.215, 0.018, f, 0, 0, 0, 0.018)); g.add(caja(0.042, 0.05, 0.008, M.navy, 0.022, 0.07, -0.011, 0.01)); for (const y of [0.082, 0.06]) g.add(mesh(new THREE.SphereGeometry(0.0085, 10, 8), M.acero, 0.022, y, -0.0145)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.093, 0.2), new THREE.MeshBasicMaterial({ color: 0xdfe8d8 })); p.position.z = 0.0095; g.add(p); return sombras(g); }
const CEL = { c: crearCel(0x16243d), l: crearCel(0xefeee5), n: crearCel(0xefeee5), m: crearCel(0x16243d), k: crearCel(0x3fa60a) };
// ---- el secador: cuerpo, boquilla, rejilla y mango (mira hacia +x) ----
const SECADOR = GRUPO(); { const a = mat(0xe4e0cf, 0.35), b = M.navy; const c = mesh(new THREE.CylinderGeometry(0.068, 0.075, 0.2, 28).rotateZ(-Math.PI / 2), a, 0, 0, 0); SECADOR.add(c); SECADOR.add(mesh(new THREE.CylinderGeometry(0.042, 0.062, 0.1, 24).rotateZ(-Math.PI / 2), b, 0.15, 0, 0)); SECADOR.add(mesh(new THREE.TorusGeometry(0.072, 0.011, 8, 28).rotateY(Math.PI / 2), M.acero, -0.1, 0, 0)); SECADOR.add(mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.012, 24).rotateZ(Math.PI / 2), b, -0.103, 0, 0)); const m = caja(0.055, 0.2, 0.06, a, -0.015, -0.15, 0, 0.022); m.rotation.z = -0.1; SECADOR.add(m); SECADOR.add(caja(0.03, 0.045, 0.012, b, 0.0, -0.12, 0.033, 0.005)); const P = [[-0.03, -0.25, 0], [-0.05, -0.36, 0.02], [0.0, -0.5, 0.03], [0.02, -0.75, 0]].map((p) => V3(...p)); SECADOR.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 24, 0.008, 8), b)); sombras(SECADOR); }
// ---- las llaves en la cerradura de la casa ----
const LLAVES = GRUPO(); { const br = mat(0xc9a84a, 0.35, { metalness: 0.6 }); LLAVES.add(caja(0.014, 0.03, 0.09, br, 0, 0, 0.045, 0.003)); const a = mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.012, 18).rotateZ(Math.PI / 2), br, 0, 0, 0.105); LLAVES.add(a); LLAVES.add(mesh(new THREE.TorusGeometry(0.036, 0.005, 6, 20), M.acero, 0, -0.045, 0.105)); LLAVES.add(caja(0.05, 0.09, 0.014, M.gd, 0, -0.12, 0.105, 0.01)); LLAVES.add(caja(0.018, 0.09, 0.005, br, 0.03, -0.11, 0.11, 0.002)); sombras(LLAVES); }
// ---- la tablet de Lorena, el mate y el termo ----
const agendaT = lienzo(960, 1200, () => {});
const TABLET = GRUPO(); TABLET.add(caja(0.3, 0.38, 0.016, M.navy3, 0, 0, 0, 0.02)); TABLET.add(plano(0.272, 0.34, agendaT, 0, 0, 0.0088, true)); sombras(TABLET); TABLET.children[1].castShadow = false; TABLET.add(caja(0.274, 0.354, 0.006, M.cr2, 0, 0, -0.0075, 0.014)); TABLET.add(caja(0.05, 0.05, 0.008, M.navy, 0.09, 0.13, -0.0095, 0.012)); TABLET.add(mesh(new THREE.SphereGeometry(0.011, 12, 8), M.acero, 0.09, 0.13, -0.0135));   // (r2) funda clara con borde navy y cámara
const MATE = crearMate(), TERMO = crearTermo(MARCA.cr, MARCA.navy2); scene.add(MATE, TERMO);
