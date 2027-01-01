// ================= GLOBOS Y RÓTULOS =================
const LILA = "#ef9a8f";
const GL = {
  g1: crearGlobo(["¿Cuánto [sale?]"], 88), pa2: crearGlobo(["Te lo digo", "[por privado.]"], 88), pa3: crearGlobo(["Mil quinientos", "noventa."], 74, { susurro: true }), g4a: crearGlobo(["Gracias."], 80), g4: crearGlobo(["Lo pienso."], 80),
  w5: crearGlobo(["¿Cuánto [sale?]"], 88), g6: crearGlobo(["No te", "[puedo decir.]"], 88),
  s1: crearGlobo(["Mil…"], 88, { susurro: true }), s2: crearGlobo(["quinientos…"], 88, { susurro: true }), s3: crearGlobo(["noventa."], 88, { susurro: true }),
  mi7: crearGlobo(["Pao, ¿cuánto", "[sale?]"], 84), pa8: crearGlobo(["Trabajás [acá,]", "Mica."], 88), mi9: crearGlobo(["Y nunca", "[me lo dijiste.]"], 84),
  g10: crearGlobo(["¡Ah, [lo dice!]"], 88), w11: crearGlobo(["Mil quinientos", "noventa."], 84), w12: crearGlobo(["¿Se puede [decir?]"], 84), pa13: crearGlobo(["Está [en la página,]", "Walter."], 82),
  mi14: crearGlobo(["Pao, ¿y estos", "[nueve?]"], 86), pa15: crearGlobo(["Vieron", "[el precio.]"], 88), g16a: crearGlobo(["Me la regalo yo."], 80), g16: crearGlobo(["Hoy [cumplo años.]"], 80),
  pa17a: crearGlobo(["¡Felicidades!"], 88), pa17: crearGlobo(["¿Cuántos?"], 96), g18: crearGlobo(["Te lo digo", "[por privado.]"], 88), pa19: crearGlobo(["¡No te creo!"], 88),
};
const ROT = {
  plata: crearRotulo([["9 clientes sin saber el precio", null, 56], ["$ 14.310", LILA, 150], ["9 lámparas × $ 1.590", null, 54]], 60),
  precio: crearRotulo([["Precio, envío y stock", null, 66], ["sin preguntar", "#5ce611", 84]], 66),
};
// ================= CÁMARA =================
const CAM_C0 = () => [CAMP.x, 1.58, CAMP.z, CAMP.x, 1.58, 0, 46];     // EL ENCUADRE MADRE (P1, P2, P4, Q2, Q3 y Q4): fijo, el mismo al píxel
const CAM_PIES = () => [0.42, 0.5, 2.3, 0.42, 0.47, 0, 46];           // los zapatos abajo de la tela: siempre el mismo
const CAM_OIDO = (k) => [RX - 0.01, 1.42, lerp(3.5, 3.38, k), RX - 0.01, 1.41, 0, 40];
const CAM_FILA = (k) => [-0.2, 4.0, lerp(6.45, 6.4, k), -0.2, 1.68, 1.1, 52];
const CAM_P4C = (k) => [0.3, 1.5, lerp(2.95, 2.8, k), 0.58, 1.5, 0.46, 40];
const CAM_LIV = (k) => [LX + lerp(-0.1, -0.13, k), 1.42, lerp(1.72, 1.6, k), GS.x + 0.06, 1.42, GS.z, 46];   // (r1) de la cintura para arriba
const CAM_Q2B = (k) => [0.3, 1.52, lerp(3.85, 3.7, k), 0.13, 1.42, 0.5, 42];
const CAM_Q3B = (k) => [0.22, 1.5, lerp(3.75, 3.6, k), 0.6, 1.3, 0, 46];
const CAM_Q4A = (k) => [0.13, 1.5, lerp(4.2, 4.08, k), 0.13, 1.42, 0.5, 42];   // (r2) Graciela y Paola solas; en la pausa, el encuadre madre descubre a los otros dos
const CAM_C = (k) => [0.54, 1.4, lerp(3.75, 3.62, k), 0.54, 0.9, 0.9, 46];
const PLANOS = [];
const P = (n, a, cam) => PLANOS.push([n, a, cam]);
P("P1", 0, CAM_C0); P("P1p", T.p1p, CAM_PIES); P("S1", T.p1c, CAM_OIDO);
P("P2", T.p2, CAM_C0); P("P3", T.p3, CAM_FILA); P("Sa", T.sa, CAM_OIDO); P("Sb", T.sb, CAM_OIDO); P("Sc", T.sc, CAM_OIDO); P("P3v", T.p3v, CAM_FILA);
P("P4", T.p4, CAM_C0); P("P4c", T.p4c, CAM_P4C); P("P4b", T.p4b, CAM_C0); P("P4p", T.p4p, CAM_PIES);
P("Q1", P2, CAM_LIV); P("Q1i", T.q1i, null);
P("Q2", T.q2, CAM_C0); P("Q2i", T.q2i, null); P("Q2b", T.q2b, CAM_Q2B);
P("Q3", T.q3, CAM_C0); P("Q3b", T.q3b, CAM_Q3B); P("Q3i", T.q3i, null);
P("Q4a", T.q4, CAM_Q4A); P("Q4", T.pau, CAM_C0); P("QC", T.c, CAM_C);
PLANOS.forEach((p, i) => { const f = p[0] === "P4p" ? P1 : PLANOS[i + 1]?.[1] ?? DUR; p.push(f); if (f - p[1] < 0.5) console.error(`plano corto: ${p[0]} (${(f - p[1]).toFixed(2)} s)`); });
const _m = new THREE.Vector3();
let planoActual = "P1";
function ponerCam(v) { camera.up.set(0, 1, 0); camera.position.set(v[0], v[1], v[2]); camera.fov = v[6]; camera.updateProjectionMatrix(); camera.lookAt(_m.set(v[3], v[4], v[5])); }
function planoEn(t) { let i = 0; while (i + 1 < PLANOS.length && PLANOS[i + 1][1] <= t) i++; return PLANOS[i]; }
// de frente a una pantalla (plano local del objeto) que llena `llena` del alto; dy corre el objeto hacia abajo (fracción del alto del cuadro)
function inserto(obj, alto, llena, fov, k, dy = 0, centro = V3(0, 0, 0)) {
  obj.updateMatrixWorld(true); const c = obj.localToWorld(centro), n = V3(0, 0, 1).transformDirection(obj.matrixWorld), up = V3(0, 1, 0).transformDirection(obj.matrixWorld);
  const d = (alto / llena / (2 * Math.tan((fov * D2R) / 2))) * (1.045 - 0.045 * k); c.addScaledVector(up, (dy * alto) / llena);
  camera.position.copy(c).addScaledVector(n, d); camera.fov = fov; camera.updateProjectionMatrix(); camera.up.copy(up); camera.lookAt(c);
}
