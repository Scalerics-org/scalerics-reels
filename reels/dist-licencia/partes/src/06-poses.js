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
// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.1, parpadeosExtra: [] });
const ruben = mkP(ELENCO.ruben);
const ruso = mkP({ ...ELENCO.ruso, dedos: false, camisa: 0x2b4775, cuello: 0x2b4775 })   // (r1) remera azul más clara: el brazo negro se perdía contra el camión;
const nico = mkP({ ...ELENCO.empleado, cortoMechas: true });
const hector = mkP({ ...ELENCO.hector, lentesCerca: 1.05 });
// el Héctor que vuelve de la playa: quemado, con la marca blanca de los lentes, remera, bermuda, ojotas, toalla y sombrero
const QUEMADO = 0xd9774f;
const hectorP = mkP({ ...ELENCO.hector, nombre: "HéctorP", piel: QUEMADO, mejillas: 0xc85a3c, camisa: 0xefeee5, mangas: "cortas", cuello: 0x5ce611, cuelloBotones: false, pantalon: null, zapatos: 0x1d2f51, boina: null, chaleco: null, lentes: null, lentesFinos: false });
const TODOS = [ruben, ruso, nico, hector, hectorP];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
{ // las dos franjas crema del chaleco del Ruso (de dist-camion)
  const fm = mat(C.cr, 0.35, { emissive: 0xefeee5, emissiveIntensity: 0.15 }), P = ELENCO.ruso.panza;
  for (const [y, r] of [[0.14, 0.235 * P], [0.3, 0.2357]]) { const rr2 = r * 1.07 + 0.013; const f = mesh(new THREE.LatheGeometry([new THREE.Vector2(rr2, y - 0.024), new THREE.Vector2(rr2, y + 0.024)], 36, 0.34, Math.PI * 2 - 0.68), fm, 0, 0, 0); f.scale.z = 0.86; f.material.side = THREE.DoubleSide; ruso.cuerpo.add(f); }
}
// el pelo de Rubén (la herradura de bolitas canosas) y el bigote que se esconde de nuca
{
  const per = ruben, corona = per.cabeza.children.find((o) => o.isMesh && o.geometry.type === "SphereGeometry" && Math.abs((o.geometry.parameters.phiLength || 0) - Math.PI * 1.14) < 1e-3); if (corona) corona.visible = false;
  const pm = mat(PELO.canoso, 0.85), pm2 = mat(0xa9a6a0, 0.85), R0 = 0.3, CC0 = R0 * 0.92, bola = new THREE.SphereGeometry(1, 16, 12); semilla = 21;
  const fila = (n, a0, a1, e0, eK, s0, sK, h) => { for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, w = Math.sin(Math.PI * u), a2 = lerp(a0, a1, u) + (az() - 0.5) * 0.07, e2 = e0 + eK * w + (az() - 0.5) * 0.09, sz = s0 + sK * w + 0.008 * az(), k = 0.975; const m = mesh(bola, (i + n) % 4 ? pm : pm2, R0 * k * Math.sin(a2) * Math.cos(e2), CC0 + R0 * 0.97 * k * Math.sin(e2), R0 * 0.95 * k * Math.cos(a2) * Math.cos(e2)); m.scale.set(sz, sz * h, sz); per.cabeza.add(m); } };
  fila(26, 1.5, Math.PI * 2 - 1.5, -0.1, 0.0, 0.02, 0.017, 1.3); fila(9, 2.4, Math.PI * 2 - 2.4, -0.25, -0.02, 0.019, 0.01, 1.15);
  per.bigote = []; per.cabeza.traverse((o) => { if (o.isMesh && o.material.color && (o.material.color.getHex() === PELO.gris || o.material.color.getHex() === ELENCO.ruben.cejasColor)) per.bigote.push(o); });
}
function deNuca(per) { per.cabeza.updateMatrixWorld(true); const h = per.cabeza.getWorldPosition(V3(0, 0, 0)), f = V3(0, 0, 1).transformDirection(per.cabeza.matrixWorld), c = camera.position.clone().sub(h); f.y = c.y = 0; return f.normalize().dot(c.normalize()) < 0.1; }
// el sombrero de paja (de dist-vacaciones, más chico)
const pajaT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#dcc897"; x.fillRect(0, 0, w, h); x.strokeStyle = "#c6ae78"; x.lineWidth = 6; for (let i = -h; i < w; i += 22) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + h, h); x.stroke(); } x.strokeStyle = "#e8d9b0"; x.lineWidth = 4; for (let i = 0; i < w + h; i += 22) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i - h, h); x.stroke(); } });
pajaT.wrapS = pajaT.wrapT = THREE.RepeatWrapping; pajaT.repeat.set(3, 1); const PAJA = new THREE.MeshStandardMaterial({ map: pajaT, roughness: 0.9 });
function crearSombrero(cintaC) { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(0.27, 0.315, 0.2, 32), PAJA, 0, 0.1, 0)); const c = mesh(new THREE.SphereGeometry(0.27, 28, 8, 0, Math.PI * 2, 0, Math.PI / 2), PAJA, 0, 0.2, 0); c.scale.set(1, 0.28, 1); g.add(c); g.add(mesh(new THREE.CylinderGeometry(0.316, 0.324, 0.06, 32), mat(cintaC, 0.7), 0, 0.035, 0)); g.add(mesh(new THREE.CylinderGeometry(0.47, 0.49, 0.018, 40), PAJA, 0, 0, 0)); const b = mesh(new THREE.TorusGeometry(0.48, 0.012, 6, 48), mat(0xc6ae78, 0.9)); b.rotation.x = Math.PI / 2; g.add(b); return sombras(g); }
const SOMB_R = crearSombrero(0x1f3254); ruben.cabeza.add(SOMB_R);
{ // Héctor de la playa
  const H = hectorP, R0 = 0.3, CC0 = R0 * 0.92, sup = (a, e, k = 1) => V3(R0 * k * Math.sin(a) * Math.cos(e), CC0 + R0 * 0.97 * k * Math.sin(e), R0 * 0.95 * k * Math.cos(a) * Math.cos(e));
  const claro = mat(0xf6d6bc, 0.6);
  for (const s of [-1, 1]) { const m = mesh(new THREE.SphereGeometry(1, 28, 16), claro); m.position.copy(sup(s * 0.35, 0.07, 0.968)); m.lookAt(sup(s * 0.35, 0.07, 3)); m.scale.set(0.108, 0.1, 0.016); H.cabeza.add(m); const pt = []; for (let i = 0; i <= 6; i++) pt.push(sup(s * lerp(0.62, 1.42, i / 6), 0.07, 1.0)); H.cabeza.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pt), 14, 0.0085, 6), claro)); }
  H.cabeza.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([sup(-0.12, 0.07, 1.0), sup(0, 0.09, 1.0), sup(0.12, 0.07, 1.0)]), 8, 0.009, 6), claro));
  const s = crearSombrero(0x5ce611); s.position.set(0, 0.47, -0.02); s.rotation.set(-0.16, 0, 0.06); H.cabeza.add(s);
  const piv = []; H.raiz.traverse((o) => { if (!o.isMesh && Math.abs(o.position.y - H.CADERA) < 1e-6 && Math.abs(Math.abs(o.position.x) - 0.1) < 1e-6) piv.push(o); });
  const bm = mat(0x2f6fb0, 0.8), bf = mat(0xefeee5, 0.8); for (const p of piv) { p.add(mesh(new THREE.CylinderGeometry(0.098, 0.112, 0.27, 20), bm, 0, -0.12, 0)); p.add(mesh(new THREE.CylinderGeometry(0.1115, 0.1135, 0.03, 20), bf, 0, -0.235, 0)); }
  const zs = []; H.raiz.traverse((o) => { if (o.isMesh && o.material.color && o.material.color.getHex() === 0x1d2f51) zs.push(o); });
  const pielM = mat(QUEMADO, 0.6);
  for (const z of zs) { z.visible = false; const pie = z.parent; pie.add(mesh(rbox(0.105, 0.055, 0.2, 0.024), pielM, 0, 0.055, 0.04)); for (let i = 0; i < 5; i++) pie.add(mesh(new THREE.SphereGeometry(i ? 0.014 : 0.018, 10, 8), pielM, -0.038 + i * 0.019, 0.05, 0.146 - i * 0.004)); pie.add(mesh(rbox(0.13, 0.026, 0.27, 0.012), M.g, 0, 0.013, 0.04)); for (const q of [-1, 1]) { const t = mesh(new THREE.CapsuleGeometry(0.009, 0.075, 4, 8), M.navy, q * 0.028, 0.088, 0.072); t.rotation.set(1.15, 0, q * 0.55); pie.add(t); } }
  // la toalla al hombro
  const tt = lienzo(128, 256, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; for (let i = 0; i < 4; i++) x.fillRect(0, 14 + i * 64, w, 26); x.fillStyle = "#1f3254"; for (let i = 0; i < 4; i++) x.fillRect(0, 48 + i * 64, w, 8); }), tm = new THREE.MeshStandardMaterial({ map: tt, roughness: 0.95 });
  const sh = new THREE.Shape(); const G = new THREE.Group(); G.position.set(0.19, 0.0, 0); H.cuerpo.add(G); const pts = [V3(0, 0.12, 0.262), V3(0, 0.3, 0.225), V3(0, 0.46, 0.13), V3(0, 0.525, 0), V3(0, 0.46, -0.13), V3(0, 0.3, -0.225), V3(0, 0.08, -0.262)]; const cu = new THREE.CatmullRomCurve3(pts), pos = [], uv = [], idx = []; for (let i = 0; i <= 40; i++) { const p = cu.getPoint(i / 40); for (const k of [-1, 1]) { pos.push(k * 0.085, p.y - (k > 0 ? 0.03 : 0), p.z); uv.push(k > 0 ? 1 : 0, (i / 40) * 2); } if (i < 40) { const e = i * 2; idx.push(e, e + 1, e + 2, e + 1, e + 3, e + 2); } } tt.wrapT = THREE.RepeatWrapping; tm.side = THREE.DoubleSide; const ge = new THREE.BufferGeometry(); ge.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); ge.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); ge.setIndex(idx); ge.computeVertexNormals(); G.add(mesh(ge, tm));
}
const MATE = crearMate(); MATE.scale.setScalar(1.1); scene.add(MATE); MATE.visible = false;
const FIDEOS = crearFideos(); FIDEOS.scale.setScalar(1.55); scene.add(FIDEOS);
// las manos (reemplazan el puño donde se ve): D = derecha, I = izquierda
const PALMAS = {}; for (const [k, per] of [["r", ruben], ["u", ruso], ["h", hector], ["p", hectorP], ["n", nico]]) { PALMAS[k + "D"] = crearManoAbierta(per.cfg.piel); PALMAS[k + "I"] = crearManoAbierta(per.cfg.piel, true); scene.add(PALMAS[k + "D"], PALMAS[k + "I"]); }
const TOQUE = { rD: crearManoToque(ELENCO.ruben.piel), rI: crearManoToque(ELENCO.ruben.piel, true), uI: crearManoToque(ELENCO.ruso.piel, true) }; for (const k in TOQUE) scene.add(TOQUE[k]);
const AGARRE = { rD: crearManoAgarra(ELENCO.ruben.piel, false, 1.0, 1.1, 0.95), hD: crearManoAgarra(ELENCO.hector.piel, false, 0.9, 0.9, 0.95), rI: crearManoAgarra(ELENCO.ruben.piel, true, 1.0, 1.1, 0.95) }; for (const k in AGARRE) scene.add(AGARRE[k]);
const PUNOS = [ruso, ruso].map((p) => { const g = crearPunoVolante(p.cfg.piel); scene.add(g); return g; });
const CINTOS = [crearCinturon(ruso, 1, 0x7d8ba3), crearCinturon(ruben, -1, 0x7d8ba3)];
// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
const VC = (c) => V3(c[0], c[1], c[2]), AC = (c) => ({ x: c[0], z: c[2] });
const mirarA = (pr, m, lim = 0.5, alto = 1.36) => mirar(pr.x, pr.z, pr.giro, m, alto + (pr.y || 0), lim);
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
const conMira = (pr, m, lim) => { const q = mirarA(pr, m, lim); pr.cabeza = q.cabeza; pr.ojos = { ...pr.ojos, ...q.ojos }; return pr; };
function parado(x, z, t, cam, hacia, k, m, extra = {}, lim = 0.5) { const pr = BASE(x, z, 0, t); pr.giro = cheat(x, z, hacia.x, hacia.z, cam, k); conMira(pr, m, lim); return cara(pr, extra); }
const parpa = (pr, t, ...ts) => { for (const a of ts) { const f = (t - a) / 0.13; if (f > 0 && f < 1) pr.ojos = { ...pr.ojos, abiertos: pr.ojos.abiertos * (1 - Math.sin(f * Math.PI)) }; } return pr; };
const aCuerpoDe = (per, pr, w) => { per.poner({ ...pr }); return aCuerpo(per, w); };
const JARRAS = (pr) => { pr.manoI = [0.27, 0.07, 0.07]; pr.codoI = [1, -0.1, -0.35]; pr.manoD = [-0.27, 0.07, 0.07]; pr.codoD = [-1, -0.1, -0.35]; return pr; };
const CAIDOS = (pr) => { pr.manoI = [0.29, -0.07, 0.06]; pr.manoD = [-0.29, -0.07, 0.06]; return pr; };
const E_NADA = { ojos: { abiertos: 0.8, feliz: 0 }, cejas: { alto: 0.05, ang: 0 }, boca: { sonrisa: 0.0, ancho: 0.9 } };                    // el Ruso: nada
const E_NOENT = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.5, ang: 0.15, asim: 0.5 }, boca: { sonrisa: -0.1, ancho: 0.72, abierta: 0.26 } };       // no entiende, en serio
const E_OFEN = { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.0, ang: -0.55 }, boca: { sonrisa: -0.4, ancho: 0.85 } };
const E_CONF = { ojos: { abiertos: 0.95, feliz: 0.45 }, cejas: { alto: 0.35, ang: 0, asim: 0.3 }, boca: { sonrisa: 0.85, ancho: 1.1 } };
const E_CAIDO = { ojos: { abiertos: 0.66, feliz: 0 }, cejas: { alto: 0.2, ang: 0.6 }, boca: { sonrisa: -0.5, ancho: 0.9 } };
const E_YO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.75, ang: 0.35 }, boca: { sonrisa: -0.15, ancho: 0.72 } };                  // "¿a mí?"
const E_ORG = { ojos: { abiertos: 0.9, feliz: 0.5 }, cejas: { alto: 0.55, ang: 0 }, boca: { sonrisa: 0.95, ancho: 1.1 } };
const E_TIERNO = { ojos: { abiertos: 0.95, feliz: 0.25 }, cejas: { alto: 0.45, ang: 0.75 }, boca: { sonrisa: 0.45, ancho: 0.95 } };
const HX = CX + LOC.hec, HOJA_W = V3(HX, 1.75, 0);
const enCab = (per, lado, t) => { const pr = BASE(BX + lado * 0.5, 0.02, 0, t); pr.quien = per; pr.sentado = 1; pr.y = 0.14; pr.inclina = 0; return pr; };
const aroW = (a, s = 0) => VOLANTE.localToWorld(V3(0.21 * Math.sin(-a), 0.21 * Math.cos(-a), -s));
const pasaU = (t) => { const z = ((T_FILA(t) % 6.7) + 6.7) % 6.7; return z / 6.7; };         // 0-1: por dónde va el local que pasa por la ventanilla
const T_FILA = (t) => (t - T.q2) * 5.2 + 1.2;

function poseRuben(t, pa) {
  if (pa === "P1" || pa === "P1d") {
    const S = V3(CX, 2.2, 0), pr = parado(CX + 0.6, 0.85, t, CAM_P1, { x: CX - 0.1, z: 0.1 }, 0.95, S, E_NOENT, 0.34); JARRAS(pr);
    if (pa === "P1d") { const u = eio(sg(t, T.u3 + 0.35, T.u3 + 0.6)), m = mirarMix(mirarA(pr, V3(CX - 0.62, 1.4, 0.9), 0.5), mirarA(pr, VC(CAM_P1), 0.55), u); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos }; if (u > 0.5) cara(pr, { ojos: { abiertos: 0.62, feliz: 0 }, cejas: { alto: 0.1, ang: 0, asim: 0.6 }, boca: { sonrisa: -0.4, ancho: 0.85 } }); }
    return parpa(pr, t, 1.1);
  }
  if (pa === "P1r") { const pr = parado(CX + 0.6, 0.85, t, CAM_1R, { x: CX - 0.62, z: 0.9 }, 0.8, V3(CX - 0.55, 1.42, 1.3), E_NOENT); JARRAS(pr); pr.cabeza.ladea = -0.07; SPK(pr, [T.r2, "r2", 0.75]); return pr; }
  if (pa === "P2a" || pa === "P2b") { const X = CX + (pa === "P2a" ? LOC.sus : LOC.wal), pr = BASE(X + 0.46, 1.0, Math.PI + 0.12, t); CAIDOS(pr); const u = pa === "P2b" ? 1 : 0; pr.cabeza = { giro: 0, asiente: -0.12 + 0.3 * u * eio(sg(t, T.p2b + 0.7, T.p2b + 1.2)), ladea: 0.05 + 0.06 * u }; pr.inclina = 0.02 + 0.12 * u; pr.manoI = [0.27, -0.09, 0.05 + 0.1 * u]; pr.manoD = [-0.27, -0.09, 0.05 + 0.1 * u]; pr.y = -0.03 * u; return pr; }
  if (pa === "P3a") {
    // camina confiado de espaldas a la persiana; se da vuelta
    const g = eio(sg(t, T.gira, T.gira + 0.42)), u = sg(t, T.p3a - 0.2, T.gira), pr = BASE(HX + 0.2, lerp(1.35, 2.0, u), 0, t); pr.paso = 1 - eio(sg(t, T.gira - 0.2, T.gira)); pr.giro = -Math.PI * 0.86 * g; pr.pasoVel = 8;
    const d = eio(sg(t, T.r4 - 0.05, T.r4 + 0.2)) * (1 - g); pr.manoD = lerpV([-0.29, -0.06, 0.08], [-0.36, 0.5, 0.34], d); pr.codoD = [-1, -0.7, 0]; pr.manoI = [0.29, -0.06, 0.08]; pr.cabeza = { giro: -0.12 * g, asiente: -0.02 - 0.08 * g, ladea: 0.03 }; pr.ojos.x = -0.1; cara(pr, E_CONF); SPK(pr, [T.r4, "r4", 0.75]); return pr;
  }
  if (pa === "P3d" || pa === "Q3d") {
    const Q = pa === "Q3d", pr = parado(HX + 0.44, 0.75, t, CAM_P3, { x: HX, z: 0.1 }, 0.66, V3(HX, 2.1, 0), Q ? { ojos: { abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.4, ang: 0.1, asim: 0.3 }, boca: { sonrisa: 0.15, ancho: 0.9 } } : E_YO, 0.6); CAIDOS(pr); return pr;
  }
  if (["P3r1", "P3r2", "P3r3", "Q3r1", "Q3r2"].includes(pa)) {
    // el punto de vista del cartel: Rubén le habla a la hoja
    const pr = BASE(HX + 0.06, 1.8, Math.PI, t), W = VC(CAM_POV); pr.giro = giroA(pr.x, pr.z, W.x, W.z) + 0.1; conMira(pr, V3(W.x + 0.03, W.y - 0.06, W.z), 0.6); CAIDOS(pr);
    if (pa === "P3r1") { cara(pr, E_OFEN); pr.inclina = 0.1; pr.cabeza.ladea = 0.05; pr.ojos = { ...pr.ojos, y: 0.05 }; pr.manoI = [0.24, 0.34, 0.34]; pr.codoI = [1, -0.6, 0]; SPK(pr, [T.r6, "r6", 0.9]); }
    if (pa === "P3r2") { cara(pr, E_YO); const u = eio(sg(t, T.r8 - 0.1, T.r8 + 0.1)); pr.manoD = lerpV([-0.29, 0.0, 0.1], [-0.17, 0.27, 0.31], u); pr.codoD = [-1, -0.5, 0.1]; pr.inclina = -0.04 * u; const v = sg(t, T.r8 + LEN.r8, T.p3i3); pr.ojos = { ...pr.ojos, y: lerp(0.05, -0.55, eio(sg(v, 0.35, 0.65))) }; SPK(pr, [T.r8, "r8", 0.7]); parpa(pr, t, T.r8 + LEN.r8 + 0.12); }
    if (pa === "P3r3") { pr.x -= 0.1; cara(pr, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.35, ang: 0.4 }, boca: { sonrisa: -0.55, ancho: 0.7 } }); pr.manoD = [-0.17, 0.27, 0.31]; pr.codoD = [-1, -0.5, 0.1]; pr.inclina = -0.08; pr.cabeza.asiente = -0.03; pr.ojos = { ...pr.ojos, x: 0, y: -0.2 }; }
    if (pa === "Q3r1") { cara(pr, E_ORG); const u = eio(sg(t, T.q3r1 + 0.05, T.q3r1 + 0.3)), w = Math.sin(sg(t, T.q3r1 + 0.3, T.q3i2) * Math.PI * 2) * 0.03; pr.manoD = lerpV([-0.25, 0.1, 0.2], [-0.14, 0.37 + w, 0.26], u); pr.manoI = lerpV([0.25, 0.1, 0.2], [0.14, 0.37 + w, 0.26], u); pr.codoD = [-1, -0.4, 0]; pr.codoI = [1, -0.4, 0]; pr.inclina = -0.06; pr.cabeza.asiente = -0.1; pr.cabeza.giro += 0.1; }
    if (pa === "Q3r2") {
      const u = sg(t, T.q3r2, T.q4), a = t < T.q3r2 + 0.16 ? 0 : t < T.q3r2 + 0.4 ? 0.5 : t < T.q3r2 + 0.52 ? 0.12 : 0.36;
      cara(pr, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.7, ang: 0.5 }, boca: { sonrisa: -0.1, ancho: 0.72, abierta: a } }); pr.ojos = { ...pr.ojos, x: u > 0.62 ? 0.5 : 0, y: u > 0.62 ? 0.35 : 0 }; pr.cabeza.ladea = 0.05; parpa(pr, t, T.q3r2 + 0.34); }
    return pr;
  }
  if (pa === "P3m") { const pr = parado(HX + 0.62, 0.95, t, CAM_3M, { x: HX - 0.55, z: 0.8 }, 0.5, V3(HX - 0.55, 1.42, 0.8), { ojos: { abiertos: 0.62, feliz: 0 }, cejas: { alto: 0.05, ang: -0.1, asim: 0.55 }, boca: { sonrisa: -0.45, ancho: 0.85 } }, 0.7); CAIDOS(pr); return parpa(pr, t, T.p3m + 0.5); }
  if (pa === "P4") { const pr = parado(MX + 0.62, 1.1, t, CAM_P4, { x: MX, z: -0.4 }, 0.76, V3(MX, 1.6, -0.4), E_CAIDO, 0.5); CAIDOS(pr); return pr; }
  if (pa === "P4r") {
    const pr = parado(MX + 0.12, 1.1, t, CAM_4R, AC(CAM_4R), 0, VC(CAM_4R), E_CAIDO); pr.giro -= 0.18; const f = V3(MX - 0.2, 1.24, 1.5), u = eio(sg(t, T.r11 + LEN.r11 * 0.5, T.r11 + LEN.r11 * 0.5 + 0.25)); const m = mirarMix(mirarA(pr, f, 0.5), mirarA(pr, VC(CAM_4R), 0.5), u); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos }; pr.manoD = [-0.27, 0.44, 0.34]; pr.codoD = [-0.9, -0.8, 0]; pr.manoI = [0.29, -0.05, 0.06]; SPK(pr, [T.r11, "r11", 0.65]); return pr;
  }
  if (pa === "Q2" || pa === "Q3a") {
    const pr = enCab(ruben, -1, t); cara(pr, pa === "Q3a" ? { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.7, ang: 0.1 }, boca: { sonrisa: 0.1, ancho: 0.9 } } : E_NOENT); pr.manoI = [0.16, 0.12, 0.33]; pr.manoD = [-0.2, 0.12, 0.33]; pr.codoI = [0.9, -0.7, 0]; pr.codoD = [-0.9, -0.7, 0];
    if (pa === "Q2") { // la cabeza sigue cada persiana que pasa y vuelve de golpe; habla mirando al Ruso
      const v = pasaU(t), k = v < 0.72 ? lerp(-0.45, -1.05, v / 0.72) : lerp(-1.05, -0.45, eio((v - 0.72) / 0.28)), u = eio(sg(t, T.r14 - 0.12, T.r14 + 0.12)); pr.cabeza = { giro: lerp(k, 0.55, u), asiente: 0.0, ladea: 0.02 }; pr.ojos = { ...pr.ojos, x: lerp(-0.6, 0.6, u) }; pr.torso = lerp(-0.12, 0.05, u); if (t > T.r14 + LEN.r14) pr.boca = { sonrisa: -0.35, ancho: 0.85, abierta: 0 }; SPK(pr, [T.r14, "r14", 0.75]);
    } else { const u = eio(sg(t, T.q3a, T.q3a + 0.2)); pr.torso = -0.28 * u; pr.ladea = 0.1 * u; pr.cabeza = { giro: lerp(0.1, -0.42, u) + 0.72 * eio(sg(t, T.r16 + CORTE.r16 - 0.12, T.r16 + CORTE.r16 + 0.1)), asiente: 0, ladea: 0.04 }; pr.ojos = { ...pr.ojos, x: -0.4 + 0.7 * eio(sg(t, T.r16 + CORTE.r16 - 0.12, T.r16 + CORTE.r16 + 0.1)) }; pr.manoD = lerpV([-0.2, 0.12, 0.33], [-0.52, 0.48, 0.16], u); pr.codoD = [-0.6, -0.9, 0]; SPK(pr, [T.r16, "r16", 0.8]); }
    return pr;
  }
  if (pa.includes("i") && pa !== "P3i4" && (pa.startsWith("P3") || pa.startsWith("Q3"))) { const pr = BASE(HX + 0.04, 0.62, Math.PI, t); pr.y = nucaY(pl_cam()); pr.cabeza = { giro: 0, asiente: 0.5, ladea: 0.03 }; return pr; }
  if (pa === "Q5" || pa === "Q5b") { const r = Math.sin(t * 2.0); const pr = BASE(OX + 0.0, -1.55, 0, 0); pr.sentado = 1; pr.piernasRectas = 0.12; pr.y = 0.0; pr.inclina = -0.42; pr.cabeza = { giro: 0, asiente: -0.12 + 0.02 * r, ladea: 0.04 }; pr.aplasta = -0.02 * r; pr.ojos.abiertos = 0; pr.boca = { sonrisa: 0.4, abierta: 0, ancho: 1 }; pr.manoI = [0.1, 0.2, 0.27 + 0.006 * r]; pr.manoD = [-0.1, 0.16, 0.28 + 0.006 * r]; pr.codoI = [1, -0.4, 0]; pr.codoD = [-1, -0.4, 0]; return pr; }
  if (pa === "C") { const pr = parado(OX - 0.16, -2.35, t, CAM_C, AC(CAM_C), 0, VC(CAM_C), { ojos: { abiertos: 0.95, feliz: 0.4 }, cejas: { alto: 0.4, ang: 0.05 }, boca: { sonrisa: 0.75, ancho: 1.08 } }); pr.giro += 0.05; pr.manoI = [0.5, 0.56, 0.16]; pr.codoI = [1, -0.7, 0]; pr.manoD = [-0.27, 0.07, 0.07]; pr.codoD = [-1, -0.1, -0.35]; SPK(pr, [T.r23, "r23", 0.62]); return parpa(pr, t, T.c + 1.55); }
  return null;
}
function poseRuso(t, pa) {
  if (pa === "P1" || pa === "P1d") {
    const pr = parado(CX - 0.6, 0.9, t, CAM_P1, { x: CX, z: 0.1 }, 0.72, V3(CX, 2.2, 0), E_NADA, 0.42); pr.manoI = aCuerpoDe(ruso, pr, V3(CX - 0.17, 1.22, 1.17)); pr.codoI = [0.8, -0.8, 0];
    if (pa === "P1d") { const u = eio(sg(t, T.p1d + 0.02, T.p1d + 0.3)), m = mirarMix(mirarA(pr, V3(CX, 2.2, 0), 0.6), mirarA(pr, V3(CX + 0.64, 1.36, 0.95), 0.6), u); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos }; }
    SPK(pr, [T.u1, "u1", 0.55], [T.u3, "u3", 0.6]); return parpa(pr, t, 1.9);
  }
  if (pa === "P2a" || pa === "P2b") { const X = CX + (pa === "P2a" ? LOC.sus : LOC.wal), pr = BASE(X - 0.46, 1.0, Math.PI - 0.12, t); CAIDOS(pr); pr.cabeza = { giro: 0, asiente: -0.12, ladea: pa === "P2b" ? 0.12 * eio(sg(t, T.p2b + 0.7, T.p2b + 1.1)) : 0 }; return pr; }
  if (pa === "P3d" || pa === "Q3d") {
    const pr = parado(HX - 0.44, 0.42, t, CAM_P3, { x: HX, z: 0.1 }, 0.66, V3(HX, 1.9, 0), E_NADA, 0.5); const t0 = pa === "P3d" ? T.p3d : T.q3d, u = eio(sg(t, t0 + 0.02, t0 + 0.28)); pr.y = 0.1 * u; pr.manoI = lerpV([0.29, -0.05, 0.1], aCuerpoDe(ruso, pr, V3(HX - 0.17, HOJA_Y - HH - 0.17, 0.12)), u); pr.codoI = [0.7, -0.8, 0]; pr.manoD = [-0.3, -0.07, 0.06]; return pr;
  }
  if (pa === "P3r3") { // asoma atrás del hombro: mira a Rubén, nada
    const pr = BASE(HX + 0.56, 2.5, Math.PI, t); pr.giro = giroA(pr.x, pr.z, CAM_POV[0], CAM_POV[2]) + 0.1; conMira(pr, V3(HX + 0.0, 1.5, 1.5), 0.8); cara(pr, E_NADA); return pr;
  }
  if (pa === "P3m") { const pr = parado(HX - 0.62, 0.8, t, CAM_3M, AC(CAM_3M), 0, VC(CAM_3M), E_TIERNO); pr.giro += 0.2; const q = mirarA(pr, V3(HX + 0.1, 1.0, 0.1), 0.35); pr.cabeza = { ...q.cabeza, ladea: 0.14 }; pr.ojos = { ...pr.ojos, x: 0.3, y: 0.05 }; const u = eio(sg(t, T.p3m - 0.1, T.p3m + 0.2)); pr.manoD = lerpV([-0.3, 0.1, 0.2], [0.03, 0.3, 0.3], u); pr.codoD = [-1, -0.5, 0.2]; pr.inclina = -0.03; return pr; }
  if (pa === "P4") { const pr = parado(MX - 0.62, 1.05, t, CAM_P4, { x: MX, z: -0.4 }, 0.72, V3(MX + 0.66, 1.36, 1.1), E_NADA, 0.75); CAIDOS(pr); return pr; }
  if (pa === "Q2" || pa === "Q3a") { const pr = enCab(ruso, 1, t); cara(pr, { ojos: { abiertos: 0.85, feliz: 0.2 }, cejas: { alto: 0.1, ang: 0 }, boca: { sonrisa: 0.3, ancho: 1 } }); pr.manoI = aCuerpoDe(ruso, pr, aroW(-0.92, 0.055)); pr.manoD = aCuerpoDe(ruso, pr, aroW(0.92, 0.055)); pr.codoI = [0.9, -0.7, -0.1]; pr.codoD = [-0.9, -0.7, -0.1]; pr.cabeza = { giro: -0.05, asiente: 0.02, ladea: 0 }; if (pa === "Q3a") { const u = eio(sg(t, T.r16 + 0.15, T.r16 + 0.4)); pr.cabeza.giro = -0.5 * u; pr.ojos.x = -0.5 * u; } SPK(pr, [T.u15, "u15", 1]); { const i = Math.floor((t - T.u15) * 30), e = ENV.u15[i] ?? 0; if (i >= 0) { pr.cabeza.asiente += 0.07 * e; pr.cabeza.giro = -0.22 * eio(sg(t, T.u15 - 0.1, T.u15 + 0.12)); pr.cejas = { alto: 0.1 + 0.5 * e, ang: 0 }; } } return pr; }
  if (pa === "Q4" || pa === "Q4u") {
    const pr = parado(HX + 0.46, 1.36, t, pa === "Q4" ? CAM_Q4 : CAM_4U, { x: HX - 0.5, z: -1.0 }, 0.55, V3(HX - 0.45, 1.5, -1.0), { ojos: { abiertos: 0.85, feliz: 0.35 }, cejas: { alto: 0.3, ang: 0, asim: 0.3 }, boca: { sonrisa: 0.6, ancho: 1.05 } }, 0.6);
    pr.manoI = aCuerpoDe(ruso, pr, V3(HX + 0.15, 1.19, 1.03)); pr.codoI = [0.15, -1, -0.25]; pr.manoD = [-0.29, -0.05, 0.08]; SPK(pr, [T.u20, "u20", 0.6]); return pr;
  }
  if (pa === "Q5" || pa === "Q5b") {
    const pr = parado(OX + 0.64, 0.78, t, pa === "Q5" ? CAM_Q5 : CAM_5B, { x: OX, z: 0.0 }, 0.62, V3(OX, 1.9, 0), E_NADA, 0.5); CAIDOS(pr); if (pa === "Q5b") { const u = eio(sg(t, T.u22 + LEN.u22 * 0.75, T.u22 + LEN.u22 * 0.75 + 0.3)); pr.boca.sonrisa = 0.55 * u; pr.ojos.feliz = 0.4 * u; pr.cejas = { alto: 0.3 * u, ang: 0 }; } SPK(pr, [T.u22, "u22", 0.55]); return pr;
  }
  return null;
}
function poseHector(t, pa) {
  if (pa === "Q1" || pa === "Q1h") {
    const cam = pa === "Q1" ? CAM_Q1 : CAM_1H, pr = parado(HX + 0.02, 0.55, t, cam, AC(cam), 0, VC(cam), { ojos: { abiertos: 0.9, feliz: 0.2 }, cejas: { alto: 0.2, ang: 0 }, boca: { sonrisa: 0.3, ancho: 1 } }); pr.giro += 0.12;
    const u = pa === "Q1" ? eio(sg(t, T.noti + 0.1, T.noti + 0.4)) : 1, f = V3(HX - 0.18, 1.1, 1.0); pr.manoD = lerpV([-0.29, -0.05, 0.07], [-0.2, 0.36, 0.36], u); pr.codoD = [-0.9, -0.8, 0]; const m = mirarMix(mirarA(pr, V3(HX + 0.6, 1.5, 3), 0.4), mirarA(pr, f, 0.5), u); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos };
    if (pa === "Q1" && t > T.noti + 0.45) pr.cejas = { alto: 0.7, ang: 0 };
    if (pa === "Q1h") { const v = eio(sg(t, T.h13 + CORTE.h13 - 0.15, T.h13 + CORTE.h13 + 0.1)); const m2 = mirarMix(mirarA(pr, f, 0.5), mirarA(pr, VC(cam), 0.4), v); pr.cabeza = m2.cabeza; pr.cabeza.asiente = Math.min(pr.cabeza.asiente, 0.14); pr.ojos = { ...pr.ojos, ...m2.ojos }; cara(pr, { ojos: { abiertos: 0.9, feliz: 0.45 }, cejas: { alto: 0.45, ang: 0.15 }, boca: { sonrisa: 0.8, ancho: 1.05 } }); SPK(pr, [T.h13, "h13", 0.7]); }
    return pr;
  }
  return null;
}
function poseHectorP(t, pa) {
  if (pa === "Q4") { // de adentro, de espaldas: levanta la persiana y queda duro
    const pr = BASE(HX - 0.64, -0.5, 0.0, t), y = Math.min(1.42, persY(t) + 0.03); pr.giro = 0.12; const u = eio(sg(t, T.q4 + 0.66, T.q4 + 0.94));
    pr.manoI = lerpV(aCuerpoDe(hectorP, pr, V3(HX - 0.18, y, -0.16)), [0.29, -0.04, 0.1], u); pr.manoD = lerpV(aCuerpoDe(hectorP, pr, V3(HX - 1.1, y, -0.16)), [-0.29, -0.04, 0.1], u); pr.codoI = [0.8, -0.6, -0.2]; pr.codoD = [-0.8, -0.6, -0.2]; pr.inclina = lerp(0.72, -0.03, sg(y, 0.5, 1.35)); pr.cabeza = { giro: 0.25, asiente: 0, ladea: 0 }; return pr;
  }
  if (pa === "Q4h") { const pr = parado(HX - 0.2, -0.75, t, CAM_4H, AC(CAM_4H), 0, V3(HX + 0.3, 1.5, 1.3), { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.95, ang: 0.1 }, boca: { sonrisa: 0.35, ancho: 0.95 } }); pr.giro += 0.1; pr.manoI = [0.36, 0.5, 0.2]; pr.manoD = [-0.36, 0.5, 0.2]; pr.codoI = [1, -0.6, 0]; pr.codoD = [-1, -0.6, 0]; SPK(pr, [T.h19, "h19", 0.9]); return pr; }
  return null;
}
function poseNico(t, pa) {
  if (pa !== "Q5" && pa !== "Q5b") return null;
  const pr = parado(OX - 0.64, 0.78, t, pa === "Q5" ? CAM_Q5 : CAM_5B, { x: OX, z: 0.0 }, 0.62, V3(OX, 1.9, 0), { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.75, ang: 0.1 }, boca: { sonrisa: 0.0, ancho: 0.8 } }, 0.6);
  const u = eio(sg(t, T.n21 - 0.1, T.n21 + 0.15)), m = mirarMix(mirarA(pr, V3(OX, 1.9, 0), 0.6), mirarA(pr, V3(OX + 0.74, 1.42, 0.9), 0.6), u); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos }; CAIDOS(pr); pr.inclina = 0.06; SPK(pr, [T.n21, "n21", 0.55]); return pr;
}
// los insertos de la hoja se miran por encima de la pelada de Rubén: la coronilla queda a 1580 px
const pl_cam = () => camera, nucaY = (c) => { const d = c.position.z - 0.62; return c.position.y - (((planoActual === "P3i3" ? 1500 : 1410) - 960) / 960) * d * Math.tan((c.fov * D2R) / 2) + (planoCamDy() * d) - 1.71; };
const planoCamDy = () => { const v = new THREE.Vector3(); camera.getWorldDirection(v); return v.y / -v.z; };
const persY = (t) => 0.05 + (ALTO_P - 0.12) * persU(t);
const persU = (t) => 0.17 + 0.37 * eio(sg(t, T.q4 + 0.06, T.q4 + 0.6)) + 0.46 * eo(sg(t, T.q4 + 0.52, T.q4 + 0.96));
