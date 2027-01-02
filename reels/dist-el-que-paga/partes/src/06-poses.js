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
const ruso = mkP({ ...ELENCO.ruso, barbaBigote: false, peloRapado: 0xd3ad66, bocaEl: -0.37, bocaK: 1.02, mejillasBajas: true, chaleco: null, camisa: 0x2b4775, cuello: 0x2b4775, pantalon: 0x7a7362 });
const ruben = mkP({ ...ELENCO.ruben, pantalon: 0x8b8678, bocaFina: 0.008, cejaK: 1.03 });
const HEC_CAMP = 0xefeee5, HEC_CUE = C.navy3;   // campera crema con cuello navy (celeste se perdía contra el frente)
const hector = mkP({ ...ELENCO.hector, cuello: null, chaleco: null, sinPatillas: true, lentesCerca: 1.13, lentesR: 0.082, pantalon: 0x6d7f9c, campera: { color: HEC_CAMP, cuello: HEC_CUE, cierre: HEC_CUE, abierta: true } });
// el proveedor de Rubén: canoso de costados, SIN bigote, chaleco verde apagado y camisa blanca
const prove = mkP({ ...ELENCO.hugo, nombre: "Proveedor", bigote: null, camisa: 0xf7f6ef, cuello: 0xf7f6ef, cuelloBotones: false, pantalon: 0x6d6a5c, panza: 0.96, chaleco: { color: 0x5f8a4c, botones: MARCA.cr }, chalecoHombro: true });
const TODOS = [ruben, ruso, hector, prove];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
{ // (r2) el chaleco del Ruso: UNA sola pieza a medida del torso, con sisa para los brazos y cerrada bajo el cuello; el borde, un ribete continuo
  const P = ELENCO.ruso.panza, pf = [[0.2 * P, 0], [0.235 * P, 0.1], [0.235 * P, 0.22], [0.215, 0.36], [0.19, 0.44], [0.12, 0.5]], rT = (y) => { if (y <= 0) return pf[0][0]; for (let i = 1; i < pf.length; i++) if (y <= pf[i][1]) return lerp(pf[i - 1][0], pf[i][0], (y - pf[i - 1][1]) / (pf[i][1] - pf[i - 1][1])); return 0.12; };
  const G0 = 0.34, N = 96, F = 20, rv = (y, ex = 0) => rT(y) * lerp(1.07, 1.02, sg(y, 0.36, 0.49)) + 0.008 + ex, pt = (a, y, ex = 0) => V3(Math.sin(a) * rv(y, ex), y, Math.cos(a) * rv(y, ex) * 0.86), ss = (u) => u * u * (3 - 2 * u);
  const top = (a) => { const f = a > Math.PI ? Math.PI * 2 - a : a; return f < 1.57 ? lerp(0.49, 0.29, ss(sg(f, 0.72, 1.5))) : lerp(0.29, 0.43, ss(sg(f, 1.64, 2.36))); }, pos = [], idx = [];
  for (let i = 0; i <= N; i++) { const a = lerp(G0, Math.PI * 2 - G0, i / N), yt = top(a); for (let j = 0; j <= F; j++) { const v = pt(a, lerp(-0.04, yt, j / F)); pos.push(v.x, v.y, v.z); if (i < N && j < F) { const e = i * (F + 1) + j, d = e + F + 1; idx.push(e, d, e + 1, d, d + 1, e + 1); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); const vm = new THREE.MeshLambertMaterial({ color: MARCA.g, side: THREE.DoubleSide, emissive: MARCA.g, emissiveIntensity: 0.17 }); ruso.cuerpo.add(mesh(g, vm));   // (r2) Lambert: sin el mapa de entorno, que dejaba una rayita negra vertical en la costura de sus caras
  const A1 = Math.PI * 2 - G0, B = []; for (let j = 0; j < 12; j++) B.push(pt(G0, lerp(-0.04, 0.485, j / 12), 0.003)); for (let i = 0; i <= N; i++) { const a = lerp(G0, A1, i / N); B.push(pt(a, top(a), 0.003)); } for (let j = 11; j >= 0; j--) B.push(pt(A1, lerp(-0.04, 0.485, j / 12), 0.003)); for (let i = N - 2; i > 1; i -= 2) B.push(pt(lerp(G0, A1, i / N), -0.04, 0.003));
  ruso.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(B, true, "centripetal"), 420, 0.0105, 8, true), mat(MARCA.gd, 0.8)));
  // las dos franjas crema, pegadas a la pieza
  { const fm = new THREE.MeshLambertMaterial({ color: C.cr, emissive: 0xefeee5, emissiveIntensity: 0.3, side: THREE.DoubleSide }); for (const y of [0.13, 0.25]) { const q = [], k2 = []; for (let i = 0; i <= 80; i++) { const a = lerp(G0 + 0.03, Math.PI * 2 - G0 - 0.03, i / 80); for (const dy of [-0.024, 0, 0.024]) { const v = pt(a, y + dy, 0.006); q.push(v.x, v.y, v.z); } if (i < 80) for (const c of [0, 1]) { const e = i * 3 + c; k2.push(e, e + 3, e + 1, e + 3, e + 4, e + 1); } } const fg = new THREE.BufferGeometry(); fg.setAttribute("position", new THREE.Float32BufferAttribute(q, 3)); fg.setIndex(k2); fg.computeVertexNormals(); ruso.cuerpo.add(mesh(fg, fm)); } }
  for (const y of [0.19, 0.07]) { const b = mesh(new THREE.SphereGeometry(1, 16, 12), mat(MARCA.cr, 0.45)); b.position.copy(pt(G0 + 0.09, y, 0.006)); b.scale.set(0.016, 0.016, 0.009); b.rotation.y = G0 + 0.09; ruso.cuerpo.add(b); }
}
// (r1) la campera de Héctor, rehecha: una sola pieza del ruedo al cuello, siempre por afuera de la camisa (la de personajes.js terminaba adentro del torso y la camisa la atravesaba)
{
  const g = hector.campera, P = ELENCO.hector.panza, cm = mat(HEC_CAMP, 0.75, { side: THREE.DoubleSide }), so = mat(HEC_CUE, 0.7, { side: THREE.DoubleSide }); for (const o of [...g.children]) g.remove(o);
  const base = [[0.2 * P, 0], [0.235 * P, 0.1], [0.235 * P, 0.22], [0.215, 0.36], [0.19, 0.44]].map(([r, y]) => [r * 1.1 + 0.008, y]), pf = new THREE.SplineCurve([[base[0][0] + 0.004, -0.05], ...base, [0.183, 0.478], [0.15, 0.505]].map(([r, y]) => new THREE.Vector2(r, y))).getPoints(48), GAP = 0.4;
  const sh = mesh(new THREE.LatheGeometry(pf, 48, GAP, Math.PI * 2 - 2 * GAP), cm); sh.scale.z = 0.88; g.add(sh);
  const cu = mesh(new THREE.LatheGeometry([[0.152, 0.492], [0.15, 0.51], [0.146, 0.535], [0.15, 0.56]].map(([r, y]) => new THREE.Vector2(r, y)), 40, GAP, Math.PI * 2 - 2 * GAP), so); cu.scale.z = 0.88; g.add(cu);
  const en3 = (r, y, s) => V3(s * Math.sin(GAP) * r, y, Math.cos(GAP) * r * 0.88), rad = (y) => { for (let i = 1; i < pf.length; i++) if (pf[i].y >= y) return lerp(pf[i - 1].x, pf[i].x, (y - pf[i - 1].y) / Math.max(1e-6, pf[i].y - pf[i - 1].y)); return 0.15; };
  for (const s of [-1, 1]) g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([-0.05, 0.06, 0.18, 0.3, 0.4, 0.46, 0.5].map((y) => en3(rad(y), y, s)).concat([en3(0.146, 0.535, s), en3(0.15, 0.558, s)])), 48, 0.013, 8), so));
  const ru = []; for (let i = 0; i <= 40; i++) { const a = lerp(GAP, Math.PI * 2 - GAP, i / 40), r = pf[0].x; ru.push(V3(Math.sin(a) * r, -0.05, Math.cos(a) * r * 0.88)); } g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ru), 80, 0.014, 8), so));
  for (const y of [0.34, 0.22, 0.1]) { const a = GAP + 0.13, r = rad(y) + 0.004, b = mesh(new THREE.SphereGeometry(1, 16, 12), mat(MARCA.navy3, 0.45)); b.position.set(Math.sin(a) * r, y, Math.cos(a) * r * 0.88); b.scale.set(0.015, 0.015, 0.008); b.rotation.y = a; g.add(b); }
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } });
}
// el bolsillo de la campera de Héctor (pecho, del lado de la cámara): BOLP es el punto donde asoma el celular
const BOLP = new THREE.Group();
{
  const a = -0.62, y = 0.285, r = 0.2625, g = new THREE.Group(); g.position.set(Math.sin(a) * r, y, Math.cos(a) * r * 0.88); g.rotation.y = Math.atan2(Math.sin(a) / 1, Math.cos(a) / 0.88); g.rotation.x = -0.02; hector.cuerpo.add(g);
  const k = mat(0xdcd9c8, 0.8), q = mesh(rbox(0.105, 0.115, 0.016, 0.01, 3), k); q.castShadow = false; g.add(q); const t = mesh(rbox(0.109, 0.02, 0.02, 0.006, 2), mat(HEC_CUE, 0.7), 0, 0.052, 0.001); t.castShadow = false; g.add(t); BOLP.position.set(0, 0.033, -0.001); g.add(BOLP);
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
const mezE = (a, b, u) => ({ ojos: { abiertos: lerp(a.ojos.abiertos ?? 1, b.ojos.abiertos ?? 1, u), feliz: lerp(a.ojos.feliz ?? 0, b.ojos.feliz ?? 0, u) }, cejas: { alto: lerp(a.cejas.alto, b.cejas.alto, u), ang: lerp(a.cejas.ang, b.cejas.ang, u), asim: lerp(a.cejas.asim ?? 0, b.cejas.asim ?? 0, u) }, boca: { sonrisa: lerp(a.boca.sonrisa, b.boca.sonrisa, u), ancho: lerp(a.boca.ancho, b.boca.ancho, u) } });
const caraE = (pr, E) => cara(pr, { ojos: { ...pr.ojos, ...E.ojos }, cejas: E.cejas, boca: E.boca });
const E_HELADO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.75, ang: 0.3 }, boca: { sonrisa: -0.2, ancho: 0.8 } };
const parpado = (pr, t, ...ts) => { for (const q of ts) { const u = Math.abs(t - q); if (u < 0.09) pr.ojos.abiertos *= u / 0.09; } return pr; };
const LADO = (pr) => { pr.manoI = [0.29, -0.04, 0.07]; pr.manoD = [-0.29, -0.04, 0.07]; return pr; };
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
const suave = (x) => x * x * (3 - 2 * x);
// la mano de un personaje en un punto del mundo (la pose tiene que estar puesta)
const manoEn = (per, pr, cual, w) => { per.poner({ ...pr }); pr["mano" + cual] = aCuerpo(per, w); return pr; };
const E_FIRME = { ojos: { abiertos: 0.9, feliz: 0.1 }, cejas: { alto: 0.12, ang: -0.1 }, boca: { sonrisa: 0.2, ancho: 0.95 } };
const E_CURIOSO = { ojos: { abiertos: 1, feliz: 0.05 }, cejas: { alto: 0.6, ang: 0.15 }, boca: { sonrisa: 0.15, ancho: 0.92 } };
const E_CANSADO = { ojos: { abiertos: 0.84, feliz: 0 }, cejas: { alto: 0.1, ang: 0.15, asim: 0.3 }, boca: { sonrisa: -0.2, ancho: 0.9 } };
const E_HONESTO = { ojos: { abiertos: 1, feliz: 0.12 }, cejas: { alto: 0.32, ang: 0.12 }, boca: { sonrisa: 0.3, ancho: 0.96 } };   // Héctor en "No está.": cara abierta, cejas neutras, cero picardía
const E_ORGULLO = { ojos: { abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.55, ang: 0 }, boca: { sonrisa: 0.7, ancho: 1.06 } };
const E_OBVIO = { ojos: { abiertos: 0.92, feliz: 0 }, cejas: { alto: 0.35, ang: 0 }, boca: { sonrisa: 0, ancho: 0.9 } };
// ================= DÓNDE ESTÁ CADA UNO =================
// EL ENCUADRE: dos lugares (L = izquierda, el que atiende; R = derecha, el que llega), iguales en la vereda y en el depósito
const LX = 0.56, Z_S = -1.1, VX = CX, KXR = KX;
const LUG = { cal: [VX, VER], dep: [0, 0], cam: [KXR, 0] };
const vm = (g, a, ox = 0, oy = 0) => ({ cabeza: { giro: g, asiente: a, ladea: 0.02 }, ojos: { x: ox, y: oy } });
const esp = (m) => ({ cabeza: { ...m.cabeza, giro: -m.cabeza.giro }, ojos: { x: -m.ojos.x, y: m.ojos.y } });
const GIRO = 0.34;
function puesto(t, lug, l, E) { const [x0, y0] = LUG[lug], s = l === "L" ? -1 : 1, pr = BASE(x0 + s * LX, Z_S, -s * GIRO, t); pr.y = y0; LADO(pr); pr["mano" + (s < 0 ? "I" : "D")] = [-s * 0.25, -0.03, -0.04]; /* la mano de adentro, apenas atrás: no toca la pila */ return caraE(pr, E); }
// miradas de L (las de R, en espejo con esp)
const M_OTRO = vm(0.26, 0.03, 0.62, 0), M_ADENTRO = vm(-1.05, 0.0, -0.6, 0), M_CARTEL = vm(1.02, -0.02, 0.6, 0.05), M_FR = vm(0.0, 0.03, 0.1, 0);
const pulso = (t, a, b, c, d) => suave(sg(t, a, b)) * (1 - suave(sg(t, c, d)));
// "No está.": mira para adentro mientras le preguntan y vuelve justo para contestar
const adentro = (t, t0) => pulso(t, t0 - 0.5, t0 - 0.26, t0 - 0.06, t0 + 0.16);
// ================= EL QUE ATIENDE (Héctor; en el depósito, Rubén hace exactamente lo mismo) =================
function poseHector(t, pa) {
  const pr = puesto(t, "cal", "L", E_HONESTO);
  if (pa === "P1" || pa === "Q4") {
    const q = pa === "Q4", h = q ? T.h2d : T.h2, r = q ? T.h13 : T.h4, u = q ? T.u3d : T.u3, o = q ? suave(sg(t, r - 0.5, r - 0.12)) : 0; ponMira(pr, mirarMix(M_OTRO, M_ADENTRO, adentro(t, h)));
    caraE(pr, mezE(E_HONESTO, q ? E_ORGULLO : E_AMABLE, suave(sg(t, r - 0.35, r + 0.1)))); if (q) { pr.inclina = lerp(0.03, -0.09, o); pr.cabeza.asiente -= 0.09 * o; pr.manoI = lerpV(pr.manoI, [0.31, -0.02, -0.02], o); pr.manoD = lerpV(pr.manoD, [-0.31, -0.02, -0.02], o); }
    return SPKr(parpado(pr, t, u + 0.5), [h, "h2", 0.8], [r, q ? "h13" : "h4", 0.8]);
  }
  if (pa === "P2" || pa === "P2b") {
    const b = pa === "P2b"; if (!b) { ponMira(pr, mirarMix(M_OTRO, M_ADENTRO, adentro(t, T.h2b))); return SPKr(pr, [T.h2b, "h2", 0.8]); }
    const c = pulso(t, T.v2 + 0.2, T.v2 + 0.42, T.h5 - 0.2, T.h5 + 0.02); ponMira(pr, mirarMix(M_OTRO, M_CARTEL, c)); caraE(pr, mezE(E_HONESTO, { ojos: { abiertos: 0.95, feliz: 0.05 }, cejas: { alto: 0.5, ang: 0.35 }, boca: { sonrisa: 0.1, ancho: 0.92 } }, suave(sg(t, T.h5 - 0.2, T.h5)))); return SPKr(parpado(pr, t, T.h5 + LEN.h5 + 0.25), [T.h5, "h5", 0.8]);
  }
  if (pa === "P3") {   // no se mueve: solo los ojos, a un lado y al otro
    const f = T.r6 + LEN.r6, D = T.h2c - f, a = suave(sg(t, f + 0.1 * D, f + 0.24 * D)), b = suave(sg(t, f + 0.44 * D, f + 0.58 * D)), c = suave(sg(t, f + 0.8 * D, f + 0.95 * D)), m = vm(0.26, 0.03, 0.62, 0), ox = lerp(lerp(lerp(0.62, -1.45, a), 1.45, b), 0.62, c); m.ojos.x = ox; ponMira(pr, m); caraE(pr, mezE(mezE(E_HONESTO, { ...E_HONESTO, ojos: { abiertos: 1, feliz: 0 }, boca: { sonrisa: 0.12, ancho: 0.86 } }, a * (1 - c)), E_CONTENTO, 0.75 * suave(sg(t, T.h8 - 0.3, T.h8 + 0.1)))); pr.ojos.x = ox;
    return SPKr(parpado(pr, t, T.r7 + 0.5), [T.h2c, "h2", 0.8], [T.h8, "h8", 0.8]);
  }
  if (pa === "Q1" || pa === "Q1v") {
    if (pa === "Q1") { ponMira(pr, M_OTRO); return pr; } const b = pulso(t, T.baja, T.baja + 0.2, T.h11 - 0.34, T.h11 - 0.12); ponMira(pr, mirarMix(M_OTRO, vm(-0.2, 0.34, -0.35, -1), b)); caraE(pr, mezE(E_HONESTO, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.6, ang: 0.2 }, boca: { sonrisa: 0.05, ancho: 0.9 } }, b)); return SPKr(parpado(pr, t, T.h11 + LEN.h11 + 0.3), [T.h11, "h11", 0.8]);
  }
  if (pa === "Q2") {   // solo, con el celular: mira a un lado, al otro, nadie
    pr.x = VX + 0.0; pr.giro = 0.08; const L = T.q2c - T.q2, a = suave(sg(t, T.q2 + 0.08 * L, T.q2 + 0.24 * L)), b = suave(sg(t, T.q2 + 0.42 * L, T.q2 + 0.6 * L)), c = suave(sg(t, T.q2 + 0.8 * L, T.q2 + 0.95 * L)); ponMira(pr, mirarMix(mirarMix(mirarMix(vm(0, 0.16, 0, -0.6), vm(-0.5, 0.0, -0.8, 0), a), vm(0.5, 0.0, 0.8, 0), b), vm(0, 0.2, 0, -0.7), c)); caraE(pr, { ojos: { abiertos: 1, feliz: 0.05 }, cejas: { alto: 0.45, ang: 0.15 }, boca: { sonrisa: 0.18, ancho: 0.9 } }); pr.manoI = [0.17, 0.36, 0.25]; pr.codoI = [0.9, -0.9, 0.0]; return pr;
  }
  return pr;
}
// ================= EL RUSO =================
function poseRuso(t, pa) {
  const pr = puesto(t, "cal", "R", E_FIRME), OTRO = esp(M_OTRO);
  if (pa === "P1" || pa === "Q4") { const q = pa === "Q4", r = q ? T.h13 : T.h4; ponMira(pr, OTRO); caraE(pr, mezE(E_FIRME, E_CURIOSO, suave(sg(t, (q ? T.u3d : T.u3) - 0.2, (q ? T.u3d : T.u3) + 0.05)) * (q ? 1 : 0.8))); if (q) caraE(pr, mezE({ ojos: pr.ojos, cejas: pr.cejas, boca: pr.boca }, E_AMABLE, suave(sg(t, r + 0.4, r + 0.8)))); return SPKr(parpado(pr, t, r + LEN.h13 + 0.3), [q ? T.u12 : T.u1, q ? "u12" : "u1", 0.85], [q ? T.u3d : T.u3, "u3", 0.85]); }
  if (pa === "P2") { ponMira(pr, OTRO); return SPKr(pr, [T.u1b, "u1", 0.85]); }
  if (pa === "P2b") { const c = pulso(t, T.v2 - 1, T.v2 - 0.5, T.v2 + 0.14, T.v2 + 0.38); ponMira(pr, mirarMix(OTRO, esp(M_CARTEL), c)); caraE(pr, mezE(E_FIRME, E_CURIOSO, 0.9)); return parpado(pr, t, T.h5 + 0.5); }
  if (pa === "Q1" || pa === "Q1v") {
    pr.cel = 1; pr.manoD = [-0.1, 0.22, 0.4]; pr.codoD = [-1, -0.6, -0.1]; const LEE = vm(-0.1, 0.26, -0.15, -0.8); if (pa === "Q1") { ponMira(pr, mirarMix(OTRO, LEE, suave(sg(t, T.q1c - 0.36, T.q1c - 0.1)))); return SPKr(pr, [T.u10, "u10", 0.85]); }
    const b = pulso(t, T.baja + 0.06, T.baja + 0.28, T.h11 - 0.42, T.h11 - 0.2), c = suave(sg(t, T.h11 + LEN.h11 + 0.3, T.h11 + LEN.h11 + 0.5)); ponMira(pr, mirarMix(OTRO, vm(-0.34, 0.2, -0.85, -0.75), b)); caraE(pr, mezE(E_FIRME, E_CURIOSO, 0.9 * (1 - c))); pr.cabeza.asiente += 0.1 * Math.sin(Math.PI * c); return parpado(pr, t, T.h11 + 0.3);
  }
  if (pa === "P4") { const pr2 = puesto(t, "cam", "L", E_OBVIO); pr2.x = KXR - 0.37; pr2.giro = 0.05; const a = pulso(t, T.p4 + 0.75, T.p4 + 1.0, T.p4 + 1.75, T.p4 + 2.0); ponMira(pr2, mirarMix(vm(0, 0.02, 0, 0), vm(0.34, 0.03, 0.8, 0), a)); return parpado(pr2, t, T.p4 + 2.2); }
  return pr;
}
// ================= RUBÉN =================
function poseRuben(t, pa) {
  if (pa === "P3") {
    const pr = puesto(t, "cal", "R", E_CANSADO), OTRO = esp(M_OTRO), a = sg(t, T.asi, T.asi + 0.42); ponMira(pr, OTRO); caraE(pr, mezE(E_CANSADO, E_SECO, suave(sg(t, T.h2c + 0.3, T.h2c + 0.6)))); pr.ojos.abiertos = 0.86; pr.cabeza.asiente += 0.2 * Math.sin(Math.PI * a); return SPKr(parpado(pr, t, T.h2c - 0.12, T.h8 + 0.6), [T.r6, "r6", 0.8], [T.r7, "r7", 0.75]);
  }
  if (pa === "P4") { const pr = puesto(t, "cam", "R", E_SECO); pr.x = KXR + 0.37; pr.giro = -0.05; const b = suave(sg(t, T.sting - 0.06, T.sting + 0.2)); ponMira(pr, vm(0, 0.02 + 0.15 * b, 0, -0.3 * b)); caraE(pr, E_SECO); pr.ojos.abiertos = 0.8 * (1 - b); /* (r1) con el golpe baja la cabeza y cierra los ojos */ const r = Math.sin(Math.PI * sg(t, T.p4 + 1.15, T.p4 + 2.1)); pr.aplasta = -0.022 * r; return parpado(pr, t, T.p4 + 0.45); }
  if (pa === "Q5") {   // copia a Héctor; en la pausa, los ojos y la cabeza van al cartel y vuelven
    const pr = puesto(t, "dep", "L", E_OBVIO), c = pulso(t, T.r17 - 0.86, T.r17 - 0.6, T.r17 - 0.3, T.r17 - 0.06); ponMira(pr, mirarMix(mirarMix(M_OTRO, M_ADENTRO, adentro(t, T.r15)), M_CARTEL, c)); caraE(pr, mezE(E_OBVIO, E_SECO, suave(sg(t, T.r17 - 0.1, T.r17 + 0.1)))); pr.ojos.abiertos = Math.max(0.84, pr.ojos.abiertos); return SPKr(parpado(pr, t, T.p16 + 0.6, T.r17 + LEN.r17 + 0.3), [T.r15, "r15", 0.8], [T.r17, "r17", 0.8]);
  }
  if (pa === "C") { const pr = puesto(t, "dep", "L", E_AMABLE); pr.giro = 0.02; ponMira(pr, vm(0, 0.02, 0, 0)); caraE(pr, { ojos: { abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.65, ancho: 1.06 } }); return SPKr(parpado(pr, t, T.r18 + 1.7), [T.r18, "r18", 0.65]); }
  return null;
}
// ================= EL PROVEEDOR =================
function poseProve(t) { const pr = puesto(t, "dep", "R", E_FIRME); ponMira(pr, esp(M_OTRO)); caraE(pr, mezE(E_FIRME, E_CURIOSO, 0.8 * suave(sg(t, T.p16 - 0.2, T.p16 + 0.05)))); return SPKr(parpado(pr, t, T.r15 + 0.3, T.r17 + 0.4), [T.p14, "p14", 0.85], [T.p16, "p16", 0.85]); }
