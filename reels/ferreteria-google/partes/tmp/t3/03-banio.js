// =====================================================================================================
// EL BAÑO DE SUSANA (x = XB): azulejos crema con junta gris, la pileta sobre el mueble con las puertas abiertas, el caño
// cromado roto debajo (Rulo lo tapa con la mano), el piso mojado, el balde. Lunes 7:40.
// =====================================================================================================
const XB = -40;
const BANIO = new THREE.Group(); BANIO.position.set(XB, 0, 0); scene.add(BANIO);
const ZB = -1.0;                                    // la pared del fondo
const MUE = { x: 0.3, w: 0.84, h: 0.8, d: 0.5 };   // el mueble de la pileta (contra la pared del fondo)
const PIPE = V3(XB + 0.22, 0.4, ZB + 0.42);         // la punta rota del caño (en el mundo): ahí va la mano de Rulo
{
  const g = BANIO;
  const azT = (cols, filas, a = "#efeee5", j = "#b4b2a3", b2 = "#e6e4d8") => lienzo(512, 512, (x, w, h) => {
    x.fillStyle = j; x.fillRect(0, 0, w, h);
    for (let f = 0; f < filas; f++) for (let c = 0; c < cols; c++) { x.fillStyle = (f + c) % 5 === 2 ? b2 : a; x.fillRect(c * (w / cols) + 5, f * (h / filas) + 5, w / cols - 10, h / filas - 10); }
  });
  const pared = azT(4, 4); pared.wrapS = pared.wrapT = THREE.RepeatWrapping; pared.repeat.set(3.4 / 0.6, 2.6 / 0.6);
  const mp = new THREE.MeshStandardMaterial({ map: pared, roughness: 0.4 });
  const fondo = mesh(new THREE.PlaneGeometry(3.4, 2.6), mp, 0.2, 1.3, ZB); fondo.castShadow = false; g.add(fondo);
  const p2 = pared.clone(); p2.needsUpdate = true; p2.repeat.set(3.0 / 0.6, 2.6 / 0.6);
  const lat = mesh(new THREE.PlaneGeometry(3.0, 2.6), new THREE.MeshStandardMaterial({ map: p2, roughness: 0.4 }), -1.5, 1.3, ZB + 1.5); lat.rotation.y = Math.PI / 2; lat.castShadow = false; g.add(lat);
  const piso = azT(2, 2, "#d9d7c9", "#9a988b", "#cfcdbf"); piso.wrapS = piso.wrapT = THREE.RepeatWrapping; piso.repeat.set(3.4 / 0.8, 3.0 / 0.8);
  const pi = mesh(new THREE.PlaneGeometry(3.4, 3.0), new THREE.MeshStandardMaterial({ map: piso, roughness: 0.55 }), 0.2, 0, ZB + 1.5); pi.rotation.x = -Math.PI / 2; pi.castShadow = false; g.add(pi);
  // el charco (agua sobre el piso): un poco más claro y brillante, sin reflejos que bandeen
  const ch = mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshStandardMaterial({ color: 0xe8f0f0, roughness: 0.18, metalness: 0.05, transparent: true, opacity: 0.55 }), MUE.x - 0.15, 0.004, ZB + 0.75); ch.rotation.x = -Math.PI / 2; ch.scale.set(0.75, 0.48, 1); ch.castShadow = false; g.add(ch);
  // la guarda navy a media altura y el zócalo
  g.add(caja(3.4, 0.06, 0.02, M.navy3, 0.2, 1.45, ZB + 0.01, 0.005));
  { const gl = caja(3.0, 0.06, 0.02, M.navy3, -1.49, 1.45, ZB + 1.5, 0.005); gl.rotation.y = Math.PI / 2; g.add(gl); }
  // el mueble crema con las puertas abiertas (adentro, el fondo navy y los caños)
  const mc = mat(0xe3dfd0, 0.6), x0 = MUE.x - MUE.w / 2, x1 = MUE.x + MUE.w / 2, zf = ZB + MUE.d;
  for (const x of [x0 + 0.01, x1 - 0.01]) g.add(caja(0.02, MUE.h, MUE.d, mc, x, MUE.h / 2, ZB + MUE.d / 2, 0.005));
  g.add(caja(MUE.w, 0.02, MUE.d, mc, MUE.x, 0.06, ZB + MUE.d / 2, 0.005));
  g.add(caja(MUE.w, 0.06, 0.03, M.navy3, MUE.x, 0.03, zf - 0.03, 0.005));
  g.add(caja(MUE.w - 0.04, MUE.h - 0.1, 0.01, M.navy2, MUE.x, MUE.h / 2 + 0.04, ZB + 0.012, 0.003));
  for (const [x, s] of [[x0, -1], [x1, 1]]) {
    const pv = new THREE.Group(); pv.position.set(x, 0.07, zf); pv.rotation.y = s * 1.95; g.add(pv);
    pv.add(caja(MUE.w / 2 - 0.01, MUE.h - 0.1, 0.022, mc, s * -(MUE.w / 4), (MUE.h - 0.1) / 2, 0, 0.006));
    pv.add(caja(0.016, 0.12, 0.024, M.navy3, s * -(MUE.w / 2 - 0.07), (MUE.h - 0.1) * 0.55, 0.018, 0.006));
  }
  // la mesada blanca y la bacha, la grifería cromada, el espejo
  g.add(caja(MUE.w + 0.06, 0.04, MUE.d + 0.04, M.blanco, MUE.x, MUE.h + 0.02, ZB + MUE.d / 2, 0.012));
  const ba = mesh(rbox(0.5, 0.14, 0.36, 0.06, 4), M.blanco, MUE.x, MUE.h + 0.11, ZB + 0.26); g.add(ba);
  const hu = mesh(new THREE.CircleGeometry(1, 32), mat(0xd3d6d8, 0.3), MUE.x, MUE.h + 0.182, ZB + 0.26); hu.rotation.x = -Math.PI / 2; hu.scale.set(0.2, 0.14, 1); g.add(hu);
  const cro = mat(0xd5d9de, 0.18, { metalness: 0.75 });
  { const gr = cil(0.018, 0.022, 0.16, cro, 14); gr.position.set(MUE.x, MUE.h + 0.12, ZB + 0.06); g.add(gr); const pico = cil(0.013, 0.013, 0.14, cro, 12); pico.rotation.x = Math.PI / 2; pico.position.set(MUE.x, MUE.h + 0.19, ZB + 0.12); g.add(pico); g.add(caja(0.09, 0.016, 0.03, cro, MUE.x, MUE.h + 0.21, ZB + 0.05, 0.006)); }
  g.add(caja(0.72, 0.82, 0.03, M.navy3, MUE.x, 1.62, ZB + 0.015, 0.02));
  g.add(mesh(new THREE.PlaneGeometry(0.64, 0.74), new THREE.MeshStandardMaterial({ color: 0xc9d6dc, roughness: 0.12, metalness: 0.2 }), MUE.x, 1.62, ZB + 0.032));
  // los caños: el desagüe de PVC (sifón) y el caño de agua cromado que sale de la pared y está roto (la punta: PIPE)
  { const s1 = cil(0.026, 0.026, 0.26, M.pvc, 14); s1.position.set(MUE.x, MUE.h - 0.12, ZB + 0.26); g.add(s1);
    const cod = mesh(new THREE.TorusGeometry(0.06, 0.026, 10, 16, Math.PI), M.pvc, MUE.x + 0.06, MUE.h - 0.25, ZB + 0.26); cod.rotation.x = Math.PI; cod.rotation.y = 0; g.add(cod);
    const s2 = cil(0.026, 0.026, 0.3, M.pvc, 14); s2.rotation.x = Math.PI / 2; s2.position.set(MUE.x + 0.12, MUE.h - 0.25, ZB + 0.12); s2.rotation.set(Math.PI / 2, 0, 0); g.add(s2); }
  const lp = PIPE.x - XB, L = PIPE.z - ZB;
  { const c = cil(0.017, 0.017, L, cro, 14); c.rotation.x = Math.PI / 2; c.position.set(lp, PIPE.y, ZB + L / 2); g.add(c);
    const ro = cil(0.03, 0.03, 0.02, cro, 14); ro.rotation.x = Math.PI / 2; ro.position.set(lp, PIPE.y, ZB + 0.01); g.add(ro);
    // la rotura: un anillo mellado en la punta
    for (let k = 0; k < 7; k++) { const a = (k / 7) * Math.PI * 2; const m = caja(0.012, 0.012, 0.022 + (k % 3) * 0.01, cro, lp + Math.cos(a) * 0.016, PIPE.y + Math.sin(a) * 0.016, PIPE.z + 0.002, 0.003); g.add(m); }
    // la llave de paso de la pared, más arriba a la derecha (cerrada no está: la de la casa está trancada)
    const ll = crearLlavePaso(); ll.position.set(lp + 0.42, 0.58, ZB + 0.06); ll.rotation.y = Math.PI / 2; ll.scale.setScalar(1.1); g.add(ll); }
  // la puerta del baño (navy3) en la pared lateral, el toallero con la toalla verde
  { const pu = caja(0.04, 2.0, 0.82, M.navy3, -1.48, 1.0, ZB + 2.2, 0.01); g.add(pu); g.add(caja(0.06, 0.03, 0.14, cro, -1.44, 1.0, ZB + 1.88, 0.01)); }
  { g.add(caja(0.5, 0.025, 0.025, cro, 1.25, 1.18, ZB + 0.06, 0.008)); g.add(caja(0.42, 0.46, 0.035, M.gd, 1.25, 0.96, ZB + 0.08, 0.02)); }
  // el inodoro (blanco), a la derecha del mueble
  { const io = new THREE.Group(); io.position.set(1.0, 0, ZB + 0.3); g.add(io); io.add(caja(0.38, 0.38, 0.5, M.blanco, 0, 0.19, 0.1, 0.12)); io.add(caja(0.42, 0.42, 0.16, M.blanco, 0, 0.62, -0.18, 0.04)); io.add(caja(0.4, 0.04, 0.48, M.blanco, 0, 0.4, 0.12, 0.08)); }
  sombras(g);
}
fusionar(BANIO);
// el balde de Susana (con agua) y el balde dado vuelta donde se sienta Rulo
const BALDE_S = crearBalde(); scene.add(BALDE_S);
{ const ag = mesh(new THREE.CircleGeometry(0.188, 26), new THREE.MeshStandardMaterial({ color: 0xbcd3da, roughness: 0.15, transparent: true, opacity: 0.85 }), 0, 0.2, 0); ag.rotation.x = -Math.PI / 2; ag.castShadow = false; BALDE_S.add(ag); }
const BALDE_RU = crearBalde(0.2, 0.165, 0.34, mat(0x1f3254, 0.55)); scene.add(BALDE_RU); BALDE_RU.rotation.x = Math.PI;
// el trapo de piso (gris, arrugado) en la mano de Susana
const TRAPO = new THREE.Group(); scene.add(TRAPO);
{ const tm = mat(0x9da3ab, 0.95, { flatShading: true }); const a = mesh(new THREE.IcosahedronGeometry(0.06, 1), tm); a.scale.set(1.2, 0.55, 0.9); TRAPO.add(a); const b = caja(0.13, 0.2, 0.012, tm, 0, -0.1, 0.01, 0.004); b.rotation.z = 0.15; TRAPO.add(b); sombras(TRAPO); }
