// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const R0 = 0.3, CC0 = R0 * 0.92;
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.12, parpadeosExtra: [] });
const supC = (az, el, k = 1) => V3(R0 * k * Math.sin(az) * Math.cos(el), CC0 + R0 * 0.97 * k * Math.sin(el), R0 * 0.95 * k * Math.cos(az) * Math.cos(el));
// Gustavo (el de ferreteria-google): chaleco navy, lápiz en la oreja
const gustavo = mkP({ nombre: "Gustavo", piel: PIEL.media, pelo: 0x3a3330, peinado: "texturado", texturaAlto: 0.35, cejasColor: 0x2e2724, cejaGruesa: true,
  barba: 0x3a3330, barbaLarga: 0.35, barbaOpacidad: 0.35, barbaBigote: false, mejillasBajas: true,
  camisa: MARCA.cr, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false, cuelloAlto: 0.09, chaleco: { color: MARCA.navy2, botones: MARCA.g },
  nucaSuave: true, torsoSuave: true, pantalon: 0x3a3f4a, zapatos: 0x3b2a20, panza: 1.08, nariz: 0.062, mejillas: 0xd08a72, alto: 1.03 });
// Susana (la de ferreteria-gremio)
const susana = mkP({ nombre: "Susana", piel: PIEL.clara, pelo: 0xd2cfc8, peinado: "texturado", texturaAlto: 1.1, cejasColor: 0x9a948a, cejaFina: true,
  pestanas: 0x2a2424, cuelloFino: true, torsoSuave: true, camisa: MARCA.cr, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false, cuelloAlto: 0.05,
  campera: { color: 0x365f28, cuello: 0x2b4d20, cierre: 0x2b4d20, abierta: true },
  pantalon: MARCA.navy2, zapatos: 0x3b2a20, panza: 1.04, nariz: 0.05, mejillas: 0xe8968a, labios: 0xa8555a, aros: MARCA.navy2, alto: 0.95 });
{
  const pm = mat(0xd2cfc8, 0.85), pm2 = pm;
  const sobreC = (m, azi, el, k) => { const r = R0 * k; m.position.set(Math.sin(azi) * Math.cos(el) * r, CC0 + Math.sin(el) * r, Math.cos(azi) * Math.cos(el) * r); m.lookAt(m.position.clone().multiplyScalar(2).setY(m.position.y + Math.sin(el) * 0.3)); };
  for (let i = 0; i < 14; i++) { const azi = Math.PI * 0.45 + (i / 13) * Math.PI * 1.1, el = 0.05 + (i % 2) * 0.22; const m = mesh(new THREE.SphereGeometry(1, 14, 10), i % 3 ? pm : pm2); m.scale.set(0.1, 0.11, 0.035); sobreC(m, azi, el, 1.0); susana.cabeza.add(m); }
  for (let i = 0; i < 11; i++) { const azi = -1.15 + (i / 10) * 2.3, el = 0.5 + (i % 2) * 0.07; const m = mesh(new THREE.SphereGeometry(1, 14, 10), i % 3 ? pm : pm2); m.scale.set(0.085, 0.06, 0.03); sobreC(m, azi, el, 1.02); susana.cabeza.add(m); }
  susana.cuerpo.traverse((o) => { if (o.isMesh && o.geometry.type === "TubeGeometry" && Math.abs(o.geometry.parameters.radius - 0.017) < 1e-4) { const pr = o.geometry.parameters; o.geometry = new THREE.TubeGeometry(pr.path, 24, 0.03, 8); } });
  susana.cuerpo.traverse((o) => { if (o.isMesh && o.geometry.type === "LatheGeometry") o.parent.scale.set(1.035, 1, 1.05); });
}
// Graciela: ELENCO.clienta, la de siempre
const graciela = mkP({ ...ELENCO.clienta, sinPatillas: true });
const TODOS = [gustavo, susana, graciela];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
for (const s of [-1, 1]) { const pts = [[0.482, 0.166], [0.42, 0.232], [0.3, 0.262], [0.2, 0.275], [0.1, 0.272], [0.02, 0.249], [-0.045, 0.236]].map(([y, r]) => V3(s * Math.sin(0.345) * r, y, Math.cos(0.345) * r * 0.865)); gustavo.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.017, 10), M.navy2)); }   // la solapa del chaleco: borde limpio
// el chaleco de Gustavo y el saco de Susana: el borde de arriba un poco más ancho que el torso (los dos se cruzaban en dientes)
for (const per of [gustavo, susana]) per.cuerpo.traverse((o) => { if (!o.isMesh || o.geometry.type !== "LatheGeometry" || o === per.cuerpo.children[0]) return; const p = o.geometry.attributes.position; for (let k = 0; k < p.count; k++) { const y = p.getY(k); if (y > 0.4) { const q = 1 + 0.16 * Math.min(1, (y - 0.4) / 0.05); p.setX(k, p.getX(k) * q); p.setZ(k, p.getZ(k) * q); } } p.needsUpdate = true; o.geometry.computeVertexNormals(); });
// el chaleco: la cáscara rehecha con más caras y perfil suave (los bordes salían rotos), sin el ruedo corrido; las sisas tapan la costura del hombro
gustavo.cuerpo.children.slice().forEach((o) => {
  const g = o.geometry, P_ = g?.parameters; if (!o.isMesh || !P_) return;
  if (g.type === "LatheGeometry" && P_.phiStart > 0.1) { const pts = [[0.232, -0.045], [0.245, 0.02], [0.268, 0.1], [0.271, 0.2], [0.258, 0.3], [0.244, 0.37], [0.226, 0.42], [0.188, 0.462], [0.158, 0.482]].map(([r, y]) => new THREE.Vector2(r, y)); o.geometry = new THREE.LatheGeometry(new THREE.SplineCurve(pts).getPoints(48), 96, P_.phiStart, P_.phiLength); const r = 0.232, c = []; for (let i = 0; i <= 60; i++) { const a = P_.phiStart + (P_.phiLength * i) / 60; c.push(V3(Math.sin(a) * r, -0.045, Math.cos(a) * r * 0.86)); } gustavo.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c), 90, 0.011, 8), M.navy2)); }
  if (g.type === "TubeGeometry" && Math.abs(P_.radius - 0.014) < 1e-4) o.visible = false;   // la tapeta vieja: colgaba hecha tiras debajo del ruedo
  if (g.type === "TorusGeometry" && P_.arc < 6 && P_.arc > 5) o.visible = false;   // el ruedo de siempre, corrido hacia un lado
  if (g.type === "TorusGeometry" && Math.abs(P_.radius - 0.075) < 1e-4) { o.geometry = new THREE.TorusGeometry(0.088, 0.02, 12, 36); o.position.x = Math.sign(o.position.x) * 0.212; o.position.y = 0.395; }
});
susana.cuerpo.traverse((o) => { if (o.isMesh && o.geometry.type === "CylinderGeometry" && Math.abs(o.geometry.parameters.radiusTop - 0.13) < 1e-4) { o.scale.x *= 1.16; o.scale.z *= 1.2; o.position.y -= 0.008; } });   // el cuello de la campera, por fuera del de la remera
susana.cuerpo.traverse((o) => { if (o.isMesh && o.geometry.type === "TubeGeometry" && Math.abs(o.geometry.parameters.radius - 0.03) < 1e-4) o.visible = false; });   // las solapas viejas
for (const s of [-1, 1]) { const pts = [[0.505, 0.143], [0.47, 0.172], [0.43, 0.216], [0.36, 0.243], [0.28, 0.262], [0.18, 0.278], [0.08, 0.274], [-0.03, 0.232]].map(([y, r]) => V3(s * Math.sin(0.41) * r, y, Math.cos(0.41) * r * 0.9)); susana.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.031, 14), mat(0x2c4e21, 0.7))); susana.cuerpo.add(mesh(new THREE.SphereGeometry(0.031, 16, 12), mat(0x2c4e21, 0.7), pts[0].x, pts[0].y, pts[0].z)); }   // (r2) la solapa sube hasta el cuello: tapa la unión
gustavo.cabeza.traverse((o) => { if (o.isMesh && Math.abs((o.geometry.parameters?.width ?? 0) - 0.14) < 1e-4) o.position.z += 0.012; });   // (r2) la piel atravesaba la ceja enojada
// la mano de Graciela que sostiene el celular, en el espacio del celular: la palma atrás, los dedos por un borde, el pulgar por el otro
function crearManoCel(piel, manga) {
  const g = new THREE.Group(), m = mat(piel, 0.55), pa = mesh(new THREE.SphereGeometry(1, 24, 18), m, 0.004, -0.062, -0.03); pa.scale.set(0.05, 0.05, 0.024); g.add(pa);
  const dedo = (P, r) => { const c = new THREE.CatmullRomCurve3(P); g.add(mesh(new THREE.TubeGeometry(c, 22, r, 12), m)); for (const p of [P[0], P[P.length - 1]]) g.add(mesh(new THREE.SphereGeometry(r, 14, 12), m, p.x, p.y, p.z)); };
  for (let i = 0; i < 4; i++) { const y = -0.034 - i * 0.0195; dedo([V3(0.026, y - 0.006, -0.05), V3(-0.012, y - 0.002, -0.056), V3(-0.046, y + 0.002, -0.038), V3(-0.0565, y + 0.004, -0.008), V3(-0.0545, y + 0.004, 0.008), V3(-0.045, y + 0.005, 0.0135)], 0.0092); }
  dedo([V3(0.02, -0.085, -0.02), V3(0.054, -0.068, -0.01), V3(0.059, -0.042, 0.004), V3(0.05, -0.016, 0.0135)], 0.0112);
  const mu = mesh(new THREE.SphereGeometry(0.036, 20, 14), m, 0.006, -0.112, -0.03); g.add(mu); g.userData.manga = new THREE.Group(); const mg = cil(0.04, 0.05, 0.5, mat(manga, 0.7), 24); mg.position.set(0.03, -0.38, -0.035); mg.rotation.z = 0.09; g.userData.manga.add(mg); g.add(g.userData.manga); { const pu = cil(0.043, 0.047, 0.12, mat(manga, 0.7), 32); pu.position.set(0.012, -0.172, -0.031); pu.rotation.z = 0.12; g.add(pu); const bo = mesh(new THREE.TorusGeometry(0.041, 0.006, 10, 36), mat(manga, 0.7), 0.008, -0.113, -0.031); bo.rotation.set(Math.PI / 2, 0.12, 0); g.add(bo); }
  g.visible = false; scene.add(g); return sombras(g);
}
const manoCel = crearManoCel(PIEL.clara, MARCA.g);
const MG = { asaS: crearMano(PIEL.clara, "agarre", 0.0135), asaG: crearMano(PIEL.media, "agarre", 0.0135), rod: crearMano(PIEL.media, "agarre", 0.02), ind: crearMano(PIEL.media, "indice"), indS: crearMano(PIEL.clara, "indice"), tapa: crearMano(PIEL.media, "agarre", 0.03) };
// ================= DÓNDE ESTÁ CADA UNO =================
const SUS_1 = { x: -0.39, z: 0.66 }, GUS_1 = { x: 0.37, z: -0.74 }, GUS_C = { x: 0.17, z: -0.78 };
const TAB_POS = V3(0.86, MOS.h, -0.02);
const LS = { x: XL - 0.61, z: 0.05 }, LG = { x: XL + 0.57, z: 0.05 };        // en el living: Susana a la izquierda, Gustavo a la derecha
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
GL.s1 = crearGlobo(["Gustavo, dame", "más del [blanco.]"], 78);
GL.s1c = crearGlobo(["Dame más", "del [blanco.]"], 86);
GL.g2 = crearGlobo(["¿Qué [blanco?]"], 96);
GL.s3 = crearGlobo(["El del", "[living.]"], 96);
GL.g4 = crearGlobo(["¿Tiza, leche", "o [novia?]"], 86);
GL.s5 = crearGlobo(["Blanco", "[pared.]"], 100);
GL.s6 = crearGlobo(["Rosado."], 100);
GL.g7 = crearGlobo(["[Blanco.]"], 100);
GL.s8 = crearGlobo(["Celeste."], 100);
GL.s10 = crearGlobo(["¿Y ese?"], 100);
GL.g11 = crearGlobo(["[Pistacho.]"], 102);
GL.c9 = crearGlobo(["Quiero la pared", "de [Susana.]"], 86);
GL.c12 = crearGlobo(["¿Qué [blancos] son?"], 84);
GL.g13 = crearGlobo(["Blanco", "[pared.]"], 100);
GL.g15 = crearGlobo(["¿Para dónde es?"], 84);
GL.s16 = crearGlobo(["Para el [living.]"], 84);
GL.g17 = crearGlobo(["[Blanco tiza.]"], 92);
GL.s18 = crearGlobo(["¿Dónde era?"], 96);
GL.g19 = crearGlobo(["[Ahí.]"], 112);
GL.s20 = crearGlobo(["¿Dónde?"], 100);
GL.c21 = crearGlobo(["¿Qué [blanco] es?"], 88);
GL.g22 = crearGlobo(["El del [living.]"], 92);
GL.c23 = crearGlobo(["¿Sirve para el", "[dormitorio?]"], 82);
GL.g24 = crearGlobo(["Le cambio", "[el nombre.]"], 92);
const ROJO = "#ee9a90", VER_ = "#5ce611";
const ROT_ = {
  r14: crearRotulo([["14 blancos", null, 104]], 70),
  ...Object.fromEntries([1, 2, 3, 4, 5].map((n) => ["l" + n, crearRotulo([["Litro " + n, null, 104]], 70)])),
  p2a: crearRotulo([["5 litros que no eran:", null, 64], ["$ 3.250", ROJO, 128]], 56),
  p2b: crearRotulo([["3 Susanas por mes:", null, 64], ["$ 117.000 al año", ROJO, 100]], 56),
  p3: crearRotulo([["Colores anotados:", null, 80], ["0", ROJO, 170]], 58),
  q2: crearRotulo([["Buscás por cliente", null, 66], ["y ambiente", VER_, 72]], 62),
  q3a: crearRotulo([["La misma fórmula", null, 70], ["y el paño entero", VER_, 70]], 60),
  q3b: crearRotulo([["La misma fórmula", null, 66], ["y el paño entero", VER_, 66], ["Litros que no eran: 5 → 0", null, 62]], 60),
};
// ================= CÁMARA =================
let planoActual = "P1";
const CAM_0 = [0.6, 1.62, 4.02, -0.19, 1.52, -0.1, 41];         // el encuadre madre (P1, P3, Q1, Q2, Q4)
const CAM_T = [-0.3, 1.75, 2.75, -0.32, 1.62, -1.6, 48];        // Gustavo y el casillero
const CAM_S = [0.85, 1.5, -0.55, -0.42, 1.4, 0.7, 45];           // Susana, desde el lado de Gustavo
const CAM_SC = [0.76, 1.47, -0.58, -0.43, 1.42, 0.68, 41];        // Susana cerca
const CAM_V = [XL + 0.03, 1.6, 2.7, XL, 1.62, ZP, 40];           // el living con el revoque
const CAM_F = [0.39, 1.68, 1.5, 0.37, 1.4, -0.74, 47];           // el abanico
const CAM_L = [XL, 2.35, 3.6, XL, 1.8, ZP, 41];                // LA PARED (P2 y Q3l): no se mueve
const CAM_G = [0.3, 1.5, 1.25, 0.38, 1.44, -0.74, 45];           // Gustavo solo
const CAM_E = [-0.12, 1.24, 1.35, -0.12, 1.14, 0, 34];           // el tarro y la etiqueta
const CAM_D = [0.7, 1.56, 3.75, -0.07, 1.42, -0.1, 41];          // plano a dos
const CAM_QG = [0.56, 1.5, 1.8, 0.5, 1.38, -0.6, 46];
const CAM_C = [0, 1.5, 1.45, 0, 1.075, -0.78, 53];
const PLANOS = [
  ["P1", 0, [[0, ...CAM_0], [T.p1t, ...push(CAM_0, 0.04)]]],
  ["P1t", T.p1t, [[T.p1t, ...CAM_T], [T.p1s, ...push(CAM_T, 0.08)]]],
  ["P1s", T.p1s, [[T.p1s, ...CAM_S], [T.p1v, ...push(CAM_S, 0.06)]]],
  ["P1v", T.p1v, [[T.p1v, ...CAM_V], [T.p1f, ...push(CAM_V, 0.1)]]],
  ["P1f", T.p1f, [[T.p1f, ...CAM_F], [T.p1c, ...push(CAM_F, 0.02)]]],
  ["P1c", T.p1c, [[T.p1c, ...CAM_SC], [T.p2, ...push(CAM_SC, 0.03)]]],
  ["P2", T.p2, [[T.p2, ...CAM_L], [T.p2b, ...CAM_L]]],
  ["P2b", T.p2b, [[T.p2b, ...CAM_L], [T.p3, ...CAM_L]]],
  ["P3", T.p3, [[T.p3, ...CAM_0], [T.p3f, ...push(CAM_0, 0.05)]]],
  ["P3f", T.p3f, "foto"],
  ["P3g", T.p3g, [[T.p3g, ...CAM_G], [T.p3c, ...push(CAM_G, 0.04)]]],
  ["P3c", T.p3c, [[T.p3c, ...push(CAM_G, 0.06)], [P1, ...push(CAM_G, 0.24)], [P1 + 1, ...push(CAM_G, 0.24)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_0], [T.q1t, ...push(CAM_0, 0.05)]]],
  ["Q1t", T.q1t, "nuevo"],
  ["Q1e", T.q1e, [[T.q1e, ...CAM_E], [T.q2, ...push(CAM_E, 0.06)]]],
  ["Q2", T.q2, [[T.q2, ...CAM_0], [T.q2t, ...push(CAM_0, 0.04)]]],
  ["Q2t", T.q2t, [[T.q2t, ...CAM_T], [T.q2s, ...push(CAM_T, 0.05)]]],
  ["Q2s", T.q2s, [[T.q2s, ...CAM_S], [T.q2b, ...push(CAM_S, 0.06)]]],
  ["Q2b", T.q2b, "busca"],
  ["Q2d", T.q2d, [[T.q2d, ...CAM_D], [T.q3, ...push(CAM_D, 0.05)]]],
  ["Q3", T.q3, "repetir"],
  ["Q3l", T.q3l, [[T.q3l, ...CAM_L], [T.q4, ...CAM_L]]],
  ["Q4", T.q4, [[T.q4, ...CAM_0], [T.q4f, ...push(CAM_0, 0.05)]]],
  ["Q4f", T.q4f, "foto"],
  ["Q4g", T.q4g, [[T.q4g, ...CAM_QG], [T.q4d, ...push(CAM_QG, 0.03)]]],
  ["Q4d", T.q4d, [[T.q4d, ...CAM_D], [T.q4i, ...push(CAM_D, 0.04)]]],
  ["Q4i", T.q4i, "nombre"],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.04)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
