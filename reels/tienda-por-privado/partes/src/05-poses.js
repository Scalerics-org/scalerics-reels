// ================= POSICIONES =================
const D_IN = { x: 0.14, z: -0.42 }, G_IN = { x: 0.7, z: -0.42 };      // adentro: el que abre (izquierda) y el que pasa primero (derecha)
const HOST0 = { x: 0.5, z: 0.52 }, HOST1 = { x: 0.74, z: 0.52 };      // el que corre la tela: antes y después de abrir
const INV = { x: -0.42, z: 0.86 };                                    // el invitado, a la izquierda
const GS = { x: LX - 0.42, z: -0.42 };                                // Graciela en el sillón
const FILA = [[0.18, 0.6], [-0.48, 0.6], [-1.16, 0.6], [-1.21, 1.95], [-0.71, 1.9], [-0.2, 1.9], [0.31, 1.84], [0.81, 1.9]];      // (r2) en S; los de atrás, en los huecos de adelante

// ================= POSES =================
const bocaVoz = (p, t, t0, env, k = 0.7) => {
  if (!p.boca) p.boca = { sonrisa: 0.1, abierta: 0, ancho: 1 }; if (!p.ojos) p.ojos = { abiertos: 1 };
  if (env && t >= t0 && t < t0 + env.length / 30) { const i = Math.floor((t - t0) * 30), f = (t - t0) * 30 - i; const e = lerp(env[i] ?? 0, env[i + 1] ?? 0, f); p.boca.abierta = Math.max(p.boca.abierta ?? 0, cl(e * 1.1 - 0.05) * k); }
  { const h = sg(t, t0 - 0.12, t0) * (1 - sg(t, t0 + env.length / 30, t0 + env.length / 30 + 0.15)); if (h > 0) p.boca.sonrisa = lerp(p.boca.sonrisa ?? 0, Math.min(p.boca.sonrisa ?? 0, 0.08), h); }   // hablando, el arco de la sonrisa se apaga (sin boca doble)
  if (t >= t0 - 0.05 && t < t0 + env.length / 30 + 0.05) p.ojos.abiertos = Math.max(p.ojos.abiertos ?? 1, 0.85);   // hablando, nunca con los ojos cerrados
};
function aCuerpo(per, w) { per.raiz.updateMatrixWorld(true); const v = per.cuerpo.worldToLocal(w.clone()); return [v.x, v.y, v.z]; }
// mirar a un punto del mundo: giro y cabeceo de la cabeza en el espacio del personaje parado en (x, z) con giro g
function mirar(x, z, g, w, alto = 1.48, lim = 0.75) {
  const dx = w.x - x, dz = w.z - z;
  const lx = dx * Math.cos(g) - dz * Math.sin(g), lz = dx * Math.sin(g) + dz * Math.cos(g);
  const giro = cl(Math.atan2(lx, lz), -lim, lim), asiente = cl(Math.atan2(alto - w.y, Math.hypot(dx, dz)), -0.4, 0.6);
  return { cabeza: { giro, asiente, ladea: 0.02 }, ojos: { x: cl(giro * 0.5, -0.6, 0.6), y: cl(-asiente * 0.8, -0.8, 0.4) } };
}
const caraDe = (per) => { per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(0, 0.2, 0.25)); };
const E_ = {
  neutra: { ojos: { feliz: 0.05 }, cejas: { alto: 0.2, ang: 0.15 }, boca: { sonrisa: 0.12, ancho: 0.95 } },
  amable: { ojos: { feliz: 0.25 }, cejas: { alto: 0.35, ang: 0.15 }, boca: { sonrisa: 0.5, ancho: 1.02 } },
  seria: { ojos: { feliz: 0 }, cejas: { alto: 0.3, ang: 0.3 }, boca: { sonrisa: -0.05, ancho: 0.88 } },
  duda: { ojos: { feliz: 0 }, cejas: { alto: 0.6, ang: 0.45 }, boca: { sonrisa: -0.05, ancho: 0.86 } },
  cansada: { ojos: { abiertos: 0.72, feliz: 0 }, cejas: { alto: 0.15, ang: 0.7 }, boca: { sonrisa: -0.2, ancho: 0.9 } },
  sorpresa: { ojos: { feliz: 0 }, cejas: { alto: 1.0, ang: 0.3 }, boca: { sonrisa: 0.05, abierta: 0.25, ancho: 0.8 } },
  feliz: { ojos: { feliz: 0.4 }, cejas: { alto: 0.8, ang: 0.15 }, boca: { sonrisa: 0.9, ancho: 1.08 } },
};
const cara = (pr, e) => { pr.ojos = { x: 0, y: 0, ...pr.ojos, abiertos: 1, ...e.ojos }; pr.cejas = { ...e.cejas }; pr.boca = { abierta: 0, ...e.boca }; return pr; };
const CODO_I = [0.9, -0.65, -0.15], CODO_D = [-0.9, -0.65, -0.15];
const BASE = (x, z, giro, t, e = E_.neutra) => cara({ x, y: 0, z, giro, inclina: 0.02, ...BRAZOS.costado, t, cabeza: { giro: 0, asiente: 0.02, ladea: 0.02 }, ojos: { x: 0, y: 0 } }, e);
const ver = (pr, P, u = 1, y = 1.46, lim = 0.85, K = 0.5) =>   /* K: la cabeza gira solo una parte y los ojos hacen el resto (que no queden de perfil) */ { const m = mirar(pr.x, pr.z, pr.giro, V3(P.x, y, P.z), 1.46, lim); m.cabeza.giro *= K; m.ojos.x = cl(m.ojos.x * 1.5, -0.75, 0.75); pr.cabeza = { giro: lerp(pr.cabeza.giro, m.cabeza.giro, u), asiente: lerp(pr.cabeza.asiente, m.cabeza.asiente, u), ladea: pr.cabeza.ladea }; pr.ojos = { ...pr.ojos, x: lerp(pr.ojos.x, m.ojos.x, u), y: lerp(pr.ojos.y, m.ojos.y, u) }; return pr; };
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, T[t0], ENV[k ?? t0], f); return p; };
const fin_ = (k, v = k) => T[k] + LEN[v];
const pulso = (t, a, b, r = 0.16) => eio(sg(t, a, a + r)) * (1 - eio(sg(t, b, b + r)));
const L3 = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));
const CAMP = { x: 0.07, z: 5.32 };   // hacia la cámara del encuadre madre

// ---- la entrada: EL MISMO gesto en P1, P2, P4 (Paola) y Q4 (Graciela). a = cuando empieza a correr la tela ----
const AB = 0.4, PASA = [0.24, 0.78], SIGUE = [0.5, 0.98], CIE = 0.9, CI = 0.34;
const tramo = (pts, u) => { const n = pts.length - 1, k = Math.min(n - 1, Math.floor(u * n)), f = suave(u * n - k); const p0 = pts[Math.max(0, k - 1)], p1 = pts[k], p2 = pts[k + 1], p3 = pts[Math.min(n, k + 2)], h = u * n - k; const cr = (i) => 0.5 * (2 * p1[i] + (p2[i] - p0[i]) * h + (2 * p0[i] - 5 * p1[i] + 4 * p2[i] - p3[i]) * h * h + (3 * p1[i] - p0[i] - 3 * p2[i] + p3[i]) * h * h * h); return [cr(0), cr(1), 0 * f]; };
// el que corre la tela: la mano va con la tela hasta que se abre, después invita a pasar y sigue al invitado
function poseHost(t, a, e = E_.amable) {
  const u = eio(sg(t, a, a + AB)), v = sg(t, a + SIGUE[0], a + SIGUE[1]), pr = BASE(lerp(HOST0.x, HOST1.x, u), HOST0.z, lerp(-0.3, -0.42, u), t, e);
  ver(pr, INV, 1, 1.42); pr.suelta = eio(sg(t, a + AB * 0.55, a + AB + 0.12)); pr.toma = 1;
  if (v > 0) { const s = eio(v), [x, z] = tramo([[HOST1.x, HOST1.z], [0.42, 0.3], [0.26, -0.12], [D_IN.x, D_IN.z]], s); pr.x = x; pr.z = z; pr.giro = lerp(-0.42, -Math.PI * 0.9, suave(sg(v, 0, 0.75))); if (v > 0.9) pr.giro = -Math.PI * 0.9; pr.paso = 0.75 * Math.sin(Math.PI * cl(v)); pr.pasoVel = 13; pr.cabeza = { giro: 0, asiente: 0.03, ladea: 0 }; pr.ojos = { ...pr.ojos, x: 0, y: 0 }; pr.toma = 0; }
  return pr;
}
function poseInvitado(t, a, e = E_.amable, P0 = INV, g0 = 0.34) {
  const v = sg(t, a + PASA[0], a + PASA[1]), pr = BASE(P0.x, P0.z, g0, t, e); ver(pr, HOST0, 1, 1.46);
  if (v > 0) { const s = eio(v), [x, z] = tramo([[P0.x, P0.z], [0.06, 0.42], [0.3, -0.05], [G_IN.x, G_IN.z]], s); pr.x = x; pr.z = z; pr.giro = lerp(g0, 2.6, eio(sg(v, 0, 0.4))); pr.paso = 0.8 * Math.sin(Math.PI * v); pr.pasoVel = 13; pr.cabeza = { giro: 0, asiente: 0.03, ladea: 0 }; pr.ojos = { ...pr.ojos, x: 0, y: 0 }; }
  return pr;
}
// quietos adentro, uno hacia el otro (abajo de la tela se ven los zapatos)
const adentro = (P, g, t) => BASE(P.x, P.z, g, t);
// cuánto está abierta la tela
function cortU(t) {
  let u = 0; for (const a of [T.ab1, T.ab4, T.ab5]) u = Math.max(u, eio(sg(t, a, a + AB)) * (1 - eio(sg(t, a + CIE, a + CIE + CI))));
  if (t >= T.p2 && t < T.p3) u = Math.max(1 - eio(sg(t, T.p2 + 0.24, T.p2 + 0.62)), eio(sg(t, T.ab2, T.ab2 + AB)));
  if (t >= T.q3 && t < T.q4) u = bk(sg(t, T.q3 + 0.06, T.q3 + 0.34)) * 1.0;
  return cl(u, 0, 1.02);
}
// ---------- Paola ----------
function posePaola(t, pa) {
  if (pa === "P1") return SPK(Object.assign(poseHost(t, T.ab1), {}), ["pa2"]);
  if (pa === "P1p" || pa === "P4p") return adentro(D_IN, 1.15, t);
  if (pa === "P2") { const pr = poseHost(Math.min(t, T.ab2 + SIGUE[0] - 0.01), T.ab2); pr.t = t; const u = 1 - eio(sg(t, T.p2 + 0.24, T.p2 + 0.62)); if (t < T.ab2) { pr.x = lerp(HOST0.x, HOST1.x, u); pr.suelta = 0; pr.giro = lerp(-0.2, -0.3, u); ver(pr, { x: -0.55, z: 0.8 }); } pr.lleva = 1; pr.s = 0.52; if (t < T.ab2) pr.toma = eio(sg(t, T.ab2 - 0.34, T.ab2 - 0.02)) + (1 - sg(t, T.p2, T.p2 + 0.24)) * 1; pr.toma = cl(pr.toma); pr.suelta = 0; pr.x += 0.17 * (1 - eio(sg(t, T.ab2, T.ab2 + AB))) * (1 - u); return SPK(pr, ["pa2b", "pa2"]); }
  if (pa[0] === "S") { // al oído: la mano tapa el costado, media boca a la vista
    const pr = BASE(RX - 0.4, 0, 0.8, t, E_.neutra); pr.inclina = 0.1; pr.oido = 1; pr.cabeza = { giro: 0.02, asiente: 0.03, ladea: 0.03 }; pr.ojos.x = 0.3; pr.cejas = { alto: 0.45, ang: 0.3 }; pr.boca.ancho = 0.85; return SPK(pr, ["pa3", "pa3", 0.5], ["pa3b", "pa3", 0.5]);
  }
  if (pa === "P3" || pa === "P3v") return adentro(D_IN, 1.15, t);
  if (pa === "P4" || pa === "P4c" || pa === "P4b") {
    const m = { x: -0.45, z: 0.86 }, apo = 1 - eio(sg(t, T.ab4 - 0.3, T.ab4 - 0.02)), pr = poseHost(t, T.ab4, E_.cansada); pr.vaso = 1;
    if (t < T.ab4) { // apoyada en el marco, con el vaso; después mira a un lado y al otro
      pr.x = lerp(HOST0.x, 0.64, apo); pr.z = lerp(HOST0.z, 0.46, apo); pr.giro = lerp(-0.3, -0.12, apo); pr.ladea = -0.07 * apo; pr.toma = 1 - apo; pr.cabeza = { giro: 0, asiente: 0.06, ladea: -0.05 }; pr.ojos = { ...pr.ojos, x: 0, y: -0.05 }; ver(pr, m, eio(sg(t, T.mi7 - 0.1, T.mi7 + 0.25)));
      const a = pulso(t, T.mira, T.mira + 0.26), b = pulso(t, T.mira + 0.34, T.mira + 0.6), q = eio(sg(t, T.mira - 0.05, T.mira + 0.1)) * (1 - eio(sg(t, T.mira + 0.62, T.mira + 0.8))); pr.cabeza.giro = lerp(pr.cabeza.giro, 0, q) - 0.75 * a + 0.75 * b; pr.ojos.x = lerp(pr.ojos.x, 0, q) - 0.6 * a + 0.6 * b; if (t > T.mira) { pr.cejas = { alto: 0.45, ang: 0.35 }; pr.ojos.abiertos = 0.95; }
    }
    return SPK(pr, ["pa8", "pa8", 0.5]);
  }
  // ---- parte 2 ----
  if (pa === "Q2" || pa === "Q2b") {
    const w = { x: 0.44, z: 0.8 }, pr = BASE(pa === "Q2" ? -0.32 : -0.3, pa === "Q2" ? 0.5 : 0.42, 0.2, t, E_.amable); ver(pr, w, 1);
    const g = eio(sg(t, T.gira - 0.28, T.gira)) * (1 - eio(sg(t, T.gira + 0.1, T.gira + 0.3))); if (pa === "Q2" && g > 0) { pr.etiq = g; pr.cabeza = { giro: lerp(pr.cabeza.giro, -0.75, g), asiente: lerp(pr.cabeza.asiente, 0.24, g), ladea: 0.03 }; pr.ojos.x = lerp(pr.ojos.x, -0.5, g); pr.ojos.y = -0.3 * g; }
    if (pa === "Q2") { pr.manoD = [-0.1, 0.27, 0.3]; pr.codoD = CODO_D; }
    if (pa === "Q2b") { pr.manoD = [-0.27, 0.05, 0.16]; if (t > T.pa13 - 0.1) { const u = eio(sg(t, T.pa13 - 0.1, T.pa13 + 0.2)); pr.cabeza.ladea = 0.1 * u; pr.ojos.feliz = 0.45; } }
    return SPK(pr, ["pa13"]);
  }
  if (pa === "Q3" || pa === "Q3b") { const pr = BASE(pa === "Q3b" ? 0.94 : 0.86, 0.62, -0.3, t, E_.amable); pr.boca.sonrisa = 0.7; ver(pr, { x: -0.3, z: 0.7 }, 0.8); return SPK(pr, ["pa15"]); }
  if (pa === "Q4") { // ahora es ella la invitada
    const pr = poseInvitado(t, T.ab5, E_.amable, { x: t < T.pau ? -0.3 : -0.215, z: 0.5 }, 0.34); if (t < T.ab5 + PASA[0]) { ver(pr, HOST0, 1, 1.44); if (t > T.pa17 && t < T.g18) { pr.cejas = { alto: 0.75, ang: 0.3 }; pr.boca.sonrisa = 0.75; } if (t >= T.g18) pr.cejas = { alto: 0.9, ang: 0.35 }; { const a = pulso(t, T.pau + 0.1, T.pau + 0.3, 0.13), b = pulso(t, T.pau + 0.38, T.pau + 0.62, 0.13); pr.ojos.x = lerp(pr.ojos.x, 0.85, a); pr.cabeza.giro = lerp(pr.cabeza.giro, -0.75, b); pr.ojos.x = lerp(pr.ojos.x, -0.85, b); }   /* (r2) Paola sigue las miradas de Graciela: así se entiende a quién mira */ const c = pulso(t, T.pa17, T.pa17 + 0.7, 0.2); pr.manoI = L3(pr.manoI, [0.2, 0.42, 0.34], c); pr.manoD = L3(pr.manoD, [-0.2, 0.42, 0.34], c); pr.codoI = CODO_I; pr.codoD = CODO_D; }
    if (t > T.ab5 + PASA[1]) { pr.giro = -1.15; }
    return SPK(pr, ["pa17"]);
  }
  // el cierre: a cámara, la lámpara prendida en la mano
  const pr = BASE(0.36, 0.95, -0.02, t, E_.amable); pr.cierre = 1; pr.ojos = { ...pr.ojos, x: 0.02, y: 0.08 }; pr.cabeza = { giro: -0.02, asiente: -0.02, ladea: 0.06 }; { const g = eio(sg(t, T.palabra + 0.5, T.palabra + 0.8)); pr.cejas = { alto: 0.42 + 0.12 * g, ang: 0.2, asim: 0 }; pr.ojos.feliz = 0.35; pr.cabeza.ladea = 0.04 + 0.03 * g; } SPK(pr, ["pa20"]); pr.boca.sonrisa = 0.7; pr.boca.ancho = 1.06; return pr;   // (r1) sonríe todo el cierre
}
// ---------- Graciela ----------
function poseGraciela(t, pa) {
  if (pa === "P1") { const pr = poseInvitado(t, T.ab1); pr.lampara = 1; if (t < T.ab1 + PASA[0]) pr.cabeza.giro = Math.min(pr.cabeza.giro, 0.28); return SPK(pr, ["g1"]); }
  if (pa === "P1p") return adentro(G_IN, -1.15, t);
  if (pa === "S1") { const pr = BASE(RX + 0.37, 0.02, -0.16, t, E_.seria); pr.lampara = 1; const a = pulso(t, fin_("pa3") + 0.02, fin_("pa3") + 0.2, 0.14); pr.cabeza = { giro: -0.1, asiente: 0.04 + 0.16 * a, ladea: 0.07 }; pr.ojos.x = lerp(-0.35, 0, sg(t, fin_("pa3"), T.g4)); pr.cejas = { alto: 0.55, ang: 0.35 }; if (t > T.g4 - 0.1) { pr.cabeza.giro = -0.32; pr.ojos.x = -0.5; } return SPK(pr, ["g4", "g4", 0.5]); }
  if (pa === "P2") { // sale; Walter le pregunta; abre la boca, la cierra, mira a Paola
    const u = eo(sg(t, T.p2 - 0.1, T.p2 + 0.34)), pr = BASE(lerp(0.2, 0.03, u), lerp(-0.25, 0.56, u), -0.16, t, E_.seria); pr.paso = 0.6 * (1 - u); const W = { x: -0.58, z: 0.9 }; ver(pr, W, 1, 1.5);
    const ab = pulso(t, fin_("w5") + 0.08, fin_("w5") + 0.26, 0.1), mp = pulso(t, fin_("w5") + 0.3, T.g6 - 0.12, 0.14); pr.boca.abierta = 0.3 * ab; pr.boca.ancho = 0.88; ver(pr, { x: 0.6, z: 0.52 }, mp, 1.5); pr.cejas = { alto: 0.35 + 0.4 * Math.max(ab, mp), ang: 0.4 };
    pr.manoI = [0.07, 0.24, 0.3]; pr.manoD = [-0.07, 0.25, 0.3]; pr.codoI = CODO_I; pr.codoD = CODO_D; if (t > fin_("g6")) ver(pr, { x: 0.5, z: 0.52 }, eio(sg(t, fin_("g6"), fin_("g6") + 0.25)) * 0.6); return SPK(pr, ["g6"]); }
  if (pa === "Q1" || pa === "Q1v") { const pr = { ...BASE(GS.x, GS.z, 0.12, t, E_.amable), y: -0.08, sentado: 1, inclina: 0.06, ...BRAZOS.celular }; pr.celu = 1; pr.cabeza = { giro: 0.04, asiente: 0.12, ladea: 0.05 }; pr.ojos = { ...pr.ojos, y: -0.85 }; if (pa === "Q1v") { pr.cabeza = { giro: 0.06, asiente: 0.02, ladea: 0.1 }; cara(pr, E_.feliz); pr.ojos.y = 0; } return SPK(pr, ["g1b", "g1"]); }
  if (pa === "Q4") { const pr = poseHost(t, T.ab5, E_.feliz); pr.caja = 1; pr.x -= (t < T.pau ? -0.01 : 0.11) * (1 - eio(sg(t, T.ab5, T.ab5 + AB))); if (t < T.ab5) { pr.toma = eio(sg(t, T.pau + 0.5, T.ab5 - 0.02)); ver(pr, { x: -0.24, z: 0.5 }, 1, 1.46); pr.cabeza.giro = Math.max(pr.cabeza.giro, -0.26);
      const a = pulso(t, T.pau + 0.04, T.pau + 0.28, 0.13), b = pulso(t, T.pau + 0.34, T.pau + 0.56, 0.13); for (const [q, g, o] of [[a, 0.55, 0.85], [b, -0.1, -1]]) if (q > 0) { pr.cabeza.giro = lerp(pr.cabeza.giro, g, q); pr.ojos.x = lerp(pr.ojos.x, o, q); pr.cabeza.asiente = lerp(pr.cabeza.asiente, q === b ? -0.06 : 0, q); pr.cabeza.ladea = lerp(pr.cabeza.ladea, q === b ? 0.06 : 0, q); }   /* (r1) primero a Mica, después a Walter por encima de Paola */ if (t > T.pau) { cara(pr, E_.seria); pr.cejas.alto = 0.5; pr.boca.sonrisa = 0.15; } }
    if (t > T.ab5 + SIGUE[1]) pr.giro = -Math.PI * 1.35; return SPK(pr, ["g16"], ["g18"]); }
  return null;
}
// ---------- Walter ----------
function poseWalter(t, pa) {
  if (pa === "P2") { const pr = BASE(-0.66, 0.9, 0.3, t, E_.amable); const s = eio(sg(t, T.w5 - 0.15, T.w5 + 0.12)) * (1 - 0.0 * sg(t, 0, 1)) * (1 - eio(sg(t, fin_("w5") + 0.15, fin_("w5") + 0.4))); ver(pr, { x: 0.3, z: 0.6 }, 1, lerp(1.46, 1.3, s)); pr.manoI = L3(pr.manoI, [0.24, 0.4, 0.27], s); pr.codoI = [0.9, -0.8, -0.3]; pr.dedoI = s; if (t > T.g6 - 0.1) { cara(pr, E_.duda); ver(pr, { x: 0.06, z: 0.56 }, 1, 1.46); } if (t > T.pa2b) { ver(pr, { x: 0.55, z: 0.52 }, eio(sg(t, T.pa2b, T.pa2b + 0.2)), 1.46); cara(pr, E_.amable); ver(pr, { x: 0.55, z: 0.52 }, 1, 1.46); } return SPK(pr, ["w5"]); }
  if (pa === "Sa") return oyente(RX, t, 1);
  if (pa === "P3" || pa === "P3v") return adentro(G_IN, -1.15, t);
  if (pa === "Q2" || pa === "Q2b") {
    const pr = BASE(pa === "Q2" ? 0.52 : 0.44, 0.84, -0.45, t, E_.amable), L = { x: MES.x, z: MES.z };
    if (pa === "Q2") { const s = eio(sg(t, T.w5b - 0.25, T.w5b + 0.08)); ver(pr, L, 1, 1.05); if (t > fin_("w5b", "w5") + 0.05) ver(pr, { x: -0.3, z: 0.42 }, eio(sg(t, fin_("w5b", "w5") + 0.05, fin_("w5b", "w5") + 0.25)) * 0.5); pr.manoD = L3(pr.manoD, [-0.24, 0.4, 0.27], s); pr.codoD = [-0.9, -0.8, -0.3]; pr.dedoD = s; return SPK(pr, ["w5b", "w5"]); }
    // se tapa la boca, mira a los costados, pregunta bajito
    const tp = eo(sg(t, T.q2b - 0.16, T.q2b + 0.08)) * (1 - 0.75 * eio(sg(t, T.w12 - 0.16, T.w12 - 0.02))), a = pulso(t, T.q2b + 0.18, T.q2b + 0.34, 0.12), b = pulso(t, T.q2b + 0.42, T.q2b + 0.56, 0.12); cara(pr, E_.duda); pr.cejas = { alto: 0.85, ang: 0.6 }; pr.giro = -0.3; pr.cabeza = { giro: -0.1 * a + 0.1 * b, asiente: 0.04, ladea: 0.02 }; pr.ojos.x = -0.8 * a + 0.8 * b;
    pr.manoD = L3([-0.27, 0.05, 0.16], [-0.035, 0.655, 0.425], tp); pr.codoD = [-0.9, -0.6, 0.1]; pr.tapa = tp; const v = eio(sg(t, T.w12 - 0.2, T.w12)); ver(pr, { x: -0.3, z: 0.42 }, v, 1.46); pr.inclina = 0.02 + 0.06 * v; if (t > T.pa13 + 0.5) { cara(pr, E_.amable); ver(pr, { x: -0.3, z: 0.42 }, 1, 1.46); pr.manoD = L3([-0.09, 0.5, 0.36], [-0.27, 0.05, 0.16], eio(sg(t, T.pa13 + 0.5, T.pa13 + 0.8))); } return SPK(pr, ["w12", "w12", 0.55]);
  }
  if (pa === "Q4") { const pr = BASE(-0.82, 0.3, 0.3, t, E_.amable); ver(pr, HOST0, 1, 1.46, 0.95); if (t >= T.pau) { cara(pr, E_.duda); pr.cejas.alto = 1; } oreja(pr, t, 1); return pr; }
  return null;
}
// se inclinan hacia la tela, la oreja primero, sin tocarla (lado 1 = desde la izquierda)
function oreja(pr, t, lado) { const u = eio(sg(t, T.oreja, T.oreja + 0.35)); if (u <= 0) return; pr.x = lerp(pr.x, lado > 0 ? -0.5 : 1.0, u); pr.z = lerp(pr.z, lado > 0 ? 0.6 : 0.56, u); pr.giro = lerp(pr.giro, lado > 0 ? 0.25 : -0.25, u); pr.ladea = -lado * 0.3 * u; pr.cabeza = { giro: lerp(pr.cabeza.giro, 0, u), asiente: 0.02, ladea: lerp(0.02, -lado * 0.22, u) }; pr.ojos = { ...pr.ojos, x: lerp(pr.ojos.x, lado * 0.55, u), y: 0 }; pr.cejas = { alto: 0.3 + 0.5 * u, ang: 0.3 }; pr.boca.sonrisa = 0.15; }
// ---------- Mica ----------
function poseMica(t, pa) {
  if (pa === "P4" || pa === "P4b") { const a = T.ab4, P0 = { x: -0.45, z: 0.86 }; const u = eo(sg(t, T.p4 - 0.12, T.p4 + 0.36)), pr = poseInvitado(t, a, E_.neutra, P0, 0.34); if (u < 1) { pr.x = lerp(-1.25, P0.x, u); pr.giro = lerp(1.35, 0.34, eio(sg(t, T.p4 + 0.05, T.p4 + 0.36))); pr.paso = 0.7 * (1 - u); pr.pasoVel = 12; } if (t < a + PASA[0]) ver(pr, { x: 0.72, z: 0.46 }, 1, 1.44); pr.lampara = 1; if (t > T.mi9) pr.cejas = { alto: 0.55, ang: 0.3 }; return SPK(pr, ["mi7"], ["mi9"]); }
  if (pa === "P4p") return adentro(G_IN, -1.15, t);
  if (pa === "Q3" || pa === "Q3b") { const u = eio(sg(t, T.q3 + 0.06, T.q3 + 0.34)), pr = BASE(-0.32, 0.5, 0.6, t, E_.neutra); pr.tiron = 1 - eio(sg(t, T.q3 + 0.15, T.q3 + 0.32)); pr.u = u; pr.cabeza = { giro: 0.35, asiente: 0.0, ladea: 0.02 }; pr.ojos.x = 0.4; const s = eio(sg(t, T.q3 + 0.3, T.q3 + 0.5)); if (s > 0) cara(pr, E_.sorpresa); pr.ojos.x = 0.4; if (t > T.mi14 - 0.1) pr.boca.abierta = 0; if (t > T.pa15 - 0.1) { ver(pr, { x: 0.98, z: 0.62 }, eio(sg(t, T.pa15 - 0.1, T.pa15 + 0.15))); pr.boca.sonrisa = 0.4; } return SPK(pr, ["mi14"]); }
  if (pa === "Q4") { const pr = BASE(0.975, 0.3, -0.3, t, E_.amable); ver(pr, { x: 0.1, z: 0.9 }, 0.9); if (t >= T.pau) { cara(pr, E_.duda); pr.cejas.alto = 1; } oreja(pr, t, -1); pr.manoD = L3(pr.manoD, [-0.1, 0.26, 0.3], eio(sg(t, T.ab5, T.ab5 + 0.4))); pr.codoD = CODO_D; pr.manoI = L3(pr.manoI, [0.1, 0.24, 0.3], eio(sg(t, T.ab5, T.ab5 + 0.4))); pr.codoI = CODO_I; return pr; }
  return null;
}
// ---------- los que escuchan al oído (P3) y la fila ----------
const oyente = (X, t, k) => { const pr = BASE(X + 0.37, 0.02, -0.14, t, E_.seria); pr.lampara = 1; pr.cabeza = { giro: -0.08, asiente: 0.05, ladea: 0.06 }; pr.ojos.x = -0.3; pr.cejas = { alto: [0.1, 0.1, 0.5][k % 3], ang: 0.35 }; return pr; };
const VAN = { 3: 0.0, 4: 0.12, 5: 0.24, 7: 0.1, 6: 0.5 };
function poseFila(i, t, pa) {
  const [x, z] = FILA[i], ad = i > 2, pr = BASE(x, z, (ad ? -0.75 : 0.75) + 0.12 * Math.sin(i * 2.3), t, E_.neutra); pr.respira = 1; pr.ladea = 0.012 * Math.sin(t * 0.9 + i * 1.7);
  pr.cabeza = { giro: [0.0, -0.35, 0.05, 0.3, 0.1, 0.35, 0.0, 0.3][i], asiente: 0.0, ladea: 0.05 * Math.sin(i * 3.1) }; pr.ojos.x = ad ? -0.1 : 0.15; pr.cejas = { alto: 0.15 + 0.25 * ((i * 7) % 3) / 2, ang: 0.4 }; pr.boca.sonrisa = [-0.15, 0.0, -0.25, -0.1][i % 4];
  if (pa === "P3v" && i in VAN) { const a = T.p3v + VAN[i], d = Math.max(0, t - a), g = eio(sg(d, 0, 0.3)), l = sg(d, 0.05, 0.6); pr.z = z + 0.72 * eio(l); pr.x = x - 1.75 * Math.max(0, d - 0.3); pr.giro = lerp(pr.giro, -Math.PI / 2 + 0.35 * (1 - l) + 0.1, g); pr.paso = 0.75 * sg(d, 0, 0.15); pr.pasoVel = 12; pr.cabeza = { giro: 0.25, asiente: 0.14, ladea: 0 }; cara(pr, E_.cansada); pr.ojos.abiertos = 0.9; }
  return pr;
}
