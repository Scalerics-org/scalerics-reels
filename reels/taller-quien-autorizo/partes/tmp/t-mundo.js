// =====================================================================================================
// LO NUEVO DE taller-quien-autorizo
// =====================================================================================================
const CAVF = (s, w = 700) => `${w} ${s}px "Caveat", cursive`;
const ROJO = "#c7655b", VERDE = "#5ce611";
// ---- autos: el de Walter (hatchback blanco SBC 4127), el de Graciela (sedán crema), la camioneta de Daniel ----
const autoW = crearAuto(0xf3f2ec, "SBC 4127", { hatch: true, puerta: true }); scene.add(autoW);
const autoG = crearAuto(0xe2dfcf, "SAF 2290", {}); scene.add(autoG);
const autoD = crearAuto(0x9fb3cc, "SDA 6182", { util: true }); scene.add(autoD);
// (final) la cabina de la camioneta de Daniel con los vidrios oscuros (no se ve el chofer) y un reflejo en la ventanilla
{ const osc = new THREE.MeshStandardMaterial({ color: 0x141a26, roughness: 0.12, metalness: 0.6 }); autoD.traverse((o) => { if (o.isMesh && o.material === ML.vidrio) o.material = osc; });
  const reflT = lienzo(256, 128, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "rgba(239,238,229,0.55)"; x.beginPath(); x.moveTo(40, h); x.lineTo(110, 0); x.lineTo(150, 0); x.lineTo(80, h); x.fill(); x.fillStyle = "rgba(239,238,229,0.3)"; x.beginPath(); x.moveTo(130, h); x.lineTo(190, 0); x.lineTo(205, 0); x.lineTo(145, h); x.fill(); });
  const zA = autoD.userData.zA, W = autoD.userData.W;
  for (const [zc, L] of [[zA - 0.38, 0.6], [zA - 1.14, 0.74]]) { const r = new THREE.Mesh(new THREE.PlaneGeometry(L, 0.32), new THREE.MeshBasicMaterial({ map: reflT, transparent: true, depthWrite: false, toneMapped: false })); r.position.set(-(W / 2 - 0.08) - 0.018, 1.02, zc); r.rotation.y = -Math.PI / 2; autoD.add(r); } }
const CAR_Y = 0.78, H_ELEV = CAR_Y + 0.085;          // el auto arriba: la panza a 1,04 (la rueda a la altura del pecho)
const CAR_P = { x: -0.3, z: -3.4 };                  // parte 2: el auto de Walter abajo, a un costado del portón
// ---- el freno de la rueda delantera izquierda (la rueda sacada): disco, campana con espárragos, pinza, pastilla en el hierro ----
const discoT = lienzo(512, 512, (x, w) => {
  const c = w / 2;
  x.fillStyle = "#6f767f"; x.fillRect(0, 0, w, w);
  x.fillStyle = "#aeb5bd"; x.beginPath(); x.arc(c, c, 252, 0, 7); x.fill();
  x.strokeStyle = "#8d949d"; x.lineWidth = 3; for (let r = 130; r < 250; r += 8) { x.beginPath(); x.arc(c, c, r, 0, 7); x.stroke(); }
  x.strokeStyle = "#4e545c"; x.lineWidth = 7; for (const r of [176, 204, 226]) { x.beginPath(); x.arc(c, c, r, 0, 7); x.stroke(); }   // las rayas que deja el hierro
  x.strokeStyle = "#8a6450"; x.lineWidth = 12; x.beginPath(); x.arc(c, c, 246, 0, 7); x.stroke();                                    // el borde con óxido
  x.fillStyle = "#5a616b"; x.beginPath(); x.arc(c, c, 122, 0, 7); x.fill();
  x.fillStyle = "#3a3f47"; x.beginPath(); x.arc(c, c, 50, 0, 7); x.fill();
});
const FRENO = new THREE.Group();
{
  const disco = mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.026, 40), [M.acero, new THREE.MeshStandardMaterial({ map: discoT, roughness: 0.4, metalness: 0.45 }), new THREE.MeshStandardMaterial({ map: discoT, roughness: 0.4, metalness: 0.45 })]);
  disco.rotation.z = Math.PI / 2; FRENO.add(disco);
  const camp = mesh(new THREE.CylinderGeometry(0.068, 0.072, 0.05, 28), mat(0x5a616b, 0.45, { metalness: 0.4 }), 0.032, 0, 0); camp.rotation.z = Math.PI / 2; FRENO.add(camp);
  const tapa = mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.02, 16), mat(0x2e3238, 0.5), 0.065, 0, 0); tapa.rotation.z = Math.PI / 2; FRENO.add(tapa);
  for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + 0.4; const e = mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.05, 10), M.acero, 0.075, Math.cos(a) * 0.048, Math.sin(a) * 0.048); e.rotation.z = Math.PI / 2; FRENO.add(e); }
  // la pinza (rojo apagado, es el problema): adelante arriba, abraza el disco; la pastilla de afuera asoma por el borde
  const piv = new THREE.Group(); piv.rotation.x = -0.75; FRENO.add(piv);   // gira la pinza sobre el disco (ángulo desde arriba hacia adelante)
  const pinzaM = mat(0xb5574d, 0.55);
  piv.add(caja(0.04, 0.062, 0.14, pinzaM, 0.042, 0.098, 0, 0.012));    // la mitad de afuera (con el pistón)
  piv.add(caja(0.032, 0.062, 0.14, pinzaM, -0.036, 0.098, 0, 0.01));   // la mitad de adentro
  piv.add(caja(0.11, 0.024, 0.042, pinzaM, 0.003, 0.172, 0.05, 0.008)); piv.add(caja(0.11, 0.024, 0.042, pinzaM, 0.003, 0.172, -0.05, 0.008));   // los puentes (ventana al medio)
  for (const z of [-0.045, 0.045]) { const b = mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.016, 6), M.acero, 0.068, 0.098, z); b.rotation.z = Math.PI / 2; piv.add(b); }
  // la pastilla: chapa de acero sin material (en el hierro), el borde brillante asoma arriba de la pinza; una pizca de
  // material oscuro, gastado
  const chapaM = mat(0xd9dee4, 0.25, { metalness: 0.8 });
  const chapa = caja(0.012, 0.06, 0.118, chapaM, 0.02, 0.137, 0, 0.004); piv.add(chapa);
  piv.add(caja(0.004, 0.05, 0.11, mat(0x2a2522, 0.9), 0.0145, 0.135, 0, 0.0015));
  piv.add(caja(0.0125, 0.008, 0.08, mat(0xd28a52, 0.4, { metalness: 0.6 }), 0.02, 0.165, 0.0, 0.002));   // el filo raspado (naranja apagado)
  FRENO.userData.pastilla = chapa; FRENO.userData.piv = piv;
  sombras(FRENO);
}
// el hueco de la rueda (semicírculo oscuro sobre el costado del auto, detrás del freno)
const ARCO = mesh(new THREE.CircleGeometry(0.36, 32, 0, Math.PI), mat(0x1a1f2b, 0.9)); ARCO.castShadow = false;
{
  const ud = autoW.userData, zR = ud.L / 2 - 0.58;
  FRENO.position.set(ud.W / 2 + 0.045, 0.3, zR); autoW.add(FRENO);
  ARCO.position.set(ud.W / 2 + 0.003, 0.3, zR); ARCO.rotation.y = Math.PI / 2; autoW.add(ARCO);
  for (const r of ud.ruedas) if (r.userData.sx === 1 && r.userData.sz === 1) { r.visible = false; ud.ruedaSacada = r; }
}
// la rueda sacada, acostada en el piso al lado de la columna
const RUEDA_SUELTA = crearRueda(); RUEDA_SUELTA.position.set(-0.95, 0.11, -1.35); RUEDA_SUELTA.rotation.set(0, 0.3, Math.PI / 2); scene.add(RUEDA_SUELTA);
// ---- la linterna de Maxi: cuerpo navy, cabezal de acero, el haz cálido (cono) y una luz focal sobre la pinza ----
const LINTERNA = new THREE.Group(); scene.add(LINTERNA);
{
  LINTERNA.add(mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.13, 14), M.navy, 0, -0.03, 0));
  LINTERNA.add(mesh(new THREE.CylinderGeometry(0.026, 0.018, 0.045, 16), M.acero, 0, 0.055, 0));
  const lente = mesh(new THREE.CircleGeometry(0.023, 16), new THREE.MeshBasicMaterial({ color: 0xfff6d8 }), 0, 0.078, 0); lente.rotation.x = -Math.PI / 2; LINTERNA.add(lente);
  LINTERNA.add(caja(0.01, 0.022, 0.012, M.g, 0.016, -0.0, 0, 0.003));
  sombras(LINTERNA);
}
const HAZ = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.11, 1, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff0c2, transparent: true, opacity: 0.09, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
HAZ.castShadow = false; scene.add(HAZ);
const FOCO = new THREE.SpotLight(0xfff0c8, 5, 3.5, 0.32, 0.6, 1.6); scene.add(FOCO, FOCO.target);
// ---- la orden de trabajo de papel (en la mano de Óscar): "Cambio de aceite y filtro" ----
const ordenT = lienzo(300, 420, (x, w, h) => {
  x.fillStyle = "#f6f5f0"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 56);
  x.fillStyle = "#efeee5"; x.font = F(800, 30); x.textBaseline = "middle"; x.fillText("ORDEN 1.640", 20, 29);
  x.strokeStyle = "#b4b2a3"; x.lineWidth = 3; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(20, 110 + i * 46); x.lineTo(w - 20, 110 + i * 46); x.stroke(); }
  x.fillStyle = "#16243d"; x.font = CAVF(40); x.fillText("Cambio de aceite", 22, 96); x.fillText("y filtro", 22, 142);
  x.font = CAVF(54); x.fillStyle = "#0b1220"; x.fillText("$ 7.300", 80, 360);
});
const ORDEN = new THREE.Group(); scene.add(ORDEN);
{ const p = plano(0.12, 0.168, ordenT, 0, 0, 0); p.material.side = THREE.DoubleSide; ORDEN.add(p); }
// ---- la boleta del recuerdo: "Correa · $ 5.400" a mano ----
const boletaT = lienzo(320, 440, (x, w, h) => {
  x.fillStyle = "#fbf8ec"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.textBaseline = "middle"; ajustar(x, "MECÁNICA ÓSCAR", 900, 32, w - 40); x.fillText("MECÁNICA ÓSCAR", 20, 44);   // (r1) entero
  x.fillStyle = "#c9d3e2"; for (let i = 0; i < 6; i++) x.fillRect(22, 120 + i * 52, w - 44, 3);
  x.fillStyle = "#0b1220"; x.font = CAVF(70); x.fillText("Correa", 30, 140); x.font = CAVF(92); x.fillText("$ 5.400", 40, 232);   // (r1) el monto arriba del pulgar
});
const BOLETA = new THREE.Group(); scene.add(BOLETA);
{ const p = plano(0.15, 0.206, boletaT, 0, 0, 0); p.material.side = THREE.DoubleSide; BOLETA.add(p); }
// ---- el reloj de pared, arriba del portón ----
const RELOJ = crearReloj(0.44); RELOJ.position.set(LX, 3.0, ZF + 0.14); scene.add(RELOJ);   // (r1) grande, en la pared detrás del elevador (el general lo ve entero)
// =====================================================================================================
// LA OFICINA DE WALTER (lejos del taller, x = 20): piso, pared con una pantalla con un gráfico genérico, la mesa de
// reunión de madera clara, sillas, la taza y el cuaderno. Walter sentado de frente; dos compañeros de espaldas.
// =====================================================================================================
const OFX = 20;
const OF = new THREE.Group(); scene.add(OF);
const MESA = { x: OFX, z: 0, y: 0.72 };
{
  const piso = mesh(new THREE.PlaneGeometry(9, 9), mat(0x9aa3ad, 0.9), OFX, 0, 0); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; OF.add(piso);
  const pared = (w, x, z, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; OF.add(g); const b = mesh(new THREE.BoxGeometry(w, 1.1, 0.12), M.navy3, 0, 0.55, 0); b.castShadow = false; g.add(b); const c = mesh(new THREE.BoxGeometry(w, 2.4, 0.12), M.pared, 0, 2.3, 0); c.castShadow = false; g.add(c); g.add(caja(w, 0.05, 0.14, M.g, 0, 1.1, 0, 0.01)); };
  pared(9, OFX, -2.4, 0); pared(9, OFX - 3.2, 0, Math.PI / 2); pared(9, OFX + 3.2, 0, -Math.PI / 2); pared(9, OFX, 4.0, Math.PI);
  // la pantalla de pared con un gráfico de barras genérico
  const grafT = lienzo(800, 450, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.font = F(800, 44); x.textBaseline = "middle"; x.fillText("Ventas · trimestre", 40, 56); const hs = [120, 170, 150, 230, 260, 300]; hs.forEach((v, i) => { x.fillStyle = i === 5 ? "#5ce611" : "#2c4268"; x.fillRect(70 + i * 115, 410 - v, 80, v); }); x.fillStyle = "#b4b2a3"; x.fillRect(50, 412, w - 100, 4); });
  OF.add(caja(1.62, 0.94, 0.05, M.navy, OFX, 1.75, -2.3, 0.02));
  OF.add(plano(1.54, 0.866, grafT, OFX, 1.75, -2.27, true));
  // la mesa
  OF.add(caja(1.9, 0.05, 1.1, mat(0xd9b98a, 0.65), MESA.x, MESA.y, MESA.z, 0.02));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) OF.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, MESA.y, 10), M.navy3, MESA.x + sx * 0.82, MESA.y / 2, MESA.z + sz * 0.42));
  // la taza y el cuaderno (al lado del celular)
  const taza = new THREE.Group(); taza.position.set(OFX - 0.2, MESA.y + 0.025, -0.2); OF.add(taza);
  taza.add(mesh(new THREE.CylinderGeometry(0.04, 0.034, 0.09, 20), M.blanco ?? mat(0xf6f5f0, 0.4), 0, 0.045, 0));
  { const asa = mesh(new THREE.TorusGeometry(0.024, 0.007, 8, 16), mat(0xf6f5f0, 0.4), 0.045, 0.05, 0); taza.add(asa); }
  taza.add(mesh(new THREE.CircleGeometry(0.034, 16).rotateX(-Math.PI / 2), mat(0x4a3022, 0.3), 0, 0.085, 0));
  OF.add(caja(0.16, 0.012, 0.22, M.navy2, OFX + 0.38, MESA.y + 0.031, -0.22, 0.004));
  OF.add(caja(0.15, 0.004, 0.21, mat(0xf6f5f0, 0.8), OFX + 0.38, MESA.y + 0.039, -0.22, 0.002));
  sombras(OF);
}
const sillaW = crearSilla(); sillaW.position.set(OFX, 0, -0.71); scene.add(sillaW);
const sillasC = [-0.55, 0.55].map((dx) => { const s = crearSilla(); s.position.set(OFX + dx, 0, 0.67); s.rotation.y = Math.PI; scene.add(s); return s; });
