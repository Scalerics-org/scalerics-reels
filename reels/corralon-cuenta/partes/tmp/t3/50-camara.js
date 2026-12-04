
// =====================================================================================================
// LAS TARJETAS DE ESTE REEL (globos en dos tiempos: la "a" hasta CORTE, después la entera)
// =====================================================================================================
const ROJO = { fondo: "#c7655b", borde: C.navy };
const GL = {
  m1a: crearGlobo(["Gustavo,"], 76), m1: crearGlobo(["Gustavo,", "¿quién es [Pepe?]"], 76),
  g2: crearGlobo(["Tu [peón.]"], 84),
  m3: crearGlobo(["Yo no tengo", "ningún [Pepe.]"], 76),
  g4: crearGlobo(["Firmó [acá.]"], 84),
  m5: crearGlobo(["Eso es un", "[resorte.]"], 84),
  g6: crearGlobo(["Te lo [descuento.]"], 76),
  p7a: crearGlobo(["Buenas."], 72), p7: crearGlobo(["Buenas.", "Cuarenta portland,", "a cuenta de", "lo de [Mónica.]"], 64),
  m8: crearGlobo(["¿Y vos", "quién [sos?]"], 80),
  p9: crearGlobo(["[Pepe.]"], 96),
  g10: crearGlobo(["Firmá [acá.]"], 84),
  mudo: crearGlobo(["…"], 96),
  g12: crearGlobo(["¿[Nombre?]"], 84),
  m13a: crearGlobo(["¡Ah!"], 84), m13: crearGlobo(["¡Ah!", "Ese es [Pepe.]"], 80),
  t14a: crearGlobo(["Doce hierros", "del ocho."], 66), t14: crearGlobo(["Doce hierros", "del ocho.", "A cuenta de lo", "de [Mónica.]"], 66),
  g15: crearGlobo(["No [figurás.]"], 84),
  t16a: crearGlobo(["Bueno."], 84), t16: crearGlobo(["Bueno.", "[Pago yo.]"], 84),
  g17: crearGlobo(["¿Algo para", "[descontar?]"], 78),
  m18a: crearGlobo(["Nada."], 80), m18: crearGlobo(["Nada.", "Ya conozco", "a [Pepe.]"], 78),
  rotR: crearRotulo([["Retiros que no reconoce: 4", "#efeee5", 52], ["$ 38.360", "#efeee5", 66]], 52, ROJO),
  rotD: crearRotulo([["Descontado: $ 38.360", "#efeee5", 60]], 60, ROJO),
  rotQ1: crearRotulo([["Cada obra, con su lista", null, 54], ["de [autorizados]", null, 58]], 54),
  rotQ1b: crearRotulo([["Quién, qué y", null, 58], ["para qué [obra]", null, 58]], 58),
  rotQ2: crearRotulo([["Le llega al instante,", null, 56], ["con [foto]", null, 60]], 56),
  rotQ3: crearRotulo([["Si no está en la lista,", null, 54], ["te [pregunta]", null, 60]], 54),
  rotQ4: crearRotulo([["La cuenta clara,", null, 58], ["[al día]", null, 62]], 58),
};
const GUIAS = [crearGuia(), crearGuia()];

// =====================================================================================================
// CÁMARA
// =====================================================================================================
const _m = new THREE.Vector3();
let planoActual = "P1";
function catmull(CAM, t) {
  let i = 0; while (i + 1 < CAM.length - 1 && CAM[i + 1][0] <= t) i++;
  const a = CAM[i], b = CAM[i + 1] || a;
  const u = sg(t, a[0], b[0]);
  const p1 = a.slice(1, 8), p2 = b.slice(1, 8);
  const p0 = i > 0 ? CAM[i - 1].slice(1, 8) : p1;
  const p3 = i + 2 < CAM.length ? CAM[i + 2].slice(1, 8) : p2;
  const u2 = u * u, u3 = u2 * u;
  return [...p1.map((_, j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3)), a[8] ?? 0];
}
function ponerCam(v, t) {
  const mano = Math.sin(t * 0.9) * 0.002;
  camera.up.set(0, 1, 0);
  camera.position.set(v[0] + mano, v[1] + Math.sin(t * 0.67) * 0.0015, v[2]);
  camera.fov = v[6]; camera.updateProjectionMatrix();
  camera.lookAt(_m.set(v[3], v[4], v[5]));
}
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
const L2 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
// el cuaderno: dónde está (parte 1 entre los dos; en P6 se desliza hacia Pepe, en la punta del mostrador)
const CUA_A = { x: -0.45, z: -0.06, ry: 0.45 }, CUA_B = { x: 0.3, z: 0.02, ry: Math.PI / 2 };
const cuaEn = (t) => { const u = eio(sg(t, T.p6 + 0.05, T.p6 + 0.5)); return { x: lerp(CUA_A.x, CUA_B.x, u), z: lerp(CUA_A.z, CUA_B.z, u), ry: lerp(CUA_A.ry, CUA_B.ry, u) }; };
// una cámara cenital sobre un punto del cuaderno (desde el lado de quien lee: la hoja se lee derecha)
function sobreCuaderno(px, py, alto, atras, fov, cua) {
  CUAD.position.set(cua.x, Y + 0.012, cua.z); CUAD.rotation.set(0, cua.ry, 0);
  const c = cuaPunto(px, py, 0); const r = V3(Math.sin(cua.ry), 0, Math.cos(cua.ry));
  return [c.x + r.x * atras, c.y + alto, c.z + r.z * atras, c.x, c.y, c.z, fov];
}
// encuadres (px, py, pz, mx, my, mz, fov) · k: 0 → 1 a lo largo del plano (push-in suave)
const CA = (k) => L2([-0.78, 1.66, 2.6, -0.42, 1.12, -0.02, 46], [-0.74, 1.63, 2.45, -0.42, 1.12, -0.02, 45], k);   // el cuadro 0 (P1, Q4)
const CG = (k) => L2([-0.28, 1.52, 1.28, -0.9, 1.42, -0.58, 42], [-0.32, 1.52, 1.16, -0.9, 1.43, -0.58, 40], k);   // Gustavo (P1g)
const CM = (k) => L2([-0.38, 1.6, -0.95, -0.12, 1.42, 0.66, 40], [-0.37, 1.6, -0.86, -0.12, 1.42, 0.66, 38], k);   // Mónica desde el lado de Gustavo (P1m)
const CP2 = (k) => { const a = sobreCuaderno(1280, lerp(560, 760, eio(k)), lerp(1.5, 1.32, eio(k)), 0.3, 40, CUA_A); return a; };   // cenital, baja por los renglones
const CP3 = (k) => L2([0.42, 1.58, 1.8, -0.5, 1.12, -0.12, 44], [0.38, 1.55, 1.66, -0.5, 1.12, -0.12, 43], k);   // los dos y el cuaderno
const CP3i = (k) => sobreCuaderno(2200, 430, lerp(0.42, 0.36, eo(k)), 0.12, 40, CUA_A);   // la firma resorte
const CP3p = (k) => L2([-0.25, 1.75, 2.35, -0.48, 1.08, -0.05, 42], [-0.27, 1.72, 2.25, -0.48, 1.08, -0.05, 41], k);   // la pausa
const CP4 = (k) => L2([0.5, 1.5, 0.95, -0.82, 1.32, -0.55, 40], [0.45, 1.48, 0.85, -0.82, 1.33, -0.55, 38], k);   // el remate: Gustavo y el total
const CP5 = (k) => L2([-0.65, 1.58, 0.22, 1.9, 1.02, -1.25, 50], [-0.6, 1.56, 0.18, 1.9, 1.02, -1.25, 49], k);   // contraplano al portón (P5, Q1)
const CP6 = (k) => L2([-1.9, 1.62, 1.75, 0.5, 1.1, -0.45, 46], [-1.82, 1.6, 1.65, 0.5, 1.1, -0.45, 45], k);   // Gustavo le alcanza el cuaderno
const CP6i = (k) => sobreCuaderno(2150, FILA5_Y - 40, lerp(0.62, 0.52, eo(k)), 0.14, 40, CUA_B);   // Pepe firma: otro resorte
const CQ1g = (k) => L2([1.95, 1.58, 1.85, -0.35, 1.22, -0.3, 46], [1.85, 1.56, 1.75, -0.35, 1.22, -0.3, 45], k);   // Gustavo y Pepe, la tablet
const MT = { x: XC + 0.6, z: 12.0 };   // Mónica en su terreno (Q2m)
const CQ2m = (k) => L2([XC + 0.4, 1.5, 9.3, XC + 0.75, 1.3, 12.2, 44], [XC + 0.4, 1.5, 9.45, XC + 0.75, 1.3, 12.2, 43], k);
const CT = (k) => L2([0.25, 1.5, -1.3, -0.6, 1.38, 0.72, 44], [0.23, 1.5, -1.22, -0.6, 1.38, 0.72, 43], k);   // Tito desde el lado de Gustavo (Q3)
const CT2 = (k) => L2([0.05, 1.46, -1.25, -0.55, 1.24, 0.72, 46], [0.04, 1.46, -1.18, -0.55, 1.26, 0.72, 45], k);   // Tito y la tablet "Rechazado" (Q3b)
const CQ4m = (k) => L2([-1.55, 1.5, 2.35, 0.55, 1.3, -0.8, 44], [-1.5, 1.5, 2.25, 0.55, 1.3, -0.8, 43], k);   // Mónica, el portón detrás
const CC = (k) => L2([-0.9, 1.52, 1.2, -0.9, 1.34, -0.58, 40], [-0.9, 1.51, 1.1, -0.9, 1.35, -0.58, 39], k);   // el cierre
const PLANOS = [];
function armarPlanos() {
  const P = (n, a, b, f) => PLANOS.push([n, a, f ? [[a, ...f(0)], [b, ...f(1)]] : null, f]);
  P("P1", 0, T.p1g, CA); P("P1g", T.p1g, T.p1m, CG); P("P1m", T.p1m, T.p2, CM);
  P("P2", T.p2, T.p3, CP2); P("P3", T.p3, T.p3i, CP3); P("P3i", T.p3i, T.p3p, CP3i); P("P3p", T.p3p, T.p4, CP3p);
  P("P4", T.p4, T.p5, CP4); P("P5", T.p5, T.p6, CP5); P("P6", T.p6, T.p6i, CP6); P("P6i", T.p6i, P1, CP6i);
  // ---- parte 2 ----
  P("Q1", P2, T.q1g, CP5); P("Q1g", T.q1g, T.q1t, CQ1g);
  P("Q1t", T.q1t, T.q1f); P("Q1f", T.q1f, T.q2); P("Q2c", T.q2, T.q2m); P("Q2m", T.q2m, T.q3, CQ2m);
  P("Q3", T.q3, T.q3t, CT); P("Q3t", T.q3t, T.q3c); P("Q3c", T.q3c, T.q3b); P("Q3b", T.q3b, T.q4, CT2);
  P("Q4", T.q4, T.q4c, CA); P("Q4c", T.q4c, T.q4m); P("Q4m", T.q4m, T.c, CQ4m);
  P("C", T.c, DUR, CC);
}
armarPlanos();
