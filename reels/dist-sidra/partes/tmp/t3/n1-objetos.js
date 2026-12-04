// =====================================================================================================
// LOS OBJETOS DE dist-sidra
// =====================================================================================================
// ---- el pasillo de diciembre: dos racks cerca (fondo de P1, P4 y el cierre) y las guirnaldas crema y verde ----
const GUIR_A = mat(C.cr, 0.7), GUIR_B = mat(C.g, 0.55), ESTRELLA_M = mat(0xf3eedb, 0.6, { emissive: 0xf3eedb, emissiveIntensity: 0.12 });
const flecoG = new THREE.BoxGeometry(0.016, 0.13, 0.016);
const estrellaG = (() => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.075 : 0.17, a = (i / 10) * Math.PI * 2 + Math.PI / 2; const px = Math.cos(a) * r, py = Math.sin(a) * r; if (i) s.lineTo(px, py); else s.moveTo(px, py); } s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 1 }); })();
// una guirnalda en catenaria de a a b (con `caida`), flecos colgando y una estrella cada tanto
function guirnalda(a, b, caida, estrellas = 2) {
  const g = new THREE.Group();
  const curva = new THREE.QuadraticBezierCurve3(a, a.clone().lerp(b, 0.5).add(V3(0, -2 * caida, 0)), b);
  g.add(mesh(new THREE.TubeGeometry(curva, 40, 0.04, 6), GUIR_A));
  const L = a.distanceTo(b), n = Math.floor(L / 0.07);
  const fa = new THREE.InstancedMesh(flecoG, GUIR_A, Math.ceil(n / 2)), fb = new THREE.InstancedMesh(flecoG, GUIR_B, Math.ceil(n / 2));
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  let ia = 0, ib = 0;
  for (let i = 0; i < n; i++) {
    const p = curva.getPoint((i + 0.5) / n); e.set((i % 3 - 1) * 0.25, 0, ((i * 7) % 5 - 2) * 0.12); q.setFromEuler(e);
    m4.compose(p.clone().add(V3(0, -0.07, 0)), q, V3(1, 0.8 + ((i * 3) % 4) * 0.12, 1));
    if (i % 2) fb.setMatrixAt(ib++, m4); else fa.setMatrixAt(ia++, m4);
  }
  fa.count = ia; fb.count = ib; for (const f of [fa, fb]) { f.castShadow = false; f.receiveShadow = false; g.add(f); }
  for (let k = 1; k <= estrellas; k++) { const p = curva.getPoint(k / (estrellas + 1)); g.add(mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.22, 4), GUIR_A, p.x, p.y - 0.11, p.z)); const st = mesh(estrellaG, ESTRELLA_M, p.x, p.y - 0.36, p.z - 0.015); g.add(st); }
  return g;
}
const GUIRNALDAS = new THREE.Group(); scene.add(GUIRNALDAS);
{
  const Y = DEP_Y;
  // de lado a lado del depósito, sobre el pasillo (P1, P4, el cierre)
  for (const z of [-5.2, -9.4]) GUIRNALDAS.add(guirnalda(V3(-0.6, Y + 4.5, z), V3(9.2, Y + 4.5, z + 0.3), 0.55, 4));
  // por delante de los racks cercanos, de parante a parante
  for (const rx of [1.55, 6.85]) for (let i = 0; i < 3; i++) { const x0 = rx - 2.6 + i * (5.2 / 3), x1 = x0 + 5.2 / 3; GUIRNALDAS.add(guirnalda(V3(x0, Y + 3.15, -11.2), V3(x1, Y + 3.15, -11.2), 0.28, 1)); }
  // la estantería del pasillo 4 y la pared del portón (P3, Q3)
  GUIRNALDAS.add(guirnalda(V3(PICK.xf + 0.1, Y + 2.62, PICK.z0), V3(PICK.xf + 0.1, Y + 2.62, PICK.z0 - 4.4), 0.3, 3));
  GUIRNALDAS.add(guirnalda(V3(-2.6, Y + 3.0, DOCK.z - 0.2), V3(3.7, Y + 3.0, DOCK.z - 0.2), 0.35, 3));
  GUIRNALDAS.add(guirnalda(V3(DOCK.x0, Y + DOCK.alto + 0.3, DOCK.z - 0.22), V3(DOCK.x1, Y + DOCK.alto + 0.3, DOCK.z - 0.22), 0.25, 2));
  sombras(GUIRNALDAS);
}
// ---- EL PALLET DE SIDRA: 100 cajas kraft de 6 × 750 ml (5 capas de 4 × 5), con film; la cara de cada caja con la
// etiqueta crema y la botella de sidra (cuello largo con el capuchón dorado y el alambre: que no parezca vino) ----
const SID = { x: 4.2, z: -7.4 };
const PL = { w: 1.2, d: 1.0, h: 1.3, base: 0.15 };
const TOPE = PL.base + PL.h;
function botellaSidra(x, cx, base, alto, ancho, lw = 6) {
  const bw = ancho, nw = ancho * 0.34, hb = alto * 0.52, hh = alto * 0.14;
  x.lineJoin = "round"; x.lineWidth = lw; x.strokeStyle = "#0b1220";
  x.beginPath();
  x.moveTo(cx - bw / 2, base); x.lineTo(cx - bw / 2, base - hb); x.quadraticCurveTo(cx - bw / 2, base - hb - hh * 0.8, cx - nw / 2, base - hb - hh * 1.25);
  x.lineTo(cx - nw / 2, base - alto); x.lineTo(cx + nw / 2, base - alto); x.lineTo(cx + nw / 2, base - hb - hh * 1.25);
  x.quadraticCurveTo(cx + bw / 2, base - hb - hh * 0.8, cx + bw / 2, base - hb); x.lineTo(cx + bw / 2, base); x.closePath();
  x.fillStyle = "#2f5e3a"; x.fill(); x.stroke();
  x.fillStyle = "#efeee5"; x.fillRect(cx - bw / 2 + lw / 2, base - hb * 0.78, bw - lw, hb * 0.42);
  // el capuchón dorado apagado: del pico hasta el hombro, más ancho abajo
  x.fillStyle = "#d4b65e"; x.beginPath(); x.moveTo(cx - nw / 2 - lw * 0.3, base - alto - lw * 0.3); x.lineTo(cx + nw / 2 + lw * 0.3, base - alto - lw * 0.3); x.lineTo(cx + nw * 0.8, base - hb - hh * 0.95); x.lineTo(cx - nw * 0.8, base - hb - hh * 0.95); x.closePath(); x.fill(); x.stroke();
  x.strokeStyle = "#8a7430"; x.lineWidth = lw * 0.55; x.beginPath(); x.moveTo(cx - nw * 0.62, base - alto + (alto - hb - hh) * 0.55); x.lineTo(cx + nw * 0.62, base - alto + (alto - hb - hh) * 0.55); x.stroke();
}
// la cara de una caja (w × h px): kraft, la etiqueta crema con la botella y SIDRA (ancha) o la botella sola (angosta)
function caraSidra(x, x0, y0, w, h, ancha) {
  x.fillStyle = "#c9a46b"; x.fillRect(x0, y0, w, h);
  x.fillStyle = "#b8935a"; x.fillRect(x0, y0, w, h * 0.06); x.fillRect(x0, y0 + h * 0.94, w, h * 0.06);
  x.strokeStyle = "#8f6f42"; x.lineWidth = 6; x.strokeRect(x0 + 3, y0 + 3, w - 6, h - 6);
  const L = x0 + w * 0.08, T0 = y0 + h * 0.14, LW = w * 0.84, LH = h * 0.72;
  x.fillStyle = "#f3efe0"; x.beginPath(); x.roundRect(L, T0, LW, LH, 12); x.fill(); x.strokeStyle = "#16243d"; x.lineWidth = 5; x.stroke();
  if (ancha) {
    botellaSidra(x, L + LW * 0.17, T0 + LH * 0.92, LH * 0.84, LW * 0.13, 4);
    x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "SIDRA", 900, LH * 0.42, LW * 0.6); x.fillText("SIDRA", L + LW * 0.33, T0 + LH * 0.38);
    x.fillStyle = "#1f3254"; ajustar(x, "6 × 750 ml", 800, LH * 0.2, LW * 0.6); x.fillText("6 × 750 ml", L + LW * 0.34, T0 + LH * 0.76);
  } else {
    botellaSidra(x, L + LW / 2, T0 + LH * 0.93, LH * 0.86, LW * 0.26, 4);
  }
}
const ladoSidraT = lienzo(1200, 1300, (x, w, h) => { for (let i = 0; i < 4; i++) for (let k = 0; k < 5; k++) caraSidra(x, i * 300, k * 260, 300, 260, true); });
const costadoSidraT = lienzo(1000, 1300, (x, w, h) => { for (let i = 0; i < 5; i++) for (let k = 0; k < 5; k++) caraSidra(x, i * 200, k * 260, 200, 260, false); });
const techoSidraT = lienzo(1200, 1000, (x, w, h) => { for (let i = 0; i < 4; i++) for (let k = 0; k < 5; k++) { x.fillStyle = (i + k) % 2 ? "#c9a46b" : "#c29c62"; x.fillRect(i * 300, k * 200, 300, 200); x.strokeStyle = "#8f6f42"; x.lineWidth = 6; x.strokeRect(i * 300 + 3, k * 200 + 3, 294, 194); x.fillStyle = "#b08a52"; x.fillRect(i * 300 + 136, k * 200 + 4, 28, 192); } });
const matTex = (t, r = 0.85) => new THREE.MeshStandardMaterial({ map: t, roughness: r });
const SIDRA_MAT = [matTex(costadoSidraT), matTex(costadoSidraT), matTex(techoSidraT), mat(C.kraft, 0.9), matTex(ladoSidraT), matTex(ladoSidraT)];
const filmT = lienzo(512, 512, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "rgba(255,255,255,0.07)"; x.fillRect(0, 0, w, h); for (let i = -4; i < 9; i++) { x.fillStyle = `rgba(255,255,255,${i % 3 ? 0.16 : 0.3})`; x.beginPath(); x.moveTo(i * 70, 0); x.lineTo(i * 70 + 30, 0); x.lineTo(i * 70 + 130, h); x.lineTo(i * 70 + 100, h); x.closePath(); x.fill(); } });
filmT.wrapS = filmT.wrapT = THREE.RepeatWrapping;
const FILM_M = new THREE.MeshStandardMaterial({ map: filmT, transparent: true, roughness: 0.15, depthWrite: false, side: THREE.DoubleSide });
// el cartón a fibra (parte 1): kraft de borde rasgado, el nombre a marcador (se escribe con `prog`), la cinta en las
// esquinas. Estilos: Rubén grande y torcida, Nico prolija, Darío en imprenta apretada
const CARTON = { w: 0.56, h: 0.36 };
const ESTILO = { "HÉCTOR": { f: () => CAV(190), rot: -0.06, sx: 1 }, "GRACIELA": { f: () => CAV(150), rot: 0.0, sx: 1 }, "MARTA": { f: () => F(900, 150), rot: 0.03, sx: 0.78 } };
function dibujarCarton(x, w, h, nombre, prog) {
  x.clearRect(0, 0, w, h);
  semilla = nombre.length * 13;
  x.fillStyle = "#cba66b"; x.beginPath();
  const pts = []; const n = 14;
  for (let i = 0; i <= n; i++) pts.push([12 + (i / n) * (w - 24), 10 + az() * 10]);
  for (let i = 0; i <= n; i++) pts.push([w - 10 - az() * 10, 12 + (i / n) * (h - 24)]);
  for (let i = n; i >= 0; i--) pts.push([12 + (i / n) * (w - 24), h - 10 - az() * 10]);
  for (let i = n; i >= 0; i--) pts.push([10 + az() * 10, 12 + (i / n) * (h - 24)]);
  pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); x.fill();
  x.strokeStyle = "#a9864c"; x.lineWidth = 5; x.stroke();
  x.fillStyle = "rgba(160,124,70,0.35)"; for (let i = 0; i < 6; i++) x.fillRect(20, 40 + i * 52, w - 40, 3);
  const est = ESTILO[nombre];
  x.save(); x.translate(w / 2, h / 2 + 8); x.rotate(est.rot); x.scale(est.sx, 1);
  x.font = est.f(); x.textAlign = "center"; x.textBaseline = "middle";
  let tw = x.measureText(nombre).width; const maxW = (w - 60) / est.sx; if (tw > maxW) { const k = maxW / tw; x.scale(k, k); tw = maxW; }
  x.save(); x.beginPath(); x.rect(-tw / 2 - 20, -h, (tw + 40) * prog, 2 * h); x.clip();
  x.fillStyle = "#111318"; x.fillText(nombre, 0, 0); x.restore();
  x.restore();
  // la cinta de embalar (marrón translúcida) en dos esquinas
  x.fillStyle = "rgba(176,128,60,0.72)";
  for (const [cx, cy, a] of [[46, 30, -0.7], [w - 46, h - 30, -0.7]]) { x.save(); x.translate(cx, cy); x.rotate(a); x.fillRect(-60, -16, 120, 32); x.restore(); }
}
function crearCarton(nombre) {
  const W = 560, H = 360;
  const tex = lienzo(W, H, (x, w, h) => dibujarCarton(x, w, h, nombre, 0));
  const m = new THREE.Mesh(new THREE.PlaneGeometry(CARTON.w, CARTON.h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.08 }));
  m.castShadow = true; m.receiveShadow = true;
  let ult = -1;
  m.userData.prog = (p) => { const q = Math.round(cl(p) * 24) / 24; if (q === ult) return; ult = q; dibujarCarton(tex.userData.x, W, H, nombre, q); tex.needsUpdate = true; };
  m.userData.punta = (p) => {   // dónde está la punta de la fibra (local del plano) para el avance p
    const est = ESTILO[nombre]; const c = tex.userData.x; c.save(); c.font = est.f(); let tw = c.measureText(nombre).width * est.sx; c.restore(); tw = Math.min(tw, W - 60);
    const u = (-tw / 2 + tw * cl(p)) / W * CARTON.w; return V3(u, Math.sin(p * 40) * 0.02 - u * est.rot * 0.6, 0.004);
  };
  return m;
}
// la etiqueta impresa de reserva (parte 2): blanca, RESERVADO en la franja verde, el cliente, 100 cajas, el pedido, ✓
const ETQ = { w: 0.5, h: 0.31 };
const etqT = (cli, num) => lienzo(640, 400, (x, w, h) => {
  x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10);
  x.fillStyle = "#5ce611"; x.fillRect(10, 10, w - 20, 104); x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 78); x.fillText("RESERVADO", 30, 64);
  x.fillStyle = "#16243d"; ajustar(x, cli, 900, 74, w - 60); x.fillText(cli, 30, 168);
  x.fillStyle = "#1f3254"; x.font = F(800, 52); x.fillText("100 cajas · 23/12", 30, 246);
  x.fillStyle = "#0b1220"; x.font = `700 42px "DejaVu Sans Mono", monospace`; x.fillText(`Pedido ${num}`, 30, 330);
  tildeV(x, w - 92, 312, 56);
});
const ETQ_T = { hector: etqT("SÚPER HÉCTOR", 4512), graciela: etqT("ROTISERÍA GRACIELA", 4518), marta: etqT("CAFETERÍA MARTA", 4523) };
// el pallet entero: base, carga, film; los tres cartones (parte 1) y las cuatro etiquetas (parte 2) en sus costados
// costados (local): +z HÉCTOR · -x GRACIELA · +x MARTA · -z liso
const CARA_LOC = {
  hector: { p: V3(-0.12, PL.base + 0.8, PL.d / 2 + 0.028), ry: 0 },
  graciela: { p: V3(-PL.w / 2 - 0.028, PL.base + 0.82, -0.2), ry: -Math.PI / 2 },
  marta: { p: V3(PL.w / 2 + 0.028, PL.base + 0.84, -0.2), ry: Math.PI / 2 },
  liso: { p: V3(0.05, PL.base + 0.82, -PL.d / 2 - 0.028), ry: Math.PI },
};
function crearPalletSidra(cli) {
  const g = new THREE.Group(); g.add(crearPallet());
  const carga = new THREE.Mesh(new THREE.BoxGeometry(PL.w, PL.h, PL.d), SIDRA_MAT); carga.position.y = PL.base + PL.h / 2; carga.castShadow = true; carga.receiveShadow = true; g.add(carga);
  const film = new THREE.Mesh(new THREE.BoxGeometry(PL.w + 0.03, PL.h + 0.02, PL.d + 0.03), FILM_M); film.position.y = PL.base + PL.h / 2 + 0.005; film.renderOrder = 3; g.add(film);
  const cart = {};
  for (const [k, nom, rz] of [["hector", "HÉCTOR", 0.05], ["graciela", "GRACIELA", -0.02], ["marta", "MARTA", -0.03]]) { const c = crearCarton(nom); c.position.copy(CARA_LOC[k].p); c.rotation.set(0, CARA_LOC[k].ry, rz); g.add(c); cart[k] = c; c.visible = false; }
  const etq = [];
  for (const k of ["hector", "graciela", "marta", "liso"]) {
    const e = new THREE.Mesh(new THREE.PlaneGeometry(ETQ.w, ETQ.h), new THREE.MeshStandardMaterial({ map: ETQ_T[cli], roughness: 0.6, emissive: 0xffffff, emissiveMap: ETQ_T[cli], emissiveIntensity: 0.15 }));
    e.position.copy(CARA_LOC[k].p).add(V3(0, 0.12, 0)); if (k === "hector") e.position.x = 0.12; e.rotation.y = CARA_LOC[k].ry; e.castShadow = false; g.add(e); etq.push(e); e.visible = false;
  }
  g.userData = { cart, etq, carga };
  return g;
}
const palS = crearPalletSidra("hector"); scene.add(palS);
const palB = crearPalletSidra("graciela"); scene.add(palB);
const palC = crearPalletSidra("marta"); scene.add(palC);
const SID_B = { x: SID.x - 1.8, z: SID.z + 0.25 }, SID_C = { x: SID.x + 1.8, z: SID.z - 0.25 };
const caraW = (pal, k, local = V3(0, 0, 0)) => { pal.updateMatrixWorld(true); const c = CARA_LOC[k]; const o = new THREE.Object3D(); o.position.copy(c.p); o.rotation.y = c.ry; pal.add(o); o.updateMatrixWorld(true); const w = o.localToWorld(local.clone()); pal.remove(o); return w; };
// ---- la fibra negra (con la tapa en el otro extremo) ----
const fibraO = new THREE.Group(); scene.add(fibraO);
{ fibraO.add(mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.13, 10), M.navy, 0, 0.065, 0)); fibraO.add(mesh(new THREE.CylinderGeometry(0.004, 0.009, 0.02, 8), mat(0x111111, 0.5), 0, -0.008, 0)); fibraO.add(mesh(new THREE.CylinderGeometry(0.0125, 0.0125, 0.035, 10), mat(0x111111, 0.5), 0, 0.12, 0)); fibraO.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.012, 10), M.cr, 0, 0.09, 0)); sombras(fibraO); }
// fibra con la punta en `punta` (mundo) y el cuerpo saliendo hacia `afuera`
function ponerFibra(punta, afuera) { fibraO.visible = true; fibraO.position.copy(punta); fibraO.quaternion.setFromUnitVectors(V3(0, 1, 0), afuera.clone().normalize()); }
// ---- las cajas grises del otro proveedor (P5, Héctor sentado arriba) y la caja abierta con las botellas de sidra ----
const GRIS = { w: 0.42, h: 0.3, d: 0.32 };
const grisM = mat(0x9aa0a8, 0.85), grisTapaT = lienzo(256, 192, (x, w, h) => { x.fillStyle = "#9aa0a8"; x.fillRect(0, 0, w, h); x.fillStyle = "#b9bec6"; x.fillRect(0, h / 2 - 20, w, 40); });
const GRIS_MAT = [grisM, grisM, new THREE.MeshStandardMaterial({ map: grisTapaT, roughness: 0.85 }), grisM, grisM, grisM];
const GRIS_G = rbox(GRIS.w, GRIS.h, GRIS.d, 0.012, 2);
const botSidG = (() => { const pts = [[0, 0], [0.04, 0], [0.042, 0.01], [0.042, 0.17], [0.036, 0.205], [0.017, 0.245], [0.014, 0.3], [0.016, 0.31], [0, 0.31]].map(([a, b]) => new THREE.Vector2(a, b)); return new THREE.LatheGeometry(pts, 20); })();
const VIDRIO_M = mat(0x24452e, 0.18, { metalness: 0.1 }), CAPU_M = mat(0xc9ad62, 0.35, { metalness: 0.45 });
const etSidT = lienzo(512, 128, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 16); x.fillRect(0, h - 16, w, 16); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 58); x.fillText("SIDRA", w * 0.25, h / 2 + 3); x.fillText("SIDRA", w * 0.75, h / 2 + 3); });
const ETS_M = new THREE.MeshStandardMaterial({ map: etSidT, roughness: 0.7 });
function crearBotellaSidra() {
  const g = new THREE.Group();
  g.add(mesh(botSidG, VIDRIO_M));
  const et = mesh(new THREE.CylinderGeometry(0.0425, 0.0425, 0.07, 20, 1, true), ETS_M, 0, 0.1, 0); et.rotation.y = -Math.PI / 2; g.add(et);
  g.add(mesh(new THREE.CylinderGeometry(0.017, 0.03, 0.09, 16), CAPU_M, 0, 0.268, 0));   // el capuchón largo
  g.add(mesh(new THREE.CylinderGeometry(0.0175, 0.0175, 0.012, 14), mat(0x8a7430, 0.4, { metalness: 0.5 }), 0, 0.3, 0));
  return sombras(g);
}
const PILA = { x: CX + 0.75, z: -2.05 };
const pilaGris = new THREE.Group(); scene.add(pilaGris);
{
  for (let k = 0; k < 2; k++) for (let i = 0; i < 3; i++) { const c = new THREE.Mesh(GRIS_G, GRIS_MAT); c.position.set((i - 1) * (GRIS.w + 0.012) + (k ? 0.03 : 0), GRIS.h / 2 + k * (GRIS.h + 0.004), 0); c.castShadow = c.receiveShadow = true; pilaGris.add(c); }
  // la abierta, al lado (las solapas afuera, 6 botellas de pie)
  const ab = new THREE.Group(); ab.position.set(1.55 * (GRIS.w + 0.012), 0, 0.12); ab.rotation.y = -0.25; pilaGris.add(ab);
  const e = 0.012, { w, h, d } = GRIS;
  ab.add(caja(w, e, d, grisM, 0, e / 2, 0, 0.003));
  for (const s of [-1, 1]) { ab.add(caja(w, h, e, grisM, 0, h / 2, s * (d / 2 - e / 2), 0.003)); ab.add(caja(e, h, d, grisM, s * (w / 2 - e / 2), h / 2, 0, 0.003)); }
  for (const s of [-1, 1]) { const p = new THREE.Group(); p.position.set(0, h, s * d / 2); p.rotation.x = s * 1.9; ab.add(p); p.add(caja(w - 0.01, d * 0.45, e, grisM, 0, d * 0.22, 0, 0.003)); }
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const b = crearBotellaSidra(); b.position.set(-0.13 + i * 0.13, e + 0.02 + (i === 1 && j === 0 ? 0.05 : 0), -0.07 + j * 0.14); ab.add(b); }
  sombras(pilaGris);
}
pilaGris.position.set(PILA.x, VER, PILA.z);
// ---- el camión de reparto (Q5: estaciona en el cordón detrás de Héctor) y la zorra de Darío (sin cajas) ----
const camion = crearCamion(); scene.add(camion);
const zorra = crearZorra(2); scene.add(zorra);
// la bolsa de Marta (kraft, con un pan dulce asomando: cúpula marrón con frutas, papel crema)
const bolsaM = new THREE.Group(); scene.add(bolsaM);
{
  bolsaM.add(caja(0.26, 0.3, 0.14, mat(0xc9a46b, 0.85), 0, 0.15, 0, 0.01));
  for (const s of [-1, 1]) { const a = mesh(new THREE.TorusGeometry(0.05, 0.007, 6, 16, Math.PI), M.navy3, s * 0.06, 0.3, 0); bolsaM.add(a); }
  bolsaM.add(mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.07, 18), mat(0xefe6cf, 0.8), -0.04, 0.32, 0));
  const cup = mesh(new THREE.SphereGeometry(0.085, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x8a5a2c, 0.7), -0.04, 0.355, 0); cup.scale.y = 0.8; bolsaM.add(cup);
  for (const [dx, dz, c] of [[0.03, 0.04, 0xc7655b], [-0.05, 0.05, 0x5ce611], [0.0, -0.06, 0xd9a441]]) bolsaM.add(mesh(new THREE.SphereGeometry(0.012, 8, 6), mat(c, 0.6), -0.04 + dx, 0.41, dz));
  sombras(bolsaM);
}
