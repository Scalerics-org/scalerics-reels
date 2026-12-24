// =====================================================================================================
// VENTANAS: noche (luna y luces de enfrente) o mañana, con el mismo marco. ponerVidrio(v, "noche" | "dia")
// =====================================================================================================
function vidrioTex(W, H, noche) {
  return lienzo(W, H, (x) => {
    x.fillStyle = noche ? "#16243d" : "#c9dbe6"; x.fillRect(0, 0, W, H);
    if (noche) { x.fillStyle = "#efeee5"; x.beginPath(); x.arc(W * 0.74, H * 0.22, W * 0.09, 0, 7); x.fill(); x.fillStyle = "#16243d"; x.beginPath(); x.arc(W * 0.78, H * 0.2, W * 0.08, 0, 7); x.fill(); }
    else { x.fillStyle = "#efeee5"; x.beginPath(); x.ellipse(W * 0.3, H * 0.25, W * 0.2, H * 0.06, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(W * 0.42, H * 0.2, W * 0.14, H * 0.06, 0, 0, 7); x.fill(); }
    const ed = [[0, 0.3, 0.52], [0.3, 0.26, 0.66], [0.56, 0.44, 0.46]];
    ed.forEach(([a, w, h], k) => { x.fillStyle = noche ? ["#0b1220", "#0f192b", "#0b1220"][k] : ["#8fa3b5", "#a4b5c4", "#7f95a8"][k]; x.fillRect(a * W, H * (1 - h), w * W + 2, h * H);
      for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) { const on = hash(i + k * 7, j) > 0.62; x.fillStyle = noche ? (on ? "#ffd27a" : "#1f3254") : "#dfe8ee"; if (1 - h + 0.06 + j * 0.11 < 0.96) x.fillRect((a + 0.035 + i * w * 0.3) * W, H * (1 - h + 0.06 + j * 0.11), W * 0.05, H * 0.055); } });
  });
}
const VT = { noche: vidrioTex(360, 400, true), dia: vidrioTex(360, 400, false) };
function crearVentana(w, h, { marco = M.navy, alfeizar = M.cr2 } = {}) {
  const g = new THREE.Group();
  g.add(caja(w + 0.14, h + 0.14, 0.06, marco, 0, 0, 0, 0.02));
  const v = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: VT.noche, toneMapped: false })); v.position.z = 0.035; g.add(v);
  g.add(caja(0.05, h, 0.03, marco, 0, 0, 0.05, 0.01)); g.add(caja(w, 0.05, 0.03, marco, 0, 0, 0.05, 0.01));
  g.add(caja(w + 0.3, 0.06, 0.16, alfeizar, 0, -h / 2 - 0.1, 0.06, 0.02));
  g.userData.v = v; return g;
}
const ponerVidrio = (g, k) => { const m = g.userData.v.material; if (m.map !== VT[k]) { m.map = VT[k]; m.needsUpdate = true; } };
const VEN_SALA = crearVentana(1.3, 1.2); VEN_SALA.position.set(XR - 0.04, 1.75, -2.95); VEN_SALA.rotation.y = -Math.PI / 2; scene.add(sombras(VEN_SALA));

// =====================================================================================================
// EL DORMITORIO DE MAURO (x = -30; el de gym-clase-suspendida, sin lluvia)
// =====================================================================================================
const XD = -30, PARED_Z = -2.1;
const DORM = new THREE.Group(); DORM.position.set(XD, 0, 0); scene.add(DORM);
const CAMA = { x: 0.0, w: 1.4, z0: PARED_Z + 0.08, largo: 2.1, colchon: 0.55 };
const MESITA = { x: 1.12, z: PARED_Z + 0.5 };
const VEN_DORM = crearVentana(1.0, 1.1); VEN_DORM.position.set(XD - 1.45, 1.6, PARED_Z + 0.03); scene.add(sombras(VEN_DORM));
{
  DORM.add(mesh(new THREE.BoxGeometry(7, 3.8, 0.1), mat(0xe6dfcc, 0.92), 0, 1.9, PARED_Z - 0.05));
  DORM.add(mesh(new THREE.BoxGeometry(0.1, 3.8, 6), mat(0xd9d1bb, 0.92), -2.6, 1.9, PARED_Z + 3));
  DORM.add(caja(7, 0.12, 0.04, mat(0xd9d7c9, 0.7), 0, 0.06, PARED_Z + 0.02, 0.01));
  const tabla = lienzo(512, 512, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? "#c9b08a" : "#cdb591"; x.fillRect(0, i * 64, w, 64); x.fillStyle = "rgba(100,70,40,0.3)"; x.fillRect(0, i * 64, w, 4); x.fillRect(((i * 197) % 400) + 40, i * 64, 4, 64); } });
  tabla.wrapS = tabla.wrapT = THREE.RepeatWrapping; tabla.repeat.set(3.5, 2.5);
  const pis = mesh(new THREE.PlaneGeometry(7, 6), new THREE.MeshStandardMaterial({ map: tabla, roughness: 0.75 }), 0, 0.002, PARED_Z + 3); pis.rotation.x = -Math.PI / 2; pis.castShadow = false; DORM.add(pis);
  // sobre la cama: un cuadro navy con una bici crema y el sol verde
  const cuT = lienzo(640, 480, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(470, 130, 62, 0, 7); x.fill(); x.strokeStyle = "#efeee5"; x.lineWidth = 16; x.lineCap = x.lineJoin = "round"; for (const c of [190, 450]) { x.beginPath(); x.arc(c, 330, 88, 0, 7); x.stroke(); } x.beginPath(); x.moveTo(190, 330); x.lineTo(270, 200); x.lineTo(400, 200); x.lineTo(450, 330); x.moveTo(270, 200); x.lineTo(320, 330); x.lineTo(190, 330); x.moveTo(320, 330); x.lineTo(400, 200); x.lineTo(392, 160); x.lineTo(440, 156); x.moveTo(250, 170); x.lineTo(300, 170); x.stroke(); });
  DORM.add(caja(0.98, 0.75, 0.04, M.cr, 0.28, 2.02, PARED_Z + 0.02, 0.01)); DORM.add(plano(0.9, 0.67, cuT, 0.28, 2.02, PARED_Z + 0.045));
  const cama = new THREE.Group(); cama.position.set(CAMA.x, 0, 0); DORM.add(cama);
  const md = mat(0x8a6a4a, 0.6), zc = CAMA.z0 + 0.1 + CAMA.largo / 2;
  cama.add(caja(CAMA.w + 0.12, 1.1, 0.08, M.navy3, 0, 0.55, CAMA.z0 + 0.04, 0.03));
  cama.add(caja(CAMA.w + 0.06, 0.25, CAMA.largo, md, 0, 0.17, zc, 0.03));
  cama.add(caja(CAMA.w, 0.24, CAMA.largo - 0.04, mat(0xf3f1e8, 0.8), 0, 0.4, zc, 0.06));
  cama.add(caja(0.62, 0.16, 0.4, mat(0xffffff, 0.75), -0.34, CAMA.colchon + 0.07, CAMA.z0 + 0.3, 0.07));
  cama.add(caja(0.62, 0.16, 0.4, mat(0xffffff, 0.75), 0.34, CAMA.colchon + 0.07, CAMA.z0 + 0.3, 0.07));
  const me = new THREE.Group(); me.position.set(MESITA.x, 0, MESITA.z); DORM.add(me);
  me.add(caja(0.66, 0.6, 0.56, md, 0, 0.3, 0, 0.03)); me.add(caja(0.7, 0.04, 0.6, mat(0xa88560, 0.5), 0, 0.62, 0, 0.015));
  me.add(caja(0.56, 0.2, 0.02, mat(0xa88560, 0.5), 0, 0.38, 0.285, 0.01)); me.add(mesh(new THREE.SphereGeometry(0.025, 12, 8), M.navy, 0, 0.38, 0.3));
  const lamp = new THREE.Group(); lamp.position.set(0.2, 0.64, -0.17); me.add(lamp);
  lamp.add(mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.05, 28), M.navy2, 0, 0.025, 0)); lamp.add(mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.32, 12), M.navy2, 0, 0.2, 0));
  sombras(DORM);
}
fusionar(DORM);
const PANT_M = new THREE.MeshStandardMaterial({ color: 0xf3ead2, roughness: 0.8, side: THREE.DoubleSide, emissive: 0xffd9a0, emissiveIntensity: 0 });
{ const pan = mesh(new THREE.CylinderGeometry(0.12, 0.2, 0.22, 36, 1, true), PANT_M, XD + MESITA.x + 0.2, 1.06, MESITA.z - 0.17); pan.castShadow = false; scene.add(pan);
  const aro = mesh(new THREE.TorusGeometry(0.2, 0.016, 8, 40), M.g, XD + MESITA.x + 0.2, 0.95, MESITA.z - 0.17); aro.rotation.x = Math.PI / 2; scene.add(aro); }
// la frazada: extendida y abultada sobre las piernas de Mauro (dormido y sentado)
const FRAZ = new THREE.Group(); FRAZ.position.set(XD + CAMA.x, 0, CAMA.z0 + 1.42); scene.add(FRAZ);
{ FRAZ.add(caja(CAMA.w + 0.1, 0.34, 1.5, mat(0x1f3254, 0.85), 0, 0.72, 0.0, 0.12)); FRAZ.add(caja(CAMA.w + 0.12, 0.1, 0.2, mat(0xf2f0e6, 0.8), 0, 0.88, -0.66, 0.05)); FRAZ.add(caja(CAMA.w + 0.115, 0.345, 0.12, M.gd, 0, 0.722, 0.0, 0.05)); FRAZ.add(caja(CAMA.w + 0.115, 0.345, 0.05, M.cr2, 0, 0.722, 0.14, 0.02)); FRAZ.add(caja(CAMA.w + 0.115, 0.345, 0.05, M.cr2, 0, 0.722, -0.14, 0.02)); sombras(FRAZ); }
// el despertador (dígitos verdes): 23:43 y 6:10
const DESP = new THREE.Group(); scene.add(DESP);
const despT = lienzo(640, 240, () => {}); let cDesp = "";
function ponerDesp(hh, mm) { const k = `${hh}:${mm}`; if (k === cDesp) return; cDesp = k; dibujarReloj(despT.userData.x, 640, 240, hh, mm); despT.needsUpdate = true; }
{ const c = caja(0.3, 0.13, 0.1, M.navy3, 0, 0.065, 0, 0.025); c.rotation.x = -0.12; DESP.add(c); const p = plano(0.27, 0.1, despT, 0, 0.068, 0.0515, true); p.rotation.x = -0.12; DESP.add(p); sombras(DESP); DESP.position.set(XD + MESITA.x + 0.0, 0.64, MESITA.z + 0.14); DESP.rotation.y = 0.12; DESP.scale.setScalar(1.08); }
const luzVelador = new THREE.PointLight(0xffc98a, 0, 7, 1.3); scene.add(luzVelador);
const luzVentana = new THREE.DirectionalLight(0x9fb4d6, 0); luzVentana.position.set(XD - 1.5, 2.5, 2.5); luzVentana.target.position.set(XD, 0.8, -1); scene.add(luzVentana, luzVentana.target);
const luzCel = new THREE.PointLight(0xd9f5c4, 0, 2.6, 1.6); scene.add(luzCel);   // el celular prendido (dormitorio a oscuras) y la cara de Leandro

// =====================================================================================================
// LA CALLE (x = 60): la fachada de Estudio Mauro, seca, en tres luces (tarde, noche, mañana)
// =====================================================================================================
const XC = 60;
const CALLE = new THREE.Group(); CALLE.position.set(XC, 0, 0); scene.add(CALLE);
const VIDRIO = new THREE.MeshBasicMaterial({ color: 0xcfe0e8, transparent: true, opacity: 0.14, depthWrite: false });
const ALERO = { x0: -1.75, x1: 1.75, z1: 1.0, y: 2.42 };
const LETRERO = new THREE.Group();     // se esconde mientras el título o el contador lo taparían a medias
const LUZ_CALLE = [];     // materiales básicos de la calle que se apagan de noche: [material, factor de noche]
const basicoCalle = (tex, noche, dia = 1) => { const m = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }); LUZ_CALLE.push([m, noche, dia]); return m; };
{
  const add = (o) => { CALLE.add(o); return o; };
  const plano2 = (w, h, m, x, y, z, ry = 0, rx = 0) => { const p = mesh(new THREE.PlaneGeometry(w, h), m, x, y, z); p.rotation.set(rx, ry, 0); p.castShadow = false; return add(p); };
  const veredaT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#9a9da3"; x.fillRect(0, 0, w, h); x.fillStyle = "#a5a8ad"; x.fillRect(0, 0, w / 2, h / 2); x.fillRect(w / 2, h / 2, w / 2, h / 2); x.fillStyle = "#7d828b"; for (const k of [0, 128]) { x.fillRect(0, k, w, 7); x.fillRect(k, 0, 7, h); } });
  veredaT.wrapS = veredaT.wrapT = THREE.RepeatWrapping; veredaT.repeat.set(26, 2.6);
  plano2(26, 2.6, new THREE.MeshStandardMaterial({ map: veredaT, roughness: 0.92 }), -4, 0.0, 1.3, 0, -Math.PI / 2);
  plano2(26, 7, mat(0x3a3f49, 0.95), -4, -0.1, 6.1, 0, -Math.PI / 2);
  add(caja(26, 0.12, 0.14, mat(0xd9d7c9, 0.8), -4, -0.05, 2.6, 0.01));
  for (let i = -9; i <= 5; i++) plano2(0.9, 0.1, mat(0xefeee5, 0.6), i * 1.8, -0.098, 5.4, 0, -Math.PI / 2);
  // la fachada, la puerta (hueco) y los dos ventanales con el gimnasio adentro
  const facM = mat(0x1c2d4b, 0.85), marcoM = M.navy3;
  add(caja(3.5, 3.9, 0.2, facM, -2.3, 1.95, -0.1, 0.01)); add(caja(3.5, 3.9, 0.2, facM, 2.3, 1.95, -0.1, 0.01)); add(caja(1.1, 1.65, 0.2, facM, 0, 3.075, -0.1, 0.01));
  add(caja(3.5, 0.5, 0.06, M.navy, -2.3, 0.25, 0.02, 0.01)); add(caja(3.5, 0.5, 0.06, M.navy, 2.3, 0.25, 0.02, 0.01));   // el zócalo de la fachada
  for (const s of [-1, 1]) add(caja(0.08, 2.25, 0.24, marcoM, s * 0.55, 1.125, -0.1, 0.01)); add(caja(1.18, 0.08, 0.24, marcoM, 0, 2.25, -0.1, 0.01));
  const vidriera = (fila) => lienzo(760, 560, (x, w, h) => {   // la sala vista desde afuera, plana: pared crema, piso navy, bicis en silueta y la franja verde
    x.fillStyle = "#e8dfc2"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, 60, w, 26); x.fillStyle = "#1f3254"; x.fillRect(0, h - 120, w, 120);
    x.strokeStyle = "#16243d"; x.lineCap = x.lineJoin = "round";
    for (let i = 0; i < 3; i++) { const cx = 130 + i * 250 + fila * 30, by = h - 70; x.lineWidth = 20; x.beginPath(); x.moveTo(cx - 80, by); x.lineTo(cx - 30, by); x.moveTo(cx + 50, by); x.lineTo(cx + 100, by); x.moveTo(cx - 55, by); x.lineTo(cx - 10, by - 130); x.lineTo(cx + 75, by); x.moveTo(cx - 10, by - 130); x.lineTo(cx - 22, by - 215); x.moveTo(cx + 45, by - 60); x.lineTo(cx + 72, by - 240); x.lineTo(cx + 110, by - 262); x.stroke(); x.beginPath(); x.moveTo(cx - 62, by - 220); x.lineTo(cx + 18, by - 220); x.lineWidth = 28; x.stroke(); x.lineWidth = 16; x.beginPath(); x.arc(cx + 62, by - 62, 48, 0, 7); x.stroke(); }
  });
  for (const [s, f] of [[1, 0], [-1, 1]]) {
    plano2(1.9, 1.4, basicoCalle(vidriera(f), 0.16), s * 1.95, 1.45, 0.012);
    for (const [w, h, x, y] of [[1.98, 0.07, 1.95, 2.18], [1.98, 0.07, 1.95, 0.72], [0.07, 1.44, 0.98, 1.45], [0.07, 1.44, 2.92, 1.45], [0.04, 1.44, 1.95, 1.45]]) add(caja(w, h, 0.08, M.cr, s * x, y, 0.03, 0.01));
  }
  const cmT = lienzo(900, 560, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 172); x.fillText("ESTUDIO", w / 2, 140); x.fillText("MAURO", w / 2, 340); x.fillStyle = "#5ce611"; x.fillRect(60, h - 80, w - 120, 28); });
  LETRERO.position.set(XC + 0.53, 3.01, 0); scene.add(LETRERO); LETRERO.add(caja(0.88, 0.57, 0.08, M.navy, 0, 0, 0.06, 0.02)); { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.51), basicoCalle(cmT, 0.35)); p.position.z = 0.105; LETRERO.add(p); }
  // el hall de adentro: pared crema, franja verde, piso y una bici de verdad
  const hall = lienzo(400, 300, (x, w, h) => { x.fillStyle = "#cfc6a8"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, 90, w, 16); x.fillStyle = "#1f3254"; x.fillRect(0, h - 70, w, 70); });
  plano2(4, 3, basicoCalle(hall, 0.1), 0, 1.5, -2.6); plano2(4, 2.6, mat(0x3a3f4a, 0.9), 0, 0.001, -1.4, 0, -Math.PI / 2);
  // el alero
  add(caja(ALERO.x1 - ALERO.x0, 0.08, ALERO.z1, M.navy3, 0, ALERO.y, ALERO.z1 / 2 - 0.02, 0.01)).rotation.x = -0.06;
  add(caja(ALERO.x1 - ALERO.x0 + 0.02, 0.12, 0.05, M.cr, 0, ALERO.y - 0.06, ALERO.z1 - 0.02, 0.01));
  for (const s of [-1, 1]) add(caja(0.05, 0.05, ALERO.z1, M.navy, s * (ALERO.x1 - 0.1), ALERO.y - 0.06, ALERO.z1 / 2, 0.01));
  // macetas con planta a los lados de la vidriera
  const maceta = (x, z, k = 1) => { const m = add(cil(0.17 * k, 0.13 * k, 0.32 * k, M.cr, 20)); m.position.set(x, 0.16 * k, z); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.09 * k; const h = add(mesh(new THREE.SphereGeometry(1, 10, 8), i % 2 ? mat(0x365f28, 0.85) : mat(0x2f7a1c, 0.85), x + Math.cos(a) * r, (0.42 + 0.05 * (i % 3)) * k, z + Math.sin(a) * r)); h.scale.set(0.07 * k, 0.17 * k, 0.05 * k); h.rotation.set(Math.sin(a) * 0.5, a, Math.cos(a) * -0.5); } };
  maceta(-1.25, 0.32, 1.15); maceta(1.3, 0.32, 1.15); maceta(-2.6, 0.35, 1.0);
  // el farol y los árboles en el cordón
  { const fx = -3.6, fz = 2.35; const p = add(cil(0.05, 0.07, 3.6, M.navy, 16)); p.position.set(fx, 1.8, fz); const b = add(cil(0.03, 0.03, 0.7, M.navy, 10)); b.position.set(fx + 0.32, 3.55, fz); b.rotation.z = Math.PI / 2; add(caja(0.34, 0.12, 0.22, M.navy, fx + 0.62, 3.5, fz, 0.03)); }
  for (const [ax, az_] of [[3.4, 2.25], [-6.2, 2.25], [-10.5, 2.25]]) { add(cil(0.07, 0.1, 2.1, mat(0x4a3a2c, 0.9), 10)).position.set(ax, 1.05, az_);
    const copa = add(mesh(new THREE.IcosahedronGeometry(0.85, 1), new THREE.MeshStandardMaterial({ color: 0x3a6a34, roughness: 0.9, flatShading: true }), ax, 2.55, az_)); copa.scale.set(1, 0.85, 1);
    add(caja(0.9, 0.04, 0.9, mat(0x4a4036, 0.9), ax, 0.02, az_, 0.01)); }
  // la cuadra para el lado de -x (P4c, los contraplanos): tres frentes distintos, y la esquina que cierra el fondo
  const frente = (x0, x1, color, h, tol) => { const w = x1 - x0, cx = (x0 + x1) / 2; add(caja(w, h, 0.3, mat(color, 0.88), cx, h / 2, -0.12, 0.01)); add(caja(w, 0.14, 0.42, M.cr2, cx, h - 0.05, -0.06, 0.02));
    add(caja(0.85, 2.05, 0.06, M.navy, x0 + 0.85, 1.02, 0.04, 0.01)); add(caja(w - 2.2, 1.2, 0.05, mat(0x2c4268, 0.4), cx + 0.75, 1.5, 0.05, 0.01)); add(caja(w - 2.05, 0.08, 0.1, M.cr, cx + 0.75, 0.86, 0.06, 0.01));
    if (tol) { const t = add(caja(w - 1.9, 0.06, 0.75, mat(tol, 0.8), cx + 0.75, 2.32, 0.42, 0.01)); t.rotation.x = 0.28; } };
  frente(-7.6, -4.05, 0xd8cdb0, 3.7, 0x3fa60a); frente(-11.4, -7.6, 0x5f7898, 4.3, 0xefeee5); frente(-15.6, -11.4, 0xc9a990, 3.6, 0x1f3254); frente(4.05, 8.6, 0xd8cdb0, 3.9, 0x3fa60a);
  // enfrente (z = 10) y al fondo (x = -17): casas planas con ventanas
  const casa = (cx, cz, w, h, color, ry = 0) => { const g = new THREE.Group(); g.position.set(cx, 0, cz); g.rotation.y = ry; CALLE.add(g); g.add(caja(w, h, 0.4, mat(color, 0.9), 0, h / 2, 0, 0.01)); for (let i = 0; i < Math.floor(w / 1.5); i++) for (let j = 0; j < Math.floor(h / 1.7); j++) g.add(caja(0.7, 0.95, 0.06, j ? mat(0x2c4268, 0.5) : M.navy3, -w / 2 + 0.9 + i * 1.5, 1.1 + j * 1.7, 0.22, 0.01)); };
  const cols = [0xc9bfa2, 0x8296ae, 0xd9d1bb, 0xb0937c, 0x6d86a4];
  for (let i = 0; i < 6; i++) casa(-16 + i * 4.4, 10.2, 4.3, 4.6 + hash(i, 3) * 2.4, cols[i % 5], Math.PI);
  for (let i = 0; i < 3; i++) casa(-17.2, 1.2 + i * 3.6, 3.5, 5.0 + hash(i, 9) * 2, cols[(i + 2) % 5], Math.PI / 2);
  sombras(CALLE);
}
fusionar(CALLE);
const BICI_HALL = crearBici(0, true); BICI_HALL.position.set(XC + 0.15, 0, -1.7); BICI_HALL.rotation.y = 0.7; scene.add(BICI_HALL);
const FAROL_M = new THREE.MeshBasicMaterial({ color: 0xffe2a8 }); const FAROL = caja(0.26, 0.05, 0.16, FAROL_M, XC - 2.98, 3.42, 2.35, 0.02); FAROL.castShadow = false; scene.add(FAROL);
const luzFarol = new THREE.SpotLight(0xffd9a0, 0, 11, 1.05, 0.7, 1.1); luzFarol.position.set(XC - 1.9, 4.0, 3.3); luzFarol.target.position.set(XC - 0.1, 0.9, 0.2); scene.add(luzFarol, luzFarol.target);
// la puerta de vidrio (gira hacia adentro sobre el marco de la derecha), el cartel de inscripciones y el CERRADO de noche
const PUERTA_M = new THREE.Group(); PUERTA_M.position.set(XC + 0.51, 0, -0.06); scene.add(PUERTA_M);
const cartelP = (l1, l2, verde) => lienzo(1000, 560, (x, W, H) => { x.fillStyle = verde ? "#5ce611" : "#efeee5"; x.fillRect(0, 0, W, H); x.strokeStyle = "#0b1220"; x.lineWidth = 26; x.strokeRect(22, 22, W - 44, H - 44); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, l1, 900, 260, W - 110); x.fillText(l1, W / 2, H * 0.29); ajustar(x, l2, 900, 300, W - 110); x.fillText(l2, W / 2, H * 0.67); });
const CART = { ins: cartelP("INSCRIPCIONES", "de 9 a 12", false), ano: cartelP("ANOTATE", "en la web", true) };
const CARTEL = new THREE.Group(); let CART_M, CERRADO;
{ const w = 1.02, h = 2.2, P = new THREE.Group(); P.position.x = -w; PUERTA_M.add(P);
  P.add(caja(w, 0.07, 0.05, M.navy3, w / 2, h - 0.035, 0, 0.01)); P.add(caja(w, 0.07, 0.05, M.navy3, w / 2, 0.035, 0, 0.01));
  for (const x of [0.035, w - 0.035]) P.add(caja(0.07, h, 0.05, M.navy3, x, h / 2, 0, 0.01));
  const v = mesh(new THREE.PlaneGeometry(w - 0.1, h - 0.1), VIDRIO, w / 2, h / 2, 0); v.castShadow = false; P.add(v);
  P.add(caja(0.045, 0.34, 0.07, M.g, 0.13, 0.95, 0.045, 0.015));
  CARTEL.position.set(w / 2, 1.96, 0.035); P.add(CARTEL);
  CARTEL.add(caja(0.94, 0.53, 0.012, M.navy, 0, 0, -0.004, 0.004));
  CART_M = new THREE.MeshBasicMaterial({ map: CART.ins, toneMapped: false }); LUZ_CALLE.push([CART_M, 0.86, 1]);
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.515), CART_M); pl.position.z = 0.006; CARTEL.add(pl);
  for (const s of [-1, 1]) { const ci = caja(0.12, 0.05, 0.004, mat(0xd9d7c9, 0.7), s * 0.41, 0.24, 0.009, 0.002); ci.rotation.z = s * -0.7; CARTEL.add(ci); }   // la cinta
  const ceT = lienzo(600, 200, (x, W, H) => { x.fillStyle = "#c7655b"; x.fillRect(0, 0, W, H); x.strokeStyle = "#efeee5"; x.lineWidth = 12; x.strokeRect(14, 14, W - 28, H - 28); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "CERRADO", 900, 130, W - 70); x.fillText("CERRADO", W / 2, H / 2 + 6); });
  CERRADO = new THREE.Group(); CERRADO.position.set(w / 2, 1.52, 0.05); P.add(CERRADO); CERRADO.add(caja(0.72, 0.25, 0.012, M.navy, 0, 0, -0.008, 0.004)); { const cm = new THREE.MeshBasicMaterial({ map: ceT, toneMapped: false }); LUZ_CALLE.push([cm, 0.85, 1]); const c = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.233), cm); CERRADO.add(c); }
  sombras(PUERTA_M); v.castShadow = false; }

// =====================================================================================================
// LA CASA DE LEANDRO (x = 100): el living de gym-clase-suspendida de noche, con la lámpara de pie y las cosas del gimnasio sin usar
// =====================================================================================================
const XG = 100;
const LIV = new THREE.Group(); LIV.position.set(XG, 0, 0); scene.add(LIV);
const SOFA = { x: 0, z: -0.62, y: 0.36 };
const VEN_LIV = crearVentana(1.05, 0.95); VEN_LIV.position.set(XG - 0.42, 1.98, -1.12); scene.add(sombras(VEN_LIV));
const luzLamp = new THREE.PointLight(0xffd29a, 0, 8, 1.2); luzLamp.position.set(XG + 1.0, 1.75, -0.35); scene.add(luzLamp);
{
  const tabla = lienzo(512, 512, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? "#8c6f4e" : "#957856"; x.fillRect(0, i * 64, w, 64); x.fillStyle = "rgba(50,34,18,0.4)"; x.fillRect(0, i * 64, w, 4); x.fillRect(((i * 197) % 400) + 40, i * 64, 4, 64); } });
  tabla.wrapS = tabla.wrapT = THREE.RepeatWrapping; tabla.repeat.set(4, 3);
  const p = mesh(new THREE.PlaneGeometry(9, 6), new THREE.MeshStandardMaterial({ map: tabla, roughness: 0.85 }), 0, 0, 1.0); p.rotation.x = -Math.PI / 2; p.castShadow = false; LIV.add(p);
  LIV.add(mesh(new THREE.BoxGeometry(9, 3.8, 0.2), mat(0xe6e1cf, 0.92), 0, 1.9, -1.25)); LIV.add(caja(9, 0.12, 0.03, M.cr, 0, 0.06, -1.14, 0.01));
  // la alfombra navy con guarda verde
  LIV.add(mesh(new THREE.CylinderGeometry(1.25, 1.25, 0.012, 48), mat(0x2c4268, 0.95), 0, 0.006, 0.35)); LIV.add(mesh(new THREE.TorusGeometry(1.1, 0.03, 6, 60).rotateX(Math.PI / 2).scale(1, 0.25, 1), M.gd, 0, 0.014, 0.35));
  const so = new THREE.Group(); so.position.set(SOFA.x, 0, SOFA.z); LIV.add(so); const ms = mat(0x1f3254, 0.85), ms2 = mat(0x2c4268, 0.85);
  so.add(caja(1.7, 0.24, 0.8, ms, 0, 0.14, 0, 0.05)); so.add(caja(1.7, 0.66, 0.22, ms, 0, 0.56, -0.3, 0.09));
  for (const s of [-1, 1]) so.add(caja(0.22, 0.52, 0.82, ms, s * 0.85, 0.27, 0, 0.09)); for (const s of [-1, 1]) so.add(caja(0.74, 0.13, 0.6, ms2, s * 0.375, 0.3, 0.08, 0.05));
  for (const s of [-1, 1]) so.add(caja(0.72, 0.42, 0.13, ms2, s * 0.375, 0.6, -0.17, 0.06)); 
  // la lámpara de pie (la luz del plano), a la derecha
  LIV.add(mesh(new THREE.CylinderGeometry(0.17, 0.19, 0.04, 24), M.navy, 1.12, 0.02, -0.75)); LIV.add(mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.7, 10), M.navy, 1.12, 0.87, -0.75));
  // el cuadro grande, la mesita con la planta y, abajo a la izquierda, la caja de championes y el bolso nuevos
  const cuT = lienzo(520, 640, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(260, 250, 130, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.beginPath(); x.moveTo(0, 520); x.lineTo(170, 300); x.lineTo(280, 430); x.lineTo(380, 340); x.lineTo(520, 510); x.lineTo(520, 640); x.lineTo(0, 640); x.closePath(); x.fill(); });
  LIV.add(caja(0.62, 0.76, 0.04, M.cr, 0.62, 2.02, -1.13, 0.01)); LIV.add(plano(0.55, 0.69, cuT, 0.62, 2.02, -1.105));
  LIV.add(caja(0.42, 0.18, 0.26, M.cr, -0.92, 0.09, 0.42, 0.015)); LIV.add(caja(0.44, 0.06, 0.28, M.g, -0.92, 0.2, 0.42, 0.015));
  const bo = new THREE.Group(); bo.position.set(0.98, 0.17, 0.36); bo.rotation.y = -0.35; LIV.add(bo); const bc = mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.5, 24).rotateZ(Math.PI / 2), M.navy3); bo.add(bc); for (const s of [-1, 1]) bo.add(mesh(new THREE.CylinderGeometry(0.164, 0.164, 0.045, 24).rotateZ(Math.PI / 2), M.g, s * 0.13, 0, 0)); bo.add(mesh(new THREE.TorusGeometry(0.13, 0.014, 6, 24, Math.PI), M.cr, 0, 0.12, 0.02));
  sombras(LIV);
}
fusionar(LIV);
{ const pan = mesh(new THREE.CylinderGeometry(0.16, 0.26, 0.3, 36, 1, true), new THREE.MeshStandardMaterial({ color: 0xf3ead2, roughness: 0.8, side: THREE.DoubleSide, emissive: 0xffd9a0, emissiveIntensity: 0.85 }), XG + 1.12, 1.82, -0.75); pan.castShadow = false; scene.add(pan); }
// el almohadón verde apagado: queda girando cuando Leandro sale corriendo
const ALMO = new THREE.Group(); scene.add(ALMO); { ALMO.add(caja(0.42, 0.4, 0.14, mat(0x4d8a34, 0.9), 0, 0, 0, 0.065)); ALMO.add(caja(0.43, 0.05, 0.145, M.cr, 0, 0.02, 0, 0.02)); sombras(ALMO); }

// =====================================================================================================
// LOS OBJETOS DE ESTE REEL
// =====================================================================================================
// ---- la etiqueta de la ropa nueva: lámina crema con borde navy, el hilo y el código de barras. Origen en el ojal (arriba) ----
const ETQ_W = 0.15, ETQ_H = 0.215;
const etqT = lienzo(300, 430, (x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#fffdf4"; x.beginPath(); x.roundRect(14, 14, w - 28, h - 28, 16); x.fill(); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w / 2, 52, 17, 0, 7); x.fill(); x.fillStyle = "#5ce611"; x.fillRect(14, 92, w - 28, 118); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "NUEVA", 900, 84, w - 50); x.fillText("NUEVA", w / 2, 154); for (let i = 0, X = 42; X < w - 50; i++) { const a = 5 + ((i * 7) % 4) * 4; x.fillRect(X, 238, a, 128); X += a + 7; } });
function crearEtiqueta() {
  const g = new THREE.Group();
  const c = new THREE.Mesh(rbox(ETQ_W, ETQ_H, 0.008, 0.004), new THREE.MeshStandardMaterial({ color: C.navy, roughness: 0.7 })); c.position.y = -ETQ_H / 2 - 0.05; g.add(c);
  for (const s of [1, -1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(ETQ_W, ETQ_H), new THREE.MeshStandardMaterial({ map: etqT, roughness: 0.7 })); p.position.set(0, -ETQ_H / 2 - 0.05, s * 0.0055); if (s < 0) p.rotation.y = Math.PI; g.add(p); }
  const h = cil(0.0035, 0.0035, 0.085, mat(0xefeee5, 0.6), 6); h.position.y = -0.035; g.add(h); sombras(g); return g;
}
const ETQ = crearEtiqueta(); scene.add(ETQ);        // la que cuelga (o la que tiene Mauro en los dedos)
const HILO = cil(0.0035, 0.0035, 1, mat(0xefeee5, 0.6), 6); scene.add(HILO);      // el hilo que se estira con el tirón
// ---- los bizcochos: el de Leandro (medialuna, cañoncito, de grasa) y la medialuna mordida del cierre ----
const BIZ = { med: crearBizcocho("med"), can: crearBizcocho("can"), gra: crearBizcocho("gra") };
for (const k in BIZ) { BIZ[k].scale.setScalar(k === "gra" ? 2.3 : 1.9); scene.add(BIZ[k]); }
const MED2 = new THREE.Group(); scene.add(MED2);   // la mordida: la medialuna sin una punta, con la miga a la vista
{ const m = crearBizcocho("med"); const hijos = [...m.children].filter((o) => o.isMesh); for (const o of hijos.slice(5)) m.remove(o); MED2.add(m); const mig = mat(0xf6e7bd, 0.95), u = hijos[4].position; for (const [dx, dy, dz, r] of [[0.012, 0, -0.006, 0.02], [0.006, 0.01, 0.008, 0.015], [0.014, -0.006, 0.004, 0.014]]) { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8), mig); b.position.set(u.x + dx, u.y + dy, u.z + dz); MED2.add(b); } sombras(MED2); MED2.scale.setScalar(2.1); }
// ---- los celulares 3D ----
const celT = (hora, verde) => lienzo(300, 600, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#efeee5"; x.font = F(900, 86); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(hora, w / 2, 80); x.fillStyle = verde ? "#5ce611" : "#ffffff"; rr(x, 24, 200, w - 48, 170, 24); x.fillStyle = "#16243d"; for (let i = 0; i < 3; i++) x.fillRect(46, 235 + i * 44, i === 2 ? 110 : 200, 18); x.fillStyle = verde ? "#16243d" : "#d9d7c9"; rr(x, 24, 410, w - 48, 130, 24); });
const CEL_L = crearCelular(celT("23:40", true), MARCA.cr, 0.075, 0.155); CEL_L.scale.setScalar(1.45); scene.add(CEL_L);
const CEL_L2 = crearCelular(celT("23:43", true), MARCA.cr, 0.075, 0.155); CEL_L2.scale.setScalar(1.45); scene.add(CEL_L2);
const celAviso = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.font = F(900, 92); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("23:43", w / 2, 110); x.fillStyle = "#5ce611"; rr(x, 18, 210, w - 36, 200, 28); x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText("$ 1.900 ✓", w / 2, 315); });
const celLunes = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 110); x.fillStyle = "#5ce611"; rr(x, 16, 150, w - 32, 330, 28); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 70); x.fillText("Este", w / 2, 220); x.fillText("lunes", w / 2, 300); x.font = F(900, 60); x.fillText("19:00 ✓", w / 2, 400); });
const CEL_M = crearCelular(celAviso, MARCA.g, 0.075, 0.155); CEL_M.scale.setScalar(1.45); scene.add(CEL_M);     // el de Mauro: en la mesita y de mañana
const CEL_M3 = crearCelular(celLunes, MARCA.g, 0.075, 0.155); CEL_M3.scale.setScalar(1.9); scene.add(CEL_M3);     // el de Mauro en Q3: "Este lunes, 19:00 ✓"
const MATE = crearMate(); scene.add(MATE);
// el banquito al lado de la bici de Mauro, donde queda la medialuna mordida (Q4)
const BANCO = new THREE.Group(); BANCO.position.set(-0.62, TAR.h, -3.95); scene.add(BANCO);
{ BANCO.add(caja(0.36, 0.05, 0.36, M.cr, 0, 0.72, 0, 0.02)); for (const [x, z] of [[-0.14, -0.14], [0.14, -0.14], [-0.14, 0.14], [0.14, 0.14]]) BANCO.add(caja(0.035, 0.7, 0.035, M.navy3, x, 0.35, z, 0.008)); BANCO.add(caja(0.26, 0.008, 0.26, M.blanco, 0, 0.75, 0, 0.002)); sombras(BANCO); }

// =====================================================================================================
// LOS PERSONAJES: Leandro (de gimnasio y con campera), Mauro (de gimnasio y en pijama) y los socios
// =====================================================================================================
const nucaMechas = (per, color) => { const pm = mat(color, 0.8), g = new THREE.IcosahedronGeometry(1, 1); let sd = 5; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 46; i++) { const a = Math.PI * (0.5 + 1.0 * rnd()), e = 0.35 + 1.45 * rnd(); const p = V3(Math.sin(a) * Math.sin(e), Math.cos(e), Math.cos(a) * Math.sin(e)).multiplyScalar(0.309); const m = mesh(g, pm, p.x, 0.296 + p.y, p.z); m.scale.setScalar(0.045 + 0.025 * rnd()); m.castShadow = false; per.cabeza.add(m); } };
const LEA = { ...ELENCO.leandro, mejillasBajas: true, labioContorno: true, dedos: true, parpadeoCada: 999, parpadeosExtra: [] };
// de gimnasio: remera crema con la franja verde, pantalón deportivo navy, vincha verde, championes blancos. Todo nuevo.
const leandroG = crearPersonaje({ ...LEA, campera: null, camisa: 0xf6f4ea, mangas: "cortas", cuello: MARCA.g, cuelloFino: true, cuelloBotones: false, cuelloAlto: 0.05, franja: null, pantalon: 0x1f3254, zapatos: 0xffffff });
nucaMechas(leandroG, 0x4e3424);
{ // la franja verde bien abajo del pecho (el texto de la etiqueta queda limpio arriba) y las tiras del pantalón
  for (const [y, r] of [[0.1, 0.243]]) { const f = mesh(new THREE.TorusGeometry(r, 0.02, 8, 48), mat(MARCA.g, 0.5), 0, y, 0); f.rotation.x = Math.PI / 2; f.scale.set(1, 0.86, 1); f.castShadow = false; leandroG.cuerpo.add(f); } }
const VINCHA_L = mesh(new THREE.TorusGeometry(0.296, 0.03, 10, 44), mat(MARCA.g, 0.8), 0, 0.36, -0.01); VINCHA_L.rotation.x = Math.PI / 2 - 0.3; VINCHA_L.scale.set(1.03, 1.04, 0.95); VINCHA_L.castShadow = false; leandroG.cabeza.add(VINCHA_L);
// transpirado (Q4): mejillas coloradas y gotas en la frente y las sienes
const SUDOR = new THREE.Group(); leandroG.cabeza.add(SUDOR);
{ const gm = new THREE.MeshStandardMaterial({ color: 0xbfe0f2, roughness: 0.05, transparent: true, opacity: 0.9 }), ro = new THREE.MeshStandardMaterial({ color: 0xe0604e, roughness: 0.8, transparent: true, opacity: 0.4, depthWrite: false });
  const en_ = (az, el, k) => V3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(0.3 * k).add(V3(0, 0.276, 0));
  for (const [az, el, s] of [[-1.02, 0.16, 0.019], [1.0, 0.1, 0.02], [-1.12, -0.22, 0.017], [0.82, -0.5, 0.017], [-0.62, -0.58, 0.018]]) { const m = mesh(new THREE.SphereGeometry(1, 12, 10), gm); m.position.copy(en_(az, el, 1.02)); m.scale.set(s * 0.8, s * 1.35, s * 0.6); m.castShadow = false; SUDOR.add(m); }
  void ro; for (const s of []) { const m = mesh(new THREE.SphereGeometry(1, 16, 10), ro); m.position.copy(en_(s * 0.62, -0.2, 0.985)); m.lookAt(leandroG.cabeza.localToWorld(en_(s * 0.62, -0.2, 2))); m.scale.set(0.075, 0.055, 0.02); m.castShadow = false; SUDOR.add(m); } }
const leandroC = crearPersonaje({ ...LEA }); nucaMechas(leandroC, 0x4e3424);
// el pijama a rayas de Mauro
const RAYAS = lienzo(512, 64, (x, w, h) => { for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? "#efeee5" : "#2c4268"; x.fillRect(i * 32, 0, 32, h); } });
RAYAS.wrapS = RAYAS.wrapT = THREE.RepeatWrapping; RAYAS.repeat.set(3, 1);
const mauroP = crearPersonaje({ ...ELENCO.mauro, auriculares: null, peinado: "texturado", texturaAlto: 0.95, mangas: "largas", camisa: 0xfffffe, cuello: MARCA.cr, cuelloFino: true, cuelloAlto: 0.05, franja: null, pantalon: MARCA.navy2, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeosExtra: [] });
mauroP.raiz.traverse((o) => { if (o.isMesh && o.material.color?.getHex() === 0xfffffe && !o.material.map) { o.material.map = RAYAS; o.material.color.set(0xffffff); o.material.needsUpdate = true; } });
nucaMechas(mauroP, 0x231a16);
const mauroG = crearPersonaje({ ...ELENCO.mauro, auriculares: null, peinado: "corto", cortoMechas: true, franja: null, labioContorno: true, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
{ const f = mesh(new THREE.TorusGeometry(0.222, 0.011, 6, 40, Math.PI * 0.9), mat(MARCA.g, 0.5), 0, 0.33, 0); f.rotation.set(Math.PI / 2, 0, Math.PI * 0.05); f.scale.set(1, 0.875, 2.6); f.castShadow = false; mauroG.cuerpo.add(f); }
mauroG.cuerpo.add(crearToallaCuello(1.0, { color: 0xf3f1e8, rayaC: 0xf3f1e8, franjas: [], flecos: false }));
// los auriculares con micrófono: solo en la clase
const AUR = new THREE.Group(); mauroG.cabeza.add(AUR);
{ const R0 = 0.3, CC0 = R0 * 0.92, am = mat(MARCA.navy, 0.35), ag = mat(MARCA.g, 0.45);
  AUR.add(mesh(new THREE.TorusGeometry(R0 * 1.11, 0.011, 8, 40, Math.PI), am, 0, CC0 + 0.005, -0.01));
  for (const s2 of [-1, 1]) { const copa = mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.032, 24), ag, s2 * R0 * 1.04, CC0 - 0.03, -0.005); copa.rotation.z = Math.PI / 2; AUR.add(copa); }
  AUR.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(R0 * 1.06, CC0 - 0.06, 0.01), V3(R0 * 1.1, CC0 - 0.16, R0 * 0.6), V3(R0 * 0.46, CC0 - 0.13, R0 * 1.1)]), 20, 0.0065, 6), am));
  AUR.add(mesh(new THREE.SphereGeometry(0.017, 10, 8), am, R0 * 0.44, CC0 - 0.13, R0 * 1.11)); }
const ROPA = { cr: MARCA.cr, navyC: 0x2c4268, verdeA: 0x365f28, navy3: MARCA.navy3, celeste: 0xb9cde0, cr2: MARCA.cr2 };
const muj = { cejaFina: true, pestanas: 0x1a1414, labiosPegados: true };
const RELLENO = [
  { nombre: "A", piel: PIEL.media, pelo: PELO.castaño, peinado: "coleta", cejasColor: 0x4a3222, ...muj, labios: 0xa8484f, camisa: ROPA.navyC, pantalon: MARCA.navy, alto: 0.95 },
  { nombre: "B", piel: PIEL.morena, pelo: PELO.negro, peinado: "texturado", texturaAlto: 0.5, cejasColor: 0x1e1a18, camisa: ROPA.celeste, pantalon: MARCA.navy2, alto: 1.02 },
  { nombre: "C", piel: PIEL.clara, pelo: PELO.rubio, peinado: "mediaCola", cejasColor: 0x8a6a40, ...muj, labios: 0xb5555a, camisa: ROPA.verdeA, pantalon: MARCA.navy, alto: 0.96 },
  { nombre: "D", piel: PIEL.trigueña, pelo: 0x3b2a22, peinado: "corto", cejasColor: 0x2a2220, barba: 0x2a2220, barbaLarga: 0.3, barbaOpacidad: 0.4, camisa: ROPA.navyC, pantalon: 0x3a3f4a, alto: 1.03 },
  { nombre: "E", piel: PIEL.clara, pelo: PELO.canoso, peinado: "corto", cejasColor: 0xb9b6b0, camisa: ROPA.celeste, pantalon: MARCA.navy2, alto: 1.0 },
  { nombre: "F", piel: PIEL.morena, pelo: PELO.negro, peinado: "coletaAlta", sinFlequillo: true, cejasColor: 0x1e1a18, ...muj, labios: 0x8e3f3c, camisa: ROPA.cr2, pantalon: MARCA.navy, alto: 0.95 },
  { nombre: "G", piel: PIEL.media, pelo: PELO.castaño, peinado: "texturado", texturaAlto: 0.8, cejasColor: 0x4a3222, camisa: ROPA.verdeA, pantalon: MARCA.navy, alto: 1.0 },
  { nombre: "H", piel: PIEL.trigueña, pelo: 0x6b4429, peinado: "melena", cejasColor: 0x4a3222, ...muj, labios: 0xa8484f, camisa: ROPA.navyC, pantalon: MARCA.navy2, alto: 0.95 },
  { nombre: "I", piel: PIEL.clara, pelo: PELO.negro, peinado: "texturado", texturaAlto: 0.4, cejasColor: 0x2a2220, camisa: ROPA.cr2, pantalon: MARCA.navy, alto: 1.0 },
  { nombre: "J", piel: PIEL.media, pelo: PELO.gris, peinado: "pelado", cejasColor: 0x5a5550, camisa: ROPA.celeste, pantalon: MARCA.navy2, alto: 1.02 },
  { nombre: "K", piel: PIEL.morena, pelo: PELO.negro, peinado: "rulos", cejasColor: 0x1e1a18, ...muj, labios: 0x8e3f3c, camisa: ROPA.verdeA, pantalon: MARCA.navy, alto: 0.96 },
  { nombre: "L", piel: PIEL.clara, pelo: 0x8a4a2a, peinado: "coletaAlta", cejasColor: 0x6a3a22, ...muj, labios: 0xb5555a, camisa: ROPA.navyC, pantalon: MARCA.navy2, alto: 0.95 },
].map((c) => crearPersonaje({ ...DEFECTO, mangas: "cortas", cuelloFino: true, cuelloBotones: false, cuelloAlto: 0.05, zapatos: MARCA.cr, nariz: 0.05, ...c, parpadeoCada: 999 }));
const TODOS = [leandroG, leandroC, mauroP, mauroG, ...RELLENO];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
SUDOR.traverse((o) => { o.castShadow = false; });
// en la clase (Q4, C): Leandro en la 5; los demás en estas bicis (la 14 queda libre)
const EN_BICI = [[RELLENO[0], 6], [RELLENO[1], 7], [RELLENO[2], 11], [RELLENO[3], 10], [RELLENO[4], 12], [RELLENO[5], 8], [RELLENO[6], 9], [RELLENO[7], 1], [RELLENO[8], 2], [RELLENO[9], 13], [RELLENO[10], 3], [RELLENO[11], 4]];
// el reloj pulsera de Leandro (P3b: mira la hora)
{ const w = new THREE.Group(); w.position.set(0, 0.035, 0); leandroG.mano("I").add(w); w.add(mesh(new THREE.TorusGeometry(0.05, 0.016, 8, 24).rotateX(Math.PI / 2), M.navy)); const c = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.016, 20), M.cr, 0.056, 0, 0); c.rotation.z = Math.PI / 2; w.add(c); }
// (r1 A1) la mano ABIERTA de Leandro: palma, cuatro dedos separados y el pulgar afuera. Ocupa el lugar del índice del módulo (dedoI/dedoD: 0 puño, 1
// abierta); la palma se orienta en abrirMano (08-render)
for (const p of [leandroG, leandroC]) for (const b of p.brazos) {
  const m = b.mano.children[0].material; b.cerrada = b.mano.children.filter((o) => o !== b.dedo && o.isMesh && o !== b.mano.children[0]); while (b.dedo.children.length) b.dedo.remove(b.dedo.children[0]);
  b.dedo.position.set(0, 0, 0); const g = new THREE.Group(); g.scale.setScalar(1.35); b.dedo.add(g);
  g.add(mesh(rbox(0.122, 0.11, 0.042, 0.02), m, 0, -0.055, 0));
  const D = (x, y, a, L, r) => { const f = new THREE.Group(); f.position.set(x, y, 0); f.rotation.z = a; g.add(f); f.add(mesh(new THREE.CylinderGeometry(r * 0.92, r, L, 12), m, 0, -L / 2, 0)); f.add(mesh(new THREE.SphereGeometry(r * 0.94, 12, 10), m, 0, -L, 0)); f.add(mesh(new THREE.SphereGeometry(r, 12, 10), m, 0, 0, 0)); };
  const s = b.s; D(s * 0.045, -0.1, s * 0.26, 0.085, 0.0165); D(s * 0.016, -0.108, s * 0.08, 0.1, 0.0172); D(s * -0.014, -0.106, s * -0.1, 0.094, 0.0168); D(s * -0.043, -0.097, s * -0.3, 0.072, 0.0152); D(s * 0.05, -0.035, s * 0.98, 0.082, 0.02);
  { const un = mat(0xfbe3d2, 0.35); g.children.filter((f) => f.isGroup).forEach((f, i) => { const u = mesh(new THREE.SphereGeometry(1, 12, 8), un, 0, -[0.085, 0.1, 0.094, 0.072, 0.082][i], -0.0135); u.scale.set(0.0095, 0.0125, 0.005); f.add(u); }); for (const [x, y] of [[0.042, -0.098], [0.014, -0.106], [-0.014, -0.104], [-0.041, -0.095]]) { const k = mesh(new THREE.SphereGeometry(1, 12, 8), m, s * x, y, -0.012); k.scale.set(0.015, 0.014, 0.0125); g.add(k); } }   // (r2 B4) uñas y nudillos en el dorso: de espaldas se lee como dorso
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
}
// (r1 B8) la espalda del celular de Mauro: el módulo de la cámara y un borde
{ const w = new THREE.Group(); CEL_M.add(w); w.add(caja(0.03, 0.036, 0.006, M.navy, 0.017, 0.053, -0.0085, 0.003)); for (const y of [0.061, 0.045]) w.add(mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.004, 14).rotateX(Math.PI / 2), M.cr, 0.017, y, -0.0125)); w.add(caja(0.024, 0.005, 0.003, M.navy, 0, -0.03, -0.0075, 0.001)); }
// (r1 M3) el rubor de la clase: el de la propia cara, más colorado (el módulo lo esconde del lado de atrás)
const RUBOR = []; leandroG.cabeza.traverse((o) => { if (o.isMesh && o.material.transparent && Math.abs(o.material.opacity - 0.55) < 0.01 && !RUBOR.includes(o.material)) RUBOR.push(o.material); });
const GOTAS_L = SUDOR.children.filter((o) => o.isMesh);
// (r2 B3) los pliegues de los dedos, adentro del puño (de arriba sobresalían como garritas)
for (const p of [leandroG, leandroC, mauroG]) for (const b of p.brazos) for (const o of b.mano.children) if (o.isMesh && Math.abs(o.scale.x - 0.004) < 1e-6) { o.scale.set(0.003, 0.014, 0.003); o.position.y = -0.092; o.position.z = 0.0355; }
