// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
// (r1) las burbujas de los golpes CRECEN: una tarjeta por cada "tac" que se suma (sin renglones vacíos). base: lo que hay antes del primero
const TACG = {};
function globoTac(k, l1, pal, px) { TACG[k] = []; for (let n = 0; n <= pal.length; n++) { const t = pal.slice(0, n).join(" "); const L = [l1, t].filter(Boolean); if (!L.length) { TACG[k].push(null); continue; } const g = crearGlobo(L, px); GL[k + "_" + n] = g; TACG[k].push(g); } }
globoTac("w1", "Óscar, hace", ["tac,", "tac,", "tac."], 74);
globoTac("o2", null, ["¿Toc,", "toc?"], 112);
globoTac("w3", "No.", ["Tac,", "tac,", "tac."], 92);
globoTac("w4", null, ["tac,", "tac,", "tac."], 104);
GL.o5 = crearGlobo(["[¡Ahí!]"], 150);
G2("w6", ["No.", "Ese [fui yo.]"], 96, [1]); GL.w6a = crearGlobo(["No."], 112);
GL.o7 = crearGlobo(["Traelo cuando", "[lo haga.]"], 84);
GL.w8 = crearGlobo(["[¡Ahí está!]"], 108);
G2("w9", ["¡Óscar!", "[¡Escuchá!]"], 104, [1]);
GL.w10 = crearGlobo(["Con vos", "[se porta bien.]"], 88);
G2("g12", ["Vos manejá.", "[Yo grabo.]"], 88, [1]);
GL.w13 = crearGlobo(["¡Ese", "[no fui yo!]"], 100);
G2("o14", ["No.", "Fue [el termo.]"], 100, [1]); GL.o14a = crearGlobo(["No."], 116);
GL.m15 = crearGlobo(["¿Otro termo,", "[jefe?]"], 84);
GL.o16 = crearGlobo(["Suena a", "[homocinética.]"], 86);
GL.o16b = crearGlobo(["[Al elevador.]"], 96);
const ROT_ = {
  plata: crearRotulo([["4 veces: 4 h 30 de taller", null, 58], ["$ 7.200 sin cobrar", ROJO, 92]], 50),
  q2: crearRotulo([["Llegó antes que el auto", VERDE, 74]], 70),
  q4: crearRotulo([["El taller ya sabe", null, 74], ["qué buscar", VERDE, 84]], 70),
  q5: crearRotulo([["1 visita · 10 minutos", VERDE, 76]], 72),
};
// el TAC gigante: letras verdes con borde navy, una por golpe
function crearSprite(s, px, fill = "#5ce611") {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(900, px); const w = Math.ceil(med.measureText(s).width + px * 0.5), h = Math.ceil(px * 1.35);
  const tex = lienzo(w, h, (x) => { x.clearRect(0, 0, w, h); x.font = F(900, px); x.textAlign = "center"; x.textBaseline = "middle"; x.lineJoin = "round"; x.fillStyle = "#0b1220"; x.strokeStyle = "#0b1220"; x.lineWidth = px * 0.2; x.strokeText(s, w / 2 + px * 0.03, h / 2 + px * 0.09); x.strokeText(s, w / 2, h / 2 + px * 0.03); x.fillStyle = fill; x.fillText(s, w / 2, h / 2 + px * 0.03); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthTest: false, toneMapped: false })); m.layers.set(1); camera.add(m); m.visible = false; return m;
}
const TACS = [0, 1, 2].map(() => crearSprite("TAC", 250));
const CLACS = [0, 1, 2].map(() => crearSprite("CLAC", 250, "#efeee5"));
// el golpe contra la puerta: rayitas crema que salen del contacto
const IMPACTO = (() => { const w = 420, tex = lienzo(w, w, (x) => { x.clearRect(0, 0, w, w); x.translate(w / 2, w / 2); x.lineCap = "round"; for (const [c, l] of [["#0b1220", 34], ["#efeee5", 18]]) { x.strokeStyle = c; x.lineWidth = l; for (const a of [-2.75, -2.2, -1.57, -0.95, -0.4]) { x.beginPath(); x.moveTo(Math.cos(a) * 92, Math.sin(a) * 92); x.lineTo(Math.cos(a) * 170, Math.sin(a) * 170); x.stroke(); } } }); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthTest: false, toneMapped: false })); m.layers.set(1); camera.add(m); m.visible = false; return m; })();
function ponerSprite(m, cx, cy, s, rot = 0, orden = 60) { m.visible = s > 0.02; if (!m.visible) return; const k = halfK(); m.position.set((cx - 540) * k, (960 - cy) * k, -1); m.scale.setScalar(k * s); m.rotation.z = rot; m.renderOrder = orden; }
const GUIAS = [crearGuia()];
// ================= CÁMARAS =================
let planoActual = "P1";
const CAM_0 = [0.26, 1.62, 3.95, 0.17, 1.45, -0.2, 45];          // el cuadro 0 (P1, P4b-d, Q3)
const CAM_1O = [0.15, 1.5, 2.15, -0.66, 1.5, -0.3, 41];
const CAM_1W = [0.2, 1.5, 3.5, 0.5, 1.4, 0.5, 44];
const CAM_2 = [CX, 1.42, 3.75, CX, 1.47, 0, 47];               // la cabina, de frente
const CAM_2OC = [CX + 0.34, 1.5, 2.1, CX + 0.52, 1.56, 0, 43];
const CAM_2W = [CX - 0.25, 1.45, 2.25, CX - 0.52, 1.36, 0, 43];
const CAM_3 = [0.72, 1.55, -2.35, 0.8, 1.4, -6.0, 48];
const CAM_3B = [AX - 0.78, 1.55, 1.72, AX + 0.02, 0.7, 0.0, 48];
const CAM_3C = [EX + 2.4, 4.6, 7.6, EX - 1.5, 1.0, -1.6, 42];
const CAM_4 = [0.35, 1.55, 3.6, 1.05, 1.42, 0.0, 42];
const CAM_4E2 = [0.3, 1.55, 2.85, 0.96, 1.52, -0.3, 49];
const CAM_4F = [0.0, 1.52, 2.75, -0.36, 1.45, 0.42, 42];
const CAM_2O = [-0.24, 1.5, 3.5, -0.24, 1.34, 0.3, 43];
const CAM_3T = [0.02, 1.55, 4.45, -0.03, 1.4, 0, 49];
const CAM_3W = [0.9, 1.45, 3.1, 0.74, 1.32, 0.5, 42];
const CAM_4Q = [0.0, 1.45, 3.1, 0.06, 1.3, 0.2, 48];
const CAM_4O = [0.1, 1.5, 2.6, -0.28, 1.46, 0.1, 43];
const CAM_4E = [-1.0, 1.6, 2.4, -2.35, 1.62, -2.4, 52];
const CAM_C = [-0.45, 1.5, 3.05, -1.0, 1.0, 0.2, 50];
const OSC_1F = { x: -0.4, z: 0.42 }, WAL_4E = { x: 1.12, z: -0.22 }, PAT_AUTO = V3(0.6, 0.965, -0.42);
const WAL_T = { x: 0.58, z: 0.42 }, OSC_T = { x: -0.14, z: 0.3 }, MAX_T = { x: -0.7, z: 0.12 }, TERMO_T = V3(0.95, 0.8, 0.8);
const CAR_2O = { x: -0.58, z: 0.8, g: 0.14 }, OSC_2 = { x: 0.02, z: 0.2 }, MAX_4 = { x: 0.34, z: 0.35 }, CAR_4 = { x: -0.24, z: 0.95, g: 0.1 }, OSC_E = { x: -1.55, z: -1.75 }, OSC_C = { x: -0.95, z: 0.5 }, CAR_C = { x: -0.5, z: -0.05, g: 0.0 };
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_0, T.p1o, 0.0)],
  ["P1o", T.p1o, fijo(T.p1o, CAM_1O, T.p1w)],
  ["P1w", T.p1w, fijo(T.p1w, CAM_1W, T.p1p, 0.06)],
  ["P1p", T.p1p, "papel"],
  ["P2", T.p2, fijo(T.p2, CAM_2, T.p2o, 0.06)],
  ["P2o", T.p2o, fijo(T.p2o, CAM_2OC, T.p2w, 0.08)],
  ["P2w", T.p2w, fijo(T.p2w, CAM_2W, T.p3, 0.07)],
  ["P3", T.p3, fijo(T.p3, CAM_3, T.p3b)],
  ["P3b", T.p3b, "asiento"],
  ["P3c", T.p3c, fijo(T.p3c, CAM_3C, T.p3i, 0.05)],
  ["P3i", T.p3i, "asiento"],
  ["P3w", T.p3w, fijo(T.p3w, CAM_2OC, T.p4, 0.06)],
  ["P4", T.p4, fijo(T.p4, CAM_4, T.p4b)],
  ["P4b", T.p4b, fijo(0, CAM_0, 1, 0.0)],
  ["P4c", T.p4c, fijo(0, CAM_0, 1, 0.0)],
  ["P4d", T.p4d, fijo(0, CAM_0, 1, 0.0)],
  ["P4e", T.p4e, fijo(T.p4e, CAM_4E2, T.p4f)],
  ["P4f", T.p4f, fijo(T.p4f, CAM_4F, P1, 0.08)],
  // ---- parte 2 ----
  ["Q1", T.q1, fijo(T.q1, CAM_2, T.q1c, 0.05)],
  ["Q1c", T.q1c, "cel"],
  ["Q2", T.q2, "tablet"],
  ["Q2o", T.q2o, fijo(T.q2o, CAM_2O, T.q3, 0.05)],
  ["Q3", T.q3, fijo(T.q3, CAM_0, T.q3i, 0.0)],
  ["Q3i", T.q3i, "tablet"],
  ["Q3t", T.q3t, fijo(T.q3t, CAM_3T, T.q3w, 0.05)],
  ["Q3w", T.q3w, fijo(T.q3w, CAM_3W, T.q4, 0.06)],
  ["Q4", T.q4, fijo(T.q4, CAM_4Q, T.q4o)],
  ["Q4o", T.q4o, fijo(T.q4o, CAM_4O, T.q4e, 0.08)],
  ["Q4e", T.q4e, fijo(T.q4e, CAM_4E, T.q4p, 0.04)],
  ["Q4p", T.q4p, "tablet"],
  ["Q5", T.q5, "asiento"],
  ["Q5c", T.q5c, fijo(T.q5c, CAM_3C, T.c, 0.05)],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.04)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
