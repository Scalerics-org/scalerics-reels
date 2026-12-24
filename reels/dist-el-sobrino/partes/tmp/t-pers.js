// =====================================================================================================
// LOS PERSONAJES: Rubén (ELENCO.ruben), Nico (ELENCO.empleado) y Rafa (ELENCO.rafa, nuevo), con lentes y gorro de cumpleaños
// =====================================================================================================
const ruben = crearPersonaje({ ...ELENCO.ruben, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeosExtra: [1.1, r2(T.f4 + 0.5), r2(T.f6 + 0.35), r2(T.p3s + 0.7), r2(T.q3 + 0.55), r2(T.f21 + 0.9)] });
const nico = crearPersonaje({ ...ELENCO.empleado, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeosExtra: [2.75, r2(T.f4 + 1.1), r2(T.r7 + 0.8), r2(T.r14 + 0.5), r2(T.f21 + 0.5), r2(T.r22 + 1.2)] });
const rafa = crearPersonaje({ ...ELENCO.rafa, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeosExtra: [r2(T.r5 + 0.3), r2(T.f8 - 0.42), r2(T.r22 + 0.5)] });
{
  const R0 = 0.3, CC0 = R0 * 0.92, sup = (a, e, k = 1) => V3(R0 * k * Math.sin(a) * Math.cos(e), CC0 + R0 * 0.97 * k * Math.sin(e), R0 * 0.95 * k * Math.cos(a) * Math.cos(e));
  // los lentes: dos aros navy adelante de la nariz (no la atraviesan), el puente apoyado y las patillas
  const aro = new THREE.TorusGeometry(0.088, 0.0105, 12, 40), nm = mat(C.navy2, 0.3), KL = 1.17; rafa.lentesM = [];
  for (const s of [-1, 1]) { const g = new THREE.Group(), p = sup(s * 0.35, 0.075, KL); g.position.copy(p); g.lookAt(sup(s * 0.14, 0.05, 3)); g.add(mesh(aro, nm)); g.children[0].scale.set(1.03, 0.92, 1); rafa.cabeza.add(g); g.updateMatrix();
    const q = V3(s * 0.09, 0.012, 0).applyMatrix4(g.matrix), pat = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([q, sup(s * 0.98, 0.1, 1.12), sup(s * 1.42, 0.07, 1.04)]), 16, 0.0075, 6), nm); rafa.cabeza.add(pat); rafa.lentesM.push({ s, g, pat }); }
  { const a = V3(0.086, 0.018, 0).applyMatrix4(rafa.lentesM[0].g.matrix), b = V3(-0.086, 0.018, 0).applyMatrix4(rafa.lentesM[1].g.matrix), m = a.clone().lerp(b, 0.5).add(V3(0, 0.012, 0.004)); rafa.cabeza.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a, m, b]), 12, 0.0095, 8), nm)); }
  const oj = rafa.ojoLejano; rafa.ojoLejano = (cam) => { oj(cam); const h = rafa.cabeza.getWorldPosition(V3(0, 0, 0)), f = V3(0, 0, 1).transformDirection(rafa.cabeza.matrixWorld), c = cam.clone().sub(h); f.y = c.y = 0; const x = V3(1, 0, 0).transformDirection(rafa.cabeza.matrixWorld), ang = f.angleTo(c), lado = Math.sign(x.dot(c)) || 1; for (const L of rafa.lentesM) { L.g.visible = !(ang > 0.75 && L.s !== lado); L.pat.visible = !(ang > 0.55 && L.s !== lado); } };
  // EL GORRO: cono navy con lunares verdes, borde verde y pompón crema, apoyado en el pelo y apenas torcido
  const go = new THREE.Group(); go.position.set(0.02, CC0 + R0 * 0.93, 0.0); go.rotation.set(-0.06, 0, -0.13); rafa.cabeza.add(go); rafa.gorro = go;
  const tx = lienzo(768, 512, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) { const r = 27 + j * 5; x.beginPath(); x.ellipse((i + (j % 2) * 0.5 + 0.25) * (w / 8), 90 + j * 118, r * (1.5 - j * 0.25), r * 0.82, 0, 0, 7); x.fill(); } });
  const co = new THREE.CylinderGeometry(0.008, 0.158, 0.34, 40, 1, true); go.add(mesh(co, new THREE.MeshStandardMaterial({ map: tx, roughness: 0.6, side: THREE.DoubleSide }), 0, 0.17, 0));
  go.add(mesh(new THREE.TorusGeometry(0.157, 0.0135, 10, 40), M.g, 0, 0.004, 0).rotateX(Math.PI / 2)); for (let i = 0; i < 12; i++) { const a = i * 2.4, e = (i / 12) * Math.PI - Math.PI / 2; go.add(mesh(new THREE.SphereGeometry(0.02, 10, 8), M.cr, Math.cos(a) * Math.cos(e) * 0.026, 0.348 + Math.sin(e) * 0.026, Math.sin(a) * Math.cos(e) * 0.026)); }
}
// (r2) los mechones que asomaban a través del cono del gorro: se hunden hasta quedar debajo del borde
{
  rafa.cabeza.updateMatrixWorld(true); const inv = rafa.gorro.matrixWorld.clone().invert(), eje = V3(0, 1, 0).applyEuler(rafa.gorro.rotation), v = V3(0, 0, 0);
  for (const o of rafa.cabeza.children) {
    if (!o.isMesh || !o.material.color || o.material.color.getHex() !== ELENCO.rafa.pelo || o.scale.x > 0.2) continue;
    const m = inv.clone().multiply(o.matrixWorld), P = o.geometry.attributes.position; let alto = 0;
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(m); const r = Math.hypot(v.x, v.z); if (v.y > 0.008 && r < 0.2 && r > 0.15 - 0.44 * v.y) alto = Math.max(alto, v.y); }
    if (alto) o.position.addScaledVector(eje, -(alto - 0.004));
  }
}
