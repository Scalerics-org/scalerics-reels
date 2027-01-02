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
const PLAYA = 0x3a5f96;
const PJ = {
  raul: mkP({ ...ELENCO.raul, camisa: 0x3a5482, cuello: 0x3a5482, cuelloBotones: false, delantalBorde: 0x2c4268 }), fabian: mkP({ ...ELENCO.fabian, chaleco: { color: 0x34507f, botones: C.cr, limpio: true } }),
  walter: mkP({ ...ELENCO.walter, corbata: null, camisa: 0x8fa9bb, cuello: 0xb9cbd8, campera: null }),
  raulP: mkP({ ...ELENCO.raul, nombre: "RaúlP", camisa: PLAYA, cuello: 0xefeee5, cuelloBotones: false, delantal: null, delantalBorde: null }),
};
const { raul, fabian, walter, raulP } = PJ;
const TODOS = Object.values(PJ);
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// ---- la camisa de playa: hojas crema grandes sobre navy claro; los lentes de sol en la cabeza y el sombrero de paja colgado a la espalda ----
{
  const hoja = (x, X, Y, r, k, col) => { x.save(); x.translate(X, Y); x.rotate(r); x.scale(k, k); x.fillStyle = col; for (let i = -3; i <= 3; i++) { x.save(); x.rotate(i * 0.36); x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(-13, -34, -10, -74, 0, -100 + Math.abs(i) * 9); x.bezierCurveTo(10, -74, 13, -34, 0, 0); x.fill(); x.restore(); } x.strokeStyle = col; x.lineWidth = 8; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(6, 22, 0, 44); x.stroke(); x.restore(); };
  const t = (n, k) => { const q = lienzo(512, 512, (x, w) => { x.fillStyle = "#3a5f96"; x.fillRect(0, 0, w, w); for (const [X, Y, r, s, c] of [[120, 190, -0.5, 1.15, "#efeee5"], [380, 150, 0.6, 1.0, "#efeee5"], [250, 420, 0.1, 1.2, "#efeee5"], [470, 420, -0.9, 0.8, "#a9c48e"], [30, 440, 0.9, 0.8, "#a9c48e"], [250, 120, 2.6, 0.6, "#a9c48e"]]) for (const d of [-512, 0, 512]) for (const e of [-512, 0, 512]) hoja(x, X + d, Y + e, r, s, c); }); q.wrapS = q.wrapT = THREE.RepeatWrapping; q.repeat.set(n, k); return new THREE.MeshStandardMaterial({ map: q, roughness: 0.75 }); };
  const torso = t(3, 1.3), manga = t(1, 1);
  raulP.cuerpo.traverse((o) => { if (o.isMesh && o.material.color && o.material.color.getHex() === PLAYA) o.material = o.geometry.type === "LatheGeometry" ? torso : manga; });
}
function crearLentesSol(per) {
  const piv = new THREE.Group(), g = new THREE.Group(), v = new THREE.MeshStandardMaterial({ color: 0x0d1320, roughness: 0.12, metalness: 0.45, envMapIntensity: 1.6 }), m = mat(0xf2b13a, 0.4); piv.position.y = 0.276; g.position.y = -0.276; piv.add(g);
  for (const s of [-1, 1]) { const k = 1.12, a = s * 0.34, l = new THREE.Group(); l.position.set(0.3 * k * Math.sin(a), 0.276 + 0.291 * k * 0.06, 0.285 * k * Math.cos(a)); l.rotation.y = a * 0.85; g.add(l); const d = mesh(new THREE.SphereGeometry(1, 28, 16), v); d.scale.set(0.1, 0.092, 0.03); l.add(d); const t = mesh(new THREE.TorusGeometry(0.1, 0.014, 10, 34), m); t.scale.y = 0.92; l.add(t); const b = mesh(new THREE.CircleGeometry(0.017, 14), new THREE.MeshBasicMaterial({ color: 0xdfe8f2 }), -0.03, 0.03, 0.021); b.scale.set(1.6, 0.7, 1); b.rotation.z = 0.7; l.add(b); const p = caja(0.014, 0.018, 0.24, m, s * 0.082, 0.01, -0.12, 0.005); p.rotation.y = -s * 0.24; l.add(p); }
  g.add(caja(0.06, 0.018, 0.018, m, 0, 0.31, 0.328, 0.006)); per.cabeza.add(piv); return piv;
}
const LENTES = crearLentesSol(raulP);
const LENTES_ARRIBA = -0.86;
const pajaT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#dcc897"; x.fillRect(0, 0, w, h); x.strokeStyle = "#c6ae78"; x.lineWidth = 6; for (let i = -h; i < w; i += 22) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + h, h); x.stroke(); } x.strokeStyle = "#e8d9b0"; x.lineWidth = 4; for (let i = 0; i < w + h; i += 22) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i - h, h); x.stroke(); } });
pajaT.wrapS = pajaT.wrapT = THREE.RepeatWrapping; pajaT.repeat.set(3, 1); const PAJA = new THREE.MeshStandardMaterial({ map: pajaT, roughness: 0.9 });
const SOMB = new THREE.Group(); { const g = SOMB; g.add(mesh(new THREE.CylinderGeometry(0.27, 0.315, 0.2, 32), PAJA, 0, 0.1, 0)); const c = mesh(new THREE.SphereGeometry(0.27, 28, 8, 0, Math.PI * 2, 0, Math.PI / 2), PAJA, 0, 0.2, 0); c.scale.set(1, 0.28, 1); g.add(c); g.add(mesh(new THREE.CylinderGeometry(0.316, 0.324, 0.06, 32), M.navy3, 0, 0.035, 0)); g.add(mesh(new THREE.CylinderGeometry(0.47, 0.49, 0.018, 40), PAJA, 0, 0, 0)); const b = mesh(new THREE.TorusGeometry(0.48, 0.012, 6, 48), mat(0xc6ae78, 0.9)); b.rotation.x = Math.PI / 2; g.add(b); sombras(g); raulP.cuerpo.add(g); g.scale.setScalar(0.82); g.position.set(0.06, 0.4, -0.25); g.rotation.set(-Math.PI / 2 - 0.3, 0.25, 0, "YXZ"); const co = mesh(new THREE.TorusGeometry(0.135, 0.009, 8, 36), mat(0x6b4a2e, 0.7), 0, 0.475, -0.005); co.rotation.x = Math.PI / 2 - 0.3; raulP.cuerpo.add(co); }
// ================= DÓNDE ESTÁ CADA UNO =================
const FK = { x: KX - 0.4, z: -0.52 }, RK = { x: KX + 0.45, z: -0.52 };
const BOCA_BOL = () => BOL.position.y + BH;
// ================= GLOBOS Y RÓTULOS =================
const ROJO = "#e98a7f", VERDE = "#5ce611";
const g_ = (l, px) => crearGlobo(l, px);
const GL = {
  f1: g_(["¿Cuánto [orégano] lleva?"], 66), r2: g_(["[Lo que pida.]"], 92), f3: g_(["[No pide nada.]"], 112), f4: g_(["¿Y el [ajo?]"], 92), r5: g_(["Ahí te", "[avisa.]"], 92), f6: g_(["¿Ajo?"], 84),
  w7: g_(["Este [no es.]"], 92), f8: g_(["¿Qué le", "[falta?]"], 88), w9: g_(["[Raúl.]"], 150), f10: g_(["¿No estabas", "[libre?]"], 84), r11: g_(["[Estaba.]"], 124),
  f12: g_(["¿Y este cuánto", "[te cuesta?]"], 80), r2b: g_(["[Lo que pida.]"], 92), r13: g_(["El [carnicero,]", "Fabián."], 92),
  f1b: g_(["¿Cuánto", "[orégano] lleva?"], 82), r2c: g_(["[Lo que pida.]"], 92), f15: g_(["Pide", "[doce gramos.]"], 92), r16: g_(["¿Viste que", "[pedía?]"], 96),
  w17: g_(["Este [sí es.]"], 96), w18: g_(["¡Vino [Raúl!]"], 100), f19: g_(["Está [libre.]"], 96), f12b: g_(["¿Y este cuánto", "[te cuesta?]"], 80), r20: g_(["Cuatrocientos", "[diez.]"], 92),
  f10b: g_(["¿No estabas", "[libre?]"], 84), r21: g_(["[Pasaba.]"], 110), r22: g_(["¿Qué te [pide?]"], 88), f23: g_(["[Que te vayas.]"], 114), r24: g_(["[Tiene razón.]"], 114),
};
const ROT_ = {
  sube: crearRotulo([["La carne: + $ 42 por plato", ROJO, 62], ["Tu carta, igual", null, 74]], 60, 930),
  plata: crearRotulo([["La carne: + $ 42 por plato", ROJO, 62], ["Tu carta, igual", null, 74], ["$ 12.600", ROJO, 190], ["menos por mes, en 300 platos", null, 56]], 60, 930),
  mano: crearRotulo([["Fabián la anota:", null, 66], ["12 g ✓", VERDE, 88]], 60), igual: crearRotulo([["La misma receta,", null, 72], ["la haga quien la haga", VERDE, 78]], 60),
};
// ================= CÁMARA =================
let planoActual = "P1";
const CAM_B = [KX + 0.02, 2.1, 3.3, KX + 0.02, 1.27, -0.1, 40];                     // EL ENCUADRE MADRE (P1, P2, P4, Q1, Q2, Q4)
const CAM_B3 = [KX + 0.06, 2.1, 3.42, KX + 0.06, 1.27, -0.1, 40];      // Q4: los dos escuchando
const CAM_P = [KX - 0.04, 2.12, 3.4, KX - 0.04, 1.24, -0.1, 40], CAM_PP = [KX - 0.04, 2.0, 3.4, KX - 0.04, 0.9, -0.1, 40];      // corrido al plato (P5, Q3)
const CAM_PR = [KX + 0.16, 1.9, 2.7, KX + 0.25, 1.32, -0.3, 40];       // medio de Raúl (P5r)
const CAM_V = [KX + 0.03, 2.05, 3.04, KX + 0.03, 1.25, -0.05, 40];     // el visor y Fabián (Q1)
const CAM_W = [-0.12, 1.9, 3.95, -0.12, 1.27, 0.6, 40], CAM_W2 = [-0.12, 1.75, 3.95, -0.12, 0.98, 0.6, 40];                 // la mesa de Walter
const CAM_WC = [0.13, 1.62, 2.95, 0.13, 1.36, 0.5, 40];                // medio de Walter
const CAM_C = [KX + 0.1, 1.6, 2.9, KX + 0.1, 0.71, -0.2, 40];          // el cierre
const PLANOS = [
  ["P1", 0, [[0, ...CAM_B], [T.baja, ...push(CAM_B, 0.02)], [T.p2b, ...push(CAM_B, 0.05)]]],
  ["P2b", T.p2b, [[T.p2b, ...push(CAM_B, 0.02)], [T.p3, ...push(CAM_B, 0.045)]]],
  ["P3", T.p3, [[T.p3, ...CAM_W], [T.p3w, ...push(CAM_W, 0.04)]]],
  ["P3w", T.p3w, [[T.p3w, ...CAM_WC], [T.p3r, ...push(CAM_WC, 0.05)]]],
  ["P3r", T.p3r, [[T.p3r, ...push(CAM_W, 0.04)], [T.p4, ...push(CAM_W, 0.06)]]],
  ["P4", T.p4, [[T.p4, ...CAM_B], [T.p5, ...push(CAM_B, 0.04)]]],
  ["P5", T.p5, [[T.p5, ...CAM_P], [T.p5r, ...push(CAM_P, 0.05)]]],
  ["P5r", T.p5r, [[T.p5r, ...CAM_PR], [T.rot1, ...push(CAM_PR, 0.05)]]],
  ["P5p", T.rot1, [[T.rot1, ...CAM_PP], [P1, ...push(CAM_PP, 0.04)]]],
  ["Q1", P2, [[P2, ...CAM_B], [T.echa, ...push(CAM_B, 0.01)], [T.g12 - 0.1, ...CAM_V], [T.f15 + LEN.f15 - 0.1, ...push(CAM_V, 0.02)], [T.r16 + 0.12, ...push(CAM_B, 0.01)], [T.mano, ...push(CAM_B, 0.03)]]],
  ["Q1n", T.mano, "anota"],
  ["Q2", T.q2, [[T.q2, ...CAM_B], [T.q2i, ...push(CAM_B, 0.03)]]],
  ["Q2i", T.q2i, "receta"],
  ["Q2w", T.q2w, [[T.q2w, ...CAM_W], [T.igual - 0.2, ...push(CAM_W, 0.03)], [T.igual + 0.25, ...push(CAM_W2, 0.03)], [T.q3, ...push(CAM_W2, 0.05)]]],
  ["Q3", T.q3, [[T.q3, ...CAM_P], [T.q3i, ...push(CAM_P, 0.03)]]],
  ["Q3i", T.q3i, "costo"],
  ["Q3r", T.q3r, [[T.q3r, ...CAM_P], [T.q4, ...push(CAM_P, 0.03)]]],
  ["Q4", T.q4, [[T.q4, ...CAM_B], [T.baja4, ...push(CAM_B, 0.02)], [T.baja5 - 0.15, ...push(CAM_B, 0.045)], [T.baja5 + 0.4, ...CAM_B3], [T.c, ...push(CAM_B3, 0.01)]]],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.03)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
