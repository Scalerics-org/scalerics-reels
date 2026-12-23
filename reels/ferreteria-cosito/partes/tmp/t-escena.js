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
// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const R0 = 0.3, CC0 = R0 * 0.92;
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.12, parpadeosExtra: [] });
const supC = (az, el, k = 1) => V3(R0 * k * Math.sin(az) * Math.cos(el), CC0 + R0 * 0.97 * k * Math.sin(el), R0 * 0.95 * k * Math.cos(az) * Math.cos(el));
// Gustavo (el de ferreteria-google): chaleco navy, lápiz en la oreja
const gustavo = mkP({ nombre: "Gustavo", piel: PIEL.media, pelo: 0x3a3330, peinado: "texturado", texturaAlto: 0.35, cejasColor: 0x2e2724, cejaGruesa: true,
  barba: 0x3a3330, barbaLarga: 0.35, barbaOpacidad: 0.35, barbaBigote: false, mejillasBajas: true,
  camisa: MARCA.cr, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false, cuelloAlto: 0.09, chaleco: { color: MARCA.navy2, botones: MARCA.g },
  pantalon: 0x3a3f4a, zapatos: 0x3b2a20, panza: 1.08, nariz: 0.062, mejillas: 0xd08a72, alto: 1.03 });
const LAPIZ = (() => { const g = new THREE.Group(); g.position.set(R0 * 1.05, CC0 + 0.115, -0.015); g.rotation.set(0.55, 0, 0.12); gustavo.cabeza.add(g); const cu = mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.2, 8), mat(0xd9b44a, 0.6)); cu.scale.x = 0.7; g.add(cu); const pu = mesh(new THREE.ConeGeometry(0.0145, 0.035, 8), mat(0xe8dcc0, 0.7), 0, 0.117, 0); pu.scale.x = 0.7; g.add(pu); g.add(mesh(new THREE.ConeGeometry(0.005, 0.014, 6), M.navy, 0, 0.131, 0)); return g; })();
{ const pm = mat(0x3a3330, 0.9); const nuca = mesh(new THREE.SphereGeometry(R0 * 1.035, 36, 16, Math.PI * 1.5 - 1.42, 2.84, Math.PI * 0.2, Math.PI * 0.46), pm, 0, CC0 + 0.01, -0.012); nuca.scale.set(1, 0.98, 0.97); gustavo.cabeza.add(nuca); }
// la variante dormida: el cachete izquierdo inflado, la comisura caída y el baberito verde con la cadenita
const CACHETE = mesh(new THREE.SphereGeometry(1, 32, 24), gustavo.cabeza.children[0].material); CACHETE.position.copy(supC(-0.74, -0.36, 0.86)); CACHETE.scale.set(0.112, 0.1, 0.1); gustavo.cabeza.add(CACHETE);
const RUBOR = mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshStandardMaterial({ color: 0xd8705f, roughness: 0.8, transparent: true, opacity: 0.5, depthWrite: false }));
{ const n = V3(-0.6, -0.02, 0.8).normalize(); RUBOR.position.copy(CACHETE.position).add(V3(n.x * 0.112, n.y * 0.1, n.z * 0.1)); RUBOR.quaternion.setFromUnitVectors(V3(0, 0, 1), n); RUBOR.scale.set(0.05, 0.04, 0.012); gustavo.cabeza.add(RUBOR); }
const MEJ_D = gustavo.cabeza.children.find((o) => o.isMesh && o !== RUBOR && o.material.opacity === 0.55 && o.position.x < 0);   // la mejilla de siempre se esconde debajo del cachete
const BOCA_G = gustavo.cabeza.children.find((o) => o.isGroup && o.children.length === 3 && o.children[0].geometry?.type === "TubeGeometry");
const BABERO = new THREE.Group(); gustavo.cuerpo.add(BABERO);
{ const bm = new THREE.MeshStandardMaterial({ color: C.g, roughness: 0.75, side: THREE.DoubleSide });
  const b = mesh(new THREE.CylinderGeometry(0.262, 0.312, 0.345, 40, 1, true, -0.72, 1.44), bm, 0, 0.302, 0.0); b.scale.z = 0.94; BABERO.add(b);
  const r = mesh(new THREE.CylinderGeometry(0.314, 0.316, 0.018, 40, 1, true, -0.72, 1.44), new THREE.MeshStandardMaterial({ color: C.gd, roughness: 0.7, side: THREE.DoubleSide }), 0, 0.135, 0); r.scale.z = 0.94; BABERO.add(r);
  for (const s of [-1, 1]) { const cu = new THREE.CatmullRomCurve3([V3(s * 0.165, 0.462, 0.195), V3(s * 0.155, 0.54, 0.11), V3(s * 0.115, 0.575, -0.02), V3(0, 0.58, -0.1)]); BABERO.add(mesh(new THREE.TubeGeometry(cu, 20, 0.006, 6), M.metal)); BABERO.add(caja(0.035, 0.04, 0.02, M.metal, s * 0.165, 0.455, 0.198, 0.005)); } }
const MANCHA = mesh(new THREE.SphereGeometry(1, 20, 12), mat(0x2f8a06, 0.4), -0.09, 0.33, 0.25); MANCHA.scale.set(0.035, 0.05, 0.012); MANCHA.rotation.y = -0.35; BABERO.add(MANCHA);
function dormido(on) { CACHETE.visible = RUBOR.visible = BABERO.visible = on; if (MEJ_D) MEJ_D.scale.x = on ? 0.0001 : 0.065; if (BOCA_G) { BOCA_G.rotation.z = on ? 0.2 : 0; } }
// Susana (la de ferreteria-gremio)
const susana = mkP({ nombre: "Susana", piel: PIEL.clara, pelo: 0xd2cfc8, peinado: "texturado", texturaAlto: 1.1, cejasColor: 0x9a948a, cejaFina: true,
  pestanas: 0x2a2424, cuelloFino: true, camisa: MARCA.cr, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false, cuelloAlto: 0.05,
  campera: { color: 0x365f28, cuello: 0x2b4d20, cierre: 0x2b4d20, abierta: true },
  pantalon: MARCA.navy2, zapatos: 0x3b2a20, panza: 1.04, nariz: 0.05, mejillas: 0xe8968a, labios: 0xa8555a, aros: MARCA.navy2, alto: 0.95 });
{
  const pm = mat(0xd2cfc8, 0.85), pm2 = pm;
  const sobreC = (m, azi, el, k) => { const r = R0 * k; m.position.set(Math.sin(azi) * Math.cos(el) * r, CC0 + Math.sin(el) * r, Math.cos(azi) * Math.cos(el) * r); m.lookAt(m.position.clone().multiplyScalar(2).setY(m.position.y + Math.sin(el) * 0.3)); };
  for (let i = 0; i < 14; i++) { const azi = Math.PI * 0.45 + (i / 13) * Math.PI * 1.1, el = 0.05 + (i % 2) * 0.22; const m = mesh(new THREE.SphereGeometry(1, 14, 10), i % 3 ? pm : pm2); m.scale.set(0.1, 0.11, 0.035); sobreC(m, azi, el, 1.0); susana.cabeza.add(m); }
  for (let i = 0; i < 11; i++) { const azi = -1.15 + (i / 10) * 2.3, el = 0.5 + (i % 2) * 0.07; const m = mesh(new THREE.SphereGeometry(1, 14, 10), i % 3 ? pm : pm2); m.scale.set(0.085, 0.06, 0.03); sobreC(m, azi, el, 1.02); susana.cabeza.add(m); }
  susana.cuerpo.traverse((o) => { if (o.isMesh && o.geometry.type === "TubeGeometry" && Math.abs(o.geometry.parameters.radius - 0.017) < 1e-4) { const pr = o.geometry.parameters; o.geometry = new THREE.TubeGeometry(pr.path, 24, 0.03, 8); } });
  susana.cuerpo.traverse((o) => { if (o.isMesh && o.geometry.type === "LatheGeometry") o.parent.scale.set(1.035, 1, 1.05); });
}
// Nahuel (nuevo, ~22): trigueño, pelo castaño oscuro texturado con volumen, remera crema y delantal de trabajo verde
const NAHUEL = { nombre: "Nahuel", mejillasBajas: true, piel: PIEL.trigueña, pelo: 0x4a2f20, peinado: "texturado", texturaAlto: 1.35, cejasColor: 0x3b2618,
  camisa: MARCA.cr, mangas: "cortas", cuello: null, cuelloAlto: 0.05, delantal: 0x365f28, delantalBorde: MARCA.g, pantalon: 0x2c4268, zapatos: 0x2a2220, panza: 0.94, nariz: 0.05, mejillas: 0xc9785e, alto: 1.0 };
const nahuel = mkP(NAHUEL);
// la dentista (nueva, ~40): ambo crema con cuello verde, pelo negro recogido, barbijo puesto, lupas en la frente y guantes
const DENTISTA = { nombre: "Dentista", mejillasBajas: true, piel: 0xe2b08a, pelo: 0x231b1a, peinado: "rodete", rodeteAtras: 0.42, cejasColor: 0x231b1a, cejaFina: true, pestanas: 0x1a1414, cuelloFino: true,
  camisa: 0xf6f5ee, mangas: "largas", cuello: MARCA.g, cuelloBotones: false, cuelloAlto: 0.07, franja: MARCA.g, pantalon: 0xf6f5ee, zapatos: MARCA.cr, nariz: 0.045, mejillas: 0xe0917d, panza: 0.98, alto: 1.0 };
const dentista = mkP(DENTISTA);
const BARB = new THREE.Group(); dentista.cabeza.add(BARB);
{
  const bm = new THREE.MeshStandardMaterial({ color: 0xbfdfe8, roughness: 0.9, side: THREE.DoubleSide }), bo = mat(0x93c0ce, 0.9);
  // una cáscara que cubre de la nariz al mentón, con pliegues y una punta sobre la nariz
  const geo = new THREE.SphereGeometry(1, 56, 30, Math.PI / 2 - 1.18, 2.36, Math.PI * 0.5, Math.PI * 0.33), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(x, z); const n = Math.exp(-(a * a) / 0.09) * Math.exp(-Math.pow((y + 0.08) / 0.2, 2)) * 0.2, pl = 0.012 * Math.sin(y * 34) * Math.exp(-(a * a) / 0.8); const k = 1 + n + pl; p.setXYZ(i, x * k, y, z * k); }
  geo.computeVertexNormals(); const m = mesh(geo, bm, 0, CC0 + 0.012, 0); m.scale.set(R0 * 1.045, R0 * 1.03, R0 * 1.03); BARB.add(m); BARB.userData.tela = m;
  const pts = []; for (let i = 0; i <= 24; i++) { const a = -1.18 + (i / 24) * 2.36, n = 1 + Math.exp(-(a * a) / 0.09) * 0.17; pts.push(V3(Math.sin(a) * R0 * 1.05 * n, CC0 + 0.012, Math.cos(a) * R0 * 1.035 * n)); } BARB.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.007, 6), bo));
  for (const s of [-1, 1]) for (const [y0, y1] of [[0.01, 0.06], [-0.16, -0.06]]) { const cu = new THREE.CatmullRomCurve3([supC(s * 1.17, y0 / R0, 1.035), supC(s * 1.34, (y0 + y1) / 2 / R0, 1.05), supC(s * 1.5, y1 / R0 + 0.1, 1.07)]); BARB.add(mesh(new THREE.TubeGeometry(cu, 10, 0.006, 6), M.blanco)); }
}
const LUPAS = new THREE.Group(); dentista.cabeza.add(LUPAS);
{ const v = mesh(new THREE.TorusGeometry(R0 * 1.06, 0.014, 8, 48), M.navy2, 0, CC0 + 0.155, -0.012); v.rotation.x = Math.PI / 2 - 0.12; v.scale.set(0.9, 0.9, 1); LUPAS.add(v);
  for (const s of [-1, 1]) { const g = new THREE.Group(); g.position.copy(supC(s * 0.27, 0.72, 1.06)); g.lookAt(V3(g.position.x * 1.3, g.position.y + 0.35, g.position.z + 1)); LUPAS.add(g); const c = cil(0.044, 0.038, 0.05, M.navy2, 24); c.rotation.x = Math.PI / 2; g.add(c); const l = cil(0.034, 0.034, 0.006, mat(0x9fd0de, 0.1, { metalness: 0.2 }), 24); l.rotation.x = Math.PI / 2; l.position.z = 0.025; g.add(l); } }
const LATEX = mat(0xdfeef2, 0.5);
for (const b of dentista.brazos) b.mano.traverse((o) => { if (o.isMesh) o.material = LATEX; });
const TODOS = [gustavo, susana, nahuel, dentista];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
BARB.userData.tela.castShadow = false;
// las manos abiertas (reemplazan el puño): Susana dibuja en el aire; los dedos de Gustavo cruzados; las de los insertos
const PALMA_S = [crearManoAbierta(PIEL.clara), crearManoAbierta(PIEL.clara, true)]; PALMA_S.forEach((p) => scene.add(p));
const conBrazo = (g, manga) => { const m = mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.8, 16), mat(manga, 0.6), 0.14, -0.55, -0.035); m.rotation.z = 0.25; m.castShadow = false; g.add(m); return g; };
// la mano de Gustavo que sostiene el celular (Q3i): la palma atrás, cuatro dedos que asoman por el borde izquierdo y el pulgar por el derecho
const manoG = new THREE.Group(); scene.add(manoG);
{ const m = mat(PIEL.media, 0.55); const pa = mesh(new THREE.SphereGeometry(1, 24, 18), m, 0.004, -0.062, -0.03); pa.scale.set(0.052, 0.05, 0.024); manoG.add(pa);
  for (let i = 0; i < 4; i++) { const c = new THREE.CatmullRomCurve3([V3(-0.02, -0.036 - i * 0.0195, -0.026), V3(-0.054, -0.032 - i * 0.0195, -0.016), V3(-0.0565, -0.03 - i * 0.0195, 0.003), V3(-0.047, -0.029 - i * 0.0195, 0.013)]); manoG.add(mesh(new THREE.TubeGeometry(c, 16, 0.0088, 12), m)); manoG.add(mesh(new THREE.SphereGeometry(0.0088, 14, 12), m, -0.047, -0.029 - i * 0.0195, 0.013)); }
  { const c = new THREE.CatmullRomCurve3([V3(0.02, -0.085, -0.02), V3(0.054, -0.068, -0.01), V3(0.059, -0.042, 0.004), V3(0.05, -0.016, 0.013)]); manoG.add(mesh(new THREE.TubeGeometry(c, 20, 0.0112, 14), m)); manoG.add(mesh(new THREE.SphereGeometry(0.0112, 14, 12), m, 0.05, -0.016, 0.013)); }
  const mg = cil(0.036, 0.046, 0.4, mat(MARCA.cr, 0.7), 24); mg.position.set(0.03, -0.31, -0.04); mg.rotation.z = 0.12; manoG.add(mg); const pu = mesh(new THREE.TorusGeometry(0.036, 0.009, 10, 28), mat(MARCA.cr, 0.7), 0.006, -0.112, -0.04); pu.rotation.x = Math.PI / 2; manoG.add(pu); }
const manoC = manoG.clone(); scene.add(manoC); manoC.children.slice(-2).forEach((o) => (o.visible = false)); manoC.add(mesh(new THREE.SphereGeometry(0.033, 20, 14), mat(PIEL.media, 0.55), 0.006, -0.108, -0.028));   // la misma mano, en el cuerpo de Gustavo
for (let i = 0; i < 4; i++) { const y = -0.034 - i * 0.0195, m = mat(PIEL.media, 0.55), c = new THREE.CatmullRomCurve3([V3(0.026, y - 0.006, -0.05), V3(-0.012, y - 0.002, -0.058), V3(-0.046, y + 0.002, -0.04), V3(-0.0565, y + 0.004, -0.008)]); manoC.add(mesh(new THREE.TubeGeometry(c, 20, 0.0092, 12), m)); manoC.add(mesh(new THREE.SphereGeometry(0.0092, 12, 10), m, 0.026, y - 0.006, -0.05)); }   // de atrás se ven los cuatro dedos que rodean el celular
const manoS = crearManoDedo(PIEL.clara, 0x365f28); manoS.traverse((o) => { if (o.isMesh && o.geometry.type === "CylinderGeometry") o.visible = false; }); scene.add(manoS);        // el índice de Susana sobre la tablet
// el pulgar de Gustavo (Q3): un puño con el pulgar arriba no hace falta: se ve en la cara
// el chorrito de mate: un hilo continuo (un tubo que se rehace por tiempo) de la comisura al babero
const CHORRO = mesh(new THREE.BufferGeometry(), new THREE.MeshPhysicalMaterial({ color: 0xb4bd7c, roughness: 0.15, clearcoat: 0.8, transparent: true, opacity: 0.9 })); scene.add(CHORRO); CHORRO.castShadow = false;
// ---- las manos que agarran, señalan o pellizcan ----
const MG = { flotN: crearMano(PIEL.trigueña, "agarre", 0.0085), flotG: crearMano(PIEL.media, "agarre", 0.0085), flotS: crearMano(PIEL.clara, "agarre", 0.0085), mate: crearMano(PIEL.media, "agarre", 0.062), pinza: crearMano(PIEL.clara, "pinza"), indS: crearMano(PIEL.clara, "indice"), indD: crearMano(0xdfeef2, "indice"), indD2: crearMano(0xdfeef2, "indice"), sonda: crearMano(0xdfeef2, "agarre", 0.0055), tubo: crearMano(PIEL.trigueña, "agarre", 0.02), cel: crearMano(PIEL.media, "agarre", 0.012), gav: crearMano(PIEL.media, "agarre", 0.012) };
const SONDA = new THREE.Group(); scene.add(SONDA); { SONDA.add(cil(0.0055, 0.0055, 0.24, M.metal, 10)); const e = mesh(new THREE.SphereGeometry(1, 16, 10), M.metal, 0, 0.13, 0.008); e.scale.set(0.02, 0.02, 0.005); SONDA.add(e); sombras(SONDA); }
for (const s of [-1, 1]) { const pts = [[0.485, 0.17], [0.44, 0.235], [0.36, 0.262], [0.24, 0.288], [0.12, 0.296]].map(([y, r]) => V3(s * Math.sin(0.36) * r, y, Math.cos(0.36) * r * 0.87)); gustavo.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 30, 0.02, 10), M.navy2)); }   // la solapa del chaleco: borde limpio
// el delantal: la pechera unida a la cintura (quedaba un triángulo de remera)
nahuel.cuerpo.add(((p) => { p.rotation.x = -0.16; p.castShadow = false; return p; })(caja(0.215, 0.12, 0.05, mat(0x365f28, 0.72), 0, 0.335, 0.168, 0.012)));
// el chaleco de Gustavo y el saco de Susana: el borde de arriba un poco más ancho que el torso (los dos se cruzaban en dientes)
for (const per of [gustavo, susana]) per.cuerpo.traverse((o) => { if (!o.isMesh || o.geometry.type !== "LatheGeometry" || o === per.cuerpo.children[0]) return; const p = o.geometry.attributes.position; for (let k = 0; k < p.count; k++) { const y = p.getY(k); if (y > 0.4) { const q = 1 + 0.16 * Math.min(1, (y - 0.4) / 0.05); p.setX(k, p.getX(k) * q); p.setZ(k, p.getZ(k) * q); } } p.needsUpdate = true; o.geometry.computeVertexNormals(); });
// ================= DÓNDE ESTÁ CADA UNO =================
const SUS_1 = { x: -0.26, z: 0.62 }, NAH_1 = { x: 0.26, z: -0.74 };
const SUS_3 = { x: -0.74, z: 0.62 }, NAH_3 = { x: -0.74, z: -0.62 };       // a los lados del aro (P3)
const NAH_4 = { x: 0.08, z: -1.25 }, GUS_4 = { x: -0.9, z: -1.2 };       // la 115 entre los dos
const GUS_C = { x: 0, z: -0.78 };
const ARO_M = V3(0.55, MOS.h + ARO_r, 0.0);                             // el aro en el mostrador
const TAB_POS = V3(0.78, MOS.h, -0.06);
const DEN = { x: CX + 0.3, z: -0.62 };                                  // al lado del sillón
const PILETA = V3(CX + 0.92, 1.16, 0.62);                              // la boca de la canilla
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
GL.s1 = crearGlobo(["¿Tenés el [cosito]", "del coso?"], 80);
GL.n2 = crearGlobo(["¿Qué [coso?]"], 100);
GL.s3 = crearGlobo(["El del", "[cosito.]"], 92);
GL.g5 = crearGlobo(["¿Joa?"], 108);
GL.n6 = crearGloboTel(["Jefe, Susana quiere", "el [cosito] del coso."], 66);
GL.g7 = crearGlobo(["¡El [jlo-ta-jó!]"], 100);
GL.n8 = crearGlobo(["¿El [qué?]"], 104);
GL.d9 = crearGlobo(["El [flotador.]"], 96);
GL.n10 = crearGlobo(["¡Ah!", "¡El [flotador!]"], 94);
GL.s11 = crearGlobo(["Es para la", "[cisterna,] m'hijo."], 82);
GL.s12 = crearGlobo(["Ahí [hago pie.]"], 96);
GL.g13 = crearGlobo(["[Ejtaba] ahí."], 96);
GL.n15 = crearGlobo(["¿Cuál de estos", "[cositos?]"], 84);
GL.n15l = crearGlobo(["¿Cuál de estos [cositos?]"], 62);
GL.s16 = crearGlobo(["¡[Ese] coso!"], 104);
GL.n17 = crearGlobo(["Gaveta [115.]"], 90);
GL.s18 = crearGlobo(["Y ese otro,", "para [mi nieto.]"], 84);
{ const L = ["Ya que está…", "¿tiene el [cosito]", "de esta canilla?"]; GL.d20a = crearGlobo(L.slice(0, 1), 80); GL.d20 = crearGlobo(L, 78); }
GL.d21 = crearGlobo(["¿Y me hace", "[precio?]"], 88);
GL.g22 = crearGlobo(["Ñaj ñoj ñajñaj."], 88);
GL.d23 = crearGlobo(["Justo [eso]", "no se le entendió."], 78);
GL.p4a = null; delete GL.p4a;
const ROJO = "#ee9a90";
const ROT_ = {
  g144: crearRotulo([["144 gavetas", null, 84]], 70),
  p4a: crearRotulo([["5 clientes que se fueron:", null, 62], ["$ 3.060", ROJO, 128]], 56),
  p4b: crearRotulo([["18 mañanas sin Gustavo:", null, 62], ["$ 55.080", ROJO, 128]], 56),
  q1: crearRotulo([["Busca por el nombre", null, 66], ["que usa la gente", "#5ce611", 72]], 62),
  q3: crearRotulo([["Llamadas a Gustavo:", null, 66], ["0", "#5ce611", 120]], 58),
};
// el ticket de Q2
const TICKET = crearTarjeta(860, 400, (x, w, h) => { x.textBaseline = "middle"; x.fillStyle = "#0b1220"; const f = (y, a, b, p, px) => { x.font = F(p, px); x.textAlign = "left"; x.fillText(a, 44, y); x.textAlign = "right"; x.fillText(b, w - 44, y); }; f(74, "Flotador de cisterna", "$ 650", 700, 54); f(160, "Flotador de pileta", "$ 450", 700, 54); x.strokeStyle = "#0b1220"; x.lineWidth = 5; x.setLineDash([16, 14]); x.beginPath(); x.moveTo(40, 218); x.lineTo(w - 40, 218); x.stroke(); x.setLineDash([]); x.fillStyle = "#5ce611"; rr(x, 24, 246, w - 48, 128, 30); x.fillStyle = "#0b1220"; x.font = F(900, 84); x.textAlign = "left"; x.fillText("Total", 54, 314); x.textAlign = "right"; x.fillText("$ 1.100", w - 160, 314); tilde(x, w - 92, 312, 66, "#0b1220", 17); }, { fondo: "#ffffff" });
// ================= CÁMARA =================
let planoActual = "P1";
const CAM_0 = [0.95, 1.5, 3.75, -0.06, 1.36, -0.1, 41];          // el cuadro 0 (y Q1): Susana a la izquierda, Nahuel a la derecha, la pared
const CAM_1N = [0.12, 1.5, 1.0, 0.33, 1.46, -0.8, 46];           // Nahuel
const CAM_1T = [0.17, 1.5, 1.2, 0.375, 1.44, -0.8, 48];         // Nahuel con el tubo
const CAM_1S = [0.95, 1.5, -0.6, -0.265, 1.36, 0.715, 47];           // Susana, desde el lado de Nahuel
const CAM_2 = [CX + 0.35, 1.3, 3.5, CX - 0.12, 1.22, -0.2, 42];    // el consultorio
const CAM_2G = [CX + 0.42, 1.45, 1.7, CX - 0.4, 1.33, -0.25, 44]; // Gustavo cerca
const CAM_2D = [CX + 0.35, 1.42, 2.75, CX + 0.08, 1.36, -0.45, 42]; // la dentista y Gustavo que la señala
const CAM_3 = [2.22, 1.88, 0.0, 0.0, 1.31, 0.0, 59];               // el aro en el medio
const CAM_3S = [1.05, 1.6, -0.5, -0.66, 1.3, 0.56, 44];            // Susana detrás del aro
const CAM_4G = [-0.44, 1.85, 1.75, -0.455, 1.52, -1.25, 54];
const CAM_4M = [-0.8, 1.45, 0.5, -0.98, 1.32, -1.2, 44];
const CAM_Q1N = [1.0, 1.5, 1.85, 0.5, 1.33, -0.5, 44];
const CAM_Q1S = [1.15, 1.52, -0.75, -0.3, 1.34, 0.62, 44];
const CAM_Q1G = [-0.02, 1.5, 1.7, -0.04, 1.33, -0.9, 49];
const CAM_Q2 = [0.1, 1.55, 3.0, -0.72, 1.5, 0.0, 56];
const CAM_Q2T = [0.3, 1.45, 3.0, -0.185, 1.12, 0.66, 56];
const CAM_Q3 = CAM_2;
const CAM_Q3C = [CX + 0.62, 1.42, 2.6, CX + 0.5, 1.36, -0.2, 47];   // la canilla en primer término, la dentista atrás
const CAM_Q3P = [CX + 0.14, 1.45, 2.8, CX - 0.18, 1.36, -0.35, 48];
const CAM_C = [-0.05, 1.5, 1.7, -0.07, 1.03, -0.8, 53];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, [[0, ...CAM_0], [T.p1n, ...push(CAM_0, 0.07)]]],
  ["P1n", T.p1n, [[T.p1n, ...CAM_1N], [T.p1s, ...push(CAM_1N, 0.05)]]],
  ["P1s", T.p1s, [[T.p1s, ...CAM_1S], [T.p2, ...push(CAM_1S, 0.07)]]],
  ["P2", T.p2, [[T.p2, ...CAM_2], [T.p2g, ...push(CAM_2, 0.07)]]],
  ["P2g", T.p2g, [[T.p2g, ...CAM_2G], [T.p2k, ...push(CAM_2G, 0.09)]]],
  ["P2k", T.p2k, [[T.p2k, ...CAM_1T], [T.p2d, ...push(CAM_1T, 0.03)]]],
  ["P2d", T.p2d, [[T.p2d, ...CAM_2D], [T.p2l, ...push(CAM_2D, 0.05)]]],
  ["P2l", T.p2l, [[T.p2l, ...push(CAM_1T, 0.03)], [T.p3, ...push(CAM_1T, 0.07)]]],
  ["P3", T.p3, [[T.p3, ...CAM_3], [T.p3s, ...push(CAM_3, 0.03)]]],
  ["P3s", T.p3s, [[T.p3s, ...CAM_3S], [T.p4, ...push(CAM_3S, 0.09)]]],
  ["P4", T.p4, "libreta"],
  ["P4g", T.p4g, [[T.p4g, ...CAM_4G], [T.p4m, ...push(CAM_4G, 0.03)]]],
  ["P4m", T.p4m, [[T.p4m, ...CAM_4M], [P1, ...push(CAM_4M, 0.12)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_0], [T.q1b, ...push(CAM_0, 0.07)]]],
  ["Q1b", T.q1b, "buscador"],
  ["Q1n", T.q1n, [[T.q1n, ...CAM_Q1N], [T.q1s, ...push(CAM_Q1N, 0.04)]]],
  ["Q1s", T.q1s, [[T.q1s, ...CAM_Q1S], [T.q1f, ...push(CAM_Q1S, 0.06)]]],
  ["Q1f", T.q1f, "ficha"],
  ["Q1g", T.q1g, [[T.q1g, ...CAM_Q1G], [T.q2, ...push(CAM_Q1G, 0.04)]]],
  ["Q2", T.q2, [[T.q2, ...CAM_Q2], [T.q2t, ...push(CAM_Q2, 0.02)]]],
  ["Q2t", T.q2t, [[T.q2t, ...CAM_Q2T], [T.q3, ...push(CAM_Q2T, 0.05)]]],
  ["Q3", T.q3, [[T.q3, ...CAM_Q3], [T.q3c, ...push(CAM_Q3, 0.06)]]],
  ["Q3c", T.q3c, [[T.q3c, ...CAM_Q3C], [T.q3i, ...push(CAM_Q3C, 0.04)]]],
  ["Q3i", T.q3i, "celular"],
  ["Q3p", T.q3p, [[T.q3p, ...CAM_Q3P], [T.c, ...push(CAM_Q3P, 0.04)]]],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.06)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
