const crearMonoOK = 1;
scene.background = new THREE.Color(0x35507e);
{ const h = new THREE.HemisphereLight(0xf0f4ff, 0x6a6a78, 1.9); scene.add(h); const d = new THREE.DirectionalLight(0xffffff, 1.9); d.position.set(2, 4, 4); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); Object.assign(d.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3 }); d.shadow.bias = -0.0008; d.shadow.normalBias = 0.01; scene.add(d); const r = new THREE.DirectionalLight(0xbcd4ff, 1.1); r.position.set(-2, 3, -4); scene.add(r); }
const piso = mesh(new THREE.PlaneGeometry(20, 20), mat(0xcdbf9f, 0.95)); piso.rotation.x = -Math.PI / 2; scene.add(piso);
const RR = Object.fromEntries(Object.entries(REYES).map(([k, v]) => [k, crearRey(v)]));
const cam1 = crearCamello(); scene.add(cam1.raiz); for (const k in RR) scene.add(RR[k].raiz);
const cv0 = mat(C.g, 0.45), cv1 = mat(C.gd, 0.5); const mp = crearMonopatin(cv0, cv1); scene.add(mp);
// t = modelo*10 + vista (0 frente, 1 = 3/4, 2 perfil, 3 espalda) + variante*0.1
window.__tresRender = (t) => {
  const k = Math.floor(t / 10 + 1e-6), v = Math.floor(t % 10 + 1e-6), va = Math.round((t % 1) * 10), ang = [0, 0.7, 1.5708, Math.PI][v] ?? 0;
  const n = ["melchor", "gaspar", "baltasar"][k];
  for (const q in RR) RR[q].raiz.visible = q === n || k === 6; cam1.raiz.visible = k === 3 || k === 4 || k === 7; mp.visible = k === 5; piso.visible = k !== 3;
  const cerca = va >= 5; let c;
  if (n) { const p = RR[n]; const po = [{}, { boca: { sonrisa: 0.1, abierta: 0.8, ancho: 1 } }, { cabeza: { asiente: 0.4 }, ...BRAZOS.celular }, { boca: { sonrisa: 0.8, abierta: 0, ancho: 1.05 }, ojos: { abiertos: 1, feliz: 0.3 }, ...BRAZOS.costado }, { vuelo: 1, t: 1, ...BRAZOS.apoyado }][va % 5]; p.poner({ giro: -ang, ...BRAZOS.costado, t: 1, ...po }); c = cerca ? [0, 1.02, 3, 0, 0.9, 0, 40] : [0, 1.5, 1.95, 0, 1.4, 0, 30]; if (cerca) c = [0, 1.1, 3.6, 0, 0.85, 0, 34]; }
  else if (k === 3) { cam1.poner({ giro: -ang, t: va * 0.2, mastica: va === 1 ? 1 : 0, parpado: [0.42, 0.42, 1, 0.3][va] ?? 0.42 }); c = [ang ? -0.12 : 0, 0.05, 2.0, ang ? -0.12 : 0, -0.08, 0.0, 32]; }
  else if (k === 4) { cam1.poner({ y: 2.45, giro: -ang, t: 0 }); c = [0, 1.7, 5.2, 0, 1.5, 0, 38]; }
  else if (k === 5) { mp.rotation.y = -ang; c = [0, 0.8, 1.9, 0, 0.45, 0, 36]; }
  else { let i = 0; for (const q in RR) RR[q].poner({ x: (i++ - 1) * 0.85, giro: 0, ...BRAZOS.costado, t: 1 }); c = [0, 1.35, 4.6, 0, 0.95, 0, 32]; }
  if (window.__cam) c = window.__cam; ponerC(c);
  for (const q in RR) RR[q].ojoLejano(camera.position); renderer.render(scene, camera);
};
function ponerC(v) { camera.position.set(v[0], v[1], v[2]); camera.fov = v[6]; camera.updateProjectionMatrix(); camera.lookAt(v[3], v[4], v[5]); }
window.__tresRender(0);
