
// =====================================================================================================
// LA ROTISERÍA DE GRACIELA (x = 0): el mostrador corre hacia la cámara (eje z) y separa a los dos: el vendedor a la izquierda
// (el lado del público, con la vidriera de la calle) y Graciela a la derecha (el spiedo y el estante)
// =====================================================================================================
const ROT = new THREE.Group(); scene.add(ROT);
const MOS = { x: 0.31, y: 0.82, z0: -2.0, z1: 1.6 }, RFONDO = -2.7;
const VIDRIO = new THREE.MeshStandardMaterial({ color: 0xdcebf5, roughness: 0.08, transparent: true, opacity: 0.16, depthWrite: false });
const BARRAS = [];
{
  const azul = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#f4f4ef"; x.fillRect(0, 0, w, h); x.strokeStyle = "#d3d6d0"; x.lineWidth = 6; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 128, 0); x.lineTo(i * 128, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 128); x.lineTo(w, i * 128); x.stroke(); } });
  azul.wrapS = azul.wrapT = THREE.RepeatWrapping;
  const pared = (w, x, z, ry) => { const tx = azul.clone(); tx.needsUpdate = true; tx.repeat.set(w / 0.6, 3.2 / 0.6); const p = mesh(new THREE.PlaneGeometry(w, 3.2), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.5 }), x, 1.6, z); p.rotation.y = ry; p.castShadow = false; ROT.add(p); };
  pared(4.8, 0, RFONDO, 0); pared(7, -2.4, 0.8, Math.PI / 2); pared(7, 2.4, 0.8, -Math.PI / 2);
  for (const [w, d, x, z] of [[4.8, 0.03, 0, RFONDO + 0.015], [0.03, 7, -2.385, 0.8], [0.03, 7, 2.385, 0.8]]) ROT.add(cajaS(w, 0.13, d, M.g, x, 1.5, z));
  const piso = lienzo(512, 512, (x) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.fillStyle = (i + j) % 2 ? "#dcdacd" : "#2c4268"; x.fillRect(i * 64, j * 64, 64, 64); } });
  piso.wrapS = piso.wrapT = THREE.RepeatWrapping; piso.repeat.set(2.4, 3.5);
  const p = mesh(new THREE.PlaneGeometry(4.8, 7), new THREE.MeshStandardMaterial({ map: piso, roughness: 0.55 }), 0, 0.004, 0.8); p.rotation.x = -Math.PI / 2; p.castShadow = false; ROT.add(p);
  ROT.add(cajaS(4.8, 0.1, 7, new THREE.MeshBasicMaterial({ color: 0xe9e6d8 }), 0, 3.22, 0.8));
  // el mostrador: cuerpo navy, tapa de madera, la franja verde
  const L = MOS.z1 - MOS.z0, zc = (MOS.z0 + MOS.z1) / 2;
  ROT.add(caja(MOS.x * 2 - 0.05, MOS.y - 0.05, L - 0.04, M.navy3, 0, (MOS.y - 0.05) / 2, zc, 0.03)); ROT.add(caja(MOS.x * 2 + 0.06, 0.06, L + 0.04, mat(0xc89a64, 0.55), 0, MOS.y - 0.03, zc, 0.02));
  ROT.add(caja(MOS.x * 2 - 0.12, 0.07, 0.02, M.g, 0, 0.55, MOS.z1 - 0.01, 0.01));
  // adelante, sobre el mostrador: la bandeja de empanadas
  { const em = mat(0xd99a48, 0.55), em2 = mat(0xb97a30, 0.6); ROT.add(caja(0.56, 0.025, 0.3, mat(0xc9ccd2, 0.35, { metalness: 0.4 }), 0, MOS.y + 0.012, 1.28, 0.01)); ROT.add(caja(0.52, 0.01, 0.26, M.cr, 0, MOS.y + 0.028, 1.28, 0.004));
    for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) { const g = new THREE.Group(); g.position.set(-0.19 + i * 0.127, MOS.y + 0.035, 1.215 + j * 0.125); g.rotation.y = 0.15 * ((i + j) % 3 - 1); const c = mesh(new THREE.SphereGeometry(1, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), em); c.scale.set(0.057, 0.045, 0.04); g.add(c); for (let k = 0; k < 7; k++) { const a = 0.35 + k * 0.4; g.add(mesh(new THREE.SphereGeometry(0.011, 8, 6), em2, Math.cos(a) * 0.057, 0.008, Math.sin(a) * 0.042)); } ROT.add(g); } }
  // la izquierda: la vidriera a la calle (cielo celeste, la vereda de enfrente) con el marco navy
  const calleT = lienzo(600, 700, (x, w, h) => { x.fillStyle = "#bfe0f2"; x.fillRect(0, 0, w, h); x.fillStyle = "#e6dcc4"; x.fillRect(0, h * 0.34, w * 0.52, h * 0.5); x.fillStyle = "#d3c3a2"; x.fillRect(w * 0.52, h * 0.24, w * 0.5, h * 0.6); x.fillStyle = "#4a6690"; for (const [X, Y] of [[60, 300], [190, 300], [370, 240], [490, 240]]) x.fillRect(X, Y, 74, 96); x.fillStyle = "#16243d"; x.fillRect(90, 450, 90, 140); x.fillRect(420, 440, 90, 150); x.fillStyle = "#9aa2ae"; x.fillRect(0, h * 0.84, w, h * 0.16); });
  ROT.add(caja(1.24, 1.44, 0.06, M.navy2, -1.35, 1.75, RFONDO + 0.03, 0.02)); ROT.add(plano(1.1, 1.3, calleT, -1.35, 1.75, RFONDO + 0.065, true)); ROT.add(caja(0.05, 1.3, 0.03, M.navy2, -1.35, 1.75, RFONDO + 0.07, 0.005));
  // la derecha: el spiedo con tres barras de pollos que giran y la luz de las brasas
  const sp = new THREE.Group(); sp.position.set(1.3, 0.95, RFONDO + 0.42); ROT.add(sp);
  const acero = mat(0xc9ccd2, 0.3, { metalness: 0.45 }), aceroO = mat(0x8a8e98, 0.4, { metalness: 0.4 });
  sp.add(caja(1.5, 0.9, 0.6, aceroO, 0, -0.47, 0)); for (const s of [-1, 1]) sp.add(caja(0.08, 1.3, 0.62, acero, s * 0.73, 0.63, 0)); sp.add(caja(1.54, 0.1, 0.64, acero, 0, 1.3, 0)); sp.add(caja(1.54, 0.06, 0.64, acero, 0, 0, 0));
  const brasas = lienzo(512, 384, (x, w, h) => { x.fillStyle = "#b9602f"; x.fillRect(0, 0, w, h); x.fillStyle = "#df9650"; for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(i * 60 - 10, h); x.quadraticCurveTo(i * 60 + 20, h * 0.2, i * 60 + 50, h); x.fill(); } });
  sp.add(plano(1.4, 1.2, brasas, 0, 0.64, -0.26, true));
  const dor = mat(0xc98a3a, 0.45), dor2 = mat(0xa86a2a, 0.5);
  for (let b = 0; b < 3; b++) {
    const barra = new THREE.Group(); barra.position.set(0, 0.26 + b * 0.38, 0.02); sp.add(barra); BARRAS.push(barra); barra.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.4, 8).rotateZ(Math.PI / 2), acero));
    for (let k = 0; k < 3; k++) { const pg = new THREE.Group(); pg.position.x = -0.45 + k * 0.45; barra.add(pg); const cu = mesh(new THREE.SphereGeometry(0.14, 18, 14), dor); cu.scale.set(1.05, 0.82, 0.86); pg.add(cu); for (const s of [-1, 1]) { const mu = mesh(new THREE.SphereGeometry(0.06, 12, 8), dor2, -0.06, -0.06, s * 0.08); mu.scale.set(1.4, 0.9, 0.9); pg.add(mu); } pg.rotation.x = k * 1.3; }
  }
  // arriba de todo, entre los dos: el cartel de tiza con lo que hay
  const piz = lienzo(900, 480, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.strokeStyle = "#c89a64"; x.lineWidth = 30; x.strokeRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.font = CAV(120); ["Pollo al spiedo", "Milanesas", "Papas fritas"].forEach((s, i) => x.fillText(s, w / 2, 145 + i * 125)); });
  ROT.add(plano(1.05, 0.56, piz, -0.12, 2.6, RFONDO + 0.03));
  for (let i = 0; i < 3; i++) ROT.add(caja(0.2, 0.3, 0.14, M.kraft, -0.16 + i * 0.16, MOS.y + 0.15, -2.45 + (i % 2) * 0.1, 0.01));   // bolsas de papel al fondo del mostrador
}
sombras(ROT); ROT.traverse((o) => { if (o.isMesh && o.material.transparent) o.castShadow = o.receiveShadow = false; });
{ const fuera = BARRAS.slice(); fusionar(ROT, fuera); }

// =====================================================================================================
// LA OFICINA DE RUBÉN (x = 60): el escritorio adelante, Rubén atrás del escritorio mirando a cámara, y al fondo la puerta vidriada
// del depósito, por donde entran Nico y Nati. En la pared, el cartel de la empresa: el mismo dibujo que la carpeta
// =====================================================================================================
const OX = 60, OFI = new THREE.Group(); OFI.position.x = OX; scene.add(OFI);
const ESCR = new THREE.Group(); ESCR.position.x = OX; scene.add(ESCR);   // el escritorio y lo que tiene encima (se saca en el plano de los dos)
const OZ = -2.7, PTA = { x: 0.86, w: 0.94 };
// el logo de la empresa: navy, etiqueta crema, la barra verde (carpeta y cartel)
function dibujarMarca(x, w, h) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; rr(x, w * 0.035, h * 0.075, w * 0.93, h * 0.85, h * 0.07);
  x.fillStyle = "#3fa60a"; x.fillRect(w * 0.035, h * 0.475, w * 0.93, h * 0.035);
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "DISTRIBUIDORA", 900, h * 0.3, w * 0.86); x.fillText("DISTRIBUIDORA", w / 2, h * 0.29); x.font = F(900, h * 0.38); x.fillText("RUBÉN", w / 2, h * 0.725);
}
const marcaT = lienzo(1200, 640, dibujarMarca);
let PUERTA;
{
  const pared = mat(0xefe6cf, 0.92), madera = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#c79d6c"; x.fillRect(0, 0, w, h); x.strokeStyle = "#ad8557"; x.lineWidth = 6; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.stroke(); } });
  madera.wrapS = madera.wrapT = THREE.RepeatWrapping; madera.repeat.set(3, 3);
  const p = mesh(new THREE.PlaneGeometry(5.2, 7), new THREE.MeshStandardMaterial({ map: madera, roughness: 0.7 }), 0, 0, 0.8); p.rotation.x = -Math.PI / 2; p.castShadow = false; OFI.add(p);
  const x0 = PTA.x - PTA.w / 2, x1 = PTA.x + PTA.w / 2;
  OFI.add(cajaS(x0 + 2.6, 3.2, 0.1, pared, (x0 - 2.6) / 2, 1.6, OZ - 0.05)); OFI.add(cajaS(2.6 - x1, 3.2, 0.1, pared, (x1 + 2.6) / 2, 1.6, OZ - 0.05)); OFI.add(cajaS(PTA.w, 0.9, 0.1, pared, PTA.x, 2.75, OZ - 0.05));
  for (const s of [-1, 1]) OFI.add(cajaS(0.1, 3.2, 7, pared, s * 2.6, 1.6, 0.8)); OFI.add(cajaS(5.2, 0.1, 7, new THREE.MeshBasicMaterial({ color: 0xe6dfcb }), 0, 3.22, 0.8));
  OFI.add(cajaS(x0 + 2.6, 0.14, 0.03, M.navy3, (x0 - 2.6) / 2, 0.07, OZ + 0.015));
  for (const x of [x0, x1]) OFI.add(caja(0.08, 2.34, 0.14, M.navy2, x, 1.17, OZ, 0.01)); OFI.add(caja(PTA.w + 0.08, 0.09, 0.14, M.navy2, PTA.x, 2.33, OZ, 0.01));
  // el cartel de la empresa
  OFI.add(caja(1.2, 0.66, 0.05, M.navy2, -0.5, 2.2, OZ + 0.03, 0.02)); OFI.add(plano(1.15, 0.613, marcaT, -0.5, 2.2, OZ + 0.058, true));
  // el depósito del otro lado: estanterías con cajas y bidones amarillos
  const dp = mesh(new THREE.PlaneGeometry(6, 5), mat(0x9aa2ae, 0.85), 0.8, 0.0, OZ - 2.6); dp.rotation.x = -Math.PI / 2; OFI.add(dp); OFI.add(cajaS(7, 4, 0.1, mat(0x4a6690, 0.95), 0.8, 2, OZ - 3.0));
  const bidM = mat(0xf2b632, 0.4), tapaM = M.gd;
  for (let e = 0; e < 3; e++) { const y = 0.12 + e * 0.8; OFI.add(caja(3.4, 0.07, 0.7, M.navy3, 0.95, y, OZ - 2.2, 0.01)); for (let i = 0; i < 7; i++) { const x = -0.45 + i * 0.47; if ((i + e) % 3) OFI.add(caja(0.42, 0.46, 0.5, M.kraft, x, y + 0.27, OZ - 2.2, 0.02)); else { OFI.add(caja(0.28, 0.44, 0.24, bidM, x, y + 0.26, OZ - 2.0, 0.05)); OFI.add(mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.07, 12), tapaM, x + 0.05, y + 0.51, OZ - 2.0)); } } }
  for (const x of [-0.72, 0.95, 2.6]) OFI.add(caja(0.08, 2.9, 0.08, M.navy3, x, 1.45, OZ - 1.82, 0.01));
  // una planta y el archivador a la izquierda
  OFI.add(caja(0.6, 1.0, 0.5, M.navy3, -2.1, 0.5, OZ + 0.32, 0.02)); for (let i = 0; i < 3; i++) OFI.add(caja(0.2, 0.03, 0.03, M.cr2, -2.1, 0.25 + i * 0.3, OZ + 0.585, 0.005));
  { const hm = mat(0x4f8a3a, 0.8); OFI.add(mesh(new THREE.CylinderGeometry(0.14, 0.11, 0.24, 16), M.cr2, -2.1, 1.12, OZ + 0.32)); for (let i = 0; i < 12; i++) { const a = i * 0.62; const h = mesh(new THREE.SphereGeometry(1, 10, 8), hm, -2.1 + Math.cos(a) * 0.13, 1.35 + (i % 4) * 0.11, OZ + 0.34 + Math.sin(a) * 0.12); h.scale.set(0.16, 0.05, 0.08); h.rotation.set(0.3, a, 0.6); OFI.add(h); } }
  fusionar(OFI);
  // la puerta vidriada: gira sobre su bisagra derecha, hacia el depósito
  PUERTA = new THREE.Group(); PUERTA.position.set(x1 - 0.05, 0, OZ); OFI.add(PUERTA);
  const w = PTA.w - 0.1; for (const x of [-0.035, -w + 0.035]) PUERTA.add(caja(0.07, 2.24, 0.05, M.navy3, x, 1.13, 0, 0.01)); for (const y of [0.06, 2.22]) PUERTA.add(caja(w, 0.09, 0.05, M.navy3, -w / 2, y, 0, 0.01)); const v = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.1, 2.1), VIDRIO); v.position.set(-w / 2, 1.14, 0); v.renderOrder = 3; PUERTA.add(v); PUERTA.add(caja(0.03, 0.3, 0.09, M.cr3, -w + 0.1, 1.05, 0, 0.01));
  // el escritorio: tapa clara, frente navy; papeles, el termo, un lapicero
  const D = { x: 0.98, z0: -0.2, z1: 1.5, y: 0.66 };
  ESCR.add(caja(D.x * 2, 0.05, D.z1 - D.z0, mat(0xd9b484, 0.6), 0, D.y - 0.025, (D.z0 + D.z1) / 2, 0.015)); ESCR.add(caja(D.x * 2 - 0.08, 0.6, 0.05, M.navy3, 0, 0.38, D.z1 - 0.05, 0.01)); for (const s of [-1, 1]) ESCR.add(caja(0.05, 0.66, D.z1 - D.z0 - 0.06, M.navy3, s * (D.x - 0.05), 0.35, (D.z0 + D.z1) / 2, 0.01)); ESCR.add(caja(D.x * 2 - 0.2, 0.06, 0.02, M.g, 0, 0.5, D.z1 - 0.02, 0.008));
  const hoja = (x, z, r) => { const g = new THREE.Group(); g.position.set(x, D.y + 0.004, z); g.rotation.y = r; g.add(cajaS(0.24, 0.006, 0.32, M.cr, 0, 0, 0)); for (let i = 0; i < 5; i++) g.add(cajaS(0.17, 0.002, 0.014, M.cr3, 0, 0.004, -0.1 + i * 0.045)); ESCR.add(g); };
  hoja(0.06, 0.5, 0.12); hoja(0.02, 0.52, -0.1);
  const lap = mesh(new THREE.CylinderGeometry(0.05, 0.045, 0.12, 18), M.navy2, -0.62, D.y + 0.06, 0.05); ESCR.add(lap); for (let i = 0; i < 3; i++) { const l = mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.17, 8), [M.g, M.red, M.cr][i], -0.635 + i * 0.016, D.y + 0.13, 0.05); l.rotation.z = 0.15 - i * 0.15; ESCR.add(l); }
  const termo = crearTermo(); termo.position.set(0.74, D.y, 0.08); ESCR.add(termo);
  // la calculadora y la bandeja de pedidos
  { const c = new THREE.Group(); c.position.set(-0.4, D.y, 0.46); c.rotation.y = 0.25; ESCR.add(c); const q = new THREE.Group(); q.rotation.x = 0.14; c.add(q); q.add(caja(0.24, 0.05, 0.31, M.navy2, 0, 0.045, 0, 0.02)); q.add(caja(0.19, 0.012, 0.06, new THREE.MeshBasicMaterial({ color: 0xb9d6a8 }), 0, 0.073, -0.105, 0.005)); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) q.add(caja(0.038, 0.02, 0.036, j === 3 ? M.g : M.cr, -0.075 + j * 0.05, 0.078, -0.035 + i * 0.047, 0.008)); }
  for (let i = 0; i < 4; i++) ESCR.add(caja(0.34, 0.008, 0.26, [M.cr, M.blanco][i % 2], 0.5 + i * 0.006, D.y + 0.006 + i * 0.009, 0.5 - i * 0.004, 0.002));
  sombras(ESCR); fusionar(ESCR);
}
// portada: tapa el cartel de la pared (se leía a medias detrás del sello)
const CARTEL_TAPA = cajaS(1.3, 0.76, 0.02, mat(0xefe6cf, 0.92), -0.5, 2.2, OZ + 0.08); OFI.add(CARTEL_TAPA);
const ESC_Y = 0.66;
// la silla de Rubén
const SILLA = new THREE.Group(); scene.add(SILLA);
{ const n = mat(0x35507f, 0.75); SILLA.add(caja(0.56, 0.09, 0.52, n, 0, 0.3, 0, 0.04)); SILLA.add(caja(0.56, 0.62, 0.09, n, 0, 0.72, -0.27, 0.05)); SILLA.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.28, 12), M.navy, 0, 0.14, 0)); sombras(SILLA); }
