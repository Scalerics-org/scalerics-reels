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
// LOS PERSONAJES (los de reels/parrilla-la-cuenta). Nunca más de cuatro en cuadro
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const PJ = {
  raul: mkP(ELENCO.raul), fabian: mkP({ ...ELENCO.fabian, chaleco: { color: 0x22304a, botones: C.cr, limpio: true } }), leandro: mkP({ ...ELENCO.leandro, campera: null, camisa: 0x8f959e, cuello: C.cr, cuelloBotones: false }), walter: mkP({ ...ELENCO.walter, corbata: null, camisa: 0x9a6a44, cuello: C.cr, campera: null }), susana: mkP(ELENCO.susana), perez: mkP(ELENCO.perez),
  graciela: mkP({ ...ELENCO.clienta, sinPatillas: true, puenteChico: true, pollera: null, pantalon: C.navy3 }),   // sentada: la pollera atravesaba la silla
};
const { raul, fabian, leandro, walter, susana, perez, graciela } = PJ;
susana.ponerCampera(false);
const TODOS = Object.values(PJ);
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

// ================= DÓNDE ESTÁ CADA UNO =================
const FAB_1 = { x: 0.52, z: -0.28 };                  // de pie detrás de la mesa, entre Graciela y Leandro, al lado del reloj
const RAUL_5 = { x: 0.0, z: 2.95 };                  // la punta de cámara de la mesa
const RAUL_6 = { x: -0.42, z: -0.2 };                // P6: detrás de la mesa, mirando la carta
const RAUL_C = { x: -1.3, z: -1.12 };
// ================= GLOBOS Y RÓTULOS =================
const ROJO = "#e98a7f", VERDE = "#5ce611";
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
GL.w1 = crearGlobo(["Un", "[entrecot.]"], 84);
GL.nq = crearGlobo(["[No quedó.]"], 104);
GL.nqc = crearGlobo(["[No quedó.]"], 92);
GL.g3 = crearGlobo(["¿Vacío?"], 104);
GL.tira = crearGlobo(["¿Tira?"], 104); GL.prov = crearGlobo(["¿Provoleta?"], 104);
GL.l5 = crearGlobo(["¿Flan?"], 100);
GL.w7 = crearGlobo(["¿Qué", "[te queda?]"], 112);
GL.f8 = crearGlobo(["[Dos horas.]"], 128);
GL.w9 = crearGlobo(["De [comer.]"], 100);
G2("f10", ["Ah.", "Un [chorizo.]"], 100, [1]);
GL.l11 = crearGlobo(["¿Al pan?"], 104);
GL.r13 = crearGlobo(["Les recomiendo", "[el entrecot.]"], 92);
GL.coro = crearGlobo(["[No quedó.]"], 140);
GL.f16 = crearGlobo(["[¡Quedó!]"], 108);
GL.s18 = crearGlobo(["Acá [no está.]"], 96);
GL.r19 = crearGlobo(["Les recomiendo", "[la tira.]"], 92);
G2("f20", ["Flan.", "[Quedan dos.]"], 100, [1]);
G2("w21", ["No.", "[A vos.]"], 112, [1]);
G2("f22", ["Ah.", "[Media hora.]"], 116, [1]);
const ROT_ = {
  plata: crearRotulo([["Quisieron pedir: $ 3.330", null, 60], ["Pidieron: $ 0", ROJO, 122]], 62),
  todas: crearRotulo([["Se terminó: sale de la carta", VERDE, 62], ["en todas las mesas", null, 62]], 58),
  cuanto: crearRotulo([["El mozo ve cuánto queda", VERDE, 66]], 56),
  falto: crearRotulo([["Qué faltó y a qué hora", VERDE, 74]], 60),
};
// la tarjeta del celular de Fabián en Q1 y el pedido de la mesa 9 en Q2
const tjQ = (a, b) => crearTarjeta(620, 250, (x, w, h) => { x.fillStyle = NV; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 92); x.fillText(a, w / 2, 76); x.fillStyle = G_; rr(x, 90, 136, w - 180, 92, 46); x.fillStyle = NV; x.font = F(900, 68); x.fillText(b, w / 2, 184); });
const TJ = { ent: tjQ("Entrecot", "quedan 3"), vac: tjQ("Vacío", "quedan 6"), ...Object.fromEntries([["m5", "22:11", "Mesa 5", "Entrecot × 1"], ["m9", "22:13", "Mesa 9", "Entrecot × 2"]].map(([k, hora, mesa, que]) => [k, crearTarjeta(900, 210, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = G_; x.font = F(900, 92); x.fillText(hora, 44, h / 2 + 4); x.fillStyle = CR_; x.font = F(900, 78); x.fillText(mesa, 350, 66); x.font = F(800, 70); x.fillText(que, 350, 150); }, { fondo: "#16243d", borde: C.g })])) };
// ================= CÁMARA =================
let planoActual = "P1";
const CAM_0 = [-0.02, 3.2, 4.95, 0.02, 1.1, 0.42, 47];                // el cuadro 0 (P1, P6, Q1)
const CAM_6 = [-0.02, 3.2, 4.95, 0.02, 0.86, 0.42, 47];               // el cuadro 0 un poco más arriba: la carta tachada queda libre arriba del rótulo
const CAM_F = [-0.42, 1.62, 1.95, 0.5, 1.5, -0.2, 42];               // Fabián, desde el lugar de Walter
const CAM_FB = [-0.42, 1.6, 2.3, 0.52, 1.24, -0.28, 45];              // Fabián con el celular a la vista y lugar para la tarjeta
const CAM_R = [0.34, 1.62, 2.6, 0.81, 1.52, -0.2, 44];               // Fabián y el reloj (P4 y Q5)
const CAM_W = [0.42, 1.58, 2.8, -0.68, 1.4, 1.2, 42];              // Walter
const CAM_M = [0.0, 2.45, 4.75, 0.02, 1.12, 0.5, 50];                 // los tres (y Fabián atrás), desde donde está Raúl
const CAM_L = [-0.3, 1.8, 3.75, 0.6, 1.4, 0.4, 40];              // Leandro y Fabián
const CAM_I = [0.17, 1.98, 1.325, 0.17, 0.75, 1.3, 32];              // el cenital de la carta
const CAM_5 = [0.16, 1.62, 0.45, 0.0, 1.42, 2.95, 47];               // Raúl llega a la mesa
const CAM_5C = [0.06, 1.6, 0.95, -0.04, 1.5, 2.95, 44];                // Raúl, primer plano
const CAM_S = [-0.12, 1.8, 3.2, -0.1, 1.2, 0.6, 41];               // Susana
const CAM_C = [-1.3, 1.45, 1.02, -1.3, 1.08, -1.12, 44];             // el cierre
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, [[0, ...CAM_0], [T.p1f, ...push(CAM_0, 0.03)]]],
  ["P1f", T.p1f, [[T.p1f, ...CAM_F], [T.p1g, ...push(CAM_F, 0.05)]]],
  ["P1g", T.p1g, [[T.p1g, ...push(CAM_0, 0.02)], [T.p2, ...push(CAM_0, 0.05)]]],
  ["P2", T.p2, [[T.p2, ...CAM_I], [T.p3, ...push(CAM_I, 0.06)]]],
  ["P3", T.p3, [[T.p3, ...CAM_L], [T.p4w, ...push(CAM_L, 0.05)]]],
  ["P4w", T.p4w, [[T.p4w, ...CAM_W], [T.p4f, ...push(CAM_W, 0.08)]]],
  ["P4f", T.p4f, [[T.p4f, ...CAM_R], [T.p4v, ...push(CAM_R, 0.035)]]],
  ["P4v", T.p4v, [[T.p4v, ...push(CAM_W, 0.06)], [T.p4g, ...push(CAM_W, 0.1)]]],
  ["P4g", T.p4g, [[T.p4g, ...push(CAM_F, 0.04)], [T.p4m, ...push(CAM_F, 0.08)]]],
  ["P4m", T.p4m, [[T.p4m, ...CAM_M], [T.p4x, ...push(CAM_M, 0.03)]]],
  ["P4x", T.p4x, [[T.p4x, ...push(CAM_F, 0.08)], [T.p5, ...push(CAM_F, 0.2)]]],
  ["P5", T.p5, [[T.p5, ...CAM_5], [T.p5g, ...push(CAM_5, 0.05)]]],
  ["P5g", T.p5g, [[T.p5g, ...CAM_M], [T.p5r, ...CAM_M]]],
  ["P5r", T.p5r, [[T.p5r, ...CAM_5C], [T.p6, ...push(CAM_5C, 0.05)]]],
  ["P6", T.p6, [[T.p6, ...CAM_6], [P1, ...push(CAM_6, 0.03)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_0], [T.q1f, ...push(CAM_0, 0.05)]]],
  ["Q1f", T.q1f, [[T.q1f, ...CAM_FB], [T.q2, ...push(CAM_FB, 0.06)]]],
  ["Q2", T.q2, "carta"],
  ["Q3", T.q3, [[T.q3, ...CAM_5], [T.q3s, ...push(CAM_5, 0.05)]]],
  ["Q3s", T.q3s, [[T.q3s, ...CAM_S], [T.q3i, ...push(CAM_S, 0.06)]]],
  ["Q3i", T.q3i, "raul"],
  ["Q3r", T.q3r, [[T.q3r, ...CAM_5C], [T.q3t, ...push(CAM_5C, 0.06)]]],
  ["Q3t", T.q3t, "tira"],
  ["Q4", T.q4, "resumen"],
  ["Q5", T.q5, [[T.q5, ...CAM_W], [T.q5f, ...push(CAM_W, 0.06)]]],
  ["Q5f", T.q5f, [[T.q5f, ...CAM_F], [T.q5w, ...push(CAM_F, 0.05)]]],
  ["Q5w", T.q5w, [[T.q5w, ...push(CAM_W, 0.06)], [T.q5r, ...push(CAM_W, 0.12)]]],
  ["Q5r", T.q5r, [[T.q5r, ...CAM_R], [T.c, ...push(CAM_R, 0.035)]]],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.012)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
