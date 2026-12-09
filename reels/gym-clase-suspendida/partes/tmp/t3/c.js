
// =====================================================================================================
// LA LLUVIA (función pura del tiempo): trazos instanciados en la calle; textura animada en las ventanas
// =====================================================================================================
const hash = (i, k) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
// la lluvia de la calle: n trazos gruesos (cajas finas), caída y = H - mod(y0 + v t, H), un poco ladeada por el viento
function crearLluvia(n, caja, { largo = 0.42, grueso = 0.016, v = 7.2, color = 0xdbe5f0, op = 0.55, ladeo = 0.12 } = {}) {
  const g = new THREE.BoxGeometry(grueso, largo, grueso);
  const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, depthWrite: false });
  const im = new THREE.InstancedMesh(g, m, n); im.frustumCulled = false; im.castShadow = false; im.receiveShadow = false; scene.add(im);
  const o = new THREE.Object3D();
  im.userData.poner = (t) => {
    const { x0, x1, z0, z1, y0 = 0, H } = caja;
    for (let i = 0; i < n; i++) {
      const x = x0 + hash(i, 1) * (x1 - x0), z = z0 + hash(i, 2) * (z1 - z0), vv = v * (0.85 + 0.3 * hash(i, 4));
      const y = y0 + H - ((hash(i, 3) * H + vv * t) % H);
      o.position.set(x + (H - (y - y0)) * ladeo * 0.25, y, z); o.rotation.set(0, 0, ladeo); o.updateMatrix(); im.setMatrixAt(i, o.matrix);
    }
    im.instanceMatrix.needsUpdate = true;
  };
  return im;
}
// la ventana con lluvia: el vidrio es un canvas que se redibuja por cuadro (30 fps): cielo gris plano, trazos gruesos y gotas
function crearVidrioLluvia(W, H, { cielo = "#56657a", traz = "rgba(226,234,243,0.75)", gota = "rgba(226,234,243,0.9)", n = 26 } = {}) {
  const tex = lienzo(W, H, () => {}); let cuadro = -1;
  tex.userData.poner = (t) => {
    const f = Math.floor(t * 30); if (f === cuadro) return; cuadro = f;
    const x = tex.userData.x; x.fillStyle = cielo; x.fillRect(0, 0, W, H);
    x.strokeStyle = traz; x.lineWidth = Math.max(4, W / 70); x.lineCap = "round";
    for (let i = 0; i < n; i++) { const L = H * (0.16 + 0.1 * hash(i, 5)), px = hash(i, 6) * W, v = H * (1.6 + hash(i, 7)), py = ((hash(i, 8) * (H + L) + v * t) % (H + L)) - L; x.beginPath(); x.moveTo(px, py); x.lineTo(px - L * 0.12, py + L); x.stroke(); }
    x.fillStyle = gota; for (let i = 0; i < 14; i++) { const px = hash(i, 9) * W, py = ((hash(i, 10) * H + H * 0.08 * t * hash(i, 11)) % H); x.beginPath(); x.arc(px, py, Math.max(4, W / 55) * (0.7 + 0.5 * hash(i, 12)), 0, 7); x.fill(); }
    tex.needsUpdate = true;
  };
  return tex;
}
// una ventana armada: marco navy, travesaños, alféizar crema y el vidrio con lluvia (material básico: se lee igual con poca luz)
function crearVentana(w, h, vidrioTex, { marco = M.navy, alfeizar = M.cr2 } = {}) {
  const g = new THREE.Group();
  g.add(caja(w + 0.14, h + 0.14, 0.06, marco, 0, 0, 0, 0.02));
  const v = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: vidrioTex, toneMapped: false })); v.position.z = 0.035; g.add(v);
  g.add(caja(0.05, h, 0.03, marco, 0, 0, 0.05, 0.01)); g.add(caja(w, 0.05, 0.03, marco, 0, 0, 0.05, 0.01));
  g.add(caja(w + 0.3, 0.06, 0.16, alfeizar, 0, -h / 2 - 0.1, 0.06, 0.02));
  return g;
}
const VIDRIOS = [];
// la ventana de la sala (pared +x, de mañana y de noche)
const VID_SALA = crearVidrioLluvia(256, 256, { cielo: "#6c7a8e", n: 18 }); VIDRIOS.push(VID_SALA);
{ const v = crearVentana(1.3, 1.2, VID_SALA); v.position.set(XR - 0.04, 1.75, -2.95); v.rotation.y = -Math.PI / 2; scene.add(sombras(v)); }
// los charquitos debajo de las bicis de la parte 1 (P4): discos oscuros brillantes
const CHARCO_M = new THREE.MeshStandardMaterial({ color: 0x2a3140, roughness: 0.06, metalness: 0.1 });
const CHARQUITOS = new THREE.Group(); scene.add(CHARQUITOS);

// =====================================================================================================
// EL DORMITORIO DE MAURO (x = -30; el de reels/por-que-el-mozo): pared crema, piso de madera, la cama con la frazada navy y
// la guarda verde, la mesita de luz con el velador y el despertador digital en 6:10, la ventana con lluvia
// =====================================================================================================
const XD = -30, PARED_Z = -2.1;
const DORM = new THREE.Group(); DORM.position.set(XD, 0, 0); scene.add(DORM);
const VID_DORM = crearVidrioLluvia(256, 280, { cielo: "#2b3547", traz: "rgba(190,204,222,0.7)", gota: "rgba(200,214,230,0.85)", n: 22 }); VIDRIOS.push(VID_DORM);
const CAMA = { x: 0.0, w: 1.4, z0: PARED_Z + 0.08, largo: 2.1, colchon: 0.55 };
const MESITA = { x: 1.25, z: PARED_Z + 0.4 };
let FRAZADA;
{
  DORM.add(mesh(new THREE.BoxGeometry(7, 3.4, 0.1), mat(0xe6dfcc, 0.92), 0, 1.7, PARED_Z - 0.05));
  DORM.add(mesh(new THREE.BoxGeometry(0.1, 3.4, 6), mat(0xd9d1bb, 0.92), -2.6, 1.7, PARED_Z + 3));
  DORM.add(caja(7, 0.12, 0.04, mat(0xd9d7c9, 0.7), 0, 0.06, PARED_Z + 0.02, 0.01));
  const tabla = lienzo(512, 512, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? "#c9b08a" : "#cdb591"; x.fillRect(0, i * 64, w, 64); x.fillStyle = "rgba(100,70,40,0.3)"; x.fillRect(0, i * 64, w, 4); x.fillRect(((i * 197) % 400) + 40, i * 64, 4, 64); } });
  tabla.wrapS = tabla.wrapT = THREE.RepeatWrapping; tabla.repeat.set(3.5, 2.5);
  const pis = mesh(new THREE.PlaneGeometry(7, 6), new THREE.MeshStandardMaterial({ map: tabla, roughness: 0.75 }), 0, 0.002, PARED_Z + 3); pis.rotation.x = -Math.PI / 2; pis.castShadow = false; DORM.add(pis);
  // la ventana (a la izquierda de la cama), con lluvia
  const ven = crearVentana(1.0, 1.1, VID_DORM); ven.position.set(-1.45, 1.6, PARED_Z + 0.03); DORM.add(ven);
  // un cuadrito navy con un círculo verde sobre la cama (que la pared no quede lisa)
  DORM.add(caja(0.56, 0.42, 0.03, M.navy2, 0.0, 1.85, PARED_Z + 0.02, 0.01)); DORM.add(mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.01, 24).rotateX(Math.PI / 2), M.g, 0.08, 1.88, PARED_Z + 0.04));
  // la cama: respaldo navy3, base, colchón, almohada, la frazada navy con la guarda verde y la sábana doblada
  const cama = new THREE.Group(); cama.position.set(CAMA.x, 0, 0); DORM.add(cama);
  const md = mat(0x8a6a4a, 0.6), zc = CAMA.z0 + 0.1 + CAMA.largo / 2;
  cama.add(caja(CAMA.w + 0.12, 1.1, 0.08, M.navy3, 0, 0.55, CAMA.z0 + 0.04, 0.03));
  cama.add(caja(CAMA.w + 0.06, 0.25, CAMA.largo, md, 0, 0.17, zc, 0.03));
  cama.add(caja(CAMA.w, 0.24, CAMA.largo - 0.04, mat(0xf3f1e8, 0.8), 0, 0.4, zc, 0.06));
  cama.add(caja(0.62, 0.16, 0.4, mat(0xffffff, 0.75), -0.34, CAMA.colchon + 0.07, CAMA.z0 + 0.3, 0.07));
  cama.add(caja(0.62, 0.16, 0.4, mat(0xffffff, 0.75), 0.34, CAMA.colchon + 0.07, CAMA.z0 + 0.3, 0.07));
  FRAZADA = new THREE.Group(); FRAZADA.position.set(0, CAMA.colchon + 0.08, CAMA.z0 + 1.35); cama.add(FRAZADA);
  FRAZADA.add(caja(CAMA.w + 0.1, 0.16, 1.45, mat(0x16243d, 0.85), 0, 0, 0.05, 0.07));
  FRAZADA.add(caja(CAMA.w + 0.11, 0.165, 0.09, M.g, 0, 0.0, -0.35, 0.04));
  FRAZADA.add(caja(CAMA.w + 0.12, 0.18, 0.18, mat(0xf2f0e6, 0.8), 0, 0.01, -0.68, 0.08));
  // la mesita de luz a la derecha de la cama, con el velador (pantalla crema que brilla, aro verde) y el despertador
  const me = new THREE.Group(); me.position.set(MESITA.x, 0, MESITA.z); DORM.add(me);
  me.add(caja(0.56, 0.6, 0.48, md, 0, 0.3, 0, 0.03)); me.add(caja(0.6, 0.04, 0.52, mat(0xa88560, 0.5), 0, 0.62, 0, 0.015));
  me.add(caja(0.46, 0.2, 0.02, mat(0xa88560, 0.5), 0, 0.38, 0.245, 0.01)); me.add(mesh(new THREE.SphereGeometry(0.025, 12, 8), M.navy, 0, 0.38, 0.26));
  const lamp = new THREE.Group(); lamp.position.set(0.12, 0.64, -0.12); me.add(lamp);
  lamp.add(mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.05, 28), M.navy2, 0, 0.025, 0)); lamp.add(mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.32, 12), M.navy2, 0, 0.2, 0));
  const pan = mesh(new THREE.CylinderGeometry(0.12, 0.2, 0.22, 36, 1, true), new THREE.MeshStandardMaterial({ color: 0xf3ead2, roughness: 0.8, side: THREE.DoubleSide, emissive: 0xffd9a0, emissiveIntensity: 0.9 }), 0, 0.42, 0); pan.castShadow = false; lamp.add(pan);
  const aro = mesh(new THREE.TorusGeometry(0.2, 0.016, 8, 40), M.g, 0, 0.31, 0); aro.rotation.x = Math.PI / 2; lamp.add(aro);
  sombras(DORM); pan.castShadow = false;
}
fusionar(DORM);
// el despertador digital (caja navy3, dígitos verdes de 7 segmentos, la misma letra del reloj de la sala): 06:10
const DESP = new THREE.Group(); DESP.position.set(XD + MESITA.x - 0.12, 0.64, MESITA.z + 0.08); DESP.rotation.y = -0.55; scene.add(DESP);
const despT = lienzo(640, 240, (x, w, h) => dibujarReloj(x, w, h, 6, 10));
{ const c = caja(0.3, 0.13, 0.1, M.navy3, 0, 0.065, 0, 0.025); c.rotation.x = -0.12; DESP.add(c); const p = plano(0.27, 0.1, despT, 0, 0.068, 0.051, true); p.rotation.x = -0.12; DESP.add(p); sombras(DESP); }
const luzVelador = new THREE.PointLight(0xffc98a, 0, 6, 1.3); luzVelador.position.set(XD + MESITA.x + 0.12, 1.15, MESITA.z - 0.1); scene.add(luzVelador);
const luzVentana = new THREE.DirectionalLight(0x9fb4d6, 0); luzVentana.position.set(XD - 1.5, 2.5, 2.5); luzVentana.target.position.set(XD, 0.8, -1); scene.add(luzVentana, luzVentana.target);

// =====================================================================================================
// LA CALLE (x = 60): la fachada de Estudio Mauro (la de gym-prueba) de mañana bajo la lluvia: la puerta de vidrio CERRADA con
// el cartelito CERRADO, el alero, la vereda mojada con charcos, el farol y el árbol. Solo el lado de Mauro.
// =====================================================================================================
const XC = 60;
const CALLE = new THREE.Group(); CALLE.position.set(XC, 0, 0); scene.add(CALLE);
const VIDRIO = new THREE.MeshBasicMaterial({ color: 0xcfe0e8, transparent: true, opacity: 0.16, depthWrite: false });
const ALERO = { x0: -1.75, x1: 1.75, z1: 1.25, y: 2.42 };
{
  const add = (o) => { CALLE.add(o); return o; };
  const plano2 = (w, h, m, x, y, z, ry = 0, rx = 0) => { const p = mesh(new THREE.PlaneGeometry(w, h), m, x, y, z); p.rotation.set(rx, ry, 0); p.castShadow = false; return add(p); };
  // la vereda mojada (baldosas grises, roughness baja: refleja plano), el cordón y la calle
  const veredaT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#6f7480"; x.fillRect(0, 0, w, h); x.fillStyle = "#5d626d"; x.fillRect(0, 0, w, 8); x.fillRect(0, 0, 8, h); });
  veredaT.wrapS = veredaT.wrapT = THREE.RepeatWrapping; veredaT.repeat.set(20, 3);
  plano2(20, 2.6, new THREE.MeshStandardMaterial({ map: veredaT, roughness: 0.32, metalness: 0.05 }), 0, 0.0, 1.3, 0, -Math.PI / 2);
  plano2(20, 8, mat(0x2a2e36, 0.28), 0, -0.1, 6.6, 0, -Math.PI / 2);
  add(caja(20, 0.12, 0.14, mat(0x9a978e, 0.8), 0, -0.05, 2.6, 0.01));
  for (let i = -5; i <= 5; i++) plano2(0.9, 0.1, mat(0xd9d7c9, 0.6), i * 1.8, -0.098, 5.0, 0, -Math.PI / 2);
  // la fachada navy, la puerta (hueco), la ventana de la derecha con la bici en silueta, el cartel ESTUDIO MAURO
  const facM = mat(0x16243d, 0.85), marcoM = M.navy3;
  add(caja(3.5, 3.4, 0.2, facM, -2.3, 1.7, -0.1, 0.01)); add(caja(3.5, 3.4, 0.2, facM, 2.3, 1.7, -0.1, 0.01)); add(caja(1.1, 1.15, 0.2, facM, 0, 2.825, -0.1, 0.01));
  add(caja(10, 3.4, 0.2, facM, -9, 1.7, -0.1, 0.01)); add(caja(10, 3.4, 0.2, facM, 9, 1.7, -0.1, 0.01));
  for (const s of [-1, 1]) add(caja(0.08, 2.25, 0.24, marcoM, s * 0.55, 1.125, -0.1, 0.01)); add(caja(1.18, 0.08, 0.24, marcoM, 0, 2.25, -0.1, 0.01));
  add(caja(1.9, 1.4, 0.06, mat(0x0e1626, 0.3), 1.95, 1.45, -0.06, 0.01)); for (const [w, h, x, y] of [[1.98, 0.06, 1.95, 2.18], [1.98, 0.06, 1.95, 0.72], [0.06, 1.44, 0.98, 1.45], [0.06, 1.44, 2.92, 1.45]]) add(caja(w, h, 0.08, M.cr, x, y, -0.03, 0.01));
  add(caja(1.9, 1.4, 0.06, mat(0x0e1626, 0.3), -1.95, 1.45, -0.06, 0.01)); for (const [w, h, x, y] of [[1.98, 0.06, -1.95, 2.18], [1.98, 0.06, -1.95, 0.72], [0.06, 1.44, -0.98, 1.45], [0.06, 1.44, -2.92, 1.45]]) add(caja(w, h, 0.08, M.cr, x, y, -0.03, 0.01));
  const cmT = lienzo(1100, 400, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "ESTUDIO MAURO", 900, 150, w - 90); x.fillText("ESTUDIO MAURO", w / 2, 140); x.fillStyle = "#5ce611"; x.fillRect(80, h - 44, w - 160, 22); });
  add(caja(2.8, 1.06, 0.08, M.navy, 0, 3.0, 0.06, 0.02)); plano2(2.7, 0.98, new THREE.MeshBasicMaterial({ map: cmT, toneMapped: false }), 0, 3.0, 0.105);
  // el hall de adentro, apagado (z < 0)
  plano2(4, 3, mat(0x0b1220, 0.9), 0, 1.5, -2.6); plano2(4, 2.6, mat(0x262a33, 0.9), 0, 0.001, -1.3, 0, -Math.PI / 2);
  // el alero: chapa navy3 con el canto crema, dos ménsulas
  add(caja(ALERO.x1 - ALERO.x0, 0.08, ALERO.z1, M.navy3, 0, ALERO.y, ALERO.z1 / 2 - 0.02, 0.01)).rotation.x = -0.06;
  add(caja(ALERO.x1 - ALERO.x0 + 0.02, 0.12, 0.05, M.cr, 0, ALERO.y - 0.06, ALERO.z1 - 0.02, 0.01));
  for (const s of [-1, 1]) add(caja(0.05, 0.05, ALERO.z1, M.navy, s * (ALERO.x1 - 0.1), ALERO.y - 0.06, ALERO.z1 / 2, 0.01));
  // el farol (apagado de día) y el árbol, a la derecha
  { const fx = -3.4, fz = 2.3; const p = add(cil(0.05, 0.07, 3.6, M.navy, 16)); p.position.set(fx, 1.8, fz); const b = add(cil(0.03, 0.03, 0.7, M.navy, 10)); b.position.set(fx + 0.32, 3.55, fz); b.rotation.z = Math.PI / 2; add(caja(0.34, 0.12, 0.22, M.navy, fx + 0.62, 3.5, fz, 0.03)); }
  { const ax = 3.4, az_ = 2.25; add(cil(0.07, 0.1, 2.1, mat(0x4a3a2c, 0.9), 10)).position.set(ax, 1.05, az_);
    const copa = add(mesh(new THREE.IcosahedronGeometry(0.85, 1), new THREE.MeshStandardMaterial({ color: 0x24402a, roughness: 0.9, flatShading: true }), ax, 2.55, az_)); copa.scale.set(1, 0.85, 1);
    add(caja(0.9, 0.04, 0.9, mat(0x2a2d34, 0.9), ax, 0.02, az_, 0.01)); }
  sombras(CALLE);
}
fusionar(CALLE);
// los charcos de la vereda (discos oscuros que reflejan) y sus anillos (se abren con t, de a uno)
const CHARCOS = [[-2.4, 1.95, 0.42], [1.2, 2.05, 0.35], [2.5, 1.65, 0.3], [-0.9, 2.2, 0.28], [0.15, 1.75, 0.22]];
const ANILLOS = [];
{ const am = new THREE.MeshBasicMaterial({ color: 0xc9d6e4, transparent: true, opacity: 0.6, depthWrite: false });
  CHARCOS.forEach(([x, z, r], i) => { const d = mesh(new THREE.CircleGeometry(1, 32), CHARCO_M, XC + x, 0.004, z); d.rotation.x = -Math.PI / 2; d.scale.set(r * 1.4, r, 1); d.castShadow = false; scene.add(d);
    for (let k = 0; k < 2; k++) { const a = new THREE.Mesh(new THREE.RingGeometry(0.85, 1, 28), am.clone()); a.rotation.x = -Math.PI / 2; a.position.set(XC + x + (hash(i, k + 20) - 0.5) * r, 0.008, z + (hash(i, k + 30) - 0.5) * r * 0.5); scene.add(a); ANILLOS.push({ a, fase: hash(i, k + 40), r: r * 0.5 }); } }); }
function ponerAnillos(t, vis) { for (const { a, fase, r } of ANILLOS) { a.visible = vis; if (!vis) continue; const u = (t * 1.4 + fase) % 1; a.scale.setScalar(0.02 + r * u); a.material.opacity = 0.65 * (1 - u); } }
const LLUVIA = crearLluvia(230, { x0: XC - 4.5, x1: XC + 4.5, z0: ALERO.z1 + 0.08, z1: 6.5, H: 4.8 });
// la puerta de vidrio de Mauro, CERRADA, con el cartelito CERRADO colgado de un hilo
const PUERTA_M = new THREE.Group(); PUERTA_M.position.set(XC - 0.52, 0, -0.06); scene.add(PUERTA_M);
{ const w = 1.02, h = 2.2; PUERTA_M.add(caja(w, 0.07, 0.05, M.navy3, w / 2, h - 0.035, 0, 0.01)); PUERTA_M.add(caja(w, 0.07, 0.05, M.navy3, w / 2, 0.035, 0, 0.01));
  for (const x of [0.035, w - 0.035]) PUERTA_M.add(caja(0.07, h, 0.05, M.navy3, x, h / 2, 0, 0.01));
  const v = mesh(new THREE.PlaneGeometry(w - 0.1, h - 0.1), VIDRIO, w / 2, h / 2, 0); v.castShadow = false; PUERTA_M.add(v);
  PUERTA_M.add(caja(0.04, 0.34, 0.06, M.g, w - 0.12, 1.05, 0.04, 0.015)); PUERTA_M.add(caja(0.05, 0.05, 0.03, M.acero ?? M.metal, w - 0.12, 0.85, 0.04, 0.01));
  const ceT = lienzo(600, 300, (x, W, H) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); x.strokeStyle = "#0b1220"; x.lineWidth = 16; x.strokeRect(14, 14, W - 28, H - 28); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "CERRADO", 900, 150, W - 80); x.fillText("CERRADO", W / 2, H / 2 + 8); });
  const ce = new THREE.Group(); ce.position.set(w / 2, 1.62, 0.04); PUERTA_M.add(ce);
  const pl = plano(0.5, 0.25, ceT, 0, -0.12, 0.012, true); ce.add(pl); ce.add(caja(0.52, 0.27, 0.01, M.navy, 0, -0.12, 0.004, 0.004));
  for (const s of [-1, 1]) { const hi = cil(0.004, 0.004, 0.16, mat(0x1f3254, 0.6), 6); hi.position.set(s * 0.12, 0.05, 0.01); hi.rotation.z = -s * 0.85; ce.add(hi); }
  PUERTA_M.userData.cartel = ce; sombras(PUERTA_M); }

// =====================================================================================================
// LA CASA DE GRACIELA (x = 40; el living de gym-baja con otra lámpara): pared crema, sofá navy2 con almohadón lila apagado,
// la ventana con lluvia, el perchero de pie (poste navy y cuatro ganchos crema) y la mesita donde deja el bidón
// =====================================================================================================
const XG = 40;
const LIV = new THREE.Group(); LIV.position.set(XG, 0, 0); scene.add(LIV);
const VID_LIV = crearVidrioLluvia(256, 280, { cielo: "#4c5a6e", n: 20 }); VIDRIOS.push(VID_LIV);
const PERCH = { x: XG - 0.95, z: -0.55 };
const MESA_G = { x: XG + 0.85, z: -0.35, y: 0.72 };
{
  const p = mesh(new THREE.PlaneGeometry(8, 6), mat(0x9a8a70, 0.9), 0, 0, 0.5); p.rotation.x = -Math.PI / 2; p.castShadow = false; LIV.add(p);
  LIV.add(mesh(new THREE.BoxGeometry(8, 3.4, 0.2), mat(0xe6e1cf, 0.92), 0, 1.7, -1.25));
  LIV.add(caja(8, 0.1, 0.03, mat(0xd9d2bb, 0.9), 0, 0.05, -1.14, 0.01));
  const so = new THREE.Group(); so.position.set(0.1, 0, -0.68); LIV.add(so); const ms = mat(0x16243d, 0.85), ms2 = mat(0x1f3254, 0.85);
  so.add(caja(1.6, 0.4, 0.8, ms, 0, 0.2, 0, 0.06)); so.add(caja(1.6, 0.55, 0.22, ms, 0, 0.62, -0.3, 0.08));
  for (const s of [-1, 1]) so.add(caja(0.2, 0.62, 0.8, ms, s * 0.8, 0.31, 0, 0.08));
  for (const s of [-1, 1]) so.add(caja(0.7, 0.13, 0.6, ms2, s * 0.36, 0.44, 0.06, 0.05));
  const al = caja(0.4, 0.36, 0.12, mat(0x8f7fa6, 0.9), 0.45, 0.66, -0.14, 0.06); al.rotation.set(-0.2, -0.25, -0.1); so.add(al);   // el almohadón lila apagado (su color)
  // la ventana con lluvia arriba del sofá
  const ven = crearVentana(1.1, 0.95, VID_LIV); ven.position.set(0.1, 1.75, -1.12); LIV.add(ven);
  // la lámpara de mesa sobre la mesita (a la derecha), la mesita
  const me = new THREE.Group(); me.position.set(MESA_G.x - XG, 0, MESA_G.z); LIV.add(me);
  me.add(caja(0.55, 0.04, 0.45, M.cr, 0, MESA_G.y - 0.02, 0, 0.01)); for (const [x, z] of [[-0.24, -0.19], [0.24, -0.19], [-0.24, 0.19], [0.24, 0.19]]) me.add(caja(0.04, MESA_G.y - 0.04, 0.04, M.navy, x, (MESA_G.y - 0.04) / 2, z, 0.01));
  me.add(mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.04, 20), M.navy, 0.14, MESA_G.y + 0.02, -0.1)); me.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.3, 8), M.navy, 0.14, MESA_G.y + 0.17, -0.1));
  me.add(mesh(new THREE.CylinderGeometry(0.1, 0.15, 0.18, 24, 1, true), mat(0xf3eedb, 0.9, { side: THREE.DoubleSide, emissive: 0xf3eedb, emissiveIntensity: 0.4 }), 0.14, MESA_G.y + 0.36, -0.1));
  // el perchero de pie: base, poste navy, cuatro ganchos crema arriba
  const pe = new THREE.Group(); pe.position.set(PERCH.x - XG, 0, PERCH.z); LIV.add(pe);
  pe.add(mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.04, 20), M.navy, 0, 0.02, 0)); pe.add(mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.75, 10), M.navy, 0, 0.9, 0));
  for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2 + 0.4, gch = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.16, 8), M.cr, Math.sin(a) * 0.06, 1.7, Math.cos(a) * 0.06); gch.rotation.set(Math.cos(a) * 0.8, 0, -Math.sin(a) * 0.8); pe.add(gch); pe.add(mesh(new THREE.SphereGeometry(0.02, 10, 8), M.cr, Math.sin(a) * 0.12, 1.76, Math.cos(a) * 0.12)); }
  sombras(LIV);
}
fusionar(LIV);
// el piloto colgado en el perchero (aparece cuando Graciela lo cuelga)
const PILOTO_C = crearCamperaColgada({ color: 0x2c4268, cuello: 0x1f3254, cierre: MARCA.cr }); PILOTO_C.scale.setScalar(0.95); scene.add(PILOTO_C);

// =====================================================================================================
// LOS OBJETOS DE ESTE REEL
// =====================================================================================================
// ---- el paraguas de Mauro: 8 gajos navy con varillas crema, mango curvo; se da vuelta con el viento (copa.scale.y 1 → -1) ----
const PARAGUAS = new THREE.Group(); scene.add(PARAGUAS);
const COPA = new THREE.Group(); PARAGUAS.add(COPA);
{ const R = 0.55, Hc = 0.24;
  const tela = mesh(new THREE.ConeGeometry(R, Hc, 8, 1, true), new THREE.MeshStandardMaterial({ color: 0x1f3254, roughness: 0.55, side: THREE.DoubleSide, flatShading: true }), 0, -Hc / 2, 0); COPA.add(tela);
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2, x = Math.sin(a) * R, z = Math.cos(a) * R; const v = cil(0.007, 0.007, Math.hypot(R, Hc), M.cr, 6); v.position.set(x / 2, -Hc / 2, z / 2); v.lookAt(V3(0, 0, 0)); v.rotateX(Math.PI / 2); v.position.set(x / 2, -Hc / 2 - 0.004, z / 2); COPA.add(v); COPA.add(mesh(new THREE.SphereGeometry(0.014, 8, 6), M.cr, x, -Hc, z)); }
  COPA.add(mesh(new THREE.SphereGeometry(0.02, 10, 8), M.cr, 0, 0.01, 0));
  PARAGUAS.add(cil(0.011, 0.011, 0.78, M.cr3, 8)).position.set(0, -0.39, 0);
  const mango = mesh(new THREE.TorusGeometry(0.055, 0.016, 8, 16, Math.PI), M.navy, 0.055, -0.78, 0); mango.rotation.z = Math.PI; PARAGUAS.add(mango);
  sombras(PARAGUAS); }
// ---- el bidón de Graciela (1,5 L crema con tapa verde y manija) ----
const BIDON = new THREE.Group(); scene.add(BIDON);
{ BIDON.add(caja(0.12, 0.26, 0.09, mat(0xf3f1e6, 0.35), 0, 0.13, 0, 0.035)); BIDON.add(mesh(new THREE.CylinderGeometry(0.028, 0.04, 0.04, 16), mat(0xf3f1e6, 0.35), 0, 0.28, 0));
  BIDON.add(mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.035, 16), M.g, 0, 0.315, 0)); BIDON.add(caja(0.126, 0.07, 0.096, M.navy3, 0, 0.13, 0, 0.01)); sombras(BIDON); }
// ---- la toalla crema doblada en la cabeza de Graciela (como capucha) ----
const CAPUCHA = new THREE.Group();
{ const tm = new THREE.MeshStandardMaterial({ color: 0xf1eee2, roughness: 0.95, side: THREE.DoubleSide });
  const c = mesh(new THREE.SphereGeometry(0.4, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.56), tm, 0, 0.27, -0.03); c.scale.set(1.02, 1.0, 1.05); CAPUCHA.add(c);
  const caida = mesh(new THREE.CylinderGeometry(0.33, 0.37, 0.3, 24, 1, true, Math.PI * 0.62, Math.PI * 0.76), tm, 0, 0.12, -0.05); CAPUCHA.add(caida);
  const borde = mesh(new THREE.TorusGeometry(0.39, 0.03, 8, 30, Math.PI * 1.05), tm, 0, 0.27, 0.03); borde.rotation.set(Math.PI / 2 - 0.25, 0, Math.PI * -0.02 + Math.PI * 0.475 - Math.PI / 2); CAPUCHA.add(borde);
  for (const r of [0.0, 0.12]) { const raya = mesh(new THREE.TorusGeometry(0.405, 0.012, 6, 30, Math.PI * 1.1), M.g, 0, 0.27 + r * 0.5, -0.03 - r); raya.rotation.set(Math.PI / 2 - 0.3, 0, -Math.PI * 0.05); CAPUCHA.add(raya); }
  sombras(CAPUCHA); }
// las gotas que caen del borde de la capucha (P3g): tres esferitas, caída por t
const GOTAS = [0, 1, 2].map(() => { const g = mesh(new THREE.SphereGeometry(0.012, 10, 8), new THREE.MeshStandardMaterial({ color: 0xcfe2f2, roughness: 0.05, transparent: true, opacity: 0.85 })); g.castShadow = false; scene.add(g); return g; });
// ---- las llaves de Mauro (argolla y dos llaves) ----
const LLAVES = new THREE.Group(); scene.add(LLAVES);
{ LLAVES.add(mesh(new THREE.TorusGeometry(0.028, 0.004, 6, 18), M.metal)); for (const [a, l] of [[0.3, 0.07], [-0.35, 0.06]]) { const k = new THREE.Group(); k.rotation.z = a; LLAVES.add(k); k.add(caja(0.02, l, 0.004, mat(0xc9a84a, 0.35, { metalness: 0.6 }), 0, -0.028 - l / 2, 0, 0.002)); k.add(mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.005, 14).rotateX(Math.PI / 2), mat(0xc9a84a, 0.35, { metalness: 0.6 }), 0, -0.03, 0)); } sombras(LLAVES); }
// ---- los celulares 3D (la pantalla es una textura chica) ----
const celMT = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; rr(x, 16, 150, w - 32, 170, 22); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(64, 200, 26, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 28); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("R", 64, 202); x.textAlign = "left"; x.font = F(800, 28); x.fillText("Romi · profe", 102, 196); for (let i = 0; i < 14; i++) { x.fillStyle = "#16243d"; const hh = 10 + ((i * 37) % 28); x.fillRect(40 + i * 16, 270 - hh / 2, 9, hh); } });
const CEL_M = crearCelular(celMT, MARCA.g, 0.075, 0.155); CEL_M.scale.setScalar(1.45); scene.add(CEL_M);
const celGT = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 90); x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(14, 140, w - 50, 230, 20); x.fill(); x.stroke(); x.fillStyle = "#16243d"; for (let i = 0; i < 4; i++) x.fillRect(32, 176 + i * 42, i === 3 ? 120 : 200, 14); x.fillStyle = "#5ce611"; rr(x, 14, 400, w - 28, 60, 30); });
const CEL_G = crearCelular(celGT, 0x8f7fa6, 0.075, 0.155); CEL_G.scale.setScalar(1.35); scene.add(CEL_G);
const celNT = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2, 470, 40, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.font = F(900, 70); x.textAlign = "center"; x.fillText("7:00", w / 2, 200); });
const CEL_N = crearCelular(celNT, 0x365f28, 0.075, 0.155); CEL_N.scale.setScalar(1.3); scene.add(CEL_N);
const MATE = crearMate(); scene.add(MATE);
