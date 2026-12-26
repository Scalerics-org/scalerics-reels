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
function ponerCam(v, t, quieta = false) {
  const mano = quieta ? 0 : Math.sin(t * 0.9) * 0.003;
  camera.up.set(0, 1, 0);
  camera.position.set(v[0] + mano, v[1] + (quieta ? 0 : Math.sin(t * 0.67) * 0.002), v[2]);
  camera.fov = v[6]; camera.updateProjectionMatrix();
  camera.lookAt(_m.set(v[3], v[4], v[5]));
}
const push = (c, k, dfov = 1) => [lerp(c[0], c[3], k), lerp(c[1], c[4], k), lerp(c[2], c[5], k), c[3], c[4], c[5], c[6] - dfov];   // acerca la cámara una fracción k hacia el punto que mira
// =====================================================================================================
// LOS PERSONAJES. Nico y Nati llevan el mismo uniforme (camisa verde, pantalón navy): Graciela va de crema para que el verde sea de ellos
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const UNIFORME = { camisa: MARCA.g, mangas: "cortas", cuello: null, cuelloBotones: false, pantalon: MARCA.navy2 };
const nico = mkP({ ...ELENCO.empleado, ...UNIFORME, mejillasBajas: true });
const nati = mkP({ ...ELENCO.jimena, ...UNIFORME, nombre: "Nati", pelo: 0x8a4427, peinado: "coletaAlta", sinFlequillo: true, cejasColor: 0x5a2a18, mejillasBajas: true, aros: MARCA.cr });
const graciela = mkP({ ...ELENCO.clienta, camisa: MARCA.cr, cuello: MARCA.cr2, cuelloBotones: false, delantal: MARCA.navy3, delantalBorde: MARCA.cr2, aros: MARCA.red, lentesFinos: true, sinPatillas: true });
const ruben = mkP(ELENCO.ruben);
// el delantal de Graciela: entre la pechera y la falda asomaba la blusa
{ const m = new THREE.Mesh(rbox(0.225, 0.13, 0.03, 0.012), mat(MARCA.navy3, 0.72)); m.position.set(0, 0.365, 0.192); m.rotation.x = -0.3; graciela.cuerpo.add(m); }
const TODOS = [nico, nati, graciela, ruben];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// el pelo de Rubén: la herradura de bolitas canosas (de dist-comisiones, vía dist-descuento)
{
  const corona = ruben.cabeza.children.find((o) => o.isMesh && o.geometry.type === "SphereGeometry" && Math.abs((o.geometry.parameters.phiLength || 0) - Math.PI * 1.14) < 1e-3);
  if (corona) {
    corona.visible = false; const pm = mat(PELO.canoso, 0.85), pm2 = mat(0xa9a6a0, 0.85), R0 = 0.3, CC0 = R0 * 0.92, bola = new THREE.SphereGeometry(1, 16, 12); semilla = 21;
    const fila = (n, a0, a1, e0, eK, s0, sK, h) => { for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, w = Math.sin(Math.PI * u), a2 = lerp(a0, a1, u) + (az() - 0.5) * 0.07, e2 = e0 + eK * w + (az() - 0.5) * 0.09, sz = s0 + sK * w + 0.008 * az(), k = 0.975; const m = mesh(bola, (i + n) % 4 ? pm : pm2, R0 * k * Math.sin(a2) * Math.cos(e2), CC0 + R0 * 0.97 * k * Math.sin(e2), R0 * 0.95 * k * Math.cos(a2) * Math.cos(e2)); m.scale.set(sz, sz * h, sz); ruben.cabeza.add(m); } };
    fila(26, 1.5, Math.PI * 2 - 1.5, -0.1, 0.0, 0.02, 0.017, 1.3); fila(9, 2.4, Math.PI * 2 - 2.4, -0.25, -0.02, 0.019, 0.01, 1.15);
  }
}
// la cara de Graciela para la pantalla de la llamada (render chico, una sola vez)
{
  const rt = new THREE.WebGLRenderTarget(420, 420); rt.texture.colorSpace = THREE.SRGBColorSpace; const esc = new THREE.Scene(); esc.background = new THREE.Color(0xefeee5);
  esc.add(new THREE.HemisphereLight(0xffffff, 0x8a8a8a, 2.2)); const dl = new THREE.DirectionalLight(0xffffff, 1.6); dl.position.set(1, 2, 3); esc.add(dl); const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 20);
  esc.add(graciela.raiz); graciela.poner({ x: 0, y: 0, z: 0, giro: 0, ...CARA.sonrisa, ...BRAZOS.costado, t: 0 }); graciela.raiz.updateMatrixWorld(true);
  const c = graciela.cabeza.localToWorld(V3(0, 0.27, 0)); cam.position.set(c.x + 0.1, c.y + 0.04, c.z + 1.65); cam.lookAt(c.x, c.y, c.z); if (graciela.ojoLejano) graciela.ojoLejano(cam.position);
  renderer.setRenderTarget(rt); renderer.render(esc, cam); renderer.setRenderTarget(null);
  const px = new Uint8Array(420 * 420 * 4); renderer.readRenderTargetPixels(rt, 0, 0, 420, 420, px); const cv = document.createElement("canvas"); cv.width = cv.height = 420; const x = cv.getContext("2d"), id = x.createImageData(420, 420);
  for (let y = 0; y < 420; y++) id.data.set(px.subarray((419 - y) * 1680, (420 - y) * 1680), y * 1680); x.putImageData(id, 0, 0); scene.add(graciela.raiz); rt.dispose(); dibujarLlamada(cv);
}
const PALMAS = {}; for (const [k, per] of [["n", nico], ["a", nati], ["g", graciela], ["r", ruben]]) { PALMAS[k + "D"] = crearManoAbierta(per.cfg.piel); PALMAS[k + "I"] = crearManoAbierta(per.cfg.piel, true); }
// ================= DÓNDE ESTÁ CADA UNO =================
const VEN = { x: -0.475, z: -0.5 }, GRA = { x: 0.475, z: -0.5 };               // el encuadre madre (P1, P2, P2c, Q1, Q2)
const VEN_T = { x: -0.62, z: 0.55 };                                      // el vendedor que se aparta para llamar (partida)
const RUB = { x: OX, z: -0.62, y: -0.2 };                                 // Rubén sentado
const NIC_O = { x: OX - 0.58, z: -1.2 }, NAT_O = { x: OX + 0.58, z: -1.2 };    // los dos detrás de él
const NIC_D = { x: OX - 0.47, z: -1.2 }, NAT_D = { x: OX + 0.47, z: -1.2 };    // el plano de los dos
const EN_PTA = { x: OX + PTA.x, z: OZ - 0.15 };
// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const SPKr = (pr, ...ks) => { for (const [t0, k, f = 0.75] of ks) bocaVoz(pr, pr.t, t0, ENV[k], f); return pr; };
const AC = (c) => ({ x: c[0], z: c[2] }), VC = (c) => V3(c[0], c[1], c[2]);
const W2 = (p, y = 1.4) => V3(p.x, y, p.z);
const mirarA = (pr, m, lim = 0.4, alto = 1.4) => mirar(pr.x, pr.z, pr.giro, m, alto, lim);
const ponMira = (pr, m) => { pr.cabeza = { ...pr.cabeza, ...m.cabeza }; pr.ojos = { ...pr.ojos, ...m.ojos }; return pr; };
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
function parado(pos, t, cam, a, k, m, extra = {}, lim = 0.34) { const pr = BASE(pos.x, pos.z, 0, t); pr.y = pos.y ?? 0; pr.giro = cheat(pos.x, pos.z, a.x, a.z, cam, k); ponMira(pr, mirarA(pr, m, lim)); return cara(pr, extra); }
const E_NEUTRA = { cejas: { alto: 0.15, ang: 0.1 }, boca: { sonrisa: 0.05, ancho: 0.95 } };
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
function alOido(per, cel, lado, sube = 0.16, z = 0.12, gira = 0.2) {
  per.raiz.updateMatrixWorld(true); cel.visible = true; cel.scale.setScalar(1.35); cel.position.copy(per.cabeza.localToWorld(V3(lado * 0.335, sube, z)));
  cel.quaternion.copy(per.cabeza.getWorldQuaternion(_q)); cel.rotateY(-lado * Math.PI * (0.5 - gira)); cel.rotateX(-0.25); cel.updateMatrixWorld(true); return aCuerpo(per, cel.localToWorld(V3(0, -0.045, -0.02)));
}
// ---- el mostrador: el vendedor (Nico o Nati) y Graciela, siempre en el mismo lugar ----
const vendedorEn = (pa) => (["P1", "P1s", "P1b", "P2c", "Q2", "Q2n"].includes(pa) ? "nico" : ["P2", "P2s", "P2b", "Q1", "Q1b"].includes(pa) ? "nati" : null);
const VISTA = V3(0, 1.0, 0.1);                                             // el atril
function poseVendedor(t, pa) {
  const nat = vendedorEn(pa) === "nati";
  if (pa === "P1s" || pa === "P2s") {   // se apartó: de frente a cámara, de espaldas a Graciela, bajito
    const pr = parado(VEN_T, t, CAM_T, AC(CAM_T), 0, VC(CAM_T), E_ALARMA), h = pa === "P1s" ? T.n2 : T.a5, r = pa === "P1s" ? T.r3 : T.r6; pr.giro += 0.12; pr.inclina = 0.08; pr.cabeza = { giro: -0.12, asiente: 0.08, ladea: -0.06 };
    const v = eio(sg(t, h + 0.15, h + 0.4)) * (1 - eio(sg(t, h + 0.75, h + 1.0))); pr.ojos.x = lerp(-0.05, 0.75, v); if (t > r) { pr.boca.sonrisa = 0.05; pr.cejas = { alto: 0.35, ang: 0.3 }; }
    pr.manoD = [-0.2, 0.2, 0.28]; pr.codoD = [-1, -0.5, -0.2]; return SPKr(parpado(pr, t, r + 0.25), [h, nat ? "a5" : "n2", 0.8]);
  }
  const pr = parado(VEN, t, CAM_0, GRA, 0.74, W2(GRA, 1.38), E_AMABLE, 0.3); LADO(pr); pr.manoD = [-0.2, 0.26, 0.32]; pr.codoD = [-1, -0.5, -0.1];
  if (pa === "P1") { const v = eio(sg(t, T.g1 + CORTE.g1 + 0.1, T.g1 + CORTE.g1 + 0.4)); cara(pr, { ojos: { abiertos: 1, feliz: 0.2 * (1 - v) }, cejas: { alto: lerp(0.35, 0.75, v), ang: 0.35 * v }, boca: { sonrisa: lerp(0.45, -0.25, v), ancho: lerp(1, 0.85, v) } }); return parpado(pr, t, 0.75); }
  if (pa === "P2") { const c = eio(sg(t, T.cae + 0.15, T.cae + 0.4)), v = eio(sg(t, T.g4 + 0.45, T.g4 + 0.75)); ponMira(pr, mirarMix(mirarA(pr, V3(0, 0.95, 0.5), 0.4), mirarA(pr, W2(GRA, 1.38), 0.34), c)); cara(pr, { ojos: { abiertos: 1, feliz: 0.2 * (1 - v) }, cejas: { alto: lerp(0.35, 0.75, v), ang: 0.35 * v }, boca: { sonrisa: lerp(0.5, -0.25, v), ancho: lerp(1, 0.85, v) } }); return pr; }
  if (pa === "P1b" || pa === "P2b") { const c = pa === "P1b" ? T.baja1 : T.baja2, u = eio(sg(t, c + 0.2, c + 0.45)); ponMira(pr, mirarMix(mirarA(pr, VISTA, 0.4), mirarA(pr, W2(GRA, 1.38), 0.34), u)); pr.cabeza.asiente *= 0.5; return cara(pr, u > 0.5 ? E_CONTENTO : E_NEUTRA); }
  if (pa === "P2c") { pr.giro = cheat(VEN.x, VEN.z, GRA.x, GRA.z, CAM_0, 0.6); cara(pr, E_TRIUNFO); return pr; }
  if (pa === "Q1") {   // llega, deja la carpeta y mira el celular ANTES de abrir la boca
    const e = eo(sg(t, T.q1 - 0.12, T.q1 + 0.34)); pr.x = lerp(-0.95, VEN.x, e); pr.paso = 1 - e; const v = eio(sg(t, T.q1 + 0.26, T.q1 + 0.5)); pr.giro = lerp(pr.giro, 0.42, v); pr.cabeza = { giro: lerp(0.2, 0.0, v), asiente: 0.3 * v, ladea: 0.03 }; pr.ojos = { ...pr.ojos, x: 0, y: -0.6 * v }; pr.manoD = lerpV([-0.25, 0.1, 0.2], [-0.08, 0.52, 0.36], v); pr.codoD = [-1, -0.6, 0]; pr.cel = v; return pr;
  }
  if (pa === "Q1b") { const v = eio(sg(t, fin1b - 0.42, fin1b)); cara(pr, E_CONTENTO); pr.manoD = lerpV(pr.manoD, [-0.3, 0.52, 0.4], eio(sg(t, T.a15 + CORTE.a15 - 0.1, T.a15 + CORTE.a15 + 0.15))); pr.codoD = [-1, -0.6, 0]; pr.palma = 1; pr.x = lerp(VEN.x, VEN.x - 0.12, v); pr.giro = lerp(pr.giro, 0.1, v); return SPKr(pr, [T.a15, "a15", 0.8]); }
  if (pa === "Q2") { cara(pr, E_AMABLE); return parpado(pr, t, T.g1a + 0.55); }
  if (pa === "Q2n") { const q = parado(VEN, t, CAM_QN, GRA, 0.8, W2(GRA, 1.38), E_CONTENTO, 0.3); LADO(q); q.cejas = { alto: 0.35, ang: 0, asim: 0.3 }; return SPKr(q, [T.n10b, "n10", 0.8]); }
  return pr;
}
const fin1b = T.q2;
function poseGraciela(t, pa) {
  if (pa === "Q5s") { const pr = parado({ x: 0.72, z: -0.35 }, t, CAM_G, AC(CAM_G), 0, VC(CAM_G), E_AMABLE); pr.giro -= 0.1; const v = eio(sg(t, T.g20 - 0.3, T.g20)); cara(pr, { ojos: { abiertos: lerp(0.95, 0.88, v), feliz: lerp(0.2, 0.55, v) }, cejas: { alto: lerp(0.5, 0.75, v), ang: 0, asim: 0.5 * v }, boca: { sonrisa: lerp(0.3, 0.95, v), ancho: lerp(1, 1.15, v) } }); pr.cabeza = { giro: 0.08, asiente: 0.02, ladea: lerp(0.02, 0.14, v) }; pr.manoD = lerpV([-0.24, 0.1, 0.2], [-0.42, 0.46, 0.3], v); pr.codoD = [-0.7, -1, 0]; pr.palma = v; return SPKr(pr, [T.g20, "g20", 0.9]); }
  if (pa === "P1s" || pa === "P2s") { const pr = parado(GRA, t, CAM_T, AC(CAM_T), 0.2, V3(0, 1.0, -0.4), E_AMABLE); pr.manoI = [0.2, 0.28, 0.3]; pr.manoD = [-0.2, 0.28, 0.3]; pr.codoI = [1, -0.5, 0]; pr.codoD = [-1, -0.5, 0]; return pr; }   // espera, ordena el mostrador
  const pr = parado(GRA, t, CAM_0, VEN, 0.74, W2(VEN, 1.4), E_AMABLE, 0.3); LADO(pr); pr.manoI = [0.24, 0.3, 0.3]; pr.codoI = [1, -0.5, 0];
  if (pa === "P1" || pa === "Q2") { const h = pa === "P1" ? T.g1 : T.g1a, k = pa === "P1" ? "g1" : "g1a"; pr.manoI = lerpV([0.32, 0.46, 0.36], [0.24, 0.32, 0.32], eio(sg(t, h + 0.8, h + 1.1))); pr.palma = 1 - sg(t, h + 0.85, h + 0.95); if (pa === "P1") { const v = eio(sg(t, h + CORTE.g1 - 0.1, h + CORTE.g1 + 0.15)); pr.cejas = { alto: 0.4 + 0.35 * v, ang: 0.05 }; pr.cabeza.ladea = 0.1 * v; } return SPKr(pr, [h, k, 0.9]); }
  if (pa === "P2") { const v = eio(sg(t, T.g4 - 0.2, T.g4)); ponMira(pr, mirarMix(mirarA(pr, V3(0, 0.95, 0.5), 0.4), mirarA(pr, W2(VEN, 1.4), 0.34), v)); pr.manoI = lerpV([0.24, 0.3, 0.3], [0.32, 0.46, 0.36], v); pr.palma = v; return SPKr(pr, [T.g4, "g4", 0.9]); }
  if (pa === "P1b" || pa === "P2b") { const c = pa === "P1b" ? T.baja1 : T.baja2, u = eio(sg(t, c + 0.1, c + 0.35)); ponMira(pr, mirarA(pr, VISTA, 0.3)); pr.cabeza.asiente *= 0.4; return cara(pr, { ojos: { abiertos: 1, feliz: 0.35 * u }, cejas: { alto: 0.4 + 0.5 * u, ang: 0 }, boca: { sonrisa: 0.4 + 0.5 * u, abierta: 0.25 * u * (1 - sg(t, c + 0.5, c + 0.7)), ancho: 1.05 } }); }
  if (pa === "P2c") { pr.giro = cheat(GRA.x, GRA.z, VEN.x, VEN.z, CAM_0, 0.6); return cara(pr, E_TRIUNFO); }
  if (pa === "Q1b") return cara(pr, E_CONTENTO);
  if (pa === "Q2n") { const q = parado({ x: 1.05, z: GRA.z }, t, CAM_QN, VEN, 0.4, W2(VEN, 1.4), E_CONTENTO); const v = Math.max(0, Math.sin((t - T.n10b - 0.35) * 9)) * sg(t, T.n10b + 0.35, T.n10b + 0.4); q.cabeza.asiente = 0.16 * v; return LADO(q); }
  return pr;
}
// ---- la oficina ----
function poseRuben(t, pa) {
  const sent = (cam, extra) => { const pr = parado(RUB, t, cam, AC(cam), 0, VC(cam), extra); pr.sentado = 1; pr.manoI = [0.2, 0.34, 0.36]; pr.codoI = [1, -0.6, -0.2]; pr.manoD = [-0.26, 0.24, 0.36]; pr.codoD = [-1, -0.6, -0.1]; return pr; };
  if (pa === "P1s" || pa === "P2s") {   // al teléfono; en la segunda, picado, se inclina hacia adelante
    const dos = pa === "P2s", pr = sent(CAM_R, dos ? E_PICADO : E_SECO), h = dos ? T.r6 : T.r3; pr.giro -= 0.1; pr.cabeza = { giro: -0.05, asiente: 0.02, ladea: -0.05 };
    if (dos) { const v = eio(sg(t, h - 0.15, h + 0.2)); pr.inclina = 0.03 + 0.12 * v; pr.cejas = { alto: 0.1, ang: lerp(-0.1, -0.6, v), asim: 0.5 * v }; pr.boca.sonrisa = lerp(-0.1, 0.55, v); } else if (t < h) { pr.ojos.x = -0.2; }
    pr.mate = 1; return SPKr(parpado(pr, t, h - 0.35), [h, dos ? "r6" : "r3", 0.75]);
  }
  if (["P3", "Q3"].includes(pa)) {
    const q = pa === "Q3", pr = sent(CAM_O, q ? E_AMABLE : E_SECO), c = mirarA(pr, VC(CAM_O), 0.3); pr.mate = 1;
    if (!q) { const N = { cabeza: { giro: -0.5, asiente: 0.0, ladea: 0 }, ojos: { x: -0.6, y: 0.1 } }, A = { cabeza: { giro: 0.5, asiente: 0.0, ladea: 0 }, ojos: { x: 0.6, y: 0.1 } }; const u = eio(sg(t, T.p3 + 0.1, T.p3 + 0.35)), v = eio(sg(t, T.a8 - 0.1, T.a8 + 0.2)), w = eio(sg(t, T.a8 + LEN.a8 - 0.45, T.a8 + LEN.a8 - 0.2)); ponMira(pr, mirarMix(mirarMix(mirarMix(c, N, u), A, v), c, w)); if (u > 0.5 && v < 0.5) cara(pr, { ojos: { x: pr.ojos.x, abiertos: 0.95, feliz: 0.25 }, cejas: { alto: 0.4, ang: 0 }, boca: { sonrisa: 0.5, ancho: 1.05 } }); if (v > 0.5) cara(pr, { ojos: { x: pr.ojos.x, abiertos: w > 0.5 ? 1 : 0.85, feliz: 0 }, cejas: { alto: 0.35 + 0.35 * w, ang: 0.15 }, boca: { sonrisa: -0.2, ancho: 0.85 } }); }
    else { const A = { cabeza: { giro: 0.5, asiente: 0, ladea: 0 }, ojos: { x: 0.6, y: 0.1 } }, u = eio(sg(t, T.q3 + 0.1, T.q3 + 0.35)), w = eio(sg(t, T.a16 + LEN.a16 - 0.4, T.a16 + LEN.a16 - 0.1)); ponMira(pr, mirarMix(mirarMix(c, A, u), c, w)); if (w > 0.4) cara(pr, E_HELADO); }
    return pr;
  }
  if (pa === "P3r" || pa === "Q3r") { const h = pa === "P3r" ? T.r9 : T.r9b, pr = sent(CAM_P, E_HELADO), v = eio(sg(t, h + 0.3, h + 0.5)); pr.respira = 0.3; pr.mate = 2; pr.manoI = MATE_ALTO; pr.cabeza = { giro: 0, asiente: 0.03, ladea: 0.05 * v }; pr.cejas = { alto: 0.35 + 0.3 * v, ang: 0.1, asim: 0.5 }; pr.ojos.abiertos = 0.72 + 0.28 * v; return SPKr(pr, [h, "r9", 0.65]); }
  if (pa === "P4") { const pr = sent(CAM_P, E_HELADO), v = eio(sg(t, T.r11 + CORTE.r11 - 0.05, T.r11 + CORTE.r11 + 0.2)); pr.respira = 0.2; pr.mate = 2; pr.manoI = MATE_ALTO; pr.cabeza = { giro: 0, asiente: 0.04 + 0.05 * v, ladea: 0 }; pr.cejas = { alto: lerp(0.45, 0.25, v), ang: lerp(0.3, 0.7, v) }; pr.ojos.abiertos = lerp(0.95, 0.62, v); pr.boca = { sonrisa: -0.45, abierta: 0, ancho: 0.88 }; return SPKr(parpado(pr, t, T.r11 + CORTE.r11 - 0.12), [T.r11, "r11", 0.6]); }
  if (pa === "P5" || pa === "Q5") {
    const q = pa === "Q5", h = q ? T.g12b : T.g12, pr = sent(CAM_E, q ? E_AMABLE : E_CULPA); ponMira(pr, mirarA(pr, CEL_POS(), 0.5, 1.2)); pr.cabeza.asiente = 0.16; pr.ojos.y = -0.45;
    if (!q) { const v = eio(sg(t, h + LEN.g12 - 0.3, h + LEN.g12 - 0.1)); pr.cabeza.asiente = lerp(0.16, 0.0, v); pr.ojos = { ...pr.ojos, y: lerp(-0.45, 0, v), abiertos: lerp(1, 0.55, v) }; pr.boca.sonrisa = -0.45; } return pr;
  }
  if (pa === "Q4") { const pr = sent(CAM_R4, E_CONTENTO), v = eio(sg(t, T.r17 - 0.12, T.r17 + 0.1)); pr.cabeza = { giro: 0.02, asiente: -0.05, ladea: 0.04 }; pr.ojos = { ...pr.ojos, x: 0, y: lerp(0.5, 0, v), feliz: 0.3 }; pr.boca.sonrisa = 0.6; pr.mate = 1; return SPKr(pr, [T.r17, "r17", 0.75]); }
  if (pa === "Q5s") { const pr = sent(CAM_R4, E_AMABLE), v = eio(sg(t, T.g20 - 0.32, T.g20 - 0.12)), w = eio(sg(t, T.g20 + LEN.g20 - 0.25, T.g20 + LEN.g20)); cara(pr, { ojos: { abiertos: lerp(0.9, 1, v), feliz: 0.2 * (1 - v) + 0.4 * w }, cejas: { alto: 0.3 + 0.35 * v, ang: 0, asim: 0.4 * v }, boca: { sonrisa: lerp(0.4, 0.05, v) + 0.7 * w, ancho: 1 } }); pr.cabeza = { giro: 0, asiente: 0.05, ladea: 0.02 }; pr.ojos.y = -0.25; return SPKr(pr, [T.r19, "r19", 0.75]); }
  if (pa === "C") { const pr = sent(CAM_C, { ojos: { feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.65, ancho: 1.06 } }); pr.mate = 1; return SPKr(parpado(pr, t, T.r21 + 1.3), [T.r21, "r21", 0.65]); }
  return null;
}
const MATE_ALTO = [0.24, 0.42, 0.38];
// Nico y Nati en la oficina; pos = dónde, dos = el plano de los dos
function poseOficina(t, pa, quien) {
  const nic = quien === "nico", pos = nic ? NIC_O : NAT_O, s = nic ? 1 : -1; let pr;
  if (pa === "P3m" || pa === "P3n" || pa === "Q3n") {
    const yo = nic ? NIC_D : NAT_D, otro = nic ? NAT_D : NIC_D, q = pa === "Q3n"; pr = parado(yo, t, CAM_D, otro, 0.82, W2(otro), E_CULPA, 0.36);
    const O = mirarA(pr, W2(otro), 0.36), K = mirarA(pr, V3(otro.x, 0.95, otro.z + 0.3), 0.4), CC = mirarA(pr, V3(OX, 1.1, 0.4), 0.4), PR = { cabeza: { giro: O.cabeza.giro * 0.35, asiente: 0.42, ladea: 0 }, ojos: { x: 0.1 * s, y: -0.8 } };
    if (pa === "P3m") { const v = eio(sg(t, T.p3m + 0.24, T.p3m + 0.42)); ponMira(pr, mirarMix(O, K, v)); cara(pr, { ojos: { ...pr.ojos, abiertos: 1 }, cejas: { alto: 0.6, ang: 0.15, asim: 0.2 }, boca: { sonrisa: -0.05, ancho: 0.8 } }); }
    else if (pa === "P3n") { const v = eio(sg(t, T.n10 - 0.24, T.n10 - 0.04)); ponMira(pr, mirarMix(PR, CC, nic ? v : 0.35 * v)); cara(pr, { ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.5, ang: 0.7 }, boca: { sonrisa: -0.3, ancho: 0.72 } }); SPKr(pr, [T.n10, nic ? "n10" : "", 0.6]); }
    else { const v = eio(sg(t, T.a18 - 0.24, T.a18 - 0.04)); ponMira(pr, mirarMix(O, CC, v)); cara(pr, v < 0.5 ? { ojos: { ...pr.ojos, abiertos: 1 }, cejas: { alto: 0.65, ang: 0.2 }, boca: { sonrisa: -0.05, ancho: 0.8 } } : { ...E_CONTENTO, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.35 } }); if (!nic) SPKr(pr, [T.a18, "a18", 0.75]); }
  } else if (pa === "P3" || pa === "Q3") {
    const primero = pa === "P3" ? nic : !nic, t0 = pa === "P3" ? (nic ? T.p3 - 0.42 : T.entraN) : nic ? -9 : T.q3 - 0.3, d = primero ? 0.75 : 0.95, u = sg(t, t0, t0 + d); if (t < t0) return null;
    const e = 1 - Math.pow(1 - u, 1.6); pr = parado(pos, t, CAM_O, RUB, 0.72, V3(RUB.x, 1.2, RUB.z), primero ? E_TRIUNFO : pa === "P3" ? E_PENA : E_CONTENTO);
    if (u < 1) { const via = nic ? { x: OX + 0.45, z: -1.75 } : { x: OX + 0.85, z: -1.9 }, a = 1 - e; pr.x = a * a * EN_PTA.x + 2 * a * e * via.x + e * e * pos.x; pr.z = a * a * EN_PTA.z + 2 * a * e * via.z + e * e * pos.z; pr.paso = 1 - sg(u, 0.75, 1); pr.pasoVel = 11; pr.giro = lerp(nic ? -0.7 : -0.1, pr.giro, sg(u, 0.5, 1)); }
    if (primero) { const sal = Math.abs(Math.sin((t - t0) * 8.5)) * (1 - sg(t, t0 + 1.1, t0 + 1.6)); pr.y = 0.05 * sal * sg(u, 0.6, 1); const w = Math.sin(t * 10) * 0.03; if (nic) { pr.manoI = [0.3, 0.84 + w, 0.2]; pr.codoI = [1, -0.5, 0]; pr.papel = 1; } else { pr.manoI = [0.27, 0.5 + 1.6 * w, 0.4]; pr.codoI = [1, -0.7, 0]; } SPKr(pr, nic ? [T.n7, "n7", 0.9] : [T.a16, "a16", 0.9]);
      if (pa === "P3") { const v = eio(sg(t, T.a8 + 0.1, T.a8 + 0.4)), z = eio(sg(t, T.a8 + LEN.a8 - 0.5, T.a8 + LEN.a8 - 0.2)); if (v > 0) { ponMira(pr, mirarMix(mirarA(pr, V3(RUB.x, 1.2, RUB.z)), mirarA(pr, W2(NAT_O), 0.55), v)); cara(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0.3 * (1 - v) }, cejas: { alto: 0.7, ang: 0.3 * z }, boca: { sonrisa: lerp(0.9, -0.1, Math.max(v * 0.4, z)), ancho: lerp(1.1, 0.85, z) } }); pr.manoI = lerpV(pr.manoI, [0.34, 0.42, 0.3], z); } }
    } else if (pa === "P3") { pr.cabeza.asiente += 0.12; pr.inclina = 0.08; pr.ojos.y = -0.1; SPKr(pr, [T.a8, "a8", 0.8]); }
    else { const w = eio(sg(t, T.a16 + 0.2, T.a16 + 0.5)); ponMira(pr, mirarMix(mirarA(pr, V3(RUB.x, 1.2, RUB.z)), mirarA(pr, W2(NAT_O), 0.5), w)); }
  } else {
    const cam = { P3r: CAM_P, Q3r: CAM_P, P4: CAM_P, P5: CAM_E, Q5: CAM_E, Q4: CAM_R4, Q5s: CAM_R4, C: CAM_C }[pa]; if (!cam) return null;
    const pr2 = pa === "C" ? { x: OX + (nic ? -0.6 : 0.6), z: -1.25 } : pos; pr = parado(pr2, t, cam, AC(cam), 0.25, VC(cam), E_CULPA);
    if (["P3r", "P4"].includes(pa)) { pr.cabeza = { giro: 0.3 * s, asiente: 0.25, ladea: 0 }; pr.ojos = { ...pr.ojos, x: 0.2 * s, y: -0.6 }; }
    if (pa === "Q3r") { ponMira(pr, mirarA(pr, W2(nic ? NAT_O : NIC_O), 0.6)); pr.cejas = { alto: 0.7, ang: 0.2 }; }
    if (pa === "P5" || pa === "Q5") { ponMira(pr, mirarA(pr, CEL_POS(), 0.5, 1.4)); pr.cabeza.asiente = 0.2; pr.ojos.y = -0.55; pr.inclina = 0.08; if (pa === "Q5") cara(pr, { ...E_CONTENTO, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.25 } }); }
    if (["Q4", "Q5s", "C"].includes(pa)) { cara(pr, E_CONTENTO); if (pa === "Q4") pr.ojos.y = 0.4; }
  }
  // la carpeta contra el pecho: los dos igual (las manos, en los bordes de abajo)
  const aprieta = !nic && pa === "P3" ? 0.05 : 0; pr.carpeta = [0.0, 0.21 + aprieta + (LIMPIO ? 0.12 : 0), 0.33];   // (portada: más arriba, que no la pise el título)
  const hm = "D", hs = -1; pr["mano" + hm] = [hs * 0.22, 0.09 + aprieta + (LIMPIO ? 0.12 : 0), 0.33]; pr["codo" + hm] = [hs, -0.4, -0.3];
  if (!pr.papel && !(pa === "Q3" && !nic)) { const o = "I"; pr["mano" + o] = [-hs * 0.22, 0.09 + aprieta + (LIMPIO ? 0.12 : 0), 0.33]; pr["codo" + o] = [-hs, -0.4, -0.3]; }
  if (pa === "P3" && nic) { const z = eio(sg(t, T.a8 + LEN.a8 - 0.5, T.a8 + LEN.a8 - 0.2)); if (z > 0) pr.papel = 1; }
  return pr;
}
