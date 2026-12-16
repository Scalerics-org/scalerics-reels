// ---- la oficina, lo que se agrega: la vidriera de fichas en la pared (donde en llave iba el tablero), el teléfono fijo de
//      Diego y el soporte del celular de Silvana; la luz de escritorio para la noche del martes ----
const bronce = mat(0xb08d57, 0.32, { metalness: 0.6 });
const plata = mat(0xc4c8ce, 0.28, { metalness: 0.65 });
{
  const fich = [["ALQUILA", "POCITOS", "2 dorm."], ["VENDE", "CORDÓN", "1 dorm."], ["ALQUILA", "BUCEO", "casa"], ["VENDE", "CENTRO", "local"], ["ALQUILA", "AGUADA", "1 dorm."], ["ALQUILA", "PRADO", "casa"]];
  fich.forEach(([tipo, barrio, dorm], i) => {
    const t = lienzo(420, 560, (x, w, h) => {
      x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = tipo === "VENDE" ? "#16243d" : "#3fa60a"; x.fillRect(0, 0, w, 120);
      x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, tipo, 900, 84, w - 40); x.fillText(tipo, w / 2, 64);
      x.fillStyle = "#bfe0f0"; x.fillRect(30, 150, w - 60, 200); x.fillStyle = "#16243d"; x.beginPath(); x.moveTo(w / 2 - 90, 300); x.lineTo(w / 2, 210); x.lineTo(w / 2 + 90, 300); x.closePath(); x.fill(); x.fillRect(w / 2 - 70, 296, 140, 54);
      x.fillStyle = "#0b1220"; ajustar(x, barrio, 900, 64, w - 40); x.fillText(barrio, w / 2, 420); x.fillStyle = "#1f3254"; x.font = F(700, 52); x.fillText(dorm, w / 2, 498);
    });
    OF.add(plano(0.3, 0.4, t, 0.42 + (i % 3) * 0.36, 1.68 - Math.floor(i / 3) * 0.48, OFI.z0 + 0.012));
  });
}
// el teléfono fijo de Diego (base navy en el escritorio; el tubo, en el hombro en P2)
const tuboD = new THREE.Group();
{
  const base = new THREE.Group(); base.position.set(DESK_D.x1 - 0.32, MESA_Y, DESK_D.z0 + 0.25); OF.add(base);
  base.add(caja(0.2, 0.06, 0.22, M.navy, 0, 0.03, 0, 0.02)); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) base.add(caja(0.025, 0.008, 0.025, M.cr2, -0.04 + c * 0.04, 0.064, 0.03 - r * 0.035, 0.004));
  tuboD.add(caja(0.05, 0.2, 0.045, M.navy, 0, 0, 0, 0.018)); tuboD.add(caja(0.06, 0.055, 0.06, M.navy, 0, 0.1, 0.012, 0.02)); tuboD.add(caja(0.06, 0.055, 0.06, M.navy, 0, -0.1, 0.012, 0.02));
  sombras(base); sombras(tuboD); scene.add(tuboD);
}
// el soporte del celular de Silvana (a la derecha de su escritorio, mirando a la cámara del cierre)
const SOP = V3(0.42, MESA_Y, 1.28);
{ const g = new THREE.Group(); g.position.copy(SOP); OF.add(g); g.add(caja(0.1, 0.012, 0.09, M.navy3, 0, 0.006, 0, 0.004)); const b = caja(0.07, 0.11, 0.01, M.navy3, 0, 0.06, -0.025, 0.004); b.rotation.x = -0.3; g.add(b); sombras(g); }
const lamparaOf = new THREE.PointLight(0xffd9a0, 0, 4, 1.6); lamparaOf.position.set(0.55, MESA_Y + 0.6, 1.1); scene.add(lamparaOf);
{ const g = new THREE.Group(); g.position.set(0.62, MESA_Y, 0.95); OF.add(g); g.add(mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.02, 20), M.navy, 0, 0.01, 0)); const brazo = mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.4, 8), M.navy, 0, 0.2, 0); g.add(brazo); const pant = mesh(new THREE.ConeGeometry(0.08, 0.1, 20, 1, true), M.navy, -0.05, 0.42, 0.05); pant.rotation.z = 0.6; g.add(pant); sombras(g); }

// =====================================================================================================
// EL EDIFICIO DE POCITOS EN CORTE (x = EDX): la cocina del 3B arriba (piso y = Y3) y la del 2B abajo (piso y = 0), la losa
// cortada entre las dos a la vista (sección rayada), el frente abierto en z = ZF (casa de muñecas). Las dos de don Alberto.
//   3B: la heladera crema (izquierda, al fondo), la mesada navy claro contra el fondo con la ventana de noche, la isla con
//   la hornalla y la olla (Agustina cocina detrás, de frente a la cámara), la lámpara colgante, la puerta de entrada en la
//   pared derecha (Julio, Q4); en el techo, LA MANCHA (crece) y LA GOTA; en el piso, el balde, la olla y la palangana
//   2B: la misma planta en espejo, más simple: la mesa con el diario, el vecino con otro balde
// =====================================================================================================
const EDX = 60, Y3 = 2.95, HAB = 2.6, LOSA = 0.35, ZF = 1.4, ZB = -2.6, XW = 1.75;
const ED = new THREE.Group(); ED.position.x = EDX; scene.add(ED);
const COC = {};   // referencias de la cocina del 3B
const C2B = {};   // y del 2B
const aguaM = new THREE.MeshStandardMaterial({ color: 0x8fb3c6, roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.9 });
const gotaM = new THREE.MeshStandardMaterial({ color: 0xcfe6f2, roughness: 0.05, metalness: 0.1, emissive: 0x6f95ab, emissiveIntensity: 0.5 });
// la mancha de humedad: aureolas irregulares marrón grisáceo / rojo apagado (nunca madera), con borde más oscuro
function dibujarMancha(x, cx, cy, R, sem = 3) {
  let k = sem * 7919 + 11; const rnd = () => ((k = (k * 16807) % 2147483647) / 2147483647);
  const capas = [[1.0, "rgba(150,118,104,0.55)"], [0.93, "rgba(171,140,124,0.75)"], [0.72, "rgba(128,96,86,0.55)"], [0.64, "rgba(176,146,130,0.8)"], [0.4, "rgba(140,106,94,0.6)"], [0.33, "rgba(182,154,138,0.85)"], [0.14, "rgba(120,88,80,0.8)"]];
  const fase = [0, 1, 2, 3, 4, 5, 6, 7].map(() => rnd() * 6.28), amp = [0, 1, 2, 3, 4, 5, 6, 7].map(() => 0.04 + rnd() * 0.1);
  for (const [f, c] of capas) {
    x.fillStyle = c; x.beginPath();
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2; let r = 1; for (let j = 0; j < 8; j++) r += amp[j] * Math.sin(a * (j + 2) + fase[j]) * (j < 3 ? 1 : 0.45);
      const px = cx + Math.cos(a) * R * f * r * 1.15, py = cy + Math.sin(a) * R * f * r * 0.92;
      if (i) x.lineTo(px, py); else x.moveTo(px, py);
    }
    x.closePath(); x.fill();
  }
}
const manchaT = lienzo(1024, 1024, (x, w, h) => { x.clearRect(0, 0, w, h); dibujarMancha(x, w / 2, h / 2, w * 0.4, 3); });
const mancha2T = lienzo(1024, 1024, (x, w, h) => { x.clearRect(0, 0, w, h); dibujarMancha(x, w / 2, h / 2, w * 0.4, 8); });
const manchaPlano = (tex) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); m.rotation.x = Math.PI / 2; m.receiveShadow = true; return m; };
// recipientes (origen en el piso, centro): el balde verde, la olla de aluminio, la palangana crema; userData.agua(nivel)
function recipiente(tipo) {
  const g = new THREE.Group();
  const [r1, r0, h, matR] = tipo === "balde" ? [0.17, 0.13, 0.32, mat(C.gd, 0.45)] : tipo === "olla" ? [0.16, 0.16, 0.2, plata] : tipo === "olla2" ? [0.13, 0.13, 0.15, plata] : [0.32, 0.22, 0.14, mat(0xd9d7c9, 0.5)];
  const pared = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, h, 32, 1, true), matR.clone()); pared.material.side = THREE.DoubleSide; pared.position.y = h / 2; g.add(pared);
  g.add(mesh(new THREE.CircleGeometry(r0, 32).rotateX(-Math.PI / 2), matR, 0, 0.004, 0));
  const borde = mesh(new THREE.TorusGeometry(r1, tipo === "palangana" ? 0.014 : 0.01, 8, 40), matR, 0, h, 0); borde.rotation.x = Math.PI / 2; g.add(borde);
  if (tipo === "balde") { const a = mesh(new THREE.TorusGeometry(r1 * 0.98, 0.006, 6, 30, Math.PI), M.gris, 0, h, 0); a.rotation.y = 0.4; a.rotation.x = -0.35; g.add(a); }
  if (tipo.startsWith("olla")) for (const s of [-1, 1]) g.add(caja(0.06, 0.022, 0.04, M.navy, s * (r1 + 0.03), h - 0.03, 0, 0.008));
  const agua = new THREE.Mesh(new THREE.CircleGeometry(1, 32).rotateX(-Math.PI / 2), aguaM); g.add(agua);
  const anillo = new THREE.Mesh(new THREE.RingGeometry(0.8, 1, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xeaf4fa, transparent: true, opacity: 0.8, depthWrite: false })); g.add(anillo);
  g.userData = { r1, r0, h, agua, anillo,
    nivel(u) { agua.visible = u > 0.01; const y = Math.max(0.006, h * u); agua.position.y = y; const r = lerp(r0, r1, u) - 0.004; agua.scale.setScalar(r); anillo.position.y = y + 0.002; return y; } };
  return sombras(g);
}
// el paraguas navy liso: abierto (casquete, varillas, caño y mango en J) y cerrado (huso con el mango); origen en el mango
function paraguasAbierto() {
  const g = new THREE.Group();
  const tela = new THREE.Mesh(new THREE.SphereGeometry(0.58, 32, 10, 0, Math.PI * 2, 0, 1.0), mat(C.navy3, 0.65)); tela.material.side = THREE.DoubleSide; tela.scale.y = 0.55; tela.position.y = 0.86 - 0.58 * 0.55; g.add(tela);
  const T0 = 0.86 - 0.58 * 0.55;
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; const v = mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.5, 4), M.gris, Math.cos(a) * 0.25, T0 + 0.22, Math.sin(a) * 0.25); v.lookAt(V3(Math.cos(a) * 0.6, T0 + 0.02, Math.sin(a) * 0.6)); v.rotateX(Math.PI / 2); g.add(v); }
  g.add(mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.9, 8), M.gris, 0, 0.45, 0));
  g.add(mesh(new THREE.SphereGeometry(0.014, 8, 6), M.navy, 0, 0.9, 0));
  const j = mesh(new THREE.TorusGeometry(0.045, 0.014, 8, 20, Math.PI), M.navy, 0.045, 0, 0); j.rotation.z = Math.PI; g.add(j);
  g.add(mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.12, 10), M.navy, 0, 0.05, 0));
  g.userData.tela = tela; g.userData.altoTela = T0 + 0.58 * 0.55;
  return sombras(g);
}
function paraguasCerrado() {
  const g = new THREE.Group();
  const perfil = [[0.0, 0.0], [0.03, 0.08], [0.05, 0.3], [0.045, 0.55], [0.012, 0.72], [0.0, 0.74]].map(([r, y]) => new THREE.Vector2(r, y));
  const cuerpo = new THREE.Mesh(new THREE.LatheGeometry(perfil, 16), mat(C.navy3, 0.65)); cuerpo.position.y = -0.82; g.add(cuerpo);   // cuelga: la punta abajo
  g.add(caja(0.1, 0.025, 0.012, M.g, 0, -0.55, 0.045, 0.006));   // la cinta con el botón verde
  g.add(mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.1, 10), M.navy, 0, -0.06, 0));
  const j = mesh(new THREE.TorusGeometry(0.045, 0.014, 8, 20, Math.PI), M.navy, 0.045, 0, 0); g.add(j);
  return sombras(g);
}
// la cocina: y0 = el piso; tres = true para la del 3B (con isla y puerta)
function cocina(y0, tres) {
  const g = new THREE.Group(); g.position.y = y0; ED.add(g);
  const R = tres ? COC : C2B;
  const pinturaM = mat(tres ? 0xefeee5 : 0xe9e6da, 0.92);
  const azT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#cfcbbd"; x.fillRect(0, 0, w, h); for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { x.fillStyle = (r * 3 + c) % 5 ? "#efeee5" : "#e6e3d6"; x.fillRect(c * 128 + 5, r * 128 + 5, 118, 118); } });
  azT.wrapS = azT.wrapT = THREE.RepeatWrapping; azT.repeat.set((2 * XW) / 0.6, 1.5 / 0.6);
  const pisoT = lienzo(512, 512, (x, w, h) => { for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) { x.fillStyle = (r + c) % 2 ? (tres ? "#bfc4cc" : "#c9c2b2") : (tres ? "#e3e1d8" : "#ddd5c4"); x.fillRect(c * 256, r * 256, 256, 256); } });
  pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set((2 * XW) / 0.8, (ZF - ZB) / 0.8);
  const piso = mesh(new THREE.PlaneGeometry(2 * XW, ZF - ZB), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.6 }), 0, 0, (ZF + ZB) / 2); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; g.add(piso);
  // el fondo: azulejos hasta 1,5 m, pintura arriba; la ventana de noche (con dos ventanas prendidas enfrente)
  const VX = tres ? 0.95 : -0.95, VY = 1.15, VW = 0.95, VH = 0.95;
  const az = mesh(new THREE.PlaneGeometry(2 * XW, 1.5), new THREE.MeshStandardMaterial({ map: azT, roughness: 0.4 }), 0, 0.75, ZB + 0.001); az.castShadow = false; g.add(az);
  const sup = mesh(new THREE.PlaneGeometry(2 * XW, HAB - 1.5), pinturaM, 0, 1.5 + (HAB - 1.5) / 2, ZB + 0.001); sup.castShadow = false; g.add(sup);
  const nocheT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#1b2d4f"; x.fillRect(0, 0, w, h); x.fillStyle = "#24375c"; x.fillRect(0, 300, w, 212); x.fillStyle = "#13213b"; x.fillRect(40, 200, 170, 312); x.fillRect(300, 150, 200, 362); x.fillStyle = "#f3d58a"; x.fillRect(80, 260, 40, 50); x.fillRect(360, 210, 46, 56); x.fillRect(430, 330, 46, 56); x.fillStyle = "#efeee5"; x.beginPath(); x.arc(410, 80, 26, 0, 7); x.fill(); });
  g.add(mesh(new THREE.PlaneGeometry(VW, VH), new THREE.MeshBasicMaterial({ map: nocheT }), VX, VY + VH / 2, ZB + 0.004));
  R.ventana = g.children.at(-1);
  for (const [w, h, x, y] of [[VW + 0.1, 0.06, VX, VY], [VW + 0.1, 0.06, VX, VY + VH], [0.06, VH, VX - VW / 2, VY + VH / 2], [0.06, VH, VX + VW / 2, VY + VH / 2], [0.04, VH, VX, VY + VH / 2]]) g.add(caja(w, h, 0.05, M.navy, x, y, ZB + 0.025, 0.008));
  // las paredes laterales (cortadas en el frente: se ve su espesor) y el techo (la losa de arriba, cortada)
  const muros = {};
  for (const s of [-1, 1]) { const p = cajaS(0.2, HAB, ZF - ZB, pinturaM, s * (XW + 0.1), HAB / 2, (ZF + ZB) / 2); p.castShadow = false; g.add(p); muros[s] = p; g.add(caja(0.03, 0.1, ZF - ZB, M.navy3, s * (XW - 0.015), 0.05, (ZF + ZB) / 2)); }
  const techo = mesh(new THREE.PlaneGeometry(2 * XW, ZF - ZB), mat(0xf2f0e8, 0.95), 0, HAB, (ZF + ZB) / 2); techo.rotation.x = Math.PI / 2; techo.castShadow = false; g.add(techo); R.techo = techo;
  // la mesada contra el fondo (bajo mesada navy claro, tapa crema oscuro, bacha)
  const mx0 = tres ? -0.5 : -XW + 0.05, mx1 = tres ? XW - 0.05 : 0.5;
  g.add(caja(mx1 - mx0, 0.86, 0.58, M.navy2, (mx0 + mx1) / 2, 0.43, ZB + 0.3, 0.01));
  g.add(caja(mx1 - mx0 + 0.04, 0.05, 0.62, mat(0xd9d7c9, 0.4), (mx0 + mx1) / 2, 0.885, ZB + 0.31, 0.008));
  for (let i = 0; i < Math.floor((mx1 - mx0) / 0.45); i++) g.add(caja(0.12, 0.02, 0.02, M.gris, mx0 + 0.22 + i * 0.45, 0.78, ZB + 0.6, 0.006));
  g.add(caja(0.5, 0.03, 0.36, plata, tres ? mx1 - 0.45 : mx0 + 0.45, 0.905, ZB + 0.3, 0.01));
  g.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.28, 8), plata, tres ? mx1 - 0.45 : mx0 + 0.45, 1.05, ZB + 0.1));
  // la heladera crema sin marca (en el otro rincón del fondo)
  const hx = tres ? -XW + 0.42 : XW - 0.42;
  g.add(caja(0.72, 1.82, 0.66, mat(0xf4f2ea, 0.35), hx, 0.91, ZB + 0.36, 0.04));
  g.add(caja(0.7, 0.01, 0.01, M.cr3, hx, 1.25, ZB + 0.695, 0.003));
  g.add(caja(0.03, 0.34, 0.04, M.gris, hx + (tres ? 0.28 : -0.28), 1.5, ZB + 0.71, 0.01)); g.add(caja(0.03, 0.22, 0.04, M.gris, hx + (tres ? 0.28 : -0.28), 1.02, ZB + 0.71, 0.01));
  // la lámpara colgante (cable, pantalla navy, foco cálido)
  const lx = tres ? 0.3 : -0.2, lz = tres ? -1.0 : -0.6;
  g.add(mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.55, 6), M.navy, lx, HAB - 0.275, lz));
  const pan = mesh(new THREE.ConeGeometry(0.2, 0.16, 24, 1, true), mat(C.navy, 0.5), lx, HAB - 0.6, lz); pan.material.side = THREE.DoubleSide; g.add(pan);
  g.add(mesh(new THREE.SphereGeometry(0.05, 14, 10), new THREE.MeshStandardMaterial({ color: 0xfff1cc, emissive: 0xffd88a, emissiveIntensity: 1.2 }), lx, HAB - 0.68, lz));
  const luz = new THREE.PointLight(0xffd9a0, 4.5, 6, 1.4); luz.position.set(lx, HAB - 0.75, lz); g.add(luz); R.luz = luz;
  if (tres) {
    // la isla con la hornalla (4 hornallas, perillas al frente) y la olla del guiso
    R.isla = new THREE.Group(); R.isla.position.set(0.45, 0, -0.95); g.add(R.isla);
    R.isla.add(caja(1.5, 0.86, 0.66, M.navy2, 0, 0.43, 0, 0.01)); R.isla.add(caja(1.54, 0.05, 0.7, mat(0xd9d7c9, 0.4), 0, 0.885, 0, 0.008));
    R.isla.add(caja(0.62, 0.012, 0.5, M.navy, 0.2, 0.913, 0, 0.004));
    for (const [dx, dz] of [[-0.06, -0.12], [0.46, -0.12], [-0.06, 0.12], [0.46, 0.12]]) { const f = mesh(new THREE.TorusGeometry(0.06, 0.008, 6, 20), M.gris, dx, 0.922, dz); f.rotation.x = Math.PI / 2; R.isla.add(f); }
    for (let i = 0; i < 4; i++) R.isla.add(mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.03, 12).rotateX(Math.PI / 2), M.cr2, -0.06 + i * 0.17, 0.78, 0.34));
    R.ollaG = recipiente("olla2"); R.ollaG.position.set(-0.06, 0.92, -0.12); R.isla.add(R.ollaG); R.ollaG.userData.nivel(0.75); R.ollaG.userData.agua.material = mat(0xb5652e, 0.6); R.ollaG.userData.anillo.visible = false;
    R.cuchara = new THREE.Group(); R.cuchara.add(mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.34, 8), mat(0xc9a774, 0.7), 0, -0.17, 0)); R.cuchara.add(mesh(new THREE.SphereGeometry(0.025, 10, 6), mat(0xc9a774, 0.7), 0, -0.34, 0)); sombras(R.cuchara); scene.add(R.cuchara);
    R.isla.add(caja(0.3, 0.02, 0.2, mat(0xc9a774, 0.7), -0.5, 0.92, 0.1, 0.006));   // la tabla de picar
    R.isla.add(mesh(new THREE.SphereGeometry(0.045, 12, 8), mat(0xc7655b, 0.5), -0.56, 0.96, 0.08)); R.isla.add(mesh(new THREE.SphereGeometry(0.04, 12, 8), mat(0xe8dcb0, 0.6), -0.44, 0.955, 0.12));
    sombras(R.isla);
    // la puerta de entrada en la pared derecha (hoja navy3 con bisagra hacia el fondo; abre hacia adentro) y, afuera, el palier iluminado
    const PZ0 = -0.15, PZ1 = 0.75, PA = 2.08;
    g.remove(muros[1]);
    const tramo = (z0, z1, y0, y1) => { const w = cajaS(0.2, y1 - y0, z1 - z0, pinturaM, XW + 0.1, (y0 + y1) / 2, (z0 + z1) / 2); w.castShadow = false; g.add(w); };
    tramo(ZB, PZ0, 0, HAB); tramo(PZ1, ZF, 0, HAB); tramo(PZ0, PZ1, PA, HAB);
    for (const z of [PZ0, PZ1]) g.add(caja(0.22, PA + 0.04, 0.06, M.navy, XW + 0.1, PA / 2, z));
    g.add(caja(0.22, 0.06, PZ1 - PZ0 + 0.1, M.navy, XW + 0.1, PA + 0.02, (PZ0 + PZ1) / 2));
    R.puerta = new THREE.Group(); R.puerta.position.set(XW + 0.03, 0, PZ0 + 0.03); g.add(R.puerta);
    const PW = PZ1 - PZ0 - 0.06;
    R.puerta.add(caja(0.05, PA - 0.02, PW, M.navy3, 0, PA / 2, PW / 2, 0.01));
    for (const y of [0.55, 1.45]) R.puerta.add(caja(0.012, 0.62, PW - 0.2, M.navy2, -0.028, y, PW / 2, 0.01));
    R.puerta.add(caja(0.05, 0.03, 0.14, bronce, -0.05, 1.0, PW - 0.1, 0.01));
    R.manija = V3(XW - 0.04, y0 + 1.0, PZ0 + 0.03 + PW - 0.1);   // (en el grupo ED) donde cuelga el paraguas cerrado
    R.PZ = [PZ0, PZ1];
    const pal = mesh(new THREE.PlaneGeometry(3, PA + 0.4), new THREE.MeshStandardMaterial({ color: 0xf6f3e8, emissive: 0xe9e4d2, emissiveIntensity: 0.55 }), XW + 1.4, (PA + 0.4) / 2, (PZ0 + PZ1) / 2); pal.rotation.y = -Math.PI / 2; pal.castShadow = false; g.add(pal);
    const palP = mesh(new THREE.PlaneGeometry(1.3, 3), mat(0xd9d7c9, 0.8), XW + 0.75, 0.001, (PZ0 + PZ1) / 2); palP.rotation.x = -Math.PI / 2; palP.castShadow = false; g.add(palP);
    R.luzPal = new THREE.PointLight(0xfff4e0, 0, 4, 1.5); R.luzPal.position.set(XW + 0.9, 2.0, (PZ0 + PZ1) / 2); g.add(R.luzPal);
    // el gancho de la pared (Q5: el paraguas cerrado colgado, al lado de la puerta)
    g.add(caja(0.05, 0.05, 0.05, bronce, XW - 0.03, 1.62, PZ1 + 0.28, 0.01)); R.gancho = V3(XW - 0.07, y0 + 1.6, PZ1 + 0.28);
  } else {
    // el 2B: la mesa redonda con dos sillas y el diario
    R.mesa = new THREE.Group(); R.mesa.position.set(0.55, 0, -0.55); g.add(R.mesa);
    R.mesa.add(mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.04, 32), mat(0xc9a774, 0.6), 0, 0.74, 0)); R.mesa.add(mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.72, 12), M.navy3, 0, 0.36, 0)); R.mesa.add(mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.03, 20), M.navy3, 0, 0.015, 0));
    for (const a of [2.2, -0.6]) { const s = new THREE.Group(); s.position.set(Math.cos(a) * 0.62, 0, Math.sin(a) * 0.62); s.rotation.y = -a - Math.PI / 2; s.add(caja(0.4, 0.04, 0.4, M.navy3, 0, 0.45, 0, 0.01)); s.add(caja(0.4, 0.45, 0.04, M.navy3, 0, 0.7, -0.19, 0.01)); for (const [dx, dz] of [[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]]) s.add(cajaS(0.03, 0.45, 0.03, M.navy3, dx, 0.225, dz)); R.mesa.add(s); }
    R.diario = new THREE.Group(); R.diario.position.set(-0.08, 0.765, 0.1); R.diario.rotation.y = 0.3; R.mesa.add(R.diario);
    const dT = lienzo(600, 420, (x, w, h) => { x.fillStyle = "#e4e0cf"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.font = F(900, 56); x.fillText("EL DIARIO", 30, 70); x.fillRect(30, 86, w - 60, 6); x.fillStyle = "#9a978a"; for (let c = 0; c < 3; c++) for (let i = 0; i < 10; i++) x.fillRect(30 + c * 185, 120 + i * 28, 160 - ((i * 5 + c) % 4) * 18, 12); });
    R.diario.add(plano(0.42, 0.3, dT, 0, 0.003, 0)); R.diario.children[0].rotation.x = -Math.PI / 2;
    sombras(R.mesa);
    R.balde = recipiente("balde"); R.balde.position.set(-0.4, 0, -0.1); g.add(R.balde); R.balde.userData.nivel(0.18);
  }
  // la mancha (en el techo) y la gota
  R.mancha = manchaPlano(tres ? manchaT : mancha2T); R.mancha.position.set(tres ? -0.95 : -0.25, HAB - 0.004, tres ? -0.35 : -0.2); g.add(R.mancha);
  if (tres) { R.mancha2 = manchaPlano(mancha2T); R.mancha2.position.set(0.45, HAB - 0.005, -1.6); g.add(R.mancha2); }
  R.gota = mesh(new THREE.SphereGeometry(0.03, 12, 10), gotaM, 0, 0, 0); R.gota.scale.set(0.8, 1.35, 0.8); R.gota.castShadow = false; g.add(R.gota);
  R.gota2 = mesh(new THREE.SphereGeometry(0.03, 12, 10), gotaM, 0, 0, 0); R.gota2.scale.set(0.8, 1.35, 0.8); R.gota2.castShadow = false; g.add(R.gota2);
  R.y0 = y0;
  sombras(g);
  for (const o of [piso, techo, az, sup]) o.castShadow = false;
  return g;
}
cocina(Y3, true); cocina(0, false);
// la losa entre las dos (y su corte rayado a la vista en el frente), la de abajo del 2B y la de arriba del 3B
{
  const corteT = lienzo(1024, 128, (x, w, h) => { x.fillStyle = "#b9b6a8"; x.fillRect(0, 0, w, h); x.strokeStyle = "#6f6c62"; x.lineWidth = 6; for (let i = -h; i < w; i += 34) { x.beginPath(); x.moveTo(i, h); x.lineTo(i + h, 0); x.stroke(); } x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, 8); x.fillRect(0, h - 8, w, 8); });
  corteT.wrapS = THREE.RepeatWrapping; corteT.repeat.set(3, 1);
  const losaM = [mat(0xa9a69a, 0.9), mat(0xa9a69a, 0.9), mat(0xa9a69a, 0.9), mat(0xa9a69a, 0.9), new THREE.MeshStandardMaterial({ map: corteT, roughness: 0.9 }), mat(0xa9a69a, 0.9)];
  for (const yTop of [Y3, 0, Y3 + HAB + LOSA]) { const l = new THREE.Mesh(new THREE.BoxGeometry(2 * XW + 1.6, LOSA, ZF - ZB + 0.2), losaM); l.position.set(0, yTop - LOSA / 2, (ZF + ZB) / 2 - 0.1); l.receiveShadow = true; ED.add(l); }
  // la mancha que baja por la losa (el agua que pasa del 3B al 2B), en el corte
  const fil = lienzo(256, 128, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "rgba(110,82,72,0.75)"; x.beginPath(); x.ellipse(w / 2, h / 2, w * 0.42, h * 0.48, 0, 0, 7); x.fill(); x.fillStyle = "rgba(90,66,58,0.8)"; x.beginPath(); x.ellipse(w / 2, h / 2, w * 0.2, h * 0.48, 0, 0, 7); x.fill(); });
  const f = new THREE.Mesh(new THREE.PlaneGeometry(0.5, LOSA - 0.02), new THREE.MeshBasicMaterial({ map: fil, transparent: true, depthWrite: false })); f.position.set(-0.6, Y3 - LOSA / 2, ZF + 0.105); ED.add(f); COC.filtra = f;
  // las paredes de los vecinos (3A y 2A a los costados): fachada cortada crema, para que la grúa nunca vea vacío
  for (const s of [-1, 1]) { const w = cajaS(0.8, 2 * (HAB + LOSA) + LOSA, 0.25, mat(0xdcd8cb, 0.9), s * (XW + 0.6), (HAB + LOSA) - LOSA / 2 + 0.2, ZF - 0.1); w.castShadow = false; ED.add(w); }
  // el piso de afuera (la vereda) para el pie de la grúa
  const ver = mesh(new THREE.PlaneGeometry(8, 6), mat(0x4a4f58, 0.9), 0, -LOSA, ZF + 3); ver.rotation.x = -Math.PI / 2; ver.castShadow = false; ED.add(ver);
}
const solED = new THREE.DirectionalLight(0xc8d6f0, 0.5);
solED.castShadow = true; solED.shadow.mapSize.set(2048, 2048); solED.shadow.bias = -0.0008; solED.shadow.radius = 3;
Object.assign(solED.shadow.camera, { left: -4, right: 4, top: 7, bottom: -2, near: 0.5, far: 24 });
solED.position.set(EDX + 2.5, 8, 8); solED.target.position.set(EDX, 2.5, -0.5); scene.add(solED, solED.target);
const cieloED = new THREE.HemisphereLight(0xe8e4da, 0x4a4e5a, 1.25); scene.add(cieloED);
const frenteED = new THREE.DirectionalLight(0xfff1dc, 0.9); frenteED.position.set(EDX - 1, 4, 6); frenteED.target.position.set(EDX, 3, -1); scene.add(frenteED, frenteED.target);

// =====================================================================================================
// EL LIVING DE DON ALBERTO (x = ALX): la mesa con el mantel crema, el mate, la ventana de día; don Alberto sentado (solo se
// ven sus manos con el celular, desde arriba de su hombro)
// =====================================================================================================
const ALX = 120;
const AL = new THREE.Group(); AL.position.x = ALX; scene.add(AL);
{
  const piso = mesh(new THREE.PlaneGeometry(6, 6), mat(0xb08d62, 0.7), 0, 0, 0); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; AL.add(piso);
  const pared = mesh(new THREE.PlaneGeometry(6, 3), mat(0xe9e2cf, 0.9), 0, 1.5, -1.4); pared.castShadow = false; AL.add(pared);
  AL.add(mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.74, 12), M.navy3, 0, 0.37, 0));
  AL.add(caja(1.3, 0.04, 0.9, mat(0x9a6a42, 0.6), 0, 0.76, 0, 0.01));
  AL.add(caja(0.9, 0.006, 0.55, mat(0xefeee5, 0.9), 0.05, 0.783, 0.05, 0.003));   // el individual
  const mt = crearMate(); mt.position.set(0.36, 0.78, -0.12); AL.add(mt);
  const ventT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#cfe3ee"; x.fillRect(0, 0, w, h); x.fillStyle = "#8fb7a0"; x.fillRect(0, 170, w, 86); });
  AL.add(mesh(new THREE.PlaneGeometry(1.0, 0.9), new THREE.MeshBasicMaterial({ map: ventT }), -0.5, 1.6, -1.39));
  AL.add(caja(1.08, 0.98, 0.04, M.navy, -0.5, 1.6, -1.41, 0.01));
  sombras(AL);
}
const solAL = new THREE.DirectionalLight(0xfff3e2, 1.6);
solAL.castShadow = true; solAL.shadow.mapSize.set(1024, 1024); solAL.shadow.bias = -0.0008; solAL.shadow.radius = 3;
Object.assign(solAL.shadow.camera, { left: -2, right: 2, top: 2, bottom: -2, near: 0.5, far: 12 });
solAL.position.set(ALX - 1.5, 4, 2.5); solAL.target.position.set(ALX, 0.8, 0); scene.add(solAL, solAL.target);
const cieloAL = new THREE.HemisphereLight(0xf7f4ec, 0x6b6a62, 1.8); scene.add(cieloAL);

// =====================================================================================================
// LOS PERSONAJES: Silvana y Diego (los de la serie), Agustina (la de inmobiliaria-busqueda, en pijama), el vecino del 2B
// (NUEVO, mudo: ~65, canoso de costados, buzo gris), Julio el sanitario (NUEVO, mudo: ~45, camisa de trabajo navy, barba
// corta) y don Alberto (solo sus manos)
// =====================================================================================================
const silvana = crearPersonaje({ ...DEFECTO, nombre: "Silvana", mejillasBajas: true, piel: PIEL.clara, pelo: 0x9ea3ad, peinado: "rodete", rodeteAtras: 0.42, cejasColor: 0x8a7f72, cejaFina: true, pestanas: 0x1a1414, cuelloFino: true,
  camisa: C.cr, mangas: "largas", cuello: C.cr, cuelloBotones: false, campera: { color: C.navy3, cuello: C.navy3, cierre: C.navy2, abierta: true },
  pantalon: C.navy, zapatos: C.navy2, aros: C.g, labiosPegados: true, labios: 0xb5555a, mejillas: 0xe8968a, panza: 1.02, nariz: 0.05, alto: 0.98, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const diego = crearPersonaje({ ...DEFECTO, nombre: "Diego", mejillasBajas: true, piel: PIEL.clara, pelo: PELO.castaño, peinado: "jopo", jopoAlto: 0.7, barba: 0x4a3222, barbaLarga: 0.4, barbaOpacidad: 0.6, cejasColor: 0x4a3222,
  camisa: 0xf7f7f2, mangas: "largas", cuello: 0xf7f7f2, cuelloBotones: false, campera: { color: C.navy2, cuello: C.navy2, cierre: C.navy3, abierta: true },
  pantalon: 0x3a3f4a, zapatos: 0x3b2a20, panza: 0.98, nariz: 0.056, mejillas: 0xe39282, alto: 1.03, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const agustina = crearPersonaje({ ...DEFECTO, nombre: "Agustina", mejillasBajas: true, piel: PIEL.media, pelo: 0x3b2a22, peinado: "coletaAlta", cejasColor: 0x3b2a22, cejaFina: true, pestanas: 0x1a1414, cuelloFino: true,
  camisa: C.cr, mangas: "largas", cuello: null, cuelloBotones: false, cuelloAlto: 0.05, franja: null,
  pantalon: 0x2c4268, zapatos: C.cr, pantuflas: { color: 0x2c4268, borde: C.cr, suela: C.navy }, aros: C.g, labiosPegados: true, labios: 0xb5555a, mejillas: 0xe39282, panza: 0.95, nariz: 0.046, alto: 0.96, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const vecino = crearPersonaje({ ...DEFECTO, nombre: "Vecino", mejillasBajas: true, piel: PIEL.clara, pelo: 0xc9c6bf, peinado: "costados", cejasColor: 0xb9b5ad, cejaGruesa: true,
  camisa: 0x8a909a, mangas: "largas", cuello: 0x777d87, cuelloBotones: false, cuelloAlto: 0.06, pantalon: C.navy2, zapatos: 0x2a2220, panza: 1.1, nariz: 0.064, mejillas: 0xe39282, alto: 0.98, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const julio = crearPersonaje({ ...DEFECTO, nombre: "Julio", mejillasBajas: true, piel: PIEL.trigueña, pelo: PELO.negro, peinado: "corto", cejasColor: 0x2a2220, barba: 0x2a2220, barbaLarga: 0.35, barbaOpacidad: 0.6,
  camisa: C.navy3, mangas: "largas", cuello: C.navy2, cuelloBotones: false, cuelloAlto: 0.06, pantalon: 0x3a3f4a, zapatos: 0x2a2220, panza: 1.04, nariz: 0.06, mejillas: 0xc9785e, alto: 1.02, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const alberto = crearPersonaje({ ...DEFECTO, nombre: "Alberto", mejillasBajas: true, piel: PIEL.clara, pelo: 0xd3cfc6, peinado: "costados", cejasColor: 0xe0dcd4,
  camisa: 0xdfe6ee, mangas: "largas", cuello: 0xdfe6ee, campera: { color: C.navy2, cuello: C.navy2, cierre: C.navy3, abierta: true }, pantalon: C.navy2, zapatos: 0x6b3f2e, panza: 1.06, nariz: 0.064, mejillas: 0xe8968a, alto: 1.0, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const TODOS = [silvana, diego, agustina, vecino, julio, alberto];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// la caja de herramientas de Julio (gris metálica, manija navy)
const cajaH = new THREE.Group();
{ cajaH.add(caja(0.42, 0.18, 0.2, mat(0x9aa1ab, 0.35, { metalness: 0.5 }), 0, -0.14, 0, 0.012)); cajaH.add(caja(0.42, 0.02, 0.2, mat(0x7d848e, 0.35, { metalness: 0.5 }), 0, -0.05, 0, 0.006)); cajaH.add(caja(0.2, 0.02, 0.03, M.navy, 0, 0.0, 0, 0.008)); for (const s of [-1, 1]) cajaH.add(caja(0.02, 0.05, 0.03, M.navy, s * 0.1, -0.025, 0, 0.006)); sombras(cajaH); scene.add(cajaH); }
// los recipientes del 3B (en el piso, alrededor de la mancha) y el paraguas
const balde = recipiente("balde"), olla = recipiente("olla"), palangana = recipiente("palangana");
for (const r of [balde, olla, palangana]) { ED.add(r); }
balde.position.set(-0.95, Y3, -0.35); olla.position.set(-0.55, Y3, 0.05); palangana.position.set(-1.3, Y3, 0.25);
const paraguas = paraguasAbierto(); scene.add(paraguas);
const paraguasC = paraguasCerrado(); scene.add(paraguasC);
const trapo = caja(0.22, 0.015, 0.16, mat(0xc7655b, 0.95), 0, 0, 0, 0.006); scene.add(trapo);
// los celulares
const pantA = lienzo(600, 1200, () => {});        // el de Agustina
const pantS = lienzo(600, 1200, () => {});        // el de Silvana
const pantDg = lienzo(600, 1200, () => {});       // el de Diego
const pantAl = lienzo(600, 1200, () => {});       // el de don Alberto
const celA = crearCelular(pantA, C.gd, 0.09, 0.18); scene.add(celA);
const celS = crearCelular(pantS, C.cr2, 0.09, 0.18); scene.add(celS);
const celD = crearCelular(pantDg, C.navy3, 0.09, 0.18); scene.add(celD);
const celAl = crearCelular(pantAl, C.navy, 0.09, 0.18); scene.add(celAl);
