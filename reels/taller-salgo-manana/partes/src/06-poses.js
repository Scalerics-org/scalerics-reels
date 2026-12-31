// =====================================================================================================
// LOS PERSONAJES (es verano: Walter de remera a rayas, Graciela de manga corta)
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const CAMISA_O = 0x36568c;
const oscar = mkP({ ...ELENCO.oscar, franja: null, cuelloAlto: 0.03, camisa: CAMISA_O, cuello: 0x27406b, cuelloBotones: false });
const maxi = mkP({ ...ELENCO.maxi });
const walter = mkP({ ...ELENCO.walter, ojeras: null, mejillasBajas: true, campera: null, corbata: null, mangas: "cortas", camisa: 0xf2efe2, cuello: MARCA.navy3, cuelloFino: true, cuelloAlto: 0.03, pantalon: 0xc9a46b, zapatos: MARCA.navy3 });
const graciela = mkP({ ...ELENCO.clienta, sinPatillas: true, mangas: "cortas" });
// (r1) los otros dos que salen mañana (P3): uno a las 18:10, otro a las 19:00, en el lugar de Walter
const otro1 = mkP({ ...ELENCO.sergio, mangas: "cortas", campera: null }), otro2 = mkP({ ...ELENCO.hector, chaleco: null, mangas: "cortas" });
const TODOS = [oscar, maxi, walter, graciela, otro1, otro2];
// la remera de Walter: tres rayas navy que siguen el torso
for (const [y, r] of [[0.36, 0.218], [0.27, 0.23], [0.18, 0.238], [0.09, 0.236]]) { const f = mesh(new THREE.TorusGeometry(r, 0.014, 8, 44), mat(MARCA.navy3, 0.7), 0, y, 0); f.rotation.x = Math.PI / 2; f.scale.set(1, 0.86, 1); walter.cuerpo.add(f); }
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// Graciela sentada: la pollera de pie atravesaría la reposera; va otra, acostada sobre los muslos
const POLL_G = graciela.cuerpo.children.filter((o) => o.isMesh && o.geometry.type === "CylinderGeometry" && Math.abs(o.position.y + 0.1) < 0.001);
const FALDA = new THREE.Group(); graciela.raiz.add(FALDA); { const m = mat(MARCA.navy3, 0.75), a = mesh(rbox(0.4, 0.18, 0.4, 0.085, 5), m, 0, 0.545, 0.12); FALDA.add(a); }
// ---- lentes de sol ----
function crearLentesSol(per, marcoC, soloVidrio = false) {
  const g = new THREE.Group(), v = new THREE.MeshStandardMaterial({ color: 0x0d1320, roughness: 0.12, metalness: 0.45, envMapIntensity: 1.6 }), m = mat(marcoC, 0.4);
  for (const s of [-1, 1]) { const k = 1.13, a = s * 0.34, l = new THREE.Group(); l.position.set(0.3 * k * Math.sin(a), 0.276 + 0.291 * k * 0.06, 0.285 * k * Math.cos(a)); l.rotation.y = a * 0.85; g.add(l); const d = mesh(new THREE.SphereGeometry(1, 28, 16), v); d.scale.set(0.09, 0.082, 0.022); l.add(d); if (!soloVidrio) { const t = mesh(new THREE.TorusGeometry(0.09, 0.013, 10, 34), m); t.scale.y = 0.92; l.add(t); } const b = mesh(new THREE.CircleGeometry(0.017, 14), new THREE.MeshBasicMaterial({ color: 0xdfe8f2 }), -0.03, 0.03, 0.021); b.scale.set(1.6, 0.7, 1); b.rotation.z = 0.7; l.add(b); if (!soloVidrio) { const p = caja(0.014, 0.018, 0.24, m, s * 0.082, 0.01, -0.12, 0.005); p.rotation.y = -s * 0.24; l.add(p); } }
  if (!soloVidrio) g.add(caja(0.06, 0.018, 0.018, m, 0, 0.31, 0.322, 0.006)); per.cabeza.add(g); g.visible = false; return g;
}
const LEN_W = crearLentesSol(walter, MARCA.navy), LEN_G = crearLentesSol(graciela, MARCA.navy2, true), LEN_1 = crearLentesSol(otro1, MARCA.navy); LEN_1.visible = true;
// el celular en la oreja (P5a)
const CEL_O = new THREE.Group(); walter.cabeza.add(CEL_O); CEL_O.add(caja(0.022, 0.25, 0.125, M.cr2, 0, 0, 0, 0.012)); CEL_O.add(caja(0.012, 0.235, 0.112, M.navy, 0.012, 0, 0, 0.01)); CEL_O.position.set(0.345, 0.2, 0.07); CEL_O.rotation.set(-0.35, 0.12, 0.06);
// las manos abiertas (reemplazan el puño donde se ve)
const PALMAS = {}; for (const [k, per] of [["o", oscar], ["m", maxi], ["w", walter], ["g", graciela]]) for (const l of ["D", "I"]) { PALMAS[k + l] = crearManoAbierta(per.cfg.piel, l === "I"); scene.add(PALMAS[k + l]); }
// ================= DÓNDE ESTÁ CADA UNO =================
const WAL_0 = { x: -0.87, z: 0.5 }, OSC_0 = { x: 0.87, z: 0.5 };                    // el encuadre madre
const MAX_2 = { x: -0.28, z: 0.62 }, WAL_2 = { x: 0.52, z: 0.55 };                    // P2: contra la carga
const MAX_4 = { x: -0.28, z: 0.62 }, AUX_4 = [0.3, 0.325, 0.72];
const WAL_F = { x: -0.52, z: 1.0 }, OSC_F = { x: 0.52, z: 1.0 };                      // P4f: se miran, la sombrilla atrás al medio
const OSC_P = { x: 0.58, z: 0.5 }, OSC_5 = { x: 0.16, z: 2.1 };
// ================= POSES =================
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
const VC = (c) => V3(c[0], c[1], c[2]);
const AC = (c) => ({ x: c[0], z: c[2] });
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
function parado(pos, t, cam, giro, e = {}) { const pr = BASE(pos.x, pos.z, 0, t); pr.giro = giroA(pos.x, pos.z, cam[0], cam[2]) + giro; return cara(pr, e); }
const CINTURA = (pr) => { pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; pr.manoD = [-0.27, 0.06, 0.06]; pr.codoD = [-1, -0.1, -0.35]; };
const REPOSO = (pr) => { pr.manoI = [0.27, -0.06, 0.08]; pr.manoD = [-0.27, -0.06, 0.08]; };
const MATE_D = (pr, u = 0) => { pr.manoD = lerpV([-0.13, 0.2, 0.34], [-0.1, 0.42, 0.38], u); pr.codoD = [-1, -0.5, -0.1]; };   // el mate en la derecha, a la altura del pecho; u = tomando
const E_CONTENTO = { ojos: { abiertos: 0.98, feliz: 0.3 }, cejas: { alto: 0.45, ang: 0.0 }, boca: { sonrisa: 0.7, ancho: 1.04 } };
const E_CALMA = { ojos: { abiertos: 0.92, feliz: 0.15 }, cejas: { alto: 0.2, ang: 0.05 }, boca: { sonrisa: 0.3, ancho: 1.0 } };
const E_MIDE = { ojos: { abiertos: 0.98, feliz: 0 }, cejas: { alto: 0.35, ang: -0.1, asim: 0.45 }, boca: { sonrisa: -0.15, ancho: 0.88 } };
const E_SERIO = { ojos: { abiertos: 0.9, feliz: 0 }, cejas: { alto: 0.05, ang: -0.15 }, boca: { sonrisa: -0.12, ancho: 0.9 } };
const E_PREOC = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.5, ang: 0.5 }, boca: { sonrisa: -0.15, ancho: 0.88 } };
const E_CANSADO = { ojos: { abiertos: 0.8, feliz: 0 }, cejas: { alto: 0.3, ang: 0.45 }, boca: { sonrisa: 0.05, ancho: 0.94 } };
const E_SORPRESA = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.95, ang: 0.1 }, boca: { sonrisa: 0.0, ancho: 0.8 } };
const E_PLACER = { ojos: { abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.4, ang: 0.05 }, boca: { sonrisa: 0.75, ancho: 1.06 } };
const mezE = (a, b, u) => ({ ojos: { abiertos: lerp(a.ojos.abiertos ?? 1, b.ojos.abiertos ?? 1, u), feliz: lerp(a.ojos.feliz ?? 0, b.ojos.feliz ?? 0, u) }, cejas: { alto: lerp(a.cejas.alto, b.cejas.alto, u), ang: lerp(a.cejas.ang, b.cejas.ang, u), asim: lerp(a.cejas.asim ?? 0, b.cejas.asim ?? 0, u) }, boca: { sonrisa: lerp(a.boca.sonrisa, b.boca.sonrisa, u), ancho: lerp(a.boca.ancho, b.boca.ancho, u) } });
// la cabeza y los ojos: g = giro, a = asiente, x / y = pupilas
const miraA = (pr, g, a, x, y, l = 0.02) => { pr.cabeza = { giro: g, asiente: a, ladea: l }; pr.ojos = { ...pr.ojos, x, y }; return pr; };
// en el encuadre madre: el cuerpo de 3/4 a la cámara. lado: +1 Walter (izquierda, mira hacia +x), -1 Óscar
const madre = (pos, t, lado, e) => { const pr = BASE(pos.x, pos.z, lado * 0.34, t); return miraA(cara(pr, e), lado * 0.24, 0.0, lado * 0.6, 0.0); };
// sentado en una reposera: la cadera sobre la lona, las piernas estiradas, recostado
function sentar(per, ch, t, e, incl = -0.36) { const pr = BASE(ch.x, ch.z, ch.g ?? 0, t); Object.assign(pr, { y: 0.31 - per.CADERA * (per.cfg.alto ?? 1), sentado: 1, piernasRectas: 0, inclina: incl }); cara(pr, e); return miraA(pr, 0, -incl * 0.7, 0, 0); }
const LLAVE_MANO = (pr) => { pr.manoI = [0.16, 0.27, 0.36]; pr.codoI = [1, -0.6, 0]; };
// (r2) la mano apoyada ARRIBA del apoyabrazos: el antebrazo va horizontal por encima de la madera
const APOYA = (per, pr, ch, l) => { const s = l === "I" ? 1 : -1, g = ch.g ?? 0, x = s * 0.325, z = 0.12; per.poner({ ...pr }); pr["mano" + l] = aCuerpo(per, V3(ch.x + x * Math.cos(g) + z * Math.sin(g), 0.515, ch.z - x * Math.sin(g) + z * Math.cos(g))); pr["codo" + l] = [s * 0.25, -0.7, -0.9]; };
function poseOscar(t, pa) {
  if (pa === "P1" || pa === "Q4") {
    const q = pa === "Q4", pr = madre(OSC_0, t, -1, q ? E_CALMA : E_MIDE); MATE_D(pr); pr.manoI = [0.27, 0.0, 0.08];
    if (!q) { // recorre la carga de abajo hasta arriba, sin mover casi la cabeza
      const a = eio(sg(t, T.recorre - 0.25, T.recorre)), b = eio(sg(t, T.recorre + 0.05, T.o2 - 0.1)), c = eio(sg(t, T.o2 - 0.02, T.o2 + 0.16)); let g = -0.24, as = 0, x = -0.6, y = 0;
      g = lerp(g, -0.42, a); as = lerp(as, 0.2, a); x = lerp(x, -0.8, a); y = lerp(y, -0.75, a); as = lerp(as, -0.1, b); y = lerp(y, 0.8, b); g = lerp(g, -0.2, c); as = lerp(as, 0.02, c); x = lerp(x, -0.6, c); y = lerp(y, 0.05, c); miraA(pr, g, as, x, y); if (b > 0.5) pr.cejas = { alto: lerp(0.35, 0.8, b), ang: 0, asim: 0.3 }; SPK(pr, [T.o2, "o2", 0.8]);
    }
    return pr;
  }
  if (pa === "P3") { const pr = madre(OSC_0, t, -1, E_SERIO), k = t < T.s2 ? 0 : t < T.s3 ? 1 : 2; miraA(pr, -0.36, [0.0, 0.1, 0.16][k], -0.7, [-0.1, -0.5, -0.7][k]); MATE_D(pr, k === 1 ? 1 : 0); return pr; }
  if (pa === "P4o") { const pr = parado(OSC_P, t, CAM_4O, -0.22, E_SERIO); miraA(pr, -0.1, 0.02, -0.35, 0); const u = Math.sin(Math.PI * sg(t, T.o7 + 0.1, T.o7 + 0.6)); pr.cabeza.giro += 0.14 * Math.sin(sg(t, T.o7 + 0.05, T.o7 + 0.85) * 4 * Math.PI) * (u > 0 ? 1 : 0); CINTURA(pr); SPK(pr, [T.o7, "o7", 0.75]); return pr; }
  if (pa === "P4f" || pa === "Q4r") {
    const f = pa === "P4f" ? T.gira : T.flop2 + 0.08, u = eio(sg(t, f, f + 0.2));
    if (pa === "P4f") { const pr = parado(OSC_F, t, CAM_4F, -0.75, mezE(E_SERIO, E_SORPRESA, u)); miraA(pr, lerp(-0.2, -0.44, u), lerp(0.02, -0.2, u), lerp(-0.6, -0.8, u), lerp(0, 0.6, u)); REPOSO(pr); return pr; }
    const pr = madre(OSC_0, t, -1, mezE(E_CALMA, E_SORPRESA, u)); MATE_D(pr); miraA(pr, lerp(-0.24, 0.5, u), 0, lerp(-0.5, 0.8, u), 0); return pr;
  }
  if (pa === "P5") { const pr = parado(OSC_5, t, CAM_5B, 0.5, E_SERIO); miraA(pr, 0.34, 0.16, 0.6, -0.4); MATE_D(pr); return pr; }
  if (pa === "Q4f") { const pr = BASE(OSC_0.x, OSC_0.z, lerp(-0.34, 0.45, eio(sg(t, T.q4f, T.llega + 0.1))), t); cara(pr, E_MIDE); miraA(pr, 0.3, 0.05, 0.8, -0.2); pr.cejas = { alto: 0.7, ang: 0, asim: 0.4 }; MATE_D(pr); return pr; }
  if (pa === "Q2") { const pr = madre(OSC_0, t, -1, E_CALMA); MATE_D(pr); miraA(pr, -0.26, 0.04, -0.6, -0.1); SPK(pr, [T.o13, "o13", 0.75]); return pr; }
  if (pa === "Q2o") { const pr = parado(OSC_P, t, CAM_4O, -0.18, E_CALMA); miraA(pr, -0.05, 0, -0.2, 0); pr.boca.sonrisa = 0.45; MATE_D(pr); SPK(pr, [T.o15, "o15", 0.7]); return pr; }
  if (pa === "Q4e") {
    // la mirada: SOLO los ojos, de una punta a la otra del auto (1 s)
    const pr = parado(OSC_P, t, CAM_4E, -0.02, { ojos: { abiertos: 0.96, feliz: 0 }, cejas: { alto: 0.1, ang: -0.05 }, boca: { sonrisa: 0.12, ancho: 0.95 } }); const a = eio(sg(t, T.ojos, T.ojos + 0.26)), b = eio(sg(t, T.ojos + 0.36, T.ojos + 0.82)), c = eio(sg(t, T.ojos + 0.9, T.ojos + 1.04)), m = eio(sg(t, T.o16 + 1.45, T.o16 + 1.75));
    miraA(pr, 0, 0, lerp(lerp(lerp(0, -1, a), 1, b), 0, c), lerp(0, -0.1, a * (1 - c)), 0); pr.cejas.asim = 0.35 * c; pr.boca.sonrisa = lerp(0.12, 0.55, m); pr.ojos.feliz = 0.35 * m; SPK(pr, [T.o16, "o16", 0.7]); return pr;
  }
  if (pa === "C") { const pr = sentar(oscar, { ...CH.w, g: 0 }, t, { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.7, ancho: 1.06 } }, -0.2); miraA(pr, 0, 0.16, 0, 0); MATE_D(pr); pr.manoD = [-0.27, 0.24, 0.32]; APOYA(oscar, pr, { ...CH.w, g: 0 }, "I"); SPK(pr, [T.o17, "o17", 0.65]); return pr; }
  return null;
}
function poseWalter(t, pa) {
  if (pa === "P1" || pa === "Q4") { const t0 = pa === "P1" ? T.w1 : T.w1b, pr = madre(WAL_0, t, 1, E_CONTENTO); LLAVE_MANO(pr); pr.manoD = [-0.27, 0.0, 0.08]; const u = eio(sg(t, t0 + 1.3, t0 + 1.55)); pr.cabeza.ladea = lerp(0.02, -0.08, u); pr.cabeza.asiente = 0.06 * Math.sin(Math.PI * sg(t, t0 + 1.5, t0 + 2.2)); pr.cejas.alto = lerp(0.45, 0.8, u); SPK(pr, [t0, "w1", 0.8]); return pr; }
  if (pa === "P2w") { const pr = parado(WAL_2, t, CAM_2W, -0.5, E_CONTENTO); miraA(pr, 0.1, 0, -0.5, 0, 0.06); const u = eio(sg(t, T.w4 + 0.1, T.w4 + 0.35)); miraA(pr, lerp(-0.1, 0.12, u), 0.03, lerp(-0.6, -0.3, u), 0, 0.06); pr.manoD = lerpV([-0.27, 0.0, 0.08], [-0.42, 0.1, 0.24], u); pr.codoD = [-1, 0.2, -0.3]; pr.dedoD = u; pr.manoI = [0.27, 0.0, 0.08]; SPK(pr, [T.w4, "w4", 0.8]); return pr; }
  if (pa === "P4f") { const u = eio(sg(t, T.gira + 0.03, T.gira + 0.23)), pr = parado(WAL_F, t, CAM_4F, 0.75, mezE(E_PREOC, E_SORPRESA, u)); miraA(pr, lerp(0.2, 0.44, u), lerp(0.02, -0.2, u), lerp(0.6, 0.8, u), lerp(0, 0.6, u)); REPOSO(pr); return pr; }
  if (pa === "P5") { const pr = sentar(walter, CH.w, t, E_PLACER); pr.cejas = { alto: 1.15, ang: 0.05 }; miraA(pr, 0.06, 0.2, 0, 0, 0.04); APOYA(walter, pr, CH.w, "D"); const u = eio(sg(t, T.frena, T.frena + 0.3)); pr.cabeza.giro = lerp(0.06, 0.2, u); walter.poner({ ...pr }); walter.raiz.updateMatrixWorld(true); pr.manoI = aCuerpo(walter, CEL_O.localToWorld(V3(0.052, -0.13, 0.0))); pr.codoI = [1, -0.7, 0.3]; SPK(pr, [T.w8, "w8", 0.8]); return pr; }
  if (pa === "Q1") { const u = eio(sg(t, T.w11 + 0.62, T.w11 + 0.85)), pr = parado({ x: KX - 0.12, z: 0 }, t, CAM_K, 0, { ojos: { abiertos: 1, feliz: 0.15 }, cejas: { alto: 0.6, ang: 0.05 }, boca: { sonrisa: 0.3, ancho: 0.98 } }); miraA(pr, lerp(0.16, 0.4, u), lerp(0.16, 0.0, u), lerp(0.45, 0.8, u), lerp(-0.6, 0, u)); pr.manoI = [0.4, 0.3, 0.24]; pr.codoI = [0.5, -1, 0.1]; REPOSO({}); pr.manoD = [-0.27, -0.02, 0.08]; SPK(pr, [T.w11, "w11", 0.8]); return pr; }
  if (pa === "Q4f") { const pr = madre(WAL_0, t, 1, E_SORPRESA); miraA(pr, 0.4, 0, 0.9, 0); LLAVE_MANO(pr); return pr; }
  if (pa === "Q4r") { const u = eio(sg(t, T.flop2 + 0.06, T.flop2 + 0.26)), pr = madre(WAL_0, t, 1, mezE({ ojos: { abiertos: 0.8, feliz: 0.8 }, cejas: { alto: 0.6, ang: 0 }, boca: { sonrisa: 0.95, ancho: 1.12 } }, E_SORPRESA, u)); pr.cabeza.asiente = -0.06 * Math.abs(Math.sin((t - T.q4r) * 11)) * (1 - u); LLAVE_MANO(pr); return pr; }
  return null;
}
function poseMaxi(t, pa) {
  if (pa === "P2") { const pr = parado(MAX_2, t, CAM_2, 0.45, E_PREOC), u = eio(sg(t, T.m3 + 0.05, T.m3 + 0.3)); miraA(pr, lerp(0.42, -0.12, u), lerp(0.2, 0, u), lerp(0.8, 0.0, u), lerp(-0.5, 0.05, u)); pr.manoI = [0.2, 0.28, 0.38]; pr.codoI = [1, -0.6, 0]; REPOSO({}); pr.manoD = [-0.27, 0.0, 0.08]; SPK(pr, [T.m3, "m3", 0.8]); return pr; }
  if (pa === "P3") {
    const k = t < T.s2 ? 0 : t < T.s3 ? 1 : 2, x = [-0.52, 0.06, -0.16][k], pr = BASE(x, 0.62, [0.9, -0.9, 0.55][k], t); cara(pr, k === 2 ? E_CANSADO : E_SERIO); miraA(pr, [0.1, -0.1, 0.2][k], 0.14, [0.3, -0.3, 0.5][k], -0.5); pr.inclina = 0.12; const w = Math.sin((t - T.p3) * 12) * 0.06; pr.manoI = [0.2, 0.34 + w, 0.36]; pr.codoI = [1, -0.6, 0]; pr.manoD = [-0.2, 0.34 - w, 0.36]; pr.codoD = [-1, -0.6, 0]; if (k === 2) { pr.inclina = 0.05; } return pr;
  }
  if (pa === "P4") { const pr = parado(MAX_4, t, CAM_4, 0.1, E_CANSADO), g = sg(t, T.palmada - 0.28, T.palmada - 0.1), b = sg(t, T.palmada - 0.08, T.palmada), up = eio(g) * (1 - b * b); miraA(pr, 0.06, 0.03, 0.05, 0); pr.manoI = [0.36, 0.13 + 0.26 * up, 0.18]; pr.codoI = [1, 0.1, -0.2]; pr.manoD = [-0.27, 0.0, 0.08]; pr.inclina = 0.06 + 0.02 * Math.sin(t * 9); SPK(pr, [T.m5, "m5", 0.8]); return pr; }
  if (pa === "Q2") { const u = eio(sg(t, T.alza, T.alza + 0.42)), pr = BASE(-0.12, 0.55, 0.12, t); cara(pr, E_CONTENTO); miraA(pr, lerp(0.35, 0.12, u), 0.02, lerp(0.7, 0.3, u), 0); pr.manoD = lerpV([-0.27, 0.0, 0.1], [-0.5, 0.42, 0.16], u); pr.codoD = [-1, -0.6, 0]; pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; SPK(pr, [T.m14, "m14", 0.8]); return pr; }
  return null;
}
function poseGraciela(t, pa) {
  if (pa === "P5" || pa === "Q4f") { const t0 = pa === "P5" ? T.g9 : T.g9b, pr = sentar(graciela, CH.g, t, E_PLACER, -0.34); miraA(pr, pa === "P5" ? -0.08 : -0.12, 0.22, 0, 0, -0.03); APOYA(graciela, pr, CH.g, "I"); APOYA(graciela, pr, CH.g, "D"); SPK(pr, [t0, "g9", 0.8]); return pr; }
  if (pa === "Q1g") { const pr = sentar(graciela, CH_K, t, E_PLACER, -0.2); miraA(pr, -0.16, 0.1, 0, 0, -0.03); pr.cabeza.asiente += 0.07 * Math.sin(Math.PI * sg(t, T.g12 + 0.5, T.g12 + 1.0)); pr.manoI = [0.27, 0.17, 0.36]; pr.codoI = [1, -0.5, 0]; pr.manoD = [-0.27, 0.17, 0.36]; pr.codoD = [-1, -0.5, 0]; SPK(pr, [T.g12, "g12", 0.85]); return pr; }
  return null;
}
const poseOtro = (t, t0) => { const pr = madre({ x: -0.87, z: 0.35 }, t, 1, E_CONTENTO), u = Math.sin(Math.PI * sg(t, t0, t0 + 0.5)); pr.manoD = [-0.27, 0, 0.08]; pr.manoI = [0.27, 0.0, 0.08]; pr.cabeza.asiente = 0.08 * u; pr.boca.abierta = 0.5 * u; return pr; };   // burbuja muda
const CH_K = { x: KX + 0.95, z: 0.05, g: -0.2 };
