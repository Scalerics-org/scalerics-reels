// =====================================================================================================
// EL AUTO: el de juguete de los talleres, ahora también hatchback (Walter: blanco, sin marca), con la puerta del conductor
// que se abre. Mira hacia +z; su izquierda (el lado del conductor) es +x. Origen en el piso, en el centro.
// =====================================================================================================
const llantaT = lienzo(256, 256, (x, w) => { x.fillStyle = "#23262c"; x.fillRect(0, 0, w, w); x.fillStyle = "#efeee5"; x.beginPath(); x.arc(w / 2, w / 2, w * 0.3, 0, 7); x.fill(); x.fillStyle = "#b4b2a3"; for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; x.beginPath(); x.arc(w / 2 + Math.cos(a) * w * 0.17, w / 2 + Math.sin(a) * w * 0.17, w * 0.045, 0, 7); x.fill(); } x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w / 2, w / 2, w * 0.07, 0, 7); x.fill(); });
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
// EL TALLER, MIRANDO A LA PARED DEL BANCO (sin portón a la vista): pared navy arriba, zócalo crema hasta 1,45 m con guarda verde, techo de chapa
// clara con vigas navy y UN tubo de luz: en el techo no hay nada más.
// =====================================================================================================
const SET = new THREE.Group(); scene.add(SET);
const ZF = -6.2, HW = 3.62, HZ = 1.45;
const BANCO = { x: 1.75, z: ZF + 0.52, L: 2.5, P: 0.66, alto: 0.94 };
const chapaT = lienzo(512, 64, (x, w, h) => { const g = x.createLinearGradient(0, 0, w / 4, 0); g.addColorStop(0, "#c9cbc6"); g.addColorStop(0.25, "#eceee9"); g.addColorStop(0.5, "#dcdeda"); g.addColorStop(0.8, "#a9ada9"); g.addColorStop(1, "#c9cbc6"); for (let i = 0; i < 4; i++) { x.save(); x.translate((i * w) / 4, 0); x.fillStyle = g; x.fillRect(0, 0, w / 4 + 1, h); x.restore(); } });
chapaT.wrapS = chapaT.wrapT = THREE.RepeatWrapping; chapaT.repeat.set(13, 1);
const TUBO = new THREE.Group(); scene.add(TUBO);
{
  const piso = mesh(new THREE.PlaneGeometry(13, 16), M.hormigon, 0, 0, 1.5); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; SET.add(piso);
  const pared = (w, x, z, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; SET.add(g); const s = (o) => { o.castShadow = false; g.add(o); };
    s(mesh(new THREE.BoxGeometry(w, HZ, 0.2), M.zoc, 0, HZ / 2, 0)); s(mesh(new THREE.BoxGeometry(w, HW - HZ + 0.4, 0.2), M.paredN, 0, HZ + (HW - HZ + 0.4) / 2, 0)); s(caja(w, 0.08, 0.04, M.g, 0, HZ, 0.115, 0.01)); s(caja(w, 0.16, 0.04, M.navy3, 0, 0.08, 0.115, 0.01)); };
  pared(13, 0, ZF - 0.1, 0); pared(16, -5.6, 1.5, Math.PI / 2); pared(16, 5.6, 1.5, -Math.PI / 2); pared(13, 0, 9, Math.PI);
  const techo = mesh(new THREE.PlaneGeometry(13, 16), new THREE.MeshBasicMaterial({ map: chapaT }), 0, HW, 1.5); techo.rotation.x = Math.PI / 2; techo.castShadow = false; SET.add(techo);
  for (const z of [-5.0, -2.2, 0.6, 3.4]) { SET.add(caja(13, 0.2, 0.16, M.navy3, 0, HW - 0.1, z, 0.01)); SET.add(caja(13, 0.03, 0.26, M.navy3, 0, HW - 0.2, z, 0.008)); }
  // el tubo de luz
  TUBO.add(caja(1.5, 0.05, 0.2, M.cr2, 0, 0.05, 0, 0.012)); for (const s of [-1, 1]) TUBO.add(caja(0.05, 0.075, 0.1, M.cr3, s * 0.68, 0.0, 0, 0.01));
  const tb = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 1.32, 16), new THREE.MeshBasicMaterial({ color: 0xffffff })); tb.rotation.z = Math.PI / 2; TUBO.add(tb); for (const s of [-1, 1]) TUBO.add(caja(0.012, 0.14, 0.012, M.acero, s * 0.5, 0.13, 0, 0.003));
  TUBO.position.set(0.5, HW - 0.22, -3.55); TUBO.rotation.y = 0.0;
  // el banco de trabajo contra la pared
  const g = new THREE.Group(); g.position.set(BANCO.x, 0, BANCO.z); SET.add(g); const { L, P, alto: H } = BANCO;
  g.add(caja(L, 0.07, P, M.madera, 0, H - 0.035, 0, 0.015)); for (const s of [-1, 1]) for (const z of [-1, 1]) g.add(caja(0.09, H - 0.07, 0.09, M.navy3, s * (L / 2 - 0.1), (H - 0.07) / 2, z * (P / 2 - 0.08), 0.01));
  g.add(caja(L - 0.2, 0.05, P - 0.1, M.navy3, 0, 0.26, 0, 0.01)); g.add(caja(L - 0.1, 0.2, 0.04, M.navy3, 0, H - 0.18, P / 2 - 0.03, 0.01)); for (const x of [-0.7, 0.1, 0.9]) g.add(caja(0.24, 0.035, 0.03, M.g, x, H - 0.17, P / 2, 0.008));
  // arriba del banco: la morsa, dos latas y una caja de herramientas; abajo, cajas
  g.add(caja(0.2, 0.09, 0.16, M.edge, -0.85, H + 0.045, 0.05, 0.02)); g.add(caja(0.07, 0.12, 0.18, M.acero, -0.93, H + 0.12, 0.05, 0.015)); g.add(caja(0.07, 0.12, 0.18, M.acero, -0.78, H + 0.12, 0.05, 0.015));
  g.add(caja(0.5, 0.22, 0.24, M.red, 0.55, H + 0.11, -0.05, 0.02)); g.add(caja(0.2, 0.03, 0.03, M.cr, 0.55, H + 0.25, -0.05, 0.01));
  for (const [x, m] of [[-0.35, M.g], [-0.17, M.cr]]) { g.add(mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.19, 20), m, x, H + 0.095, -0.1)); g.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.03, 14), M.navy, x, H + 0.2, -0.1)); }
  g.add(caja(0.55, 0.36, 0.4, M.kraft, -0.6, 0.465, 0, 0.01)); g.add(caja(0.45, 0.28, 0.4, M.kraft, 0.4, 0.425, 0, 0.01));
  // el tablero de herramientas: crema con siluetas de llaves (grandes, de juguete)
  const pz = ZF + 0.03; SET.add(caja(1.9, 0.98, 0.05, M.cr2, 2.05, 2.12, pz, 0.02));
  const llave = (x, y, l, m) => { const k = new THREE.Group(); k.position.set(x, y, pz + 0.05); k.add(caja(0.055, l, 0.025, m, 0, 0, 0, 0.01)); const a = mesh(new THREE.TorusGeometry(0.055, 0.022, 8, 18), m, 0, -l / 2 - 0.04, 0); k.add(a); const b = mesh(new THREE.TorusGeometry(0.06, 0.024, 8, 18, 4.4), m, 0, l / 2 + 0.05, 0); b.rotation.z = -0.65 + 2.94; k.add(b); SET.add(k); };
  [[1.28, 0.52], [1.5, 0.46], [1.72, 0.4], [1.94, 0.34], [2.14, 0.28]].forEach(([x, l]) => llave(x, 2.36 - l / 2, l, M.acero));
  { const m = new THREE.Group(); m.position.set(2.45, 2.12, pz + 0.05); m.add(caja(0.05, 0.5, 0.04, M.madera, 0, -0.05, 0, 0.01)); m.add(caja(0.26, 0.1, 0.09, M.navy3, 0, 0.24, 0, 0.015)); SET.add(m); }
  for (const [x, m] of [[2.68, M.g], [2.82, M.red]]) { SET.add(caja(0.045, 0.2, 0.045, m, x, 2.32, pz + 0.05, 0.015)); SET.add(caja(0.018, 0.3, 0.018, M.acero, x, 2.08, pz + 0.05, 0.004)); }
}
const bandaT = lienzo(512, 64, (x, w, h) => { x.fillStyle = "#23262c"; x.fillRect(0, 0, w, h); x.fillStyle = "#3a3f4a"; for (let i = 0; i < 32; i++) { x.fillRect(i * 16, 8, 6, 20); x.fillRect(i * 16 + 8, 36, 6, 20); } });
bandaT.wrapS = THREE.RepeatWrapping; bandaT.repeat.set(3, 1);
function crearCubierta() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.2, 32, 1, true), new THREE.MeshStandardMaterial({ map: bandaT, roughness: 0.9, side: THREE.DoubleSide })));
  for (const s of [-1, 1]) { const a = mesh(new THREE.RingGeometry(0.17, 0.34, 32), new THREE.MeshStandardMaterial({ color: 0x2a2d33, roughness: 0.9, side: THREE.DoubleSide }), 0, s * 0.1, 0); a.rotation.x = Math.PI / 2; g.add(a); }
  return g;
}
{ const g = new THREE.Group(); g.position.set(3.7, 0, -4.6); SET.add(g); for (let i = 0; i < 4; i++) { const c = crearCubierta(); c.position.set((i % 2) * 0.03, 0.1 + i * 0.2, 0); g.add(c); } sombras(g); }
