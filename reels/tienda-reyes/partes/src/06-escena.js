
// ================= GLOBOS Y RÓTULOS =================
const LILA = "#ef9a8f";
const GL = {
  me1: crearGlobo(["Buenas. ¿Llega", "para [Reyes?]"], 80), pa2: crearGlobo(["¿A qué", "[departamento?]"], 84), me3: crearGlobo(["A [los 19.]"], 104), pa4: crearGlobo(["Te averiguo."], 96),
  mi5: crearGlobo(["Pao, ¿llega", "a [Salto?]"], 84), pa4b: crearGlobo(["Te averiguo."], 96), esc: crearGlobo(["escribiendo…"], 80, { cab: { cv: AVATAR.paola, nombre: "Casa Pao" } }),
  pa6: crearGlobo(["¡Averigüé! A Rivera", "llega [el 7.]"], 80), me7: crearGlobo(["Reyes es", "[el 6.]"], 100), pa8: crearGlobo(["¿Y no lo pueden [correr,]", "como los feriados?"], 68), ba9: crearGlobo(["Ese [no se corre.]"], 86),
  me10: crearGlobo(["[¡Llega!]"], 112), ba12: crearGlobo(["Ese lo pasamos", "a [buscar.]"], 84), mi13: crearGlobo(["¿Hoy nadie", "[pregunta?]"], 84), pa14: crearGlobo(["Ya lo [leyeron.]"], 88, { cab: { cv: AVATAR.paola, nombre: "Paola" } }),
  me15: crearGlobo(["Venimos a [retirar.]"], 74), pa16: crearGlobo(["¿A nombre", "de quién?"], 88), me17: crearGlobo(["Melchor."], 104), pa18: crearGlobo(["¿Y el otro a qué", "[departamento] va?"], 76), me19: crearGlobo(["Ese es [mío.]"], 104),
};
const ROT = {
  plata: crearRotulo([["41 preguntaron", null, 72], ["12 no esperaron", null, 72], ["$ 22.680", LILA, 150]], 70),
  antes: crearRotulo([["Si no llega, te lo dice", null, 66], ["antes de pagar", "#5ce611", 84]], 66),
  retira: crearRotulo([["Melchor", null, 104], ["retira 2 ✓", "#5ce611", 92]], 80),
};

// ================= CÁMARA =================
const dirC = (P, ang, d) => [P.x + Math.sin(ang) * d, P.z + Math.cos(ang) * d];
const camA = (P, ang, d, y, my, fov, ac = 0.05, dx = 0) => (k) => { const [x, z] = dirC(P, ang, d * (1 - ac * k)); return [x, y, z, P.x + dx * Math.cos(ang), my, P.z - dx * Math.sin(ang), fov]; };
const CAM_D0 = (k) => [DX + lerp(0.13, 0.12, k), 1.5, lerp(4.95, 4.8, k), DX + 0.13, 1.56, 0, 41];         // el cuadro 0 (y el de Q1)
const CAM_D2 = (k) => [DX + 0.12, 1.48, lerp(4.8, 4.65, k), DX + 0.13, 1.5, 0, 40];
const CAM_PAO = camA(PA, 1.18, 2.6, 1.84, 1.34, 40), CAM_PAOCU = camA(PA, 1.22, 2.5, 1.74, 1.42, 35);
const CAM_MI = camA(MI2, 1.05, 2.4, 1.56, 1.36, 40, 0.05, 0.05), CAM_P3 = camA(PA, 0.95, 2.55, 1.58, 1.46, 42, 0.05, -0.12);
const CAM_ME = camA(RD.me, 0.1, 2.35, 1.46, 1.42, 40, 0.06);
const CAM_ALM = (k) => [1.5, 1.58, lerp(-1.25, -1.35, k), 1.85, 1.48, PZ0, 50], CAM_ALM2 = (k) => [2.1, 1.54, lerp(0.0, -0.15, k), 2.12, 1.42, PZ0 + 0.6, 40];
const CAM_TRES = (k) => { const u = eio(cl((k - 0.42) / 0.4)); return [lerp(DX + 0.34, DX + 0.8, u), lerp(1.45, 1.55, u), lerp(5.4, 3.0, u), lerp(DX + 0.34, RD.ba.x, u), lerp(1.36, 1.5, u), 0, lerp(40, 38, u)]; };
const CAM_CAM = (k) => [CAMD.x + 0.05, 2.12, CAMD.z + lerp(3.1, 2.9, k), CAMD.x, 2.06, CAMD.z, 34];
const CAM_BA = camA(RD.ba, -0.3, 2.5, 1.55, 1.5, 38, 0.05, -0.08);
const CAM_G = (k) => [0.62, 1.95, lerp(4.7, 4.55, k), 0.42, 1.22, -0.8, 54];
const CAM_MEL = camA(RL.me, -1.25, 1.75, 1.56, 1.62, 40, 0.07);
const CAM_Q3P = (k) => { const [x, z] = dirC(PA, 1.0, lerp(2.35, 2.2, k)); return [x, 1.62, z, PA.x + 0.05, 1.42, PA.z - 0.32, 42]; };
const CAM_Q3E = (k) => [lerp(1.3, 1.25, k), 1.6, lerp(3.35, 3.2, k), 0.02, 1.02, 0.55, 46];
const CAM_Q3T = (k) => [lerp(0.52, 0.55, k), 1.58, lerp(3.0, 2.8, k), 1.32, 1.5, -0.3, 44];
const CAM_R = (k) => [0.62, 1.7, 5.75, 0.5, 1.12, 0, 50];
const CAM_C = (k) => [lerp(0.5, 0.47, k), 1.55, lerp(2.85, 2.65, k), -0.2, 1.02, 0.1, 46];
const PLANOS = [];
const P = (n, a, cam) => PLANOS.push([n, a, cam]);
P("P1", 0, CAM_D0); P("P1b", T.p1b, CAM_PAO); P("P1c", T.p1c, CAM_D2); P("P1d", T.p1d, CAM_PAOCU);
P("P2", T.p2, CAM_MI); P("P2b", T.p2b, CAM_PAO); P("P2c", T.p2c, null); P("P2e", T.p2e, CAM_D2);
P("P3", T.p3, CAM_P3); P("P3i", T.p3i, null); P("P3v", T.p3v, CAM_ME);
P("P4", T.p4, CAM_ALM); P("P4b", T.p4b, CAM_ALM2); P("P4c", T.p4c, CAM_TRES); P("P4e", T.p4e, CAM_CAM);
P("Q1", P2, CAM_D0); P("Q1i", T.q1i, null); P("Q1v", T.q1v, CAM_ME); P("Q1p", T.q1p, null); P("Q1b", T.q1b, CAM_BA); P("Q1r", T.q1r, null);
P("Q2", T.q2, CAM_MI); P("Q2i", T.q2i, null);
P("Q3", T.q3, CAM_G); P("Q3b", T.q3b, CAM_PAO); P("Q3m", T.q3m, CAM_MEL); P("Q3p", T.q3p, CAM_Q3P); P("Q3e", T.q3e, CAM_Q3E); P("Q3t", T.q3t, CAM_Q3T); P("Q3r", T.q3r, CAM_R);
P("QC", T.c, CAM_C);
PLANOS.forEach((p, i) => { const f = p[0] === "P4e" ? P1 : PLANOS[i + 1]?.[1] ?? DUR; p.push(f); if (f - p[1] < 0.5) console.error(`plano corto: ${p[0]} (${(f - p[1]).toFixed(2)} s)`); });
const _m = new THREE.Vector3();
let planoActual = "P1";
function ponerCam(v, t, quieta = false) {
  const mano = quieta ? 0 : Math.sin(t * 0.9) * 0.003; camera.up.set(0, 1, 0);
  camera.position.set(v[0] + mano, v[1] + (quieta ? 0 : Math.sin(t * 0.67) * 0.002), v[2]); camera.fov = v[6]; camera.updateProjectionMatrix(); camera.lookAt(_m.set(v[3], v[4], v[5]));
}
function planoEn(t) { let i = 0; while (i + 1 < PLANOS.length && PLANOS[i + 1][1] <= t) i++; return PLANOS[i]; }
// de frente a una pantalla (plano local del objeto) que llena `llena` del alto; dy corre el objeto hacia abajo (fracción del alto del cuadro)
function inserto(obj, alto, llena, fov, k, dy = 0) {
  obj.updateMatrixWorld(true); const c = obj.localToWorld(V3(0, 0, 0)), n = V3(0, 0, 1).transformDirection(obj.matrixWorld), up = V3(0, 1, 0).transformDirection(obj.matrixWorld);
  const d = (alto / llena / (2 * Math.tan((fov * D2R) / 2))) * (1.045 - 0.045 * k); c.addScaledVector(up, (dy * alto) / llena);
  camera.position.copy(c).addScaledVector(n, d); camera.fov = fov; camera.updateProjectionMatrix(); camera.up.copy(up); camera.lookAt(c);
}
