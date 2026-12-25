// =====================================================================================================
// LOS PERSONAJES Y SUS POSES
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.12, parpadeosExtra: [] });
const lorena = mkP({ ...ELENCO.lorena }), vale = mkP(ELENCO.vale), jose = mkP(ELENCO.mariaJose), noel = mkP(ELENCO.mariaNoel), carmen = mkP(ELENCO.mariaCarmen), mario = mkP(ELENCO.mario);
const TODOS = [lorena, vale, jose, noel, carmen, mario];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
const PALMAS = {}; for (const [k, per] of [["l", lorena], ["n", noel], ["m", mario], ["j", jose], ["c", carmen]]) { PALMAS[k + "D"] = crearManoAbierta(per.cfg.piel); PALMAS[k + "I"] = crearManoAbierta(per.cfg.piel, true); scene.add(PALMAS[k + "D"], PALMAS[k + "I"]); }
const DEDO = { mI: crearManoToque(ELENCO.mario.piel, true), jD: crearManoToque(ELENCO.mariaJose.piel) }; for (const k in DEDO) scene.add(DEDO[k]);
// ---- la mascarilla de María del Carmen: una cáscara apenas mayor que la cara, con huecos amplios en ojos y boca y el borde desparejo; la vincha y la toalla ----
const MASCARA = new THREE.Group(); carmen.cabeza.add(MASCARA);
{
  const R = 0.3, CC = R * 0.92, AZ = 1.3, E0 = 0.95, E1 = -1.15, W = 640, H = 520;   // la ventana de la cara: az ±AZ, elevación de E0 a E1
  const X = (a) => ((a / AZ) * 0.5 + 0.5) * W, Y = (e) => ((E0 - e) / (E0 - E1)) * H, kx = W / 2 / AZ, ky = H / (E0 - E1);
  const forma = (x) => { x.beginPath(); for (let i = 0; i <= 72; i++) { const a = (i / 72) * Math.PI * 2, k = 1 + 0.025 * Math.sin(a * 5 + 0.7) + 0.02 * Math.sin(a * 9); x[i ? "lineTo" : "moveTo"](X(Math.cos(a) * 0.93 * k), Y(-0.16 + Math.sin(a) * 0.76 * k)); } x.closePath(); x.fill(); };
  const huecos = (x) => { for (const s of [-1, 1]) { x.beginPath(); x.ellipse(X(s * 0.34), Y(0.1), 0.35 * kx, 0.335 * ky, 0, 0, 7); x.fill(); } x.beginPath(); x.ellipse(X(0), Y(-0.36), 0.36 * kx, 0.19 * ky, 0, 0, 7); x.fill(); };
  const alfa = lienzo(W, H, (x) => { x.fillStyle = "#000"; x.fillRect(0, 0, W, H); x.fillStyle = "#fff"; forma(x); x.fillStyle = "#000"; huecos(x); });
  const color = lienzo(W, H, (x) => { x.fillStyle = "#a9d18e"; x.fillRect(0, 0, W, H); x.lineCap = "round"; semilla = 9; for (let i = 0; i < 60; i++) { x.strokeStyle = i % 2 ? "rgba(196,230,175,0.8)" : "rgba(134,182,110,0.5)"; x.lineWidth = 7 + az() * 9; const a = az() * W, b = az() * H; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + 30, b + 14, a + 70, b + (az() - 0.5) * 40); x.stroke(); } });
  alfa.colorSpace = THREE.NoColorSpace;
  for (const [k, c] of [[1.012, 0x93bd7a], [1.024, null], [1.036, null]]) { const m = new THREE.MeshStandardMaterial({ color: c ?? 0xffffff, map: c ? null : color, roughness: 0.75, alphaMap: alfa, alphaTest: 0.5, side: THREE.DoubleSide }); MASCARA.add(mesh(new THREE.SphereGeometry(1, 72, 48, Math.PI / 2 - AZ, 2 * AZ, Math.PI / 2 - E0, E0 - E1), m, 0, CC, 0, 1)); MASCARA.children.at(-1).scale.set(R * k, R * 0.97 * k, R * 0.95 * k); }
  // la nariz también lleva crema; una pizca en el mentón
  carmen.cabeza.children.filter((o) => o.isMesh && Math.abs(o.scale.x - carmen.cfg.nariz) < 1e-4 && o.position.z > 0.2).forEach((o) => { const n = mesh(new THREE.SphereGeometry(1, 20, 14), MASC, 0, 0, 0); n.position.copy(o.position); n.scale.copy(o.scale).multiplyScalar(1.1); MASCARA.add(n); });
  const v = mesh(new THREE.TorusGeometry(R * 1.075, 0.036, 12, 48, Math.PI * 0.94), mat(0xf4f1e6, 0.9), 0, CC - 0.01, 0); v.rotation.set(-0.56, 0, 0.094); MASCARA.add(v);
}
const CACHETES = carmen.cabeza.children.filter((o) => o.isMesh && o.material.color?.getHex() === ELENCO.mariaCarmen.mejillas); const LENTES_C = carmen.cabeza.children.filter((o) => o.isMesh && o.material.color?.getHex() === ELENCO.mariaCarmen.lentes); const TOALLA = new THREE.Group(); carmen.cuerpo.add(TOALLA);
{ const m = mat(0xf6f4ec, 0.95), t = mesh(new THREE.TorusGeometry(0.155, 0.05, 12, 40), m, 0, 0.475, 0.0); t.rotation.x = Math.PI / 2 - 0.12; t.scale.set(1.12, 0.95, 0.8); TOALLA.add(t); for (const s of [-1, 1]) { const c = caja(0.1, 0.24, 0.035, m, s * 0.095, 0.355, 0.2, 0.015); c.rotation.set(-0.12, 0, s * 0.06); TOALLA.add(c); } sombras(TOALLA); }
// ================= DÓNDE ESTÁ CADA UNO =================
const LOR = { x: -0.62, z: 0.85 }, LOR_P2 = { x: -0.27, z: 0.85 }, LOR_2 = { x: 0.34, z: 1.4 }, LOR_4 = { x: -1.95, z: 0.6 }, LOR_R = { x: XG + 0.86, z: 0.1 }, LOR_C = { x: 0.68, z: 2.3 }, MAR_2 = { x: 0.3, z: 0.72 }, LOR_M = { x: -0.5, z: 0.85 }, LOR_3 = { x: -0.36, z: 0.75 };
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
// las dos manos agarrando algo adelante del pecho (cuaderno, tablet, revista): devuelve el centro en el espacio del cuerpo
const AGARRA = (pr, w, y, z) => { pr.manoI = [w, y, z]; pr.manoD = [-w, y, z]; pr.codoI = [0.9, -0.8, -0.2]; pr.codoD = [-0.9, -0.8, -0.2]; return pr; };
const CUA_P = [0, 0.27, 0.34], REV_P = [0, 0.43, 0.42], REV_B = [0, 0.12, 0.36];
// ================= POSES (null = no está en el plano) =================
function poseLorena(t, pa, cam) {
  if (["P1", "P2"].includes(pa)) {
    const m = pa === "P2" ? (t < T.j11 + 0.1 ? W2({ x: XB[2], z: 0.2 }) : W2({ x: XB[1], z: 0.2 })) : t < T.para ? V3(0.7, 0.95, 0) : t < T.l5 + 0.4 ? V3(0.25 + 0.5 * Math.sin(t * 5.2), 1.3, 0.2) : V3(0.5, 1.3, 0.2);
    const u = eio(sg(t, T.para + 0.05, T.para + 0.35)); const pr = parado(pa === "P2" ? LOR_P2 : LOR, t, cam, { x: 0.7, z: 0 }, 0.78, m, pa === "P2" ? E_CAE : mezE(E_ALEGRE, E_DUDA, u), 1.32, 0.7);
    AGARRA(pr, 0.285, 0.21, 0.32); SPK(pr, [T.l1, "l1"], [T.l5, "l5"]); if (pa === "P2" && t > T.p2l - 0.5) Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(pr.x + 0.1, 0.8, pr.z + 0.4), 1.32, 0.4)); return parpa(pr, t, 0.2);
  }
  if (pa === "P2l") { const baja = eio(sg(t, T.p2l, T.p2l + 0.2)), sube = eio(sg(t, T.l12 + CORTE.l12 - 0.12, T.l12 + CORTE.l12 + 0.1)); const pr = parado(LOR_2, t, cam, VCxz(cam), 0, V3(lerp(0.4, 0.35, sube), lerp(0.75, 1.2, sube), lerp(1.95, 3.5, sube)), mezE(E_CAE, E_PENA, sube), 1.32, 0.4); pr.giro -= 0.12; AGARRA(pr, 0.285, 0.18, 0.32); pr.inclina = 0.03 + 0.02 * baja; SPK(pr, [T.l12, "l12"]); return parpa(pr, t, 2.0); }
  if (pa === "P5" || pa === "P5r") {
    const s = eio(sg(t, T.p5 - 0.1, T.p5 + 0.28)), gira = pa === "P5r" ? 1 : eio(sg(t, T.mira - 0.5, T.mira - 0.2)), cua = pa === "P5r" ? 0 : eio(sg(t, T.mira + 0.02, T.mira + 0.24));
    const mm = V3(lerp(lerp(0.75, XB[3], gira), 0.95, cua), lerp(lerp(0.5, 1.0, gira), 0.45, cua), lerp(lerp(1.4, 0.1, gira), 0.35, cua)); const e = pa === "P5r" ? E_SECA : mezE(mezE(E_PENA, E_SUSTO, gira), E_DUDA, cua);
    const pr = enBanco(lorena, 2, t, 1 - s, mm, e, { giro: 0.12 * gira, x: XB[2] - 0.17 }); AGARRA(pr, 0.265, 0.13, 0.33); if (pa === "P5r") { pr.inclina = 0.1; if (t > T.p5r + 0.1) Object.assign(pr, mirar(pr.x, pr.z, pr.giro, VC(cam), 1.0, 0.5)); } return parpa(pr, t, 0.3);
  }
  if (pa === "Q2" || pa === "Q3" || pa === "Q3b" || pa === "Q2m") {
    const i = pa === "Q3" ? 2 : pa === "Q3b" ? 1 : 3, m = pa === "Q2m" ? W2(MAR_2) : t < (pa === "Q3b" ? T.l23 : pa === "Q3" ? T.l22 : T.l19) + 0.5 ? V3(XB[i] - 0.3, 1.0, 0) : W2({ x: XB[i], z: 0.2 }, 1.25);
    const pr = parado(pa === "Q2m" ? LOR_M : pa[1] === "3" ? LOR_3 : LOR, t, cam, pa === "Q2m" ? MAR_2 : { x: 0.7, z: 0 }, 0.8, m, E_ALEGRE, 1.32, 0.7); AGARRA(pr, 0.15, 0.22, 0.32); SPK(pr, [T.l19, "l19"], [T.l21, "l21"], [T.l22, "l22"], [T.l23, "l23"]); return parpa(pr, t, 1.1);
  }
  if (pa === "Q4l") { const pr = parado(LOR_4, t, cam, VCxz(cam), 0, V3(XG + 0.2, 1.28, 0.6), E_SUSTO, 1.32, 0.45); pr.giro -= 0.16; AGARRA(pr, 0.12, 0.25, 0.27); pr.respira = 0; SPK(pr, [T.l24, "l24", 0.55]); return pr; }
  if (pa === "Q4r") { const u = eio(sg(t, T.q4r + 0.5, T.q4r + 0.74)), mir = eio(sg(t, T.q4r - 0.12, T.q4r + 0.08)) * (1 - eio(sg(t, T.q4r + 0.5, T.q4r + 0.74))); const pr = parado(LOR_R, t, cam, { x: XG, z: -0.4 }, 0.86, W2({ x: XG + 0.05, z: -0.4 }), mezE(E_SUSTO, ALIVIO, u), 1.32, 0.6); AGARRA(pr, 0.13, lerp(0.27, 0.19, u), 0.29); pr.aplasta = 0.035 * u; pr.y = 0; if (mir > 0) { pr.cabeza.asiente = lerp(pr.cabeza.asiente, 0.42, mir); pr.ojos.y = lerp(pr.ojos.y, -0.75, mir); pr.cabeza.giro = lerp(pr.cabeza.giro, 0.1, mir); pr.ojos.x = lerp(pr.ojos.x, 0, mir); } return parpa(pr, t, 0.5); }
  if (pa === "C") { const o = eio(sg(t, T.palabra + 0.3, T.palabra + 0.48)) * (1 - eio(sg(t, T.palabra + 0.95, T.palabra + 1.15))); const pr = parado(LOR_C, t, cam, VCxz(cam), 0, VC(cam), E_ALEGRE, 1.36, 0.3); pr.ojos.x -= 0.85 * o; pr.cabeza.giro -= 0.12 * o; AGARRA(pr, 0.15, 0.1, 0.31); SPK(pr, [T.l26, "l26"]); return parpa(pr, t, 2.4); }
  return null;
}
const VCxz = (c) => ({ x: c[0], z: c[2] });
const LOR_V = () => W2(LOR, 1.35);
function poseMaria(per, i, voces, t, pa, cam) {   // las tres: i = su lugar en el banco
  const k = per === jose ? 0 : per === noel ? 1 : 2, y0 = [T.j2, T.n3, T.c4][k];
  const espera = V3([0.3, 0.6, 0.2][k] + 0, [0.55, 1.0, 0.85][k], 1.6);
  if (pa === "P1") {
    const u = salto(t, y0 - 0.14), m = t < T.l1 + 0.25 ? espera : t < T.c4 + 0.5 ? LOR_V() : t < T.l5 + 0.15 ? W2({ x: [XB[2], XB[0], XB[1]][k], z: 0.24 }) : LOR_V();
    const pr = enBanco(per, i, t, u, LIMPIO ? V3(-1.1, 1.36, 3.0) : m, mezE(E_NEUTRA, t < T.c4 + 0.55 ? E_ALEGRE : E_DUDA, u), { dz: [0.1, 0, 0.06][k], giro: -0.12 }); if (t > y0 - 0.05 && t < y0 + 0.62) { pr.manoD = lerpV(pr.manoD, [-0.14, 0.4, 0.4], eio(sg(t, y0 - 0.05, y0 + 0.12)) * (1 - eio(sg(t, y0 + 0.4, y0 + 0.62)))); pr.codoD = [-0.7, -1, 0]; }
    if (k === 2 && t > T.c4 + 0.45) { pr.cabeza.giro = Math.min(pr.cabeza.giro, 0.12); pr.ojos.x = Math.min(0.7, pr.ojos.x + 0.35 * sg(t, T.c4 + 0.5, T.c4 + 0.6) * (1 - sg(t, T.l5 + 0.1, T.l5 + 0.2))); }
    SPK(pr, [y0, ["j2", "n3", "c4"][k], 0.9]); return LIMPIO ? pr : parpa(pr, t, 0.7 + k * 0.9);
  }
  if (["P1j", "P1n", "P1c"].includes(pa)) { if ((pa === "P1j") !== (k === 0) || (pa === "P1n") !== (k === 1)) return null; const pr = enBanco(per, i, t, 1, V3(per === carmen ? cam[0] - 0.5 : cam[0] - 0.8, 1.35, cam[2]), [E_ALEGRE, E_NEUTRA, E_ALEGRE][k], { dz: 0 }); const v = [T.j6, T.n7, T.c8][k], g = eio(sg(t, v, v + 0.16)); pr.manoD = lerpV(pr.manoD, [-0.07, 0.36, 0.24], g); pr.codoD = [-1, -0.7, 0]; if (k === 1) pr.cejas = { alto: 0.4, ang: -0.1 }; SPK(pr, [v, voces[1], 0.75]); return pr; }
  if (pa === "P2") {
    if (per === carmen) { const u = sg(t, T.p2 - 0.05, T.p2 + 1.35); if (u >= 1) return null; const pr = BASE(lerp(0.02, -2.0, u), 1.35, -1.12, t); pr.paso = 0.8; pr.cabeza.giro = 0.35; return cara(pr, E_PLACIDA); }
    const pr = enBanco(per, i, t, 1, LOR_V(), per === noel ? E_NEUTRA : E_DUDA, { giro: per === noel ? -0.12 : -0.3, x: per === noel ? 1.04 : 0.42 }); if (per === noel) pr.cabeza.giro = Math.max(pr.cabeza.giro, -0.4);
    if (per === noel) { const g = eio(sg(t, T.n10 + 0.05, T.n10 + 0.3)) * (1 - eio(sg(t, T.j11, T.j11 + 0.25))); pr.manoI = lerpV(pr.manoI, [0.25, 0.68, 0.22], g); pr.codoI = [0.5, -1, 0.1]; pr.cabeza.ladea = 0.14 * g; if (t > T.n10 + CORTE.n10b) pr.cejas = { alto: 0.5, ang: 0 }; SPK(pr, [T.n10, "n10"]); }
    else { if (t > T.n10 + 0.2 && t < T.j11 - 0.2) Object.assign(pr, mirar(pr.x, pr.z, pr.giro, W2({ x: XB[2], z: 0.24 }), 1.32, 0.8)); const g = eio(sg(t, T.j11 - 0.05, T.j11 + 0.15)); pr.manoD = lerpV(pr.manoD, [-0.05, 0.36, 0.24], g); pr.codoD = [-1, -0.7, 0]; if (t > T.j11) pr.cejas = { alto: 0.8, ang: 0.3 }; SPK(pr, [T.j11, "j11"]); }
    return parpa(pr, t, 0.3 + k);
  }
  if (pa === "P2l") { if (per === carmen) return null; return parpa(enBanco(per, i, t, 1, W2(LOR_2), E_DUDA, { giro: -0.1 }), t, 1.3 + k); }
  if ((pa === "P3" || pa === "Q4" || pa === "Q4b" || pa === "Q4r") && per === carmen) {
    const sale = pa === "P3" ? eio(sg(t, T.abre + 0.16, T.abre + 0.5)) : pa === "Q4" ? eio(sg(t, T.abre2 + 0.16, T.abre2 + 0.5)) : 1;
    const pr = parado({ x: XG - 0.08, z: ZP + lerp(-0.46, 0.14, sale) }, t, cam, VCxz(cam), 0, pa === "Q4b" || pa === "Q4r" ? W2({ x: XG + 0.75, z: 1.8 }) : pa === "Q4" ? V3(XG + 0.35, 1.3, 2.4) : V3(XG + 0.15, 1.3, 2.4), E_PLACIDA, 1.25, 0.4);
    if (pa === "P3") { const d = eio(sg(t, T.c13 + CORTE.c13 - 0.2, T.c13 + CORTE.c13 + 0.05)); cara(pr, mezE(E_PLACIDA, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.7, ang: 0.3 }, boca: { sonrisa: 0.1, ancho: 0.95 } }, d)); pr.cabeza.ladea = 0.12 * eio(sg(t, T.c13, T.c13 + 0.2)) * (1 - d); }
    if (pa === "Q4b") { const g = eio(sg(t, T.c25 + CORTE.c25, T.c25 + CORTE.c25 + 0.22)); pr.manoD = lerpV(pr.manoD, [-0.06, 0.36, 0.24], g); pr.codoD = [-1, -0.7, 0]; }
    SPK(pr, [T.c13, "c13", 0.8], [T.c25, "c25", 0.8]); return parpa(pr, t, 1.9);
  }
  if (pa === "P4" && per !== carmen) { const j = per === jose, d = j ? 0.1 : 0, v = ((q) => q * q * (3 - 2 * q))(sg(t, T.p4 + 0.42 + d, T.p4 + 0.92 + d)), u = sg(t, T.p4 + 0.78 + d, T.p4 + 1.66 + d), pr = BASE(XS + (j ? 0.31 : -0.31), lerp(j ? 0.3 : 0.2, -1.5, u), (j ? 1 : -1) * lerp(-0.12, Math.PI, v), t); pr.paso = v > 0.05 ? 0.9 : 0; pr.pasoVel = 11; Object.assign(pr, { cabeza: { giro: (j ? -0.32 : 0.32) * (1 - v), asiente: 0.03, ladea: 0 } }); { const w = eio(sg(v, 0.05, 0.6)); pr.manoI = lerpV([-0.08, 0.27, 0.27], pr.manoI, w); pr.manoD = lerpV([0.08, 0.22, 0.25], pr.manoD, w); pr.codoI = [1, -0.4, 0]; pr.codoD = [-1, -0.4, 0]; } pr.habla = true; cara(pr, E_ENOJO); if (j && t < T.p4 + 0.5) pr.ojos.x = -0.5; return pr; }
  if (pa === "Q1" && per === noel) { const pr = BASE(LX0 + 0.02, -0.12, 0.05, t); pr.sentado = 1; pr.y = 0.38 - 0.56 * 0.98 + 0.07; pr.inclina = -0.02; pr.manoI = [0.13, 0.3, 0.33]; pr.codoI = [0.9, -0.8, -0.2]; pr.manoD = [-0.17, 0.16, 0.3]; pr.codoD = [-0.9, -0.8, -0.2]; Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(LX0 + 0.13, 0.62, 0.5), 1.08, 0.3)); cara(pr, E_NEUTRA); pr.cabeza.asiente = 0.16; if (t > T.n18 + 0.5) pr.cejas = { alto: 0.5, ang: 0.1 }; SPK(pr, [T.n18, "n18"]); return parpa(pr, t, 0.1); }
  if ((pa === "Q3" && per === noel) || (pa === "Q3b" && per === jose)) { const ti = pa === "Q3" ? T.l22 + LEN.l22 : T.l23 + LEN.l23, u = salto(t, ti - 0.05, 0.3); const pr = enBanco(per, i, t, u, t < ti - 0.3 ? espera : LOR_V(), mezE(E_NEUTRA, E_ALEGRE, sg(t, ti - 0.3, ti)), { giro: -0.12 }); pr.ojos.feliz = 0.1; if (t > ti + 0.1) { pr.manoD = lerpV(pr.manoD, [-0.3, 0.6, 0.2], eio(sg(t, ti + 0.1, ti + 0.28))); pr.codoD = [-1, -0.6, 0]; } return parpa(pr, t, k ? 1.6 : 1.9); }
  if (pa === "C") { const u = salto(t, T.palabra + 0.05 + k * 0.05), X = [0.38, 0.9, -0.15][k]; return parpa(enBanco(per, i, t, u, t < T.palabra + 0.05 ? espera : V3(cam[0], 1.6, 3), mezE(E_NEUTRA, E_ALEGRE, u), { x: X, giro: 0 }), t, 0.5 + k); }
  return null;
}
// Mario: hasta P5 nadie lo mira. Detrás de la revista, con los ojos a la vista
function poseMario(t, pa, cam) {
  const lee = (u, m, e = E_NEUTRA, op = {}) => { const pr = enBanco(mario, 3, t, u, m, e, op); AGARRA(pr, 0.17, REV_P[1] - 0.02, REV_P[2] - 0.03); return pr; };
  const PAG = V3(XB[3] - 0.05, 0.72, 0.5);
  if (["P1"].includes(pa)) {
    // con "¿María?" levanta la vista; se para un tercio con las tres, las mira y se vuelve a sentar
    const u = 0.4 * eio(sg(t, T.c4 + 0.02, T.c4 + 0.26)) * (1 - eio(sg(t, T.c4 + 0.62, T.c4 + 0.92))); const m = t < T.l1 + 0.35 ? PAG : t < T.c4 + 0.75 ? V3(0.2, 1.3, 0.5) : t < T.l5 + 0.5 ? V3(0.6, 1.4, 0.3) : PAG;
    return parpa(lee(u, m, m === PAG ? E_NEUTRA : { ojos: { abiertos: 1 }, cejas: { alto: 0.8, ang: 0.2 }, boca: { sonrisa: 0 } }, { giro: -0.1 }), t, 1.5);
  }
  if (pa === "P2l") { const g = eio(sg(t, T.l12 + CORTE.l12 - 0.1, T.l12 + CORTE.l12 + 0.15)) * (1 - eio(sg(t, T.p3 - 0.34, T.p3 - 0.1))); const pr = lee(0, W2(LOR_2), { ojos: { abiertos: 1 }, cejas: { alto: 0.7, ang: 0.4 }, boca: { sonrisa: 0.05 } }, { giro: -0.15 }); const b = [0, 0.16, 0.36]; pr.manoD = [-0.15, 0.14, 0.33]; pr.manoI = lerpV([0.15, 0.14, 0.33], [0.22, 0.56, 0.28], g); pr.codoI = [1, -0.6, 0]; pr.rev = 1; pr.dedo = g; return pr; }
  if (pa === "P5" || pa === "P5r") {
    const b = pa === "P5r" ? 1 : eio(sg(t, T.m15 - 0.1, T.m15 + 0.5)); const pr = enBanco(mario, 3, t, 0, t < T.m15 + 0.1 && pa === "P5" ? PAG : V3(XB[2], 1.05, 0.1), { ojos: { abiertos: 0.97 }, cejas: { alto: 0.45, ang: 0.55 }, boca: { sonrisa: 0.12, ancho: 0.95 } }, { giro: -0.12 * b, x: XB[3] + 0.1 }); pr.cabeza.giro = Math.max(pr.cabeza.giro, -0.42); 
    AGARRA(pr, 0.17, lerp(REV_P[1] - 0.02, REV_B[1], b), lerp(REV_P[2] - 0.03, REV_B[2], b)); pr.codoD = [-0.35, -1, -0.3]; pr.rev = b; SPK(pr, [T.m15, "m15", 0.75]);
    if (pa === "P5" && t > T.m15 + CORTE.m15 - 0.12) { const g = eio(sg(t, T.m15 + CORTE.m15 - 0.12, T.m15 + CORTE.m15 + 0.06)); pr.manoD = lerpV(pr.manoD, [-0.05, 0.34, 0.25], g); pr.codoD = [-0.35, -1, 0]; } return parpa(pr, t, 0.6);
  }
  if (pa === "Q2" || pa === "Q2b") {
    const b = eio(sg(t, T.l19 + 0.3, T.l19 + 0.62)), u = salto(t, T.mpara, 0.34), g = t < T.mlados + 0.02 ? 0 : t < T.mlados + 0.34 ? -1 : t < T.mlados + 0.68 ? 1 : 0;
    const gir = lerp(0, -0.75, eio(sg(t, T.mlados, T.mlados + 0.12))) + lerp(0, 1.35, eio(sg(t, T.mlados + 0.34, T.mlados + 0.48))) + lerp(0, -0.95, eio(sg(t, T.mlados + 0.66, T.mlados + 0.8)));
    const pr = enBanco(mario, 3, t, u, t < T.l19 + 0.35 ? PAG : LOR_V(), t < T.l19 + 0.3 ? E_NEUTRA : { ojos: { abiertos: 1 }, cejas: { alto: 0.7, ang: 0.25 }, boca: { sonrisa: 0.15 } }, { giro: -0.1 }); AGARRA(pr, 0.17, lerp(REV_P[1] - 0.02, REV_B[1], b), lerp(REV_P[2] - 0.03, REV_B[2], b)); pr.rev = b; pr.revR = 0.75 * u; if (t > T.mlados) { pr.cabeza.giro = gir; pr.cabeza.asiente = 0; pr.ojos.x = cl(gir, -0.7, 0.7); pr.ojos.y = 0; } return pr;
  }
  if (pa === "Q2m") { const pr = parado(MAR_2, t, cam, LOR_M, 0.86, t < T.m20 + 0.05 ? W2(LOR_M) : W2(LOR_M), { ojos: { feliz: 0.2 }, cejas: { alto: 0.55, ang: 0.1 }, boca: { sonrisa: 0.7 } }, 1.35, 0.5); pr.manoI = [0.24, 0.02, 0.22]; pr.revI = 1; pr.cabeza.giro = Math.max(pr.cabeza.giro, -0.36 - pr.giro);  const g = eio(sg(t, T.m20 + 0.2, T.m20 + 0.4)); pr.manoD = lerpV(pr.manoD, [-0.06, 0.34, 0.26], g); pr.codoD = [-1, -0.7, 0]; SPK(pr, [T.m20, "m20", 0.9]); return parpa(pr, t, 1.2); }
  if (pa === "C") { const u = 0.4 * eio(sg(t, T.palabra + 0.12, T.palabra + 0.36)) * (1 - eio(sg(t, T.palabra + 0.8, T.palabra + 1.1))); const pr = enBanco(mario, 3, t, u, t < T.palabra ? V3(1.55, 0.7, 0.5) : V3(0.3, 1.4, 0.6), t < T.palabra ? E_NEUTRA : { ojos: { abiertos: 1 }, cejas: { alto: 0.8, ang: 0.2 }, boca: { sonrisa: 0.05 } }, { x: 1.55 }); AGARRA(pr, 0.17, REV_P[1] - 0.02, REV_P[2] - 0.03); return parpa(pr, t, 0.8); }
  return null;
}
function poseVale(t, pa, cam) {
  if (pa === "P2") { const u = Math.max(0, (t - T.p2 + 0.05) / 1.4); if (u >= 1.25) return null; const pr = BASE(lerp(0.66, -1.36, u), 1.3, -1.12, t); pr.paso = 0.8; pr.cabeza.giro = 0.3; pr.manoD = [-0.1, 0.34, 0.36]; pr.manoI = [0.1, 0.3, 0.36]; return cara(pr, E_ALEGRE); }
  if (["P3", "Q4", "Q4b", "Q4r"].includes(pa)) { const pr = parado({ x: XG + 0.35, z: ZP - 0.52 }, t, cam, VCxz(cam), 0, pa === "P3" ? (t < T.c13 + CORTE.c13 + 0.5 ? V3(XG, 1.3, 2.4) : V3(XG + 0.35, 0.72, ZP + 0.1)) : V3(XG + 0.6, 1.3, 2.4), pa === "P3" ? (t < T.c13 + CORTE.c13 + 0.4 ? E_ALEGRE : E_SUSTO) : E_ALEGRE, 1.4, 0.4); if (pa === "P3") { const a = pr.cabeza.asiente; pr.cabeza.asiente = Math.min(a, 0.14); if (a > 0.14) pr.ojos.y = -0.85; } pr.y = 0.12; pr.manoD = [-0.08, 0.17, 0.28]; pr.codoD = [-1, -0.7, -0.1]; pr.manoI = lerpV([0.15, 0.26, 0.29], [0.13, 0.44, 0.33], pa === "Q4r" ? eio(sg(t, T.q4r + 0.2, T.q4r + 0.42)) : 0); pr.codoI = [1, -0.6, 0]; return parpa(pr, t, 2.2); }
  if (false) { const pr = parado({ x: 0.13, z: 0.1 }, t, cam, { x: 1.2, z: 0.4 }, 0.85, V3(XB[2], 1.0, 0.2), E_SECA, 1.4, 0.5); pr.cabeza.asiente += 0.2 * Math.max(0, Math.sin((t - T.p5r) * 13)); pr.manoI = [0.12, 0.1, 0.24]; pr.manoD = [-0.08, 0.1, 0.24]; return pr; }
  return null;
}
