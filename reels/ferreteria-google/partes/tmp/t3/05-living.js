// =====================================================================================================
// EL LIVING DE LA SEÑORA (x = XL): la mesita con la carpetita tejida, el teléfono fijo crema de teclas (callado), la taza de
// té que humea, el tejido navy con las dos agujas y el ovillo, el sillón, el reloj de pared. No se la ve a ella.
// =====================================================================================================
const XL = 100;
const LIVING = new THREE.Group(); LIVING.position.set(XL, 0, 0); scene.add(LIVING);
const ZL = -1.2;
const MESITA = { x: 0.0, z: -0.45, h: 0.62 };
{
  const g = LIVING;
  // el empapelado: crema con rayas finas crema 2 y una guarda navy; el zócalo de madera; el piso de parquet
  const papT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#e2dfd0"; for (let i = 0; i < 8; i++) x.fillRect(i * 64 + 24, 0, 16, h); });
  papT.wrapS = papT.wrapT = THREE.RepeatWrapping; papT.repeat.set(4.0 / 0.7, 1);
  const fo = mesh(new THREE.PlaneGeometry(4.0, 2.8), new THREE.MeshStandardMaterial({ map: papT, roughness: 0.85 }), 0, 1.4, ZL); fo.castShadow = false; g.add(fo);
  g.add(caja(4.0, 0.1, 0.03, M.marco, 0, 0.05, ZL + 0.015, 0.005)); g.add(caja(4.0, 0.06, 0.02, M.navy3, 0, 1.0, ZL + 0.01, 0.005));
  const parT = lienzo(512, 512, (x, w, h) => { for (let f = 0; f < 8; f++) for (let c = 0; c < 2; c++) { x.fillStyle = (f + c) % 2 ? "#a77d52" : "#b48a5e"; x.fillRect(c * 256 + (f % 2) * 128 - 128, f * 64, 256, 64); x.fillStyle = "#8f6a45"; x.fillRect(c * 256 + (f % 2) * 128 - 128, f * 64, 3, 64); } x.fillStyle = "#8f6a45"; for (let f = 0; f < 8; f++) x.fillRect(0, f * 64, w, 3); });
  parT.wrapS = parT.wrapT = THREE.RepeatWrapping; parT.repeat.set(4.0 / 1.2, 3.0 / 0.6);
  const pi = mesh(new THREE.PlaneGeometry(4.0, 3.0), new THREE.MeshStandardMaterial({ map: parT, roughness: 0.7 }), 0, 0, ZL + 1.5); pi.rotation.x = -Math.PI / 2; pi.castShadow = false; g.add(pi);
  // la alfombra navy con borde crema
  { const al = mesh(new THREE.PlaneGeometry(1.6, 1.1), M.navy3, 0, 0.003, ZL + 0.9); al.rotation.x = -Math.PI / 2; al.castShadow = false; g.add(al); const ab = mesh(new THREE.PlaneGeometry(1.7, 1.2), M.cr2, 0, 0.002, ZL + 0.9); ab.rotation.x = -Math.PI / 2; ab.castShadow = false; g.add(ab); }
  // la mesita redonda de madera (tapa, pata torneada, base)
  const mx = MESITA.x, mz = MESITA.z, mh = MESITA.h;
  { const ta = cil(0.32, 0.32, 0.035, M.madera, 36); ta.position.set(mx, mh - 0.0175, mz); g.add(ta); const pa = cil(0.035, 0.05, mh - 0.08, M.marco, 14); pa.position.set(mx, (mh - 0.08) / 2 + 0.04, mz); g.add(pa); const ba = cil(0.2, 0.22, 0.04, M.marco, 24); ba.position.set(mx, 0.02, mz); g.add(ba); }
  // la carpetita tejida (crema, con los festones y los agujeritos)
  const carT = lienzo(512, 512, (x, w, h) => {
    x.clearRect(0, 0, w, h); x.fillStyle = "#f6f3ea";
    x.beginPath(); for (let i = 0; i <= 96; i++) { const a = (i / 96) * Math.PI * 2, r = 236 + Math.cos(a * 16) * 14; x.lineTo(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r); } x.fill();
    x.fillStyle = "#cbc6b6"; for (const R of [80, 140, 196]) for (let i = 0; i < Math.round(R / 7); i++) { const a = (i / Math.round(R / 7)) * Math.PI * 2; x.beginPath(); x.arc(w / 2 + Math.cos(a) * R, h / 2 + Math.sin(a) * R, 7, 0, 7); x.fill(); }
  });
  { const c = mesh(new THREE.PlaneGeometry(0.56, 0.56), new THREE.MeshStandardMaterial({ map: carT, transparent: true, roughness: 0.9 }), mx, mh + 0.002, mz); c.rotation.x = -Math.PI / 2; c.castShadow = false; g.add(c); }
  // el sillón navy (a la derecha, de 3/4) con el almohadón crema
  { const si = new THREE.Group(); si.position.set(0.95, 0, ZL + 0.55); si.rotation.y = -0.45; g.add(si);
    si.add(caja(0.86, 0.42, 0.8, M.navy3, 0, 0.21, 0, 0.08)); si.add(caja(0.86, 0.62, 0.2, M.navy3, 0, 0.72, -0.32, 0.08));
    for (const s of [-1, 1]) si.add(caja(0.16, 0.26, 0.8, M.navy3, s * 0.43, 0.55, 0, 0.07));
    si.add(caja(0.66, 0.12, 0.6, M.edge, 0, 0.47, 0.06, 0.05)); const al = caja(0.36, 0.34, 0.1, M.cr, 0.12, 0.7, -0.18, 0.05); al.rotation.set(-0.2, 0, 0.15); si.add(al); }
  // el aparador bajo a la izquierda con el portarretrato y la planta
  { g.add(caja(0.9, 0.7, 0.4, M.marco, -1.2, 0.35, ZL + 0.2, 0.02)); g.add(caja(0.22, 0.28, 0.03, M.navy3, -1.35, 0.85, ZL + 0.2, 0.01)); g.add(caja(0.17, 0.22, 0.005, M.cr2, -1.35, 0.85, ZL + 0.218, 0.003));
    const ma = cil(0.08, 0.06, 0.16, M.cr, 16); ma.position.set(-0.95, 0.78, ZL + 0.2); g.add(ma); for (let k = 0; k < 6; k++) { const h = mesh(new THREE.SphereGeometry(0.07, 8, 6), mat(0x4f7a3f, 0.9, { flatShading: true }), -0.95 + Math.cos(k) * 0.06, 0.92 + (k % 3) * 0.04, ZL + 0.2 + Math.sin(k) * 0.05); h.scale.set(1, 0.6, 1); g.add(h); } }
  sombras(g);
}
fusionar(LIVING);
// el reloj de pared (7:58: Gustavo ya abrió hace media hora; la señora "duerme hasta las diez")
const RELOJ = crearReloj(0.17); RELOJ.position.set(XL - 0.55, 1.75, ZL + 0.03); scene.add(RELOJ);
// el teléfono fijo crema de teclas: la base inclinada con el teclado, el tubo en la horquilla y el cable rulo
const telT = lienzo(256, 256, (x, w, h) => {
  x.fillStyle = "#e6e2d3"; x.fillRect(0, 0, w, h);
  for (let f = 0; f < 4; f++) for (let c = 0; c < 3; c++) { x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(36 + c * 66, 28 + f * 56, 52, 40, 10); x.fill(); x.fillStyle = "#efeee5"; x.font = F(800, 26); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("123456789*0#"[f * 3 + c], 62 + c * 66, 49 + f * 56); }
});
const TELEFONO = new THREE.Group(); scene.add(TELEFONO);
{
  const tc = mat(0xe6e2d3, 0.45), tc2 = mat(0xd5d0bf, 0.5);
  TELEFONO.add(caja(0.24, 0.06, 0.2, tc, 0, 0.03, 0, 0.02));
  const te = caja(0.2, 0.03, 0.12, tc, 0, 0.07, 0.03, 0.012); te.rotation.x = 0.35; TELEFONO.add(te);
  const pt = plano(0.17, 0.11, telT, 0, 0.087, 0.035); pt.rotation.x = -Math.PI / 2 + 0.35; TELEFONO.add(pt);
  for (const s of [-1, 1]) TELEFONO.add(caja(0.05, 0.05, 0.05, tc2, s * 0.085, 0.08, -0.06, 0.012));
  // el tubo: dos copas y el mango curvo, apoyado en la horquilla
  const tubo = new THREE.Group(); tubo.position.set(0, 0.115, -0.06); TELEFONO.add(tubo);
  tubo.add(caja(0.25, 0.035, 0.05, tc, 0, 0.012, 0, 0.016));
  for (const s of [-1, 1]) { const cp = cil(0.03, 0.026, 0.045, tc, 16); cp.position.set(s * 0.105, -0.005, 0); tubo.add(cp); }
  // el cable rulo (navy) que baja de la base al tubo
  const pts = []; for (let i = 0; i <= 120; i++) { const u = i / 120, a = u * Math.PI * 2 * 14; pts.push(V3(-0.125 - u * 0.12 + Math.cos(a) * 0.012, 0.06 - Math.sin(u * Math.PI) * 0.05 + Math.sin(a) * 0.012, 0.0 + u * 0.06)); }
  TELEFONO.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 240, 0.0035, 5), mat(0xe6e2d3, 0.5)));
  TELEFONO.position.set(XL + MESITA.x - 0.08, MESITA.h + 0.003, MESITA.z + 0.02); TELEFONO.rotation.y = 0.35;
  sombras(TELEFONO);
}
// la taza de té en su plato (crema con raya verde) y el vapor
const TAZA = new THREE.Group(); scene.add(TAZA);
{
  const tm = mat(0xf3f0e6, 0.35);
  const pl = cil(0.075, 0.06, 0.012, tm, 28); pl.position.y = 0.006; TAZA.add(pl);
  const perfil = [[0, 0.012], [0.03, 0.013], [0.042, 0.03], [0.048, 0.08], [0.05, 0.088]].map(([r, y]) => new THREE.Vector2(r, y));
  const cu = mesh(new THREE.LatheGeometry(perfil, 24), tm); cu.material = tm.clone(); cu.material.side = THREE.DoubleSide; TAZA.add(cu);
  const te = cil(0.046, 0.046, 0.004, mat(0x9a6a3a, 0.3), 24); te.position.y = 0.072; TAZA.add(te);
  const raya = mesh(new THREE.TorusGeometry(0.0485, 0.003, 6, 30), M.g, 0, 0.078, 0); raya.rotation.x = Math.PI / 2; TAZA.add(raya);
  const asa = mesh(new THREE.TorusGeometry(0.022, 0.006, 6, 14, Math.PI * 1.3), tm, 0.055, 0.05, 0); asa.rotation.z = -Math.PI * 0.65; TAZA.add(asa);
  TAZA.position.set(XL + MESITA.x + 0.17, MESITA.h + 0.003, MESITA.z - 0.08); sombras(TAZA);
}
const VAPOR = crearVapor(9); VAPOR.position.set(XL + MESITA.x + 0.17, MESITA.h + 0.08, MESITA.z - 0.08); scene.add(VAPOR);
// el tejido navy a medio hacer con las dos agujas y el ovillo crema, sobre el sillón (borde) y la mesita
const TEJIDO = new THREE.Group(); scene.add(TEJIDO);
{
  const tejT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.strokeStyle = "#2c4268"; x.lineWidth = 6; for (let f = 0; f < 10; f++) for (let c = 0; c < 10; c++) { x.beginPath(); x.moveTo(c * 26 + 4, f * 26 + 4); x.lineTo(c * 26 + 13, f * 26 + 22); x.lineTo(c * 26 + 22, f * 26 + 4); x.stroke(); } });
  const tj = mesh(rbox(0.22, 0.016, 0.16, 0.006, 2), new THREE.MeshStandardMaterial({ map: tejT, roughness: 0.95 })); tj.rotation.y = 0.2; TEJIDO.add(tj);
  for (const s of [-1, 1]) { const ag = cil(0.0035, 0.0035, 0.3, M.metal, 6); ag.rotation.z = Math.PI / 2; ag.rotation.y = 0.2 + s * 0.25; ag.position.set(0.02, 0.016, -0.07); TEJIDO.add(ag); const bo = mesh(new THREE.SphereGeometry(0.009, 8, 6), M.navy, 0.02 + Math.cos(0.2 + s * 0.25) * 0.15, 0.016, -0.07 - Math.sin(0.2 + s * 0.25) * 0.15); TEJIDO.add(bo); }
  const ov = mesh(new THREE.SphereGeometry(0.045, 14, 10), mat(0xe9e4d2, 0.95)); ov.position.set(-0.15, 0.04, 0.05); TEJIDO.add(ov);
  TEJIDO.position.set(XL + MESITA.x + 0.03, MESITA.h + 0.004, MESITA.z + 0.18); sombras(TEJIDO);
}
