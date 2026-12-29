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
// Walter (el de taller-mas-o-menos), con el arreglo del cuello y el ruedo de la campera
const walter = mkP({ ...ELENCO.walter, ojeras: null, mejillasBajas: true, nucaSuave: true, corbataAlta: true, corbata: null });   // sábado: sin corbata (la tira negra torcida se leía como un cierre roto)
const TODOS = [walter, gustavo, susana, graciela];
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
{
  const c = walter.campera; c.children[1].scale.multiply(V3(1.1, 0.8, 1.16)); c.children[1].position.y = 0.492; c.children[2].scale.multiplyScalar(1.045); c.children[2].position.y = -0.03;
  walter.cuerpo.children.forEach((o) => { if (o.isMesh && o.geometry.type === "TorusGeometry" && Math.abs(o.position.y - 0.5) < 0.01) { o.scale.multiplyScalar(0.86); o.position.y = 0.515; } });
}
// ---- LAS MANOS. PAL: palmas abiertas (el gesto de la medida) · MG: las que hacen algo ----
const PAL = {}; for (const [k, per] of [["w", walter], ["s", susana], ["c", graciela], ["g", gustavo]]) for (const i of [0, 1]) { const h = crearManoAbierta(per.cfg.piel); h.visible = false; scene.add(h); PAL[k + i] = h; }
const MG = { pin: crearMano(PIEL.clara, "pinzaG"), tab: crearMano(PIEL.clara, "agarre", 0.02), ind: crearMano(PIEL.media, "indice"), cin: crearMano(PIEL.media, "agarre", 0.03), cinW: crearMano(PIEL.clara, "agarre", 0.03), tabG: crearMano(PIEL.media, "agarre", 0.02), empI: crearManoAbierta(PIEL.media), empD: crearManoAbierta(PIEL.media) };
scene.add(MG.empI, MG.empD);
// ================= DÓNDE ESTÁ CADA UNO =================
const W0 = { x: 0, z: 0 };                                            // Walter en el encuadre madre
const W2 = { x: -0.19, z: 0 }, S2 = { x: 0.7, z: -0.3 };            // con Susana (P2, Q3s)
const WD = { x: 0.3, z: 0 }, GD = { x: -0.56, z: 0.05 };              // Gustavo se acerca con la cinta (P1d)
const W3_ = { x: -0.05, z: 0 }, W3D = { x: -0.36, z: 0 }, G3D = { x: 0.56, z: -0.05 };
const WF = { x: 0, z: 0.6 }, SF = { x: -0.7, z: -0.45 }, GF = { x: 0.7, z: -0.45 };   // los tres quietos (P4f)
const GM = { x: XG, z: -0.74 };                                       // Gustavo atrás del mostrador
const TAB_POS = V3(XG + 0.28, MOS.h, -0.17), TAB_PARED = V3(XG + 0.43, 0.9, -1.42), GQ2 = { x: XG - 0.3, z: -1.2 };
const WQ1 = { x: XL, z: 0.22 }, WQB = { x: XL - 0.8, z: 0.36 };
const WA = { x: 0.12, z: 0 }, GA = { x: -0.86, z: 0.12 };            // el final: la cinta de mano a mano
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
GL.w1 = crearGlobo(["No me hables,", "que la [pierdo.]"], 78);
GL.g2 = crearGlobo(["¿Qué cosa?"], 96);
GL.w3 = crearGlobo(["La [medida.]"], 96);
GL.s4 = crearGlobo(["¡[Walter!]", "¿Cómo andás?"], 80);
GL.w5 = crearGlobo(["[¡Susana!]"], 104);
GL.w6 = crearGlobo(["Era [esto.]"], 96);
GL.s7 = crearGlobo(["Para mí", "era [menos.]"], 92);
GL.w8 = crearGlobo(["[Sobra] esto."], 96);
GL.w9 = crearGlobo(["[Falta] esto."], 96);
GL.g10 = crearGlobo(["Alargar,", "[no alargo.]"], 88);
GL.g11 = crearGlobo(["Levante la mano", "[el que sigue.]"], 84);
GL.w13 = crearGlobo(["[Ochenta y dos.]"], 88);
GL.g14 = crearGlobo(["Esta [no]", "se mueve."], 92);
GL.w15 = crearGlobo(["[Hablame,] nomás."], 80);
GL.g16 = crearGlobo(["¿Qué [medida] es?"], 82);
GL.w17 = crearGlobo(["Es un [abrazo.]"], 88);
GL.g18 = crearGlobo(["¿De [cuánto?]"], 108);
const ROJO = "#ee9a90", VER_ = "#5ce611";
const ROT_ = {
  r84: crearRotulo([["84 cm", VER_, 216]], 90),
  plata: crearRotulo([["Tabla que no sirvió: $ 780", null, 58], ["5 por semana:", null, 52], ["$ 15.600 al mes", ROJO, 98]], 50),
  hueco: crearRotulo([["82 cm", VER_, 130], ["A la primera", null, 84], ["Tablas perdidas: 0", VER_, 84]], 70),
};
const GUIA = crearGuia();
// ================= CÁMARA =================
let planoActual = "P1";
const CAM_M = [0, 1.66, 3.6, 0, 1.69, 0, 41];                    // el encuadre madre: cuadro 0, Q3 y Q4
const CAM_2 = [0.21, 1.7, 4.85, 0.21, 1.51, 0, 41];                // más abierto: Susana atrás (P2, Q3s)
const CAM_23 = [-0.05, 1.7, 5.9, -0.05, 1.46, 0, 41];             // los tres: Gustavo sigue del otro lado de Walter (P2, P2u, P2b)
const CAM_S = [0.48, 1.52, 1.75, 0.69, 1.47, -0.3, 45];          // Susana sola
const CAM_W = [0.05, 1.6, 3.0, 0, 1.52, 0, 45];                 // Walter cerca
const CAM_D = [-0.05, 1.68, 4.6, -0.05, 1.58, 0, 42];             // a dos (P1d)
const CAM_84 = [-0.28, 1.38, 3.45, -0.28, 1.18, 0.2, 41];         // la cinta entre las palmas
const CAM_SI = [XS + 0.86, 1.62, 1.2, XS + 0.17, 0.98, 0.04, 40];  // la sierra
const CAM_3 = [0.05, 1.62, 3.0, 0.02, 1.5, 0, 41];               // "Sobra / Falta esto."
const CAM_3D = [0.04, 1.58, 4.4, 0.04, 1.27, 0, 41];
const CAM_G = [XG + 0.02, 1.56, 1.8, XG, 1.5, -0.74, 45];       // Gustavo solo
const CAM_F = [0, 2.75, 5.1, 0, 1.22, 0, 41];                    // los tres quietos
const CAM_H = [XL, 1.55, -3.35, XL, 1.56, 0.4, 41];              // desde adentro del hueco
const CAM_HB = [XL - 0.17, 1.55, 4.85, XL - 0.17, 1.42, 0, 41];      // el hueco de frente
const CAM_HI = [XL, 1.85, 2.75, XL, 1.1, -0.1, 41];              // el estante en el hueco
const CAM_T = [XG + 0.0, 1.62, 1.7, XG - 0.01, 1.56, -1.2, 45]; // Gustavo y la tablet
const CAM_E = [XG, 1.52, 2.75, XG, 1.5, 0, 41];                  // los tres estantes
const CAM_A = [-0.2, 1.68, 4.75, -0.2, 1.51, 0, 41];              // el final
const CAM_C = [XG, 1.5, 1.45, XG, 1.075, -0.78, 53];
const PLANOS = [
  ["P1", T.p1, [[0, ...CAM_M], [T.p1g, ...CAM_M]]],
  ["P1g", T.p1g, [[T.p1g, ...CAM_G], [T.p1w, ...push(CAM_G, 0.05)]]],
  ["P1w", T.p1w, [[T.p1w, ...CAM_W], [T.p1d, ...push(CAM_W, 0.08)]]],
  ["P1d", T.p1d, [[T.p1d, ...CAM_D], [T.p2, ...push(CAM_D, 0.03)]]],
  ["P2", T.p2, [[T.p2, ...CAM_23], [T.p2u, ...CAM_23]]],
  ["P2u", T.p2u, [[T.p2u, ...CAM_23], [T.p2b, ...CAM_23]]],
  ["P2b", T.p2b, [[T.p2b, ...CAM_23], [T.p2s, ...push(CAM_23, 0.04)]]],
  ["P2s", T.p2s, [[T.p2s, ...CAM_S], [T.p2i, ...push(CAM_S, 0.06)]]],
  ["P2i", T.p2i, [[T.p2i, ...CAM_84], [T.p3, ...push(CAM_84, 0.05)]]],
  ["P3", T.p3, [[T.p3, ...CAM_SI], [T.p3w, ...push(CAM_SI, 0.05)]]],
  ["P3w", T.p3w, [[T.p3w, ...CAM_3], [T.p3k, ...CAM_3]]],
  ["P3k", T.p3k, [[T.p3k, ...CAM_SI], [T.p3x, ...push(CAM_SI, 0.04)]]],
  ["P3x", T.p3x, [[T.p3x, ...CAM_3], [T.p3d, ...CAM_3]]],
  ["P3d", T.p3d, [[T.p3d, ...CAM_3D], [T.p4, ...push(CAM_3D, 0.06)]]],
  ["P4", T.p4, [[T.p4, ...CAM_G], [T.p4f, ...push(CAM_G, 0.04)]]],
  ["P4f", T.p4f, [[T.p4f, ...CAM_F], [T.p4g, ...CAM_F]]],
  ["P4g", T.p4g, [[T.p4g, ...CAM_G], [P1, ...push(CAM_G, 0.14)], [P1 + 1, ...push(CAM_G, 0.14)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_H], [T.q1b, ...push(CAM_H, 0.03)]]],
  ["Q1b", T.q1b, [[T.q1b, ...CAM_HB], [T.q1c, ...push(CAM_HB, 0.05)]]],
  ["Q1c", T.q1c, "medida"],
  ["Q1d", T.q1d, "compra"],
  ["Q2t", T.q2t, "orden"],
  ["Q2g", T.q2g, [[T.q2g, ...CAM_T], [T.q2e, ...push(CAM_T, 0.05)]]],
  ["Q2e", T.q2e, [[T.q2e, ...CAM_E], [T.q3, ...push(CAM_E, 0.05)]]],
  ["Q3", T.q3, [[T.q3, ...CAM_M], [T.q3g, ...CAM_M]]],
  ["Q3g", T.q3g, [[T.q3g, ...CAM_G], [T.q3w, ...push(CAM_G, 0.04)]]],
  ["Q3w", T.q3w, [[T.q3w, ...CAM_M], [T.q3s, ...push(CAM_M, 0.04)]]],
  ["Q3s", T.q3s, [[T.q3s, ...CAM_2], [T.q3e, ...CAM_2]]],
  ["Q3o", T.q3o, [[T.q3o, ...push(CAM_G, -0.12)], [T.q3e, ...push(CAM_G, -0.07)]]],
  ["Q3e", T.q3e, [[T.q3e, ...CAM_M], [T.q3h, ...CAM_M]]],
  ["Q3h", T.q3h, [[T.q3h, ...CAM_HI], [T.q4, ...push(CAM_HI, 0.04)]]],
  ["Q4", T.q4, [[T.q4, ...CAM_M], [T.q4g, ...CAM_M]]],
  ["Q4g", T.q4g, [[T.q4g, ...CAM_G], [T.q4w, ...push(CAM_G, 0.04)]]],
  ["Q4w", T.q4w, [[T.q4w, ...CAM_W], [T.q4p, ...push(CAM_W, 0.06)]]],
  ["Q4p", T.q4p, [[T.q4p, ...push(CAM_G, 0.04)], [T.q4a, ...push(CAM_G, 0.12)]]],
  ["Q4a", T.q4a, [[T.q4a, ...CAM_A], [T.c, ...push(CAM_A, 0.03)]]],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.04)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
