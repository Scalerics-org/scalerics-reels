// =====================================================================================================
// LOS PERSONAJES (Gustavo, Susana, Rulo y Tito). La señora del fijo no aparece: solo su voz y su living.
// =====================================================================================================
const R0 = 0.3, CC0 = R0 * 0.92;
function gorro(per, color = C.navy3) {
  const g = new THREE.Group(); g.position.set(0, CC0 + 0.055, -0.01); g.rotation.x = -0.12; per.cabeza.add(g);
  const m = mat(color, 0.95);
  g.add(mesh(new THREE.SphereGeometry(R0 * 1.07, 32, 14, 0, Math.PI * 2, 0, Math.PI * 0.5), m, 0, 0.02, 0));
  const dob = mesh(new THREE.CylinderGeometry(R0 * 1.1, R0 * 1.12, 0.1, 32, 1, true), m, 0, 0.04, 0); dob.material = m.clone(); dob.material.side = THREE.DoubleSide; dob.material.color.multiplyScalar(0.85); g.add(dob);
  for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; g.add(caja(0.012, 0.09, 0.012, dob.material, Math.sin(a) * R0 * 1.115, 0.04, Math.cos(a) * R0 * 1.115, 0.004)); }
  return sombras(g);
}
// el lápiz de carpintero apoyado sobre la oreja izquierda de Gustavo
function lapizOreja(per) {
  const g = new THREE.Group(); g.position.set(R0 * 1.07, CC0 + 0.06, -0.05); g.rotation.set(Math.PI / 2 + 0.1, 0, 0.1); per.cabeza.add(g);
  const cu = mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.2, 8), mat(0xd9b44a, 0.6), 0, 0, 0); cu.scale.x = 0.7; g.add(cu);
  const pu = mesh(new THREE.ConeGeometry(0.0145, 0.035, 8), mat(0xe8dcc0, 0.7), 0, 0.117, 0); pu.scale.x = 0.7; g.add(pu);
  g.add(mesh(new THREE.ConeGeometry(0.005, 0.014, 6), M.navy, 0, 0.131, 0));
  return sombras(g);
}
const parp = (...ts) => ts.filter((v) => typeof v === "number" && !Number.isNaN(v)).map(r2);
const gustavo = crearPersonaje({ nombre: "Gustavo", piel: PIEL.media, pelo: 0x3a3330, peinado: "texturado", texturaAlto: 0.35, cejasColor: 0x2e2724, cejaGruesa: true,
  barba: 0x3a3330, barbaLarga: 0.35, barbaOpacidad: 0.35, barbaBigote: false, mejillasBajas: true,
  camisa: MARCA.cr, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false, cuelloAlto: 0.09, chaleco: { color: MARCA.navy2, botones: MARCA.g },
  pantalon: 0x3a3f4a, zapatos: 0x3b2a20, panza: 1.08, nariz: 0.062, mejillas: 0xd08a72, alto: 1.03,
  dedos: true, parpadeoCada: 999, parpadeosExtra: parp(T.p3 + 0.7, T.p4gc + 0.25, T.q1 + 0.9, T.c + 0.2) });
const LAPIZ = lapizOreja(gustavo);
{ const pm = mat(0x3a3330, 0.9); const nuca = mesh(new THREE.SphereGeometry(R0 * 1.035, 36, 16, Math.PI * 1.5 - 1.42, 2.84, Math.PI * 0.2, Math.PI * 0.46), pm, 0, CC0 + 0.01, -0.012); nuca.scale.set(1, 0.98, 0.97); gustavo.cabeza.add(nuca);
  semilla = 41; for (let i = 0; i < 17; i++) { const a = Math.PI * 1.5 - 1.35 + (i / 16) * 2.7, e = -0.38 + az() * 0.08, r = R0 * 1.03; const m = mesh(new THREE.SphereGeometry(1, 10, 8), pm, r * -Math.cos(a) * Math.cos(e), CC0 + 0.01 + R0 * 0.97 * Math.sin(e), r * Math.sin(a) * Math.cos(e) * 0.97 - 0.012); m.scale.set(0.05, 0.045 + az() * 0.02, 0.022); m.lookAt(m.position.clone().multiplyScalar(2).setY(m.position.y)); m.scale.set(0.05, 0.045, 0.022); gustavo.cabeza.add(m); } }
{ const mq = mat(0x0f1a2e, 0.8); for (const [y, r] of [[0.12, 0.262], [0.24, 0.266], [0.35, 0.252]]) { const a = mesh(new THREE.TorusGeometry(r, 0.008, 5, 40, Math.PI * 2 - 0.75), mq, 0, y, 0); a.rotation.set(Math.PI / 2, 0, Math.PI / 2 + 0.375); a.scale.y = 0.86; gustavo.cuerpo.add(a); } }
// Susana (la de ferreteria-encargo / ferreteria-gremio): ~60, pelo corto canoso con volumen, saco de lana verde oscuro sobre
// blusa crema. En su casa, sin la cartera.
const susana = crearPersonaje({ nombre: "Susana", piel: PIEL.clara, pelo: 0xd2cfc8, peinado: "texturado", texturaAlto: 1.1, cejasColor: 0x9a948a, cejaFina: true,
  pestanas: 0x2a2424, cuelloFino: true, camisa: MARCA.cr, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false, cuelloAlto: 0.05,
  labiosPegados: true, campera: { color: 0x365f28, cuello: 0x2b4d20, cierre: 0x2b4d20, abierta: true },
  pantalon: MARCA.navy2, zapatos: 0x3b2a20, panza: 1.04, nariz: 0.05, mejillas: 0xe8968a, labios: 0xa8555a, aros: MARCA.cr, alto: 0.95,
  dedos: true, parpadeoCada: 999, parpadeosExtra: parp(1.3, T.p2 + 0.9) });
{
  const pm = mat(0xd2cfc8, 0.85), pm2 = mat(0xbdb9b1, 0.9);
  const sobreC = (m, azi, el, k) => { const r = R0 * k; m.position.set(Math.sin(azi) * Math.cos(el) * r, CC0 + Math.sin(el) * r, Math.cos(azi) * Math.cos(el) * r); m.lookAt(m.position.clone().multiplyScalar(2).setY(m.position.y + Math.sin(el) * 0.3)); };
  for (let i = 0; i < 14; i++) { const azi = Math.PI * 0.45 + (i / 13) * Math.PI * 1.1, el = 0.05 + (i % 2) * 0.22; const m = mesh(new THREE.SphereGeometry(1, 14, 10), i % 3 ? pm : pm2); m.scale.set(0.1, 0.11, 0.035); sobreC(m, azi, el, 1.0); susana.cabeza.add(m); }
  for (let i = 0; i < 11; i++) { const azi = -1.15 + (i / 10) * 2.3, el = 0.5 + (i % 2) * 0.07; const m = mesh(new THREE.SphereGeometry(1, 14, 10), i % 3 ? pm : pm2); m.scale.set(0.085, 0.06, 0.03); sobreC(m, azi, el, 1.02); susana.cabeza.add(m); }
  susana.cuerpo.traverse((o) => { if (o.isMesh && o.geometry.type === "TubeGeometry" && Math.abs(o.geometry.parameters.radius - 0.017) < 1e-4) { const pr = o.geometry.parameters; o.geometry = new THREE.TubeGeometry(pr.path, 24, 0.03, 8); } });
  susana.cuerpo.traverse((o) => { if (o.isMesh && o.geometry.type === "LatheGeometry") { o.parent.scale.set(1.035, 1, 1.05); } });
  sombras(susana.raiz);
}
// Rulo (ELENCO.rulo): el sanitario, ~45, rulos canosos cortos, camisa de trabajo navy con tiradores crema. Mojado en P4: el
// pelo más oscuro, gotas en la cabeza y una gota que le cae de la nariz.
const rulo = crearPersonaje({ ...ELENCO.rulo, dedos: true, parpadeoCada: 999, parpadeosExtra: parp(T.p1s + 0.6, T.p4r + 0.5, T.q2 + 1.0, T.q3 + 1.0) });
{
  const tm = mat(MARCA.cr, 0.7);
  for (const s of [-1, 1]) {
    const cu = new THREE.CatmullRomCurve3([V3(s * 0.115, 0.02, 0.262), V3(s * 0.125, 0.2, 0.262), V3(s * 0.13, 0.36, 0.225), V3(s * 0.135, 0.47, 0.12), V3(s * 0.135, 0.5, 0.0), V3(s * 0.12, 0.44, -0.14), V3(s * 0.08, 0.28, -0.24), V3(s * 0.03, 0.04, -0.262)]);
    rulo.cuerpo.add(mesh(new THREE.TubeGeometry(cu, 40, 0.014, 6), tm));
    rulo.cuerpo.add(caja(0.04, 0.03, 0.016, M.metal, s * 0.117, 0.05, 0.268, 0.004));
  }
  sombras(rulo.raiz);
}
// el pelo mojado: los materiales del pelo de Rulo (los que tienen su color) se oscurecen; gotas pegadas al pelo y a la cara
const PELOS = new Set([0xa9a6a0, new THREE.Color(0xa9a6a0).multiplyScalar(0.86).getHex()]), PELO_RULO = [];
rulo.cabeza.traverse((o) => { if (o.isMesh && !Array.isArray(o.material) && o.material.color && PELOS.has(o.material.color.getHex()) && PELO_RULO.indexOf(o.material) < 0) PELO_RULO.push(o.material); });
const PELO_SECO = PELO_RULO.map((m) => m.color.clone());
const GOTAS_R = new THREE.Group(); rulo.cabeza.add(GOTAS_R); GOTAS_R.visible = false;
{ semilla = 77; for (let i = 0; i < 14; i++) { const a = -1.2 + az() * 2.4, e = 0.25 + az() * 0.6, r = R0 * 1.08; const m = new THREE.Mesh(geoGota, AGUA_M); m.position.set(Math.sin(a) * Math.cos(e) * r, CC0 + Math.sin(e) * r, Math.cos(a) * Math.cos(e) * r); m.scale.set(0.012, 0.016, 0.012); GOTAS_R.add(m); }
  for (const [x, y] of [[0.12, 0.18], [-0.13, 0.12], [0.06, 0.05], [-0.1, 0.28]]) { const m = new THREE.Mesh(geoGota, AGUA_M); m.position.set(x, y, 0.275); m.scale.set(0.01, 0.015, 0.006); GOTAS_R.add(m); } }
function mojarRulo(k) {
  PELO_RULO.forEach((m, i) => m.color.copy(PELO_SECO[i]).multiplyScalar(1 - 0.42 * k));
  GOTAS_R.visible = k > 0.5;
}
// Tito (el de corralon-camion): albañil ~65, gorro de lana navy con borde crema, campera crema empolvada
const tito = crearPersonaje({ nombre: "Tito", piel: PIEL.morena, pelo: 0xb9b6b0, peinado: "costados", cejasColor: 0xd8d4cc, cejaGruesa: true, mejillasBajas: true,
  camisa: MARCA.cr2, mangas: "largas", cuello: MARCA.navy3, cuelloBotones: false, cuelloAlto: 0.08,
  campera: { color: MARCA.cr, cuello: MARCA.navy3, cierre: 0xb4b2a3, abierta: false },
  pantalon: 0x5a5550, zapatos: 0x3b2a20, panza: 1.05, nariz: 0.066, mejillas: 0xa8604a, alto: 0.97,
  dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
{ const gt = gorro(tito, C.navy3); const ar = mesh(new THREE.TorusGeometry(R0 * 1.115, 0.018, 8, 40), mat(C.cr, 0.8), 0, 0.085, 0); ar.rotation.x = Math.PI / 2; gt.add(ar); }
{ const mp = mat(0xc9c6bd, 0.95); for (const [x, y, z, s] of [[0.11, 0.24, 0.225, 0.05], [-0.07, 0.1, 0.245, 0.04], [0.05, -0.02, 0.25, 0.035], [-0.15, 0.3, 0.18, 0.03]]) { const d = mesh(new THREE.SphereGeometry(1, 12, 8), mp, x, y, z); d.scale.set(s, s * 0.75, 0.012); d.lookAt(d.position.clone().multiplyScalar(3)); d.scale.set(s, s * 0.75, 0.012); tito.cuerpo.add(d); } }
const TODOS = [gustavo, susana, rulo, tito];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh && o.material !== AGUA_M) { o.castShadow = true; o.receiveShadow = false; } }); }
for (const m of GOTAS_R.children) m.castShadow = false;

// ---- avatares para las pantallas: la cara del personaje 3D en un círculo ----
const AVATAR = {};
{
  const rt = new THREE.WebGLRenderTarget(256, 256); rt.texture.colorSpace = THREE.SRGBColorSpace;
  const esc = new THREE.Scene();
  esc.add(new THREE.HemisphereLight(0xffffff, 0x8a8a8a, 2.2)); const dl = new THREE.DirectionalLight(0xffffff, 1.6); dl.position.set(1, 2, 3); esc.add(dl);
  const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 20);
  const leer = (per, fondo, alto = 0.25, lejos = 1.6, cara = CARA.sonrisa) => {
    esc.background = new THREE.Color(fondo);
    const padre = per.raiz.parent; esc.add(per.raiz);
    per.poner({ x: 0, y: 0, z: 0, giro: 0, ...cara, ...BRAZOS.costado, t: 0 });
    per.raiz.updateMatrixWorld(true);
    const c = per.cabeza.localToWorld(V3(0, alto, 0));
    cam.position.set(c.x + 0.12, c.y + 0.04, c.z + lejos); cam.lookAt(c.x, c.y - 0.03, c.z);
    renderer.setRenderTarget(rt); renderer.render(esc, cam); renderer.setRenderTarget(null);
    const px = new Uint8Array(256 * 256 * 4); renderer.readRenderTargetPixels(rt, 0, 0, 256, 256, px);
    const cv = document.createElement("canvas"); cv.width = cv.height = 256; const x = cv.getContext("2d");
    const id = x.createImageData(256, 256);
    for (let y = 0; y < 256; y++) id.data.set(px.subarray((255 - y) * 1024, (256 - y) * 1024), y * 1024);
    x.putImageData(id, 0, 0);
    if (padre) padre.add(per.raiz); else esc.remove(per.raiz);
    return cv;
  };
  AVATAR.gustavo = leer(gustavo, 0x5ce611, 0.25, 1.6);
  AVATAR.rulo = leer(rulo, 0xcfeebc, 0.27, 1.7);
  rt.dispose();
}
