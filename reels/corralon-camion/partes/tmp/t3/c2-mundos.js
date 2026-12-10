
// =====================================================================================================
// LA OBRA (x = XO): el terreno de Mónica (cimientos, primeras hiladas, la hormigonera quieta, la lona de la arena) y, del
// otro lado de la medianera de bloques (x = XO + 3,3), la obra de Tito (la montaña de arena, la hormigonera que gira). La
// calle de balasto adelante (z 4,8 a 9,5) y una fila de eucaliptos atrás.
// =====================================================================================================
const XO = 60;
const MED = { x: XO + 3.3, alto: 1.55, z0: -3.6, z1: 4.6 };
const OBRA = new THREE.Group(); scene.add(OBRA);
const ladMurT = lienzo(512, 256, (x, w, h) => { x.fillStyle = "#d8d2c0"; x.fillRect(0, 0, w, h); for (let f = 0; f < 4; f++) for (let c = -1; c < 4; c++) { x.fillStyle = (f + c) % 3 ? "#b5694f" : "#a45d45"; x.fillRect(c * 128 + (f % 2) * 64 + 5, f * 64 + 5, 118, 54); } });
ladMurT.wrapS = ladMurT.wrapT = THREE.RepeatWrapping;
const bloqT = lienzo(512, 256, (x, w, h) => { x.fillStyle = "#8f8d86"; x.fillRect(0, 0, w, h); for (let f = 0; f < 2; f++) for (let c = -1; c < 3; c++) { x.fillStyle = (f + c) % 2 ? "#bdbbb2" : "#b2b0a7"; x.fillRect(c * 256 + (f % 2) * 128 + 6, f * 128 + 6, 244, 116); } });
bloqT.wrapS = bloqT.wrapT = THREE.RepeatWrapping;
function muro(grupo, w, h, x, z, ry = 0, y0 = 0.0, tex = ladMurT, rw = 0.5, rh = 0.24, borde = M.ladrillo) {
  const t = tex.clone(); t.needsUpdate = true; t.repeat.set(w / rw, h / rh);
  const mm = new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 });
  const m = mesh(new THREE.BoxGeometry(w, h, 0.18), [borde, borde, borde, borde, mm, mm], x, y0 + h / 2, z); m.rotation.y = ry; grupo.add(m); return m;
}
{
  const g = OBRA;
  const te = mesh(new THREE.PlaneGeometry(60, 50), M.tierra, XO, 0, -2); te.rotation.x = -Math.PI / 2; te.castShadow = false; g.add(te);
  const ca = mesh(new THREE.PlaneGeometry(60, 4.7), M.balasto, XO, 0.006, 7.15); ca.rotation.x = -Math.PI / 2; ca.castShadow = false; g.add(ca);
  for (const z of [4.8, 9.5]) { const cu = mesh(new THREE.PlaneGeometry(60, 0.35), M.cuneta, XO, 0.008, z); cu.rotation.x = -Math.PI / 2; cu.castShadow = false; g.add(cu); }
  // el terreno de Mónica: la viga de cimiento, las primeras hiladas (atrás y a la izquierda), las esperas
  const viga = (w, d, x, z) => g.add(caja(w, 0.2, d, M.hormigon, x, 0.1, z, 0.01));
  viga(7.3, 0.28, XO - 0.4, -3.3); viga(0.28, 6.6, XO - 4.0, 0.0);
  muro(g, 7.2, 1.15, XO - 0.4, -3.3, 0, 0.2); muro(g, 4.0, 0.62, XO - 4.0, -1.3, Math.PI / 2, 0.2);
  for (const [x, z] of [[XO - 4.0, -3.3], [XO - 4.0, 2.6], [XO + 3.0, -3.3]]) for (const d of [-0.05, 0.05]) { const e = cil(0.012, 0.012, 1.8, M.navy3, 6); e.position.set(x + d, 0.9, z + d); g.add(e); }
  // la medianera de bloques grises (con el revoque sin hacer) entre las dos obras
  muro(g, MED.z1 - MED.z0, MED.alto, MED.x, (MED.z0 + MED.z1) / 2, Math.PI / 2, 0, bloqT, 0.8, 0.4, M.bloque);
  g.add(caja(0.24, 0.06, MED.z1 - MED.z0 + 0.04, M.hormigon, MED.x, MED.alto + 0.03, (MED.z0 + MED.z1) / 2, 0.01));
  // la obra de Tito: hiladas atrás, el andamio
  muro(g, 7.5, 1.6, XO + 7.2, -3.3, 0, 0.2); viga(7.5, 0.28, XO + 7.2, -3.3);
  { const an = new THREE.Group(); an.position.set(XO + 8.6, 0, -2.6); g.add(an);
    for (const [x, z] of [[0, 0], [1.6, 0], [0, 0.9], [1.6, 0.9]]) an.add(caja(0.06, 3.0, 0.06, M.navy3, x, 1.5, z, 0.01));
    for (const y of [1.0, 2.0]) { an.add(caja(1.7, 0.05, 0.05, M.navy3, 0.8, y, 0, 0.01)); an.add(caja(1.6, 0.04, 0.9, M.madera, 0.8, y + 0.03, 0.45, 0.01)); } }
  // los vecinos de enfrente (casas bajas del otro lado de la calle) y una fila de eucaliptos atrás de las obras
  for (const [x, w, h, c] of [[XO - 9, 6, 3.0, M.cr], [XO - 1.5, 6.5, 3.3, M.cr2], [XO + 6, 6, 2.9, M.cr]]) g.add(caja(w, h, 5, c, x, h / 2, 13.5, 0.03));
  g.add(caja(60, 1.2, 0.15, M.cr3, XO, 0.6, 10.6, 0.01));
  for (let i = 0; i < 9; i++) { const e = crearEucalipto(10 + (i % 3) * 1.2, i + 3); e.position.set(XO - 13 + i * 3.6, 0, -9.5 - (i % 2) * 1.6); g.add(e); }
  sombras(g);
}
fusionar(OBRA);
const HORM_M = crearHormigonera(); HORM_M.position.set(XO - 2.6, 0, -1.6); HORM_M.rotation.y = 0.5; scene.add(HORM_M);
const HORM_T = crearHormigonera(); HORM_T.position.set(XO + 7.2, 0, -0.9); HORM_T.rotation.y = -0.6; scene.add(HORM_T);
const LONA = new THREE.Group(); LONA.position.set(XO - 1.0, 0.012, 1.6); scene.add(LONA);
{ const l = mesh(new THREE.PlaneGeometry(2.4, 2.4), M.lona, 0, 0, 0); l.rotation.x = -Math.PI / 2; l.castShadow = false; LONA.add(l);
  for (const [x, z, w, d] of [[0, 1.2, 2.44, 0.06], [0, -1.2, 2.44, 0.06], [1.2, 0, 0.06, 2.44], [-1.2, 0, 0.06, 2.44]]) LONA.add(caja(w, 0.03, d, M.navy3, x, 0.012, z, 0.005));
  for (const [x, z] of [[1.15, 1.15], [-1.15, 1.15], [1.15, -1.15], [-1.15, -1.15]]) LONA.add(caja(0.12, 0.08, 0.12, M.ladrillo, x, 0.04, z, 0.01)); }
const PILA_M = mesh(new THREE.ConeGeometry(1.05, 0.95, 11), M.arenaO, XO - 1.0, 0.47, 1.5); scene.add(PILA_M);   // la arena de Mónica (Q4)
const PILA_T = mesh(new THREE.ConeGeometry(1.6, 1.3, 12), M.arenaO, XO + 5.6, 0.65, 1.0); PILA_T.scale.z = 1.2; scene.add(PILA_T);   // la arena en lo de Tito
const BALDE = crearBalde(false); BALDE.rotation.x = Math.PI; BALDE.position.set(XO + 1.05, 0.36, 1.25); scene.add(BALDE);   // dado vuelta
const BALDE_T = crearBalde(false); BALDE_T.position.set(XO + 3.75, 0, 2.6); scene.add(BALDE_T);   // Tito se sube para asomarse (Q4)
const PALA_P = crearPala(); scene.add(PALA_P);
const PALA_T = crearPala(); scene.add(PALA_T);
const PALA_PE = crearPala(); scene.add(PALA_PE);
for (const pa of [PALA_T, PALA_PE]) { const a = mesh(new THREE.ConeGeometry(0.13, 0.14, 8), M.arenaO, 0, 0.2, 0.05); a.scale.set(1, 1, 0.6); a.name = "carga"; pa.add(a); }

// =====================================================================================================
// EL CAMINO VIEJO (x = XK): balasto crema, cunetas, alambrado de postes y dos filas de eucaliptos que se pierden en el
// horizonte. La tranquera de lo de Mónica (z ≈ -38) al lado de UN eucalipto (el del pin, Q3).
// =====================================================================================================
const XK = 140;
const EU_M = { x: XK - 6.2, z: -39.2 };          // el eucalipto de la entrada de lo de Mónica
const TRANQ = { x: XK - 4.6, z: -37.2 };          // la tranquera, al lado
const CAMINO = new THREE.Group(); scene.add(CAMINO);
{
  const g = CAMINO;
  const pa = mesh(new THREE.PlaneGeometry(80, 260), M.pasto, XK, 0, -70); pa.rotation.x = -Math.PI / 2; pa.castShadow = false; g.add(pa);
  const ca = mesh(new THREE.PlaneGeometry(6.4, 260), M.balasto, XK, 0.008, -70); ca.rotation.x = -Math.PI / 2; ca.castShadow = false; g.add(ca);
  for (const s of [-1, 1]) { const cu = mesh(new THREE.PlaneGeometry(0.8, 260), M.cuneta, XK + s * 3.6, 0.006, -70); cu.rotation.x = -Math.PI / 2; cu.castShadow = false; g.add(cu); }
  // las huellas de las ruedas (dos franjas un poco más oscuras)
  for (const s of [-1, 1]) { const h = mesh(new THREE.PlaneGeometry(0.5, 260), mat(0xcabf9f, 0.95), XK + s * 0.95, 0.01, -70); h.rotation.x = -Math.PI / 2; h.castShadow = false; g.add(h); }
  // el alambrado: postes de madera cada 3 m y tres hilos
  for (const s of [-1, 1]) {
    for (let z = 28; z > -130; z -= 3) { if (s < 0 && z < TRANQ.z + 2.4 && z > TRANQ.z - 2.4) continue; g.add(caja(0.1, 1.2, 0.1, M.marco, XK + s * 4.4, 0.6, z, 0.01)); }
    for (const y of [0.45, 0.75, 1.05]) { for (const [a, b] of s < 0 ? [[28, TRANQ.z + 2.2], [TRANQ.z - 2.2, -130]] : [[28, -130]]) g.add(caja(0.015, 0.015, a - b, M.cr3, XK + s * 4.4, y, (a + b) / 2, 0.004)); }
  }
  // la tranquera de lo de Mónica (madera crema, abierta) y el cartel de obra chico
  for (const dz of [-1.9, 1.9]) g.add(caja(0.16, 1.5, 0.16, M.marco, TRANQ.x + 0.2, 0.75, TRANQ.z + dz, 0.02));
  { const tq = new THREE.Group(); tq.position.set(TRANQ.x + 0.2, 0, TRANQ.z - 1.85); tq.rotation.y = -1.25; g.add(tq);
    for (const y of [0.35, 0.7, 1.05]) tq.add(caja(0.07, 0.08, 3.4, M.cr, 0, y, 1.7, 0.01)); const d = caja(0.07, 0.08, 3.9, M.cr, 0, 0.7, 1.7, 0.01); d.rotation.x = 0.27; tq.add(d); }
  // las dos filas de eucaliptos (semilla fija): uno cada ~6,5 m a cada lado; EU_M es uno más de la fila izquierda
  let k = 0;
  for (const s of [-1, 1]) for (let z = 26; z > -125; z -= 6.5) {
    const zz = z + (k % 3 - 1) * 0.6, xx = XK + s * (6.2 + (k % 4) * 0.25);
    if (s < 0 && Math.abs(zz - EU_M.z) < 3.5) { k++; continue; }
    const e = crearEucalipto(10.5 + (k % 5) * 0.7, k + 11); e.position.set(xx, 0, zz); g.add(e); k++;
  }
  { const e = crearEucalipto(11.5, 77); e.position.set(EU_M.x, 0, EU_M.z); g.add(e); }
  // al fondo, a los costados: campo y alguna casa baja lejos
  for (const [x, z, w, h] of [[XK - 22, -30, 6, 2.8], [XK + 24, -60, 7, 3.0], [XK - 26, -90, 6, 2.6]]) g.add(caja(w, h, 5, M.cr, x, h / 2, z, 0.03));
  sombras(g);
}
fusionar(CAMINO);
const PIN = crearPin(0.55); scene.add(PIN);
// ---- el camión (uno solo: va al camino, a la obra de Tito y a la de Mónica) ----
const CAMV = crearCamionVolcador(); scene.add(CAMV);
HOJA.position.set(0.0, -0.2, 0.02); HOJA.rotation.set(0, 0, 0.04); CAMV.userData.parasol.add(HOJA);
{ const br = caja(0.06, 0.04, 0.02, M.navy, -0.08, -0.01, 0.03, 0.005); CAMV.userData.parasol.add(br); }
CEL_CA.position.set(-0.05, CAMION.cab.piso + 1.0, CAMION.cab.z0 + 0.4); CEL_CA.rotation.set(-0.35, 0, 0); CAMV.add(CEL_CA);
// pone el camión: (x, z) del centro de la cabina, rumbo (0 = mira a -z)
function ponerCamionEn(x, z, rumbo = 0) { CAMV.position.set(x, 0, z); CAMV.rotation.set(0, rumbo, 0); CAMV.updateMatrixWorld(true); }
const enCamion = (v) => { CAMV.updateMatrixWorld(true); return CAMV.localToWorld(v.clone()); };
