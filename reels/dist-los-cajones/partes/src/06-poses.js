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
const nico = mkP({ ...ELENCO.empleado, camisa: MARCA.g, mangas: "cortas", cuello: null, cuelloBotones: false, pantalon: 0x6d6a5c, mejillasBajas: true, nucaSuave: true });
const ruso = mkP({ ...ELENCO.ruso, mejillasBajas: true, chaleco: null, camisa: 0x2b4775, cuello: 0x2b4775, pantalon: 0x7a7362 });
const ruben = mkP({ ...ELENCO.ruben, pantalon: 0x8b8678 });
const HEC_CAMP = 0xb9cde0;
const hector = mkP({ ...ELENCO.hector, cuello: null, chaleco: null, sinPatillas: true, lentesCerca: 1.05, pantalon: 0xb39b76, campera: { color: HEC_CAMP, cuello: 0x9fb8d4, cierre: 0xefeee5, abierta: true } });
const graciela = mkP({ ...ELENCO.clienta, camisa: MARCA.cr, cuello: MARCA.cr2, cuelloBotones: false, delantal: 0x4f7a3a, delantalBorde: MARCA.cr2, aros: MARCA.red, lentesFinos: true, sinPatillas: true });
{ const m = new THREE.Mesh(rbox(0.225, 0.13, 0.03, 0.012), mat(0x4f7a3a, 0.72)); m.position.set(0, 0.365, 0.192); m.rotation.x = -0.3; graciela.cuerpo.add(m); }   // el delantal: entre la pechera y la falda asomaba la blusa
// Walter, el dueño del bar: camisa crema de manga corta y delantal verde oscuro; sin campera ni corbata
const walter = mkP({ ...ELENCO.walter, ojeras: null, mejillasBajas: true, nucaSuave: true, campera: null, corbata: null, mangas: "cortas", camisa: 0xf2efe2, cuello: 0xf2efe2, cuelloBotones: false, pantalon: 0x6d6a5c, delantal: 0x2f5a34, delantalBorde: MARCA.cr2 });
{ const m = new THREE.Mesh(rbox(0.225, 0.13, 0.03, 0.012), mat(0x2f5a34, 0.72)); m.position.set(0, 0.365, 0.188); m.rotation.x = -0.3; walter.cuerpo.add(m); }
const TODOS = [ruben, nico, ruso, hector, graciela, walter];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
{ // (r2) el chaleco del Ruso: UNA sola pieza a medida del torso, con sisa para los brazos y cerrada bajo el cuello; el borde, un ribete continuo
  const P = ELENCO.ruso.panza, pf = [[0.2 * P, 0], [0.235 * P, 0.1], [0.235 * P, 0.22], [0.215, 0.36], [0.19, 0.44], [0.12, 0.5]], rT = (y) => { if (y <= 0) return pf[0][0]; for (let i = 1; i < pf.length; i++) if (y <= pf[i][1]) return lerp(pf[i - 1][0], pf[i][0], (y - pf[i - 1][1]) / (pf[i][1] - pf[i - 1][1])); return 0.12; };
  const G0 = 0.34, N = 96, F = 20, rv = (y, ex = 0) => rT(y) * lerp(1.07, 1.02, sg(y, 0.36, 0.49)) + 0.008 + ex, pt = (a, y, ex = 0) => V3(Math.sin(a) * rv(y, ex), y, Math.cos(a) * rv(y, ex) * 0.86), ss = (u) => u * u * (3 - 2 * u);
  const top = (a) => { const f = a > Math.PI ? Math.PI * 2 - a : a; return f < 1.57 ? lerp(0.49, 0.29, ss(sg(f, 0.72, 1.5))) : lerp(0.29, 0.43, ss(sg(f, 1.64, 2.36))); }, pos = [], idx = [];
  for (let i = 0; i <= N; i++) { const a = lerp(G0, Math.PI * 2 - G0, i / N), yt = top(a); for (let j = 0; j <= F; j++) { const v = pt(a, lerp(-0.04, yt, j / F)); pos.push(v.x, v.y, v.z); if (i < N && j < F) { const e = i * (F + 1) + j, d = e + F + 1; idx.push(e, d, e + 1, d, d + 1, e + 1); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); const vm = mat(MARCA.g, 0.8, { side: THREE.DoubleSide }); ruso.cuerpo.add(mesh(g, vm));
  const A1 = Math.PI * 2 - G0, B = []; for (let j = 0; j < 12; j++) B.push(pt(G0, lerp(-0.04, 0.485, j / 12), 0.003)); for (let i = 0; i <= N; i++) { const a = lerp(G0, A1, i / N); B.push(pt(a, top(a), 0.003)); } for (let j = 11; j >= 0; j--) B.push(pt(A1, lerp(-0.04, 0.485, j / 12), 0.003)); for (let i = N - 2; i > 1; i -= 2) B.push(pt(lerp(G0, A1, i / N), -0.04, 0.003));
  ruso.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(B, true, "centripetal"), 420, 0.0105, 8, true), mat(MARCA.gd, 0.8)));
  // las dos franjas crema, pegadas a la pieza
  { const fm = mat(C.cr, 0.35, { emissive: 0xefeee5, emissiveIntensity: 0.15, side: THREE.DoubleSide }); for (const y of [0.13, 0.25]) { const q = [], k2 = []; for (let i = 0; i <= 80; i++) { const a = lerp(G0 + 0.03, Math.PI * 2 - G0 - 0.03, i / 80); for (const dy of [-0.024, 0, 0.024]) { const v = pt(a, y + dy, 0.006); q.push(v.x, v.y, v.z); } if (i < 80) for (const c of [0, 1]) { const e = i * 3 + c; k2.push(e, e + 3, e + 1, e + 3, e + 4, e + 1); } } const fg = new THREE.BufferGeometry(); fg.setAttribute("position", new THREE.Float32BufferAttribute(q, 3)); fg.setIndex(k2); fg.computeVertexNormals(); ruso.cuerpo.add(mesh(fg, fm)); } }
  for (const y of [0.19, 0.07]) { const b = mesh(new THREE.SphereGeometry(1, 16, 12), mat(MARCA.cr, 0.45)); b.position.copy(pt(G0 + 0.09, y, 0.006)); b.scale.set(0.016, 0.016, 0.009); b.rotation.y = G0 + 0.09; ruso.cuerpo.add(b); }
}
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
const suave = (x) => x * x * (3 - 2 * x);
// la mano de un personaje en un punto del mundo (la pose tiene que estar puesta)
const manoEn = (per, pr, cual, w) => { per.poner({ ...pr }); pr["mano" + cual] = aCuerpo(per, w); return pr; };
// el celular al oído (lado 1 = I, -1 = D): pegado a la cabeza; la mano, detrás
const _q = new THREE.Quaternion();
function alOido(per, cel, lado, sube = 0.17, z = 0.03, gira = -0.08) {
  per.raiz.updateMatrixWorld(true); cel.visible = true; cel.scale.setScalar(1.35); cel.position.copy(per.cabeza.localToWorld(V3(lado * 0.345, sube, z)));
  cel.quaternion.copy(per.cabeza.getWorldQuaternion(_q)); cel.rotateY(-lado * Math.PI * (0.5 - gira)); cel.rotateX(-0.25); cel.updateMatrixWorld(true); return aCuerpo(per, cel.localToWorld(V3(0, -0.045, -0.02)));
}
const E_FIRME = { ojos: { abiertos: 0.9, feliz: 0.1 }, cejas: { alto: 0.12, ang: -0.1 }, boca: { sonrisa: 0.2, ancho: 0.95 } };
const E_INDIGNADO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.2, ang: -0.55 }, boca: { sonrisa: -0.4, ancho: 0.9 } };
const E_PERITO = { ojos: { abiertos: 0.85, feliz: 0 }, cejas: { alto: 0.15, ang: -0.1, asim: 0.4 }, boca: { sonrisa: -0.05, ancho: 0.88 } };
const E_CAE = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.7, ang: 0.6 }, boca: { sonrisa: -0.3, ancho: 0.8 } };
const E_RENDIDO = { ojos: { abiertos: 0.62, feliz: 0 }, cejas: { alto: 0.3, ang: 0.8 }, boca: { sonrisa: -0.5, ancho: 0.88 } };
const E_SERVICIAL = { ojos: { abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.65, ang: 0.35 }, boca: { sonrisa: 0.5, ancho: 1 } };
const E_BUSCA = { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.35, ang: 0.25, asim: 0.4 }, boca: { sonrisa: -0.1, ancho: 0.85 } };
const PALMAS = {}; for (const [k, per] of [["n", nico], ["r", ruben], ["h", hector], ["w", walter], ["g", graciela]]) { PALMAS[k + "D"] = crearManoAbierta(per.cfg.piel); PALMAS[k + "I"] = crearManoAbierta(per.cfg.piel, true); scene.add(PALMAS[k + "D"], PALMAS[k + "I"]); }
// ================= DÓNDE ESTÁ CADA UNO =================
const LX = 0.46;                                      // a cuánto del centro está cada lugar del encuadre madre
const Z_S = -0.7;                                      // el plano de los asientos (vereda)
const AS_V = { x: SX - LX, y: VER, z: Z_S }, AS_V2 = { x: SX + LX, y: VER, z: Z_S };
const AS_D = { x: LX, y: 0, z: -0.6 }, AS_D2 = { x: -LX, y: 0, z: -0.6 };                  // el depósito: Rubén (P4, Q5, C) y Héctor
const PARADO_V = { x: SX + LX, y: VER, z: Z_S - 0.45 };                                     // Rubén (P1) y el Ruso (Q1)
const RUB_G = { x: GX + 0.64, y: 0, z: 0.74 }, GRA = { x: GX - 0.18, y: 0, z: 0.74 };
const WAL = { x: BX - 0.64, y: UMB, z: BAR.z - 0.42 }, RUB_B = { x: BX + 0.84, y: 0, z: 2.5 };
const NIC_D = { x: PIL.x, y: 0, z: PIL.z - 0.6 }, HEC_D = { x: -0.44, y: 0, z: -1.15 };
const vm = (g, a, ox = 0, oy = 0) => ({ cabeza: { giro: g, asiente: a, ladea: 0.02 }, ojos: { x: ox, y: oy } });
// SENTADO en un cajón: la cadera apoyada en el borde, los muslos abiertos hacia los costados, la canilla vertical y los pies en el piso: la cara
// del cajón queda libre. ab = [pierna I, pierna D] (rad hacia afuera); u = 1 sentado, 0 de pie
function sentado(per, as, t, giro, e, ab = [1.3, 1.3], u = 1, dz = 0.03) {
  const al = per.cfg.alto ?? 1, pr = BASE(as.x, as.z + dz, giro, t), hip = KJ.H + 0.055, cae = Math.asin(cl((hip - 0.31 * al) / (0.25 * al), -0.3, 0.9));
  pr.y = as.y + lerp(0, hip - 0.56 * al, u); pr.monta = { I: [ab[0] - giro, cae, 0.4], D: [ab[1] + giro, cae, 0.4], u }; pr.inclina = 0.06 * u + 0.03;
  pr.manoI = [0.26, 0.05, 0.2]; pr.codoI = [1, -0.4, -0.4]; pr.manoD = [-0.26, 0.05, 0.2]; pr.codoD = [-1, -0.4, -0.4]; return cara(pr, e);
}
const MATE_EN = (pr, l, u = 0) => { const s = l === "I" ? 1 : -1; pr["mano" + l] = lerpV([s * 0.13, 0.2, 0.36], [s * 0.11, 0.41, 0.4], u); pr["codo" + l] = [s, -0.5, -0.1]; pr.mate = l; return pr; };
const E_CURIOSO = { ojos: { abiertos: 1, feliz: 0.05 }, cejas: { alto: 0.6, ang: 0.15 }, boca: { sonrisa: 0.15, ancho: 0.92 } };
const E_CANSADO = { ojos: { abiertos: 0.84, feliz: 0 }, cejas: { alto: 0.1, ang: 0.15, asim: 0.3 }, boca: { sonrisa: -0.2, ancho: 0.9 } };
const mezE = (a, b, u) => ({ ojos: { abiertos: lerp(a.ojos.abiertos ?? 1, b.ojos.abiertos ?? 1, u), feliz: lerp(a.ojos.feliz ?? 0, b.ojos.feliz ?? 0, u) }, cejas: { alto: lerp(a.cejas.alto, b.cejas.alto, u), ang: lerp(a.cejas.ang, b.cejas.ang, u), asim: lerp(a.cejas.asim ?? 0, b.cejas.asim ?? 0, u) }, boca: { sonrisa: lerp(a.boca.sonrisa, b.boca.sonrisa, u), ancho: lerp(a.boca.ancho, b.boca.ancho, u) } });
const caraE = (pr, E) => cara(pr, { ojos: { ...pr.ojos, ...E.ojos }, cejas: E.cejas, boca: E.boca });
// los dos sentados, el mate pasa de la mano de uno (da) a la del otro. u = 0..1. M = el punto de encuentro
const pasaMate = (pr, l, M, per, s, u) => { const q = aCuerpo(per, M.clone().add(V3(s * 0.115, -0.01, 0.01))); pr["mano" + l] = lerpV(pr["mano" + l], q, u); pr["codo" + l] = [l === "I" ? 1 : -1, -0.7, -0.1]; };
// ================= RUBÉN =================
function poseRuben(t, pa) {
  const cam = camDe(pa);
  if (pa === "P1") {
    const pr = parado(PARADO_V, t, cam, AC(cam), 0, VC(cam), E_CANSADO, 0.5); pr.giro = -0.42; LADO(pr); const H_ = vm(-0.36, 0.1, -0.7, -0.35), CAJ = vm(-0.36, 0.14, -0.75, -1), FR = vm(-0.1, 0.02, -0.3, 0);
    const a = suave(sg(t, T.r1 + 0.35, T.r1 + 0.8)), f = T.h2 + LEN.h2, b = suave(sg(t, f + 0.1, f + 0.2)) * (1 - suave(sg(t, f + 0.42, f + 0.52)));
    ponMira(pr, mirarMix(mirarMix(FR, H_, a), CAJ, b)); caraE(pr, E_CANSADO); pr.manoI = [0.2, 0.06, 0.2]; pr.manoD = [-0.3, -0.03, 0.06]; return SPKr(parpado(pr, t, T.h2 + 0.5), [T.r1, "r1", 0.85]);
  }
  if (pa === "P1s") { const pr = sentado(ruben, AS_V2, t, -0.12, E_CANSADO); const u = suave(sg(t, T.p1s + 0.3, T.p1s + 0.6)); ponMira(pr, mirarMix(vm(0.05, 0.03, 0, 0), vm(-0.42, 0.14, -0.6, -0.5), suave(sg(t, T.p1s + 0.12, T.p1s + 0.4)))); caraE(pr, E_RENDIDO); pr.ojos.abiertos = 0.8; pr.rec = u; return pr; }
  if (pa === "P2") {
    const pr = parado(RUB_G, t, cam, AC(cam), 0, VC(cam), E_CANSADO, 0.5); pr.giro = -0.3; LADO(pr); const m = T.mueve; ponMira(pr, mirarMix(vm(-0.4, 0.06, -0.6, -0.1), vm(-0.2, 0.34, -0.3, -0.9), suave(sg(t, m - 0.05, m + 0.2)) * (1 - suave(sg(t, T.g4 + 0.5, T.g4 + 0.8))))); caraE(pr, mezE(E_CANSADO, E_HELADO, suave(sg(t, m, m + 0.15)) * (1 - 0.6 * suave(sg(t, T.g4 + 0.5, T.g4 + 0.9)))));
    pr.apoya = sg(t, m - 0.46, m + 0.02); return SPKr(pr, [T.r1b, "r1", 0.85]);
  }
  if (pa === "P3" || pa === "P3r") { const pr = parado(pa === "P3" ? RUB_B : { x: BX + 0.3, y: 0, z: 2.5 }, t, cam, AC(cam), 0, VC(cam), E_SECO, 0.6); pr.giro = pa === "P3" ? -2.25 : -0.5; LADO(pr); if (pa === "P3") { ponMira(pr, vm(0, 0.05, 0, 0)); return pr; } const a = suave(sg(t, T.r6 + LEN.r6 * 0.7, T.r6 + LEN.r6)); ponMira(pr, mirarMix(vm(-0.1, 0.06, -0.55, -0.15), vm(0.3, 0.04, 0.2, 0), a)); caraE(pr, E_SECO); pr.ojos.abiertos = 0.8; return SPKr(pr, [T.r6, "r6", 0.75]); }
  if (pa === "P4" || pa === "Q5") {
    const pr = sentado(ruben, AS_D, t, -0.16, E_CANSADO); const q = pa === "Q5", N = vm(-0.5, -0.03, -0.55, 0.15), FR = vm(0.02, 0.03, 0, 0);
    if (!q) {   // mira a Nico; gira la cabeza hacia la pared y queda quieto, con la bombilla a mitad de camino
      const g = suave(sg(t, T.gira1 + 0.1, T.gira1 + 0.4)), c = suave(sg(t, T.fing - 0.1, T.fing + 0.22)), s = suave(sg(t, T.n9 - 0.1, T.n9 + 0.3)); ponMira(pr, mirarMix(mirarMix(N, vm(-0.46, 0.16, -0.5, -0.5), g), vm(0.06, 0.02, 0, 0), c)); caraE(pr, mezE(E_CANSADO, E_HELADO, c)); MATE_EN(pr, "D", 0.75 * s); return SPKr(parpado(pr, t, T.n7 + 1.3, T.plata + 1.1), [T.r8, "r8", 0.8]);
    }
    const a = suave(sg(t, T.r18 - 0.12, T.r18 + 0.1)), b = suave(sg(t, T.r18 + LEN.r18 + 0.05, T.r18 + LEN.r18 + 0.35)), c = suave(sg(t, T.sube5 + 0.05, T.sube5 + 0.35)); ponMira(pr, mirarMix(mirarMix(mirarMix(N, vm(-0.42, 0.0, -0.5, 0.1), a), vm(0, 0.03, 0, 0), b), N, c)); caraE(pr, mezE(E_CURIOSO, E_AMABLE, c)); MATE_EN(pr, "D", 0);
    pr.patea = Math.sin(Math.PI * sg(t, T.pie5 - 0.1, T.pie5 + 0.4)); return SPKr(parpado(pr, t, T.h17 + 0.9), [T.r18, "r18", 0.85], [T.r19, "r19", 0.8]);
  }
  if (pa === "Q5s") { const pr = sentado(ruben, AS_D, t, -0.12, E_AMABLE); const u = suave(sg(t, T.q5s + 0.12, T.q5s + 0.5)); ponMira(pr, mirarMix(vm(0.02, 0.03, 0, 0), vm(-0.42, 0.1, -0.6, -0.3), suave(sg(t, T.q5s + 0.1, T.q5s + 0.36)))); caraE(pr, E_AMABLE); MATE_EN(pr, "D", 0); pr.da = u; return pr; }
  if (pa === "C") { const pr = sentado(ruben, AS_D, t, 0.0, E_AMABLE); ponMira(pr, vm(0, 0.02, 0, 0)); cara(pr, { ojos: { abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.65, ancho: 1.06 } }); return SPKr(parpado(pr, t, T.r20 + 1.7), [T.r20, "r20", 0.65]); }
  return null;
}
// ================= HÉCTOR =================
function poseHector(t, pa) {
  const cam = camDe(pa);
  if (pa === "P1" || pa === "P1s") {
    const pr = sentado(hector, AS_V, t, 0.12, E_AMABLE), s = pa === "P1s"; const R_ = vm(0.42, -0.14, 0.6, 0.5), FR = vm(0.1, 0.0, 0.3, 0.1);
    if (s) { ponMira(pr, mirarMix(vm(0.05, 0.02, 0.1, 0), vm(0.42, 0.06, 0.6, -0.1), suave(sg(t, T.p1s + 0.1, T.p1s + 0.36)))); caraE(pr, E_AMABLE); MATE_EN(pr, "I", 0); pr.da = suave(sg(t, T.p1s + 0.12, T.p1s + 0.5)); return pr; }
    const a = suave(sg(t, T.pie - 0.15, T.pie + 0.12)) * (1 - suave(sg(t, T.h3 - 0.02, T.h3 + 0.2))); ponMira(pr, mirarMix(mirarMix(FR, R_, suave(sg(t, 0.15, 0.55))), vm(0.34, 0.24, 0.5, -0.8), a)); caraE(pr, mezE(E_CURIOSO, E_AMABLE, suave(sg(t, T.h3 - 0.35, T.h3)))); MATE_EN(pr, "I", 0); pr.manoI = [0.05, 0.19, 0.36];
    pr.patea = Math.sin(Math.PI * sg(t, T.pie - 0.06, T.pie + 0.42)); return SPKr(parpado(pr, t, 1.05, T.h2 + LEN.h2 + 0.3), [T.h2, "h2", 0.85], [T.h3, "h3", 0.8]);
  }
  if (pa === "Q1") {   // sentado, cuenta para atrás con el dedo, contesta, se para
    const uz = suave(sg(t, T.para, T.para + 0.24)), u = suave(sg(t, T.para + 0.13, T.para + 0.46)), pr = sentado(hector, { ...AS_V, z: lerp(AS_V.z, AS_V.z - 0.46, uz) }, t, 0.12, E_AMABLE, [1.3, 1.3], 1 - u); pr.y += 0.03 * Math.sin(Math.PI * u); pr.inclina += 0.22 * Math.sin(Math.PI * u); const R_ = vm(0.42, -0.14, 0.6, 0.5), AT = vm(-1.15, 0.0, -0.7, 0), a = suave(sg(t, T.cuenta - 0.3, T.cuenta)), b = suave(sg(t, T.h12 + 0.3, T.h12 + 0.62)), c = suave(sg(t, T.doce - 0.05, T.doce + 0.2));
    ponMira(pr, mirarMix(mirarMix(mirarMix(R_, AT, a), R_, b), vm(0.1, 0.36, 0.1, -0.95), c)); const n = sg(t, T.cuenta, T.cuenta + 10 * T.pn); if (a > 0 && b < 1) pr.cabeza.asiente += 0.05 * Math.sin(n * 20) * (1 - b); caraE(pr, mezE(mezE(E_CURIOSO, E_AMABLE, b), E_HELADO, c)); pr.boca.sonrisa = lerp(pr.boca.sonrisa, 0.3, c);
    const d = a * (1 - suave(sg(t, T.h12 + 0.1, T.h12 + 0.45))); pr.manoD = lerpV(pr.manoD, [-0.44, 0.52 + 0.03 * Math.sin(n * 34), 0.06], d); pr.dedoD = d; if (d > 0.01) pr.codoD = [-0.7, -0.9, 0.1]; if (u > 0) { pr.manoI = lerpV(pr.manoI, [0.3, -0.04, 0.07], u); pr.manoD = lerpV(pr.manoD, [-0.3, -0.04, 0.07], u); }
    return SPKr(parpado(pr, t, T.h12 + LEN.h12 + 0.3), [T.h12, "h12", 0.85]);
  }
  if (pa === "Q5") {   // entra por la izquierda, muy correcto; en la pausa mira para abajo
    const u = sg(t, T.q5 - 0.25, T.h17 + 0.3), e = 1 - Math.pow(1 - u, 1.7), k = suave(sg(t, T.sube5 - 0.05, T.sube5 + 0.3)), pr = parado({ x: lerp(-1.5, HEC_D.x, e), y: 0, z: HEC_D.z }, t, cam, AC(cam), 0, VC(cam), E_AMABLE, 0.6); pr.giro = lerp(1.1, 0.42, suave(sg(u, 0.6, 1))); pr.paso = 1 - sg(u, 0.85, 1); pr.pasoVel = 11; LADO(pr);
    const R_ = vm(0.34, 0.1, 0.6, -0.3), CJ_ = vm(0.3, 0.3, 0.5, -0.95); ponMira(pr, mirarMix(R_, CJ_, suave(sg(t, T.r18 + 0.5, T.r18 + 0.9)) * (1 - suave(sg(t, T.r19 - 0.1, T.r19 + 0.2))))); caraE(pr, mezE(E_CURIOSO, E_AMABLE, k)); return SPKr(pr, [T.h17, "h17", 0.85]);
  }
  if (pa === "Q5s") { const pr = sentado(hector, AS_D2, t, 0.12, E_AMABLE); ponMira(pr, mirarMix(vm(0.05, 0.02, 0.1, 0), vm(0.42, 0.14, 0.6, -0.5), suave(sg(t, T.q5s + 0.14, T.q5s + 0.4)))); caraE(pr, E_CONTENTO); pr.rec = suave(sg(t, T.q5s + 0.3, T.q5s + 0.6)); return pr; }
  return null;
}
// ================= GRACIELA · NICO =================
function poseGraciela(t, pa) {
  if (pa !== "P2") return null; const cam = camDe(pa), pr = parado(GRA, t, cam, AC(cam), 0, VC(cam), E_AMABLE, 0.5); pr.giro = 0.1; LADO(pr); const PL = vm(-0.5, 0.2, -0.5, -0.5), R_ = vm(0.5, 0.02, 0.6, 0), v = suave(sg(t, T.r1b + 0.5, T.r1b + 0.85)), w = suave(sg(t, T.g4 + CORTE.g4 - 0.15, T.g4 + CORTE.g4 + 0.12));
  ponMira(pr, mirarMix(mirarMix(PL, R_, v), vm(0.36, 0.2, 0.5, -0.6), w * 0.8)); caraE(pr, mezE(E_AMABLE, E_SERVICIAL, w)); pr.planta = 1 - v; pr.avisa = w; return SPKr(parpado(pr, t, T.g4 + 0.9), [T.g4, "g4", 0.8]);
}
function poseNico(t, pa) {
  if (pa !== "P4") return null; const cam = camDe(pa), u = sg(t, T.p4 - 0.1, T.n7 + 0.3), e = 1 - Math.pow(1 - u, 1.7), pr = parado({ x: lerp(-1.25, NIC_D.x, e), y: 0, z: NIC_D.z }, t, cam, AC(cam), 0, VC(cam), E_CONTENTO, 0.6); pr.giro = lerp(0.9, 0.22, suave(sg(u, 0.55, 1))); pr.paso = 1 - sg(u, 0.85, 1); pr.pasoVel = 12; LADO(pr);
  const R_ = vm(0.42, 0.1, 0.6, -0.25), CJ_ = vm(-0.1, 0.34, 0, -0.85), a = suave(sg(t, T.gira1 - 0.2, T.gira1 + 0.05)) * (1 - suave(sg(t, T.gira1 + 0.34, T.gira1 + 0.62))), PA_ = vm(0.1, 0.02, 0.1, 0); ponMira(pr, mirarMix(R_, CJ_, a)); caraE(pr, E_TRIUNFO); pr.boca.sonrisa = 0.8; pr.palma = suave(sg(t, T.n7 + 0.2, T.n7 + 0.5)); return SPKr(parpado(pr, t, T.r8 + 0.3, T.plata + 1.5), [T.n7, "n7", 0.8], [T.n9, "n9", 0.85]);
}
// ================= WALTER =================
// acodado: los antebrazos sobre la barra (y = la tapa), las manos juntas al medio
function poseWalter(t, pa) {
  if (!["P3", "Q2w", "Q3", "Q3r"].includes(pa)) return null; const cam = camDe(pa), pr = parado(WAL, t, cam, AC(cam), 0, VC(cam), E_AMABLE, 0.5); pr.giro = pa === "P3" ? 0.16 : 0.1; pr.inclina = 0.16; pr.acoda = pa === "Q3" ? 1 : 2;
  if (pa === "P3") { const a = suave(sg(t, T.w5 + CORTE.w5 - 0.2, T.w5 + CORTE.w5 + 0.1)); ponMira(pr, mirarMix(vm(0.1, -0.12, 0.25, 0.1), vm(0.28, -0.14, 0.55, 0.1), a)); caraE(pr, E_TRIUNFO); return SPKr(parpado(pr, t, T.w5 + 1.0), [T.w5, "w5", 0.8]); }
  if (pa === "Q2w") { pr.acoda = 3; const a = suave(sg(t, T.w14 + 0.35, T.w14 + 0.6)), b = suave(sg(t, T.w14 + LEN.w14 * 0.62, T.w14 + LEN.w14 * 0.85)), c = suave(sg(t, T.codos, T.codos + 0.2)); ponMira(pr, mirarMix(mirarMix(mirarMix(vm(-0.1, 0.16, -0.2, -0.6), vm(-0.55, -0.06, -0.7, 0), a), vm(0.55, -0.06, 0.7, 0), b), vm(0.14, 0.34, 0.2, -1), c)); caraE(pr, mezE(E_CURIOSO, E_HELADO, c)); return SPKr(pr, [T.w14, "w14", 0.85]); }
  const a = suave(sg(t, T.saca + 0.02, T.saca + 0.3)), b = suave(sg(t, T.saca + 0.42, T.saca + 0.66)); ponMira(pr, mirarMix(vm(0.34, 0.0, 0.6, -0.1), vm(0.5, 0.06, 0.7, -0.15), a)); pr.cabeza.asiente += 0.13 * Math.sin(Math.PI * 2 * sg(t, T.saca + 0.52, T.saca + 1.05)) * b; caraE(pr, mezE(E_PENA, { ojos: { abiertos: 0.97, feliz: 0.2 }, cejas: { alto: 0.6, ang: 0.05 }, boca: { sonrisa: 0.5, ancho: 1 } }, b)); pr.ojos.abiertos = 0.94; return SPKr(parpado(pr, t, T.u16 + 0.5), [T.w15, "w15", 0.85]);
}
// ================= EL RUSO =================
// dónde está el respaldo de la zorra (x del mundo) y si va cargada, en cada estado de Q3
function zorraEn(t) {
  const AF = BX + 2.1, X2 = BX + BAR.x[2] + KJ.W / 2 + 0.03, X1 = BX + BAR.x[1] + KJ.W / 2 + 0.03, va = (a, b, t0, t1, f) => lerp(a, b, f(sg(t, t0, t1))), ac = (x) => x * x * (2 - x), fr = (x) => 1 - Math.pow(1 - x, 1.8);
  if (t < T.z1) return { x: va(BX + 0.86, AF, T.q3 - 0.12, T.z1, (x) => x), carga: 1, inc: 1, anda: 1 };
  if (t < T.z2) return { x: va(AF, X2, T.z1, T.z2 - 0.03, fr), carga: 0, inc: 0, anda: 1 };
  if (t < T.z3) return { x: va(X2, AF, T.z2 + 0.04, T.z3, ac), carga: 1, inc: suave(sg(t, T.z2, T.z2 + 0.12)), anda: 1 };
  if (t < T.saca) return { x: va(AF, X1, T.z3, T.z4, fr), carga: 0, inc: 0, anda: 1 - sg(t, T.z4 - 0.1, T.z4) };
  return { x: va(X1, AF, T.saca + 0.08, T.saca + 1.05, ac), carga: 1, inc: suave(sg(t, T.saca, T.saca + 0.16)), anda: sg(t, T.saca + 0.08, T.saca + 0.2) };
}
function poseRuso(t, pa) {
  const cam = camDe(pa);
  if (pa === "Q1") {
    const pr = parado(PARADO_V, t, cam, AC(cam), 0, VC(cam), E_FIRME, 0.5); pr.giro = -0.4; LADO(pr); pr.cel = 1; pr.manoD = [-0.14, 0.24, 0.4]; pr.codoD = [-1, -0.5, -0.1]; const LEE = vm(-0.16, 0.26, -0.2, -0.75), H_ = vm(-0.36, 0.12, -0.7, -0.4), a = suave(sg(t, T.u11 + LEN.u11 * 0.55, T.u11 + LEN.u11 * 0.9)), b = suave(sg(t, T.h12 + LEN.h12 + 0.12, T.h12 + LEN.h12 + 0.24)) * (1 - suave(sg(t, T.u13 - 0.06, T.u13 + 0.1)));
    ponMira(pr, mirarMix(mirarMix(LEE, H_, a), vm(-0.36, 0.13, -0.75, -1), b)); caraE(pr, E_FIRME); return SPKr(parpado(pr, t, T.u13 + LEN.u13 + 0.2), [T.u11, "u11", 0.8], [T.u13, "u13", 0.8]);
  }
  if (pa === "Q3") { const z = zorraEn(t), pr = parado({ x: z.x + 0.56 + 0.17 * z.inc, y: 0, z: BAR.z + 0.02 }, t, cam, AC(cam), 0, VC(cam), E_FIRME, 0.6); pr.giro = -0.95; pr.paso = z.anda * 0.9; pr.pasoVel = 14; pr.zorra = 1; ponMira(pr, mirarMix(vm(0.2, 0.08, -0.1, -0.2), vm(0.05, -0.03, -0.45, 0.1), suave(sg(t, T.w15 + 0.2, T.w15 + 0.5)) * (1 - suave(sg(t, T.saca, T.saca + 0.3))))); caraE(pr, E_FIRME); return SPKr(pr, [T.u16, "u16", 0.85]); }
  return null;
}
