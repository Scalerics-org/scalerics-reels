// ================= POSES =================
const manoMundo = (per, pr, w) => { per.poner({ ...pr }); return aCuerpo(per, w); };
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
const CODO_I = [0.9, -0.6, -0.1], CODO_D = [-0.9, -0.6, -0.1];
const VC = (c) => V3(c[0], c[1], c[2]);
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
function parado(pos, t, cam, a, k, m, extra = {}, alto = 1.35, lim = 0.9) {
  const pr = BASE(pos.x, pos.z, 0, t); pr.giro = cheat(pos.x, pos.z, a.x, a.z, cam, k); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, m, alto, lim)); return cara(pr, extra);
}
// mezcla dos miradas (cabeza y ojos): un solo giro continuo
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { ...a.ojos, x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const mira = (pr, w, lim = 0.9, alto = 1.35) => mirar(pr.x, pr.z, pr.giro, w, alto, lim);
const ponMira = (pr, m) => { pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, x: m.ojos.x, y: m.ojos.y }; return pr; };
const E_ = {
  neutra: { cejas: { alto: 0.15, ang: 0.1 }, boca: { sonrisa: 0.1, ancho: 0.95 } },
  bien: { ojos: { feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.6, ancho: 1.04 } },
  amable: { ojos: { feliz: 0.2 }, cejas: { alto: 0.35, ang: 0.15 }, boca: { sonrisa: 0.4, ancho: 1.0 } },
  duda: { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.55, ang: 0.4 }, boca: { sonrisa: -0.05, ancho: 0.88 } },
  techo: { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.75, ang: 0.25 }, boca: { sonrisa: 0.05, ancho: 0.62 } },
  seco: { ojos: { abiertos: 0.72, feliz: 0 }, cejas: { alto: 0.05, ang: 0.15, asim: 0.35 }, boca: { sonrisa: -0.12, ancho: 0.9 } },
  cansado: { ojos: { abiertos: 0.75, feliz: 0 }, cejas: { alto: 0.35, ang: 0.6 }, boca: { sonrisa: -0.25, ancho: 0.92 } },
  concentrado: { ojos: { abiertos: 0.8, feliz: 0 }, cejas: { alto: 0.0, ang: -0.1 }, boca: { sonrisa: 0.0, ancho: 0.8 } },
};
const LADO = { perez: -1, walter: -1, carolina: 1, susana: 1, leandro: 1, jimena: 0 };
// sentado en el lugar `lugar`, el cuerpo corrido hacia la cámara de la punta
function sentado(per, lugar, t, m, extra, teatro = 0.42) {
  const a = ASI[lugar], s = LADO[lugar], pr = BASE(a.x, a.z, a.g + s * teatro, t);
  pr.y = -0.08; pr.sentado = 1; pr.inclina = 0.04; Object.assign(pr, mira(pr, m, 1.0, 1.2)); cara(pr, extra);
  pr.manoI = [0.24, 0.31, 0.31]; pr.manoD = [-0.24, 0.31, 0.31]; pr.codoI = CODO_I; pr.codoD = CODO_D; return pr;
}
const cabW = (k) => { const a = ASI[k]; return V3(a.x * 0.85, 1.2, a.z + (k === "jimena" ? 0.15 : 0)); };
const FAB_W = V3(FAB_1.x, 1.5, FAB_1.z);
const ALTECHO = (pr, u, i) => { const g0 = pr.cabeza.giro; pr.cabeza = { giro: g0 * (1 - u) + (LADO_G[i] ?? 0) * u, asiente: lerp(pr.cabeza.asiente, -0.34, u), ladea: 0.05 * (i % 2 ? 1 : -1) * u }; pr.ojos = { ...pr.ojos, x: lerp(pr.ojos.x, [0.35, -0.3, 0.3, -0.35, 0.15][i], u), y: lerp(pr.ojos.y, 0.85, u) }; return pr; };
const LADO_G = [0.3, -0.3, 0.3, 0.42, 0.12];
const enCel = (pr) => { pr.manoI = [0.07, 0.36, 0.33]; pr.manoD = [-0.07, 0.36, 0.33]; pr.codoI = [0.7, -0.8, -0.2]; pr.codoD = [-0.7, -0.8, -0.2]; return pr; };
function poseMesa(k, t, pa) {
  const per = PJ[k], i = CINCO.indexOf(k);
  if (pa === "P1" || pa === "Q1") {
    const q = pa === "Q1", dst = q && t > T.f16 - 0.05 ? eio(sg(t, T.f16 - 0.05, T.f16 + 0.3)) : 0;
    const pr = sentado(per, k, t, FAB_W, k === "leandro" ? E_.bien : k === "walter" ? E_.neutra : E_.amable, k === "leandro" ? 0.8 : 0.35);
    if (k === "leandro") { SPK(pr, [q ? T.l1b : T.l1, "l1", 0.7]); pr.manoI = lerpV([0.24, 0.31, 0.31], [0.26, 0.5, 0.36], Math.sin(Math.PI * sg(t, (q ? T.l1b : T.l1), (q ? T.l1b : T.l1) + 1.2))); }
    if (dst) ponMira(pr, mirarMix({ cabeza: pr.cabeza, ojos: pr.ojos }, mira(pr, V3(0.02, 0.95, 2.2), 1.0, 1.2), dst));
    if (k === "walter") { pr.manoD = [-0.26, 0.42, 0.34]; }
    return pr;
  }
  if (pa === "P1m") {
    // se miran entre ellos y Carolina habla
    const orden = { leandro: ["perez", "perez"], walter: ["leandro", "carolina"], carolina: ["walter", null], susana: ["leandro", "leandro"], jimena: ["susana", "carolina"] }[k];
    const pr = sentado(per, k, t, cabW(orden[0]), E_.duda, k === "leandro" ? 0.95 : 0.6); const u = eio(sg(t, T.c3 - 0.22 + i * 0.02, T.c3 + 0.06));
    ponMira(pr, mirarMix(mira(pr, k === "leandro" ? V3(-1.0, 1.25, 2.9) : cabW(orden[0]), 0.9, 1.2), mira(pr, k === "leandro" ? V3(-0.8, 1.25, 2.4) : orden[1] === "carolina" ? V3(0.5, 1.2, 1.0) : orden[1] ? cabW(orden[1]) : V3(-0.4, 1.7, 3.4), 0.9, 1.2), u));
    if (k === "carolina") { cara(pr, E_.amable); const v = eio(sg(t, T.c3 - 0.15, T.c3 + 0.12)); pr.manoI = lerpV(pr.manoI, [0.1, 0.4, 0.3], v); SPK(pr, [T.c3, "c3", 0.7]); }
    return pr;
  }
  if (pa === "P1w" || pa === "Q1w") {
    const q = pa === "Q1w", pr = sentado(per, k, t, VC(CAM_W), q ? { ojos: { abiertos: 0.95 }, cejas: { alto: 0.55, ang: 0.6 }, boca: { sonrisa: 0.3, ancho: 0.95 } } : { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.55, ang: 0.25 }, boca: { sonrisa: 0.3, ancho: 1 } }, 0.5);
    const cam = mira(pr, V3(-0.2, 1.62, 1.6), 0.8, 1.2), copaW = V3(-0.3, 1.1, 0.62), aCopa = mira(pr, copaW, 0.8, 1.2);
    if (!q) { const u = eio(sg(t, T.baja - 0.22, T.baja + 0.02)), v = eio(sg(t, T.baja + 0.02, T.baja + 0.3)); ponMira(pr, mirarMix(cam, aCopa, u)); pr.manoD = lerpV([-0.3, 0.56, 0.32], [-0.1, 0.27, 0.44], v); pr.codoD = CODO_D; }
    else { const aCopa = mira(pr, V3(-0.05, 0.98, 1.0), 0.6, 1.2); const u = eio(sg(t, T.w17 + CORTE.w17 - 0.32, T.w17 + CORTE.w17 - 0.08)); const cel = mira(pr, V3(0.1, 0.8, 1.2), 0.6, 1.2); ponMira(pr, mirarMix(mirarMix(aCopa, cel, eio(sg(t, T.q1w + 0.05, T.q1w + 0.4))), cam, u)); pr.manoD = [-0.3, 0.42, 0.34]; pr.codoD = CODO_D; pr.manoI = [0.22, 0.31, 0.31]; }
    SPK(pr, [T.w4, "w4", 0.7], [T.w17, "w17", 0.65]); return pr;
  }
  if (pa === "P2t" || pa === "Q3t") {
    const t0 = pa === "P2t" ? T.p2t : T.q3t, pr = sentado(per, k, t, V3(-0.25, 1.0, 2.7), E_.techo, k === "leandro" ? 0.9 : 0.6);
    const u = eio(sg(t, t0 - 0.12 + i * 0.03, t0 + 0.14 + i * 0.03)); ALTECHO(pr, u, i);
    if (pa === "Q3t") { const v = eio(sg(t, T.marcaP + 0.1 + i * 0.03, T.marcaP + 0.42 + i * 0.03)); if (v > 0) { const m = mira(pr, k === "leandro" || k === "susana" || k === "carolina" ? V3(-0.6, 1.2, 2.4) : V3(-0.3, 1.2, 1.9), 0.9, 1.2); ponMira(pr, mirarMix({ cabeza: pr.cabeza, ojos: pr.ojos }, m, v)); if (v > 0.5) cara(pr, E_.bien); pr.y -= 0.015 * v; } }
    return pr;
  }
  if (pa === "P2s" || pa === "P4s" || pa === "P2e") {
    const cam = pa === "P2s" ? CAM_S : CAM_4S;
    if (pa === "P2d") { // la honesta: mira a Fabián
      const a = ASI.susana, pr = BASE(a.x, a.z, a.g - 0.5, t); pr.y = -0.08; pr.sentado = 1; pr.manoI = [0.24, 0.31, 0.31]; pr.manoD = [-0.24, 0.31, 0.31];
      const f = mira(pr, FAB_W, 0.9, 1.2), c = mira(pr, V3(0.1, 1.3, -0.6), 0.9, 1.2); ponMira(pr, mirarMix(f, c, 0.55)); cara(pr, { cejas: { alto: 0.5, ang: 0.35 }, boca: { sonrisa: 0.15, ancho: 0.95 } }); SPK(pr, [T.s8, "s8", 0.7]); return pr;
    }
    const pr = sentado(per, k, t, FAB_W, E_.amable, 0.55);
    if (pa === "P2s") { const u = eio(sg(t, T.p2s, T.p2s + 0.25)), silla = V3(-0.6, 1.0, 1.2); pr.manoI = lerpV(pr.manoI, [0.3, 0.42, 0.42], u); ponMira(pr, mirarMix(mira(pr, V3(-1.0, 1.5, 2.2), 0.9, 1.2), mira(pr, silla, 1.0, 1.2), 0.45 * u)); pr.dedoI = u; pr.manoI = lerpV([0.24, 0.31, 0.31], manoMundo(per, pr, V3(0.12, 1.02, 1.28)), u); SPK(pr, [T.s6, "s6", 0.7]); }
    else if (pa === "P2e") { cara(pr, { cejas: { alto: 0.5, ang: 0.35 }, boca: { sonrisa: 0.15, ancho: 0.95 } }); ponMira(pr, mira(pr, V3(-0.95, 1.55, 2.2), 0.9, 1.2)); SPK(pr, [T.s8, "s8", 0.7]); }
    else { cara(pr, { ojos: { feliz: 0.35, abiertos: 0.95 }, cejas: { alto: 0.5, ang: 0.3 }, boca: { sonrisa: 0.7, ancho: 1.04 } }); ponMira(pr, mira(pr, V3(-0.95, 1.55, 2.2), 0.9, 1.2)); pr.manoI = [0.12, 0.42, 0.3]; pr.manoD = [-0.12, 0.42, 0.3]; SPK(pr, [T.s12, "s12", 0.7]); }
    return pr;
  }
  return null;
}
function poseFabian(t, pa) {
  if (pa === "P1") {
    const q = false, l = cabW("leandro");
    const pr = parado(FAB_1, t, CAM_0, { x: 0.5, z: 1.9 }, 0.72, l, q ? E_.bien : E_.amable, 1.4);
    if (q) { const u = eio(sg(t, T.f16 - 0.2, T.f16 + 0.12)); ponMira(pr, mirarMix(mira(pr, l), mira(pr, cabW("susana")), u)); pr.manoI = lerpV([0.27, 0.05, 0.12], manoMundo(fabian, pr, V3(-0.5, 1.06, 2.36)), u); pr.codoI = CODO_I; pr.manoD = [-0.28, 0.02, 0.1]; SPK(pr, [T.f16, "f16", 0.65]); }
    else { pr.manoD = [-0.3, 0.56, 0.34]; pr.codoD = [-1, -0.6, 0]; pr.manoI = [0.17, 0.34, 0.36]; pr.codoI = CODO_I; }
    return pr;
  }
  if (["P1f", "P2", "P2d", "P5f", "Q3f", "Q3p", "Q3c", "Q5x", "Q1c", "Q5f"].includes(pa)) {
    const cam = VC(CAM_F), mesa = V3(-0.3, 1.2, 0.6), pr = parado(FAB_1, t, CAM_F, { x: CAM_F[0], z: CAM_F[2] }, 0, cam, E_.amable, 1.42);
    const papel = V3(-0.55, 0.95, 1.2), cel = V3(-0.7, 0.95, 1.4), prov = V3(-0.42, 0.78, 0.9);
    if (pa === "P1f") { cara(pr, { ojos: { abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.7, ang: 0.4 }, boca: { sonrisa: 0.5, ancho: 1 } }); ponMira(pr, mira(pr, V3(-0.25, 1.4, 0.4))); }
    if (pa === "P2") { cara(pr, E_.neutra); ponMira(pr, mirarMix(mira(pr, papel), mira(pr, mesa), eio(sg(t, T.f5 + 0.45, T.f5 + 0.8)))); }
    if (pa === "P5f") { cara(pr, { ojos: { abiertos: 0.62, feliz: 0 }, cejas: { alto: 0.1, ang: 0.35, asim: 0.4 }, boca: { sonrisa: -0.35, ancho: 0.88 } }); ponMira(pr, mirarMix(mira(pr, V3(0.4, 1.35, 0.4)), mira(pr, cam), eio(sg(t, T.p5f, T.p5f + 0.16)))); }
    if (pa === "P2d") { cara(pr, E_.cansado); ponMira(pr, mira(pr, V3(0.35, 1.25, 1.0))); }
    if (["P1f", "P2", "P2d", "P5f"].includes(pa)) { pr.manoD = [-0.27, 0.5, 0.32]; pr.codoD = [-1, -0.6, 0]; pr.manoI = [0.18, 0.32, 0.34]; pr.codoI = CODO_I; }
    if (pa === "Q3f") { enCel(pr); cara(pr, E_.neutra); ponMira(pr, mirarMix(mira(pr, cel), mira(pr, mesa), eio(sg(t, T.f5b + 0.15, T.f5b + 0.45)))); }
    if (pa === "Q3p") { enCel(pr); cara(pr, { ojos: { abiertos: 0.85, feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.1, asim: 0.5 }, boca: { sonrisa: 0.55, ancho: 1.02 } }); ponMira(pr, mirarMix(mira(pr, mesa), mira(pr, prov), eio(sg(t, T.f19 + 0.1, T.f19 + 0.4)))); }
    if (pa === "Q1c") { cara(pr, E_.bien); const u = eio(sg(t, T.f16 - 0.02, T.f16 + 0.3)); ponMira(pr, mira(pr, V3(0.1, 1.45, 1.0))); pr.manoI = lerpV([0.2, 0.3, 0.3], manoMundo(fabian, pr, V3(-0.5, 1.02, 2.0)), u); pr.codoI = CODO_I; pr.manoD = [-0.28, 0.02, 0.1]; }
    if (pa === "Q3c") { enCel(pr); cara(pr, { ojos: { abiertos: 0.9, feliz: 0.35 }, cejas: { alto: 0.4, ang: 0.1, asim: 0.5 }, boca: { sonrisa: 0.55, ancho: 1.02 } }); ponMira(pr, mirarMix(mira(pr, V3(0.0, 1.2, 0.8)), mira(pr, V3(0, 0.95, 1.02)), eio(sg(t, T.q3c, T.q3c + 0.2)))); }
    if (pa === "Q5f") { cara(pr, E_.neutra); ponMira(pr, mirarMix(mira(pr, papel), mira(pr, mesa), eio(sg(t, T.f5c + 0.1, T.f5c + 0.4)))); pr.manoI = [0.09, 0.38, 0.34]; pr.codoI = CODO_I; pr.manoD = [-0.12, 0.42, 0.36]; pr.codoD = CODO_D; }
    if (pa === "Q5x") { const u = eio(sg(t, T.q5x + 0.02, T.q5x + 0.26)); cara(pr, { ojos: { abiertos: 0.98, feliz: 0.45 }, cejas: { alto: 0.55, ang: 0.8 }, boca: { sonrisa: 0.7, ancho: 1 } }); ponMira(pr, mira(pr, V3(-0.05, 1.35, 0.7))); pr.cabeza.ladea = 0.09 * u; pr.manoI = lerpV([0.18, 0.32, 0.34], [0.03, 0.34, 0.27], u); pr.codoI = [1, -0.5, 0]; pr.manoD = [-0.24, 0.26, 0.3]; pr.codoD = CODO_D; }
    SPK(pr, [T.f2, "f2", 0.65], [T.f5, "f5", 0.65], [T.f5b, "f5", 0.65], [T.f5c, "f5", 0.65], [T.f7, "f7", 0.55], [T.f16, "f16", 0.65], [T.f18, "f18", 0.6], [T.f19, "f19", 0.65], [T.f23, "f23", 0.55]); return pr;
  }
  if (pa === "P2d") {
    const pr = parado(FAB_1, t, CAM_D, { x: ASI.susana.x, z: ASI.susana.z }, 0.45, V3(ASI.susana.x, 1.25, ASI.susana.z), E_.cansado, 1.42);
    const u = eio(sg(t, T.s8 + 0.4, T.s8 + 0.62)); ponMira(pr, mirarMix(mira(pr, V3(ASI.susana.x, 1.25, ASI.susana.z)), mira(pr, V3(-0.35, 0.9, 1.0)), u));
    pr.manoD = [-0.27, 0.5, 0.32]; pr.codoD = [-1, -0.6, 0]; pr.manoI = [0.18, 0.32, 0.34]; pr.codoI = CODO_I; return pr;
  }
  if (pa === "P3" || pa === "P3f") {
    const cerca = pa === "P3f", cam = cerca ? CAM_3F : CAM_3, pr = parado(FAB_3, t, cam, { x: FILA.graciela[0], z: FILA.graciela[1] }, cerca ? 0.85 : 0.75, V3(0.55, 0.9, -0.55), E_.concentrado, 1.42);
    const calc = mira(pr, V3(FAB_3.x + 0.26, 1.16, FAB_3.z + 0.75), 0.6, 1.42); ponMira(pr, calc);
    pr.manoI = [0.1, 0.26, 0.36]; pr.codoI = CODO_I; pr.manoD = [-0.29, 0.34, 0.3]; pr.codoD = [-1, -0.6, 0];
    if (cerca) { cara(pr, E_.concentrado); SPK(pr, [T.f10, "f10", 0.55]); } return pr;
  }
  if (pa === "Q4d") {
    const g = V3(FILA.graciela[0], 1.3, FILA.graciela[1]), pr = parado(FAB_3, t, CAM_3, { x: g.x, z: g.z }, 1.0, g, E_.bien, 1.42);
    const u = eio(sg(t, T.f20 - 0.05, T.f20 + 0.25)); pr.manoD = lerpV([-0.28, 0.02, 0.1], [-0.44, 0.42, 0.24], u); pr.codoD = [-1, -0.7, 0]; pr.manoI = [0.27, 0.04, 0.12]; SPK(pr, [T.f20, "f20", 0.7]); return pr;
  }
  if (pa === "Q5") {
    const g = cabW("susana"), pr = parado(FAB_1, t, CAM_0, { x: 0.4, z: 1.8 }, 0.65, g, E_.bien, 1.42);
    const u = eio(sg(t, T.f5c - 0.1, T.f5c + 0.14)); ponMira(pr, mirarMix(mira(pr, V3(-0.4, 0.95, 1.6)), mira(pr, V3(0.35, 1.25, 1.5)), u)); if (u > 0.5) cara(pr, E_.neutra);
    pr.manoI = [0.09, 0.38, 0.34]; pr.codoI = CODO_I; pr.manoD = [-0.1, 0.44 + (u < 0.5 ? 0.012 * Math.sin(t * 30) : 0), 0.36]; pr.codoD = CODO_D; SPK(pr, [T.f5c, "f5", 0.65]); return pr;
  }
  return null;
}
function poseRaul(t, pa) {
  if (pa === "P4" || pa === "P4r") {
    const cam = pa === "P4" ? CAM_4 : CAM_4R, prov = V3(0, 0.75, 1.02), k = pa === "P4" ? eo(sg(t, T.p4 - 0.15, T.p4 + 0.3)) : 1;
    const pr = parado({ x: lerp(-1.25, RAUL_4.x, k), z: RAUL_4.z }, t, cam, { x: cam[0], z: cam[2] }, 0, prov, E_.neutra, 1.42);
    pr.paso = pa === "P4" ? 1 - sg(t, T.p4 + 0.1, T.p4 + 0.28) : 0; pr.manoD = pa === "P4r" ? [-0.36, 0.14, 0.26] : [-0.35, 0.34, 0.28]; pr.codoD = [-1, -0.6, 0]; pr.manoI = [0.27, 0.05, 0.06]; pr.codoI = [1, -0.1, -0.35];
    if (pa === "P4") { cara(pr, { ojos: { abiertos: 0.95 }, cejas: { alto: 0.45, ang: 0.1, asim: 0.4 }, boca: { sonrisa: 0.1, ancho: 0.95 } }); ponMira(pr, mirarMix(mira(pr, prov), mira(pr, V3(0.2, 1.2, 1.0)), eio(sg(t, T.r11 + 0.35, T.r11 + 0.7)))); }
    else { // la pausa: baja a los tenedores, vuelve, y lo dice
      const u = eio(sg(t, T.p4r + 0.1, T.p4r + 0.3)), v = eio(sg(t, T.r13 - 0.26, T.r13 - 0.04)), a = mira(pr, V3(-0.05, 1.45, 0.5)), b = mira(pr, V3(-0.15, 0.7, 1.05));
      cara(pr, E_.seco); ponMira(pr, mirarMix(mirarMix(a, b, u), a, v)); if (v > 0) pr.cabeza.asiente += 0.06 * Math.sin(Math.PI * sg(t, T.r13, T.r13 + 0.5));
    }
    SPK(pr, [T.r11, "r11", 0.65], [T.r13, "r13", 0.5]); return pr;
  }
  if (pa === "C") {
    const pr = parado(RAUL_C, t, CAM_C, { x: CAM_C[0], z: CAM_C[2] }, 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.65, ancho: 1.05 } }, 1.42);
    pr.manoI = [0.45, 0.56, 0.26]; pr.codoI = [1, -0.7, 0]; if (LIMPIO) { cara(pr, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.55, ang: 0.3, asim: 0.5 }, boca: { sonrisa: -0.35, ancho: 0.85 } }); pr.manoI = [0.42, 0.42, 0.34]; pr.cabeza = { giro: 0.12, asiente: 0.06, ladea: -0.06 }; pr.ojos = { ...pr.ojos, x: 0.45, y: -0.35 }; } pr.manoD = [-0.27, 0.06, 0.08]; pr.codoD = [-1, -0.1, -0.35]; SPK(pr, [T.r24, "r24", 0.6]); return pr;
  }
  return null;
}
function posePerez(t, pa) {
  if (pa === "Q1" || pa === "Q3t") {   // sentado con los otros cinco toda la parte 2
    const pr = sentado(perez, "perez", t, pa === "Q1" ? V3(0.3, 1.25, 2.6) : V3(-0.2, 1.1, 3.4), pa === "Q1" ? E_.bien : E_.techo, 0.75);
    if (pa === "Q1") return enCel(pr);
    const u = eio(sg(t, T.q3t - 0.05, T.q3t + 0.2)), v = eio(sg(t, T.marcaP - 0.22, T.marcaP)); pr.cabeza = { giro: -0.2 * u, asiente: lerp(pr.cabeza.asiente, -0.32, u), ladea: -0.05 }; pr.ojos = { ...pr.ojos, x: -0.3 * u, y: 0.85 * u };
    if (v > 0) { ponMira(pr, mirarMix({ cabeza: pr.cabeza, ojos: pr.ojos }, mira(pr, V3(-0.05, 1.75, 3.4), 0.9, 1.2), v)); if (v > 0.5) cara(pr, E_.bien); } return enCel(pr);
  }
  if (pa === "P5") {
    const pr = parado(PER_5, t, CAM_5, { x: CAM_5[0], z: CAM_5[2] }, 0, V3(1.0, 1.45, -0.6), { ojos: { abiertos: 1, feliz: 0.15 }, cejas: { alto: 0.6, ang: 0.75 }, boca: { sonrisa: 0.35, ancho: 0.9 } }, 1.35);
    const k = eo(sg(t, T.p5 - 0.1, T.p5 + 0.3)); pr.x = lerp(1.8, PER_5.x, k); pr.ladea = 0.1 * k; pr.cabeza.ladea = 0.08; const v = Math.sin(Math.PI * sg(t, T.p14 + 0.05, T.p14 + 1.5));
    pr.manoI = [0.2, 0.12 + 0.2 * v, 0.28]; pr.manoD = [-0.26, 0.06, 0.14]; pr.codoI = CODO_I; SPK(pr, [T.p14, "p14", 0.6]); return pr;
  }
  if (pa === "Q2") {
    const pr = sentado(perez, "perez", t, VC(CAM_2), E_.bien, 0.5); pr.manoD = [-0.42, 0.64, 0.26]; pr.codoD = [-1, -0.7, 0]; return pr;
  }
  return null;
}
function poseFila(k, t, pa) {
  const per = PJ[k], [x, z] = FILA[k], n = ["graciela", "hector", "e1", "e2", "e3"].indexOf(k);
  if (pa === "P3" || pa === "Q4d") {
    const q = pa === "Q4d", pr = parado({ x, z }, t, CAM_3, { x: FAB_3.x + 0.5, z: FAB_3.z + 1.2 }, 0.5, V3(FAB_3.x, 1.4, FAB_3.z), q ? E_.amable : E_.cansado, 1.3, 0.7);
        if (k === "graciela") { SPK(pr, [T.g9, "g9", 0.7], [T.g9b, "g9", 0.7]); pr.manoI = [0.1, 0.24, 0.27]; pr.manoD = [-0.1, 0.24, 0.27]; pr.codoI = CODO_I; pr.codoD = CODO_D; if (q && t > T.f20 + 0.25) cara(pr, E_.bien); }
    if (k === "hector") { pr.manoI = [0.27, 0.05, 0.06]; pr.codoI = [1, -0.1, -0.35]; if (!q) ponMira(pr, mira(pr, V3(2.2, 1.45, 0.6))); }
    if (k === "e1") pr.manoD = [-0.2, 0.3, 0.3];
    if (q && t > T.f20 + 0.3) { cara(pr, E_.bien); }
    return pr;
  }
  if (pa === "P3s") { // se van: los de atrás primero; Graciela, última, mira para atrás
    const d = { e2: 0.0, e3: 0.14, e1: 0.26, hector: 0.42, graciela: 0.62 }[k], v = 2.7, t0 = T.p3s - 0.25 + d, dist = Math.max(0, t - t0) * v;
    const P = [[x, z], [1.6, -2.75], [1.6, -3.4], [3.2, -4.4]]; let r = dist, i = 0, q = P[0], dir = [0, -1];
    while (i < P.length - 1) { const L = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]); dir = [(P[i + 1][0] - P[i][0]) / L, (P[i + 1][1] - P[i][1]) / L]; if (r <= L) { q = [P[i][0] + dir[0] * r, P[i][1] + dir[1] * r]; break; } r -= L; i++; q = P[i]; }
    const pr = BASE(q[0], q[1], 0, t + n * 0.13); const u = eio(sg(t, t0 - 0.05, t0 + 0.2)); const g0 = giroA(x, z, CAM_3S[0], CAM_3S[2]); pr.giro = g0 + ang(Math.atan2(dir[0], dir[1]) - g0) * u; pr.paso = dist > 0 ? 1 : 0; pr.pasoVel = 12; cara(pr, E_.cansado);
    if (k === "graciela") { pr.giro = g0 + ang(Math.atan2(dir[0], dir[1]) - g0) * u * 0.72; ponMira(pr, mirar(pr.x, pr.z, pr.giro, V3(0.6, 1.4, 0.2), 1.3, 1.1)); }
    return pr;
  }
  if (pa === "Q5" || pa === "Q5g") {
    const l = NUEVA[k], g = pa === "Q5g", pr = sentado(per, l, t, g ? VC(CAM_5G) : k === "graciela" ? FAB_W : FAB_W, E_.bien, g ? 0.55 : 0.32);
    if (k === "graciela") {
      if (!g) SPK(pr, [T.g21, "g21", 0.7]);
      else { cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.75, ang: 0.2, asim: 0.3 }, boca: { sonrisa: 0.05, ancho: 0.88 } }); ponMira(pr, mira(pr, V3(-0.85, 1.5, 3.0), 0.9, 1.2)); const u = eio(sg(t, T.q5g + 0.02, T.q5g + 0.3)); pr.manoD = lerpV([-0.24, 0.31, 0.31], [-0.52, 0.66, 0.16], u); pr.codoD = [-1, -0.6, 0]; SPK(pr, [T.g22, "g22", 0.65]); }
    }
    return pr;
  }
  return null;
}
