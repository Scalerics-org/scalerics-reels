// ================= CÁMARA: utilidades =================
function catmull(CAM, t) {
  let i = 0; while (i + 1 < CAM.length - 1 && CAM[i + 1][0] <= t) i++;
  const a = CAM[i], b = CAM[i + 1] || a;
  if (b === a || b[0] <= a[0] || t >= b[0]) return (t >= b[0] ? b : a).slice(1, 8);
  const u = sg(t, a[0], b[0]);
  const p1 = a.slice(1, 8), p2 = b.slice(1, 8);
  const p0 = i > 0 ? CAM[i - 1].slice(1, 8) : p1;
  const p3 = i + 2 < CAM.length ? CAM[i + 2].slice(1, 8) : p2;
  const u2 = u * u, u3 = u2 * u;
  return p1.map((_, j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3));
}
// entre dos cuadros clave, con aceleración y sin pasarse (para el push-in que se queda quieto)
function lineal(CAM, t) { let i = 0; while (i + 1 < CAM.length - 1 && CAM[i + 1][0] <= t) i++; const a = CAM[i], b = CAM[i + 1]; return lerpV(a.slice(1), b.slice(1), eio(sg(t, a[0], b[0]))); }
function ponerCam(v, t, quieta = false) {
  const mano = quieta ? 0 : Math.sin(t * 0.9) * 0.003;
  camera.up.set(0, 1, 0);
  camera.position.set(v[0] + mano, v[1] + (quieta ? 0 : Math.sin(t * 0.67) * 0.002), v[2]);
  camera.fov = v[6]; camera.updateProjectionMatrix();
  camera.lookAt(_m.set(v[3], v[4], v[5]));
}
function camPantalla(obj, centroLocal, normalLocal, alto, llena, fov, t, extra = 0) {
  obj.updateMatrixWorld(true);
  const c = obj.localToWorld(centroLocal.clone()), n = normalLocal.clone().transformDirection(obj.matrixWorld);
  const d = alto / llena / (2 * Math.tan((fov * D2R) / 2)) + extra;
  const p = c.clone().add(n.multiplyScalar(d));
  ponerCam([p.x, p.y, p.z, c.x, c.y, c.z, fov], t, true);
  camera.up.copy(V3(0, 1, 0).transformDirection(obj.matrixWorld)); camera.lookAt(c);
  return { c, p, d };
}
const push = (c, k, dfov = 1) => [lerp(c[0], c[3], k), lerp(c[1], c[4], k), lerp(c[2], c[5], k), c[3], c[4], c[5], c[6] - dfov];   // acerca la cámara una fracción k hacia el punto que mira
// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const PJ = {
  raul: mkP(ELENCO.raul), fabian: mkP({ ...ELENCO.fabian, chaleco: { color: C.navy2, botones: C.cr, limpio: true } }), leandro: mkP({ ...ELENCO.leandro, campera: null, camisa: 0x7d838c, cuello: C.cr, cuelloBotones: false }), walter: mkP({ ...ELENCO.walter, corbata: null, camisa: C.navy3, cuello: C.cr, campera: null }), susana: mkP(ELENCO.susana),
  carolina: mkP({ ...ELENCO.carolina, camisa: C.gd, cuello: C.cr }), jimena: mkP({ ...ELENCO.jimena, camisa: 0x8fa9bb }), perez: mkP(ELENCO.perez), graciela: mkP({ ...ELENCO.clienta, sinPatillas: true, puenteChico: true }), hector: mkP({ ...ELENCO.hector, sinPatillas: true, boina: null, camisa: C.cr, cuello: C.cr, chaleco: { color: 0xd9a441, botones: C.navy3, limpio: true } }),
  e1: mkP({ ...ELENCO.empleado, nombre: "Jorge", piel: PIEL.clara, pelo: 0x6a4630, camisa: 0x4a5a40, cuello: 0x4a5a40, mangas: "largas", pantalon: 0x40444c, alto: 1.12 }),
  e2: mkP({ ...ELENCO.mariana, nombre: "Mariana", camisa: 0x6b7a8f, lentes: null, alto: 1.1 }),
  e3: mkP({ ...ELENCO.empleado, nombre: "Luis", piel: PIEL.morena, pelo: 0x2a2220, bigote: 0x2a2220, camisa: C.navy3, cuello: C.navy3, mangas: "largas", pantalon: C.navy2, panza: 1.1, alto: 1.12 }),
};
const { raul, fabian, leandro, walter, susana, carolina, jimena, perez, graciela, hector } = PJ;
susana.ponerCampera(false);
const gracSent = mkP({ ...ELENCO.clienta, sinPatillas: true, puenteChico: true, pollera: null, pantalon: C.navy3 });   // sentada: la pollera atravesaba la silla
const TODOS = [...Object.values(PJ), gracSent];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// la gorrita de Pérez: navy, sin logo (la de parrilla-para-llevar)
{
  const R0 = 0.3, CC0 = R0 * 0.92, gm = mat(C.navy3, 0.75), vm = mat(C.navy2, 0.6), TH_ = Math.PI * 0.35;
  const SX_ = R0 * 1.1, SY = R0 * 1.06, SZ = R0 * 1.07, Y0 = CC0 + 0.012;
  const copa = mesh(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, TH_), gm, 0, Y0, -0.006); copa.scale.set(SX_, SY, SZ); perez.cabeza.add(copa);
  const yb = Y0 + SY * Math.cos(TH_), rx = SX_ * Math.sin(TH_), rz = SZ * Math.sin(TH_);
  const rib = mesh(new THREE.TorusGeometry(1, 0.045, 8, 48), gm, 0, yb + 0.004, -0.006); rib.rotation.x = Math.PI / 2; rib.scale.set(rx, rz, 0.5); perez.cabeza.add(rib);
  const vis = mesh(new THREE.CylinderGeometry(0.235, 0.235, 0.022, 32, 1, false, -Math.PI / 2, Math.PI), vm, 0, yb + 0.004, rz * 0.48); vis.scale.set(1.0, 1, 1.15); vis.rotation.x = 0.26; perez.cabeza.add(vis);
  perez.cabeza.add(mesh(new THREE.SphereGeometry(0.03, 12, 8), gm, 0, Y0 + SY - 0.005, -0.006)); sombras(perez.cabeza);
}
// la pinza de parrillero de Raúl (en la derecha)
const PINZA = new THREE.Group();
{
  const acero = mat(0xc4c8cf, 0.25, { metalness: 0.7 });
  PINZA.add(caja(0.032, 0.11, 0.032, mat(0x6b4a2e, 0.6), 0, 0.02, 0, 0.01));
  for (const s of [-1, 1]) { const b = caja(0.026, 0.3, 0.012, acero, s * 0.02, 0.21, 0, 0.004); b.rotation.z = -s * 0.06; PINZA.add(b); const p = caja(0.03, 0.035, 0.008, acero, s * 0.03, 0.36, 0, 0.003); PINZA.add(p); }
  sombras(PINZA); scene.add(PINZA);
}
const PALMA_G = crearManoAbierta(ELENCO.clienta.piel); scene.add(PALMA_G);      // la mano levantada de Graciela
const PALMA_F = crearManoAbierta(ELENCO.fabian.piel, true); scene.add(PALMA_F);  // Fabián señala / invita a pasar
const PALMA_P = crearManoAbierta(ELENCO.perez.piel, true); scene.add(PALMA_P);   // el saludo de Pérez
// ================= DÓNDE ESTÁ CADA UNO =================
const FAB_1 = { x: -0.98, z: 2.12 };                 // la punta de la mesa, a la izquierda
const RAUL_4 = { x: -0.92, z: 2.1 };                 // el mismo lugar, Raúl con la pinza
const FILA = { graciela: [1.22, -1.45], hector: [2.0, -1.5], e1: [0.8, -2.2], e2: [1.66, -2.3], e3: [2.66, -2.05] };
const FAB_3 = { x: 0.6, z: -0.9 };
const PER_5 = { x: 1.5, z: -2.98 };                  // asomado a la puerta
const PER_2 = { x: -1.05, z: 1.75 };                 // Q2, al lado de su silla
const RAUL_C = { x: -1.3, z: -1.12 };
const NUEVA = { graciela: "leandro", hector: "perez", e1: "walter", e2: "susana", e3: "carolina" };
const CINCO = ["leandro", "walter", "carolina", "susana", "jimena"];
// ================= GLOBOS Y RÓTULOS =================
const ROJO = "#e98a7f", VERDE = "#5ce611";
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
GL.l1 = crearGlobo(["¿Nos dividís", "[la cuenta?]"], 82);
GL.f2 = crearGlobo(["¿En partes", "[iguales?]"], 88);
GL.c3 = crearGlobo(["Yo comí", "[ensalada.]"], 84);
GL.w4 = crearGlobo(["Yo no tomé", "[vino.]"], 90);
GL.f5 = crearGlobo(["¿Quién pidió", "[la provoleta?]"], 84);
GL.s6 = crearGlobo(["Pérez dejó", "[doscientos.]"], 86);
GL.f7 = crearGlobo(["¿Y qué", "[comió?]"], 92);
GL.s8 = crearGlobo(["[Entrecot.]"], 96);
GL.g9 = crearGlobo(["¿Falta [mucho?]"], 84);
GL.f10 = crearGlobo(["[Casi] dos mil."], 88);
GL.r11 = crearGlobo(["¿Y [la provoleta?]"], 84);
GL.s12 = crearGlobo(["Pensamos que", "[invitaba la casa.]"], 80);
GL.r13 = crearGlobo(["[Ahora sí.]"], 108);
G2("p14", ["Perdón…", "¿sobró [vuelto?]"], 88, [1]);
GL.f16 = crearGlobo(["Cada uno marca", "[lo suyo.]"], 82);
G2("w17", ["El vino…", "[lo probé.]"], 90, [1]);
GL.f18 = crearGlobo(["[Pérez.]"], 104);
GL.f19 = crearGlobo(["¿Y esos", "[tenedores?]"], 90);
GL.f20 = crearGlobo(["Nada. [Pasen.]"], 90);
GL.g21 = crearGlobo(["Una [provoleta.]"], 84);
G2("g22", ["Yo.", "[Recién.]"], 104, [1]);
GL.f23 = crearGlobo(["[Gracias.]"], 104);
const ROT_ = {
  faltan: crearRotulo([["La cuenta: $ 9.000", null, 62], ["Faltan $ 1.950", ROJO, 108]], 62),
  fila: crearRotulo([["Se fueron los 5", null, 64], ["que esperaban", null, 64], ["$ 7.500", ROJO, 156]], 58),
  codigo: crearRotulo([["Con el código", null, 64], ["de la mesa", VERDE, 86]], 60),
  vino: crearRotulo([["Leandro, Susana, Walter", null, 50], ["Vino: $ 600 cada uno", VERDE, 68]], 50),
  mozo: crearRotulo([["El mozo ve", null, 60], ["qué falta", VERDE, 84]], 58),
  q4: crearRotulo([["De pedir la cuenta a pagada:", null, 48], ["6 minutos", VERDE, 92]], 50),
};
const TJ_PEREZ = crearTarjeta(790, 270, (x, w, h) => { avatar(x, { fondo: AV.P[0], tinta: "#ffffff", ini: "P" }, 122, h / 2, 82); x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = NV; x.font = F(800, 66); x.fillText("Pérez marcó:", 232, 86); x.font = F(900, 82); x.fillText("Provoleta", 230, 182); x.fillStyle = G_; x.beginPath(); x.arc(w - 72, 180, 42, 0, 7); x.fill(); tilde(x, w - 70, 183, 44, "#0b1220", 12); });
const TJ_PAGO = crearTarjeta(860, 430, (x, w, h) => { x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = NV; x.font = F(800, 66); x.fillText("Entrecot y agua", w / 2, 74); x.font = F(900, 128); x.fillText("$ 1.100", w / 2, 190); x.fillStyle = G_; rr(x, 90, 284, w - 180, 116, 58); x.fillStyle = NV; x.font = F(900, 76); x.fillText("Marcado", w / 2 - 50, 344); tilde(x, w / 2 + 182, 344, 60, "#0b1220", 16); });
const GUIAS = [crearGuia(), crearGuia()];
// ================= CÁMARA =================
let planoActual = "P1";
const CAM_0 = [-0.12, 3.35, 5.6, -0.12, 1.5, 1.2, 55];              // el cuadro 0 (y Q1, Q5): los seis
const CAM_F = [-0.24, 1.66, -0.5, -0.98, 1.56, 2.12, 40];               // Fabián de frente, desde la mesa
const CAM_M = [0.02, 3.2, 4.85, 0.16, 1.16, 0.95, 60];               // la mesa de frente (los cinco y la silla vacía)
const CAM_W = [0.72, 1.62, 1.95, -0.56, 1.34, 0.36, 44];               // Walter
const CAM_I = [0.02, 2.12, 1.14, 0.02, 0.76, 1.02, 40];                  // el cenital de la provoletera
const CAM_S = [-1.02, 2.0, 2.6, 0.24, 1.42, 1.2, 55];                // Susana, la silla vacía y el billete
const CAM_D = [0.05, 1.8, -1.8, -0.1, 1.3, 1.8, 58];               // Fabián y Susana
const CAM_3 = [1.36, 2.7, 2.45, 1.34, 1.24, -1.9, 62];                 // la puerta y la fila
const CAM_3F = [0.95, 1.7, 1.45, 0.55, 1.12, -0.95, 50];               // Fabián haciendo la cuenta
const CAM_3S = [1.55, 1.8, 1.4, 1.6, 1.15, -2.6, 46];                  // la fila que sale
const CAM_4 = [0.5, 2.3, -0.65, -0.62, 1.24, 1.8, 52];                 // Raúl y la provoletera
const CAM_4S = [-1.05, 1.66, 2.65, 0.6, 1.34, 1.2, 40];                  // Susana
const CAM_4R = [-0.35, 1.66, -0.3, -0.92, 1.56, 2.1, 38];                // Raúl, primer plano
const CAM_5 = [1.2, 1.6, -0.4, 1.54, 1.5, -2.98, 44];                  // Pérez en la puerta
const CAM_2 = [0.62, 1.62, 2.95, -0.76, 1.2, 1.32, 46];                 // Pérez paga
const CAM_5G = [-0.75, 1.6, 3.4, 0.48, 1.42, 2.05, 46];                  // Graciela con la mano levantada
const CAM_C = [-1.12, 1.5, 1.5, -1.05, 0.93, -1.12, 47];                // el cierre
const CAM_1C = [0.4, 1.7, -0.15, -0.57, 1.36, 2.05, 50];
const CAM_3P = [0.62, 2.1, -0.55, -0.62, 1.2, 1.8, 52];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, [[0, ...CAM_0], [T.p1f, ...push(CAM_0, 0.06)]]],
  ["P1f", T.p1f, [[T.p1f, ...CAM_F], [T.p1m, ...push(CAM_F, 0.05)]]],
  ["P1m", T.p1m, [[T.p1m, ...CAM_M], [T.p1w, ...push(CAM_M, 0.05)]]],
  ["P1w", T.p1w, [[T.p1w, ...CAM_W], [T.p2, ...push(CAM_W, 0.06)]]],
  ["P2", T.p2, [[T.p2, ...push(CAM_F, -0.12)], [T.p2i, ...push(CAM_F, -0.05)]]],
  ["P2i", T.p2i, [[T.p2i, ...CAM_I], [T.p2t, ...push(CAM_I, 0.07)]]],
  ["P2t", T.p2t, [[T.p2t, ...push(CAM_M, 0.05)], [T.p2s, ...push(CAM_M, 0.08)]]],
  ["P2s", T.p2s, [[T.p2s, ...CAM_S], [T.p2d, ...push(CAM_S, 0.05)]]],
  ["P2d", T.p2d, [[T.p2d, ...CAM_F], [T.p2e, ...push(CAM_F, 0.05)]]],
  ["P2e", T.p2e, [[T.p2e, ...CAM_4S], [T.p3, ...push(CAM_4S, 0.05)]]],
  ["P3", T.p3, [[T.p3, 1.42, 2.7, 2.25, 1.44, 1.32, -1.9, 60], [T.p3f, 1.42, 2.65, 2.12, 1.44, 1.32, -1.9, 60]]],
  ["P3f", T.p3f, [[T.p3f, ...CAM_3F], [T.p3s, ...push(CAM_3F, 0.07)]]],
  ["P3s", T.p3s, [[T.p3s, ...CAM_3S], [T.p4, ...push(CAM_3S, 0.05)]]],
  ["P4", T.p4, [[T.p4, ...CAM_4], [T.p4s, ...push(CAM_4, 0.05)]]],
  ["P4s", T.p4s, [[T.p4s, ...CAM_4S], [T.p4r, ...push(CAM_4S, 0.05)]]],
  ["P4r", T.p4r, [[T.p4r, ...CAM_4R], [T.r13, ...push(CAM_4R, 0.12)], [T.p5, ...push(CAM_4R, 0.13)]], "lin"],
  ["P5", T.p5, [[T.p5, ...CAM_5], [T.p5f, ...push(CAM_5, 0.05)]]],
  ["P5f", T.p5f, [[T.p5f, ...push(CAM_F, 0.05)], [P1, ...push(CAM_F, 0.13)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_M], [T.q1c, ...push(CAM_M, 0.04)]]],
  ["Q1c", T.q1c, [[T.q1c, ...CAM_1C], [T.q1i, ...push(CAM_1C, 0.06)]]],
  ["Q1i", T.q1i, "carolina"],
  ["Q1w", T.q1w, [[T.q1w, ...CAM_W], [T.q2, ...push(CAM_W, 0.05)]]],
  ["Q2", T.q2, [[T.q2, ...CAM_2], [T.q3, ...push(CAM_2, 0.05)]]],
  ["Q3", T.q3, "falta"],
  ["Q3f", T.q3f, [[T.q3f, ...CAM_F], [T.q3t, ...push(CAM_F, 0.05)]]],
  ["Q3t", T.q3t, [[T.q3t, ...push(CAM_M, 0.05)], [T.q3p, ...push(CAM_M, 0.1)]]],
  ["Q3p", T.q3p, [[T.q3p, ...push(CAM_F, 0.05)], [T.q3c, ...push(CAM_F, 0.08)]]],
  ["Q3c", T.q3c, [[T.q3c, ...CAM_3P], [T.q3v, ...push(CAM_3P, 0.06)]]],
  ["Q3v", T.q3v, "entre6"],
  ["Q4", T.q4, "pagado"],
  ["Q4d", T.q4d, [[T.q4d, ...CAM_3], [T.q5, ...push(CAM_3, 0.05)]]],
  ["Q5", T.q5, [[T.q5, ...push(CAM_0, 0.03)], [T.q5f, ...push(CAM_0, 0.06)]]],
  ["Q5f", T.q5f, [[T.q5f, ...CAM_F], [T.q5g, ...push(CAM_F, 0.05)]]],
  ["Q5g", T.q5g, [[T.q5g, ...CAM_5G], [T.q5x, ...push(CAM_5G, 0.06)]]],
  ["Q5x", T.q5x, [[T.q5x, ...push(CAM_F, 0.04)], [T.c, ...push(CAM_F, 0.1)]]],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.012)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
