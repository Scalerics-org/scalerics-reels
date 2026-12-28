// ================= CÁMARA: utilidades =================
const _m = new THREE.Vector3();
function catmull(CAM, t) {
  let i = 0; while (i + 1 < CAM.length - 1 && CAM[i + 1][0] <= t) i++;
  const a = CAM[i], b = CAM[i + 1] || a;
  if (b === a || b[0] <= a[0] || t >= b[0]) return (t >= b[0] ? b : a).slice(1, 8);
  const u = sg(t, a[0], b[0]);
  const p1 = a.slice(1, 8), p2 = b.slice(1, 8);
  const p0 = i > 0 ? CAM[i - 1].slice(1, 8) : p1;
  const p3 = i + 2 < CAM.length ? CAM[i + 2].slice(1, 8) : p2;
  const u2 = u * u, u3 = u2 * u;
  return p1.map((_, j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3));
}
// entre dos cuadros clave, con aceleración y sin pasarse (para el push-in que se queda quieto)
function lineal(CAM, t) { let i = 0; while (i + 1 < CAM.length - 1 && CAM[i + 1][0] <= t) i++; const a = CAM[i], b = CAM[i + 1]; return lerpV(a.slice(1), b.slice(1), eio(sg(t, a[0], b[0]))); }
function ponerCam(v, t, quieta = false) {
  const mano = quieta ? 0 : Math.sin(t * 0.9) * 0.003;
  camera.up.set(0, 1, 0);
  camera.position.set(v[0] + mano, v[1] + (quieta ? 0 : Math.sin(t * 0.67) * 0.002), v[2]);
  camera.fov = v[6]; camera.updateProjectionMatrix();
  camera.lookAt(_m.set(v[3], v[4], v[5]));
}
function camPantalla(obj, centroLocal, normalLocal, alto, llena, fov, t, extra = 0) {
  obj.updateMatrixWorld(true);
  const c = obj.localToWorld(centroLocal.clone()), n = normalLocal.clone().transformDirection(obj.matrixWorld);
  const d = alto / llena / (2 * Math.tan((fov * D2R) / 2)) + extra;
  const p = c.clone().add(n.multiplyScalar(d));
  ponerCam([p.x, p.y, p.z, c.x, c.y, c.z, fov], t, true);
  camera.up.copy(V3(0, 1, 0).transformDirection(obj.matrixWorld)); camera.lookAt(c);
  return { c, p, d };
}
const push = (c, k, dfov = 1) => [lerp(c[0], c[3], k), lerp(c[1], c[4], k), lerp(c[2], c[5], k), c[3], c[4], c[5], c[6] - dfov];   // acerca la cámara una fracción k hacia el punto que mira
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
// ---- mano que toca con el índice: +y = hacia donde apunta, +z = el dorso. Origen en la muñeca. El pulgar abierto, los otros tres doblados ----
function crearManoToque(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  g.add(mesh(rbox(0.12, 0.115, 0.055, 0.024, 4), m, 0, 0.055, 0));
  const ind = mesh(new THREE.CapsuleGeometry(0.0185, 0.1, 6, 14), m, -0.038, 0.16, 0.004); g.add(ind); g.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.012, 0.014, 0.005), un, -0.038, 0.207, 0.0205));
  for (let i = 0; i < 3; i++) { g.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.022, 5, 12).rotateX(0.9), m, 0.0 + i * 0.03, 0.118 - i * 0.005, -0.008)); if (i) g.add(caja(0.0035, 0.03, 0.006, som, -0.015 + i * 0.03, 0.112, 0.022, 0.001)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0185, 0.055, 5, 12), m, -0.078, 0.07, -0.004); p.rotation.z = 0.8; g.add(p);
  if (izq) g.scale.x = -1;
  g.userData.punta = V3(-0.038, 0.228, 0); return sombras(g);
}
// ---- puño cerrado SOBRE el aro del volante: el aro pasa por adentro. Eje +x = tangente del aro, +y = hacia afuera del aro, +z = hacia el parabrisas ----
function crearPunoVolante(piel) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  g.add(mesh(rbox(0.115, 0.075, 0.07, 0.03, 4), m, 0, 0.008, -0.022));
  for (let i = 0; i < 4; i++) { const f = mesh(new THREE.TorusGeometry(0.036, 0.0165, 8, 16, Math.PI * 1.15), m, -0.042 + i * 0.028, 0.0, 0.004); f.rotation.set(0, Math.PI / 2, 0); f.rotateZ(-0.55); g.add(f); if (i) g.add(caja(0.003, 0.03, 0.006, som, -0.056 + i * 0.028, 0.012, 0.052, 0.001)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0165, 0.05, 5, 12), m, 0, -0.03, 0.03); p.rotation.z = Math.PI / 2 - 0.25; g.add(p);
  return sombras(g);
}
// ---- el cinturón de los que van en la cabina: cinta cruzada pegada al pecho (se calca con rayos sobre el torso) y el tramo que sube al parante ----
function crearCinturon(per, lado, color, ancla = [V3(lado * 0.43, 0.84, -0.33), V3(lado * 0.6, 1.12, -0.56), V3(lado * 0.64, 1.5, -0.6), V3(lado * 0.64, 1.95, -0.6)]) {   // lado = de qué hombro sale (+1: +x del personaje)
  per.poner({}); per.raiz.updateMatrixWorld(true);
  const torso = []; per.cuerpo.traverse((o) => { if (!o.isMesh) return; let p = o; while (p && p !== per.cuerpo) { if (p === per.cabeza || per.brazos.some((b) => p === b.mano || p === b.bola || p === b.sup1 || p === b.codo || p === b.ante || p === b.puno)) return; p = p.parent; } torso.push(o); });
  const ray = new THREE.Raycaster(), L2W = (x, y, z) => per.cuerpo.localToWorld(V3(x, y, z)), dz = L2W(0, 0, 0).sub(L2W(0, 0, 1)).normalize();
  const z = (x, y) => { ray.set(L2W(x, y, 1), dz); const h = ray.intersectObjects(torso, false)[0]; return h ? per.cuerpo.worldToLocal(h.point.clone()).z : null; };
  // (r2) UNA sola cinta: del anclaje en el parante al hombro y de ahí cruzada por el pecho, con el ancho calculado sobre todo el recorrido (sin rendija)
  const A = [lado * 0.165, 0.475], B = [-lado * 0.185, 0.03], N = 26, w = 0.036, n = [-(B[1] - A[1]), B[0] - A[0]], nl = Math.hypot(...n), cen = []; let zp = 0.1;
  for (let i = 0; i <= N; i++) { const u = i / N, x = lerp(A[0], B[0], u), y = lerp(A[1], B[1], u), zs = [-1, 0, 1].map((k) => z(x + (k * w * n[0]) / nl, y + (k * w * n[1]) / nl)).filter((v) => v !== null), zz = zs.length ? Math.max(...zs) + 0.014 : zp; zp = zz; cen.push(V3(x, y, zz)); }
  { const Z = cen.map((c) => c.z); cen.forEach((c, i) => { let a = 0, n = 0; for (let k = -4; k <= 4; k++) if (Z[i + k] !== undefined) { a += Z[i + k]; n++; } c.z = Math.max(a / n, 0) + 0.012; }); }   // (dist-licencia) alisada: los botones de la camisa la hacían zigzaguear
  const c = new THREE.CatmullRomCurve3([cen[2], cen[0], V3(lado * 0.232, 0.565, 0.045), ...ancla]), alto = []; for (let i = 0; i <= 40; i++) alto.unshift(c.getPoint(i / 40));
  const L = [...alto.filter((q) => q.distanceTo(cen[2]) > 1e-4 && (q.y > cen[0].y + 0.004)), ...cen], pos = [], idx = [];
  L.forEach((q, i) => { const a = L[Math.max(0, i - 2)], b = L[Math.min(L.length - 1, i + 2)], tx = b.x - a.x, ty = b.y - a.y, h = Math.hypot(tx, ty) || 1; for (const k of [-1, 1]) pos.push(q.x - (k * w * ty) / h, q.y + (k * w * tx) / h, q.z); if (i < L.length - 1) { const e = i * 2; idx.push(e, e + 1, e + 2, e + 1, e + 3, e + 2); } });
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = mat(color, 0.6); m.side = THREE.DoubleSide; const G = new THREE.Group(); G.add(mesh(g, m));
  per.cuerpo.add(G); G.visible = false; return G;
}
// ---- (r2) la mano que AGARRA el termo (P3b): la abierta con los dedos en dos falanges, curvados hacia la palma (+z) ----
function crearManoAgarra(piel, izq = false, c1 = 0.75, c2 = 0.85, pul = 0.95) {   // c1, c2: cuánto dobla cada falange. Uñas y nudillos en el dorso (-z)
  const un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.5).getHex(), 0.4), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  const g = new THREE.Group(), m = mat(piel, 0.55); g.add(mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0));
  for (let i = 0; i < 4; i++) { const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.106, 0.002); f.rotation.x = c1; f.rotation.z = 0.1 - i * 0.066; f.add(mesh(new THREE.CapsuleGeometry(0.0158, 0.034, 5, 12), m, 0, 0.018, 0)); const h = new THREE.Group(); h.position.y = 0.038; h.rotation.x = c2; h.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.0105, 0.012, 0.005), un, 0, 0.032, -0.0135)); if (i) g.add(caja(0.0035, 0.034, 0.005, som, -0.0615 + i * 0.031, 0.1, -0.0225, 0.001)); h.add(mesh(new THREE.CapsuleGeometry(0.0152, 0.03 + (i === 1 || i === 2 ? 0.008 : 0), 5, 12), m, 0, 0.018, 0)); f.add(h); g.add(f); }
  const p = new THREE.Group(); p.position.set(0.058, 0.035, 0.008); p.rotation.set(pul, 0, -0.45 - 0.3 * (0.95 - pul)); p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1; return sombras(g);
}
// ---- la mano que agarra por el borde: dedos por detrás, pulgar adelante (taller-la-traje-yo). +y = hacia el centro, +z = a cámara ----
function crearManoBorde(piel, manga, esp) {
  const g = new THREE.Group(), m = mat(piel, 0.55), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4), mg = mat(manga, 0.7), k = esp ? -1 : 1;
  const cap = (r, a, c, mt = m) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 8, 18), mt); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); g.add(o); return o; };
  { const p = mesh(new THREE.SphereGeometry(1, 28, 20), m, 0, -0.075, -0.012); p.scale.set(0.078, 0.07, 0.046); g.add(p); }
  for (let i = 0; i < 4; i++) { const x = k * (-0.06 + i * 0.037); cap(0.0195, V3(x, -0.07, -0.02), V3(x * 1.08, 0.035, -0.05)); }   // los dedos, por detrás
  cap(0.0235, V3(k * -0.045, -0.075, 0.02), V3(k * -0.03, -0.005, 0.05)); cap(0.0215, V3(k * -0.03, -0.005, 0.05), V3(k * 0.004, 0.062, 0.05));   // el pulgar, adelante
  { const o = mesh(new THREE.SphereGeometry(1, 16, 12), un, k * 0.005, 0.066, 0.069); o.scale.set(0.0135, 0.0165, 0.005); o.rotation.z = -k * 0.45; g.add(o); }
  cap(0.044, V3(0, -0.11, -0.012), V3(0, -0.17, -0.012)); { const t = mesh(new THREE.TorusGeometry(0.056, 0.021, 12, 30), mg, 0, -0.17, -0.012); t.rotation.x = Math.PI / 2; g.add(t); } { const c = mesh(new THREE.CylinderGeometry(0.06, 0.082, 1.1, 26), mg, 0, -0.72, -0.012); g.add(c); }
  return sombras(g);
}
// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.1, parpadeosExtra: [] });
const ruben = mkP(ELENCO.ruben);
const ruso = mkP({ ...ELENCO.ruso, chaleco: null, dedos: false, camisa: 0x2b4775, cuello: 0x2b4775 });   // remera azul más clara: el brazo negro se perdía contra el camión
const nico = mkP({ ...ELENCO.empleado, cortoMechas: true, mejillasBajas: true });
const graciela = mkP({ ...ELENCO.clienta, camisa: MARCA.cr, cuello: MARCA.cr2, cuelloBotones: false, delantal: MARCA.navy3, delantalBorde: MARCA.cr2, aros: MARCA.red, lentesFinos: true, sinPatillas: true });
{ const m = new THREE.Mesh(rbox(0.225, 0.13, 0.03, 0.012), mat(MARCA.navy3, 0.72)); m.position.set(0, 0.365, 0.192); m.rotation.x = -0.3; graciela.cuerpo.add(m); }   // el delantal: entre la pechera y la falda asomaba la blusa
const TODOS = [ruben, ruso, nico, graciela];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
{ // (r2) el chaleco del Ruso: UNA sola pieza a medida del torso, con sisa para los brazos y cerrada bajo el cuello; el borde, un ribete continuo
  const P = ELENCO.ruso.panza, pf = [[0.2 * P, 0], [0.235 * P, 0.1], [0.235 * P, 0.22], [0.215, 0.36], [0.19, 0.44], [0.12, 0.5]], rT = (y) => { if (y <= 0) return pf[0][0]; for (let i = 1; i < pf.length; i++) if (y <= pf[i][1]) return lerp(pf[i - 1][0], pf[i][0], (y - pf[i - 1][1]) / (pf[i][1] - pf[i - 1][1])); return 0.12; };
  const G0 = 0.34, N = 96, F = 20, rv = (y, ex = 0) => rT(y) * lerp(1.07, 1.02, sg(y, 0.36, 0.49)) + 0.008 + ex, pt = (a, y, ex = 0) => V3(Math.sin(a) * rv(y, ex), y, Math.cos(a) * rv(y, ex) * 0.86), ss = (u) => u * u * (3 - 2 * u);
  const top = (a) => { const f = a > Math.PI ? Math.PI * 2 - a : a; return f < 1.57 ? lerp(0.49, 0.29, ss(sg(f, 0.72, 1.5))) : lerp(0.29, 0.43, ss(sg(f, 1.64, 2.36))); }, pos = [], idx = [];
  for (let i = 0; i <= N; i++) { const a = lerp(G0, Math.PI * 2 - G0, i / N), yt = top(a); for (let j = 0; j <= F; j++) { const v = pt(a, lerp(-0.04, yt, j / F)); pos.push(v.x, v.y, v.z); if (i < N && j < F) { const e = i * (F + 1) + j, d = e + F + 1; idx.push(e, d, e + 1, d, d + 1, e + 1); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); const vm = mat(MARCA.g, 0.8, { side: THREE.DoubleSide }); ruso.cuerpo.add(mesh(g, vm));
  const A1 = Math.PI * 2 - G0, B = []; for (let j = 0; j < 12; j++) B.push(pt(G0, lerp(-0.04, 0.485, j / 12), 0.003)); for (let i = 0; i <= N; i++) { const a = lerp(G0, A1, i / N); B.push(pt(a, top(a), 0.003)); } for (let j = 11; j >= 0; j--) B.push(pt(A1, lerp(-0.04, 0.485, j / 12), 0.003)); for (let i = N - 2; i > 1; i -= 2) B.push(pt(lerp(G0, A1, i / N), -0.04, 0.003));
  ruso.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(B, true, "centripetal"), 420, 0.0105, 8, true), mat(MARCA.gd, 0.8)));
  // las dos franjas crema, pegadas a la pieza
  { const fm = mat(C.cr, 0.35, { emissive: 0xefeee5, emissiveIntensity: 0.15, side: THREE.DoubleSide }); for (const y of [0.13, 0.25]) { const q = [], k2 = []; for (let i = 0; i <= 80; i++) { const a = lerp(G0 + 0.03, Math.PI * 2 - G0 - 0.03, i / 80); for (const dy of [-0.024, 0, 0.024]) { const v = pt(a, y + dy, 0.006); q.push(v.x, v.y, v.z); } if (i < 80) for (const c of [0, 1]) { const e = i * 3 + c; k2.push(e, e + 3, e + 1, e + 3, e + 4, e + 1); } } const fg = new THREE.BufferGeometry(); fg.setAttribute("position", new THREE.Float32BufferAttribute(q, 3)); fg.setIndex(k2); fg.computeVertexNormals(); ruso.cuerpo.add(mesh(fg, fm)); } }
  for (const y of [0.19, 0.07]) { const b = mesh(new THREE.SphereGeometry(1, 16, 12), mat(MARCA.cr, 0.45)); b.position.copy(pt(G0 + 0.09, y, 0.006)); b.scale.set(0.016, 0.016, 0.009); b.rotation.y = G0 + 0.09; ruso.cuerpo.add(b); }
}
// el pelo de Rubén (la herradura de bolitas canosas) y el bigote que se esconde de nuca
{
  const per = ruben, corona = per.cabeza.children.find((o) => o.isMesh && o.geometry.type === "SphereGeometry" && Math.abs((o.geometry.parameters.phiLength || 0) - Math.PI * 1.14) < 1e-3); if (corona) corona.visible = false;
  const pm = mat(PELO.canoso, 0.85), pm2 = mat(0xa9a6a0, 0.85), R0 = 0.3, CC0 = R0 * 0.92, bola = new THREE.SphereGeometry(1, 16, 12); semilla = 21;
  const fila = (n, a0, a1, e0, eK, s0, sK, h) => { for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, w = Math.sin(Math.PI * u), a2 = lerp(a0, a1, u) + (az() - 0.5) * 0.07, e2 = e0 + eK * w + (az() - 0.5) * 0.09, sz = s0 + sK * w + 0.008 * az(), k = 0.975; const m = mesh(bola, (i + n) % 4 ? pm : pm2, R0 * k * Math.sin(a2) * Math.cos(e2), CC0 + R0 * 0.97 * k * Math.sin(e2), R0 * 0.95 * k * Math.cos(a2) * Math.cos(e2)); m.scale.set(sz, sz * h, sz); per.cabeza.add(m); } };
  fila(26, 1.5, Math.PI * 2 - 1.5, -0.1, 0.0, 0.02, 0.017, 1.3); fila(9, 2.4, Math.PI * 2 - 2.4, -0.25, -0.02, 0.019, 0.01, 1.15);
  per.bigote = []; per.cabeza.traverse((o) => { if (o.isMesh && o.material.color && (o.material.color.getHex() === PELO.gris || o.material.color.getHex() === ELENCO.ruben.cejasColor)) per.bigote.push(o); });
}
function deNuca(per, cam = camera) { per.cabeza.updateMatrixWorld(true); const h = per.cabeza.getWorldPosition(V3(0, 0, 0)), f = V3(0, 0, 1).transformDirection(per.cabeza.matrixWorld), c = cam.position.clone().sub(h); f.y = c.y = 0; return f.normalize().dot(c.normalize()) < 0.1; }
// las manos (reemplazan el puño donde se ve): D = derecha, I = izquierda
const PALMAS = {}; for (const [k, per] of [["r", ruben], ["u", ruso], ["n", nico], ["g", graciela]]) { PALMAS[k + "D"] = crearManoAbierta(per.cfg.piel); PALMAS[k + "I"] = crearManoAbierta(per.cfg.piel, true); scene.add(PALMAS[k + "D"], PALMAS[k + "I"]); }
const TOQUE = { nD: crearManoToque(ELENCO.empleado.piel), nI: crearManoToque(ELENCO.empleado.piel, true) }; for (const k in TOQUE) scene.add(TOQUE[k]);
const AGARRE = { rD: crearManoAgarra(ELENCO.ruben.piel, false, 1.0, 1.1, 0.95), rI: crearManoAgarra(ELENCO.ruben.piel, true, 1.0, 1.1, 0.95), gD: crearManoAgarra(ELENCO.clienta.piel, false, 1.0, 1.1, 0.95), gI: crearManoAgarra(ELENCO.clienta.piel, true, 1.0, 1.1, 0.95) }; for (const k in AGARRE) scene.add(AGARRE[k]);
const MANO_CEL = crearManoBorde(ELENCO.ruben.piel, ELENCO.ruben.camisa, false); scene.add(MANO_CEL);   // (r1) la mano de Rubén en el celular de Q1b
// (r1) P3g: las dos manos del Ruso que entran desde el volante y levantan la caja
const MANOS_G = [0, 1].map((i) => { const g = crearManoAgarra(ELENCO.ruso.piel, i === 0, 0.55, 0.6, 0.6), p = mat(ELENCO.ruso.piel, 0.55); const w = mesh(new THREE.SphereGeometry(0.05, 18, 14), p, 0, -0.01, 0); g.add(w); g.add(mesh(new THREE.CylinderGeometry(0.046, 0.066, 1.3, 22), p, 0, -0.65, 0)); scene.add(g); return sombras(g); });
const CARPETA = new THREE.Group(); { CARPETA.add(caja(0.26, 0.34, 0.025, M.navy3, 0, 0, 0, 0.01)); CARPETA.add(caja(0.22, 0.28, 0.008, M.cr, 0, -0.01, 0.015, 0.004)); CARPETA.add(caja(0.09, 0.03, 0.02, M.g, 0, 0.155, 0.014, 0.006)); for (let k = 0; k < 4; k++) CARPETA.add(caja(0.15, 0.012, 0.004, M.cr3, 0, 0.07 - k * 0.05, 0.02, 0.002)); scene.add(CARPETA); sombras(CARPETA); }
const PUNOS = [ruso, ruso].map((p) => { const g = crearPunoVolante(p.cfg.piel); scene.add(g); return g; });
const CINTO_U = crearCinturon(ruso, 1, 0x7d8ba3);
// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
const VC = (c) => V3(c[0], c[1], c[2]), AC = (c) => ({ x: c[0], z: c[2] });
const mirarA = (pr, m, lim = 0.5, alto = 1.36) => mirar(pr.x, pr.z, pr.giro, m, alto + (pr.y || 0), lim);
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
const conMira = (pr, m, lim) => { const q = mirarA(pr, m, lim); pr.cabeza = q.cabeza; pr.ojos = { ...pr.ojos, ...q.ojos }; return pr; };
function parado(x, z, t, cam, hacia, k, m, extra = {}, lim = 0.5) { const pr = BASE(x, z, 0, t); pr.giro = cheat(x, z, hacia.x, hacia.z, cam, k); conMira(pr, m, lim); return cara(pr, extra); }
const parpa = (pr, t, ...ts) => { for (const a of ts) if (t > a + 0.01 && t < a + 0.11) pr.ojos = { ...pr.ojos, abiertos: 0 }; return pr; };   // (r1) cerrado o abierto: a medias se leía como un bulto
const aCuerpoDe = (per, pr, w) => { per.poner({ ...pr }); return aCuerpo(per, w); };
const JARRAS = (pr) => { pr.manoI = [0.27, 0.07, 0.07]; pr.codoI = [1, -0.1, -0.35]; pr.manoD = [-0.27, 0.07, 0.07]; pr.codoD = [-1, -0.1, -0.35]; return pr; };
const CAIDOS = (pr) => { pr.manoI = [0.29, -0.07, 0.06]; pr.manoD = [-0.29, -0.07, 0.06]; return pr; };
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
const _q = new THREE.Quaternion();
// el celular al oído (lado 1 = I, -1 = D): pegado a la cabeza; la mano, detrás (dist-la-nuestra)
function alOido(per, cel, lado, sube = 0.17, z = 0.03, gira = -0.08) {
  per.raiz.updateMatrixWorld(true); cel.visible = true; cel.scale.setScalar(1.35); cel.position.copy(per.cabeza.localToWorld(V3(lado * 0.345, sube, z)));
  cel.quaternion.copy(per.cabeza.getWorldQuaternion(_q)); cel.rotateY(-lado * Math.PI * (0.5 - gira)); cel.rotateX(-0.25); cel.updateMatrixWorld(true); return aCuerpo(per, cel.localToWorld(V3(0, -0.045, -0.02)));
}
const E_NADA = { ojos: { abiertos: 0.8, feliz: 0 }, cejas: { alto: 0.05, ang: 0 }, boca: { sonrisa: 0.0, ancho: 0.9 } };                    // el Ruso: nada, en todo el reel
const E_TRAB = { ojos: { abiertos: 0.92, feliz: 0 }, cejas: { alto: 0.15, ang: 0.0, asim: 0.25 }, boca: { sonrisa: 0.0, ancho: 0.92 } };         // pregunta de trabajo
const E_NOCREE = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.7, ang: 0.35 }, boca: { sonrisa: -0.25, ancho: 0.78 } };
const E_CONTENTO = { ojos: { abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.5, ang: 0.05 }, boca: { sonrisa: 0.8, ancho: 1.1 } };
const E_RESIG = { ojos: { abiertos: 0.68, feliz: 0 }, cejas: { alto: 0.25, ang: 0.6 }, boca: { sonrisa: -0.35, ancho: 0.9 } };
const E_SINC = { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.45, ang: 0.25 }, boca: { sonrisa: 0.25, ancho: 1 } };
const E_PREOC = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.55, ang: 0.75 }, boca: { sonrisa: -0.3, ancho: 0.85 } };
const E_CURIOSA = { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.7, ang: 0.15 }, boca: { sonrisa: 0.2, ancho: 0.95 } };
const E_CALMO = { ojos: { abiertos: 0.88, feliz: 0.25 }, cejas: { alto: 0.25, ang: 0.0 }, boca: { sonrisa: 0.4, ancho: 1 } };
const enCab = (lado, t) => { const pr = BASE(BX + lado * 0.5, 0.02, 0, t); pr.sentado = 1; pr.y = 0.14; pr.inclina = 0; return pr; };
const aroW = (a, s = 0) => VOLANTE.localToWorld(V3(0.21 * Math.sin(-a), 0.21 * Math.cos(-a), -s));
const Z_CAJA = -0.64;                                                     // la cajita sobre el piso del camión, cerca del borde (z del mundo)
const CAJ_W = V3(MX - 0.34, 1.2, Z_CAJA), VENT = { x: BX - 1.62, z: 0.04 };        // VENT: el que se asoma por la ventanilla
const rotU = (a, b, u) => mirarMix(a, b, u);
const pon = (pr, m) => { pr.cabeza = { ...pr.cabeza, ...m.cabeza }; pr.ojos = { ...pr.ojos, ...m.ojos }; return pr; };

// Q3c: cada uno empuja su hoja desde afuera. s = +1 la derecha (el Ruso), -1 la izquierda (Rubén)
const angP = (t) => lerp(1.25, 0, eio(sg(t, T.cierra - 0.04, T.chapa2)));
function empuja(per, s, t) { const a = angP(t), H = V3(MX + s * 1.2, 0, -0.41), d = V3(-s * Math.cos(a), 0, Math.sin(a)), n = V3(s * Math.sin(a), 0, Math.cos(a)), w = H.clone().addScaledVector(d, 0.62).addScaledVector(n, 0.56), pr = BASE(w.x, w.z, 0, t); pr.giro = Math.atan2(-n.x, -n.z); pr.inclina = 0.14; cara(pr, E_NADA); const m = H.clone().addScaledVector(d, 0.62).addScaledVector(n, 0.09); m.y = 1.32; m.addScaledVector(n, 0.05); const lat = d.clone().multiplyScalar(0.2 * s); pr.manoI = aCuerpoDe(per, pr, m.clone().add(lat)); pr.manoD = aCuerpoDe(per, pr, m.clone().sub(lat)); pr.codoI = [0.9, -0.5, 0]; pr.codoD = [-0.9, -0.5, 0]; pr.cabeza = { giro: 0.32 * s, asiente: 0.0, ladea: 0 }; return pr; }
function poseRuben(t, pa) {
  if (pa === "Q3c") return empuja(ruben, -1, t);
  if (pa === "P1" || pa === "Q3") {
    const Q = pa === "Q3", pr = parado(MX - 0.94, 0.02, t, CAM_0, { x: MX + 0.7, z: 0.0 }, 0.72, V3(MX + 0.95, 1.5, 0.4), E_TRAB, 0.6), t0 = Q ? T.r1b : T.r1, tu = Q ? T.u2b : T.u2; CAIDOS(pr);
    const u = eio(sg(t, tu + 0.15, tu + 0.42)); pon(pr, rotU(mirarA(pr, V3(MX + 0.95, 1.5, 0.4), 0.6), mirarA(pr, Q ? V3(MX, 1.9, -0.6) : CAJ_W, 0.75), u)); SPK(pr, [t0, Q ? "r1" : "r1", 0.8]);
    if (Q) { const n = sg(t, T.cierra - 0.12, T.cierra + 0.36); pr.cabeza.asiente += 0.16 * Math.sin(n * Math.PI * 2) * (n > 0 && n < 1 ? 1 : 0); if (t > tu + 0.4) cara(pr, E_CALMO), pon(pr, mirarA(pr, V3(MX, 1.9, -0.6), 0.75)), (pr.cabeza.asiente += 0.14 * Math.max(0, Math.sin(n * Math.PI * 2))); }
    else if (t > tu + 0.4) { pr.cejas = { alto: 0.5, ang: 0.2 }; }
    return parpa(pr, t, t0 + 0.95);
  }
  if (pa === "P1i") { const pr = parado(MX - 0.64, 0.66, t, CAM_I, AC(CAM_I), 0, CAJ_W, E_NOCREE, 0.6); pr.giro -= 0.12; pon(pr, mirarA(pr, CAJ_W, 0.6)); CAIDOS(pr); pr.inclina = 0.08; SPK(pr, [T.r3, "r3", 0.75]); return parpa(pr, t, T.p1i + 0.2); }
  if (pa === "P2a") { const pr = parado(MX - 0.42, 1.9, t, CAM_I, AC(CAM_I), 0, CAJ_W, E_RESIG, 0.6); if (t > T.chapa - 0.08) return null; pr.giro -= 0.12; pon(pr, mirarA(pr, CAJ_W, 0.6)); CAIDOS(pr); return pr; }
  if (pa === "P1n") {
    const pr = parado(MX - 0.6, 0.62, t, CAM_1N, { x: MX + 0.5, z: 0.5 }, 0.8, V3(MX + 0.6, 1.44, 0.55), E_NOCREE, 0.4), n = V3(MX + 0.6, 1.44, 0.55), a = eio(sg(t, fin1("n4") + 0.02, fin1("n4") + 0.18)), b = eio(sg(t, T.r5 - 0.2, T.r5 - 0.02));
    pon(pr, rotU(rotU(mirarA(pr, n, 0.4), mirarA(pr, CAJ_W, 0.75), a), mirarA(pr, n, 0.4), b)); CAIDOS(pr); if (t > T.r5 - 0.2) cara(pr, E_RESIG), pon(pr, mirarA(pr, n, 0.4)); const f = sg(t, T.r5 + 0.9, T.r5 + LEN.r5); if (f > 0) pr.ojos = { ...pr.ojos, x: lerp(pr.ojos.x, 0.1, f), abiertos: 0.62 }; pr.aplasta = 0.02 * b; SPK(pr, [T.r5, "r5", 0.7]); return parpa(pr, t, T.r5 - 0.22);
  }
  if (pa === "P4a") { const pr = parado(MX - 0.4, 0.72, t, CAM_4B, AC(CAM_4B), 0, V3(MX - 0.1, 1.05, 1.2), E_CALMO, 0.5); pr.giro += 0.2; pon(pr, mirarA(pr, V3(MX - 0.12, 1.02, 1.3), 0.5)); pr.manoI = [0.16, 0.3, 0.36]; pr.codoI = [0.8, -0.8, 0]; pr.manoD = [-0.29, -0.05, 0.06]; const u = eio(sg(t, T.g9 + 1.75, T.g9 + 2.0)); if (u > 0) { pr.cejas = { alto: lerp(0.25, 0.75, u), ang: 0.4 * u }; pr.boca = { ...pr.boca, sonrisa: lerp(0.4, -0.2, u) }; pr.ojos = { ...pr.ojos, feliz: 0, abiertos: 1 }; } return parpa(pr, t, T.g9 + 1.6); }
  if (pa === "P4r") {
    const pr = parado(MX - 0.4, 0.78, t, CAM_4R, AC(CAM_4R), 0, VC(CAM_4R), E_NOCREE, 0.6), n = V3(MX + 0.45, 1.44, 0.7); pr.giro += 0.22; CAIDOS(pr); pr.manoI = [0.15, 0.24, 0.34]; pr.codoI = [0.8, -0.8, 0];
    const ab = eio(sg(t, T.n10 - 0.42, T.n10 - 0.2)) * (1 - eio(sg(t, T.n10 + 0.02, T.n10 + 0.16))), m = eio(sg(t, T.sting - 0.06, T.sting + 0.16)); pon(pr, rotU(mirarA(pr, V3(CAM_4R[0] - 0.4, 1.3, CAM_4R[2]), 0.6), mirarA(pr, n, 0.62), m)); pr.boca = { sonrisa: -0.3, ancho: 0.85, abierta: 0.42 * ab }; if (m > 0.4) { pr.ojos = { ...pr.ojos, abiertos: 0.7 }; pr.cejas = { alto: 0.05, ang: -0.25, asim: 0.4 }; } return parpa(pr, t, T.n10 + 0.9);
  }
  if (pa === "Q1b") {
    const pr = parado(OX + 0.4, -2.2, t, CAM_1B, { x: OX - 0.45, z: -2.2 }, 0.85, V3(OX - 0.05, 1.05, -1.7), E_CALMO, 0.6), u = eio(sg(t, T.r13 - 0.3, T.r13 + 0.02)), v = eio(sg(t, T.r13 + LEN.r13 - 0.35, T.r13 + LEN.r13 - 0.1)); pon(pr, rotU(mirarA(pr, V3(OX - 0.05, 1.05, -1.7), 0.5), mirarA(pr, V3(OX - 0.44, 1.45, -2.3), 0.5), Math.max(u, eio(sg(t, T.n10b + 0.4, T.n10b + 0.7)) * 0.75)));
    pr.manoD = lerpV([-0.16, 0.24, 0.36], [-0.14, 0.2, 0.44], u); pr.codoD = [-0.8, -0.8, 0]; pr.manoI = [0.29, -0.05, 0.06]; pr.cabeza.asiente += 0.08 * v; SPK(pr, [T.r13, "r13", 0.7]); return parpa(pr, t, T.r13 - 0.2);
  }
  if (pa === "Q3p") { const pr = parado(MX - 0.42, 1.35, t, CAM_3P, AC(CAM_3P), 0, PISO_W, { ojos: { abiertos: 0.9, feliz: 0 }, cejas: { alto: 0.6, ang: 0.2 }, boca: { sonrisa: -0.05, ancho: 0.8 } }, 0.7); CAIDOS(pr); pr.inclina = 0.16; pr.cabeza.asiente = 0.34; pr.ojos.y = -0.7; return pr; }
  if (pa === "C") { const pr = parado(MX - 0.06, 1.2, t, CAM_C, AC(CAM_C), 0, VC(CAM_C), { ojos: { abiertos: 0.95, feliz: 0.4 }, cejas: { alto: 0.4, ang: 0.05 }, boca: { sonrisa: 0.7, ancho: 1.05 } }); pr.giro += 0.05; const w = 0.02 * Math.sin((t - T.c) * 5); pr.manoI = [0.34, 0.24 + w, 0.36]; pr.codoI = [1, -0.6, 0]; pr.manoD = [-0.27, 0.07, 0.07]; pr.codoD = [-1, -0.1, -0.35]; SPK(pr, [T.r18, "r18", 0.62]); return parpa(pr, t, T.c + 1.35); }
  return null;
}
const fin1 = (k) => T[k] + LEN[k];
function poseRuso(t, pa) {
  if (pa === "Q3c") return empuja(ruso, 1, t);
  if (pa === "P1" || pa === "Q3") {
    const Q = pa === "Q3", tu = Q ? T.u2b : T.u2, pr = parado(MX + 0.98, 0.02, t, CAM_0, { x: MX - 0.7, z: 0.4 }, 0.86, V3(MX - 0.7, 1.4, 0.8), E_NADA, 0.6), r = V3(MX - 0.7, 1.4, 0.8);
    const u = eio(sg(t, tu - 0.12, tu + 0.08)) * (1 - 0.0 * eio(sg(t, tu + 0.5, tu + 0.7))); pon(pr, rotU(mirarA(pr, r, 0.7), mirarA(pr, V3(MX - 0.1, 1.25, -1.0), 1.0), u)); pr.cabeza.ladea = 0.12 * Math.sin(sg(t, tu - 0.05, tu + 0.4) * Math.PI);
    pr.manoI = aCuerpoDe(ruso, pr, V3(MX + 1.24, 1.62, 0.02)); pr.codoI = [1, -0.5, 0]; pr.manoD = [-0.29, -0.06, 0.07]; SPK(pr, [tu, "u2", 0.7]); return parpa(pr, t, tu - 0.4);
  }
  if (pa === "P1i") { const pr = parado(MX + 0.65, 0.6, t, CAM_I, AC(CAM_I), 0, CAJ_W, E_NADA, 0.6); pr.giro += 0.15; pon(pr, mirarA(pr, CAJ_W, 0.6)); CAIDOS(pr); return pr; }
  if (pa === "P2c" || pa === "P2m") {
    const pr = enCab(1, t); cara(pr, E_NADA); pr.manoI = aCuerpoDe(ruso, pr, aroW(-0.92, 0.055)); pr.manoD = aCuerpoDe(ruso, pr, aroW(0.92, 0.055)); pr.codoI = [0.9, -0.7, -0.1]; pr.codoD = [-0.9, -0.7, -0.1];
    if (pa === "P2c") { const u = eio(sg(t, T.u6 - 0.25, T.u6 + 0.0)) * (1 - eio(sg(t, T.u6 + LEN.u6 + 0.08, T.u6 + LEN.u6 + 0.3))); pr.cabeza = { giro: -0.82 * u, asiente: 0.03 + 0.05 * u, ladea: 0.05 * u }; pr.torso = -0.12 * u; pr.ojos = { ...pr.ojos, x: -0.55 * u, y: -0.1 * u, abiertos: 0.95 }; pr.cejas = { alto: 0.1 + 0.35 * u, ang: 0.45 * u }; SPK(pr, [T.u6, "u6", 0.7]); }
    else { const u = eio(sg(t, T.p2m + 0.04, T.p2m + 0.2)); pr.cabeza = { giro: -0.2 * u, asiente: -0.06 * u, ladea: 0.02 }; pr.ojos = { ...pr.ojos, x: -0.55 * u, y: 0.6 * u, abiertos: 1 }; pr.cejas = { alto: 0.55 * u, ang: 0.6 * u }; pr.boca = { sonrisa: -0.25, ancho: 0.82, abierta: 0 }; }
    pr.ladea = -0.06 * viraje(t); return pr;
  }
  if (false) {
    const pr = enCab(1, t), v = V3(VENT.x + 0.1, 1.42, VENT.z); cara(pr, E_NADA); pr.torso = -0.05; pr.manoI = [0.15, 0.08, 0.3]; pr.manoD = [-0.13, 0.06, 0.28]; const mirando = (w) => { const q = mirar(pr.x, pr.z, pr.torso, w, 1.4 + 0.14, 0.36); q.ojos.x = -0.6; return q; };
    pon(pr, mirando(v));
    if (pa === "Q4") { pr.cejas = { alto: 0.05, ang: 0 }; SPK(pr, [T.u15, "u15", 0.6]); }
    if (pa === "Q5") { const a = eio(sg(t, T.mira, T.mira + 0.16)), b = eio(sg(t, T.mira + 0.36, T.mira + 0.54)); pon(pr, rotU(rotU(mirando(v), mirando(V3(BX - 0.5, 0.5, 0.05)), a), mirando(v), b)); }
    if (pa === "P3g") { const u = eio(sg(t, T.alza - 0.1, T.alza + 0.1)), c = cajaGpos(t); pon(pr, mirando(c)); pr.torso = lerp(-0.05, -0.3, u); pr.ladea = 0.04 * u; pr.x = BX + lerp(0.5, 0.44, u); pr.inclina = 0.04 * u; for (const [k, s] of [["manoI", 1], ["manoD", -1]]) pr[k] = lerpV(pr[k], aCuerpoDe(ruso, pr, V3(c.x + 0.05, c.y + 0.12, c.z - s * 0.2)), u); pr.codoI = [0.7, -0.8, 0]; pr.codoD = [-0.7, -0.8, 0]; }
    return pr;
  }
  if (pa === "P3u" || pa === "Q4u" || pa === "Q5u") {   // el primer plano: serio, informa
    const pr = enCab(1, t), v = V3(BX - 1.1, 1.5, 0.55); cara(pr, E_NADA); pr.torso = -0.2; pr.manoI = [0.16, 0.1, 0.32]; pr.manoD = [-0.14, 0.08, 0.32]; const q = mirar(pr.x, pr.z, pr.torso, v, 1.5, 0.7); pon(pr, q); pr.cabeza.giro = Math.max(pr.cabeza.giro, -0.42); pr.ojos.x = -0.5;
    if (pa === "Q5u") { const a = eio(sg(t, T.q5u + 0.26, T.u17 - 0.06)); pr.cabeza.asiente = lerp(0.16, 0.0, a); pr.ojos = { ...pr.ojos, y: lerp(-0.7, 0.0, a) }; pr.cejas = { alto: 0.1, ang: 0, asim: 0.35 }; SPK(pr, [T.u17, "u17", 0.62]); } else if (pa === "Q4u") SPK(pr, [T.u15, "u15", 0.62]); else SPK(pr, [T.u8, "u8", 0.62]);
    return parpa(pr, t, pa === "P3u" ? T.p3u + 0.12 : -1);
  }
  if (pa === "Q3p") { const pr = parado(MX + 0.62, 1.3, t, CAM_3P, AC(CAM_3P), 0, PISO_W, E_NADA, 0.7); CAIDOS(pr); pr.inclina = 0.16; pr.cabeza.asiente = 0.34; pr.ojos.y = -0.7; return pr; }
  return null;
}
function poseNico(t, pa) {
  if (pa === "P1" || pa === "Q3") { const Q = pa === "Q3", pr = parado(MX + (Q ? 0.16 : 0.3), -0.2, t, CAM_0, { x: MX - 0.6, z: 0.5 }, 0.8, V3(MX - 0.7, 1.4, 0.8), E_CONTENTO, 0.6); CAIDOS(pr); const u = eio(sg(t, (Q ? T.u2b : T.u2) + 0.2, (Q ? T.u2b : T.u2) + 0.45)); pon(pr, rotU(mirarA(pr, V3(MX - 0.7, 1.4, 0.8), 0.6), mirarA(pr, Q ? V3(MX - 0.2, 1.7, -0.6) : CAJ_W, 0.9), u)); return parpa(pr, t, Q ? T.q3 + 0.5 : 1.62); }
  if (pa === "P1i" || pa === "P2a") { const pr = parado(MX + (pa === "P2a" ? 0.3 : 0.02), pa === "P2a" ? 1.8 : 0.72, t, CAM_I, AC(CAM_I), 0, CAJ_W, E_CONTENTO, 0.6); if (pa === "P2a" && t > T.chapa - 0.08) return null; pon(pr, mirarA(pr, CAJ_W, 0.6)); CAIDOS(pr); return pr; }
  if (pa === "P1n") { const r = V3(MX - 0.42, 1.44, 0.75), pr = parado(MX + 0.6, 0.55, t, CAM_1N, { x: MX - 0.42, z: 0.72 }, 0.78, r, E_CONTENTO, 0.45); CAIDOS(pr); SPK(pr, [T.n4, "n4", 0.75]); return parpa(pr, t, T.r5 + 0.6); }
  if (pa === "P4a") { const pr = parado(MX + 0.42, 0.62, t, CAM_4B, { x: MX - 0.4, z: 0.8 }, 0.62, V3(MX - 0.1, 1.05, 1.2), E_CONTENTO, 0.6); CAIDOS(pr); return parpa(pr, t, T.g9 + 0.9); }
  if (pa === "P4r") { const pr = parado(MX + 0.44, 0.7, t, CAM_4R, { x: MX - 0.4, z: 0.8 }, 0.9, V3(MX - 0.4, 1.42, 0.8), E_SINC, 0.6); CAIDOS(pr); SPK(pr, [T.n10, "n10", 0.72]); return parpa(pr, t, T.p4r + 0.35); }
  if (pa === "Q1b") { const pr = parado(OX - 0.46, -2.36, t, CAM_1B, { x: OX + 0.4, z: -2.0 }, 0.88, V3(OX - 0.05, 1.1, -1.8), E_PREOC, 0.6), a = eio(sg(t, T.n10b + 0.25, T.n10b + 0.5)) * (1 - eio(sg(t, T.r13 + 0.25, T.r13 + 0.5))); pon(pr, rotU(mirarA(pr, V3(OX - 0.02, 1.15, -1.75), 0.6), mirarA(pr, V3(OX + 0.36, 1.44, -2.1), 0.32), a)); CAIDOS(pr); if (t > T.r13 + 0.9) { pr.cejas = { alto: 0.7, ang: 0.1 }; pr.boca = { sonrisa: 0.15, ancho: 0.95, abierta: 0 }; } SPK(pr, [T.n10b, "n10", 0.72]); return parpa(pr, t, T.r13 - 0.1); }
  if (pa === "Q3p") { const pr = parado(MX + 0.1, 1.75, t, CAM_3P, AC(CAM_3P), 0, PISO_W, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.7, ang: 0.1 }, boca: { sonrisa: 0.0, ancho: 0.8 } }, 0.7); CAIDOS(pr); pr.inclina = 0.12; pr.cabeza.asiente = 0.28; pr.ojos.y = -0.6; return pr; }
  if (pa === "Q5x") {   // quedó en la vereda, sacando cuentas con los dedos
    const pr = parado(CX + 0.62, 2.55, t, CAM_X, AC(CAM_X), 0, VC(CAM_X), { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.55, ang: 0.45, asim: 0.3 }, boca: { sonrisa: -0.1, ancho: 0.78 } }); pr.giro -= 0.1; const k = Math.floor((t - T.q5x) / 0.16) % 2; pr.manoI = [0.17, 0.42, 0.34]; pr.manoD = [-0.03, 0.44 + 0.025 * k, 0.4]; pr.codoI = [0.9, -0.7, 0]; pr.codoD = [-0.9, -0.7, 0]; pr.cabeza = { giro: 0.1, asiente: 0.16, ladea: 0.06 }; pr.ojos = { ...pr.ojos, x: 0.2, y: -0.6 }; return pr;
  }
  if (pa === "Q5") {
    const pr = asoma(t, V3(BX + 0.45, 1.5, 0.0)); cara(pr, E_CONTENTO); enBorde(nico, pr); const q = mirar(pr.x, pr.z, pr.giro, V3(BX + 0.45, 1.5, 0.0), 1.42, 0.5); pon(pr, q); SPK(pr, [T.n16, "n16", 0.72]);
    parpa(pr, t, T.mira + 0.1);
    return pr;
  }
  return null;
}
const enBorde = (per, pr) => { for (const [m, s] of [["manoI", -1], ["manoD", 1]]) pr[m] = aCuerpoDe(per, pr, V3(BX - 1.13, 1.0, VENT.z + s * 0.24)); pr.codoI = [0.9, -0.5, -0.2]; pr.codoD = [-0.9, -0.5, -0.2]; return pr; };
const asoma = (t, w) => { const pr = BASE(VENT.x, VENT.z, 0, t); pr.y = 0.0; pr.giro = giroA(pr.x, pr.z, w.x, w.z); pr.giro -= 0.35; pr.inclina = 0.12; pr.manoI = [0.2, 0.2, 0.36]; pr.manoD = [-0.2, 0.2, 0.36]; return pr; };   // apoyado en el borde de la ventanilla
function poseGraciela(t, pa) {
  if (pa === "P3" || pa === "P3g" || pa === "Q4") {
    const Q = pa === "Q4", w = V3(BX + 0.45, 1.5, 0.0), b = V3(BX - 0.5, 0.62, 0.05), t0 = Q ? T.g7b : T.g7, pr = asoma(t, w); cara(pr, E_CURIOSA); enBorde(graciela, pr); const mi = (q) => mirar(pr.x, pr.z, pr.giro, q, 1.4, 0.6), u = eio(sg(t, t0 - 0.16, t0 + 0.08)), ab = mi(b); ab.cabeza.asiente = Math.min(ab.cabeza.asiente, 0.3); ab.ojos.y = -0.75; pon(pr, rotU(ab, mi(w), u));
    if (!Q && pa === "P3") SPK(pr, [T.g7, "g7", 0.72]); if (Q) { SPK(pr, [T.g7b, "g7", 0.72]); if (t > T.u15 + LEN.u15 * 0.7) { pr.boca = { sonrisa: 0.55, ancho: 1.05, abierta: 0 }; pr.ojos.feliz = 0.3; } }
    if (pa === "P3g") { cara(pr, E_CONTENTO); const c = cajaGpos(t), mc = mi(c); mc.cabeza.asiente = Math.min(mc.cabeza.asiente, 0.25); pon(pr, mc); const k = eio(sg(t, T.alza + 0.12, T.alza + 0.42)); for (const [m, s] of [["manoI", 1], ["manoD", -1]]) pr[m] = lerpV(pr[m], aCuerpoDe(graciela, pr, V3(Math.max(c.x - 0.06, BX - 1.2), c.y + 0.1, c.z + s * 0.2)), k); }
    return parpa(pr, t, t0 - 0.62);
  }
  if (pa === "P4a") { const pr = parado(CX + 0.05, 0.75, t, CAM_4A, AC(CAM_4A), 0, VC(CAM_4A), E_CONTENTO, 0.5); pr.giro += 0.42; pon(pr, mirarA(pr, VC(CAM_4A), 0.2)); pr.manoI = [0.2, 0.6, 0.36]; pr.codoI = [1, -0.1, 0.1]; const b = Math.abs(Math.sin((t - T.g9) * 7)) * 0.012 * (t > T.g9 + 0.4 ? 1 : 0); pr.y = b; pr.cabeza.ladea = 0.05; SPK(pr, [T.g9, "g9", 0.75]); return parpa(pr, t, T.g9 + 1.33); }
  if (pa === "Q1" || pa === "Q2g") {
    const Q = pa === "Q2g", cam = Q ? CAM_2G : CAM_Q1, pr = parado(CX + 0.05, 0.6, t, cam, AC(cam), 0, VC(cam), Q ? E_CONTENTO : E_CALMO, 0.5), f = V3(CX - 0.16, 1.02, 1.05); pr.giro += 0.1; pr.manoD = [-0.14, 0.33, 0.36]; pr.codoD = [-0.9, -0.8, 0]; pr.manoI = [0.29, -0.04, 0.07];
    if (Q) { const u = eio(sg(t, T.g14 - 0.1, T.g14 + 0.06)); pon(pr, rotU(mirarA(pr, f, 0.5), mirarA(pr, VC(cam), 0.5), u)); pr.cejas = { alto: 0.5 + 0.5 * u, ang: 0.1 }; pr.manoI = lerpV([0.24, 0.1, 0.2], [0.24, 0.52, 0.28], u); pr.codoI = [1, -0.6, 0]; SPK(pr, [T.g14, "g14", 0.8]); }
    else { pon(pr, mirarA(pr, f, 0.5)); pr.cabeza.asiente = Math.min(pr.cabeza.asiente, 0.2); SPK(pr, [T.g12, "g12", 0.65]); }
    return parpa(pr, t, Q ? -1 : T.q1 + 0.02);
  }
  return null;
}
