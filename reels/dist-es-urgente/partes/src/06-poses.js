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
const ruso = mkP({ ...ELENCO.ruso, mejillasBajas: true, chaleco: null, camisa: 0x2b4775, cuello: 0x2b4775 });
const ruben = mkP(ELENCO.ruben);
const hector = mkP({ ...ELENCO.hector, cuello: null, lentesCerca: 1.05, campera: { color: 0xefeee5, cuello: 0xd9d7c9, cierre: 0xb4b2a3, abierta: true } });
const dario = mkP({ ...ELENCO.dario, mejillasBajas: true, camisa: 0x3d5f94 });   // camisa más clara que la pared
const graciela = mkP({ ...ELENCO.clienta, camisa: MARCA.cr, cuello: MARCA.cr2, cuelloBotones: false, delantal: MARCA.navy3, delantalBorde: MARCA.cr2, aros: MARCA.red, lentesFinos: true, sinPatillas: true });
{ const m = new THREE.Mesh(rbox(0.225, 0.13, 0.03, 0.012), mat(MARCA.navy3, 0.72)); m.position.set(0, 0.365, 0.192); m.rotation.x = -0.3; graciela.cuerpo.add(m); }   // el delantal: entre la pechera y la falda asomaba la blusa
const TODOS = [ruben, nico, ruso, hector, dario, graciela];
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
// la gorra de Darío: navy con la visera verde (de dice-cuarenta). (r1, M2) copa que tapa el pelo entero (el flequillo
// del peinado "corto" asomaba arriba como un bloque suelto), ribete en el borde y la visera pegada al borde de adelante
{
  const R0 = 0.3, CC0 = R0 * 0.92, gm = mat(C.navy3, 0.7), vm = mat(C.g, 0.5), TH = Math.PI * 0.35;
  for (const o of [...dario.cabeza.children]) if (o.isMesh && o.geometry.type !== "SphereGeometry" && o.position.y > CC0 + 0.12 && o.position.z > 0.1) o.visible = false;   // el flequillo
  const SX = R0 * 1.1, SY = R0 * 1.09, SZ = R0 * 1.07, Y0 = CC0 + 0.012;
  const copa = mesh(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, TH), gm, 0, Y0, -0.006); copa.scale.set(SX, SY, SZ); dario.cabeza.add(copa);
  const yb = Y0 + SY * Math.cos(TH), rx = SX * Math.sin(TH), rz = SZ * Math.sin(TH);
  const rib = mesh(new THREE.TorusGeometry(1, 0.045, 8, 48), gm, 0, yb + 0.004, -0.006); rib.rotation.x = Math.PI / 2; rib.scale.set(rx, rz, 0.5); dario.cabeza.add(rib);
  const vis = mesh(new THREE.CylinderGeometry(0.235, 0.235, 0.022, 32, 1, false, -Math.PI / 2, Math.PI), vm, 0, yb + 0.004, rz * 0.48); vis.scale.set(1.0, 1, 1.15); vis.rotation.x = 0.26; dario.cabeza.add(vis);
  dario.cabeza.add(mesh(new THREE.SphereGeometry(0.03, 12, 8), gm, 0, Y0 + SY - 0.005, -0.006));   // el botón de arriba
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
// la etiqueta VIERNES en el pecho de Nico: un gajo de cilindro que sigue el torso (no atraviesa la remera)
const PECHO = new THREE.Group(); {
  const R = 0.264, A = 1.75, H = 0.182, m = new THREE.MeshStandardMaterial({ map: ET.vie, roughness: 0.75, emissive: 0xffffff, emissiveMap: ET.vie, emissiveIntensity: 0.28, side: THREE.DoubleSide });
  const g = new THREE.CylinderGeometry(R, R * 1.03, H, 40, 1, true, -A / 2, A); const q = mesh(g, m); q.scale.z = 0.86; q.rotation.z = 0.0; PECHO.add(q); PECHO.position.set(0, 0.275, 0); PECHO.rotation.set(-0.07, 0.13, 0.1, "YXZ"); nico.cuerpo.add(PECHO); PECHO.visible = false;
}
const PALMAS = {}; for (const [k, per] of [["n", nico], ["r", ruben], ["u", ruso], ["h", hector], ["d", dario], ["g", graciela]]) { PALMAS[k + "D"] = crearManoAbierta(per.cfg.piel); PALMAS[k + "I"] = crearManoAbierta(per.cfg.piel, true); scene.add(PALMAS[k + "D"], PALMAS[k + "I"]); }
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
// ================= DÓNDE ESTÁ CADA UNO =================
const ZC = -1.35;                                                              // la línea de los personajes en el encuadre madre
const DAR = { x: -0.76, z: ZC }, RUB = { x: 0.76, z: ZC }, NIC = { x: 0.0, z: ZC - 0.22 };
const NIC2 = { x: -0.7, z: ZC }, RUB2 = { x: 0.7, z: ZC };                    // el plano a dos (P2d), con el pallet de Graciela en el medio
const RUB4 = { x: RX - 0.52, z: -0.45 };                                        // Rubén en el rincón, al teléfono (P4)
const PALH = { x: RX, z: -1.8 };                                         // el pallet de Héctor en el rincón
const RUB5 = { x: RX - 0.74, z: -1.05 }, DAR5 = { x: RX + 0.78, z: -1.05 }, NIC5 = { x: RX - 0.17, z: -2.62 };
const HEC4 = { x: CX - 0.05, y: VER, z: -1.35 };                                // Héctor en la vereda (P4, Q1)
const HEC3 = { x: CX - 0.4, y: VER, z: -0.85 }, PALQ = { x: CX + 0.44, z: -1.8 }, RUS3 = { x: CX + 1.5, y: VER, z: -1.72 };   // Q3
const GRA1 = { x: GX, y: 0, z: 0.75 };
const RUBC = { x: -0.18, z: -1.2 }, NICC = { x: 1.02, z: -4.2 };
const vm = (g, a, ox = 0, oy = 0) => ({ cabeza: { giro: g, asiente: a, ladea: 0.02 }, ojos: { x: ox, y: oy } });
const dejar = (pr, k, v) => { pr["mano" + k] = v; return pr; };
const mateArriba = (pr) => { pr.manoD = [-0.2, 0.3, 0.42]; pr.codoD = [-1, -0.5, -0.1]; pr.mate = 1; return pr; };
const abreP2 = (t) => eio(sg(t, T.p2 - 0.02, T.p2 + 0.55));
// ================= RUBÉN =================
function poseRuben(t, pa) {
  const cam = camDe(pa), C0 = vm(0, 0.03);
  if (["P1", "P2", "Q2", "Q4"].includes(pa)) {   // de frente, con el mate, sin darse vuelta
    const pr = parado(RUB, t, cam, AC(cam), 0, VC(cam), { ...E_SECO, ojos: { abiertos: 0.95 } }, 0.4); pr.giro = -0.14; LADO(pr); if (pa !== "Q4") mateArriba(pr);
    const F = vm(-0.04, 0.05, 0, -0.05), D = mirarA(pr, W2(DAR, 1.5), 0.55), N = mirarA(pr, W2(NIC, 1.5), 0.6);
    if (pa === "P1" || pa === "Q2") {
      const [t0, k] = pa === "P1" ? [T.r2, "r2"] : [T.r16, "r16"], tm = pa === "P1" ? 0.0 : T.q2;   // se acerca el mate y lo baja antes de hablar: la misma coreografía en las dos partes
      const u = 1 - eio(sg(t, t0 - 0.5, t0 - 0.12)); pr.manoD = lerpV(pr.manoD, [-0.16, 0.37, 0.42], u); ponMira(pr, mirarMix(F, vm(-0.06, 0.2, -0.1, -0.5), u * 0.8));
      if (pa === "P1") { const v = eio(sg(t, T.d3 + 0.45, T.d3 + 0.85)); ponMira(pr, mirarMix(F, D, v)); if (v > 0.4) pr.cejas = { alto: 0.35, ang: 0.0, asim: 0.4 }; pr.ojos.abiertos = 0.95; if (u > 0) ponMira(pr, mirarMix(F, vm(-0.06, 0.2, -0.1, -0.5), u * 0.8)); }
      return SPKr(parpado(pr, t, pa === "P1" ? T.d3 + 0.42 : T.q2 + 0.3), [t0, k, 0.8]);
    }
    if (pa === "P2") { ponMira(pr, mirarMix(D, N, eio(sg(t, T.n4 - 0.3, T.n4 + 0.05)))); return cara(pr, { ...E_NEUTRA, ojos: { ...pr.ojos, abiertos: 0.92 } }); }
    pr.tablet = 1; pr.manoI = [0.13, 0.1, 0.4]; pr.codoI = [1, -0.6, -0.2]; ponMira(pr, mirarMix(F, N, eio(sg(t, T.n19 - 0.1, T.n19 + 0.3)))); cara(pr, { ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.2, ang: 0 }, boca: { sonrisa: 0.12, ancho: 0.95 } }); return SPKr(pr, [T.r20, "r20", 0.8]);
  }
  if (pa === "P2d") {
    const pr = parado(RUB2, t, cam, AC(cam), 0, VC(cam), E_SECO, 0.5); pr.giro = -0.3; LADO(pr); mateArriba(pr);
    const PAL_ = mirarA(pr, V3(0, 0.85, ZF + 0.5), 0.95), N = mirarA(pr, W2(NIC2, 1.5), 0.8), AR = mirarA(pr, V3(-0.5, 2.3, -4.2), 1.1), v = eio(sg(t, T.r5 - 0.32, T.r5 - 0.02)), w = eio(sg(t, T.r5 + LEN.r5 - 0.1, T.r5 + LEN.r5 + 0.22));
    ponMira(pr, mirarMix(mirarMix(PAL_, AR, v), N, w)); pr.cabeza.asiente = cl(pr.cabeza.asiente, -0.25, 0.3); cara(pr, { ojos: { ...pr.ojos, abiertos: 0.85 }, cejas: { alto: 0.25, ang: -0.05, asim: 0.45 }, boca: { sonrisa: -0.2, ancho: 0.88 } }); return SPKr(parpado(pr, t, T.n6 + LEN.n6 + 0.12), [T.r5, "r5", 0.8]);
  }
  if (pa === "P3") {
    const pr = parado(RUB, t, cam, AC(cam), 0, VC(cam), E_RENDIDO, 0.4); LADO(pr); mateArriba(pr); pr.giro = -0.1; const v = eio(sg(t, T.r7 + LEN.r7 * 0.35, T.r7 + LEN.r7 * 0.7)); ponMira(pr, mirarMix(vm(0.05, 0.12, 0.05, -0.3), vm(-0.3, 0.04, -0.35, 0), v)); cara(pr, { ...E_RENDIDO, ojos: { ...pr.ojos, abiertos: 0.78 } }); return SPKr(pr, [T.r7, "r7", 0.75]);
  }
  if (pa === "P4") {   // al teléfono, el pallet atrás: lo mira, abre la boca, no le sale nada
    const pr = parado(RUB4, t, cam, AC(cam), 0, VC(cam), E_CAE, 0.5); pr.giro = 0.42; LADO(pr); pr.oreja = 1; const suave = (x) => x * x * (3 - 2 * x), v = suave(sg(t, T.h9 + LEN.h9 - 0.22, T.h9 + LEN.h9 + 0.16)), w = suave(sg(t, T.h9 + LEN.h9 + 0.34, T.h9 + LEN.h9 + 0.74)), z = eio(sg(t, T.h10 + LEN.h10 * 0.45, T.h10 + LEN.h10 * 0.45 + 0.3));
    const PA_ = vm(0.62, 0.1, 0.95, -0.1), FR = vm(-0.42, 0.05, 0, 0); ponMira(pr, mirarMix(mirarMix(FR, PA_, v), FR, w)); cara(pr, { ...E_CAE, ojos: { ...pr.ojos, abiertos: 1 } }); const h = T.h9 + LEN.h9 + 0.5, ab = Math.max(0, Math.sin(sg(t, h, h + 0.42) * Math.PI)); pr.boca = { sonrisa: -0.3, abierta: 0.42 * ab, ancho: 0.85 }; if (z > 0) { pr.cejas = { alto: lerp(0.7, 0.35, z), ang: lerp(0.6, 0.9, z) }; pr.ojos.abiertos = lerp(1, 0.68, z); pr.cabeza.asiente += 0.1 * z; pr.ojos.y -= 0.4 * z; } return parpado(pr, t, T.h10 + LEN.h10 * 0.45);
  }
  if (pa === "P5") {
    const pr = parado(RUB5, t, cam, AC(cam), 0, VC(cam), E_RENDIDO, 0.5); pr.giro = 0.32; LADO(pr); const v = eio(sg(t, T.n11 + LEN.n11 + 0.05, T.n11 + LEN.n11 + 0.3)); ponMira(pr, mirarMix(vm(0.3, 0.26, 0.2, -0.6), vm(0.72, -0.06, 0.95, 0.25), v)); cara(pr, { ...E_RENDIDO, ojos: { ...pr.ojos, abiertos: lerp(0.72, 0.9, v) } }); return parpado(pr, t, T.p5 + 0.9);
  }
  if (pa === "Q4r") {   // mira la tablet de verdad; la pausa; la respuesta administrativa
    const pr = parado(RUB, t, cam, AC(cam), 0, VC(cam), E_PERITO, 0.4); pr.giro = -0.08; LADO(pr); pr.tablet = 2; pr.manoI = [0.17, 0.2, 0.42]; pr.codoI = [1, -0.6, -0.2]; const v = eio(sg(t, T.q4r + 0.05, T.q4r + 0.3)), w = eio(sg(t, T.r22 + LEN.r22 * 0.42, T.r22 + LEN.r22 * 0.42 + 0.26)), TB_ = vm(0.2, 0.34, 0.25, -0.85), N = vm(-0.42, 0.02, -0.45, 0); ponMira(pr, mirarMix(mirarMix(vm(-0.35, 0.05, -0.4, 0), TB_, v), N, w)); const lee = Math.sin((t - T.q4r) * 6) * 0.14 * v * (1 - w); pr.ojos.x += lee; cara(pr, { ojos: { ...pr.ojos, abiertos: 0.95 }, cejas: { alto: lerp(0.35, 0.15, w), ang: 0, asim: lerp(0.4, 0.2, w) }, boca: { sonrisa: 0.0, ancho: 0.9 } }); return SPKr(parpado(pr, t, T.r22 + LEN.r22 * 0.42 + 0.08), [T.r22, "r22", 0.75]);
  }
  if (pa === "C") { const pr = parado(RUBC, t, cam, AC(cam), 0, VC(cam), { ojos: { feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.65, ancho: 1.06 } }); LADO(pr); return SPKr(parpado(pr, t, T.r23 + 1.7), [T.r23, "r23", 0.65]); }
  return null;
}
// ================= DARÍO =================
function poseDario(t, pa) {
  const cam = camDe(pa);
  if (["P1", "P2", "Q2", "Q4"].includes(pa)) {
    const pr = parado(DAR, t, cam, RUB, 0.62, W2(RUB, 1.5), E_NEUTRA, 0.6); LADO(pr); pr.giro = 0.42; const R_ = mirarA(pr, W2(RUB, 1.5), 0.8), MU = vm(0.95, -0.16, 0.6, 0.35);
    if (pa === "P1") { const v = eio(sg(t, T.r2 + LEN.r2 + 0.02, T.r2 + LEN.r2 + 0.26)), w = eio(sg(t, T.d3 - 0.12, T.d3 + 0.1)); ponMira(pr, mirarMix(mirarMix(R_, MU, v), R_, w)); cara(pr, { ojos: { ...pr.ojos, abiertos: 0.97 }, cejas: { alto: lerp(0.3, 0.55, v), ang: 0.15 }, boca: { sonrisa: 0.02, ancho: 0.92 } }); const g = eio(sg(t, T.d3 - 0.15, T.d3 + 0.12)) * (1 - eio(sg(t, T.d3 + LEN.d3, T.d3 + LEN.d3 + 0.3))); pr.manoI = lerpV([0.29, -0.04, 0.07], [0.3, 0.2, 0.36], g); pr.abre = g; return SPKr(parpado(pr, t, T.r2 + 0.4), [T.d1, "d1", 0.8], [T.d3, "d3", 0.8]); }
    if (pa === "P2") { ponMira(pr, mirarMix(R_, mirarA(pr, W2(NIC, 1.5), 0.7), eio(sg(t, T.n4 - 0.3, T.n4 + 0.05)))); return cara(pr, { ...E_NEUTRA, ojos: { ...pr.ojos, abiertos: 0.95 } }); }
    if (pa === "Q2") { pr.tablet = 1; pr.manoI = [0.2, 0.24, 0.38]; pr.codoI = [1, -0.6, -0.2]; const v = eio(sg(t, T.r16 + LEN.r16 - 0.1, T.r16 + LEN.r16 + 0.2)); ponMira(pr, mirarMix(R_, vm(0.15, 0.3, 0.15, -0.7), v)); cara(pr, { ...E_AMABLE, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.15 } }); return SPKr(pr, [T.d1b, "d1", 0.8]); }
    ponMira(pr, mirarA(pr, W2(NIC, 1.5), 0.7)); return cara(pr, { ...E_AMABLE, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.15 } });
  }
  if (pa === "P3d") {   // el pulgar por arriba del hombro
    const pr = parado(DAR, t, cam, AC(cam), 0, VC(cam), E_PENA, 0.5); pr.giro = 0.16; LADO(pr); const u = eo(sg(t, T.p3d + 0.04, T.p3d + 0.3)); pr.pulgar = u; pr.manoD = lerpV([-0.33, 0.12, 0.26], [-0.32, 0.46, 0.22], u); pr.codoD = [-0.9, -0.9, 0.1]; ponMira(pr, vm(0.1, 0.04, 0.12, 0)); cara(pr, { ojos: { ...pr.ojos, abiertos: 0.92 }, cejas: { alto: 0.4, ang: 0.55 }, boca: { sonrisa: -0.2, ancho: 0.9 } }); return SPKr(pr, [T.d8, "d8", 0.8]);
  }
  if (pa === "P5") {
    const pr = parado(DAR5, t, cam, AC(cam), 0, VC(cam), E_PENA, 0.5); pr.giro = -0.32; LADO(pr); const v = eio(sg(t, T.n11 + LEN.n11 + 0.12, T.n11 + LEN.n11 + 0.36)); ponMira(pr, mirarMix(vm(-0.3, 0.26, -0.2, -0.6), vm(-0.72, -0.06, -0.95, 0.25), v)); cara(pr, { ...E_PENA, ojos: { ...pr.ojos, abiertos: 0.9 } }); return parpado(pr, t, T.p5 + 1.05);
  }
  return null;
}
// ================= NICO =================
function poseNico(t, pa) {
  const cam = camDe(pa);
  if (pa === "P2" || pa === "Q4") {   // entra por atrás de Darío hasta el hueco del medio; el miércoles, corriendo
    const q = pa === "Q4", t0 = q ? T.q4 - 0.03 : T.p2 - 0.02, t1 = q ? T.n19 - 0.02 : T.n4 + 0.02, u = sg(t, t0, t1), e = 1 - Math.pow(1 - u, 1.8), pr = parado({ x: lerp(-2.35, NIC.x, e), z: lerp(NIC.z - 0.55, NIC.z, e) }, t, cam, AC(cam), 0, VC(cam), E_CONTENTO, 0.5);
    pr.giro = lerp(1.25, 0.12, eio(sg(t, t1 - 0.25, t1 + 0.05))); pr.paso = 1 - sg(u, 0.88, 1); pr.pasoVel = q ? 17 : 12; pr.inclina = lerp(q ? 0.16 : 0.08, 0.03, sg(u, 0.7, 1)); LADO(pr); const R_ = mirarA(pr, W2(RUB, 1.5), 0.75);
    if (!q) { pr.rollo = 1; pr.manoD = [-0.1, 0.17, 0.37]; pr.codoD = [-1, -0.5, -0.2]; const g = eio(sg(t, T.n4 - 0.06, T.n4 + 0.16)); pr.senala = g; pr.manoI = lerpV([0.29, -0.04, 0.07], [0.42, 0.3, 0.12], g); pr.codoI = [0.8, -0.9, -0.2]; pr.x -= 0.13 * e; ponMira(pr, mirarMix(R_, R_, 0)); cara(pr, { ...E_CONTENTO, ojos: { ...pr.ojos, abiertos: 1, feliz: 0.25 } }); return SPKr(pr, [T.n4, "n4", 0.85]); }
    pr.remito = 1; pr.manoD = [-0.17, 0.3, 0.42]; pr.codoD = [-1, -0.5, -0.2]; pr.manoI = [0.2, 0.17, 0.44]; pr.codoI = [1, -0.6, -0.2]; ponMira(pr, R_); cara(pr, { ojos: { ...pr.ojos, abiertos: 1 }, cejas: { alto: 0.6, ang: 0.4 }, boca: { sonrisa: 0.05, ancho: 0.95 } }); return SPKr(pr, [T.n19, "n19", 0.85]);
  }
  if (pa === "P2d") { const pr = parado(NIC2, t, cam, AC(cam), 0, VC(cam), E_CONTENTO, 0.5); pr.giro = 0.36; LADO(pr); pr.rollo = 2; pr.manoD = [-0.2, 0.26, 0.4]; pr.codoD = [-1, -0.5, -0.2]; const R_ = mirarA(pr, W2(RUB2, 1.5), 0.8); ponMira(pr, R_); const h = t > T.n6 - 0.05; cara(pr, h ? { ojos: { ...pr.ojos, abiertos: 0.97, feliz: 0 }, cejas: { alto: 0.4, ang: 0.0 }, boca: { sonrisa: 0.05, ancho: 0.95 } } : { ...E_CONTENTO, ojos: { ...pr.ojos, abiertos: 1, feliz: 0.25 } }); if (h) pr.cabeza.asiente += 0.1 * Math.sin(sg(t, T.n6, T.n6 + 0.5) * Math.PI); return SPKr(parpado(pr, t, T.r5 + 0.5), [T.n6, "n6", 0.85]); }
  if (pa === "P5") {   // se asoma por atrás del pallet, con la etiqueta en la punta de los dedos
    const u = bk(sg(t, T.asoma, T.asoma + 0.3)), pr = parado(NIC5, t, cam, AC(cam), 0, VC(cam), E_SERVICIAL, 0.5); pr.y = lerp(-1.1, 0.16, u); pr.giro = 0; LADO(pr); pr.manoI = [0.37, 0.76, 0.24]; pr.codoI = [1, -0.4, 0.1]; pr.etq = 1; const v = eio(sg(t, T.n11 + LEN.n11 * 0.5, T.n11 + LEN.n11 * 0.5 + 0.3)); ponMira(pr, mirarMix(vm(-0.4, 0.05, -0.4, -0.05), vm(0.1, 0.05, 0.3, 0), v)); cara(pr, { ...E_SERVICIAL, ojos: { ...pr.ojos, abiertos: 1, feliz: 0.2 } }); return SPKr(pr, [T.n11, "n11", 0.75]);
  }
  if (pa === "Q4n") { const pr = parado(NIC, t, cam, AC(cam), 0, VC(cam), E_CONTENTO, 0.5); pr.giro = 0.3; LADO(pr); pr.remito = 1; pr.manoD = [-0.17, 0.24, 0.42]; pr.codoD = [-1, -0.5, -0.2]; pr.manoI = [0.15, 0.17, 0.44]; pr.codoI = [1, -0.6, -0.2]; ponMira(pr, vm(0.28, 0.0, 0.4, 0.05)); cara(pr, { ojos: { ...pr.ojos, abiertos: 1 }, cejas: { alto: 0.55, ang: 0.25 }, boca: { sonrisa: 0.15, ancho: 0.95 } }); return SPKr(pr, [T.n21, "n21", 0.85]); }
  if (pa === "Q4p") {   // (r1) la mano de Rubén le pega VIERNES: el golpe lo echa para atrás, y baja los ojos. El remito sigue en la mano
    const pr = parado(NIC, t, cam, AC(cam), 0, VC(cam), E_CULPA, 0.5); pr.giro = 0.06; LADO(pr); pr.pecho = t >= T.paf2 ? 1 : 0; pr.remito = 2; pr.manoD = [-0.17, 0.01, 0.36]; pr.codoD = [-1, -0.4, -0.3]; pr.manoI = [0.29, -0.1, 0.05]; const g = t < T.paf2 ? 0 : Math.exp(-(t - T.paf2) * 9) * Math.cos((t - T.paf2) * 14); pr.inclina = -0.13 * g; const v = eio(sg(t, T.paf2 + 0.3, T.paf2 + 0.52)); ponMira(pr, mirarMix(vm(0.3, 0.0, 0.4, 0.05), vm(0, 0.24, 0, -0.95), v)); cara(pr, { ojos: { ...pr.ojos, abiertos: lerp(1, 0.96, v) }, cejas: { alto: lerp(0.35, 0.55, v), ang: 0.3 }, boca: { sonrisa: -0.12, ancho: 0.72 } }); return pr; }
  if (pa === "C") { const pr = parado(NICC, t, cam, AC(cam), 0, VC(cam), E_CULPA, 0.5); LADO(pr); pr.manoI = [0.29, -0.1, 0.05]; pr.manoD = [-0.29, -0.1, 0.05]; pr.pecho = 1; ponMira(pr, vm(-0.12, 0.05, -0.1, 0)); cara(pr, { ojos: { ...pr.ojos, abiertos: 1 }, cejas: { alto: 0.6, ang: 0.3 }, boca: { sonrisa: 0.05, ancho: 0.8 } }); return parpado(pr, t, T.c + 1.1); }
  return null;
}
// ================= EL RUSO (Q3): empuja la transpaleta desde la derecha =================
const llegaR = (t) => 1 - Math.pow(1 - sg(t, T.q3 - 0.5, T.q3 + 1.5), 1.6);
function poseRuso(t, pa) {
  if (pa !== "Q3") return null; const cam = camDe(pa), u = llegaR(t), pr = parado({ x: RUS3.x + 1.5 * (1 - u), y: VER, z: RUS3.z }, t, cam, AC(cam), 0, VC(cam), E_AMABLE, 0.6);
  pr.giro = -1.05; pr.paso = 1 - sg(u, 0.93, 1); pr.pasoVel = 9; pr.inclina = 0.1 * pr.paso; pr.empuja = 1; ponMira(pr, mirarMix(vm(0.1, 0.05, 0, 0), vm(0.3, 0.02, 0.1, 0), eio(sg(t, T.gira, T.gira + 0.35)))); return cara(pr, { ...E_AMABLE, ojos: { ...pr.ojos, abiertos: 0.92, feliz: 0.2 } });
}
// ================= HÉCTOR =================
function poseHector(t, pa) {
  const cam = camDe(pa, 0);
  if (pa === "P4") {
    const pr = parado(HEC4, t, cam, AC(cam), 0, VC(cam), E_AMABLE, 0.4); LADO(pr); pr.giro += 0.2; pr.oreja = 1; const v = eio(sg(t, T.h10 - 0.35, T.h10 - 0.05)); ponMira(pr, mirarMix(vm(-0.12, 0.0, -0.05, 0.1), vm(-0.2, 0.09, -0.1, -0.1), v)); cara(pr, { ojos: { ...pr.ojos, abiertos: 0.95, feliz: lerp(0.2, 0.35, v) }, cejas: { alto: 0.5, ang: lerp(0.15, 0.4, v) }, boca: { sonrisa: 0.45, ancho: 1 } }); return SPKr(parpado(pr, t, T.h10 - 0.3), [T.h9, "h9", 0.8], [T.h10, "h10", 0.75]);
  }
  if (pa === "Q1") { const pr = parado(HEC4, t, cam, AC(cam), 0, VC(cam), E_BUSCA, 0.4); LADO(pr); pr.giro += 0.12; busca(pr, t, 0.8); ponMira(pr, vm(-0.12, 0.27, -0.1, -0.75)); cara(pr, { ...E_BUSCA, ojos: { ...pr.ojos, abiertos: 0.92 } }); return SPKr(pr, [T.h14, "h14", 0.75]); }
  if (pa === "Q3") {   // (r1) un solo plano: habla de frente, gira en tres cuartos hacia el pallet (la cara siempre a la vista) y baja el celular con la misma mano
    const pr = parado(HEC3, t, cam, AC(cam), 0, VC(cam), E_AMABLE, 0.6), su = (x) => x * x * (3 - 2 * x), b = su(sg(t, T.gira - 0.1, T.gira + 0.3)), u = su(sg(t, T.gira, T.gira + 0.42)), v = su(sg(t, T.h18 + LEN.h18 * 0.4, T.h18 + LEN.h18 + 0.1)); LADO(pr);
    pr.giro = lerp(pr.giro - 0.1, 0.3, u); pr.baja = su(sg(t, T.gira + 0.3, T.gira + 0.68)); ponMira(pr, mirarMix(mirarMix(vm(-0.05, 0.0, 0, 0.1), vm(0.42, 0.1, 0.95, -0.25), b), vm(0.12, 0.05, 0.5, 0), v));
    cara(pr, { ojos: { ...pr.ojos, abiertos: lerp(0.96, 1, b), feliz: lerp(0.15 * (1 - b), 0.35, v) }, cejas: { alto: lerp(0.45, 0.85, b), ang: 0.1 }, boca: { sonrisa: lerp(lerp(0.4, 0.15, b), 0.9, v), ancho: lerp(0.95, 1.05, v) } });
    return SPKr(pr, [T.h9b, "h9", 0.8], [T.h18, "h18", 0.75]);
  }
  return null;
}
// los dos buscan el botón con el dedo: la misma pose
const busca = (pr, t, f) => { pr.manoI = [0.14, 0.32, 0.4]; pr.codoI = [1, -0.6, -0.2]; const b = Math.sin((t - T.q1) * 5.2 + f); pr.manoD = [-0.1 + 0.012 * Math.sin(t * 3 + f), 0.33 + 0.045 * b, 0.42]; pr.codoD = [-1, -0.6, -0.1]; pr.cel = 1; return pr; };
function poseGraciela(t, pa) {
  if (pa !== "Q1") return null; const cam = camDe(pa, 1), pr = parado(GRA1, t, cam, AC(cam), 0, VC(cam), E_BUSCA, 0.4); LADO(pr); pr.giro += 0.12; busca(pr, t, 0); ponMira(pr, vm(-0.12, 0.27, -0.1, -0.75)); cara(pr, { ...E_BUSCA, ojos: { ...pr.ojos, abiertos: 0.92 } }); return SPKr(parpado(pr, t, T.h14 + 0.4), [T.g13, "g13", 0.75]);
}
