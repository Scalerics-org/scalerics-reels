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
// LOS PERSONAJES. El frente es crema: nadie va de crema en la vereda
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const PJ = {
  raul: mkP(ELENCO.raul), fabian: mkP({ ...ELENCO.fabian, chaleco: { color: 0x2c3f62, botones: C.cr, limpio: true } }),
  walter: mkP({ ...ELENCO.walter, corbata: null, camisa: 0x4f78a8, cuello: 0xdfe6ee, campera: null }), susana: mkP({ ...ELENCO.susana, camisa: 0x7f9a6c }),
  graciela: mkP({ ...ELENCO.clienta, camisa: 0x8a6aa0, labios: 0xa8484f }), hector: mkP({ ...ELENCO.hector, chaleco: { ...ELENCO.hector.chaleco, limpio: true } }), leandro: mkP({ ...ELENCO.leandro, campera: null, chaleco: { color: 0x7d838c, botones: 0x5a606a, limpio: true } }), sabri: mkP(ELENCO.sabri), perez: mkP({ ...ELENCO.perez, mangas: "largas" }),
};
const { raul, fabian, walter, susana, graciela, hector, leandro, sabri, perez } = PJ;
susana.ponerCampera(false);
const TODOS = Object.values(PJ);
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// (r1) el saco de Leandro: la cáscara sin costuras del chaleco y las mangas del mismo gris (la campera del módulo se rompía en el cuello)
{ const g = mat(0x7d838c, 0.8); for (const b of leandro.brazos) for (const m of [b.bola, b.sup1, b.codo, b.ante]) m.material = g; }
const CASCO = crearCasco(0x365f28); sabri.cabeza.add(CASCO); CASCO.position.set(0, 0.306, -0.01);
// el repasador al hombro de Raúl (Q5)
const REPAS = new THREE.Group(); raul.cuerpo.add(REPAS);
{ const C_ = new THREE.CatmullRomCurve3([[0.245, 0.1], [0.235, 0.24], [0.19, 0.38], [0.1, 0.49], [0, 0.522], [-0.1, 0.49], [-0.19, 0.38], [-0.22, 0.2]].map(([z, y]) => V3(0, y, z))), cinta = (a, b, x0, x1, g, m) => { // una tela doblada sobre el hombro: el perfil sigue la curva, extruido en x
    const n = 28, af = [], ad = []; for (let i = 0; i <= n; i++) { const u = lerp(a, b, i / n), q = C_.getPoint(u), d = C_.getTangent(u); af.push([-q.z - d.y * g, q.y + d.z * g * -1]); ad.push([-q.z + d.y * g, q.y + d.z * g]); }
    const sh = new THREE.Shape(); [...af, ...ad.reverse()].forEach(([X, Y], i) => (i ? sh.lineTo(X, Y) : sh.moveTo(X, Y))); const e = new THREE.ExtrudeGeometry(sh, { depth: x1 - x0, bevelEnabled: false, curveSegments: 4 }); e.rotateY(Math.PI / 2); e.translate(x0, 0, 0); const o = mesh(e, m); REPAS.add(o); };
  cinta(0, 1, 0.1, 0.225, 0.009, mat(0xf3f1e8, 0.95)); cinta(0.06, 0.1, 0.098, 0.227, 0.0115, mat(C.gd, 0.9)); cinta(0.13, 0.15, 0.098, 0.227, 0.0115, mat(C.gd, 0.9)); sombras(REPAS); }
// ================= DÓNDE ESTÁ CADA UNO =================
// la vereda (encuadre madre): atrás Fabián en el escalón, Graciela y Héctor; adelante Walter, Susana y Leandro. Dos filas: ninguna cara tapa a otra
const SL = { fabian: [-0.34, 0.12], graciela: [0.46, 0.62], hector: [1.12, 0.56], walter: [-0.62, 2.75], susana: [0.1, 2.8], leandro: [0.84, 2.7] };
const PX = (k) => ({ x: XC + SL[k][0], z: SL[k][1] });
// al lado de la puerta (P6, P7, Q4): Walter y Susana delante de la vidriera; Fabián o Sabri a la derecha
const S7 = { walter: { x: XC - 1.58, z: 1.5 }, susana: { x: XC - 0.9, z: 1.55 }, fabian: { x: XC - 0.16, z: 0.7 }, sabri: { x: XC - 0.1, z: 1.78 } };
const RAUL_G = { x: -1.06, z: -2.6 }, FAB_C = { x: -0.36, z: -2.6 }, RAUL_5 = { x: 0, z: 0.3 }, RAUL_C = { x: -0.95, z: -1.12 };
// ================= GLOBOS Y RÓTULOS =================
const ROJO = "#e98a7f", VERDE = "#5ce611";
const GL = {
  falta: crearGlobo(["¿Cuánto [falta?]"], 84), diez: crearGlobo(["[Diez] minutos."], 84), faltaG: crearGlobo(["¿Cuánto [falta?]"], 84),
  cinco: crearGlobo(["Somos cinco."], 64), w4: crearGlobo(["¿Los [mismos]", "diez?"], 84), f5: crearGlobo(["Estos", "son [nuevos.]"], 124),
  f6a: crearGlobo(["Raúl,"], 100), f6: crearGlobo(["Raúl, ¿cuánto", "[les digo?]"], 92), cafe: crearGlobo(["Otro", "[cafecito.]"], 110), r7: crearGlobo(["[Diez]", "minutos."], 118),
  muzza: crearGlobo(["Una [muzza.]"], 84), sa8: crearGlobo(["¿Pizza para", "[Walter?]"], 84), w9: crearGlobo(["[¡Acá!]"], 104), f10: crearGlobo(["[¡Mesa]", "para dos!"], 96),
  f11: crearGlobo(["¿Cuánto demoró", "[la pizza?]"], 92), w12: crearGlobo(["[Diez] minutos."], 112),
  f14: crearGlobo(["[Anotate] acá."], 88), w15: crearGlobo(["¿Tres [minutos?]"], 84), f16: crearGlobo(["Tres [mesas.]"], 92), r17: crearGlobo(["Se fueron", "[todos.]"], 92), f18: crearGlobo(["[Están]", "todos."], 92),
  w19: crearGlobo(["¡Somos", "[nosotros!]"], 104), r20a: crearGlobo(["Walter,"], 88), r20: crearGlobo(["Walter,", "¿cuánto [falta?]"], 88), w21: crearGlobo(["[Diez]", "minutos."], 92), r22: crearGlobo(["¿Los [mismos]", "diez?"], 112), w23: crearGlobo(["Estos", "son [nuevos.]"], 124),
};
const ROT_ = {
  plata: crearRotulo([["3 grupos sin sentarse", null, 70], ["$ 13.500", ROJO, 190], ["9 personas × $ 1.500", null, 66]], 60),
  ve: crearRotulo([["Sabe cuántas mesas", VERDE, 78], ["le faltan", null, 78]], 60), esp: crearRotulo([["La misma espera.", null, 76], ["$ 13.500", VERDE, 170], ["que no se fueron", VERDE, 76]], 60),
};
// el aviso (Q3): la tarjeta al lado del celular
const AVISO = crearTarjeta(860, 470, (x, w, h) => { x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 112); x.fillStyle = "#5ce611"; x.font = F(900, 60); x.fillText("Parrilla Raúl", 40, 60); x.fillStyle = "#0b1220"; x.textAlign = "center"; ajustar(x, "Tu mesa está lista", 900, 92, w - 60); x.fillText("Tu mesa está lista", w / 2, 208); x.fillStyle = "#5ce611"; rr(x, 40, 300, 330, 130, 36); x.fillStyle = "#d9d7c9"; rr(x, 400, 300, 420, 130, 36); x.fillStyle = "#0b1220"; x.font = F(900, 72); x.fillText("Voy", 205, 370); x.font = F(800, 62); x.fillText("Ya no voy", 610, 370); });
// ================= CÁMARA =================
let planoActual = "P1";
const W_ = (c) => [c[0] + XC, c[1], c[2], c[3] + XC, c[4], c[5], c[6]];
const CAM_V = W_([0.12, 3.75, 9.3, 0.12, 1.72, 1.0, 34]);                 // EL ENCUADRE MADRE: P1 = P2 = P3 = P5 = Q1 = Q2, quieto
const CAM_3F = W_([-0.3, 2.0, 3.9, -0.34, 1.84, 0.1, 34]);                 // P3f: medio de Fabián
const CAM_7 = W_([-0.86, 2.05, 7.7, -0.86, 1.27, 1.0, 39]);                    // P6, P7, P7g, Q4
const CAM_7F = W_([-0.5, 1.95, 3.6, -0.16, 1.46, 0.7, 38]), CAM_7W = W_([-1.12, 1.75, 5.5, -1.24, 1.36, 1.5, 44]);
const CAM_1B = W_([-0.28, 3.0, 8.2, -0.28, 1.5, 1.8, 30]);
const CAM_B = [BANCO.x - 0.14, 1.6, BANCO.z + 6.1, BANCO.x - 0.14, 1.28, BANCO.z, 35];
const CAM_2D = [-0.76, 1.98, 0.42, -0.76, 1.26, -2.4, 50], CAM_R = [-0.82, 1.78, -0.2, -1.1, 1.42, -2.42, 45];
const CAM_Z = [-0.3, 1.85, 3.95, 0.4, 1.4, 1.2, 40];                      // P4z y Q5w: el mismo lugar, el mismo pocillo
const CAM_5 = [0, 2.5, 6.3, 0, 1.36, 0.8, 37], CAM_5R = [0.03, 1.75, 2.75, 0, 1.45, 0.1, 40];
const CAM_C = [-0.95, 1.45, 1.02, -0.95, 1.08, -1.12, 44];
const PLANOS = [   // [nombre, desde, claves de cámara | nombre del inserto]
  ["P1", 0, [[0, ...CAM_V]]], ["P2", T.p2, [[T.p2, ...CAM_V]]], ["P3", T.p3, [[T.p3, ...CAM_V]]],
  ["P3f", T.p3f, [[T.p3f, ...CAM_3F], [T.p4, ...push(CAM_3F, 0.05)]]],
  ["P4", T.p4, [[T.p4, ...CAM_2D], [T.p4z, ...push(CAM_2D, 0.05)]]],
  ["P4z", T.p4z, [[T.p4z, ...CAM_Z], [T.p4r, ...push(CAM_Z, 0.04)]]],
  ["P4r", T.p4r, [[T.p4r, ...CAM_R], [T.p5, ...push(CAM_R, 0.05)]]],
  ["P5", T.p5, [[T.p5, ...CAM_V]]],
  ["P6", T.p6, [[T.p6, ...CAM_7], [T.p7, ...push(CAM_7, 0.02)]]],
  ["P7", T.p7, [[T.p7, ...CAM_7], [T.p7f, ...push(CAM_7, 0.02)]]],
  ["P7f", T.p7f, [[T.p7f, ...CAM_7F], [T.p7w, ...push(CAM_7F, 0.05)]]],
  ["P7w", T.p7w, [[T.p7w, ...CAM_7W], [T.p7g, ...push(CAM_7W, 0.05)]]],
  ["P7g", T.p7g, [[T.p7g, ...CAM_7], [P1, ...push(CAM_7, 0.03)]]],
  ["Q1", T.q1, [[T.q1, ...CAM_V]]],
  ["Q1i", T.q1i, "celular"],
  ["Q1b", T.q1b, [[T.q1b, ...CAM_1B], [T.q2, ...push(CAM_1B, 0.03)]]],
  ["Q2", T.q2, [[T.q2, ...CAM_V]]],
  ["Q2i", T.q2i, "tablet"], ["Q3i", T.q3i, "tablet"],
  ["Q3b", T.q3b, [[T.q3b, ...CAM_B], [T.q4, ...push(CAM_B, 0.03)]]],
  ["Q4", T.q4, [[T.q4, ...CAM_7], [T.q5, ...push(CAM_7, 0.03)]]],
  ["Q5", T.q5, [[T.q5, ...CAM_5], [T.q5r, ...push(CAM_5, 0.03)]]],
  ["Q5r", T.q5r, [[T.q5r, ...CAM_5R], [T.q5w, ...push(CAM_5R, 0.05)]]],
  ["Q5w", T.q5w, [[T.q5w, ...CAM_Z], [T.c, ...push(CAM_Z, 0.06)]]],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.012)]]],
];
const MADRE = new Set(["P1", "P2", "P3", "P5", "Q1", "Q2"]), EN_CALLE = new Set([...MADRE, "P3f", "P6", "P7", "P7f", "P7w", "P7g", "Q1b", "Q3b", "Q4"]);
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
