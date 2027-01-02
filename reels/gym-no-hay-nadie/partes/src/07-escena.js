// =====================================================================================================
// BURBUJAS, PLANOS Y LUCES
// =====================================================================================================
const ROJO = { fondo: "#a9483f", borde: C.cr }, VERDE = { fondo: "#5ce611", borde: C.navy };
// la burbuja sobre un inserto: con una franja navy arriba que dice quién habla
function globoDe(lineas, px, quien, K = 76) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px); const an = Math.max(...lineas.map((l) => med.measureText(l.replace(/[[\]]/g, "")).width + (l.includes("[") ? px * 0.5 : 0))), W = Math.round(Math.max(an + px * 1.2, 420)), H = Math.round(lineas.length * px * 1.22 + px * 0.6 + K);
  return crearTarjeta(W, H, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, K); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(56, K / 2, 17, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 50); x.fillText(quien, 92, K / 2 + 3); lineas.forEach((l, i) => textoSel(x, l, w / 2, K + (h - K) / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px)); });
}
const GL = {
  g1: crearGlobo(["¿Te falta", "[mucho?]"], 92), l2: crearGlobo(["La última."], 100), n3: crearGlobo(["[¿] La última [?]"], 100), s4: crearGlobo(["[Yo.]"], 116),
  n5: crearGlobo(["Mauro, ¿a qué hora", "no hay [nadie?]"], 80), m6: crearGlobo(["[A las tres.]"], 96), m7: crearGlobo(["No le digas", "a nadie."], 92), hora: crearGlobo(["¿A qué hora", "no hay nadie?"], 84),
  l2m: crearGlobo(["La última."], 76), n8: crearGlobo(["¿A vos también", "te [dijo?]"], 84), s9: crearGlobo(["Que no le dijera", "a [nadie.]"], 84), m10: crearGlobo(["Ayer no había", "nadie."], 84),
  plata: crearRotulo([["Este año se fueron 9:", "#efeee5", 64], ["«está siempre lleno»", "#efeee5", 64], ["$ 17.100", "#efeee5", 158], ["menos por mes", "#efeee5", 72]], 56, ROJO),
  m12: crearGlobo(["Ahora."], 116), m13: crearGlobo(["Yo no digo", "[más nada.]"], 96), n14: globoDe(["A las nueve somos [nueve.]"], 66, "Nacho"),
  m15: crearGlobo(["Dice que", "[pases.]"], 100), falta: crearGlobo(["¿Te falta mucho?"], 72), ult: crearRotulo([["Y era la última ✓", "#0b1220", 88]], 70, VERDE),
  m16: crearGlobo(["[Nadie.]"], 116), n18: crearGlobo(["¿Y la", "[primera?]"], 96), m19: crearGlobo(["Es la misma."], 128),
};
const fin = (k) => T[k] + LEN[({ g1b: "g1", g1c: "g1", l2b: "l2", n5b: "n5", m6b: "m6", m6c: "m6", m7b: "m7" })[k] ?? k];
const L2 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
// PLANOS: [nombre, inicio, claves [t, px, py, pz, mx, my, mz, fov]]. CAM_M: el encuadre madre, EXACTO en P1b, P3, P4, Q2, Q2b, Q4 y Q4b
const CAM_M = [0.04, 4.2, 6.2, 0.04, 1.27, -0.4, 39];
const CAM_P1 = [0.24, 2.5, 5.3, 0.24, 1.28, 0, 38];
const CAM_D = [DX - 0.02, 1.62, 4.9, DX - 0.02, 1.34, 0, 35];
const CAM_P4D = [1.14, 1.7, 5.3, 1.14, 1.34, 0.4, 35];
const CAM_MZ = [0.03, 3.7, 5.85, 0.03, 1.32, -0.35, 36.5];   // push-in corto de la pausa (Q4b)
const CAM_C = [0.3, 1.6, 5.4, 0.3, 0.98, 0.4, 36];
const PLANOS = []; const PP = (n, a, ...cl_) => PLANOS.push([n, a, cl_]);
PP("P1", 0, [0, ...CAM_P1]); PP("P1b", T.p1b, [T.p1b, ...CAM_M]);
PP("P2", T.p2, [T.p2, ...CAM_D]); PP("P2s", T.p2s, [T.p2s, ...CAM_D]); PP("P2g", T.p2g, [T.p2g, ...CAM_D]);
PP("P3", T.p3, [T.p3, ...CAM_M]); PP("P4", T.p4, [T.p4, ...CAM_M]); PP("P4d", T.p4d, [T.p4d, ...CAM_P4D], [P1, CAM_P4D[0], CAM_P4D[1], CAM_P4D[2] - 0.12, ...CAM_P4D.slice(3)]);
PP("Q1", P2, [P2, ...CAM_D]); PP("Q1i", T.q1i, [T.q1i, ...CAM_D]); PP("Q1j", T.q1j, [T.q1j, ...CAM_D]);
PP("Q2", T.q2, [T.q2, ...CAM_M]); PP("Q2b", T.q2b, [T.q2b, ...CAM_M]); PP("Q3", T.q3, [T.q3, ...CAM_D]); PP("Q3b", T.q3b, [T.q3b, ...CAM_D]);
PP("Q4", T.q4, [T.q4, ...CAM_M]); PP("Q4b", T.q4b, [T.q4b, ...CAM_M], [fin("n18") + 0.06, ...CAM_M], [T.m19 - 0.05, ...CAM_MZ], [T.c, ...CAM_MZ]);
PP("C", T.c, [T.c, ...CAM_C], [DUR, CAM_C[0], CAM_C[1], CAM_C[2] - 0.14, ...CAM_C.slice(3)]);
let luzX = null;
function luces(dos) {
  const cx = dos ? DX : 0.2; if (cx === luzX) return; luzX = cx;
  scene.background.set(AZUL); scene.environmentIntensity = 0.42; cielo.color.set(0xfbf8f0); cielo.groundColor.set(0x8b8f96); cielo.intensity = 1.35; techoL.color.set(0xfff6e8); techoL.intensity = 1.6; relleno.intensity = 0.75; rim.intensity = 0.5; caraL.intensity = 0;
  techoL.position.set(cx + 1.8, 6.4, 4.2); techoL.target.position.set(cx, 0.6, -0.6); techoL.target.updateMatrixWorld(); Object.assign(techoL.shadow.camera, { left: -3.4, right: 3.4, top: 3.6, bottom: -3.6 }); techoL.shadow.camera.updateProjectionMatrix(); techoL.shadow.radius = 3;
  relleno.position.set(cx - 1.6, 2.2, 6); relleno.target.position.set(cx, 1.1, 0); relleno.target.updateMatrixWorld(); rim.position.set(cx - 2.5, 4, -2); rim.target.position.set(cx, 1, 0); scene.add(rim.target); rim.target.updateMatrixWorld();
}
