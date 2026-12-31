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
// Rulo (ELENCO.rulo): el sanitario, con los tiradores crema
const rulo = mkP({ ...ELENCO.rulo });
{ const tm = mat(MARCA.cr, 0.7); for (const s of [-1, 1]) { const cu = new THREE.CatmullRomCurve3([V3(s * 0.115, 0.02, 0.262), V3(s * 0.125, 0.2, 0.262), V3(s * 0.13, 0.36, 0.225), V3(s * 0.135, 0.47, 0.12), V3(s * 0.135, 0.5, 0.0), V3(s * 0.12, 0.44, -0.14), V3(s * 0.08, 0.28, -0.24), V3(s * 0.03, 0.04, -0.262)]); rulo.cuerpo.add(mesh(new THREE.TubeGeometry(cu, 40, 0.014, 6), tm)); rulo.cuerpo.add(caja(0.04, 0.03, 0.016, M.metal, s * 0.117, 0.05, 0.268, 0.004)); } }
{ // (r1) la frente entre el flequillo y los rulos: más rulos, y el cráneo del color del pelo debajo
  const pm = mat(ELENCO.rulo.pelo, 0.8), pm2 = pm, g = new THREE.SphereGeometry(1, 14, 10);
  rulo.cabeza.traverse((o) => { if (o.isMesh && o.geometry.type === "IcosahedronGeometry") { o.geometry = g; o.material = pm; } });
  for (let j = 0; j < 4; j++) for (let i = -5; i <= 5; i++) { const el = 0.84 + j * 0.13, a = (i + (j % 2) * 0.5) * 0.17 / Math.cos(el) * 0.8; if (Math.abs(a) > 1.5) continue; const m = mesh(g, (i + j) % 3 ? pm : pm2, 0, 0, 0); m.scale.setScalar(0.047 + ((i * 7 + j * 3 + 40) % 5) * 0.003); m.position.set(Math.sin(a) * Math.cos(el) * R0 * 1.0, CC0 + Math.sin(el) * R0 * 0.985, Math.cos(a) * Math.cos(el) * R0 * 0.965); rulo.cabeza.add(m); }
}
// Nahuel (el de ferreteria-cosito): trigueño, remera crema y delantal verde
const nahuel = mkP({ nombre: "Nahuel", mejillasBajas: true, piel: PIEL.trigueña, pelo: 0x4a2f20, peinado: "texturado", texturaAlto: 1.35, cejasColor: 0x3b2618,
  camisa: MARCA.cr, mangas: "cortas", cuello: null, cuelloAlto: 0.05, delantal: 0x365f28, delantalBorde: MARCA.g, pantalon: 0x2c4268, zapatos: 0x2a2220, panza: 0.94, nariz: 0.05, mejillas: 0xc9785e, alto: 1.0 });
{ const cm = mat(MARCA.navy, 0.55), CA_ = new THREE.Group(); CA_.add(caja(0.07, 0.2, 0.22, cm, -0.29, 0.0, -0.02, 0.03)); CA_.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(-0.28, 0.09, 0.05), V3(-0.27, 0.34, 0.1), V3(-0.19, 0.5, 0.04), V3(-0.21, 0.45, -0.1), V3(-0.27, 0.09, -0.09)]), 24, 0.009, 6), cm)); susana.cuerpo.add(CA_); }
const TODOS = [gustavo, susana, rulo, nahuel];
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
  if (g.type === "TorusGeometry" && Math.abs(P_.radius - 0.075) < 1e-4) { o.geometry = new THREE.TorusGeometry(0.082, 0.016, 12, 36); o.position.x = Math.sign(o.position.x) * 0.2; o.position.y = 0.395; }
});
susana.cuerpo.traverse((o) => { if (o.isMesh && o.geometry.type === "CylinderGeometry" && Math.abs(o.geometry.parameters.radiusTop - 0.13) < 1e-4) { o.scale.x *= 1.16; o.scale.z *= 1.2; o.position.y -= 0.008; } });   // el cuello de la campera, por fuera del de la remera
susana.cuerpo.traverse((o) => { if (o.isMesh && o.geometry.type === "TubeGeometry" && Math.abs(o.geometry.parameters.radius - 0.03) < 1e-4) o.visible = false; });   // las solapas viejas
for (const s of [-1, 1]) { const pts = [[0.505, 0.143], [0.47, 0.172], [0.43, 0.216], [0.36, 0.243], [0.28, 0.262], [0.18, 0.278], [0.08, 0.274], [-0.03, 0.232]].map(([y, r]) => V3(s * Math.sin(0.41) * r, y, Math.cos(0.41) * r * 0.9)); susana.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.031, 14), mat(0x2c4e21, 0.7))); susana.cuerpo.add(mesh(new THREE.SphereGeometry(0.031, 16, 12), mat(0x2c4e21, 0.7), pts[0].x, pts[0].y, pts[0].z)); }   // (r2) la solapa sube hasta el cuello: tapa la unión
gustavo.cabeza.traverse((o) => { if (o.isMesh && Math.abs((o.geometry.parameters?.width ?? 0) - 0.14) < 1e-4) o.position.z += 0.012; });   // (r2) la piel atravesaba la ceja enojada
// manos sueltas para los insertos (la mano y la manga o el antebrazo, que salen de cuadro)
function manoSuelta(piel, tipo, manga = null) { const g = crearMano(piel, tipo); if (manga) { const pu = cil(0.052, 0.05, 0.05, mat(manga.puno, 0.7), 28); pu.position.y = -0.045; g.add(pu); } const m = cil(manga ? 0.056 : 0.041, manga ? 0.07 : 0.05, 0.6, mat(manga ? manga.color : piel, manga ? 0.7 : 0.55), 28); m.position.y = manga ? -0.36 : -0.31; g.add(m); return sombras(g); }
const VERDE_S = { color: 0x365f28, puno: 0x2b4d20 };
const MG = { indS: crearMano(PIEL.clara, "indice"), pinS: crearMano(PIEL.clara, "pinza"), pinG: crearMano(PIEL.media, "pinza"), pinR: crearMano(rulo.cfg.piel, "pinza"), indR: crearMano(rulo.cfg.piel, "indice"), agN: [crearMano(PIEL.trigueña, "agarre", 0.03), crearMano(PIEL.trigueña, "agarre", 0.03)], indG: crearMano(PIEL.media, "indice"), agG: [crearMano(PIEL.media, "agarre", 0.009), crearMano(PIEL.media, "agarre", 0.009)] };
const MS = { susana: manoSuelta(PIEL.clara, "pinza", VERDE_S), nahuel: manoSuelta(PIEL.trigueña, "pinza"), gustavo: manoSuelta(PIEL.media, "indice", { color: MARCA.cr, puno: MARCA.cr2 }), palmaS: [0, 1].map((i) => { const g = new THREE.Group(), h = crearManoAbierta(PIEL.clara, i === 0); g.add(h); const pu = cil(0.052, 0.05, 0.05, mat(VERDE_S.puno, 0.7), 28); pu.position.y = -0.03; g.add(pu); const m = cil(0.056, 0.07, 0.6, mat(VERDE_S.color, 0.7), 28); m.position.y = -0.34; g.add(m); g.visible = false; scene.add(g); return sombras(g); }) };
// ================= DÓNDE ESTÁ CADA UNO =================
const SUS_1 = { x: -0.56, z: 0.56 }, GUS_1 = { x: 0.38, z: -0.66 }, GUS_4 = { x: 0.36, z: -0.64 }, GUS_C = { x: 0.17, z: -0.78 }, NAH_4 = { x: 1.0, z: -0.72 }, NAH_1 = { x: -0.34, z: -0.72 }, GUS_Q = { x: 0.42, z: -0.76 };
const RUL_3 = { x: -1.13, z: 1.3 }, RUL_5 = { x: -1.46, z: 0.56 };
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
GL.s1 = crearGlobo(["Acá dice", "[otro precio.]"], 84);
GL.g2 = crearGlobo(["Vale lo que dice", "[la etiqueta.]"], 82);
GL.s3 = crearGlobo(["¿Cuál?"], 104);
GL.g4 = crearGlobo(["La de [arriba.]"], 92);
GL.s5 = crearGlobo(["Ahora es [esta.]"], 92);
GL.r6 = crearGlobo(["Seguí,", "que [llevo dos.]"], 86);
GL.s7a = crearGlobo(["Uh."], 110);
GL.s7 = crearGlobo(["Uh. [Subió.]"], 110);
GL.g8 = crearGlobo(["Nuevos pesos."], 84);
GL.n9 = crearGlobo(["¿Nuevos?"], 88);
GL.g10 = crearGlobo(["[Viejos.]"], 92);
GL.s11 = crearGlobo(["Me llevo [este.]"], 92);
GL.r12 = crearGlobo(["A ver", "el [taladro.]"], 88);
GL.n14 = crearGlobo(["¿Cambio las", "[mil doscientas?]"], 82);
GL.g15 = crearGlobo(["[Treinta y ocho.]"], 88);
GL.s16 = crearGlobo(["Acá dice", "[lo mismo.]"], 72);
GL.s17 = crearGlobo(["¿Y [abajo?]"], 96);
GL.g18 = crearGlobo(["[Madera.]"], 100);
GL.r19 = crearGlobo(["¿No baja [más?]"], 88);
GL.g20 = crearGlobo(["¿No tenés", "[más chico?]"], 56);
const ROJO = "#ee9a90", VER_ = "#5ce611";
const ROT_ = {
  n18: crearRotulo([["N$ 18.000 = $ 18", VER_, 88], ["En 1993 le sacaron tres ceros", null, 54]], 60),
  p5a: crearRotulo([["Le cobró la de arriba: $ 540.", null, 62], ["Al local le cuesta $ 570.", ROJO, 66]], 56),
  p5b: crearRotulo([["8 ventas por día a precio viejo:", null, 53], ["$ 30.000 menos al mes", ROJO, 73]], 52),
  q2a: crearRotulo([["Etiquetas: 38 de 38 ✓", VER_, 74]], 60),
  q2b: crearRotulo([["Lo cargás una vez", VER_, 88]], 60),
};
// ================= CÁMARA =================
let planoActual = "P1";
EX.updateMatrixWorld(true);
const camET = (D, dy = 0.075, dx = 0, fov = 34) => { const p = EX.localToWorld(V3(dx, YE + EH / 2 + dy + 0.03, D)), c = EX.localToWorld(V3(dx, YE + EH / 2 + dy, 0)); return [p.x, p.y, p.z, c.x, c.y, c.z, fov]; };
const CAM_E0 = [0.1, 1.6, 3.5, -0.105, 1.47, -0.1, 41.5];        // el encuadre madre (P1 y Q3)
const CAM_G1 = [0.3, 1.52, 2.25, 0.2, 1.42, -0.3, 43];          // Gustavo, la caja y la etiqueta
const CAM_G0 = [0.24, 1.52, 2.35, 0.13, 1.53, -0.3, 43.5];
const CAM_P5G = [0.26, 1.86, 2.2, 0.15, 1.36, -0.3, 44];       // P5: desde más arriba, la cara entera sobre el visor
const CAM_ET = camET(1.5);                                        // LA ETIQUETA llena el ancho
const CAM_S = [-0.98, 1.52, -1.3, -0.56, 1.36, 0.55, 43];          // Susana, desde el lado de Gustavo
const CAM_SC = [-0.88, 1.5, -1.12, -0.56, 1.4, 0.55, 41];
const CAM_G = [0.36, 1.5, 1.45, 0.36, 1.45, -0.66, 44];           // Gustavo solo
const CAM_R = [-1.0, 1.6, -1.5, -0.88, 1.42, 1.0, 43];         // Rulo asomado por atrás de Susana
const CAM_3 = [0.14, 1.8, 3.35, -0.1, 1.42, -0.2, 45];             // los tres
const CAM_3N = [0.65, 1.62, 1.97, 0.6, 1.46, -0.7, 47];           // Gustavo y Nahuel
const CAM_Q4D = [0.5, 1.6, 3.7, -0.1, 1.38, -0.6, 43];           // el plano a dos
const CAM_P5 = [-0.72, 1.6, 3.4, -1.05, 1.4, -0.1, 42];
const CAM_Q1 = [0.1, 1.6, 2.55, 0.06, 1.46, -0.72, 46];
const CAM_I = [-0.24, 1.72, 1.7, -0.2, 1.2, -0.3, 42];
const CAM_Q2 = [0.18, 1.5, 2.15, 0.16, 1.36, 0, 43];
const CAM_Q4 = [-0.1, 1.7, 3.4, -0.1, 1.45, -0.6, 44];
const CAM_Q4G = [0.29, 1.85, 1.95, 0.3, 1.65, -0.7, 47];
const CAM_Q4B = [0.44, 1.85, 2.1, 0.45, 1.55, -0.7, 51];         // el billete adelante, Gustavo y el marco detrás
const CAM_C = [0, 1.5, 1.45, 0, 1.075, -0.78, 53];
const PLANOS = [
  ["P1", 0, [[0, ...CAM_E0], [T.p1g, ...push(CAM_E0, 0.05)]]],
  ["P1g", T.p1g, [[T.p1g, ...CAM_G0], [T.p2, ...push(CAM_G0, 0.05)]]],
  ["P2", T.p2, [[T.p2, ...CAM_ET], [T.p2s, ...push(CAM_ET, 0.04)]]],
  ["P2s", T.p2s, [[T.p2s, ...CAM_S], [T.p2g, ...push(CAM_S, 0.04)]]],
  ["P2g", T.p2g, [[T.p2g, ...CAM_G], [T.p2e, ...push(CAM_G, 0.04)]]],
  ["P2e", T.p2e, [[T.p2e, ...CAM_ET], [T.p3, ...push(CAM_ET, 0.04)]]],
  ["P3", T.p3, [[T.p3, ...CAM_R], [T.p3e, ...push(CAM_R, 0.05)]]],
  ["P3e", T.p3e, [[T.p3e, ...CAM_ET], [T.vieja, ...push(CAM_ET, 0.03)], [T.p4b, ...push(CAM_ET, 0.07)]]],
  ["P4b", T.p4b, [[T.p4b, ...CAM_3], [T.p4n, ...push(CAM_3, 0.05)]]],
  ["P4n", T.p4n, [[T.p4n, ...CAM_3N], [T.p4c, ...push(CAM_3N, 0.04)]]],
  ["P4c", T.p4c, [[T.p4c, ...CAM_SC], [T.p4d, ...push(CAM_SC, 0.05)]]],
  ["P4d", T.p4d, [[T.p4d, ...push(CAM_G, 0.05)], [T.p5, ...push(CAM_G, 0.08)]]],
  ["P5", T.p5, [[T.p5, ...CAM_P5G], [T.p5r, ...push(CAM_P5G, 0.05)]]],
  ["P5r", T.p5r, [[T.p5r, ...CAM_P5], [P1, ...push(CAM_P5, 0.05)], [P1 + 1, ...push(CAM_P5, 0.05)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_Q1], [T.q1t, ...push(CAM_Q1, 0.05)]]],
  ["Q1t", T.q1t, "lista"],
  ["Q1u", T.q1u, "costo"],
  ["Q1i", T.q1i, [[T.q1i, ...CAM_I], [T.q2, ...push(CAM_I, 0.05)]]],
  ["Q2", T.q2, [[T.q2, ...CAM_ET], [T.q2b, ...push(CAM_ET, 0.03)]]],
  ["Q2b", T.q2b, [[T.q2b, ...CAM_Q2], [T.q3, ...push(CAM_Q2, 0.06)]]],
  ["Q3", T.q3, [[T.q3, ...CAM_E0], [T.q3e, ...push(CAM_E0, 0.05)]]],
  ["Q3e", T.q3e, [[T.q3e, ...CAM_ET], [T.q3g, ...push(CAM_ET, 0.04)]]],
  ["Q3g", T.q3g, [[T.q3g, ...CAM_G1], [T.q3r, ...push(CAM_G1, 0.04)]]],
  ["Q3r", T.q3r, [[T.q3r, ...CAM_R], [T.q4, ...push(CAM_R, 0.04)]]],
  ["Q4", T.q4, [[T.q4, ...CAM_Q4], [T.q4g, ...push(CAM_Q4, 0.03)]]],
  ["Q4g", T.q4g, [[T.q4g, ...CAM_Q4G], [T.q4b, ...push(CAM_Q4G, 0.04)]]],
  ["Q4b", T.q4b, [[T.q4b, ...CAM_Q4B], [T.q4d, ...push(CAM_Q4B, 0.03)]]],
  ["Q4d", T.q4d, [[T.q4d, ...CAM_Q4D], [T.c, ...push(CAM_Q4D, 0.03)]]],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.02)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
