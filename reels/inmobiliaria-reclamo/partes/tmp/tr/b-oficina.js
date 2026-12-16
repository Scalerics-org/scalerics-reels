// =====================================================================================================
// LA OFICINA DE "SILVANA PROPIEDADES" (alrededor del origen, piso y = 0)
//   pared del fondo (z = -2.6): ladrillo pintado crema, franja verde, "SILVANA PROPIEDADES"; EL TABLERO DE LLAVES (versión
//   B: etiquetas impresas con QR y el código arriba de cada gancho) a la derecha, con la tablet en su soporte al costado;
//   Silvana sentada en (0, 0.3) mirando a +z con su monitor vertical; Diego en su escritorio a la izquierda (mira a +z);
//   Romina en el suyo a la derecha (mira a -x)
// =====================================================================================================
const OF = new THREE.Group(); scene.add(OF);
const OFI = { x0: -2.8, x1: 2.8, z0: -2.6, z1: 5.15, alto: 3.0 };
const MESA_Y = 0.76;
const SIL = { x: 0, z: 0.3 };
const DESK_S = { x0: -0.72, x1: 0.72, z0: 0.78, z1: 1.52 };
const DG = { x: -1.62, z: -1.25 };                                   // Diego sentado (mira a +z)
const DESK_D = { x0: -2.35, x1: -0.95, z0: -0.82, z1: -0.2 };
const RO = { x: 2.12, z: 0.55 };                                     // Romina sentada (mira a -x)
const DESK_R = { x0: 1.18, x1: 1.78, z0: -0.1, z1: 1.2 };
const MS = { x: -0.47, z: 1.2, ry: Math.atan2(0.47, -0.9), W: 0.34, H: 0.5 };   // el monitor de Silvana (vertical, mira hacia ella)
const pantD = lienzo(600, 1200, () => {});        // el celular de Diego
const pantR = lienzo(600, 1200, () => {});        // el celular de Romina
const pantT = lienzo(800, 1100, () => {});        // la tablet del tablero
const pantMS = lienzo(1000, 1470, () => {});      // el monitor de Silvana
let cartelNombre, monS, calleM, enfrenteM, sillaD, sillaR;
const paredM = mat(0xefeee5, 0.9);
const ladrilloT = lienzo(1024, 1024, (x, w, h) => {
  x.fillStyle = "#d9d7c9"; x.fillRect(0, 0, w, h);
  const bh = 64, bw = 200;
  for (let r = 0; r < h / bh; r++) for (let c = -1; c < w / bw + 1; c++) {
    const ox = (r % 2) * (bw / 2);
    x.fillStyle = (r * 7 + c * 3) % 5 === 0 ? "#ebe9df" : "#efeee5"; x.fillRect(c * bw + ox + 6, r * bh + 6, bw - 12, bh - 12);
  }
});
ladrilloT.wrapS = ladrilloT.wrapT = THREE.RepeatWrapping; ladrilloT.repeat.set(5.6 / 2.2, 3.0 / 2.2);
{
  const OW = OFI.x1 - OFI.x0, OD = OFI.z1 - OFI.z0, OZ = (OFI.z0 + OFI.z1) / 2;
  const pisoT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.strokeStyle = "#22355a"; x.lineWidth = 5; x.strokeRect(0, 0, w, h); });
  pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set(OW / 0.9, OD / 0.9);
  const piso = mesh(new THREE.PlaneGeometry(OW, OD), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.85 }), 0, 0, OZ); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; OF.add(piso);
  OF.add(cajaS(OW, 0.1, OD, mat(0xf2f0e8, 0.95, { emissive: 0xb8b6ac, emissiveIntensity: 0.8 }), 0, OFI.alto + 0.05, OZ));
  for (const [x, z] of [[-1.2, -0.8], [1.2, -0.8], [-1.2, 1.6], [1.2, 1.6]]) { const l = mesh(new THREE.PlaneGeometry(1.0, 0.5), new THREE.MeshBasicMaterial({ color: 0xfbfaf4 }), x, OFI.alto - 0.005, z); l.rotation.x = Math.PI / 2; l.castShadow = false; OF.add(l); }
  const fondo = mesh(new THREE.BoxGeometry(OW, OFI.alto, 0.12), new THREE.MeshStandardMaterial({ map: ladrilloT, roughness: 0.92 }), 0, OFI.alto / 2, OFI.z0 - 0.06); fondo.castShadow = false; OF.add(fondo);
  OF.add(caja(OW, 0.25, 0.025, M.g, 0, 2.15, OFI.z0 + 0.012, 0.004));
  const nombreT = lienzo(2048, 200, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "SILVANA PROPIEDADES", 800, 150, w - 40); x.fillText("SILVANA PROPIEDADES", w / 2, h / 2 + 6); });
  const nm = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.146), new THREE.MeshStandardMaterial({ map: nombreT, transparent: true, roughness: 0.5 })); nm.position.set(-0.28, 2.5, OFI.z0 + 0.05); OF.add(nm); cartelNombre = nm;
  for (const x of [OFI.x0, OFI.x1]) { const p = mesh(new THREE.BoxGeometry(0.12, OFI.alto, OD), paredM, x, OFI.alto / 2, OZ); p.castShadow = false; OF.add(p); OF.add(caja(0.03, 0.12, OD, M.navy3, x - Math.sign(x) * 0.07, 0.06, OZ)); }
  OF.add(caja(OW, 0.12, 0.03, M.navy3, 0, 0.06, OFI.z0 + 0.02));
  for (const x of [-2.75, -1.4, 0, 1.4, 2.75]) OF.add(caja(0.09, OFI.alto, 0.12, M.navy3, x, OFI.alto / 2, OFI.z1));
  OF.add(caja(OW, 0.12, 0.14, M.navy3, 0, 0.06, OFI.z1)); OF.add(caja(OW, 0.14, 0.14, M.navy3, 0, 2.55, OFI.z1));
  calleM = new THREE.MeshBasicMaterial({ color: 0xe6ebec }); enfrenteM = new THREE.MeshBasicMaterial({ color: 0xcfd6da });
  const calle = mesh(new THREE.PlaneGeometry(14, 6), calleM, 0, 2.5, OFI.z1 + 3.5); calle.rotation.y = Math.PI; calle.castShadow = false; OF.add(calle);
  const enfrente = mesh(new THREE.PlaneGeometry(14, 2.3), enfrenteM, 0, 1.15, OFI.z1 + 3.4); enfrente.rotation.y = Math.PI; enfrente.castShadow = false; OF.add(enfrente);
  // una planta grande en el rincón de la derecha
  const mac = new THREE.Group(); mac.position.set(-2.35, 0, -2.15); OF.add(mac);
  mac.add(mesh(new THREE.CylinderGeometry(0.2, 0.16, 0.42, 20), M.navy3, 0, 0.21, 0));
  semilla = 5; for (let i = 0; i < 14; i++) { const h = mesh(new THREE.SphereGeometry(0.13, 10, 8), M.hoja, (az() - 0.5) * 0.36, 0.6 + az() * 0.7, (az() - 0.5) * 0.3); h.scale.set(1, 1.7, 0.6); h.rotation.z = (az() - 0.5) * 1.2; mac.add(h); }
}
// ---- LOS ESCRITORIOS: tapa crema, patas navy3 ----
const MADERA_CR = mat(0xe8e2d0, 0.6);
function escritorio(x0, x1, z0, z1) {
  const g = new THREE.Group();
  const DW = x1 - x0, DD = z1 - z0, CX = (x0 + x1) / 2, CZ = (z0 + z1) / 2;
  g.add(caja(DW, 0.045, DD, MADERA_CR, CX, MESA_Y - 0.022, CZ, 0.01));
  for (const x of [x0 + 0.04, x1 - 0.04]) g.add(caja(0.045, MESA_Y - 0.045, DD - 0.08, M.navy3, x, (MESA_Y - 0.045) / 2, CZ));
  g.add(caja(DW - 0.1, 0.42, 0.02, M.navy3, CX, MESA_Y - 0.28, z1 - 0.05));   // el faldón, del lado de la cámara
  return g;
}
function silla(m = M.navy) {
  const g = new THREE.Group();
  g.add(caja(0.5, 0.07, 0.48, m, 0, 0.47, 0)); g.add(caja(0.46, 0.55, 0.07, m, 0, 0.82, -0.24));
  g.add(cajaS(0.05, 0.4, 0.05, M.gris, 0, 0.24, 0));
  for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; const p = cajaS(0.3, 0.03, 0.04, M.gris, Math.cos(a) * 0.15, 0.04, Math.sin(a) * 0.15); p.rotation.y = -a; g.add(p); }
  return sombras(g);
}
// ---- luces de la oficina ----
const solOf = new THREE.DirectionalLight(0xfff6ea, 1.5);
solOf.castShadow = true; solOf.shadow.mapSize.set(2048, 2048); solOf.shadow.bias = -0.0008; solOf.shadow.radius = 3;
Object.assign(solOf.shadow.camera, { left: -4, right: 4, top: 4.5, bottom: -4.5, near: 0.5, far: 22 });
solOf.position.set(1.2, 4.5, 7.5); solOf.target.position.set(0, 0.8, 0.5); scene.add(solOf, solOf.target);
const cieloOf = new THREE.HemisphereLight(0xf7f4ec, 0x4a4e5a, 2.0); scene.add(cieloOf);
const rellenoOf = new THREE.DirectionalLight(0xe8eefa, 0.7); rellenoOf.position.set(-3, 2.5, 3); rellenoOf.target.position.set(0, 1, 1); scene.add(rellenoOf, rellenoOf.target);

const sillaS = silla(); sillaS.position.set(SIL.x, 0, SIL.z - 0.02); OF.add(sillaS);
sillaD = silla(M.edge); sillaD.position.set(DG.x, 0, DG.z - 0.02); OF.add(sillaD);
sillaR = silla(M.edge); sillaR.position.set(RO.x + 0.02, 0, RO.z); sillaR.rotation.y = -Math.PI / 2; OF.add(sillaR);
OF.add(escritorio(DESK_S.x0, DESK_S.x1, DESK_S.z0, DESK_S.z1));
OF.add(escritorio(DESK_D.x0, DESK_D.x1, DESK_D.z0, DESK_D.z1));
{ const e = escritorio(-0.65, 0.65, -0.3, 0.3); e.rotation.y = Math.PI / 2; e.position.set((DESK_R.x0 + DESK_R.x1) / 2, 0, (DESK_R.z0 + DESK_R.z1) / 2); OF.add(e); }
// ---- monitores de decorado (Diego y Romina): la lista de propiedades ----
const pantDeco = lienzo(800, 500, (x, w, h) => {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 90); x.fillStyle = "#efeee5"; x.font = F(800, 48); x.textBaseline = "middle"; x.fillText("Propiedades", 30, 47);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const a = 24 + c * 258, b = 110 + r * 128; rr(x, a, b, 240, 112, 14, "#ffffff", "#d9d7c9", 4); x.fillStyle = "#bfe0f0"; x.fillRect(a + 10, b + 10, 80, 92); x.fillStyle = "#59606c"; x.fillRect(a + 102, b + 24, 110, 16); x.fillStyle = "#3fa60a"; x.fillRect(a + 102, b + 62, 80, 18); }
});
function monitorDeco(x, z, ry) {
  const g = new THREE.Group(); g.position.set(x, MESA_Y, z); g.rotation.y = ry; OF.add(g);
  g.add(caja(0.08, 0.2, 0.06, M.navy, 0, 0.1, -0.04)); g.add(caja(0.26, 0.018, 0.18, M.navy, 0, 0.009, -0.03));
  g.add(caja(0.6, 0.39, 0.04, M.navy, 0, 0.2 + 0.19, 0, 0.014));
  const p = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.35), new THREE.MeshBasicMaterial({ map: pantDeco, toneMapped: false })); p.position.set(0, 0.39, 0.021); g.add(p);
  return sombras(g);
}
monitorDeco(DESK_D.x0 + 0.3, DESK_D.z0 + 0.2, Math.PI - 0.5);     // el de Diego, a su derecha (no le tapa la cara en el Q1)
monitorDeco(DESK_R.x0 + 0.16, RO.z + 0.05, Math.PI / 2);        // el de Romina (mira a ella, a +x)
// tazas y carpetas de decorado
const tazaM = mat(0xefeee5, 0.45);
for (const [x, z] of [[DESK_D.x1 - 0.2, DESK_D.z1 - 0.2], [DESK_R.x0 + 0.2, DESK_R.z1 - 0.18], [DESK_S.x1 - 0.18, DESK_S.z0 + 0.22]]) { OF.add(mesh(new THREE.CylinderGeometry(0.04, 0.035, 0.09, 16), tazaM, x, MESA_Y + 0.045, z)); }
OF.add(caja(0.24, 0.025, 0.32, M.gd, DESK_D.x0 + 0.3, MESA_Y + 0.012, DESK_D.z0 + 0.3, 0.006)); OF.add(caja(0.24, 0.02, 0.32, M.navy3, DESK_D.x0 + 0.31, MESA_Y + 0.034, DESK_D.z0 + 0.3, 0.006));
OF.add(caja(0.3, 0.025, 0.24, M.navy3, DESK_R.x0 + 0.3, MESA_Y + 0.012, DESK_R.z0 + 0.22, 0.006));
// ---- el monitor de Silvana (vertical, en la esquina izquierda de su escritorio, mirando hacia ella) ----
{
  monS = new THREE.Group(); monS.position.set(MS.x, MESA_Y, MS.z); monS.rotation.y = MS.ry; OF.add(monS);
  monS.add(caja(0.08, 0.16, 0.06, M.navy, 0, 0.08, -0.05)); monS.add(caja(0.26, 0.018, 0.18, M.navy, 0, 0.009, -0.04));
  const CY = 0.17 + MS.H / 2;
  monS.add(caja(MS.W + 0.05, MS.H + 0.05, 0.04, M.edge, 0, CY, 0, 0.016));
  const pm = new THREE.Mesh(new THREE.PlaneGeometry(MS.W, MS.H), new THREE.MeshBasicMaterial({ map: pantMS, toneMapped: false })); pm.position.set(0, CY, 0.0205); monS.add(pm);
  monS.userData.centro = V3(0, CY, 0.0205); monS.userData.CY = CY;
  sombras(monS);
}
const tecS = new THREE.Group(); tecS.position.set(0.04, MESA_Y, 1.0); tecS.rotation.y = 0.02; OF.add(tecS);
tecS.add(caja(0.42, 0.02, 0.14, M.navy3, 0, 0.01, 0, 0.008));
for (let i = 0; i < 3; i++) for (let k = 0; k < 10; k++) tecS.add(caja(0.028, 0.01, 0.028, M.cr2, -0.17 + k * 0.038, 0.024, -0.04 + i * 0.038, 0.004));
{ const l = new THREE.Group(); l.position.set(0.5, MESA_Y, 1.04); OF.add(l); l.add(mesh(new THREE.CylinderGeometry(0.042, 0.036, 0.11, 18), M.navy3, 0, 0.055, 0)); for (const [dx, c, rz] of [[-0.016, M.cr, 0.12], [0.014, M.red, -0.1]]) { const b = mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.16, 6), c, dx, 0.12, -0.006); b.rotation.z = rz; l.add(b); } }

