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
// entre dos cuadros clave, con aceleración y sin pasarse (para el push-in que se queda quieto)
function lineal(CAM, t) { let i = 0; while (i + 1 < CAM.length - 1 && CAM[i + 1][0] <= t) i++; const a = CAM[i], b = CAM[i + 1]; return lerpV(a.slice(1), b.slice(1), eio(sg(t, a[0], b[0]))); }
function ponerCam(v, t, quieta = false) {
  const mano = quieta ? 0 : Math.sin(t * 0.9) * 0.003;
  camera.up.set(0, 1, 0);
  camera.position.set(v[0] + mano, v[1] + (quieta ? 0 : Math.sin(t * 0.67) * 0.002), v[2]);
  camera.fov = v[6]; camera.updateProjectionMatrix();
  camera.lookAt(_m.set(v[3], v[4], v[5]));
}
function camPantalla(obj, centroLocal, normalLocal, alto, llena, fov, t, extra = 0) {
  obj.updateMatrixWorld(true);
  const c = obj.localToWorld(centroLocal.clone()), n = normalLocal.clone().transformDirection(obj.matrixWorld);
  const d = alto / llena / (2 * Math.tan((fov * D2R) / 2)) + extra;
  const p = c.clone().add(n.multiplyScalar(d));
  ponerCam([p.x, p.y, p.z, c.x, c.y, c.z, fov], t, true);
  camera.up.copy(V3(0, 1, 0).transformDirection(obj.matrixWorld)); camera.lookAt(c);
  return { c, p, d };
}
const push = (c, k, dfov = 1) => [lerp(c[0], c[3], k), lerp(c[1], c[4], k), lerp(c[2], c[5], k), c[3], c[4], c[5], c[6] - dfov];   // acerca la cámara una fracción k hacia el punto que mira
// =====================================================================================================
// LOS PERSONAJES (Adriana, Lucas y Marcelo: los de la serie contable; Brian y Rodrigo, los dos de la panadería)
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...DEFECTO, mejillasBajas: true, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [], cuelloBotones: false, mangas: "largas", ...cfg });
const adriana = mkP({ nombre: "Adriana", piel: PIEL.clara, pelo: 0x5a4a40, peinado: "melena", lentes: MARCA.navy3, lentesFinos: true, cejasColor: 0x4a3c34, cejaFina: true, pestanas: 0x1a1414, cuelloFino: true, camisa: 0xf7f7f2, cuello: 0xf7f7f2,
  campera: { color: MARCA.navy3, cuello: MARCA.navy3, cierre: MARCA.navy2, abierta: true }, pantalon: MARCA.navy, zapatos: MARCA.navy2, aros: MARCA.cr, labiosPegados: true, labios: 0xa8585a, mejillas: 0xe39282, panza: 1.0, nariz: 0.05, alto: 0.97, sinPatillas: true, sinPestanasTrazos: true, frenteLibre: 0.4 });
const lucas = mkP({ nombre: "Lucas", piel: PIEL.trigueña, pelo: PELO.negro, peinado: "corto", cortoMechas: true, cejasColor: 0x1e1a18, lentes: MARCA.navy2, lentesFinos: true, sinPatillas: true, camisa: 0xf7f7f2, cuello: 0xf7f7f2, pantalon: MARCA.cr2, zapatos: MARCA.navy,
  campera: { color: 0x5b78a6, cuello: 0x5b78a6, cierre: MARCA.navy2, abierta: true }, panza: 0.95, nariz: 0.054, mejillas: 0xb8644e, alto: 1.02 });
const marcelo = mkP({ nombre: "Marcelo", piel: PIEL.media, pelo: 0x55524f, peinado: "texturado", texturaAlto: 0.3, barba: 0x4a4644, barbaLarga: 0.3, barbaOpacidad: 0.7, barbaBigote: true, cejasColor: 0x3a3634, cejaGruesa: true,
  camisa: MARCA.cr2, cuello: MARCA.cr, campera: { color: 0x2f5a1c, cuello: 0x2f5a1c, cierre: MARCA.navy3, abierta: true }, pantalon: 0x3a3f4a, zapatos: 0x3b2a20, panza: 1.1, nariz: 0.06, mejillas: 0xd98a78, alto: 1.0 });
marcelo.raiz.traverse((o) => { if (o.isMesh) [].concat(o.material).forEach((m) => { if (m.color && m.color.getHex() === 0x55524f && !m.userData.fijo) { m.userData.fijo = true; m.color.setHex(0x33312f); m.emissive = new THREE.Color(0x55524f); m.emissiveIntensity = 0.5; } }); });   // el mismo gris en todos los planos (contable-honorarios)
const brian = mkP({ nombre: "Brian", piel: PIEL.morena, pelo: PELO.negro, peinado: "costados", cejasColor: 0x1e1a18, boina: 0xe6dfc8, camisa: MARCA.navy3, cuello: MARCA.navy3, delantal: MARCA.cr, delantalBorde: MARCA.g, pantalon: 0x3a3f4a, zapatos: 0x2a2220, panza: 1.0, nariz: 0.055, mejillas: 0xb8644e, alto: 1.03 });
const rodrigo = mkP({ nombre: "Rodrigo", piel: PIEL.clara, pelo: 0x7a4e2e, peinado: "texturado", texturaAlto: 1.0, cejasColor: 0x5a3b28, camisa: 0x5b78a6, cuello: 0x5b78a6, campera: { color: MARCA.cr2, cuello: MARCA.cr2, cierre: MARCA.navy2, abierta: true }, pantalon: MARCA.navy2, zapatos: 0x3b2a20, panza: 0.92, nariz: 0.052, mejillas: 0xe8968a, alto: 1.02 });
const TODOS = [adriana, lucas, marcelo, brian, rodrigo];
for (const p of TODOS) { scene.add(p.raiz); if (p.ponerCampera && p.campera) p.ponerCampera(true); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// (taller-ya-que-estas r1) el cuello y el ruedo de la campera se cruzaban con la camisa
for (const p of TODOS) if (p.campera) {
  const c = p.campera; c.children[1].scale.multiply(V3(1.1, 0.8, 1.16)); c.children[1].position.y = 0.492; c.children[2].scale.multiplyScalar(1.045); c.children[2].position.y = -0.03;
  p.cuerpo.children.forEach((o) => { if (o.isMesh && o.geometry.type === "TorusGeometry" && Math.abs(o.position.y - 0.5) < 0.01) { o.scale.multiplyScalar(0.86); o.position.y = 0.515; } });
}
brian.cuerpo.children.forEach((o) => { if (o.isMesh && Math.abs(o.position.y - 0.42) < 1e-6 && Math.abs(o.position.z - 0.155) < 1e-6) { o.visible = false; } });   // el peto del delantal: el torso lo atravesaba
{ // (r2) el peto de Brian: curvo, unido a la falda del delantal, con las tiras al cuello
  const dm = mat(MARCA.cr, 0.72, { side: THREE.DoubleSide }), p = mesh(new THREE.CylinderGeometry(0.182, 0.243, 0.17, 24, 1, true, -0.52, 1.04), dm, 0, 0.42, 0.008); p.scale.z = 0.9; brian.cuerpo.add(p);
  for (const s of [-1, 1]) brian.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(s * 0.08, 0.49, 0.155), V3(s * 0.098, 0.525, 0.1), V3(s * 0.1, 0.53, 0.02)]), 12, 0.011, 8), mat(MARCA.g, 0.6)));
}
for (const b of adriana.brazos) b.puno.material = mat(0xf7f7f2, 0.6);   // (r2) el puño de la camisa: la manga navy se perdía contra el saco
rodrigo.campera.children[2].visible = adriana.campera.children[2].visible = false;   // el ruedo quedaba como un pedazo suelto en la cadera
{ // (r1) la nuca de Lucas: el pelo baja por atrás (de espaldas era un casquete)
  const R = 0.3, m = new THREE.Mesh(new THREE.SphereGeometry(R * 1.035, 36, 20, Math.PI + 0.25, Math.PI - 0.5, Math.PI * 0.35, Math.PI * 0.36), mat(PELO.negro, 0.75, { side: THREE.DoubleSide })); m.position.set(0, R * 0.92, -0.004); m.castShadow = true; lucas.cabeza.add(m);
}
const PALMAS = {}; for (const [k, per] of [["a", adriana], ["m", marcelo]]) { PALMAS[k + "D"] = crearManoAbierta(per.cfg.piel); PALMAS[k + "I"] = crearManoAbierta(per.cfg.piel, true); scene.add(PALMAS[k + "D"], PALMAS[k + "I"]); }
// ---- la cara de Marcelo para la burbuja de audio ----
let AVATAR_M;
{
  const rt = new THREE.WebGLRenderTarget(256, 256); rt.texture.colorSpace = THREE.SRGBColorSpace; const esc = new THREE.Scene(); esc.background = new THREE.Color(0xefeee5);
  esc.add(new THREE.HemisphereLight(0xffffff, 0x8a8a8a, 2.2)); const dl = new THREE.DirectionalLight(0xffffff, 1.6); dl.position.set(1, 2, 3); esc.add(dl); const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 20);
  esc.add(marcelo.raiz); marcelo.poner({ x: 0, y: 0, z: 0, giro: 0, ...CARA.sonrisa, ...BRAZOS.costado, t: 0 }); marcelo.raiz.updateMatrixWorld(true);
  const c = marcelo.cabeza.localToWorld(V3(0, 0.25, 0)); cam.position.set(c.x + 0.12, c.y + 0.04, c.z + 1.6); cam.lookAt(c.x, c.y - 0.03, c.z);
  renderer.setRenderTarget(rt); renderer.render(esc, cam); renderer.setRenderTarget(null); const px = new Uint8Array(256 * 256 * 4); renderer.readRenderTargetPixels(rt, 0, 0, 256, 256, px);
  AVATAR_M = document.createElement("canvas"); AVATAR_M.width = AVATAR_M.height = 256; const x = AVATAR_M.getContext("2d"), id = x.createImageData(256, 256); for (let y = 0; y < 256; y++) id.data.set(px.subarray((255 - y) * 1024, (256 - y) * 1024), y * 1024); x.putImageData(id, 0, 0); scene.add(marcelo.raiz); rt.dispose();
}
function avatarCirc(x, cx, cy, r) { x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.closePath(); x.clip(); x.drawImage(AVATAR_M, cx - r, cy - r, 2 * r, 2 * r); x.restore(); x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke(); }
// ================= DÓNDE ESTÁ CADA UNO =================
const ADR = { x: -0.26, y: -0.06, z: 0.36 }, CEL_E = { x: 0.13, z: 1.2 };                     // Adriana sentada · su celular en el escritorio
const LUC_P = { x: 0.56, z: -0.9 }, LUC_1 = { x: 0.52, z: -0.42 };                              // Lucas en la puerta · Lucas esperando atrás (P1, Q2)
const MAR = { x: PX - 0.4, y: 0.14, z: 0.14 };                                                // Marcelo detrás del mostrador, sobre la tarima
const ADR_P = { x: PX + 0.66, z: 0.66 }, BRI = { x: PX + 0.63, z: 0.62 };                      // de este lado, en la punta del mostrador
const ROD = { x: PX + 0.3, z: 2.95 };
// ================= POSES =================
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); return p; };
const mirarA = (pr, m, lim = 0.5, alto = 1.3) => mirar(pr.x, pr.z, pr.giro, m, alto + (pr.y ?? 0), lim);
const poneM = (pr, m) => { pr.cabeza = { ...m.cabeza }; pr.ojos = { ...pr.ojos, ...m.ojos }; return pr; };
const mezM = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: lerp(a.cabeza.ladea ?? 0, b.cabeza.ladea ?? 0, u) }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const M_ = (g, a = 0, ox = g * 0.6, oy = -a * 0.8, ladea = 0.02) => ({ cabeza: { giro: g, asiente: a, ladea }, ojos: { x: ox, y: oy } });
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
const E_NEUTRA = { cejas: { alto: 0.15, ang: 0.1 }, boca: { sonrisa: 0.08, ancho: 0.95 } };
const E_CONTENTO = { ojos: { abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.45, ang: 0.05 }, boca: { sonrisa: 0.75, ancho: 1.08 } };
const E_AMABLE = { ojos: { abiertos: 1, feliz: 0.25 }, cejas: { alto: 0.3, ang: 0.05 }, boca: { sonrisa: 0.5, ancho: 1.02 } };
const E_CANSADO = { ojos: { abiertos: 0.6, feliz: 0, tension: 0.3 }, cejas: { alto: 0.2, ang: 0.5 }, boca: { sonrisa: -0.3, ancho: 0.92 } };
const E_INCREDULA = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.7, ang: -0.1 }, boca: { sonrisa: -0.3, ancho: 0.95 } };
const TECLEA = (pr, t) => { pr.manoI = [0.12, 0.27 + Math.max(0, Math.sin(t * 31)) * 0.02, 0.44]; pr.manoD = [-0.14, 0.27 + Math.max(0, Math.sin(t * 27 + 1)) * 0.02, 0.44]; pr.codoI = [1, -0.6, -0.2]; pr.codoD = [-1, -0.6, -0.2]; };
const ESTUDIO_P = ["P2", "P3", "Q3"];

function poseAdriana(t, pa) {
  const sent = (giro = 0.05) => { const pr = BASE(ADR.x, ADR.z, giro, t); pr.y = ADR.y; pr.sentado = 1; pr.inclina = 0.05; pr.manoI = [0.2, 0.28, 0.42]; pr.codoI = [1, -0.6, -0.2]; pr.manoD = [-0.2, 0.28, 0.42]; pr.codoD = [-1, -0.6, -0.2]; return pr; };
  if (pa === "P1") {
    const pr = cara(sent(0.08), E_AMABLE); pr.manoD = [-0.25, 0.42, 0.45]; pr.codoD = [-1, -0.7, 0]; poneM(pr, M_(-0.16, 0.05, -0.3, -0.25, -0.03)); pr.cabeza.asiente += 0.03 * Math.sin(t * 5);
    { const v = eio(sg(t, T.a1 + 1.35, T.a1 + 1.7)); pr.ojos.x = lerp(-0.3, 0.05, v); pr.ojos.y = lerp(-0.25, 0.02, v); pr.cejas = { alto: lerp(0.3, 0.6, v), ang: 0.05 }; } return SPK(pr, [T.a1, "a1", 0.7]);
  }
  if (pa === "P2" || pa === "P3") {
    const vib = pa === "P2" ? T.vib2 : T.vib3, not = pa === "P2" ? T.nota2 : T.gira3, pr = cara(sent(0.0), E_NEUTRA); TECLEA(pr, t < vib ? t : 0);
    const v = eio(sg(t, vib + 0.12, vib + 0.34)); poneM(pr, mezM(M_(-0.1, 0.22), M_(0.42, 0.22, 0.4, -0.4), v));
    const w = eio(sg(t, not + 0.1, not + 0.4)); if (w > 0) { poneM(pr, mezM(M_(0.42, 0.22, 0.4, -0.4), M_(0.05, -0.02, 0, 0.05), w)); cara(pr, E_CANSADO); pr.ojos.abiertos = lerp(0.95, pa === "P2" ? 0.55 : 0.0, eio(sg(t, not + 0.2, not + 0.5))); }
    const h = eio(sg(t, not + 0.7, not + 1.05)); pr.manoI = lerpV(pr.manoI, [0.3, 0.42, 0.34], h); pr.codoI = lerpV(pr.codoI, [0.6, -1, 0], h); pr.pide = h; return pr;
  }
  if (pa === "Q2") { const pr = cara(sent(-0.05), E_AMABLE); TECLEA(pr, 0); const v = eio(sg(t, T.a12 + 0.02, T.a12 + 0.26)); poneM(pr, mezM(M_(-0.4, 0.12, -0.5, -0.2), M_(0.5, 0.0, 0.75, 0.08), v)); return SPK(pr, [T.a12, "a12", 0.7]); }
  if (pa === "Q3") {
    const pr = cara(sent(0.0), E_AMABLE); TECLEA(pr, t < T.vib4 ? t : 0); const v = eio(sg(t, T.vib4 + 0.12, T.vib4 + 0.34)); poneM(pr, mezM(M_(-0.1, 0.18), M_(0.42, 0.2, 0.4, -0.4), v)); const w = eio(sg(t, T.vuelve + 0.35, T.vuelve + 0.65)), f = eio(sg(t, T.biz + 0.35, T.biz + 0.65));
    if (w > 0) { cara(pr, f > 0.4 ? E_CONTENTO : { ojos: { abiertos: 0.85 }, cejas: { alto: 0.3, ang: 0.3 }, boca: { sonrisa: 0, ancho: 0.9 } }); if (f > 0.4) pr.ojos.feliz = 0.7; poneM(pr, mezM(M_(0.42, 0.2, 0.4, -0.4), M_(0.12, 0.0, 0.1, 0.05), f)); } return pr;
  }
  if (pa === "C") { const pr = cara(sent(0.12), E_AMABLE); pr.manoI = [0.14, 0.24, 0.4]; pr.manoD = [-0.14, 0.24, 0.4]; poneM(pr, M_(-0.02, -0.02, 0, 0.05, 0.03)); pr.cabeza.asiente += 0.02 * Math.sin((t - T.c) * 6); return SPK(pr, [T.a18, "a18", 0.65]); }
  const sola = pa === "P5x" || pa === "P5f", par = (giro) => { const pr = BASE(ADR_P.x + (sola ? 0.16 : 0), ADR_P.z, giro, t); pr.manoI = [0.12, 0.2, 0.3]; pr.codoI = [0.5, -1, 0]; pr.manoD = [-0.1, 0.2, 0.31]; pr.codoD = [-0.5, -1, 0]; return pr; };
  if (pa === "P5" || pa === "P5i") { const pr = cara(par(LIMPIO ? -0.3 : -0.5), E_AMABLE); const v = eio(sg(t, T.m5 + CORTE.m5, T.m5 + CORTE.m5 + 0.35)); poneM(pr, mezM(M_(-0.28, 0, -0.5, 0.1), M_(LIMPIO ? -0.35 : -0.28, LIMPIO ? 0 : 0.1, -0.7, LIMPIO ? 0 : -0.35), v)); pr.boca.sonrisa = lerp(0.5, 0, v); pr.cejas = { alto: lerp(0.3, 0.1, v), ang: 0 }; return pr; }
  if (pa === "P5x") { const pr = cara(par(-0.4), E_INCREDULA), g = eio(sg(t, T.a8 + CORTE.a8 - 0.15, T.a8 + CORTE.a8 + 0.1)); poneM(pr, M_(-0.12, -0.02, -0.4, 0.05)); pr.manoI = lerpV([0.28, 0.38, 0.36], [0.33, 0.46, 0.38], g); pr.manoD = lerpV([-0.28, 0.38, 0.36], [-0.31, 0.46, 0.38], g); pr.codoI = [1, -0.6, 0]; pr.codoD = [-1, -0.6, 0]; pr.palmas = 1; pr.inclina = 0.03 + 0.05 * g; return SPK(pr, [T.a8, "a8", 0.95]); }
  if (pa === "P5f") { const v = eio(sg(t, T.p5f + 0.05, T.p5f + 0.24)), pr = cara(par(lerp(-0.4, -0.15, v)), { ojos: { abiertos: 0.62, tension: 0.2 }, cejas: { alto: 0.1, ang: 0.3 }, boca: { sonrisa: -0.45, ancho: 0.85 } }); return poneM(pr, mezM(M_(-0.35, 0, -0.5, 0), M_(0.04, 0.02, 0.0, 0.05), v)); }
  if (pa === "Q4") { const pr = cara(par(-0.5), E_CONTENTO); return poneM(pr, M_(-0.32, 0, -0.5, 0.05)); }
  if (pa === "Q4n") { const pr = cara(par(-0.45), E_AMABLE), v = eio(sg(t, T.m17 + CORTE.m17 + 0.1, T.m17 + CORTE.m17 + 0.45)); pr.boca.sonrisa = lerp(0.3, 1, v); pr.boca.ancho = lerp(1, 1.15, v); pr.ojos.feliz = lerp(0.1, 0.75, v); pr.cejas = { alto: lerp(0.35, 0.8, v), ang: 0.05 }; poneM(pr, M_(-0.35, 0, -0.5, 0.08)); pr.cabeza.ladea = 0.08 * v; return pr; }
  return null;
}
function poseLucas(t, pa) {
  if (pa === "P1" || pa === "Q2") {
    const pr = BASE(LUC_1.x, LUC_1.z, -0.12, t); cara(pr, E_AMABLE); pr.manoD = [-0.25, 0.1, 0.3]; pr.manoI = [0.25, 0.1, 0.3]; pr.codoI = [1, -0.4, -0.2]; pr.codoD = [-1, -0.4, -0.2];
    if (pa === "P1") { poneM(pr, M_(-0.3, 0.1, -0.4, -0.25)); const v = eio(sg(t, T.a1 + 1.4, T.a1 + 1.7)); pr.cejas = { alto: 0.3 + 0.4 * v, ang: 0.1 }; pr.sobre = "limpio"; }
    else { const v = eio(sg(t, T.a12 + 0.15, T.a12 + 0.4)); poneM(pr, mezM(M_(0.1, 0.25), M_(-0.4, 0.05, -0.6, 0), v)); pr.manoI = [0.29, 0, 0.05]; pr.manoD = [-0.29, 0, 0.05]; pr.codoI = pr.codoD = null; const n = sg(t, T.a12 + LEN.a12 - 0.45, T.a12 + LEN.a12 - 0.05); pr.cabeza.asiente += 0.2 * Math.sin(Math.PI * n); if (v > 0) pr.cejas = { alto: 0.5, ang: 0.05 }; }
    return pr;
  }
  if (!ESTUDIO_P.includes(pa)) return null;
  const vib = pa === "P2" ? T.vib2 : pa === "P3" ? T.vib3 : T.vib4, vue = pa === "P2" ? T.nota2 + 0.35 : pa === "P3" ? T.gira3 - 0.1 : T.vuelve, fin_ = pa === "P2" ? T.p3 : T.p4;
  const f = eio(sg(t, vib + 0.05, vib + 0.3)), v = eio(sg(t, vue, vue + 0.5)), camina = pa === "Q3" ? sg(t, vue + 0.3, T.biz + 0.2) * 0.55 : sg(t, vue + 0.25, fin_ + 0.1);
  const pr = BASE(lerp(LUC_P.x, 0.64, camina), lerp(LUC_P.z, -0.45, camina), lerp(0.62, -0.4, v), t); cara(pr, E_CONTENTO); pr.paso = v * (camina < 1 ? 0.8 : 0); pr.pasoVel = 9;
  pr.sobre = pa === "P2" ? "final" : pa === "P3" ? "final2" : "limpio"; pr.manoD = [-0.25, 0.04, 0.34]; pr.codoD = [-1, -0.4, -0.2];
  const pica = 1 - eio(sg(t, vue - 0.02, vue + 0.22)); pr.manoI = lerpV([0.25, 0.04, 0.34], [0.4, 0.42, 0.1], pica); pr.codoI = [1, -0.5, -0.1]; pr.pica = pica;
  poneM(pr, mezM(M_(0.4, 0.05, 0.5, 0), M_(-0.6, 0.02, -0.7, -0.1), f)); if (v > 0) poneM(pr, mezM(M_(-0.6, 0.02, -0.7, -0.1), M_(-0.12, 0.08, -0.3, -0.2), v));
  if (f > 0.3) cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.7, ang: 0.3 }, boca: { sonrisa: -0.05, ancho: 0.8 } });
  if (v > 0.3) { cara(pr, E_CANSADO); pr.ojos.abiertos = pa === "Q3" ? 0 : pa === "P3" ? 0.35 : 0.55; }
  if (pa === "Q3" && t > T.biz) {
    const d = eio(sg(t, T.biz + 0.2, T.biz + 0.42)); if (d > 0.2) { cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.95, ang: 0.1 }, boca: { sonrisa: 0.5, ancho: 0.95 } }); poneM(pr, M_(0.1 * d, 0, 0, 0.05)); }
    const g = eio(sg(t, T.sale, T.sale + 0.4)), c = sg(t, T.sale + 0.18, T.sale + 0.72), e = sg(t, T.sale + 0.64, T.sale + 1.12); if (g > 0) { cara(pr, E_CONTENTO); pr.giro = lerp(lerp(-0.4, 2.85, g), 1.75, eio(sg(t, T.sale + 0.5, T.sale + 0.72))); pr.x = lerp(lerp(pr.x, 0.74, eo(sg(t, T.sale, T.sale + 0.6))), 2.3, e); pr.z = lerp(pr.z, -2.15, c); pr.paso = 1.3; pr.pasoVel = 17; pr.inclina = 0.16; poneM(pr, M_(0, 0)); pr.sale = g; }
  }
  return pr;
}
function poseMarcelo(t, pa) {
  const dos = ["P5a", "P5", "P5i", "Q4", "Q4n"].includes(pa), b = (giro = 0.12) => { const pr = BASE(MAR.x + (dos ? 0.04 : 0), MAR.z, giro, t); pr.y = MAR.y; pr.manoI = [0.3, 0.3, 0.38]; pr.codoI = [1, -0.5, -0.2]; pr.manoD = [-0.3, 0.3, 0.38]; pr.codoD = [-1, -0.5, -0.2]; return cara(pr, E_CONTENTO); };
  if (pa === "P1b") { const pr = b(0.18), u = eio(sg(t, T.p1b - 0.2, T.p1b + 0.35)); pr.manoI = [0.27, lerp(0.22, 0.3, u), 0.42]; pr.manoD = [-0.27, lerp(0.22, 0.3, u), 0.42]; pr.bandeja = true; poneM(pr, M_(-0.12, 0.0, -0.2, 0.05, 0.05)); pr.cabeza.ladea = 0.05 + 0.04 * Math.sin(t * 7); return SPK(pr, [T.m2, "m2", 0.95]); }
  if (pa === "P5a") { const pr = b(0.6), v = eio(sg(t, T.p5a - 0.1, T.da)) * (1 - eio(sg(t, T.da + 0.06, T.da + 0.3))); poneM(pr, M_(0.25, 0.05, 0.5, -0.1)); pr.manoI = lerpV([0.2, 0.34, 0.36], [0.2, 0.42, 0.56], v); pr.codoI = [1, -0.6, 0]; return pr; }
  if (pa === "P5" || pa === "P5i") { const pr = b(0.42), v = eio(sg(t, T.p5 + 0.05, T.p5 + 0.4)); poneM(pr, mezM(M_(-0.1, 0.25, -0.1, -0.5), M_(0.3, 0, 0.55, 0.05), v)); cara(pr, { ojos: { abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.7, ang: 0.15 }, boca: { sonrisa: 0.5, ancho: 1 } }); pr.manoI = lerpV([0.16, 0.3, 0.42], [0.3, 0.38, 0.5], v); pr.codoI = [1, -0.6, 0]; pr.recibo = "nov"; if (pa === "P5i") pr.manoD = [-0.3, 0.1, -0.35]; return SPK(pr, [T.m5, "m5", 0.8]); }
  if (pa === "P5m") { const pr = b(0.22); cara(pr, E_AMABLE); poneM(pr, M_(0.2, 0, 0.35, 0.05)); const v = eio(sg(t, T.m7 + 0.1, T.m7 + 0.4)); pr.manoI = [0.3, 0.3, 0.44]; pr.recibo = "nov"; pr.manoD = lerpV([-0.3, 0.26, 0.36], [-0.44, 0.44, 0.3], v * (1 - eio(sg(t, T.m7 + LEN.m7 - 0.1, T.m7 + LEN.m7 + 0.2)))); pr.codoD = [-1, -0.5, 0]; pr.cabeza.ladea = 0.06 * v; return SPK(pr, [T.m7, "m7", 0.8]); }
  if (pa === "P5p") {
    // la pausa: lo piensa de verdad; "Y sí."; el cajón; los dos recibos juntos
    const pr = b(lerp(0.1, 0, eio(sg(t, T.saca, T.saca + 0.4)))); const p1 = eio(sg(t, T.p5p + 0.12, T.p5p + 0.35)), hab = eio(sg(t, T.m9 - 0.1, T.m9 + 0.08)); cara(pr, { ojos: { abiertos: 0.95 }, cejas: { alto: 0.35, ang: 0, asim: 0.5 }, boca: { sonrisa: 0.16, ancho: 0.95 } });
    poneM(pr, mezM(mezM(M_(0.2, 0, 0.35, 0.05), M_(-0.1, -0.08, -0.55, 0.6, -0.08), p1), M_(0.12, 0.02, 0.2, 0.05, 0), hab)); if (hab > 0.5) cara(pr, { ojos: { abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.55, ang: 0.05 }, boca: { sonrisa: 0.3, ancho: 1 } });
    const baja = eio(sg(t, T.saca, T.saca + 0.24)), sube = eio(sg(t, T.saca + 0.36, T.saca + 0.7)); const R = [-0.37, 0.3, 0.46];
    pr.manoI = lerpV([0.3, 0.3, 0.44], [0.37, 0.3, 0.46], sube); pr.codoI = [1, -0.7, 0]; pr.manoD = lerpV(lerpV([-0.3, 0.24, 0.36], [-0.3, -0.16, 0.34], baja), R, sube); pr.codoD = [-1, -0.7, 0]; pr.recibo = sube > 0.004 ? "dos" : "nov"; if (baja > 0 && sube < 0.6) { const q = baja * (1 - sube); pr.cabeza.asiente += 0.14 * q; pr.ojos.y = lerp(pr.ojos.y, -0.6, q); pr.ojos.x = lerp(pr.ojos.x, -0.3, q); }
    if (sube > 0.6) pr.cabeza.asiente = 0.02 + 0.06 * Math.max(0, Math.sin((t - T.saca) * 6)); return SPK(pr, [T.m9, "m9", 0.8]);
  }
  if (pa === "Q1") { const pr = b(0.18), v = eio(sg(t, T.vibq + 0.1, T.vibq + 0.34)); return poneM(pr, mezM(M_(-0.12, 0.05, -0.2, 0), M_(0.4, 0.3, 0.5, -0.55), v)); }
  if (pa === "Q1t" || pa === "Q1a") {
    const pr = b(0.12); pr.manoI = [0.17, 0.34, 0.46]; pr.codoI = [1, -0.7, 0]; pr.cel = "lista"; pr.manoD = [-0.3, 0.28, 0.38];
    if (pa === "Q1t") { const v = eio(sg(t, T.m2b + LEN.m2 + 0.02, T.m2b + LEN.m2 + 0.22)); poneM(pr, mezM(M_(-0.12, -0.02, -0.25, 0.1, 0.05), M_(0.16, 0.26, 0.25, -0.6), v)); if (v > 0.5) cara(pr, { ojos: { abiertos: 0.9, feliz: 0.1 }, cejas: { alto: 0.4, ang: 0 }, boca: { sonrisa: 0.4, ancho: 1 } }); return SPK(pr, [T.m2b, "m2", 0.95]); }
    const v = eio(sg(t, T.m11 + 0.38, T.m11 + 0.62)); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.95, ang: 0.3 }, boca: { sonrisa: -0.1, ancho: 0.8 } }); poneM(pr, M_(0.14, 0.18 - 0.04 * v, 0.2, -0.5)); pr.cabeza.giro += 0.12 * Math.sin((t - T.m11) * 11) * v; pr.manoD = [-0.1, 0.4, 0.5]; pr.codoD = [-1, -0.6, 0]; return SPK(pr, [T.m11, "m11", 0.95]);
  }
  if (pa === "Q4") { const pr = b(0.42), v = eio(sg(t, T.q4 + 0.02, T.q4 + 0.28)); pr.manoI = lerpV([0.3, 0.3, 0.38], [0.36, 0.44, 0.44], v); pr.manoD = lerpV([-0.3, 0.3, 0.38], [-0.36, 0.44, 0.44], v); pr.codoI = [1, -0.7, 0]; pr.codoD = [-1, -0.7, 0]; pr.palmas = 1; poneM(pr, M_(0.22, -0.02, 0.45, 0.05)); return SPK(pr, [T.m15, "m15", 0.9]); }
  if (pa === "Q4p") {   // mira a Rodrigo (la puerta, hacia la cámara), mira el delantal, y vuelve hacia Adriana
    const a = eio(sg(t, T.q4p + 0.24, T.q4p + 0.4)), g = eio(sg(t, T.q4p + 0.6, T.q4p + 0.82)), pr = b(0.12); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.55, ang: 0.15 }, boca: { sonrisa: 0.18, ancho: 0.95 } }); pr.manoI = [0.17, 0.32, 0.46]; pr.codoI = [1, -0.7, 0]; pr.cel = "lista12r";
    return poneM(pr, mezM(mezM(M_(-0.1, 0, -0.1, 0.05), M_(0.95, -0.06, 1, 0.15), a), M_(0.35, 0.0, 0.5, 0), g));
  }
  if (pa === "Q4n") { const pr = b(lerp(0.2, 0.5, eio(sg(t, T.q4n, T.q4n + 0.3)))); cara(pr, { ojos: { abiertos: 0.95, feliz: 0.05 }, cejas: { alto: 0.55, ang: 0.2 }, boca: { sonrisa: 0.12, ancho: 0.95 } }); poneM(pr, M_(0.25, 0, 0.45, 0.02)); const v = sg(t, T.m17 + CORTE.m17, T.m17 + LEN.m17 + 0.2); pr.boca.sonrisa = lerp(0.12, 0.55, v); pr.manoI = [0.26, 0.42, 0.46]; pr.codoI = [1, -0.7, 0]; pr.cel = "lista12r"; pr.cabeza.asiente += 0.05 * Math.sin(Math.PI * sg(t, T.m17, T.m17 + 0.5)); return SPK(pr, [T.m17, "m17", 0.85]); }
  return null;
}
function poseBrian(t, pa) {
  if (pa !== "P5a") return null; const v = eio(sg(t, T.da - 0.22, T.da)), w = eio(sg(t, T.da + 0.1, T.da + 0.4)), pr = BASE(BRI.x, BRI.z, -0.75, t); cara(pr, E_CONTENTO); poneM(pr, mezM(M_(-0.25, 0, -0.5, 0.05), M_(-0.2, 0.2, -0.3, -0.5), w)); pr.manoD = lerpV(lerpV([-0.28, 0.1, 0.2], [-0.1, 0.42, 0.5], v), [-0.2, 0.5, 0.42], w); pr.codoD = [-1, -0.6, 0]; pr.manoI = [0.29, 0, 0.08]; return pr;
}
function poseRodrigo(t, pa) {
  if (pa !== "Q4r") return null; const v = eio(sg(t, T.q4r - 0.15, T.q4r + 0.25)), pr = BASE(ROD.x, lerp(ROD.z + 0.35, ROD.z, v), Math.PI + 0.12, t); cara(pr, { ojos: { abiertos: 1, feliz: 0.05 }, cejas: { alto: 0.75, ang: 0.75 }, boca: { sonrisa: 0.25, ancho: 0.9 } }); poneM(pr, M_(-0.08, 0.1, -0.05, 0.15, 0.12)); pr.manoI = [0.12, 0.26, 0.28]; pr.manoD = [-0.12, 0.24, 0.29]; pr.codoI = [1, -0.6, -0.1]; pr.codoD = [-1, -0.6, -0.1]; pr.inclina = 0.08; return SPK(pr, [T.r16, "r16", 0.8]);
}
