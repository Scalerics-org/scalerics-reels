// =====================================================================================================
// EL AUTO: el de juguete de los talleres, ahora también hatchback (Walter: blanco, sin marca), con la puerta del conductor
// que se abre. Mira hacia +z; su izquierda (el lado del conductor) es +x. Origen en el piso, en el centro.
// =====================================================================================================
const llantaT = lienzo(256, 256, (x, w) => { x.fillStyle = "#23262c"; x.fillRect(0, 0, w, w); x.fillStyle = "#efeee5"; x.beginPath(); x.arc(w / 2, w / 2, w * 0.3, 0, 7); x.fill(); x.fillStyle = "#b4b2a3"; for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + (i / 4) * Math.PI * 2; x.beginPath(); x.arc(w / 2 + Math.cos(a) * w * 0.17, w / 2 + Math.sin(a) * w * 0.17, w * 0.05, 0, 7); x.fill(); } x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w / 2, w / 2, w * 0.07, 0, 7); x.fill(); });
const ML = { vidrio: mat(0x3a5480, 0.3, { metalness: 0.2, transparent: true, opacity: 0.6, depthWrite: false }), interior: mat(0x1f3254, 0.9), faro: new THREE.MeshStandardMaterial({ color: 0xfffbea, emissive: 0xfff4d0, emissiveIntensity: 0.6, roughness: 0.2 }), llanta: new THREE.MeshStandardMaterial({ map: llantaT, roughness: 0.6 }) };
function crearRueda() { const r = new THREE.Group(); const cub = mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.22, 28), [M.goma, ML.llanta, ML.llanta]); cub.rotation.z = Math.PI / 2; r.add(cub); return sombras(r); }
function crearAuto(color, patente, { hatch = false, puerta = false, util = false, vano = false, limpia = false, piloto = null } = {}) {
  const carro = mat(color, 0.42);
  const patenteT = lienzo(512, 150, (x, w, h) => { x.fillStyle = "#f8f7f2"; x.fillRect(0, 0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, patente, 800, 104, w - 50); x.fillText(patente, w / 2, h / 2 + 4); });
  const g = new THREE.Group();
  const L = hatch ? 3.05 : 3.3, W = 1.5;
  g.add(caja(W, 0.5, L, carro, 0, 0.53, 0, 0.16));
  const capot = new THREE.Group(); capot.position.set(0, 0.77, L / 2 - 1.09); g.add(capot);
  capot.add(caja(W - 0.04, 0.08, 1.05, carro, 0, 0, 0.52, 0.04));
  const cab = new THREE.Group(); g.add(cab);
  const zA = L / 2 - 1.07;   // el pie del parabrisas
  let para;
  if (hatch) {
    // techo largo hasta atrás, luneta casi vertical, sin baúl
    cab.add(caja(W - 0.06, 0.13, 1.78, M.navy3, 0, 1.26, zA - 0.97, 0.06));
    for (const sx of [-1, 1]) for (const [z, inc] of [[zA, -0.35], [zA - 0.72, 0], [-L / 2 + 0.22, 0.12]]) { const p = caja(0.07, 0.44, 0.09, carro, sx * (W / 2 - 0.08), 1.02, z, 0.02); p.rotation.x = inc; cab.add(p); }
    para = caja(W - 0.18, 0.46, 0.03, ML.vidrio, 0, 1.02, zA + 0.04, 0.02); para.rotation.x = -0.6; cab.add(para);
    const luneta = caja(W - 0.18, 0.44, 0.03, ML.vidrio, 0, 1.02, -L / 2 + 0.2, 0.02); luneta.rotation.x = 0.12; cab.add(luneta);
    for (const sx of [-1, 1]) { cab.add(caja(0.03, 0.36, 0.64, ML.vidrio, sx * (W / 2 - 0.08), 1.02, zA - 0.38, 0.02)); cab.add(caja(0.03, 0.36, 0.78, ML.vidrio, sx * (W / 2 - 0.08), 1.02, zA - 1.14, 0.02)); }
    g.add(caja(W - 0.3, 0.06, 0.03, M.navy3, 0, 0.92, -L / 2 + 0.02, 0.01));   // el labio del portón trasero
  } else {
    cab.add(caja(W - 0.06, 0.13, 1.5, M.navy3, 0, 1.26, -0.15, 0.06));
    for (const sx of [-1, 1]) for (const [z, inc] of [[0.58, -0.35], [-0.12, 0], [-0.88, 0.3]]) { const p = caja(0.07, 0.44, 0.08, carro, sx * (W / 2 - 0.08), 1.02, z, 0.02); p.rotation.x = inc; cab.add(p); }
    para = caja(W - 0.18, 0.46, 0.03, ML.vidrio, 0, 1.02, 0.62, 0.02); para.rotation.x = -0.6; cab.add(para);
    const luneta = caja(W - 0.18, 0.44, 0.03, ML.vidrio, 0, 1.02, -0.92, 0.02); luneta.rotation.x = 0.5; cab.add(luneta);
    for (const sx of [-1, 1]) { cab.add(caja(0.03, 0.36, 0.66, ML.vidrio, sx * (W / 2 - 0.08), 1.02, -0.5, 0.02)); cab.add(caja(0.03, 0.36, 0.6, ML.vidrio, sx * (W / 2 - 0.08), 1.02, 0.24, 0.02)); }
    g.add(caja(W - 0.04, 0.1, 0.75, carro, 0, 0.79, -1.22, 0.05));
  }
  for (const z of [zA - 0.3, zA - 1.0]) cab.add(caja(W - 0.3, 0.42, 0.42, ML.interior, 0, 0.9, z, 0.06));
  if (!limpia) for (const sx of [-1, 1]) { const lp = caja(0.5, 0.025, 0.025, M.navy, sx * 0.3, 0.84, zA + 0.2, 0.008); lp.rotation.z = sx * 0.12; g.add(lp); }   // (r2) los limpiaparabrisas
  { const vo = mesh(new THREE.TorusGeometry(0.16, 0.022, 8, 24), M.navy, 0.35, 1.0, zA - 0.2); vo.rotation.x = -0.9; cab.add(vo); }   // (r2) el volante (se ve por el vidrio)
  for (const sx of [-1, 1]) { const f = mesh(new THREE.SphereGeometry(1, 24, 16).scale(0.098, 0.098, 0.04), ML.faro, sx * 0.47, 0.61, L / 2 + 0.008); g.add(f); { const c = mesh(new THREE.CylinderGeometry(0.118, 0.13, 0.24, 28), carro, sx * 0.47, 0.61, L / 2 - 0.112); c.rotation.x = Math.PI / 2; g.add(c); g.add(mesh(new THREE.TorusGeometry(0.108, 0.026, 12, 36), M.navy3, sx * 0.47, 0.61, L / 2 + 0.016)); } if (!piloto) g.add(caja(0.26, 0.1, 0.04, M.red, sx * 0.52, 0.66, -L / 2 - 0.005, 0.02)); else { const pm = piloto[sx > 0 ? 1 : 0]; g.add(caja(0.38, 0.25, 0.05, M.navy3, sx * (W / 2 - 0.175), 0.66, -L / 2 + 0.004, 0.02)); g.add(caja(0.05, 0.25, 0.4, M.navy3, sx * (W / 2 - 0.013), 0.66, -L / 2 + 0.18, 0.02)); g.add(caja(0.33, 0.18, 0.07, pm, sx * (W / 2 - 0.145), 0.66, -L / 2 + 0.0, 0.03)); g.add(caja(0.07, 0.18, 0.34, pm, sx * (W / 2 - 0.015), 0.66, -L / 2 + 0.135, 0.03)); } }   // piloto: [derecho, izquierdo], con su marco
  for (let i = 0; i < 3; i++) g.add(caja(0.52, 0.035, 0.03, M.navy3, 0, 0.58 + i * 0.07, L / 2 + 0.01, 0.01));
  for (const sz of [-1, 1]) {
    g.add(caja(W + 0.04, 0.16, 0.14, M.paragolpe, 0, 0.36, sz * (L / 2 + 0.02), 0.05));
    const pat = plano(0.42, 0.123, patenteT, 0, 0.37, sz * (L / 2 + 0.095)); if (sz < 0) pat.rotation.y = Math.PI; g.add(pat);
  }
  for (const sx of [-1, 1]) g.add(caja(0.1, 0.07, 0.12, carro, sx * (W / 2 + 0.04), 0.9, zA - 0.03, 0.02));   // espejos
  // la panza (se ve desde abajo en el elevador)
  g.add(caja(W - 0.2, 0.03, L - 0.5, M.navy3, 0, 0.27, 0, 0.01));
  g.add(caja(0.34, 0.09, 0.62, M.chasis, 0, 0.24, L / 2 - 0.75, 0.03)); g.add(caja(0.2, 0.09, 0.5, M.acero, 0, 0.235, L / 2 - 1.3, 0.03));   // motor y caja
  { const e = mesh(new THREE.CylinderGeometry(0.035, 0.035, L - 1.3, 12), M.acero, 0.28, 0.225, -0.25); e.rotation.x = Math.PI / 2; g.add(e); const s2 = mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.5, 18), M.cr3, 0.28, 0.22, -L / 2 + 0.75); s2.rotation.x = Math.PI / 2; g.add(s2); }   // el escape
  for (const sz of [-1, 1]) { const ej = mesh(new THREE.CylinderGeometry(0.03, 0.03, W - 0.2, 10), M.chasis, 0, 0.27, sz * (L / 2 - 0.58)); ej.rotation.z = Math.PI / 2; g.add(ej); }
  const ruedas = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const r = crearRueda(); r.position.set(sx * (W / 2 - 0.08), 0.3, sz * (L / 2 - 0.58)); g.add(r); r.userData = { sx, sz }; ruedas.push(r); }
  // la puerta del conductor (+x): bisagra adelante, se abre hacia afuera
  let puertaG = null;
  if (puerta) {
    puertaG = new THREE.Group(); puertaG.position.set(W / 2 + 0.012, 0, zA - 0.02); g.add(puertaG);
    puertaG.add(caja(0.04, 0.5, 0.92, carro, 0, 0.55, -0.46, 0.03));
    puertaG.add(caja(0.03, 0.36, 0.84, ML.vidrio, -0.005, 1.0, -0.48, 0.02));
    puertaG.add(caja(0.035, 0.06, 0.88, carro, 0, 1.2, -0.46, 0.02));
    puertaG.add(caja(0.03, 0.03, 0.14, M.paragolpe, 0.025, 0.72, -0.76, 0.01));   // la manija
  } else {
    for (const sx of [-1, 1]) for (const z of [zA - 0.4, zA - 1.1]) g.add(caja(0.02, 0.03, 0.12, M.paragolpe, sx * (W / 2 + 0.005), 0.72, z, 0.01));
  }
  // el utilitario: la caja de carga cerrada atrás (sin vidrios)
  if (util) { g.add(caja(W - 0.02, 0.82, 1.62, carro, 0, 1.0, -L / 2 + 0.84, 0.08)); g.add(caja(0.02, 0.62, 0.02, M.cr3, 0, 1.0, -L / 2 + 0.025, 0.005)); }
  // el vano motor (se ve con el capó abierto): block con la tapa de válvulas, batería, depósito, filtro de aire, radiador,
  // la polea del cigüeñal con la correa que sube al alternador (el alternador va aparte: se cambia)
  let vanoG = null, varilla = null;
  if (vano) {
    vanoG = new THREE.Group(); vanoG.position.set(0, 0.785, L / 2 - 0.57); g.add(vanoG);
    vanoG.add(caja(W - 0.14, 0.02, 0.92, mat(0x44536e, 0.8), 0, 0.002, 0, 0.008));
    vanoG.add(caja(0.52, 0.14, 0.44, M.chasis, -0.12, 0.08, -0.04, 0.03));
    vanoG.add(caja(0.46, 0.06, 0.24, M.navy3, -0.12, 0.175, -0.04, 0.025));
    for (let i = 0; i < 4; i++) vanoG.add(caja(0.03, 0.02, 0.22, M.edge, -0.27 + i * 0.1, 0.208, -0.04, 0.008));
    vanoG.add(mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.03, 16), M.cr, -0.12 + 0.17, 0.215, -0.04));
    vanoG.add(caja(0.3, 0.17, 0.2, M.navy2, 0.44, 0.095, -0.3, 0.02)); vanoG.add(caja(0.31, 0.03, 0.21, M.navy, 0.44, 0.19, -0.3, 0.01));
    vanoG.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.04, 12), M.red, 0.35, 0.225, -0.3)); vanoG.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.04, 12), M.cr3, 0.53, 0.225, -0.3));
    vanoG.add(caja(0.2, 0.13, 0.16, M.cr2, -0.53, 0.075, -0.33, 0.04)); vanoG.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.03, 14), M.g, -0.53, 0.155, -0.33));
    vanoG.add(caja(0.26, 0.11, 0.24, M.navy2, -0.5, 0.065, 0.2, 0.03));
    { const mg = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.2, 12), M.goma, -0.3, 0.1, 0.19); mg.rotation.z = Math.PI / 2; mg.rotation.y = 0.35; vanoG.add(mg); }
    vanoG.add(caja(W - 0.3, 0.07, 0.05, M.acero, 0, 0.045, 0.43, 0.01));
    // la polea de abajo y los dos tramos de la correa
    { const px = 0.284; const pol = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 22), M.chasis, px, 0.02, 0.33); pol.rotation.z = Math.PI / 2; vanoG.add(pol);
      for (const [y1, z1, y2, z2] of [[0.153, 0.15, 0.078, 0.345], [0.06, 0.12, -0.02, 0.29]]) { const Lc = Math.hypot(y2 - y1, z2 - z1); const c = caja(0.034, 0.008, Lc, M.goma, px, (y1 + y2) / 2, (z1 + z2) / 2, 0.003); c.rotation.x = -Math.atan2(y2 - y1, z2 - z1); vanoG.add(c); } }
    vanoG.add(caja(0.1, 0.05, 0.12, M.acero, 0.4, 0.03, 0.14, 0.01));   // el soporte del alternador
    varilla = mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.84, 8), M.acero, -0.6, 1.143, L / 2 - 0.391); varilla.rotation.x = -0.612; g.add(varilla);
  }
  g.userData = { ruedas, capot, para, cab, puerta: puertaG, vano: vanoG, varilla, L, W, zA, patentes: g.children.filter((o) => o.isMesh && o.material.map === patenteT) };
  return sombras(g);
}
// =====================================================================================================
// EL TALLER: pared crema lisa y completa con un paño vertical navy atrás del elevador de dos columnas (girado: se ve el costado del
// conductor, donde va el freno). Piso navy claro con la línea verde del elevador.
// =====================================================================================================
const SET = new THREE.Group(); scene.add(SET);
const ZF = -9.9, HW = 10;
const ELP = { x: 0.42, z: -7.3, giro: -0.86 };   // el elevador: centro y giro
const EW = (a, y, b) => V3(ELP.x + a * Math.cos(ELP.giro) + b * Math.sin(ELP.giro), y, ELP.z - a * Math.sin(ELP.giro) + b * Math.cos(ELP.giro));   // a = hacia el lado del conductor, b = hacia la trompa
{
  const piso = mesh(new THREE.PlaneGeometry(16, 20), M.pisoN, 0, 0, -1.0); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; SET.add(piso);
  const s = (o) => { o.castShadow = false; SET.add(o); return o; };
  s(mesh(new THREE.BoxGeometry(16, HW, 0.2), M.pared, 0, HW / 2, ZF - 0.1)); for (const k of [-1, 1]) s(mesh(new THREE.BoxGeometry(0.2, HW, 20), M.pared, k * 6.2, HW / 2, -1)); s(mesh(new THREE.BoxGeometry(16, HW, 0.2), M.pared, 0, HW / 2, 8.6));
  s(mesh(new THREE.BoxGeometry(3.7, HW, 0.06), M.panoN, 0.42, HW / 2, ZF + 0.03));                                          // el paño navy
  for (const [a, b] of [[-6.2, -1.45], [2.29, 6.2]]) s(caja(b - a, 0.16, 0.05, M.navy3, (a + b) / 2, 0.08, ZF + 0.03, 0.01));   // zócalo
  const te = mesh(new THREE.PlaneGeometry(16, 20), new THREE.MeshBasicMaterial({ color: 0xd9d7c9 }), 0, HW, -1); te.rotation.x = Math.PI / 2; te.castShadow = false; SET.add(te);
  // el mueble de herramientas, bajo, contra la pared (recorta las camperas y los overoles)
  const mue = (x, w) => { const g = new THREE.Group(); g.position.set(x, 0, ZF + 0.42); SET.add(g); g.add(caja(w, 1.12, 0.6, M.edge, 0, 0.56, 0, 0.03)); g.add(caja(w + 0.08, 0.07, 0.68, M.madera, 0, 1.15, 0, 0.02)); const n = Math.round(w / 0.75); for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) { const X = -w / 2 + (i + 0.5) * (w / n); g.add(caja(w / n - 0.06, 0.31, 0.03, M.navy3, X, 0.22 + j * 0.35, 0.305, 0.015)); g.add(caja(0.26, 0.035, 0.04, M.g, X, 0.3 + j * 0.35, 0.33, 0.01)); } return g; };
  { const g = mue(-2.55, 2.1); g.add(caja(0.5, 0.24, 0.26, M.navy3, 0.45, 1.31, 0, 0.02)); g.add(caja(0.22, 0.035, 0.035, M.g, 0.45, 1.46, 0, 0.01)); for (const [x, m] of [[-0.5, M.g], [-0.28, M.cr2]]) { g.add(mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.24, 20), m, x, 1.31, 0)); g.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.04, 14), M.navy, x, 1.45, 0)); } }
  mue(3.6, 2.2);
  // la línea verde alrededor del elevador
  const L = (a0, a1, b0, b1) => { const f = mesh(new THREE.PlaneGeometry(a1 - a0, b1 - b0), new THREE.MeshBasicMaterial({ color: C.g }), 0, 0.005, 0); f.rotation.set(-Math.PI / 2, 0, ELP.giro); const p = EW((a0 + a1) / 2, 0.005, (b0 + b1) / 2); f.position.copy(p); f.castShadow = false; SET.add(f); };
  L(-1.75, 1.75, 2.05, 2.15); L(-1.75, 1.75, -2.15, -2.05); L(-1.8, -1.7, -2.15, 2.15); L(1.7, 1.8, -2.15, 2.15);
}
// ---- el elevador de dos columnas (brazos verdes). Todo en el marco del elevador ----
const ELEV = { g: new THREE.Group(), fijo: new THREE.Group(), brazos: [] };
{
  for (const g of [ELEV.g, ELEV.fijo]) { g.position.set(ELP.x, 0, ELP.z); g.rotation.y = ELP.giro; } scene.add(ELEV.g); SET.add(ELEV.fijo); const G = ELEV.fijo;
  for (const x of [-1.42, 1.42]) { G.add(caja(0.26, 3.5, 0.3, M.cr3, x, 1.75, 0, 0.03)); G.add(caja(0.5, 0.05, 0.6, M.edge, x, 0.025, 0, 0.01)); G.add(caja(0.06, 3.2, 0.06, M.acero, x - Math.sign(x) * 0.15, 1.7, 0.11, 0.01)); G.add(caja(0.27, 0.1, 0.31, M.g, x, 3.1, 0, 0.02)); }
  G.add(caja(3.1, 0.18, 0.28, M.navy3, 0, 3.58, 0, 0.02));
  for (const x of [-1.42, 1.42]) {
    const carro = new THREE.Group(); carro.position.set(x - Math.sign(x) * 0.17, 0, 0); ELEV.g.add(carro); carro.add(caja(0.16, 0.42, 0.42, M.navy, 0, 0.21, 0, 0.02));
    for (const sz of [-1, 1]) { const piv = new THREE.Group(); piv.position.set(0, 0.06, sz * 0.14); carro.add(piv); piv.add(caja(0.12, 0.08, 1.0, M.g, 0, 0, 0.5, 0.02)); piv.add(mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.07, 16), M.goma, 0, 0.075, 0.95)); ELEV.brazos.push({ piv, sx: -Math.sign(x), sz, carro }); }
  }
  sombras(ELEV.g); sombras(ELEV.fijo);
}
function ponerElevador(h, abre) {
  for (const b of ELEV.brazos) { b.carro.position.y = h; const dx = -b.sx * 0.55 - b.carro.position.x, dz = b.sz * 0.95 - b.sz * 0.14; b.piv.rotation.y = lerp(Math.atan2(dx, dz), b.sz > 0 ? -b.sx * 0.18 : Math.PI + b.sx * 0.18, abre); }
}
// ---- LA COCINA DE WALTER (x = 60): pared navy, mesa crema, lámpara. Nada más ----
const KX = 60, COC = new THREE.Group(); COC.position.x = KX; scene.add(COC);
const MESA_Y = 0.8;
{
  const s = (o) => { o.castShadow = false; COC.add(o); }; const pi = mesh(new THREE.PlaneGeometry(9, 9), M.pisoN, 0, 0, 0); pi.rotation.x = -Math.PI / 2; s(pi); s(mesh(new THREE.BoxGeometry(9, 5, 0.1), M.paredN, 0, 2.5, -2.2)); s(caja(9, 0.14, 0.05, M.cr2, 0, 0.07, -2.13, 0.01));
  COC.add(caja(1.9, 0.07, 0.86, M.cr, 0, MESA_Y - 0.035, 0.0, 0.03)); COC.add(caja(1.7, 0.12, 0.7, M.cr2, 0, MESA_Y - 0.12, 0, 0.02)); for (const a of [-1, 1]) for (const b of [-1, 1]) COC.add(caja(0.09, MESA_Y - 0.07, 0.09, M.cr2, a * 0.82, (MESA_Y - 0.07) / 2, b * 0.3, 0.02));
  const l = new THREE.Group(); l.scale.setScalar(0.85); l.position.set(0.5, 2.42, -1.6); COC.add(l); l.add(mesh(new THREE.CylinderGeometry(0.08, 0.26, 0.22, 32, 1, true), new THREE.MeshStandardMaterial({ color: C.g, roughness: 0.5, side: THREE.DoubleSide }), 0, 0, 0)); l.add(mesh(new THREE.CylinderGeometry(0.01, 0.01, 2, 8), mat(0xd9d7c9, 0.7), 0, 1.1, 0)); l.add(mesh(new THREE.SphereGeometry(0.075, 20, 14), new THREE.MeshBasicMaterial({ color: 0xfff3cf }), 0, -0.05, 0));
  sombras(COC); l.traverse((o) => (o.castShadow = false)); COC.traverse((o) => { if (o.isMesh && (o.geometry.type === "PlaneGeometry" || o.geometry.type === "BoxGeometry")) o.castShadow = false; });
}
