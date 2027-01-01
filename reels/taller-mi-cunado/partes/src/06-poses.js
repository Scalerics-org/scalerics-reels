// =====================================================================================================
// LOS PERSONAJES (es verano: Walter de remera a rayas; el cuñado, chomba verde apagado, sin lentes ni campera)
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const CAMISA_O = 0x36568c, VERDE_C = 0x7c9a6c;
const oscar = mkP({ ...ELENCO.oscar, bocaFina: 0.0055, franja: null, cuelloAlto: 0.03, camisa: CAMISA_O, cuello: 0x27406b, cuelloBotones: false });
const maxi = mkP({ ...ELENCO.maxi, camisa: 0x35662a, pantalon: 0x35662a });   // más oscuro: lo único verde vivo es el parlante
const walter = mkP({ ...ELENCO.walter, ojeras: null, mejillasBajas: true, campera: null, corbata: null, mangas: "cortas", camisa: 0xf2efe2, cuello: MARCA.navy3, cuelloFino: true, cuelloAlto: 0.03, pantalon: 0xc9a46b, zapatos: MARCA.navy3 });
const cunado = mkP({ ...ELENCO.daniel, nombre: "El cuñado", lentes: null, campera: null, mangas: "cortas", camisa: VERDE_C, cuello: 0x5d7a50, cuelloFino: true, cuelloAlto: 0.03, pantalon: 0x3a3f4a });
const TODOS = [oscar, maxi, walter, cunado];
// la remera de Walter: cuatro rayas navy que siguen el torso
for (const [y, r] of [[0.36, 0.218], [0.27, 0.23], [0.18, 0.238], [0.09, 0.236]]) { const f = mesh(new THREE.TorusGeometry(r, 0.014, 8, 44), mat(MARCA.navy3, 0.7), 0, y, 0); f.rotation.x = Math.PI / 2; f.scale.set(1, 0.86, 1); walter.cuerpo.add(f); }
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// las manos abiertas (reemplazan el puño donde se ve)
const PALMAS = {}; for (const [k, per] of [["o", oscar], ["m", maxi], ["w", walter], ["c", cunado]]) for (const l of ["D", "I"]) { PALMAS[k + l] = crearManoAbierta(per.cfg.piel, l === "I"); scene.add(PALMAS[k + l]); }
// ================= DÓNDE ESTÁ CADA UNO =================
const WAL_0 = { x: -0.84, z: 0.5 }, OSC_0 = { x: 0.84, z: 0.5 };        // el encuadre madre
const WAL_2 = { x: -0.5, z: 0.6 }, OSC_2 = { x: 0.5, z: 0.6 };          // P2
const WAL_5 = { x: -0.52, z: 0.72 };                                    // P5w, P5v: al lado del baúl
const MAX_5 = { x: -0.17, z: 0.42 };
const MX2 = 2.85, OSC_M = { x: MX2 - 0.4, z: 0.6 }, MAX_M = { x: MX2 + 0.4, z: 0.5 };   // P5m y Q5m: los dos, de cuerpo entero
const MAX_Q = { x: -0.54, z: 0.62 };                                    // Q2
const OSC_C = { x: 0, z: 1.0 };                                         // el cierre
// ================= POSES =================
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = { ...cejas }; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
function parado(pos, t, cam, giro, e = {}) { const pr = BASE(pos.x, pos.z, 0, t); pr.giro = giroA(pos.x, pos.z, cam[0], cam[2]) + giro; return cara(pr, e); }
const REPOSO = (pr) => { pr.manoI = [0.27, -0.06, 0.08]; pr.manoD = [-0.27, -0.06, 0.08]; };
const MATE_D = (pr) => { pr.manoD = [-0.13, 0.2, 0.34]; pr.codoD = [-1, -0.5, -0.1]; };   // el mate en la derecha, a la altura del pecho
const E_SEGURO = { ojos: { abiertos: 0.96, feliz: 0.15 }, cejas: { alto: 0.5, ang: 0.0, asim: 0.2 }, boca: { sonrisa: 0.45, ancho: 1.0 } };
const E_CONTENTO = { ojos: { abiertos: 0.98, feliz: 0.3 }, cejas: { alto: 0.45, ang: 0.0 }, boca: { sonrisa: 0.7, ancho: 1.04 } };
const E_CALMA = { ojos: { abiertos: 0.92, feliz: 0.15 }, cejas: { alto: 0.2, ang: 0.05 }, boca: { sonrisa: 0.3, ancho: 1.0 } };
const E_ATIENDE = { ojos: { abiertos: 0.98, feliz: 0 }, cejas: { alto: 0.3, ang: 0.05 }, boca: { sonrisa: 0.05, ancho: 0.92 } };
const E_SERIO = { ojos: { abiertos: 0.9, feliz: 0 }, cejas: { alto: 0.05, ang: -0.15 }, boca: { sonrisa: -0.12, ancho: 0.9 } };
const E_CANSADO = { ojos: { abiertos: 0.8, feliz: 0 }, cejas: { alto: 0.3, ang: 0.45 }, boca: { sonrisa: 0.02, ancho: 0.94 } };
const E_SORPRESA = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.95, ang: 0.1 }, boca: { sonrisa: 0.0, ancho: 0.8 } };
const E_INTRIGA = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.6, ang: 0.15, asim: 0.3 }, boca: { sonrisa: 0.0, ancho: 0.86 } };
const mezE = (a, b, u) => ({ ojos: { abiertos: lerp(a.ojos.abiertos ?? 1, b.ojos.abiertos ?? 1, u), feliz: lerp(a.ojos.feliz ?? 0, b.ojos.feliz ?? 0, u) }, cejas: { alto: lerp(a.cejas.alto, b.cejas.alto, u), ang: lerp(a.cejas.ang, b.cejas.ang, u), asim: lerp(a.cejas.asim ?? 0, b.cejas.asim ?? 0, u) }, boca: { sonrisa: lerp(a.boca.sonrisa, b.boca.sonrisa, u), ancho: lerp(a.boca.ancho, b.boca.ancho, u) } });
// la cabeza y los ojos: g = giro, a = asiente, x / y = pupilas
const miraA = (pr, g, a, x, y, l = 0.02) => { pr.cabeza = { giro: g, asiente: a, ladea: l }; pr.ojos = { ...pr.ojos, x, y }; return pr; };
const mezM = (pr, a, b, u) => miraA(pr, ...a.map((v, i) => lerp(v, b[i], u)));   // entre dos miradas [g, a, x, y]
// en el encuadre madre: el cuerpo de 3/4 a la cámara. lado: +1 a la izquierda (mira hacia +x), -1 Óscar
const madre = (pos, t, lado, e) => { const pr = BASE(pos.x, pos.z, lado * 0.34, t); return miraA(cara(pr, e), lado * 0.24, 0.0, lado * 0.6, 0.0); };
const CEL_ALTO = (pr, u = 1) => { pr.manoI = lerpV([0.28, 0.02, 0.1], [0.34, 0.4, 0.3], u); pr.codoI = [0.9, -0.8, 0.1]; };   // el celular en alto
const LLAVE_MANO = (pr) => { pr.manoI = [0.16, 0.27, 0.36]; pr.codoI = [1, -0.6, 0]; };
// agachado: u = 1 con los muslos horizontales y los pies en el piso
const agachar = (pr, u, incl = 0.3) => { pr.sentado = u; pr.y = -0.25 * (1 - Math.cos((Math.PI / 2) * u)); pr.inclina = lerp(0.03, incl, u); return pr; };
const teclea = (t, t0, d) => (t > t0 && t < t0 + d ? Math.sin((t - t0) * 26) * 0.012 : 0);
function poseOscar(t, pa) {
  if (pa === "P1") { const u = eio(sg(t, T.o2 - 0.14, T.o2 + 0.06)), q = eio(sg(t, T.w3 + 0.5, T.w3 + 0.75)), pr = madre(OSC_0, t, -1, E_ATIENDE); MATE_D(pr); pr.manoI = [0.27, 0.0, 0.08]; miraA(pr, -0.24 - 0.04 * u, 0.02, -0.6, 0.0); pr.cejas.alto = 0.3 + 0.35 * u; pr.cejas.asim = 0.35 * q; SPK(pr, [T.o2, "o2", 0.8]); return pr; }
  if (pa === "P2") { const u = eio(sg(t, T.p2, T.p2 + 0.24)), d = eio(sg(t, T.w5 + 0.55, T.w5 + 0.85)), pr = BASE(OSC_2.x, OSC_2.z, -0.36, t); cara(pr, E_CALMA); miraA(pr, -0.22, 0.02, -0.6, 0); pr.cejas.alto = 0.45; pr.manoD = lerpV(lerpV([-0.1, 0.2, 0.36], [-0.14, 0.36, 0.38], u), [-0.12, 0.3, 0.36], d); pr.codoD = [-1, -0.5, 0]; pr.manoI = [0.17, 0.1, 0.33]; pr.codoI = [1, -0.5, 0]; SPK(pr, [T.o4, "o4", 0.8]); return pr; }
  if (pa === "P3" || pa === "P4") { const q = pa === "P4", tp = q ? T.pone4 : T.pone3, u = eio(sg(t, tp - 0.1, tp + 0.15)), pr = madre(OSC_0, t, -1, q ? E_CANSADO : E_SERIO); MATE_D(pr); pr.manoI = [0.27, 0, 0.08]; mezM(pr, [-0.24, 0.0, -0.6, 0], [-0.3, 0.2, -0.55, -0.7], u); return pr; }
  if (pa === "P5") { const u = eio(sg(t, T.off + 0.5, T.off + 0.75)), pr = madre(OSC_0, t, -1, mezE(E_CANSADO, E_INTRIGA, u)); pr.manoI = [0.27, 0, 0.08]; pr.manoD = [-0.27, -0.02, 0.08]; mezM(pr, [-0.24, 0.04, -0.6, -0.1], [-0.5, 0.0, -0.9, 0], u); return pr; }
  if (pa === "P5m") { // mira la fila del piso y vuelve al parlante
    const a = eio(sg(t, T.p5m + 0.1, T.p5m + 0.28)), b = eio(sg(t, T.p5m + 0.62, T.p5m + 0.82)), pr = parado(OSC_M, t, CAM_M5, -0.3, E_SORPRESA); mezM(pr, [-0.3, 0.0, -0.75, 0], [-0.02, 0.36, 0.0, -0.9], a * (1 - b)); pr.cejas.alto = lerp(0.9, 0.45, a * (1 - b)); pr.manoI = [0.27, -0.04, 0.08]; pr.manoD = [-0.27, -0.04, 0.08]; return pr; }
  if (pa === "P5o") { const u = eio(sg(t, T.p5o + 0.06, T.p5o + 0.22)), pr = parado(OSC_M, t, CAM_O5, -0.14, { ojos: { abiertos: 0.84, feliz: 0 }, cejas: { alto: 0.05, ang: 0.0, asim: 0.5 }, boca: { sonrisa: -0.14, ancho: 0.78 } }); mezM(pr, [-0.34, 0.0, -0.9, 0], [0.12, 0.03, 0.05, 0], u); return pr; }
  if (pa === "Q1") { const u = eio(sg(t, T.o13 - 0.16, T.o13 + 0.02)), b = eio(sg(t, T.o13 + CORTE.o13 - 0.12, T.o13 + CORTE.o13 + 0.04)), pr = madre(OSC_0, t, -1, E_CALMA); mezM(pr, [-0.24, 0.0, -0.6, 0], [-0.1, 0.24, -0.1, -0.8], u * (1 - b)); pr.manoI = [0.2, 0.3, 0.36]; pr.codoI = [0.9, -0.8, -0.1]; const w = teclea(t, T.o13 - 0.05, 0.8); pr.manoD = [-0.2 + w, 0.3 + w * 0.6, 0.36]; pr.codoD = [-0.9, -0.8, -0.1]; SPK(pr, [T.o13, "o13", 0.75]); return pr; }
  if (pa === "Q5") { const pr = madre(OSC_0, t, -1, E_ATIENDE), u = eio(sg(t, T.w15 + 1.0, T.w15 + 1.25)); MATE_D(pr); pr.manoI = [0.27, 0, 0.08]; pr.cejas.alto = 0.3 + 0.5 * u; return pr; }
  if (pa === "Q5m") { // se miran; y muy serio, generoso, hacia Walter
    const a = eio(sg(t, T.q5m + 0.08, T.q5m + 0.24)), b = eio(sg(t, T.o16 - 0.18, T.o16 + 0.02)), pr = parado(OSC_M, t, CAM_M5, 0.05, E_SERIO); mezM(pr, [-0.3, 0.0, -0.7, 0], [0.5, 0.0, 0.85, 0], a * (1 - b)); pr.cejas = { alto: lerp(0.5, 0.15, b), ang: 0, asim: 0 }; pr.manoI = [0.27, -0.04, 0.08]; MATE_D(pr); pr.cabeza.asiente += 0.1 * Math.sin(Math.PI * sg(t, T.o16 + 0.05, T.o16 + 0.55)); SPK(pr, [T.o16, "o16", 0.7]); return pr; }
  if (pa === "Q6") { // al final, solo los ojos van a la luneta
    const u = eio(sg(t, T.o2b - 0.14, T.o2b + 0.06)), v = eio(sg(t, T.c18 + 0.3, T.c18 + 0.5)), a = eio(sg(t, T.luz6 + 0.3, T.luz6 + 0.42)), pr = madre(OSC_0, t, -1, E_ATIENDE); MATE_D(pr); pr.manoI = [0.27, 0, 0.08]; miraA(pr, -0.24, 0.02, lerp(lerp(-0.6, 0.15, v), -1, a), 0); pr.cejas = { alto: lerp(0.3 + 0.35 * u, 0.95, a), ang: 0, asim: 0 }; SPK(pr, [T.o2b, "o2", 0.8]); return pr; }
  if (pa === "C") { const pr = parado(OSC_C, t, CAM_C, 0, { ojos: { abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.6, ancho: 1.05 } }); miraA(pr, 0, 0.02, 0, 0); MATE_D(pr); pr.manoD = [-0.2, 0.22, 0.34]; pr.manoI = [0.2, 0.2, 0.3]; pr.codoI = [1, -0.5, -0.1]; SPK(pr, [T.o19, "o19", 0.65]); return pr; }
  if (pa === "PORT") { const pr = madre(OSC_0, t, -1, E_ATIENDE); MATE_D(pr); pr.manoI = [0.27, 0.0, 0.08]; miraA(pr, -0.28, 0.0, -0.7, 0); pr.cejas = { alto: 0.5, ang: 0, asim: 0.5 }; return pr; }
  return null;
}
// el que trae el diagnóstico: Walter, y al final el cuñado, calcado
function posta(pos, t, t0, v, e, kc) { const pr = madre(pos, t, 1, e); CEL_ALTO(pr); pr.manoD = [-0.27, 0.0, 0.08]; const u = eio(sg(t, t0 + kc - 0.1, t0 + kc + 0.12)); pr.cabeza.asiente = 0.07 * Math.sin(Math.PI * sg(t, t0 + kc, t0 + kc + 0.55)); pr.cejas.alto = lerp(0.45, 0.75, u); SPK(pr, [t0, v, 0.8]); return pr; }
function poseWalter(t, pa) {
  if (pa === "P1") { const pr = posta(WAL_0, t, T.w1, "w1", E_SEGURO, CORTE.w1), p = sg(t, T.o2 + 0.7, T.w3 - 0.08), u = eio(cl(p * 3)) * (1 - eio(cl((p - 0.72) / 0.28))); mezM(pr, [0.24, pr.cabeza.asiente, 0.6, 0], [0.12, -0.1, 0.1, 0.8], u); pr.cejas.alto += 0.3 * u; const n = sg(t, T.w3 + 0.1, T.w3 + 0.6); pr.cabeza.asiente += 0.09 * Math.sin(Math.PI * n); SPK(pr, [T.w3, "w3", 0.8]); return pr; }
  if (pa === "PORT") { const pr = posta(WAL_0, t, 99, "w1", E_SEGURO, 1); miraA(pr, 0.1, -0.04, 0.5, 0); pr.boca = { sonrisa: 0.5, abierta: 0.55, ancho: 1 }; pr.cejas.alto = 0.8; return pr; }
  if (pa === "P2") { const pr = BASE(WAL_2.x, WAL_2.z, 0.36, t), u = eio(sg(t, T.w5 - 0.06, T.w5 + 0.18)); cara(pr, E_CONTENTO); miraA(pr, 0.22, 0.0, 0.6, 0, lerp(0.02, -0.06, u)); pr.cabeza.giro += 0.1 * Math.sin(sg(t, T.w5, T.w5 + 0.7) * Math.PI * 3); pr.manoI = lerpV([0.28, 0.0, 0.1], [0.24, 0.24, 0.36], u); pr.codoI = [1, -0.6, 0]; pr.manoD = [-0.27, 0, 0.08]; SPK(pr, [T.w5, "w5", 0.8]); return pr; }
  if (pa === "P3") return posta(WAL_0, t, T.w6, "w6", E_SEGURO, CORTE.w6);
  if (pa === "P4") return posta(WAL_0, t, T.w7, "w7", E_SEGURO, CORTE.w7);
  if (pa === "P5") { const u = eio(sg(t, T.off + 0.5, T.off + 0.75)), pr = madre(WAL_0, t, 1, mezE(E_CALMA, E_CONTENTO, u)); REPOSO(pr); mezM(pr, [0.24, 0.0, 0.6, 0], [0.42, 0.0, 0.85, 0], u); return pr; }
  if (pa === "P5w" || pa === "P5v") { const v = pa === "P5v", pr = parado(WAL_5, t, CAM_5W, 0.2, E_CONTENTO), u = v ? 1 : eio(sg(t, T.p5w - 0.24, T.p5w + 0.1)); miraA(pr, 0.04, v ? 0.02 : -0.04, 0.15, 0, v ? -0.05 : 0.04); if (!v) { const m = eio(sg(t, T.w10 + 0.7, T.w10 + 0.95)); mezM(pr, [0.3, 0, 0.8, 0], [0.02, -0.05, 0.1, 0], m); } pr.cejas = { alto: v ? 0.5 : 0.8, ang: 0 }; pr.boca.sonrisa = 0.85; pr.manoI = lerpV([0.28, 0.1, 0.1], [0.47, 0.3, 0.06], u); pr.codoI = [0.8, -1, 0]; pr.manoD = [-0.27, 0.0, 0.08]; SPK(pr, v ? [T.w11, "w11", 0.8] : [T.w10, "w10", 0.8]); return pr; }
  if (pa === "Q1") return posta(WAL_0, t, T.w1b, "w1", E_SEGURO, CORTE.w1);
  if (pa === "Q3") { const u = eio(sg(t, T.vib + 0.16, T.vib + 0.4)), pr = parado({ x: KX - 0.12, z: 0 }, t, CAM_K, 0, mezE(E_CALMA, E_INTRIGA, u)); mezM(pr, [0.1, 0.0, 0.3, -0.3], [0.16, 0.16, 0.45, -0.6], u); pr.manoI = [0.4, 0.3, 0.24]; pr.codoI = [0.5, -1, 0.1]; pr.manoD = [-0.27, -0.02, 0.08]; return pr; }
  if (pa === "Q5") { const pr = madre(WAL_0, t, 1, E_CONTENTO); LLAVE_MANO(pr); pr.manoD = [-0.27, 0, 0.08]; const u = eio(sg(t, T.w15 + CORTE.w15 - 0.1, T.w15 + CORTE.w15 + 0.12)); pr.cejas.alto = lerp(0.45, 0.8, u); pr.cabeza.asiente = 0.07 * Math.sin(Math.PI * sg(t, T.w15 + 1.0, T.w15 + 1.6)); SPK(pr, [T.w15, "w15", 0.8]); return pr; }
  if (pa === "Q6" && t >= T.asoma + 0.1) { // (r1) primero la cabeza por detrás del hombro, después el cuerpo: sale de costado, bien atrás, y saluda
    const u = eio(sg(t, T.asoma, T.asoma + 0.46)), pr = BASE(lerp(-0.9, -0.03, u), lerp(0.1, 0.26, eio(sg(t, T.asoma + 0.34, T.asoma + 0.6))), 0.05, t); cara(pr, E_CONTENTO); miraA(pr, 0.04, 0, 0.35, 0, 0.02); pr.boca.sonrisa = 0.95; pr.ladea = -0.2 * Math.sin(Math.PI * u); const s = eio(sg(t, T.asoma + 0.3, T.asoma + 0.5)) * (1 - eio(sg(t, T.luz6 - 0.24, T.luz6))), w = Math.sin((t - T.asoma) * 17) * 0.05; pr.manoI = lerpV([0.25, 0.0, 0.08], [0.33 + w, 0.7, 0.2], s); pr.codoI = [1, -0.7, 0]; pr.manoD = [-0.24, 0, 0.08]; pr.saluda = s; return pr; }
  return null;
}
function poseCunado(t, pa) {
  if (pa !== "Q6") return null;
  const pr = posta(WAL_0, t, T.c17, "c17", E_SEGURO, CORTE.c17), a = eio(sg(t, T.atras, T.atras + 0.2)), b = eio(sg(t, T.c18 - 0.2, T.c18)), k = a * (1 - b);   // mira para atrás y vuelve
  mezM(pr, [0.24, pr.cabeza.asiente, 0.6, 0], [0.5, 0.0, 1, 0.05], k); pr.manoI[1] -= 0.13 * eio(sg(t, T.atras, T.asoma + 0.14)) * (1 - eio(sg(t, T.asoma + 0.42, T.asoma + 0.66))); pr.cabeza.asiente += 0.09 * Math.sin(Math.PI * sg(t, T.c18 + 0.1, T.c18 + 0.6)); SPK(pr, [T.c18, "c18", 0.8]); return pr;
}
function poseMaxi(t, pa) {
  if (pa === "P3" || pa === "P4") { // entra con la pieza en brazos, se agacha y la apoya en la fila
    const q = pa === "P4", t0 = q ? T.p4 : T.p3, tp = q ? T.pone4 : T.pone3, u = eio(sg(t, tp - 0.42, tp - 0.02)), pr = BASE(q ? lerp(0.03, -0.03, eio(sg(t, tp - 0.5, tp - 0.2))) : 0.04, 0.98, q ? lerp(-0.1, 0.42, eio(sg(t, tp - 0.5, tp - 0.2))) : 0.0, t); cara(pr, q ? E_CANSADO : E_SERIO); agachar(pr, u, 0.34); const s = eio(sg(t, tp + 0.1, tp + 0.4));
    miraA(pr, 0, lerp(0.16, 0.12, u), 0, -0.6); mezM(pr, [0, lerp(0.16, 0.12, u), 0, -0.6], [q ? -0.45 : 0.1, -0.2, q ? -0.2 : 0.3, 0.3], s);
    pr.manoI = lerpV([0.19, 0.24, 0.36], [0.2, 0.02, 0.5], u); pr.manoD = lerpV([-0.19, 0.24, 0.36], [-0.2, 0.02, 0.5], u); if (s > 0) { pr.manoI = lerpV(pr.manoI, [0.2, 0.06, 0.38], s); pr.manoD = lerpV(pr.manoD, [-0.2, 0.06, 0.38], s); } pr.codoI = [lerp(0.25, 1, u), lerp(-1, -0.3, u), -0.2]; pr.codoD = [-pr.codoI[0], pr.codoI[1], -0.2]; if (q) { const d = 0.17 * eio(sg(t, tp - 0.5, tp - 0.15)); pr.manoI = [pr.manoI[0] + d, pr.manoI[1], pr.manoI[2]]; pr.manoD = [pr.manoD[0] + d, pr.manoD[1], pr.manoD[2]]; pr.cabeza.giro -= 0.36 * eio(sg(t, tp - 0.5, tp - 0.2)) * (1 - s); } return pr; }
  if (pa === "P5") { const u = eio(sg(t, T.off + 0.14, T.off + 0.42)), y = -0.17 * eio(sg(t, T.off - 0.2, T.off - 0.02)), m = eio(sg(t, T.off + 0.42, T.off + 0.7)), pr = BASE(MAX_5.x, MAX_5.z, 0.05, t); cara(pr, mezE(E_CANSADO, E_INTRIGA, m)); mezM(pr, [0.2, -0.1, 0.6, 0.6], [0.34, 0.0, 1, 0], m); pr.manoI = lerpV([0.43, 0.8 + y, 0.2], [0.27, 0.0, 0.08], u); pr.codoI = [1, -0.2, 0.2]; pr.manoD = [-0.25, 0, 0.08]; pr.tira = u; SPK(pr, [T.m8, "m8", 0.8]); return pr; }
  if (pa === "P5m") { const a = eio(sg(t, T.p5m + 0.16, T.p5m + 0.34)), b = eio(sg(t, T.p5m + 0.7, T.p5m + 0.9)), pr = parado(MAX_M, t, CAM_M5, -0.4, E_SORPRESA); mezM(pr, [-0.3, 0.0, -0.75, 0], [-0.1, 0.36, -0.1, -0.9], a * (1 - b)); pr.cejas = { alto: 0.7, ang: lerp(0.1, 0.5, a) }; REPOSO(pr); return pr; }
  if (pa === "Q2") { const pr = BASE(MAX_Q.x, MAX_Q.z, 0.42, t); cara(pr, E_CONTENTO); const a = eio(sg(t, T.m14 + 0.9, T.m14 + 1.3)); mezM(pr, [-0.1, 0.06, 0.2, -0.3], [0.2, 0.02, 0.6, 0], a); pr.boca.sonrisa = 0.4; SPK(pr, [T.m14, "m14", 0.8]); pr.manoD = [-0.27, 0.06, 0.06]; pr.codoD = [-1, -0.1, -0.35]; maxi.poner({ ...pr }); pr.manoI = aCuerpo(maxi, V3(-0.05, 1.0, 0.86)); pr.codoI = [0.7, -1, 0]; return pr; }
  if (pa === "Q5m") { const a = eio(sg(t, T.q5m + 0.1, T.q5m + 0.26)), b = eio(sg(t, T.o16 + 0.5, T.o16 + 0.75)), pr = parado(MAX_M, t, CAM_M5, -0.1, E_ATIENDE); mezM(pr, [-0.25, 0.0, -0.7, 0], [-0.5, 0.0, -0.85, 0], a); pr.cejas = { alto: 0.55 + 0.3 * b, ang: 0 }; pr.boca.sonrisa = 0.15 + 0.4 * b; REPOSO(pr); return pr; }
  if (pa === "PORT") { const pr = BASE(0, 0.34, 0, t); cara(pr, E_CANSADO); miraA(pr, -0.15, 0.02, -0.5, 0); pr.manoI = [0.3, 0.27, 0.34]; pr.manoD = [-0.3, 0.27, 0.34]; pr.codoI = [1, -0.5, 0]; pr.codoD = [-1, -0.5, 0]; return pr; }
  return null;
}
