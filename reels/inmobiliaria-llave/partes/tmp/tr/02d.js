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
monitorDeco(DG.x + 0.12, DESK_D.z1 - 0.18, Math.PI + 0.12);     // el de Diego, de espaldas a la cámara del Q1 (mira a él)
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

// =====================================================================================================
// LAS LLAVES: llave de bronce o plateada (cabeza redonda o cuadrada, paleta con dientes) colgando de su argolla, con una
// etiqueta rectangular de cartón (kraft, escrita a mano con birome: parte 1) o impresa (crema con borde verde, nombre,
// código y QR: parte 2). Origen en la argolla; cuelga hacia -y; la etiqueta mira a +z.
// =====================================================================================================
const bronce = mat(0xb08d57, 0.32, { metalness: 0.6 });
const plata = mat(0xc4c8ce, 0.28, { metalness: 0.65 });
const ET = { W: 0.066, H: 0.038 };   // la etiqueta (6,6 × 3,8 cm)
// el QR de mentira (patrón con semilla fija: no es un QR escaneable)
function dibujarQR(x, a, b, s, sem) {
  x.fillStyle = "#ffffff"; x.fillRect(a, b, s, s);
  const n = 21, c = s / (n + 2); let k = sem * 7919 + 13;
  const rnd = () => ((k = (k * 16807) % 2147483647) / 2147483647);
  x.fillStyle = "#0b1220";
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const ojo = (i < 7 && j < 7) || (i < 7 && j >= n - 7) || (i >= n - 7 && j < 7);
    if (ojo) continue;
    if (rnd() < 0.48) x.fillRect(a + c * (i + 1), b + c * (j + 1), c + 0.6, c + 0.6);
  }
  for (const [i, j] of [[0, 0], [n - 7, 0], [0, n - 7]]) { x.fillRect(a + c * (i + 1), b + c * (j + 1), c * 7, c * 7); x.fillStyle = "#ffffff"; x.fillRect(a + c * (i + 2), b + c * (j + 2), c * 5, c * 5); x.fillStyle = "#0b1220"; x.fillRect(a + c * (i + 3), b + c * (j + 3), c * 3, c * 3); }
}
const etCache = {};
function texEtiqueta(tipo, txt, codigo = "", sem = 1) {
  const k = `${tipo}|${txt}|${codigo}`; if (etCache[k]) return etCache[k];
  const t = lienzo(660, 380, (x, w, h) => {
    if (tipo === "kraft") {
      x.fillStyle = "#c9a26b"; x.fillRect(0, 0, w, h);
      semilla = sem * 31 + 3; for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(${az() < 0.5 ? "120,84,40" : "232,206,160"},${0.12 + az() * 0.18})`; x.fillRect(az() * w, az() * h, 2 + az() * 6, 2 + az() * 3); }
      x.strokeStyle = "#8f6a3a"; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10);
      x.fillStyle = "#efeee5"; x.beginPath(); x.arc(70, h / 2, 26, 0, 7); x.fill(); x.strokeStyle = "#8f6a3a"; x.lineWidth = 8; x.stroke();   // el ojal
      x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle";
      let px = 230; x.font = `700 ${px}px "Caveat", cursive`; while (x.measureText(txt).width > w - 170 && px > 60) { px -= 6; x.font = `700 ${px}px "Caveat", cursive`; }
      x.save(); x.translate(w / 2 + 40, h / 2 + 8); x.rotate(-0.05); x.fillText(txt, 0, 0); x.restore();
    } else {
      x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
      x.strokeStyle = "#5ce611"; x.lineWidth = 22; x.strokeRect(11, 11, w - 22, h - 22);
      x.fillStyle = "#efeee5"; x.beginPath(); x.arc(56, 60, 18, 0, 7); x.fill(); x.strokeStyle = "#9a9da4"; x.lineWidth = 6; x.stroke();
      dibujarQR(x, w - 210, 90, 180, sem);
      x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle";
      const [l1, l2] = txt.split("|");
      ajustar(x, l1, 900, 64, w - 280); x.fillText(l1, 40, 136);
      if (l2) { ajustar(x, l2, 800, 52, w - 280); x.fillText(l2, 40, 200); }
      x.fillStyle = "#16243d"; rr(x, 34, 248, 380, 96, 14, "#16243d"); x.fillStyle = "#5ce611"; ajustar(x, codigo, 900, 74, 350); x.fillText(codigo, 52, 298);
    }
  });
  etCache[k] = t; return t;
}
const etGeo = new THREE.PlaneGeometry(ET.W, ET.H);
const etDorso = mat(0xb48f5c, 0.9);
// crearLlave({ tipo, txt, codigo, sem, metal, forma }): la llave con su etiqueta; userData.et = la etiqueta (para el inserto)
function crearLlave({ tipo = "kraft", txt = "", codigo = "", sem = 1, metal = 0, forma = 0, R = 0.032, hilo = 0.03 } = {}) {
  const g = new THREE.Group();
  const m = metal ? plata : bronce;
  g.add(mesh(new THREE.TorusGeometry(R * 0.36, R * 0.07, 6, 16), M.gris));        // la argollita
  const k = new THREE.Group(); k.position.set(0, -R * 0.32, 0); g.add(k);
  if (forma) k.add(caja(R * 0.85, R * 0.75, R * 0.1, m, 0, -R * 0.3, 0, R * 0.12)); else k.add(mesh(new THREE.CylinderGeometry(R * 0.42, R * 0.42, R * 0.1, 16).rotateX(Math.PI / 2), m, 0, -R * 0.3, 0));
  k.add(mesh(new THREE.CylinderGeometry(R * 0.14, R * 0.14, R * 0.12, 12).rotateX(Math.PI / 2), M.navy, 0, -R * 0.22, 0.001));   // el agujero
  k.add(cajaS(R * 0.22, R * 1.35, R * 0.08, m, 0, -R * 1.3, 0));
  for (let i = 0; i < 4; i++) k.add(cajaS(R * 0.16, R * (0.08 + ((i * 3 + sem) % 3) * 0.04), R * 0.08, m, R * 0.17, -R * (1.2 + i * 0.25), 0));
  // la etiqueta, colgada de un hilo desde la argolla, al costado de la llave
  const eg = new THREE.Group(); eg.position.set(R * 0.2, -R * 0.2, R * 0.12); g.add(eg);
  eg.add(mesh(new THREE.CylinderGeometry(0.0009, 0.0009, hilo, 4), mat(0xefeee5, 0.8), 0, -hilo / 2, 0));
  const et = new THREE.Mesh(etGeo, new THREE.MeshStandardMaterial({ map: texEtiqueta(tipo, txt, codigo, sem), roughness: 0.85 }));
  et.position.set(ET.W * 0.42, -hilo - ET.H * 0.36, 0.002); et.rotation.z = -0.5; eg.add(et);
  const d = new THREE.Mesh(etGeo, etDorso); d.rotation.y = Math.PI; d.position.copy(et.position); d.position.z -= 0.001; d.rotation.z = 0.5; eg.add(d);
  g.userData = { et, eg, k, R, tipo };
  return sombras(g);
}
function cambiarEtiqueta(ll, tipo, txt, codigo = "", sem = 1) { const m = ll.userData.et.material; const t = texEtiqueta(tipo, txt, codigo, sem); if (m.map !== t) { m.map = t; m.needsUpdate = true; } }
// los barrios del llavero (25) y sus códigos de la parte 2
const LLAVES = [
  ["Pocitos", "POCITOS|2B", "POC-03"], ["Malvín N.", "MALVÍN NORTE|1A", "MAN-02"], ["P. C.", "PUNTA CARRETAS|4A", "PTC-07"], ["Cordón 2°", "CORDÓN|2° piso", "COR-05"],
  ["¿?", "BUCEO|casa", "BUC-01"], ["Prado", "PRADO|casa", "PRA-04"], ["Centro", "CENTRO|local", "CEN-11"], ["Buceo", "BUCEO|3C", "BUC-06"],
  ["P. Rodó", "PARQUE RODÓ|1B", "PRO-02"], ["Aguada", "AGUADA|5D", "AGU-01"], ["Tres X", "TRES CRUCES|7A", "TCR-03"], ["Unión", "UNIÓN|casa", "UNI-02"],
  ["Malvín", "MALVÍN|2A", "MAL-08"], ["Blanqueada", "LA BLANQUEADA|3B", "BLA-01"], ["C. Vieja", "CIUDAD VIEJA|6A", "CVI-04"], ["Carrasco", "CARRASCO|casa", "CAR-09"],
  ["P. Gorda", "PUNTA GORDA|casa", "PGO-02"], ["Goes", "GOES|1A", "GOE-01"], ["Reducto", "REDUCTO|PH", "RED-03"], ["Palermo", "PALERMO|2C", "PAL-02"],
  ["Larrañaga", "LARRAÑAGA|casa", "LAR-01"], ["P.C. 2", "PASO CARRASCO|casa", "PCA-03"], ["Sayago", "SAYAGO|casa", "SAY-01"], ["Atahualpa", "ATAHUALPA|3A", "ATA-02"], ["Capurro", "CAPURRO|PH", "CAP-01"],
];
const I_PTC = 2;

// ---- EL TABLERO DE LLAVES (madera clara, 5 × 5 ganchos, la plaquita con el código arriba de cada gancho) y la tablet ----
const TAB = { x: 0.78, y: 1.36, W: 1.0, H: 0.84 };
let tablero, llaveTab = [], ganchoTab = [], tablet;
{
  tablero = new THREE.Group(); tablero.position.set(TAB.x, TAB.y, OFI.z0 + 0.02); OF.add(tablero);
  tablero.add(caja(TAB.W, TAB.H, 0.03, mat(0xc9a774, 0.7), 0, 0, 0.015, 0.01));
  tablero.add(caja(TAB.W + 0.05, 0.035, 0.045, mat(0xa98754, 0.7), 0, TAB.H / 2 + 0.012, 0.022, 0.006));
  const tituloT = lienzo(640, 110, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "LLAVES", 900, 84, w - 40); x.fillText("LLAVES", w / 2, h / 2 + 4); });
  tablero.add(plano(0.32, 0.055, tituloT, 0, TAB.H / 2 + 0.06, 0.04, true));
  for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
    const i = r * 5 + c, x = -TAB.W / 2 + 0.1 + c * 0.2, y = TAB.H / 2 - 0.13 - r * 0.16;
    const [, nombre, cod] = LLAVES[i];
    const plT = lienzo(256, 72, (cx, w, h) => { cx.fillStyle = "#efeee5"; cx.fillRect(0, 0, w, h); cx.fillStyle = "#16243d"; cx.textAlign = "center"; cx.textBaseline = "middle"; ajustar(cx, cod, 900, 56, w - 16); cx.fillText(cod, w / 2, h / 2 + 3); });
    tablero.add(plano(0.11, 0.031, plT, x, y + 0.042, 0.032, true));
    const gancho = mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.04, 8), bronce, x, y, 0.05); gancho.rotation.x = Math.PI / 2; tablero.add(gancho);
    ganchoTab.push(V3(x, y, 0.06));
    const ll = crearLlave({ tipo: "qr", txt: nombre, codigo: cod, sem: i + 1, metal: i % 3 === 1 ? 1 : 0, forma: i % 4 === 2 ? 1 : 0, R: 0.04, hilo: 0.012 });
    ll.position.set(x, y - 0.004, 0.062); ll.rotation.z = ((i * 37) % 7 - 3) * 0.015; tablero.add(ll); llaveTab.push(ll);
  }
  // la tablet en su soporte de pared, a la derecha del tablero (mira a +z, un poco hacia la izquierda)
  tablet = new THREE.Group(); tablet.position.set(TAB.x + TAB.W / 2 + 0.25, 1.28, OFI.z0 + 0.09); tablet.rotation.y = -0.18; OF.add(tablet);
  tablet.add(caja(0.08, 0.05, 0.1, M.navy3, 0, -0.16, -0.04, 0.01));
  tablet.add(caja(0.21, 0.28, 0.014, M.navy, 0, 0, 0, 0.014));
  const tp = new THREE.Mesh(new THREE.PlaneGeometry(0.19, 0.26), new THREE.MeshBasicMaterial({ map: pantT, toneMapped: false })); tp.position.z = 0.0075; tablet.add(tp);
  tablet.userData = { centro: V3(0, 0, 0.0075), H: 0.26 };
  sombras(tablet);
}
