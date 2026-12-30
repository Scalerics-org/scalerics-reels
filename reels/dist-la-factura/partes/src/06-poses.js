// ================= CÁMARA: utilidades =================
const _m = new THREE.Vector3();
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
function lineal(CAM, t) { let i = 0; while (i + 1 < CAM.length - 1 && CAM[i + 1][0] <= t) i++; const a = CAM[i], b = CAM[i + 1]; return lerpV(a.slice(1), b.slice(1), eio(sg(t, a[0], b[0]))); }
function ponerCam(v, t, quieta = false) {
  const mano = quieta ? 0 : Math.sin(t * 0.9) * 0.003;
  camera.up.set(0, 1, 0);
  camera.position.set(v[0] + mano, v[1] + (quieta ? 0 : Math.sin(t * 0.67) * 0.002), v[2]);
  camera.fov = v[6]; camera.updateProjectionMatrix();
  camera.lookAt(_m.set(v[3], v[4], v[5]));
}
const push = (c, k, dfov = 1) => [lerp(c[0], c[3], k), lerp(c[1], c[4], k), lerp(c[2], c[5], k), c[3], c[4], c[5], c[6] - dfov];   // acerca la cámara una fracción k hacia el punto que mira
// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const nico = mkP({ ...ELENCO.empleado, camisa: MARCA.g, mangas: "cortas", cuello: null, cuelloBotones: false, pantalon: MARCA.navy2, mejillasBajas: true, nucaSuave: true });
const ruben = mkP(ELENCO.ruben);
const HEC_CAMP = 0xb9cde0;
const hector = mkP({ ...ELENCO.hector, cuello: null, chaleco: null, sinPatillas: true, lentesCerca: 1.05, campera: { color: HEC_CAMP, cuello: 0x9fb8d4, cierre: 0xefeee5, abierta: true } });
const TODOS = [ruben, nico, hector];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// (r1) la campera de Héctor, rehecha: una sola pieza del ruedo al cuello, siempre por afuera de la camisa (la de personajes.js terminaba adentro del torso y la camisa la atravesaba)
{
  const g = hector.campera, P = ELENCO.hector.panza, cm = mat(HEC_CAMP, 0.75, { side: THREE.DoubleSide }), so = mat(0x9fb8d4, 0.7, { side: THREE.DoubleSide }); for (const o of [...g.children]) g.remove(o);
  const base = [[0.2 * P, 0], [0.235 * P, 0.1], [0.235 * P, 0.22], [0.215, 0.36], [0.19, 0.44]].map(([r, y]) => [r * 1.1 + 0.008, y]), pf = new THREE.SplineCurve([[base[0][0] + 0.004, -0.05], ...base, [0.183, 0.478], [0.15, 0.505]].map(([r, y]) => new THREE.Vector2(r, y))).getPoints(48), GAP = 0.4;
  const sh = mesh(new THREE.LatheGeometry(pf, 48, GAP, Math.PI * 2 - 2 * GAP), cm); sh.scale.z = 0.88; g.add(sh);
  const cu = mesh(new THREE.LatheGeometry([[0.152, 0.492], [0.15, 0.51], [0.146, 0.535], [0.15, 0.56]].map(([r, y]) => new THREE.Vector2(r, y)), 40, GAP, Math.PI * 2 - 2 * GAP), so); cu.scale.z = 0.88; g.add(cu);
  const en3 = (r, y, s) => V3(s * Math.sin(GAP) * r, y, Math.cos(GAP) * r * 0.88), rad = (y) => { for (let i = 1; i < pf.length; i++) if (pf[i].y >= y) return lerp(pf[i - 1].x, pf[i].x, (y - pf[i - 1].y) / Math.max(1e-6, pf[i].y - pf[i - 1].y)); return 0.15; };
  for (const s of [-1, 1]) g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([-0.05, 0.06, 0.18, 0.3, 0.4, 0.46, 0.5].map((y) => en3(rad(y), y, s)).concat([en3(0.146, 0.535, s), en3(0.15, 0.558, s)])), 48, 0.013, 8), so));
  const ru = []; for (let i = 0; i <= 40; i++) { const a = lerp(GAP, Math.PI * 2 - GAP, i / 40), r = pf[0].x; ru.push(V3(Math.sin(a) * r, -0.05, Math.cos(a) * r * 0.88)); } g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ru), 80, 0.014, 8), so));
  for (const y of [0.34, 0.22, 0.1]) { const a = GAP + 0.13, r = rad(y) + 0.004, b = mesh(new THREE.SphereGeometry(1, 16, 12), mat(MARCA.navy3, 0.45)); b.position.set(Math.sin(a) * r, y, Math.cos(a) * r * 0.88); b.scale.set(0.015, 0.015, 0.008); b.rotation.y = a; g.add(b); }
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } });
}
// el pelo de Rubén: la herradura de bolitas canosas (de dist-comisiones, vía dist-descuento)
{
  const corona = ruben.cabeza.children.find((o) => o.isMesh && o.geometry.type === "SphereGeometry" && Math.abs((o.geometry.parameters.phiLength || 0) - Math.PI * 1.14) < 1e-3);
  if (corona) {
    corona.visible = false; const pm = mat(PELO.canoso, 0.85), pm2 = mat(0xa9a6a0, 0.85), R0 = 0.3, CC0 = R0 * 0.92, bola = new THREE.SphereGeometry(1, 16, 12); semilla = 21;
    const fila = (n, a0, a1, e0, eK, s0, sK, h) => { for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, w = Math.sin(Math.PI * u), a2 = lerp(a0, a1, u) + (az() - 0.5) * 0.07, e2 = e0 + eK * w + (az() - 0.5) * 0.09, sz = s0 + sK * w + 0.008 * az(), k = 0.975; const m = mesh(bola, (i + n) % 4 ? pm : pm2, R0 * k * Math.sin(a2) * Math.cos(e2), CC0 + R0 * 0.97 * k * Math.sin(e2), R0 * 0.95 * k * Math.cos(a2) * Math.cos(e2)); m.scale.set(sz, sz * h, sz); ruben.cabeza.add(m); } };
    fila(26, 1.5, Math.PI * 2 - 1.5, -0.1, 0.0, 0.02, 0.017, 1.3); fila(9, 2.4, Math.PI * 2 - 2.4, -0.25, -0.02, 0.019, 0.01, 1.15);
  }
}
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const SPKr = (pr, ...ks) => { for (const [t0, k, f = 0.75] of ks) if (t0 !== undefined) bocaVoz(pr, pr.t, t0, ENV[k], f); return pr; };
const AC = (c) => ({ x: c[0], z: c[2] }), VC = (c) => V3(c[0], c[1], c[2]);
const W2 = (p, y = 1.4) => V3(p.x, y, p.z);
const mirarA = (pr, m, lim = 0.4, alto = 1.4) => mirar(pr.x, pr.z, pr.giro, m, alto, lim);
const ponMira = (pr, m) => { pr.cabeza = { ...pr.cabeza, ...m.cabeza }; pr.ojos = { ...pr.ojos, ...m.ojos }; return pr; };
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
function parado(pos, t, cam, a, k, m, extra = {}, lim = 0.34) { const pr = BASE(pos.x, pos.z, 0, t); pr.y = pos.y ?? 0; pr.giro = cheat(pos.x, pos.z, a.x, a.z, cam, k); ponMira(pr, mirarA(pr, m, lim)); return cara(pr, extra); }
const E_NEUTRA = { cejas: { alto: 0.3, ang: 0.2 }, boca: { sonrisa: 0.05, ancho: 0.95 } };
const E_CONTENTO = { ojos: { abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.5, ang: 0.05 }, boca: { sonrisa: 0.75, ancho: 1.08 } };
const E_AMABLE = { ojos: { abiertos: 0.95, feliz: 0.25 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.5, ancho: 1 } };
const E_ALARMA = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.65, ang: 0.5 }, boca: { sonrisa: -0.25, ancho: 0.88 } };
const E_TRIUNFO = { ojos: { abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.85, ang: 0.0 }, boca: { sonrisa: 0.95, ancho: 1.15 } };
const E_PENA = { ojos: { abiertos: 0.82, feliz: 0 }, cejas: { alto: 0.4, ang: 0.8 }, boca: { sonrisa: -0.5, ancho: 0.85 } };
const E_SECO = { ojos: { abiertos: 0.7, feliz: 0 }, cejas: { alto: 0.0, ang: -0.05, asim: 0.35 }, boca: { sonrisa: -0.18, ancho: 0.88 } };
const E_PICADO = { ojos: { abiertos: 0.85, feliz: 0.1 }, cejas: { alto: 0.1, ang: -0.5, asim: 0.4 }, boca: { sonrisa: 0.4, ancho: 1 } };
const E_HELADO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.75, ang: 0.3 }, boca: { sonrisa: -0.2, ancho: 0.8 } };
const E_CULPA = { ojos: { abiertos: 0.92, feliz: 0 }, cejas: { alto: 0.55, ang: 0.65 }, boca: { sonrisa: -0.25, ancho: 0.72 } };
const parpado = (pr, t, ...ts) => { for (const q of ts) { const u = Math.abs(t - q); if (u < 0.09) pr.ojos.abiertos *= u / 0.09; } return pr; };
const LADO = (pr) => { pr.manoI = [0.29, -0.04, 0.07]; pr.manoD = [-0.29, -0.04, 0.07]; return pr; };
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
// la mano de un personaje en un punto del mundo (la pose tiene que estar puesta)
const manoEn = (per, pr, cual, w) => { per.poner({ ...pr }); pr["mano" + cual] = aCuerpo(per, w); return pr; };
// el celular al oído (lado 1 = I, -1 = D): pegado a la cabeza; la mano, detrás
const _q = new THREE.Quaternion();
function alOido(per, cel, lado, sube = 0.17, z = 0.03, gira = -0.19) {
  per.raiz.updateMatrixWorld(true); cel.visible = true; cel.scale.setScalar(1.35); cel.position.copy(per.cabeza.localToWorld(V3(lado * 0.345, sube, z)));
  cel.quaternion.copy(per.cabeza.getWorldQuaternion(_q)); cel.rotateY(-lado * Math.PI * (0.5 - gira)); cel.rotateX(-0.25); cel.updateMatrixWorld(true); return aCuerpo(per, cel.localToWorld(V3(0, -0.045, -0.058)));
}
const E_FIRME = { ojos: { abiertos: 0.9, feliz: 0.1 }, cejas: { alto: 0.12, ang: -0.1 }, boca: { sonrisa: 0.2, ancho: 0.95 } };
const E_INDIGNADO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.2, ang: -0.55 }, boca: { sonrisa: -0.4, ancho: 0.9 } };
const E_PERITO = { ojos: { abiertos: 0.85, feliz: 0 }, cejas: { alto: 0.15, ang: -0.1, asim: 0.4 }, boca: { sonrisa: -0.05, ancho: 0.88 } };
const E_CAE = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.7, ang: 0.6 }, boca: { sonrisa: -0.3, ancho: 0.8 } };
const E_RENDIDO = { ojos: { abiertos: 0.62, feliz: 0 }, cejas: { alto: 0.3, ang: 0.8 }, boca: { sonrisa: -0.5, ancho: 0.88 } };
const E_SERVICIAL = { ojos: { abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.65, ang: 0.35 }, boca: { sonrisa: 0.5, ancho: 1 } };
const E_BUSCA = { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.35, ang: 0.25, asim: 0.4 }, boca: { sonrisa: -0.1, ancho: 0.85 } };
// ================= DÓNDE ESTÁ CADA UNO =================
const HEC = { x: CX - 0.5, y: VER, z: -1.65 };                                 // Héctor en la vereda, delante de la puerta (P1, partidas, Q2h)
const RUB = { x: 0.42, z: -1.2 }, NIC = { x: -0.62, z: -1.45 };                 // el depósito (partidas)
const RUBL = { x: CX + 1.06, y: VER, z: -0.25 }, NICL = { x: CX - 0.94, y: VER, z: -0.25 };   // uno de cada lado de la lona (P3)
const HECD = { x: CX + 0.02, y: VER, z: -2.42 };                                 // Héctor atrás de la lona (P3): por abajo se le ven las piernas
const HEC4 = { x: CX + 1.98, y: VER, z: -1.12 };                                // adonde llega Héctor (P4)
const RUBQ = { x: CX + 0.12, y: VER, z: -2.28 }, HECQ = { x: CX - 0.86, y: VER, z: -0.25 };   // Q4: Rubén en la puerta, Héctor con la soga
const RUBC = { x: CX - 0.1, y: VER, z: -0.55 };
const vm = (g, a, ox = 0, oy = 0) => ({ cabeza: { giro: g, asiente: a, ladea: 0.02 }, ojos: { x: ox, y: oy } });
const su = (x) => x * x * (3 - 2 * x);
const PARTS = { P1b: 1, Q1: 1, Q2: 1, Q3: 1 };
// ================= RUBÉN =================
function poseRuben(t, pa) {
  const cam = camDe(pa, 1), D_SOGA = [-0.29, -0.04, 0.07];
  if (PARTS[pa]) {
    const pr = parado(RUB, t, cam, AC(cam), 0, VC(cam), E_SECO, 0.4); pr.giro = -0.1; pr.orejaZ = -0.045; LADO(pr); const F = vm(-0.02, 0.04), N = vm(-0.62, 0.04, -0.6, 0);
    if (pa === "P1b" || pa === "Q1") {   // el celular al oído, el mate en la otra; en "Nico." gira apenas la cabeza: el mismo gesto en las dos partes
      const [t0, k] = pa === "P1b" ? [T.r4, "r4"] : [T.r9, "r9"], v = su(sg(t, t0 - 0.22, t0 + 0.04)); pr.oreja = 1; pr.mate = 2; pr.manoI = [0.2, 0.2, 0.42]; pr.codoI = [1, -0.5, -0.1];
      ponMira(pr, mirarMix(F, N, v)); cara(pr, { ojos: { ...pr.ojos, abiertos: 0.86 }, cejas: { alto: 0.05, ang: -0.05, asim: 0.35 }, boca: { sonrisa: pa === "Q1" ? 0.12 : -0.15, ancho: 0.9 } }); return SPKr(parpado(pr, t, pa === "P1b" ? T.h3 + 0.7 : T.h1c + 0.6), [pa === "P1b" ? T.r2 : undefined, "r2", 0.8], [t0, k, 0.75]);
    }
    pr.tablet = 1; pr.manoI = [0.27, 0.2, 0.4]; pr.codoI = [1, -0.6, -0.2]; mateD(pr); const TB_ = vm(0.16, 0.26, 0.2, -0.7);
    if (pa === "Q2") { ponMira(pr, mirarMix(F, TB_, su(sg(t, T.h13 + 0.9, T.h13 + 1.2)))); return cara(pr, { ojos: { ...pr.ojos, abiertos: 0.92 }, cejas: { alto: 0.15, ang: 0, asim: 0.35 }, boca: { sonrisa: 0.05, ancho: 0.9 } }); }
    // Q3: escucha, toma mate en la pausa, y contesta
    const u = su(sg(t, T.h16 + LEN.h16 - 0.3, T.h16 + LEN.h16 + 0.02)) * (1 - su(sg(t, T.r17 - 0.24, T.r17 - 0.02))); pr.manoD = lerpV(pr.manoD, [-0.15, 0.4, 0.4], u); ponMira(pr, mirarMix(F, vm(-0.06, 0.2, -0.1, -0.4), u)); cara(pr, { ojos: { ...pr.ojos, abiertos: 0.92 }, cejas: { alto: 0.2, ang: 0, asim: 0.3 }, boca: { sonrisa: 0.12 * (1 - u), ancho: lerp(0.95, 0.7, u) } }); return SPKr(parpado(pr, t, T.r17 + LEN.r17 + 0.12), [T.r17, "r17", 0.75]);
  }
  if (pa === "P3" || pa === "P4") {
    const pr = parado(RUBL, t, cam, AC(cam), 0, VC(cam), E_SECO, 0.5); LADO(pr); pr.oreja = 1; pr.mate = 2; pr.manoI = [0.2, 0.2, 0.42]; pr.codoI = [1, -0.5, -0.1];
    if (pa === "P3") { llega(pr, t, 1); pr.giro = -0.28; const F = vm(0.1, 0.02, 0, 0.05), L = vm(-0.75, -0.24, -0.6, 0.5), v = su(sg(t, T.r5 - 0.3, T.r5)), w = su(sg(t, T.h6 + CORTE.h6 - 0.25, T.h6 + CORTE.h6)); ponMira(pr, mirarMix(mirarMix(L, F, v), vm(-0.55, 0.02, -0.7, 0.1), w)); cara(pr, { ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.2 * (1 - w) }, cejas: { alto: lerp(0.4, 0.2, w), ang: 0, asim: 0.4 * w }, boca: { sonrisa: lerp(0.45, -0.1, w), ancho: 1 } }); if (LIMPIO) return cara(pr, { ...E_RENDIDO, ojos: { ...pr.ojos, abiertos: 0.72 } }); return SPKr(parpado(pr, t, T.r5 - 0.15), [T.r5, "r5", 0.8]); }
    pr.giro = 0.2; const v = su(sg(t, T.p4 + 0.25, T.p4 + 0.6)); ponMira(pr, mirarMix(vm(-0.2, 0.03, -0.2, 0), vm(0.62, 0.0, 0.6, 0.02), v)); return cara(parpado(pr, t, T.p4 + 1.5), { ojos: { ...pr.ojos, abiertos: 0.95 }, cejas: { alto: 0.4, ang: 0.05 }, boca: { sonrisa: 0.35, ancho: 1 } });
  }
  if (pa === "P5") {   // quieto, la bombilla a mitad de camino; solo los ojos van a Nico
    const pr = parado(RUBL, t, cam, AC(cam), 0, VC(cam), E_SECO, 0.5); LADO(pr); pr.giro = 0.02; pr.oreja = 2; pr.mate = 2; pr.manoI = [0.16, 0.3, 0.42]; pr.codoI = [1, -0.5, -0.1]; const v = su(sg(t, T.n10 + LEN.n10 - 0.05, T.n10 + LEN.n10 + 0.2)); ponMira(pr, mirarMix(vm(0.04, 0.04, 0, 0), vm(-0.22, 0.03, -0.85, 0.05), v)); cara(pr, { ...E_RENDIDO, ojos: { ...pr.ojos, abiertos: 0.8 }, cejas: { alto: 0.25, ang: 0.35, asim: 0.2 }, boca: { sonrisa: -0.35, ancho: 0.85 } }); return parpado(pr, t, T.p5 + 0.85);
  }
  if (pa === "Q4") {
    const pr = parado(RUBQ, t, cam, AC(cam), 0, VC(cam), E_AMABLE, 0.5); LADO(pr); pr.giro = -0.35; pr.yerba = 1; pr.manoI = [0.15, 0.17, 0.4]; pr.codoI = [1, -0.5, -0.1]; ponMira(pr, vm(-0.15, 0.03, -0.3, 0)); cara(pr, { ...E_AMABLE, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.2 } }); return SPKr(parpado(pr, t, T.r18 - 0.12), [T.r18, "r18", 0.85]);
  }
  if (pa === "C") { const pr = parado(RUBC, t, cam, AC(cam), 0, VC(cam), { ojos: { feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.65, ancho: 1.06 } }); LADO(pr); pr.yerba = 1; pr.manoI = [0.33, 0.46, 0.3]; pr.codoI = [1, -0.5, -0.1]; return SPKr(parpado(pr, t, T.r20 + 1.7), [T.r20, "r20", 0.65]); }
  return null;
}
const llega = (pr, t, s) => { if (LIMPIO) pr.y += 1.0; const u = eo(sg(t, T.p3, T.p3 + 0.55)); pr.x += s * 0.75 * (1 - u); pr.paso = 1 - sg(u, 0.85, 1); pr.pasoVel = 12; };   // entran a cuadro mientras la cámara retrocede
const mateD = (pr) => { pr.manoD = [-0.29, 0.22, 0.4]; pr.codoD = [-1, -0.5, -0.1]; pr.mate = 1; return pr; };
// ================= NICO =================
function poseNico(t, pa) {
  const cam = camDe(pa, 1);
  if (pa === "P1b" || pa === "Q1") {
    const q = pa === "Q1", t0 = q ? T.r9 : T.r4, c = t0 + CORTE[q ? "r9" : "r4"], pr = parado(NIC, t, cam, AC(cam), 0, VC(cam), E_AMABLE, 0.5); LADO(pr); pr.giro = 0.4; const v = su(sg(t, t0 + 0.05, t0 + 0.3)); ponMira(pr, mirarMix(vm(-0.35, 0.05, -0.2, 0), vm(0.42, 0.0, 0.45, 0.03), v)); const as = Math.sin(sg(t, fin4(q), fin4(q) + 0.42) * Math.PI); 
    cara(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0.2 }, cejas: { alto: lerp(0.3, 0.6, v), ang: 0.05 }, boca: { sonrisa: lerp(0.4, 0.75, sg(t, c + 0.2, c + 0.5)), ancho: 1.05 } }); if (!q) pr.cabeza.asiente += 0.16 * as;
    if (q) { const g = su(sg(t, c + 0.3, c + 0.62)); pr.pinza = g; pr.manoD = lerpV([-0.29, -0.04, 0.07], [-0.36, 0.5, 0.3], g); pr.codoD = [-0.7, -0.9, -0.1]; ponMira(pr, mirarMix({ cabeza: pr.cabeza, ojos: pr.ojos }, vm(-0.3, 0.05, -0.5, -0.05), g)); if (g > 0.5) { pr.ojos.abiertos = 0.8; pr.ojos.feliz = 0.45; } }
    return parpado(pr, t, t0 - 0.4);
  }
  if (pa === "P3") {   // la soga en la mano, orgulloso
    const pr = parado(NICL, t, cam, AC(cam), 0, VC(cam), E_TRIUNFO, 0.5); LADO(pr); llega(pr, t, -1); pr.giro = 0.22; pr.soga = 1; pr.sogaY = 1.16; pr.manoD = [-0.4, 0.4, 0.2]; pr.codoD = [-1, -0.5, -0.1]; pr.manoI = [0.31, 0.12, 0.02]; pr.codoI = [1, 0, -0.3]; const w = su(sg(t, T.h6 + CORTE.h6 - 0.2, T.h6 + CORTE.h6 + 0.05)); ponMira(pr, mirarMix(vm(0.7, -0.26, 0.6, 0.5), vm(0.02, -0.03, 0.2, 0), su(sg(t, T.h1b + 0.5, T.h1b + 0.8)))); ponMira(pr, mirarMix({ cabeza: pr.cabeza, ojos: pr.ojos }, vm(0.5, 0.0, 0.7, 0.05), w)); return cara(parpado(pr, t, T.h1b + 0.6), { ...E_TRIUNFO, ojos: { ...pr.ojos, abiertos: 1, feliz: 0.3 } });
  }
  if (pa === "P5") {   // entra por el costado y ofrece la punta de la soga
    const u = eo(sg(t, T.asoma, T.asoma + 0.45)), pr = parado({ x: lerp(CX - 0.95, CX + 0.06, u), y: VER, z: -0.42 }, t, cam, AC(cam), 0, VC(cam), E_SERVICIAL, 0.6); LADO(pr); pr.giro = 0.5; pr.paso = 1 - sg(u, 0.8, 1); pr.pasoVel = 13; pr.soga = 2; pr.manoI = [0.2, 0.36, 0.46]; pr.codoI = [1, -0.6, -0.1]; ponMira(pr, vm(0.32, 0.0, 0.5, 0.03)); return cara(SPKr(pr, [T.n10, "n10", 0.8]), { ojos: { ...pr.ojos }, cejas: E_SERVICIAL.cejas, boca: { ...pr.boca, sonrisa: 0.45 } });
  }
  return null;
}
const fin4 = (q) => (q ? T.r9 + LEN.r9 : T.r4 + LEN.r4);
// ================= HÉCTOR =================
const PASO4 = [[1.25, -2.42], [1.9, -2.2], [2.06, -1.7], [HEC4.x - CX, HEC4.z]];
function poseHector(t, pa) {
  const cam = camDe(pa, 0);
  if (["P1", "P1b", "Q1", "Q2", "Q3", "Q2h"].includes(pa)) {
    const pr = parado(HEC, t, cam, AC(cam), 0, VC(cam), E_AMABLE, 0.4); LADO(pr); pr.giro = 0.12; pr.oreja = 1; const F = vm(-0.02, 0.0, 0.02, 0.05); ponMira(pr, F); cara(pr, { ojos: { ...pr.ojos, abiertos: 0.97, feliz: 0.25 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.5, ancho: 1 } });
    if (pa === "P1") { pr.cabeza.ladea = 0.05; return SPKr(pr, [T.h1, "h1", 0.85]); }
    if (pa === "P1b") { const v = su(sg(t, T.h3 - 0.3, T.h3)); pr.cejas = { alto: lerp(0.4, 0.62, v), ang: lerp(0.1, 0.4, v) }; pr.cabeza.asiente = 0.07 * Math.sin(sg(t, T.h3 + 0.4, T.h3 + 1.3) * Math.PI * 2); if (v > 0.5) pr.boca.sonrisa = 0.25; return SPKr(parpado(pr, t, T.h3 - 0.15, T.r4 + 0.5), [T.h1, "h1", 0.85], [T.h3, "h3", 0.8]); }
    if (pa === "Q1") return SPKr(parpado(pr, t, T.r9 + 0.4), [T.h1c, "h1", 0.85]);
    if (pa === "Q2") { ponMira(pr, mirarMix(F, vm(0.12, 0.03, 0.55, 0.15), su(sg(t, T.h13 + 0.45, T.h13 + 0.75)))); pr.cejas = { alto: 0.6, ang: 0.3 }; pr.ojos.abiertos = 0.97; return SPKr(pr, [T.h13, "h13", 0.8]); }
    if (pa === "Q3") { const v = su(sg(t, T.h16 - 0.12, T.h16 + 0.12)), w = su(sg(t, T.r17 + LEN.r17 * 0.6, T.r17 + LEN.r17 * 0.6 + 0.16)); ponMira(pr, mirarMix(F, vm(0.05, -0.06, 0.15, 0.4), v * (1 - w))); pr.cejas = { alto: lerp(0.35, 0.9, Math.max(v * 0.8, w)), ang: lerp(0.1, 0.35, w) }; pr.ojos.abiertos = 1; pr.boca = { sonrisa: lerp(0.6, -0.1, w), abierta: 0, ancho: lerp(1.05, 0.78, w) }; return SPKr(parpado(pr, t, T.r17 - 0.25, T.r17 + LEN.r17 + 0.3), [T.h16, "h16", 0.8]); }
    // Q2h: agarrado: los ojos al costado, la pausa, y sale con altura
    const v = su(sg(t, T.h15 - 0.14, T.h15 + 0.06)); ponMira(pr, mirarMix(vm(0.08, 0.05, 0.85, 0.05), vm(-0.05, 0.08, -0.1, -0.25), v)); pr.cejas = { alto: lerp(0.75, 0.5, v), ang: lerp(0.25, 0.6, v) }; pr.ojos.abiertos = lerp(1, 0.86, v); pr.ojos.feliz = 0.3 * v; pr.boca = { sonrisa: lerp(-0.1, 0.45, v), abierta: 0, ancho: lerp(0.72, 0.95, v) }; return SPKr(parpado(pr, t, T.q2h + 0.32), [T.h15, "h15", 0.7]);
  }
  if (pa === "P3") { const pr = parado(HECD, t, cam, AC(cam), 0, VC(cam), E_AMABLE, 0.4); LADO(pr); pr.giro = 0.1; pr.oreja = 1; return pr; }
  if (pa === "P4" || pa === "P4b") {   // sale por el costado, dos pasos; mira a los dos; levanta la cabeza
    const u = sg(t, T.p4 - 0.1, T.p4 + 1.0), c = new THREE.CatmullRomCurve3(PASO4.map(([x, z]) => V3(CX + x, 0, z))), q = c.getPoint(su(u)), pr = parado({ x: q.x, y: VER, z: q.z }, t, cam, AC(cam), 0, VC(cam), E_AMABLE, 0.6); LADO(pr); pr.oreja = 1; pr.paso = 1 - sg(u, 0.88, 1); pr.pasoVel = 10; pr.giro = lerp(1.0, -0.5, su(sg(u, 0.25, 0.95)));
    const M = vm(-0.38, 0.03, -0.55, 0), A = vm(-0.6, -0.4, -0.5, 0.7), v = su(sg(t, T.arr, T.arr + 0.45)); ponMira(pr, mirarMix(M, A, v)); cara(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0.1 }, cejas: { alto: lerp(0.35, 0.95, v), ang: 0.1 }, boca: { sonrisa: lerp(0.3, 0.1, v), ancho: 0.9 } });
    if (pa === "P4") { const w = su(sg(t, T.h7 - 0.1, T.h7 + 0.1)); pr.boca.sonrisa = lerp(pr.boca.sonrisa, 0.65, w); return SPKr(parpado(pr, t, T.p4 + 0.95), [T.h7, "h7", 0.8]); }
    const w = su(sg(t, T.h8 - 0.3, T.h8 - 0.02)); pr.giro = -0.18; ponMira(pr, mirarMix(vm(-0.26, -0.12, -0.5, 0.5), vm(-0.12, 0.02, -0.35, 0.02), w)); cara(pr, { ojos: { ...pr.ojos, abiertos: 0.97, feliz: 0.25 }, cejas: { alto: 0.5, ang: 0.12 }, boca: { sonrisa: 0.6, ancho: 1.02 } }); return SPKr(pr, [T.h8, "h8", 0.8]);
  }
  if (pa === "Q4") {   // la soga en la mano: escucha, se le ilumina la cara, tira
    const pr = parado(HECQ, t, cam, AC(cam), 0, VC(cam), E_AMABLE, 0.6); LADO(pr); pr.giro = 0.4; pr.soga = 1; const v = su(sg(t, T.r18 + LEN.r18 + 0.05, T.r18 + LEN.r18 + 0.35)), b = su(sg(t, T.tira - 0.12, T.tira + 0.1)), a = su(sg(t, T.tira + 0.5, T.tira + 0.85)); pr.sogaY = lerp(1.18, 0.78, b); pr.codoD = [-1, -0.5, -0.1]; pr.inclina = 0.03 + 0.07 * b * (1 - a);
    ponMira(pr, mirarMix(mirarMix(vm(0.75, 0.02, 0.75, 0.05), vm(0.1, 0.0, 0.05, 0.05), v), vm(0.45, -0.1, 0.5, 0.2), a)); cara(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0.35 * v }, cejas: { alto: lerp(0.3, 0.95, v), ang: 0.05 }, boca: { sonrisa: lerp(0.3, 1, v), ancho: lerp(1, 1.12, v) } }); return parpado(pr, t, T.r18 + LEN.r18 + 0.04);
  }
  return null;
}
