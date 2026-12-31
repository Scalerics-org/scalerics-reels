// =====================================================================================================
// LOS PERSONAJES Y SUS POSES
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.12, parpadeosExtra: [] });
const BUZO_C = 0x6a8fc0, BUZO_L = 0x6f9a68;
const lorena = mkP(ELENCO.lorena), vale = mkP(ELENCO.vale), noel = mkP(ELENCO.mariaNoel), carmen = mkP(ELENCO.mariaCarmen), mario = mkP(ELENCO.mario);
const caro = mkP({ ...ELENCO.carolina, camisa: BUZO_C, cuello: MARCA.cr });
// las dos de recién bañada: sin pelo a la vista, con la misma toalla
const caroT = mkP({ ...ELENCO.carolina, camisa: BUZO_C, cuello: MARCA.cr, peinado: "ninguno" }), loreT = mkP({ ...ELENCO.lorena, camisa: BUZO_L, franja: null, peinado: "ninguno", aros: null });
for (const p of [caroT, loreT]) { p.toalla = crearToalla(); p.cabeza.add(p.toalla); }
// la coleta de Carolina con volumen (de estetica-consultas); el pelo húmedo es el mismo, más oscuro
{ const R0 = 0.3, CC0 = R0 * 0.92, pc = mat(ELENCO.carolina.pelo, 0.75), co = new THREE.Group(); co.position.set(0.12, CC0 - 0.02, -R0 * 0.85); co.rotation.set(0.2, 0, -0.35); caro.cabeza.add(co);
  const go = mesh(new THREE.TorusGeometry(0.045, 0.016, 8, 16), M.navy3, 0, 0, 0); go.rotation.x = Math.PI / 2; co.add(go); for (const [y2, z2, sx, sy] of [[-0.08, -0.03, 0.08, 0.12], [-0.22, -0.02, 0.075, 0.13], [-0.35, 0.0, 0.06, 0.1]]) { const m = mesh(new THREE.SphereGeometry(1, 16, 12), pc, 0, y2, z2); m.scale.set(sx, sy, sx * 0.9); co.add(m); } }
for (const per of [lorena]) per.cabeza.children.forEach((o) => { if (o.isMesh && Math.abs(o.scale.x - 0.05) < 1e-6 && Math.abs(o.scale.y - 0.075) < 1e-6) o.visible = false; if (o.isMesh && Math.abs(o.scale.x - 0.05) < 1e-6 && Math.abs(o.scale.y - 0.2) < 1e-6) { o.scale.set(0.045, 0.17, 0.035); o.position.x *= 0.95; } });   // (r1) las orejas asomaban por el pelo
const PELO_C = new Set(); caro.cabeza.traverse((o) => { if (o.isMesh && o.material.color?.getHex() === ELENCO.carolina.pelo) PELO_C.add(o.material); });
const humedo = (on) => { for (const m of PELO_C) { m.color.setHex(on ? 0xa07c44 : ELENCO.carolina.pelo); m.roughness = on ? 0.32 : 0.75; } };
const TODOS = [lorena, vale, noel, carmen, mario, caro, caroT, loreT];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
for (const p of [caroT, loreT]) p.toalla.traverse((o) => { if (o.isMesh) o.receiveShadow = true; });
const MANO = { cD: crearManoAgarra(caro.cfg.piel), lD: crearManoAgarra(lorena.cfg.piel), vD: crearManoAgarra(vale.cfg.piel) }; for (const k in MANO) scene.add(MANO[k]);
const PALMA = { lI: crearManoAbierta(lorena.cfg.piel, true), lD: crearManoAbierta(lorena.cfg.piel), tD: crearManoAbierta(lorena.cfg.piel), cI: crearManoAbierta(caro.cfg.piel, true) }; for (const k in PALMA) scene.add(PALMA[k]);
const DEDO = { lI: crearManoToque(lorena.cfg.piel, true), lD: crearManoToque(lorena.cfg.piel) }; for (const k in DEDO) scene.add(DEDO[k]);
const SPK = (p, ...ks) => { for (const [t0, k] of ks) if (p.t > t0 - 0.15 && p.t < t0 + LEN[k] + 0.1) p.habla = true; for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
const VC = (c) => V3(c[0], c[1], c[2]);
const W2 = (p, y = 1.35) => V3(p.x, y, p.z);
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.97, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
// parpadeos a mano: tiempos fijos por personaje (corridos entre sí)
const parpa = (pr, t, fase) => { const f = ((t + fase) % 2.9) / 0.13; if (f < 1 && !pr.habla) pr.ojos.abiertos = Math.min(pr.ojos.abiertos ?? 1, 1 - Math.sin(f * Math.PI)); return pr; };
function parado(pos, t, cam, a, k, m, extra = {}, alto = 1.32, lim = 0.45) {
  const pr = BASE(pos.x, pos.z, 0, t); pr.giro = cheat(pos.x, pos.z, a.x, a.z, cam, k); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, m, alto, lim)); return cara(pr, extra);
}
// en el banco: u = 0 sentado, 1 de pie (como un resorte). El giro es hacia adelante, con la mirada a `m`
function enBanco(per, i, t, u, m, extra = {}, { dz = 0, giro = 0, x = XB[i], zb = 0 } = {}) {
  const al = per.cfg.alto ?? 1, uu = cl(u, 0, 1.15), z = lerp(ZB, ZB + 0.44 + dz, uu) + zb, pr = BASE(x, z, giro, t);
  pr.y = lerp(YB - 0.56 * al + 0.055, 0, cl(uu)) + 0.05 * Math.sin(Math.PI * cl(uu)); pr.sentado = 1 - cl(uu); pr.inclina = 0.03 + 0.3 * Math.sin(Math.PI * cl(uu)); pr.aplasta = 0.05 * Math.sin(Math.PI * 2 * cl(uu)) * (uu > 0.5 ? 1 : 0);
  Object.assign(pr, mirar(x, z, giro, m, lerp(1.0, 1.32, cl(uu)), 0.6));
  const f = (a, b) => lerpV(a, b, cl(uu)); pr.manoI = f([0.12, 0.09, 0.27], [0.29, -0.06, 0.06]); pr.manoD = f([-0.12, 0.09, 0.27], [-0.29, -0.06, 0.06]); pr.codoI = [1, -0.5, -0.3]; pr.codoD = [-1, -0.5, -0.3];
  return cara(pr, extra);
}
const E_ALEGRE = { ojos: { feliz: 0.25 }, cejas: { alto: 0.45, ang: 0.05 }, boca: { sonrisa: 0.75, ancho: 1.05 } };
const E_NEUTRA = { ojos: { feliz: 0.05 }, cejas: { alto: 0.15, ang: 0.08 }, boca: { sonrisa: 0.18, ancho: 0.95 } };
const E_DUDA = { ojos: { feliz: 0 }, cejas: { alto: 0.3, ang: 0.1, asim: 0.55 }, boca: { sonrisa: -0.12, ancho: 0.85 } };
const E_SUSTO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 1, ang: 0.45 }, boca: { sonrisa: -0.2, abierta: 0.12, ancho: 0.78 } };
const E_PENA = { ojos: { abiertos: 0.92, feliz: 0 }, cejas: { alto: 0.45, ang: 0.65 }, boca: { sonrisa: -0.3, ancho: 0.85 } };
const E_CAE = { ojos: { abiertos: 0.9, feliz: 0 }, cejas: { alto: 0.35, ang: 0.5 }, boca: { sonrisa: -0.22, ancho: 0.85 } };
const E_SECA = { ojos: { abiertos: 0.72, feliz: 0 }, cejas: { alto: 0.05, ang: 0.2 }, boca: { sonrisa: -0.35, ancho: 0.9 } };
const E_ENOJO = { ojos: { abiertos: 0.8, tension: -0.5, feliz: 0 }, cejas: { alto: -0.1, ang: -0.75 }, boca: { sonrisa: -0.75, ancho: 0.85 } };
const E_PLACIDA = { ojos: { abiertos: 0.95, feliz: 0.55 }, cejas: { alto: 0.4, ang: 0.15 }, boca: { sonrisa: 0.95, ancho: 1.12 } };
const ALIVIO = { ojos: { abiertos: 0.95, feliz: 0.35 }, cejas: { alto: 0.4, ang: 0.35 }, boca: { sonrisa: 0.8, ancho: 1.05 } };
const mezE = (a, b, u) => { const f = (x = {}, y = {}) => { const o = {}; for (const k of new Set([...Object.keys(x), ...Object.keys(y)])) o[k] = lerp(x[k] ?? (k === "abiertos" ? 0.97 : k === "ancho" ? 1 : 0), y[k] ?? (k === "abiertos" ? 0.97 : k === "ancho" ? 1 : 0), u); return o; }; return { ojos: f(a.ojos, b.ojos), cejas: f(a.cejas, b.cejas), boca: f(a.boca, b.boca) }; };
const salto = (t, t0, d = 0.27) => { const u = sg(t, t0, t0 + d); return u <= 0 ? 0 : u >= 1 ? 1 + 0 : eio(u); };
const AGARRA = (pr, w, y, z) => { pr.manoI = [w, y, z]; pr.manoD = [-w, y, z]; pr.codoI = [0.9, -0.8, -0.2]; pr.codoD = [-0.9, -0.8, -0.2]; return pr; };
const VCxz = (c) => ({ x: c[0], z: c[2] });
const E_CONVENCIDA = { ojos: { feliz: 0.3 }, cejas: { alto: 0.6, ang: 0.1 }, boca: { sonrisa: 0.85, ancho: 1.08 } };
const E_TRANQUI = { ojos: { feliz: 0.15 }, cejas: { alto: 0.35, ang: 0.02 }, boca: { sonrisa: 0.5, ancho: 1 } };
const E_COMOPUEDE = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.55, ang: 0.75 }, boca: { sonrisa: 0.55, ancho: 1.0 } };
const E_SOSPECHA = { ojos: { abiertos: 0.86, feliz: 0 }, cejas: { alto: 0.1, ang: -0.15, asim: 0.8 }, boca: { sonrisa: 0.05, ancho: 0.8 } };
// el celular en la oreja: lado "I" (+x) o "D"; u = 0 en el regazo/costado (`r`), 1 en la oreja. Lo coloca ponerTel (08-render)
const tel = (pr, cel, lado, u = 1, r = null) => { pr.tel = { cel, lado, u, r: r ?? (lado === "I" ? [0.2, 0.2, 0.3] : [-0.2, 0.2, 0.3]) }; return pr; };
const E1 = XE.casa, E2 = XE.local;
const LOR_4 = { x: XG + 1.06, z: 0.62 }, LOR_C = { x: 0.68, z: 2.3 }, LOR_3 = { x: XS + 0.6, z: 0.42 }, LOR_T = { x: 0.5, z: 0.95 };
// ---- Carolina con la toalla (P1, Q1) ----
function poseCaroT(t, pa, cam) {
  if (pa === "P1") {
    const b = eio(sg(t, T.baja, T.baja + 0.26)), s = eio(sg(t, T.seca, T.seca + 0.3)), m = lerpV([cam[0], 1.4, cam[2]], [XC - 0.75, 1.3, 1.0], s);
    const pr = parado({ x: XC, z: 0 }, t, cam, VCxz(cam), 0, V3(...m), E_CONVENCIDA, 1.4, 0.55); pr.giro += 0.1; if (s > 0) { pr.cabeza.giro = lerp(pr.cabeza.giro, t < T.seca + 0.42 ? -0.35 : 0.35, s); pr.ojos.x = lerp(pr.ojos.x, t < T.seca + 0.42 ? -0.4 : 0.55, s); pr.cejas = { alto: 0.55, ang: 0.1 }; }
    pr.cabeza.ladea = -0.05 * (1 - b); pr.manoD = lerpV([-0.27, 0.0, 0.1], [-0.33, 0.4, 0.3], s); pr.codoD = [-0.9, -0.8, -0.2]; pr.seca = s; tel(pr, "c", "I", 1 - b, [0.3, -0.1, 0.16]); SPK(pr, [T.c1, "c1", 0.85]); return parpa(pr, t, 0.55);
  }
  if (pa === "Q1") { const v = eio(sg(t, T.vib + 0.05, T.vib + 0.32)); const pr = parado({ x: XC, z: 0 }, t, cam, VCxz(cam), 0, V3(XC + lerp(0.6, 0.08, v), lerp(1.4, 0.95, v), lerp(1.4, 0.55, v)), E_TRANQUI, 1.4, 0.5); pr.giro += 0.1; const w = 0.012 * Math.sin(t * 70) * (t > T.vib && t < T.vib + 0.4 ? 1 : 0); pr.manoD = lerpV([-0.25, 0.1, 0.36], [-0.05, 0.3, 0.42], v); pr.manoD[0] += w; pr.codoD = [-1, -0.7, -0.1]; pr.cel = "c"; pr.celD = 1; pr.cabeza.asiente = Math.min(pr.cabeza.asiente, 0.24); pr.ojos.y = lerp(0, -0.8, v); return parpa(pr, t, 0.9); }
  if (pa === "Q1r") {
    const b = eio(sg(t, T.q1r + 0.02, T.q1r + 0.26)), k = eio(sg(t, T.q1r + 0.0, T.q1r + 0.24)), w = eio(sg(t, T.c12 + 0.62, T.c12 + 0.85)); const pr = parado({ x: XC, z: 0 }, t, cam, VCxz(cam), 0, V3(XC + lerp(0.1, -0.75, w), 1.42, 1.2), E_SOSPECHA, 1.4, 0.55); pr.giro += 0.1; if (w < 0.5) pr.ojos = { ...pr.ojos, x: 0.1 };
    pr.manoD = lerpV([-0.05, 0.3, 0.42], [-0.25, 0.14, 0.37], b); pr.codoD = [-1, -0.7, -0.1]; pr.cel = "c"; pr.celD = 1; { const m = eio(sg(t, T.c12 + 0.02, T.c12 + 0.2)) * (1 - eio(sg(t, T.c12 + 0.56, T.c12 + 0.76))); pr.ojos.y = lerp(pr.ojos.y, 1, m); pr.ojos.x = lerp(pr.ojos.x, 0, m); pr.cabeza.asiente = lerp(pr.cabeza.asiente, -0.1, m); pr.cejas = { ...pr.cejas, alto: lerp(pr.cejas.alto, 0.8, m) }; } pr.manoI = [0.28, 0.0, 0.1];   /* (r2) sin mano: los ojos suben a la toalla y vuelven */ SPK(pr, [T.c12, "c12", 0.8]); return parpa(pr, t, 0.75);
  }
  return null;
}
// ---- Carolina afuera (P2, P3, P4, Q3, Q4, Q5) ----
function poseCaro(t, pa, cam) {
  if (["P2", "P2e", "Q5", "Q5e"].includes(pa)) {
    const q = pa[0] === "Q", X = q ? E2 : E1, a = q ? T.abre2 : T.abre, d = q ? T.c19 : T.c5, k = q ? "c19" : "c5", k0 = q ? "c3b" : "c3", ab = pa.endsWith("e") ? eio(sg(t, a, a + 0.5)) : 0;
    const pr = parado({ x: X, z: 0 }, t, cam, { x: X + 0.62, z: 2.6 }, 0.0, V3(X + 0.62, 1.42, 2.6), E_TRANQUI, 1.4, 0.4); pr.giro = lerp(0.3, 0.02, ab); const mx = X + lerp(0.85, -0.5, ab); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(mx, 1.42, 2.6), 1.4, 0.4)); cara(pr, mezE(E_TRANQUI, E_CONVENCIDA, sg(t, d - 0.1, d + 0.1)));
    tel(pr, "c", "D", 1); if (!q) pr.llave = 1; else { pr.manoI = [0.27, -0.06, 0.08]; } SPK(pr, [T[k0], k0, 0.8], [d, k, 0.85]); return parpa(pr, t, q ? 0.4 : 1.25);
  }
  if (pa === "P3" || pa === "Q3") {
    const q = pa === "Q3", t0 = q ? T.q3 : T.p3, v = q ? "c6b" : "c6", u = eo(sg(t, t0 - 0.1, t0 + 0.62)), pr = parado({ x: XS - 0.12, z: lerp(-1.15, 0.5, u) }, t, cam, VCxz(cam), 0, t < T[v] + CORTE.c6 ? V3(XS + 0.74, 1.4, 1.2) : V3(cam[0] + 0.3, 1.4, cam[2]), E_CONVENCIDA, 1.4, 0.5); pr.paso = 0.9 * (1 - sg(u, 0.85, 1)); pr.giro *= u;
    if (q && t > T.l15 + 0.1) Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(XS + 1.0, 1.95, 0.3), 1.4, 0.7));
    const g = eio(sg(t, T[v] + CORTE.c6 - 0.05, T[v] + CORTE.c6 + 0.16)) * (1 - eio(sg(t, T[v] + 1.5, T[v] + 1.75))); pr.manoD = lerpV([-0.29, -0.05, 0.08], [-0.06, 0.32, 0.25], g); pr.codoD = [-1, -0.7, 0]; SPK(pr, [T[v], v, 0.9]); if (q && t > T.l15) pr.habla = true; return parpa(pr, t, 0.8);
  }
  if (pa === "P4" || pa === "Q4") {
    const q = pa === "Q4", a = q ? T.abreG2 : T.abreG, v = q ? "c16" : "c7", s = eio(sg(t, a + 0.12, a + 0.5)); const pr = parado({ x: XG - lerp(0.2, 0.44, s), z: ZP + lerp(-0.46, 0.8, s) }, t, cam, VCxz(cam), 0, V3(XG + 0.9, 1.3, 2.2), q ? E_CONVENCIDA : E_CONVENCIDA, 1.4, 0.45); pr.paso = 0.7 * (s > 0.02 && s < 0.98 ? 1 : 0);
    if (q && t > T.c16 + 0.1) pr.cejas = { alto: 0.7, ang: 0.15, asim: 0.4 }; SPK(pr, [T[v], v, 0.9]); return parpa(pr, t, 2.1);
  }
  if (false) { const q = pa === "Q4b", pr = BASE(-0.18, 1.5, Math.PI - 0.42, t); pr.cabeza.giro = -0.12 + 0.1 * Math.sin((t - (q ? T.q4b : T.p4b)) * 3); pr.cabeza.ladea = 0.05; pr.espalda = 1; return pr; }
  return null;
}
// ---- Lorena ----
function poseLorena(t, pa, cam) {
  if (pa === "P1") { const u = eio(sg(t, T.l2 - 0.15, T.l2 + 0.1)), f = eio(sg(t, T.l2 + LEN.l2, T.l2 + LEN.l2 + 0.25)); const pr = parado({ x: XG - 0.6, z: 0.12 }, t, cam, VCxz(cam), 0, V3(lerp(XG + 0.1, XG - 0.1, u), 1.32, 2.4), mezE(E_ALEGRE, E_TRANQUI, f), 1.38, 0.5); pr.giro += 0.16; tel(pr, "l", "D", 1); pr.manoI = [0.27, -0.04, 0.08]; SPK(pr, [T.l2, "l2", 0.85]); return parpa(pr, t, 1.95); }
  if (pa === "P2s") { const u = eio(sg(t, T.p2s, T.p2s + 0.24)), i = T.p2s + 0.22, g = lerp(0, -0.34, eio(sg(t, i, i + 0.14))) + lerp(0, 0.9, eio(sg(t, i + 0.3, i + 0.48))) + lerp(0, -0.56, eio(sg(t, T.l4 - 0.1, T.l4 + 0.1)));
    const cx = (OCH.pu0 + OCH.pu1) / 2, w = enOchava("local", cx - 0.06, 0, lerp(-0.1, 0.3, u)), pr = BASE(w.x, w.z, -Math.PI / 4 - 0.05, t); pr.y = 0.07; cara(pr, mezE(E_TRANQUI, E_DUDA, sg(t, i + 0.2, i + 0.4))); pr.inclina = 0.03 + 0.07 * u; pr.cabeza = { giro: g, asiente: 0, ladea: -0.05 * Math.sign(g) * Math.abs(g) }; pr.ojos.x = cl(g * 2.2, -0.8, 0.8); pr.ojos.y = 0; pr.habla = t > i - 0.1 && t < i + 0.7; tel(pr, "l", "D", 1); SPK(pr, [T.l4, "l4", 0.85]); return parpa(pr, t, 0.2); }
  if (pa === "P3" || pa === "Q3") {
    const q = pa === "Q3", pr = parado(LOR_3, t, cam, { x: XS - 0.2, z: 0.6 }, 0.52, W2({ x: XS - 0.16, z: 0.5 }, 1.42), q ? E_ALEGRE : E_TRANQUI, 1.4, 0.6);
    if (q) { const g = eio(sg(t, T.l15 - 0.12, T.l15 + 0.12)), c = eio(sg(t, T.l15 + CORTE.l15 - 0.1, T.l15 + CORTE.l15 + 0.1)); const M1 = mirar(pr.x, pr.z, pr.giro, V3(cam[0] - 0.2, 1.4, cam[2]), 1.4, 0.7); pr.cabeza.giro = lerp(pr.cabeza.giro, M1.cabeza.giro, c); pr.ojos.x = lerp(pr.ojos.x, M1.ojos.x, c); if (g > 0 && c < 0.5) { pr.ojos.x = lerp(pr.ojos.x, 0.5, g); pr.ojos.y = lerp(pr.ojos.y, 0.7, g); pr.cabeza.asiente = lerp(pr.cabeza.asiente, -0.12, g); } pr.mundoI = [XS + 1.08, 1.54, 0.6, g]; pr.codoI = [1, -0.7, -0.1]; pr.senala = g; SPK(pr, [T.l15, "l15", 0.85]); }
    else { const d = eio(sg(t, T.p3 + 0.5, T.p3 + 0.8)); cara(pr, mezE(E_TRANQUI, E_COMOPUEDE, d)); }
    return parpa(pr, t, 1.4);
  }
  if (pa === "P4" || pa === "Q4") { const q = pa === "Q4", pr = parado({ x: XG + 0.24, z: ZP - 0.62 }, t, cam, VCxz(cam), 0, V3(XG + 0.8, 1.3, 2.0), q ? E_ALEGRE : E_COMOPUEDE, 1.4, 0.4); return parpa(pr, t, 0.35); }
  if (pa === "P4s") { const pr = parado(LOR_4, t, cam, VCxz(cam), 0, V3(cam[0] - 0.25, 1.35, cam[2]), E_COMOPUEDE, 1.4, 0.3); const o = sg(t, T.p4s + 0.42, T.p4s + 0.5) * (1 - sg(t, T.p4s + 0.72, T.p4s + 0.8)); pr.giro += 0.12; pr.ojos.x = lerp(pr.ojos.x, 0.62, o); pr.respira = 0; pr.boca.sonrisa = lerp(0.5, 0.72, eio(sg(t, T.p4s + 0.15, T.p4s + 0.6))); pr.boca.ancho = 1.1; pr.manoI = [0.05, 0.12, 0.26]; pr.manoD = [-0.05, 0.12, 0.26]; pr.habla = t < T.p4s + 0.3; return parpa(pr, t, -((T.p4s + 0.52) % 2.9) + 2.9); }
  if (pa === "Q2" || pa === "Q2r") { const m = pa === "Q2" ? V3(LOR_T.x, 0.85, LOR_T.z + 0.45) : V3(LOR_T.x + 0.85, 1.42, 1.3), pr = parado(LOR_T, t, cam, VCxz(cam), 0, m, pa === "Q2" ? E_ALEGRE : E_CONVENCIDA, 1.4, 0.55); AGARRA(pr, 0.15, 0.2, 0.32); pr.tab = 1; SPK(pr, [T.l14, "l14", 0.85]); return parpa(pr, t, 0.6); }
  if (pa === "Q4b") { const g = sg(t, T.l17 - 0.1, T.l17 + 0.1), pr = parado({ x: 0.92, z: 0.6 }, t, cam, { x: -0.3, z: 1.4 }, 0.5, W2({ x: -0.3, z: 1.45 }, 1.42), mezE(E_TRANQUI, E_CONVENCIDA, g), 1.4, 0.6); pr.manoI = [0.27, -0.02, 0.1]; pr.manoD = [-0.27, -0.02, 0.1]; SPK(pr, [T.l17, "l17", 0.85]); return parpa(pr, t, 1.8); }
  if (pa === "Q4c") { const g = eio(sg(t, T.senala, T.senala + 0.2)), pr = parado({ x: 0.08, z: 0.35 }, t, cam, { x: 0.8, z: 0.3 }, 0.55, W2({ x: 0.85, z: 0.3 }, 1.35), E_ALEGRE, 1.4, 0.6); pr.manoD = lerpV([-0.28, -0.04, 0.06], [-0.5, 0.42, 0.16], g); pr.codoD = [-0.6, -1, -0.1]; pr.muestra = g; return parpa(pr, t, 2.3); }
  if (pa === "C") { const pr = parado(LOR_C, t, cam, VCxz(cam), 0, VC(cam), E_ALEGRE, 1.36, 0.3); AGARRA(pr, 0.15, 0.1, 0.31); SPK(pr, [T.l21, "l21", 0.85]); return parpa(pr, t, 2.6); }
  return null;
}
// ---- Lorena en su casa, con la toalla (Q5) ----
function poseLoreT(t, pa, cam) {
  if (pa !== "Q5s" && pa !== "Q5f") return null;
  const f = pa === "Q5f", pr = parado({ x: XL, z: 0 }, t, cam, VCxz(cam), 0, f && t < T.l20 - 0.12 ? V3(XL - 0.1, 1.95, 1.2) : V3(cam[0] + (f ? 0 : 0.2), 1.42, cam[2]), f ? mezE({ ojos: { abiertos: 1 }, cejas: { alto: 0.75, ang: 0.5 }, boca: { sonrisa: 0.1, ancho: 0.85 } }, E_CONVENCIDA, eio(sg(t, T.l20 - 0.2, T.l20))) : E_DUDA, 1.4, 0.35); pr.giro -= 0.1;
  tel(pr, "l", "I", 1); if (!f) { pr.manoD = [-0.17, 0.24, 0.32]; pr.codoD = [-1, -0.7, -0.1]; pr.mate = 1; SPK(pr, [T.l4b, "l4b", 0.85]); }
  else { const k = eio(sg(t, T.tocaT, T.tocaT + 0.22)) * (1 - eio(sg(t, T.l20 - 0.12, T.l20 + 0.12))); pr.manoD = [-0.27, 0.0, 0.1]; pr.ojos.y = lerp(pr.ojos.y, 1, k); pr.ojos.x = lerp(pr.ojos.x, 0, k); pr.cabeza.asiente = lerp(pr.cabeza.asiente, -0.12, k); SPK(pr, [T.l20, "l20", 0.9]); }
  return parpa(pr, t, f ? 0.15 : 1.0);
}
// ---- los tres del banco. MIRA: al frente o al piso, nunca a Lorena: hablan con otra gente ----
const BANCO = [[noel, 0, "sn", "n8", "D", V3(-0.3, 1.05, 2.6)], [mario, 1, "sm", "m9", "I", V3(0.62, 0.35, 1.5)], [carmen, 2, "sk", "k10", "I", V3(1.9, 1.35, 2.6)]];
function poseBanco(b, t, pa, cam) {
  const [per, i, s, v, lado, mira] = b;
  if (pa === "P4b") { const pr = enBanco(per, i, t, 0, V3(-0.6, 1.4, 2.6), [E_SECA, E_PENA, E_TRANQUI][i], { giro: [-0.06, -0.12, -0.16][i] }); return parpa(pr, t, 1.9 + i * 0.35); }
  if (pa === "P5") {
    const u = eio(sg(t, T[s], T[s] + 0.25)), e = [E_CONVENCIDA, { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.5, ang: 0.8 }, boca: { sonrisa: 0.12, ancho: 0.9 } }, E_PLACIDA][i];
    const pr = enBanco(per, i, t, 0, u > 0.3 ? mira : V3(XB[i], 0.55, 0.9), mezE([E_SECA, E_PENA, E_TRANQUI][i], e, u), { zb: i === 1 ? 0.06 : 0, giro: [-0.05, 0, 0.05][i] }); const sx = lado === "I" ? 1 : -1; tel(pr, ["n", "m", "k"][i], lado, u, [sx * 0.13, 0.14, 0.42]); if (i === 1) pr.cabeza.asiente = Math.min(pr.cabeza.asiente, 0.2); SPK(pr, [T[v], v, 0.9]); return parpa(pr, t, 0.3 + i * 0.95);
  }
  if (pa === "Q4c" && per === noel) { const d = eio(sg(t, T.sienta, T.sienta + 0.3)) * (1 - eio(sg(t, T.sienta + 0.36, T.sienta + 0.62))), al = 0.98; const pr = BASE(1.06 + 0.5 * (1 - eo(sg(t, T.q4c - 0.08, T.q4c + 0.24))), lerp(0.4, 0.2, d), -0.1, t); pr.paso = 0.7 * (1 - sg(t, T.q4c + 0.1, T.q4c + 0.22)); pr.sentado = 0.62 * d; pr.y = -0.25 * al * (1 - Math.cos((Math.PI / 2) * pr.sentado)); pr.inclina = 0.03 + 0.46 * d; pr.manoI = lerpV([0.28, -0.05, 0.08], [0.27, 0.06, 0.2], d); pr.manoD = lerpV([-0.28, -0.05, 0.08], [-0.27, 0.06, 0.2], d); const h = eio(sg(t, T.n18 - 0.1, T.n18 + 0.06)); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, t < T.senala + 0.12 ? V3(1.05, 0.9, 1.6) : h < 0.5 ? W2({ x: 0.08, z: 0.35 }, 1.4) : V3(cam[0], 1.4, cam[2]), 1.35, 0.55)); if (d > 0.3) pr.cabeza.asiente -= 0.2 * d; cara(pr, t < T.senala + 0.12 ? E_TRANQUI : mezE({ ojos: { abiertos: 1 }, cejas: { alto: 0.9, ang: 0.1 }, boca: { sonrisa: 0.2, ancho: 0.85 } }, E_CONVENCIDA, h)); SPK(pr, [T.n18, "n18", 0.9]); return parpa(pr, t, 0.45); }
  return null;
}
function poseVale(t, pa, cam) {
  if (pa === "Q2r") { const u = eo(sg(t, T.q2r + 0.12, T.q2r + 0.75)), pr = parado({ x: lerp(2.2, 1.22, u), z: 0.7 }, t, cam, { x: LOR_T.x, z: 1.2 }, 0.3, W2(LOR_T, 1.42), E_CONVENCIDA, 1.38, 0.32); pr.paso = 0.8 * (1 - sg(u, 0.85, 1)); pr.giro = -0.42; pr.cabeza = { giro: -0.12, asiente: 0.02, ladea: 0.03 }; pr.ojos.x = -0.6; pr.ojos.y = 0; pr.manoD = [-0.17, 0.3, 0.32]; pr.manoI = [0.22, 0.26, 0.28]; pr.codoD = [-0.8, -0.8, -0.2]; pr.codoI = [0.8, -0.8, -0.2]; pr.mateV = 1; return parpa(pr, t, 0.9); }
  return null;
}
