
// ================= POSICIONES =================
const PA = { x: -0.6, z: 0.1, giro: Math.PI / 2 };            // Paola detrás del mostrador
const PALM = { x: 1.3, z: PZ0 + 0.54, giro: 1.95 };          // Paola a la izquierda del almanaque (r1): el brazo entra desde el borde y no tapa el 6 ni el 11
const MI2 = { x: -0.62, z: -0.62, giro: Math.PI / 2 - 0.25 }; // Mica, al lado de Paola
const MI3 = { x: -0.28, z: -1.38, giro: Math.PI / 2 - 0.8 }, MI3P = { x: -0.86, z: -0.52, giro: Math.PI / 2 - 0.4 };  // Mica en Q3
const RD = { me: { x: DX - 0.27, z: 1.3, giro: 0.12 }, ga: { x: DX + 0.27, z: -0.35, giro: 0.02 }, ba: { x: DX + 0.86, z: -0.05, giro: -0.22 } };   // los Reyes en la duna
const RL = { me: { x: 0.86, z: 0.2, giro: -1.3 }, ga: { x: 1.46, z: -0.75, giro: -0.62 }, ba: { x: 1.98, z: -1.05, giro: -0.62 } };                 // y en el local, en fila
const CAMD = { x: DX + 0.92, y: 2.42, z: -1.6, giro: -0.16 }, CAML = { x: 0.1, y: 1.98, z: PZ0 + 0.35, giro: 0.05 };

// ================= POSES =================
const bocaVoz = (p, t, t0, env, k = 0.7) => {
  if (!p.boca) p.boca = { sonrisa: 0.1, abierta: 0, ancho: 1 }; if (!p.ojos) p.ojos = { abiertos: 1 };
  if (env && t >= t0 && t < t0 + env.length / 30) { const i = Math.floor((t - t0) * 30), f = (t - t0) * 30 - i; const e = lerp(env[i] ?? 0, env[i + 1] ?? 0, f); p.boca.abierta = Math.max(p.boca.abierta ?? 0, cl(e * 1.1 - 0.05) * k); }
  { const h = sg(t, t0 - 0.12, t0) * (1 - sg(t, t0 + env.length / 30, t0 + env.length / 30 + 0.15)); if (h > 0) p.boca.sonrisa = lerp(p.boca.sonrisa ?? 0, Math.min(p.boca.sonrisa ?? 0, 0.08), h); }   // hablando, el arco de la sonrisa se apaga (sin boca doble)
  if (t >= t0 - 0.05 && t < t0 + env.length / 30 + 0.05) p.ojos.abiertos = Math.max(p.ojos.abiertos ?? 1, 0.85);   // hablando, nunca con los ojos cerrados
};
const _w = new THREE.Vector3();
function aCuerpo(per, w) { per.raiz.updateMatrixWorld(true); const v = per.cuerpo.worldToLocal(w.clone()); return [v.x, v.y, v.z]; }
const aC = (giro = 0, asiente = 0, ladea = 0.03) => ({ cabeza: { giro, asiente, ladea }, ojos: { x: giro * 0.6, y: 0.05 } });

// mirar a un punto del mundo: giro y cabeceo de la cabeza en el espacio del personaje parado en (x, z) con giro g
function mirar(x, z, g, w, alto = 1.48, lim = 0.75) {
  const dx = w.x - x, dz = w.z - z;
  const lx = dx * Math.cos(g) - dz * Math.sin(g), lz = dx * Math.sin(g) + dz * Math.cos(g);
  const giro = cl(Math.atan2(lx, lz), -lim, lim), asiente = cl(Math.atan2(alto - w.y, Math.hypot(dx, dz)), -0.4, 0.6);
  return { cabeza: { giro, asiente, ladea: 0.02 }, ojos: { x: cl(giro * 0.5, -0.6, 0.6), y: cl(-asiente * 0.8, -0.8, 0.4) } };
}
const caraDe = (per) => { per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(0, 0.2, 0.25)); };
const HABLA = (extra = {}) => ({ ...extra });
const mirarA = (pr, w, extra = {}) => { const m = mirar(pr.x, pr.z, pr.giro, w); pr.cabeza = m.cabeza; pr.ojos = { ...m.ojos, abiertos: 1, ...extra }; };
const cabezaDe = (P, y = 1.48) => V3(P.x, y, P.z);
const TRAZO = 0.5;
const HAB = (pr, t, ks, k = 0.62) => { for (const [q, v] of ks) bocaVoz(pr, t, T[q], ENV[v ?? q], k); };
const habla = (t, q, v = q) => t >= T[q] - 0.05 && t < T[q] + LEN[v] + 0.05;
// ---------- Paola ----------
function posePaola(t, pa) {
  const pr = { x: PA.x, y: 0, z: PA.z, giro: PA.giro, inclina: 0.03, ...CARA.neutra, ...BRAZOS.apoyado, t };
  pr.manoI = [0.24, 0.34, 0.36]; pr.manoD = [-0.24, 0.34, 0.36];
  pr.cabeza = { giro: 0, asiente: 0.03, ladea: 0.03 }; pr.ojos = { abiertos: 1, x: 0, y: 0, feliz: 0.15 }; pr.cejas = { alto: 0.25, ang: 0.1 }; pr.boca = { sonrisa: 0.35, abierta: 0, ancho: 1 };
  const escribe = () => { // anota en el cuaderno sin levantar la vista, con el celular en la otra mano
    pr.escribe = 1; pr.inclina = 0.05; pr.manoI = [0.27, 0.36, 0.42]; pr.codoI = [0.9, -0.7, -0.1]; const w = Math.sin(t * 17) * 0.012; pr.manoD = [-0.1 + w, 0.34, 0.5]; pr.codoD = [-0.9, -0.5, -0.1];
    pr.cabeza = { giro: -0.05, asiente: 0.26, ladea: 0.05 }; pr.ojos = { abiertos: 0.92, x: -0.1, y: -0.7, feliz: 0 }; pr.cejas = { alto: 0.2, ang: 0.2 }; pr.boca = { sonrisa: 0.05, abierta: 0, ancho: 0.95 }; };
  if (t < T.p3) {
    escribe();
    // la primera vez levanta la vista y se queda pensando; "Te averiguo." es el mismo gesto las dos veces
    const alza = (t0, q) => { const u = eio(sg(t, t0, t0 + 0.24)); if (u > 0) { const v = sg(t, T[q] - 0.12, T[q] + 0.1); pr.quieta = u; pr.inclina = lerp(0.05, 0.02, u); pr.cabeza = { giro: lerp(-0.05, 0.05, u), asiente: lerp(0.26, 0.02, u) + 0.06 * v, ladea: lerp(0.05, 0.02, u) + 0.05 * v }; pr.ojos = { abiertos: 1, x: 0, y: lerp(-0.7, 0.05, u), feliz: 0.1 * v }; pr.cejas = { alto: lerp(0.2, 1, u) - 0.6 * v, ang: lerp(0.2, 0.35, u) }; pr.boca = { sonrisa: lerp(0.05, -0.05, u) + 0.4 * v, abierta: 0, ancho: lerp(0.95, 0.8, u) + 0.2 * v }; } };
    if (pa === "P1d") alza(T.p1d - 0.06, "pa4"); if (pa === "P2b") alza(T.p2b - 0.3, "pa4b");
    HAB(pr, t, [["pa2"], ["pa4"], ["pa4b", "pa4"]]);
    return pr;
  }
  if (t < T.p4) {
    // P3: despeinada y orgullosa, el cuaderno en alto
    Object.assign(pr, { giro: 1.05, enAlto: 1, inclina: -0.02, manoD: [-0.4, 0.56 + 0.02 * Math.sin(t * 5), 0.24], codoD: [-1, -0.5, -0.1], manoI: [0.22, 0.42, 0.36], codoI: [0.9, -0.7, -0.1] });
    pr.cabeza = { giro: 0.04, asiente: -0.03, ladea: -0.05 }; pr.ojos = { abiertos: 1, x: 0, y: 0.05, feliz: 0.35 }; pr.cejas = { alto: 0.9, ang: 0.35 }; pr.boca = { sonrisa: 0.9, abierta: 0, ancho: 1.1 }; HAB(pr, t, [["pa6"]], 0.7); return pr;
  }
  if (t < P2) {
    if (pa === "P4") { // dibuja la flecha en el almanaque con la derecha
      const u = eio(sg(t, T.marca, T.marca + TRAZO)); Object.assign(pr, { x: PALM.x - 0.1 * u, z: PALM.z, giro: PALM.giro, inclina: 0.08, marca: 1, manoI: [0.24, 0.3, 0.24], codoI: [0.9, -0.7, -0.1] }); pr.cabeza = { giro: 0.05, asiente: 0.04 + 0.04 * u, ladea: 0.04 }; pr.ojos = { abiertos: 1, x: 0, y: -0.1, feliz: 0.2 }; pr.cejas = { alto: 0.6, ang: 0.3 }; pr.boca = { sonrisa: 0.3, abierta: 0, ancho: 0.9 }; return pr; }
    // P4b: la pregunta, sincera, con el almanaque al lado
    Object.assign(pr, { x: 1.0, z: PALM.z + 0.12, giro: 0.14, marcaMano: 1, inclina: 0.05, manoI: [0.2, 0.32, 0.4], codoI: [0.9, -0.7, -0.1], manoD: [-0.24, 0.33, 0.34], codoD: [-0.9, -0.6, -0.1] });
    const u = sg(t, T.pa8 + 1.2, T.pa8 + 1.5); pr.cabeza = { giro: 0.05, asiente: 0.0, ladea: lerp(0.05, 0.13, u) }; pr.ojos = { abiertos: 1, x: 0, y: 0.05, feliz: 0.15 }; pr.cejas = { alto: lerp(0.8, 1.05, u), ang: 0.6 }; pr.boca = { sonrisa: 0.35, abierta: 0, ancho: 0.95 }; HAB(pr, t, [["pa8"]], 0.62); return pr;
  }
  // ---- parte 2: tranquila ----
  pr.ojos = { abiertos: 1, x: 0, y: 0, feliz: 0.3 }; pr.cejas = { alto: 0.4, ang: 0.25 }; pr.boca = { sonrisa: 0.6, abierta: 0, ancho: 1.05 };
  if (t < T.q3) { // Q2: cierra las cajas
    const w = Math.sin((t - T.q2) * 5.5) * 0.03; pr.cierraCaja = 1; pr.manoI = [0.2, 0.62 + w, 0.4]; pr.manoD = [-0.12, 0.62 - w, 0.42]; pr.codoI = [0.9, -0.5, -0.1]; pr.codoD = [-0.9, -0.5, -0.1]; pr.cabeza = { giro: 0.1, asiente: 0.22, ladea: 0.05 }; pr.ojos.y = -0.4;
    if (t > T.mi13 + 0.9) { const u = eio(sg(t, T.mi13 + 0.9, T.mi13 + 1.2)); pr.cabeza = { giro: lerp(0.1, 0.55, u), asiente: lerp(0.22, 0.04, u), ladea: 0.06 }; pr.ojos = { abiertos: 1, x: 0.4 * u, y: lerp(-0.4, 0, u), feliz: 0.35 }; }
    HAB(pr, t, [["pa14"]]); return pr;
  }
  if (t < T.q3p) { // Q3: la vista en la tablet
    pr.manoI = [0.22, 0.57, 0.36]; pr.manoD = [-0.14, 0.56, 0.38]; pr.codoI = [1, -0.12, -0.15]; pr.codoD = [-1, -0.12, -0.15]; if (pa === "Q3b") { pr.manoI = [0.23, 0.5, 0.27]; pr.manoD = [-0.21, 0.49, 0.28]; pr.codoI = [0.3, -1, -0.1]; pr.codoD = [-0.3, -1, -0.1]; } pr.cabeza = { giro: pa === "Q3" ? 0.16 : 0.4, asiente: 0.28, ladea: 0.04 }; pr.ojos = { abiertos: 0.95, x: 0.3, y: -0.6, feliz: 0.1 }; pr.cejas = { alto: 0.5, ang: 0.45 }; pr.boca = { sonrisa: 0.4, abierta: 0, ancho: 1 }; HAB(pr, t, [["pa16"]]); return pr; }
  const mira = (P, y = 1.62) => { const m = mirar(pr.x, pr.z, pr.giro, V3(P.x, y, P.z)); pr.cabeza = { ...m.cabeza, asiente: m.cabeza.asiente - 0.02 }; pr.ojos = { ...m.ojos, abiertos: 1, feliz: 0 }; };
  if (t < T.q3e) { // levanta la vista de a poco: la corona
    const u = eio(sg(t, T.q3p + 0.05, T.q3p + 0.5)); pr.manoI = [0.22, 0.57, 0.36]; pr.manoD = [-0.14, 0.56, 0.38]; pr.codoI = [1, -0.12, -0.15]; pr.codoD = [-1, -0.12, -0.15]; if (pa === "Q3b") { pr.manoI = [0.23, 0.5, 0.27]; pr.manoD = [-0.21, 0.49, 0.28]; pr.codoI = [0.3, -1, -0.1]; pr.codoD = [-0.3, -1, -0.1]; } pr.cabeza = { giro: lerp(0.16, 0.03, u), asiente: lerp(0.3, -0.13, u), ladea: 0.03 }; pr.ojos = { abiertos: 1, x: lerp(0.3, 0, u), y: lerp(-0.6, 0.45, u), feliz: 0 }; pr.cejas = { alto: lerp(0.2, 1.25, u), ang: 0.3 }; pr.boca = { sonrisa: 0, abierta: 0.32 * u, ancho: lerp(1, 0.72, u) }; return pr; }
  if (t < T.q3r) { pr.apunta = t < T.q3t ? eio(sg(t, T.pa18 + 0.1, T.pa18 + 0.4)) : 1; mira(RL.me, 1.5); pr.cejas = { alto: 0.9, ang: 0.45 }; pr.boca = { sonrisa: 0.15, abierta: 0, ancho: 0.95 }; HAB(pr, t, [["pa18"]]); return pr; }
  if (t < T.c) { const m = poseMelchor(t, pa); mira(m, 1.45); pr.ojos.feliz = 0.5; pr.cejas = { alto: 0.9, ang: 0.3 }; pr.boca = { sonrisa: 1, abierta: 0.25, ancho: 1.15 }; return pr; }
  // el cierre: a cámara, cálida
  Object.assign(pr, { x: -0.68, z: 0.35, giro: 0.36, inclina: 0.02, ...BRAZOS.costado }); pr.manoI = [0.17, 0.3, 0.33]; pr.codoI = [0.5, -1, -0.2]; pr.manoD = [-0.26, 0.33, 0.33]; pr.codoD = [-0.9, -0.6, -0.1];
  pr.cabeza = { giro: 0.02, asiente: -0.02, ladea: 0.06 }; pr.ojos = { abiertos: 1, x: 0, y: 0.05, feliz: 0.3 }; pr.cejas = { alto: 0.35, ang: 0.2 }; pr.boca = { sonrisa: 0.65, abierta: 0, ancho: 1.05 }; HAB(pr, t, [["pa20"]]); return pr;
}
// ---------- Mica ----------
function poseMica(t, pa) {
  const pr = { x: MI2.x, y: 0, z: MI2.z, giro: MI2.giro, inclina: 0.04, ...CARA.neutra, ...BRAZOS.costado, t }; pr.cejas = { alto: 0.5, ang: 0.4 }; pr.boca = { sonrisa: 0.1, abierta: 0, ancho: 1 };
  const aPao = (P) => { const m = mirar(pr.x, pr.z, pr.giro, V3(P.x + 0.1, 1.42, P.z)); pr.cabeza = m.cabeza; pr.ojos = { ...m.ojos, abiertos: 1, feliz: 0.1 }; };
  if (t < P2) { // P2: con otro celular; lee y mira a Paola
    pr.celular = 1; pr.manoI = [0.09, 0.5, 0.34]; pr.manoD = [-0.09, 0.5, 0.34]; const u = eio(sg(t, T.mi5 - 0.05, T.mi5 + 0.2)); aPao(PA); const c = pr.cabeza, o = pr.ojos; pr.cabeza = { giro: lerp(0, c.giro * 0.85, u), asiente: lerp(0.32, 0.05, u), ladea: 0.05 }; pr.ojos = { abiertos: 1, x: o.x * u, y: lerp(-0.6, 0, u) }; HAB(pr, t, [["mi5"]]); return pr; }
  if (t < T.q3) { pr.manoI = [0.2, 0.56, 0.34]; pr.manoD = [-0.2, 0.54, 0.34]; aPao(PA); pr.cabeza.giro *= 0.85; pr.cejas = { alto: 0.85, ang: 0.45, asim: 0.3 }; pr.boca.sonrisa = 0.25; HAB(pr, t, [["mi13"]]); return pr; }
  // Q3: quieta, con la boca abierta
  Object.assign(pr, pa === "Q3p" ? MI3P : pa === "Q3e" ? { x: -0.45, z: -1.1, giro: MI3.giro } : MI3); pr.manoI = [0.2, 0.5, 0.32]; pr.manoD = [-0.2, 0.5, 0.32]; const m = mirar(pr.x, pr.z, pr.giro, V3(RL.me.x, 1.6, RL.me.z)); pr.cabeza = m.cabeza; pr.ojos = { ...m.ojos, abiertos: 1 };
  const u = eio(sg(t, T.q3 + 0.5, T.q3 + 0.9)); pr.cejas = { alto: lerp(0.4, 1.2, u), ang: 0.35 }; pr.boca = { sonrisa: 0, abierta: 0.75 * u, ancho: lerp(1, 0.75, u) };
  if (t >= T.q3r) { const q = poseMelchor(t, pa), k = mirar(pr.x, pr.z, pr.giro, V3(q.x, 1.4, q.z), 1.48, 1.0); pr.cabeza = k.cabeza; pr.ojos = { ...k.ojos, abiertos: 1, feliz: 0.4 }; pr.boca = { sonrisa: 0.9, abierta: 0.4, ancho: 1.1 }; }
  return pr;
}
// ---------- los Reyes ----------
const reyBase = (P, t, f = 0) => ({ x: P.x, y: 0, z: P.z, giro: P.giro, inclina: 0.01, ...CARA.neutra, ...BRAZOS.costado, t: t + f, cabeza: { giro: 0, asiente: 0.02, ladea: 0.015 * Math.sin(t * 0.8 + f) }, ojos: { abiertos: 1, x: 0, y: 0, feliz: 0.1 }, cejas: { alto: 0.35, ang: 0.35 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 1 } });
const miraP = (pr, P, u = 1, y = 1.52, lim = 0.85) => { const m = mirar(pr.x, pr.z, pr.giro, V3(P.x, y, P.z), 1.52, lim); pr.cabeza = { giro: lerp(pr.cabeza.giro, m.cabeza.giro, u), asiente: lerp(pr.cabeza.asiente, m.cabeza.asiente, u), ladea: pr.cabeza.ladea }; pr.ojos = { ...pr.ojos, x: lerp(pr.ojos.x, m.ojos.x, u), y: lerp(pr.ojos.y, 0, u) }; };
const pulso = (t, a, b, r = 0.18) => eio(sg(t, a, a + r)) * (1 - eio(sg(t, b, b + r)));
const RIDE = (t) => { const u = sg(t, T.q3r - 0.04, T.c + 0.1); return { x: lerp(1.98, -0.98, u), z: 1.95 }; };
function poseMelchor(t, pa) {
  if (t < T.p4e + 0.01 || (t >= P2 && t < T.q2)) {
    const pr = reyBase(RD.me, t); pr.celular = 1; pr.manoI = [0.2, 0.45, 0.42]; pr.codoI = [0.9, -0.8, -0.1]; pr.manoD = [-0.27, 0.0, 0.16];
    pr.cabeza = { giro: 0.12, asiente: 0.11, ladea: 0.03 }; pr.ojos.y = -0.35; pr.ojos.x = 0.25; pr.cejas = { alto: 0.55, ang: 0.35 };
    if (t < T.p1b || (t >= P2 && t < T.q1i)) { pr.ojos.y = -0.12; pr.cabeza.asiente = 0.07; }
    if (pa === "P1c") { // mira a Gaspar, mira a Baltasar, contesta
      const a = pulso(t, T.p1c + 0.08, T.p1c + 0.32, 0.14), b = pulso(t, T.p1c + 0.4, T.me3 - 0.1, 0.16); pr.cabeza.giro += 0.5 * a + 0.78 * b; pr.ojos.x = 0.5 * a + 0.75 * b; pr.ojos.y = lerp(-0.35, 0, Math.max(a, b)); pr.cabeza.asiente = lerp(0.12, 0.02, Math.max(a, b)); }
    if (pa === "P2e") { pr.cejas = { alto: 0.3, ang: 0.6 }; pr.boca.sonrisa = -0.15; pr.cabeza.asiente = 0.2; pr.ojos.y = -0.6; }
    if (pa === "P3v") { pr.cabeza = { giro: 0.02, asiente: 0.05, ladea: 0.06 }; pr.ojos = { abiertos: 0.9, x: 0, y: -0.1, feliz: 0.2 }; pr.cejas = { alto: 0.5, ang: 0.65 }; pr.boca.sonrisa = 0.15; }
    if (pa === "P4c") { pr.manoI = [0.2, 0.33, 0.38]; pr.giro = 0.05; pr.cejas = { alto: 0.7, ang: 0.35 }; pr.boca.sonrisa = -0.05; pr.ojos.y = 0; pr.cabeza.asiente = 0.0; const b = 1 - eio(sg(t, T.ba9 - 0.18, T.ba9)); pr.cabeza.giro = lerp(0.6, 0.45, b); pr.ojos.x = lerp(0.6, 0.5, b); }
    if (pa === "Q1v") { pr.cabeza = { giro: 0.12, asiente: -0.02, ladea: 0.05 }; pr.ojos = { abiertos: 1, x: 0, y: 0, feliz: 0.45 }; pr.cejas = { alto: 1, ang: 0.4 }; pr.boca = { sonrisa: 0.95, abierta: 0, ancho: 1.1 }; }
    if (pa === "Q1b") { pr.giro = 0.35; miraP(pr, RD.ba); pr.cejas = { alto: 0.6, ang: 0.6 }; }
    HAB(pr, t, [["me1"], ["me3"], ["me7"], ["me1b", "me1"], ["me10"], ["me11"]], 0.85); return pr;
  }
  if (t < T.q3r) { // en el local
    const u = eio(sg(t, T.q3 - 0.1, T.q3 + 0.55)), pr = reyBase(RL.me, t); pr.x += 0.55 * (1 - u); pr.z -= 0.5 * (1 - u); pr.paso = (1 - u) * 0.8; miraP(pr, PA, 1, 1.45); pr.manoI = [0.22, 0.24, 0.26]; pr.manoD = [-0.22, 0.24, 0.26]; pr.codoI = [0.9, -0.7, -0.1]; pr.codoD = [-0.9, -0.7, -0.1];
    if (pa === "Q3") { pr.giro = -0.92; pr.cabeza = { giro: -0.3, asiente: 0.06, ladea: 0.02 }; pr.ojos.x = -0.5; }
    if (pa === "Q3m") { pr.cejas = { alto: 0.35, ang: 0.2 }; pr.boca.sonrisa = 0.1; pr.cabeza = { giro: 0.0, asiente: 0.02, ladea: 0 }; pr.ojos = { abiertos: 1, x: 0, y: -0.05, feliz: 0 }; }
    if (pa === "Q3t") { // mira a Gaspar, mira a Baltasar; los dos miran para otro lado
      const a = pulso(t, T.q3t + 0.04, T.q3t + 0.26, 0.14), b = pulso(t, T.q3t + 0.34, T.me19 - 0.12, 0.14); pr.giro = -0.35; pr.cabeza = { giro: -0.12 + 0.55 * a + 0.85 * b, asiente: 0.04 + 0.12 * sg(t, T.me19 - 0.1, T.me19 + 0.1), ladea: 0.03 }; pr.ojos = { abiertos: 1, x: 0.6 * Math.max(a, b) - 0.25 * (1 - Math.max(a, b)), y: 0, feliz: 0 }; pr.cejas = { alto: 0.75, ang: 0.75 }; pr.boca.sonrisa = 0.05; }
    HAB(pr, t, [["me15"], ["me17"]], 0.85); HAB(pr, t, [["me19"]], 0.6); return pr;
  }
  const q = RIDE(t), pr = reyBase({ ...q, giro: -Math.PI / 2 }, t); Object.assign(pr, { y: 0.105, monta: 1, vuelo: 0.95, inclina: 0.14, respira: 0, ladea: 0.02 * Math.sin(t * 9) }); pr.cabeza = { giro: 0.8, asiente: -0.08, ladea: 0.06 }; pr.ojos = { abiertos: 1, x: 0.3, y: 0.05, feliz: 0.5 }; pr.cejas = { alto: 1, ang: 0.35 }; pr.boca = { sonrisa: 1, abierta: 0.75, ancho: 1.15 }; return pr;
}
function poseGaspar(t, pa) {
  if (t < T.q2) {
    const pr = reyBase(RD.ga, t, 1.3); pr.cejas = { alto: 0.3, ang: 0.25 };
    if (pa === "P1c") { const a = pulso(t, T.p1c + 0.08, T.p1c + 0.7); miraP(pr, RD.me, a); pr.cejas.alto = 0.3 + 0.4 * a; } else if (pa === "P4c") { const b = eio(sg(t, T.ba9 - 0.18, T.ba9)); miraP(pr, b < 0.5 ? RD.me : RD.ba, b < 0.5 ? 1 - 2 * b : 2 * b - 1, 1.55, 0.7); pr.cejas = { alto: 0.8, ang: 0.35, asim: 0.3 }; pr.boca.sonrisa = -0.1; } else miraP(pr, RD.me, 0.75, 1.3);
    if (pa === "Q1v") { pr.boca = { sonrisa: 0.95, abierta: 0, ancho: 1.1 }; pr.cejas.alto = 0.9; } return pr;
  }
  const u = eio(sg(t, T.q3 - 0.05, T.q3 + 0.62)), pr = reyBase(RL.ga, t, 1.3); pr.x += 0.4 * (1 - u); pr.z -= 0.6 * (1 - u); pr.paso = (1 - u) * 0.8; miraP(pr, PA, 0.8, 1.45);
  if (pa === "Q3t") { pr.giro = -0.25; const b = eio(sg(t, T.q3t + 0.26, T.q3t + 0.42)); pr.cabeza = { giro: lerp(-0.3, 0.45, b), asiente: lerp(0.02, -0.34, b), ladea: 0.05 }; pr.ojos = { abiertos: 1, x: lerp(-0.4, 0.5, b), y: 0.7 * b }; pr.boca = { sonrisa: 0, abierta: 0.12 * b, ancho: 0.65 }; pr.cejas = { alto: 0.9, ang: 0.3 }; }
  if (t >= T.q3r) { miraP(pr, RIDE(t), 1, 1.4, 1.1); pr.giro = -0.6; pr.boca = { sonrisa: 0.9, abierta: 0.2, ancho: 1.1 }; } return pr;
}
function poseBaltasar(t, pa) {
  if (t < T.q2) {
    const pr = reyBase(RD.ba, t, 2.1); pr.cejas = { alto: 0.4, ang: 0.3 };
    if (pa === "P1c") { const a = pulso(t, T.p1c + 0.34, T.p1c + 0.95), n = pulso(t, T.p1c + 0.5, T.p1c + 0.64, 0.1); miraP(pr, RD.me, a); pr.cabeza.asiente += 0.2 * n; pr.boca.sonrisa = 0.4; }
    else if (pa === "P4c") { const b = eio(sg(t, T.ba9 - 0.3, T.ba9 - 0.06)); miraP(pr, RD.ga, 1 - b, 1.55, 0.7); pr.giro = -0.12; pr.cejas = { alto: lerp(0.7, 0.45, b), ang: 0.25, asim: 0.2 }; pr.boca.sonrisa = 0.12; if (b > 0) { pr.cabeza = { giro: lerp(pr.cabeza.giro, 0.0, b), asiente: 0.03, ladea: 0.02 }; pr.ojos = { abiertos: 1, x: 0, y: 0, feliz: 0.15 * b }; } }
    else if (pa === "Q1b") { miraP(pr, RD.me, 0.35, 1.4); pr.cejas = { alto: 0.6, ang: 0.25 }; pr.boca.sonrisa = 0.45; pr.manoD = [-0.3, 0.42, 0.3]; pr.codoD = [-0.9, -0.6, -0.1]; pr.manoD = [-0.33, lerp(-0.05, 0.42, eio(sg(t, T.ba12 - 0.05, T.ba12 + 0.2))), 0.3]; }
    else miraP(pr, RD.me, 0.75, 1.3);
    if (pa === "Q1v") { pr.boca = { sonrisa: 0.9, abierta: 0, ancho: 1.1 }; pr.cejas.alto = 0.8; }
    HAB(pr, t, [["ba9"], ["ba12"]], 0.85); return pr;
  }
  const u = eio(sg(t, T.q3 + 0.0, T.q3 + 0.7)), pr = reyBase(RL.ba, t, 2.1); pr.x += 0.3 * (1 - u); pr.z -= 0.6 * (1 - u); pr.paso = (1 - u) * 0.8; miraP(pr, PA, 0.7, 1.45);
  if (pa === "Q3t") { pr.giro = -0.45; const b = eio(sg(t, T.q3t + 0.44, T.q3t + 0.6)); pr.cabeza = { giro: lerp(-0.25, 0.75, b), asiente: lerp(0.02, -0.3, b), ladea: -0.04 }; pr.ojos = { abiertos: 1, x: lerp(-0.4, 0.6, b), y: 0.7 * b }; pr.boca = { sonrisa: -0.05, abierta: 0, ancho: 0.8 }; pr.cejas = { alto: 0.9, ang: 0.25 }; }
  if (t >= T.q3r) { miraP(pr, RIDE(t), 1, 1.4, 1.1); pr.giro = -0.8; pr.boca = { sonrisa: 0.9, abierta: 0, ancho: 1.1 }; } return pr;
}
// ---------- el camello ----------
function poseCamello(t, pa) {
  if (t < T.q2) {
    const c = { ...CAMD, t, mastica: 1, parpado: 0.4 + 0.45 * Math.max(0, Math.sin(t * 1.7) - 0.93) / 0.07, gira: -0.12 + 0.08 * Math.sin(t * 0.7), asiente: 0.1, mira: [0.2, -0.2] };
    if (pa === "P2e") return { ...c, mastica: 0, parpado: 1, asiente: 0.42 + 0.03 * Math.sin(t * 2.6), ladea: 0.16 };
    if (pa === "P4c") return { ...c, y: c.y - 1.5 * eio(sg(t, T.ba9 - 0.34, T.ba9 + 0.0)), mastica: 1 - sg(t, T.ba9 - 0.1, T.ba9), gira: 0.1 };
    if (pa === "Q1b") return { ...c, y: c.y - 0.95 };
    if (pa === "P4e") { const d = t - T.p4e, u = 1, n = d > 0.3 ? Math.sin((d - 0.3) * 13) * 0.4 * (1 - sg(d, 0.9, 1.03)) : 0; return { ...c, mastica: 0, giro: 0, gira: lerp(-0.25, 0, u) + n, asiente: 0.0, parpado: 0.34, mira: [-n * 0.9, 0.05], ladea: n * 0.12 }; }
    return c;
  }
  const c = { ...CAML, t, mastica: 1, parpado: 0.38, gira: 0.1, asiente: 0.12, mira: [0.2, 0] }; const u = eio(sg(t, T.q3 + 0.1, T.q3 + 0.8)); c.z -= 0.9 * (1 - u); c.mastica = pa === "QC" ? 1 : 0.6;
  if (t >= T.q3r && t < T.c) { const q = RIDE(t); c.gira = cl(Math.atan2(q.x - c.x, q.z - c.z), -0.9, 0.9); c.asiente = 0.22; c.parpado = 0.2; c.mira = [0, -0.2]; }
  if (pa === "QC") { c.gira = 0.12; c.asiente = 0.1 + 0.03 * Math.sin(t * 3); c.pasto = 1; }
  return c;
}
