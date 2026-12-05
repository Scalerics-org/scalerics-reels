
// =====================================================================================================
// LA ESTANTERÍA DE REPUESTOS (pared izquierda, x = -6,3): parantes navy perforados, 5 estantes, 46 cajas crema con
// etiqueta blanca (texto en un atlas: una sola textura). La caja "FILTRO DE ACEITE" y las tres de al lado van sueltas
// (se mueven); el resto se fusiona.
// =====================================================================================================
const RACK = { x: -6.05, z0: -4.75, z1: 0.35, D: 0.5, niveles: [0.1, 0.6, 1.1, 1.6, 2.1], alto: 2.42 };
const RFX = RACK.x + RACK.D / 2;          // el frente de la estantería (x)
const ETQ = { cw: 320, ch: 104, cols: 6, filas: 12 };
const atlasT = lienzo(ETQ.cw * ETQ.cols, ETQ.ch * ETQ.filas, (x, w, h) => { x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h); });
atlasT.anisotropy = 8;
let celdaN = 0;
function etiquetaCelda(txt, { fondo = "#ffffff", tinta = "#0b1220", sub = null, verde = false } = {}) {
  const i = celdaN++, cx = (i % ETQ.cols) * ETQ.cw, cy = Math.floor(i / ETQ.cols) * ETQ.ch, { x } = atlasT.userData;
  x.save(); x.beginPath(); x.rect(cx, cy, ETQ.cw, ETQ.ch); x.clip();
  x.fillStyle = fondo; x.fillRect(cx, cy, ETQ.cw, ETQ.ch);
  x.strokeStyle = verde ? "#3fa60a" : "#16243d"; x.lineWidth = 8; x.strokeRect(cx + 6, cy + 6, ETQ.cw - 12, ETQ.ch - 12);
  x.fillStyle = tinta; x.textAlign = "center"; x.textBaseline = "middle";
  const ls = txt.split("\n");
  ls.forEach((l, k) => { ajustar(x, l, 800, ls.length > 1 ? 36 : 46, ETQ.cw - 40); x.fillText(l, cx + ETQ.cw / 2, cy + ETQ.ch / 2 + (k - (ls.length - 1) / 2) * 38 + 2); });
  x.restore();
  atlasT.needsUpdate = true;
  return i;
}
function planoEtiqueta(i, w, h) {
  const g = new THREE.PlaneGeometry(w, h), uv = g.attributes.uv;
  const u0 = ((i % ETQ.cols) * ETQ.cw) / (ETQ.cw * ETQ.cols), u1 = u0 + ETQ.cw / (ETQ.cw * ETQ.cols);
  const v1 = 1 - (Math.floor(i / ETQ.cols) * ETQ.ch) / (ETQ.ch * ETQ.filas), v0 = v1 - ETQ.ch / (ETQ.ch * ETQ.filas);
  for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) ? u1 : u0, uv.getY(k) ? v1 : v0);
  return g;
}
const etqM = new THREE.MeshStandardMaterial({ map: atlasT, roughness: 0.8 });
const cajaCr = [mat(0xefeee5, 0.85), mat(0xe2dfcf, 0.85), mat(0xd9d4bf, 0.85)];
const NOMBRES = ["FILTRO DE AIRE", "BUJÍAS", "LAMPARITAS", "JUNTAS", "FUSIBLES", "ESCOBILLAS", "TERMOSTATO", "BOMBA DE AGUA", "RÓTULAS", "BIELETAS", "CORREA ALT.", "TENSOR", "FILTRO NAFTA", "SENSOR", "BORNES", "PRECINTOS", "DISCOS", "CAMPANAS", "CRUCETAS", "RETENES", "MANGUERAS", "ABRAZADERAS", "TAPA RADIADOR", "BOBINA", "CABLES", "RELÉS", "PATINES", "FUELLES", "BUJES", "FILTRO HABIT.", "LÍQUIDO FRENO", "ARANDELAS", "TORNILLOS", "CHAVETAS", "PASTILLAS TRAS.", "FICHAS", "TOPES", "DIAFRAGMA", "PERNOS", "TUERCAS", "GRASERAS", "VÁLVULAS"];
// una caja de cartón (origen en el piso de la caja, el frente a +x): cuerpo con un hueco arriba, tapa con bisagra atrás,
// el interior navy oscuro. `abierta` (0..1) abre la tapa. La etiqueta en el frente.
function crearCajaRep(w, h, d, celda, colorM, { hueca = false } = {}) {
  const g = new THREE.Group();
  if (!hueca) { g.add(caja(d, h, w, colorM, 0, h / 2, 0, 0.012)); }
  else {
    const e = 0.008, oscuro = mat(0x1a2238, 0.95);
    g.add(caja(d, e, w, colorM, 0, e / 2, 0, 0.003));
    for (const s of [-1, 1]) { g.add(caja(e, h, w, colorM, s * (d / 2 - e / 2), h / 2, 0, 0.003)); g.add(caja(d, h, e, colorM, 0, h / 2, s * (w / 2 - e / 2), 0.003)); }
    const fondo = mesh(new THREE.PlaneGeometry(d - 2 * e, w - 2 * e), oscuro, 0, e + 0.002, 0); fondo.rotation.x = -Math.PI / 2; g.add(fondo);
    for (const s of [-1, 1]) { const p = mesh(new THREE.PlaneGeometry(w - 2 * e, h - e), oscuro, s * (d / 2 - e - 0.001), h / 2, 0); p.rotation.y = -s * Math.PI / 2; g.add(p); const q = mesh(new THREE.PlaneGeometry(d - 2 * e, h - e), oscuro, 0, h / 2, s * (w / 2 - e - 0.001)); q.rotation.y = s > 0 ? Math.PI : 0; g.add(q); }
    const tapa = new THREE.Group(); tapa.position.set(-d / 2, h, 0); g.add(tapa);
    tapa.add(caja(d, 0.008, w, colorM, d / 2, 0.004, 0, 0.003));
    const ti = mesh(new THREE.PlaneGeometry(d - 0.01, w - 0.01), oscuro, d / 2, -0.0005, 0); ti.rotation.x = Math.PI / 2; tapa.add(ti);
    g.userData.tapa = tapa;
  }
  const et = mesh(planoEtiqueta(celda, Math.min(w * 0.86, 0.32), Math.min(w * 0.86, 0.32) * (ETQ.ch / ETQ.cw)), etqM, d / 2 + 0.002, h * 0.5, 0); et.rotation.y = Math.PI / 2; et.castShadow = false; g.add(et);
  g.userData.et = et; g.userData.dims = [w, h, d];
  return sombras(g);
}
const ESTANTE = new THREE.Group(); scene.add(ESTANTE);
const CAJAS_FIJAS = new THREE.Group(); scene.add(CAJAS_FIJAS);
const HUECO = { z: -1.55, nivel: 2 };   // donde va la caja del filtro de aceite (nivel 2: el estante de 1,1 m)
const TOCADAS = [];                      // las tres de al lado que golpea Maxi
let CAJA_F, CAJA_F2, CAJA_V;             // la del filtro (parte 1: vacía; parte 2: CAJA_F2 llena y reservada) y la vacía de Q5
{
  const par = mat(C.navy3, 0.55), est = mat(C.navy2, 0.6);
  const agujT = lienzo(64, 512, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; for (let y = 16; y < h; y += 32) x.fillRect(w / 2 - 9, y, 18, 12); });
  agujT.wrapT = THREE.RepeatWrapping; agujT.repeat.set(1, 6);
  const parM = new THREE.MeshStandardMaterial({ map: agujT, roughness: 0.55 });
  const bah = 4, L = RACK.z1 - RACK.z0;
  for (let i = 0; i <= bah; i++) for (const dx of [-RACK.D / 2 + 0.03, RACK.D / 2 - 0.03]) ESTANTE.add(mesh(new THREE.BoxGeometry(0.06, RACK.alto, 0.07), [par, par, par, par, parM, parM], RACK.x + dx, RACK.alto / 2, RACK.z0 + (i * L) / bah));
  for (const y of RACK.niveles) { ESTANTE.add(caja(RACK.D, 0.035, L + 0.06, est, RACK.x, y, (RACK.z0 + RACK.z1) / 2, 0.006)); ESTANTE.add(caja(0.02, 0.07, L + 0.06, M.g, RFX + 0.005, y - 0.01, (RACK.z0 + RACK.z1) / 2, 0.004)); }
  ESTANTE.add(caja(RACK.D, 0.04, L + 0.06, est, RACK.x, RACK.alto, (RACK.z0 + RACK.z1) / 2, 0.006));
  // las cajas: por nivel, de izquierda a derecha, con semilla fija; 46 en total
  semilla = 4612; let n = 0, k = 0;
  const especiales = { [-1.55]: "FILTRO DE ACEITE", [-1.13]: "PASTILLAS", [-0.75]: "CORREA", [-0.36]: "FILTRO DE AIRE" };
  for (let ni = 0; ni < RACK.niveles.length && n < 46; ni++) {
    const y0 = RACK.niveles[ni] + 0.018;
    const hMax = (ni < RACK.niveles.length - 1 ? RACK.niveles[ni + 1] - RACK.niveles[ni] : 0.34) - 0.1;
    let z = RACK.z0 + 0.06;
    while (z < RACK.z1 - 0.3 && n < 46) {
      if (ni === HUECO.nivel && z > -1.8 && z < -0.15) {
        // la fila de la caja del filtro: posiciones fijas (la caja protagonista y las tres que suenan huecas)
        for (const zz of [-1.55, -1.13, -0.75, -0.36]) {
          const nom = especiales[zz], w = zz === -1.55 ? 0.38 : 0.34, h = zz === -1.55 ? 0.3 : 0.27, d = 0.36;
          if (zz === -1.55) {
            CAJA_F = crearCajaRep(w, h, d, etiquetaCelda(nom), cajaCr[0], { hueca: true }); scene.add(CAJA_F);
            CAJA_F2 = crearCajaRep(w, h, d, etiquetaCelda(nom), cajaCr[0], { hueca: true }); scene.add(CAJA_F2);
            CAJA_V = crearCajaRep(w, h, d, etiquetaCelda(nom), cajaCr[0], { hueca: true }); scene.add(CAJA_V);
            HUECO.y = y0; HUECO.pos = V3(RACK.x + 0.02, y0, zz); HUECO.dims = [w, h, d];
          } else {
            const c = crearCajaRep(w, h, d, etiquetaCelda(nom), cajaCr[TOCADAS.length % 3]); c.position.set(RACK.x + 0.02, y0, zz); scene.add(c); TOCADAS.push(c);
          }
          n++;
        }
        z = -0.15; continue;
      }
      const w = 0.26 + az() * 0.16, h = Math.min(hMax, 0.2 + az() * 0.16), d = 0.3 + az() * 0.1;
      if (z + w > RACK.z1 - 0.04) break;
      const c = crearCajaRep(w, h, d, etiquetaCelda(NOMBRES[k++ % NOMBRES.length]), cajaCr[Math.floor(az() * 3)]);
      c.position.set(RACK.x + 0.02 + (az() - 0.5) * 0.04, y0, z + w / 2); c.rotation.y = (az() - 0.5) * 0.06; CAJAS_FIJAS.add(c);
      z += w + 0.03 + az() * 0.03; n++;
    }
  }
  RACK.n = n;
  sombras(ESTANTE);
}
// la etiqueta blanca "Reservado · SBC 4127 · Walter" en la tapa de la caja llena (parte 2) y el filtro que asoma
const RESERVA = etiquetaCelda("RESERVADO\nSBC 4127 · WALTER", { fondo: "#5ce611", verde: true });
{
  const [w, h, d] = HUECO.dims;
  const et = mesh(planoEtiqueta(RESERVA, 0.3, 0.3 * (ETQ.ch / ETQ.cw)), etqM, d / 2 + 0.003, h * 0.5, 0); et.rotation.y = Math.PI / 2; et.castShadow = false; CAJA_F2.add(et);
  CAJA_F2.userData.et.position.y = h * 0.84; CAJA_F2.userData.et.scale.setScalar(0.62);   // la de siempre, más chica arriba
  CAJA_F2.userData.reserva = et;
}
// =====================================================================================================
// EL FILTRO DE ACEITE: cilindro corto navy liso con la base metálica (rosca al centro, agujeros, junta de goma negra).
// Origen en el centro; eje en y; la base hacia +y. `sucio`: manchas oscuras.
// =====================================================================================================
function crearFiltro(sucio = false) {
  const g = new THREE.Group();
  const cuerpoM = sucio ? mat(0x1f2a40, 0.7) : mat(C.navy3, 0.35, { metalness: 0.3 });
  g.add(mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.1, 28), cuerpoM));
  g.add(mesh(new THREE.CylinderGeometry(0.044, 0.048, 0.012, 28), cuerpoM, 0, -0.056, 0));
  for (const y of [-0.03, 0.0, 0.03]) g.add(mesh(new THREE.TorusGeometry(0.0485, 0.0016, 4, 28).rotateX(Math.PI / 2), mat(C.navy, 0.5), 0, y, 0));
  g.add(mesh(new THREE.CylinderGeometry(0.047, 0.047, 0.01, 28), mat(0xb4b8bf, 0.3, { metalness: 0.7 }), 0, 0.055, 0));
  g.add(mesh(new THREE.TorusGeometry(0.038, 0.005, 6, 28).rotateX(Math.PI / 2), M.goma, 0, 0.061, 0));
  g.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.016, 12), mat(0x8f969f, 0.3, { metalness: 0.7 }), 0, 0.065, 0));
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; g.add(mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.004, 8), M.navy, Math.cos(a) * 0.024, 0.061, Math.sin(a) * 0.024)); }
  if (sucio) for (const [a, y, s] of [[0.4, 0.01, 1], [2.1, -0.03, 0.8], [3.8, 0.025, 0.9], [5.0, -0.01, 0.7]]) { const m = mesh(new THREE.SphereGeometry(1, 10, 8), mat(0x0c0f16, 0.6, { transparent: true, opacity: 0.8, depthWrite: false }), Math.cos(a) * 0.048, y, Math.sin(a) * 0.048); m.scale.set(0.018 * s, 0.026 * s, 0.018 * s); m.castShadow = false; g.add(m); }
  return sombras(g);
}
const filtroViejo = crearFiltro(true); scene.add(filtroViejo);
const filtroNuevo = crearFiltro(false); scene.add(filtroNuevo);            // el de apuro (en la bolsita) y el que asoma en la caja llena
const filtroCaja = crearFiltro(false); filtroCaja.rotation.x = 0.0; scene.add(filtroCaja);
// =====================================================================================================
// EL BALDE CON EL ACEITE VIEJO y EL HILO DE ACEITE que cae del cárter
// =====================================================================================================
const BALDE = new THREE.Group(); scene.add(BALDE);
const ACEITE = new THREE.MeshStandardMaterial({ color: 0x15110c, roughness: 0.08, metalness: 0.25 });
const aceiteSup = mesh(new THREE.CircleGeometry(0.158, 32), ACEITE, 0, 0.22, 0); aceiteSup.rotation.x = -Math.PI / 2; aceiteSup.castShadow = false;
{
  const pl = mat(0x2c4268, 0.55);
  const cu = mesh(new THREE.CylinderGeometry(0.175, 0.15, 0.3, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0x2c4268, roughness: 0.55, side: THREE.DoubleSide }), 0, 0.15, 0); BALDE.add(cu);
  BALDE.add(mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.01, 32), pl, 0, 0.005, 0));
  BALDE.add(mesh(new THREE.TorusGeometry(0.175, 0.008, 6, 32).rotateX(Math.PI / 2), pl, 0, 0.3, 0));
  const asa = mesh(new THREE.TorusGeometry(0.17, 0.005, 6, 24, Math.PI), M.acero, 0, 0.3, 0); asa.rotation.y = Math.PI / 2; asa.rotation.z = -0.5; BALDE.add(asa);
  BALDE.add(aceiteSup);
  sombras(BALDE);
}
const HILO = mesh(new THREE.CylinderGeometry(0.006, 0.009, 1, 10), ACEITE); HILO.castShadow = false; scene.add(HILO);
const GOTA = mesh(new THREE.SphereGeometry(0.012, 10, 8), ACEITE); GOTA.scale.set(1, 1.5, 1); scene.add(GOTA);
// =====================================================================================================
// EL CASCO de Maxi (abierto, navy, visera crema, vincha verde) · el gancho de la pared
// Origen en el centro de la cabeza del personaje (se cuelga de la cabeza: el pelo se oculta).
// =====================================================================================================
function crearCasco() {
  const g = new THREE.Group();
  const cas = mesh(new THREE.SphereGeometry(0.355, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.56), mat(C.navy3, 0.3, { metalness: 0.1 })); cas.scale.set(1.0, 1.05, 1.08); g.add(cas);
  const borde = mesh(new THREE.TorusGeometry(0.338, 0.022, 8, 36).rotateX(Math.PI / 2), mat(C.navy, 0.5), 0, -0.065, 0); borde.scale.set(1.0, 1, 1.08); g.add(borde);
  g.add(mesh(new THREE.TorusGeometry(0.3, 0.018, 6, 36, Math.PI * 0.9).rotateX(Math.PI / 2).rotateY(Math.PI * 0.55), M.g, 0, 0.12, 0));
  const vis = mesh(new THREE.SphereGeometry(0.37, 24, 8, -0.75, 1.5, Math.PI * 0.42, 0.22), new THREE.MeshStandardMaterial({ color: C.cr, roughness: 0.4, side: THREE.DoubleSide }), 0, -0.02, 0.0); vis.rotation.y = 0; vis.scale.set(1, 1, 1.15); g.add(vis);
  return sombras(g);
}
const casco = crearCasco(); scene.add(casco);
const CASCO_PARED = V3(3.95, 1.62, ZF + 0.32);   // colgado en la pared del fondo, a la derecha del portón
{ const gc = new THREE.Group(); gc.position.set(CASCO_PARED.x, CASCO_PARED.y + 0.3, ZF + 0.12); SET.add(gc); gc.add(caja(0.12, 0.12, 0.03, M.navy3, 0, 0, 0, 0.01)); const p = mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.22, 8).rotateX(Math.PI / 2), M.acero, 0, -0.02, 0.11); gc.add(p); }
// =====================================================================================================
// LA MOTO de Maxi (la de caso-pedidosya sin la caja de reparto: navy con detalles crema, sin marca). Mira a +x local.
// =====================================================================================================
const MOTO = new THREE.Group(); scene.add(MOTO);
const ruedasMoto = [];
{
  const k = 0.82, gm = new THREE.Group(); gm.scale.setScalar(k); MOTO.add(gm);
  const rueda = () => { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.09, 12, 32), M.goma)); g.add(mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.1, 20).rotateX(Math.PI / 2), M.cr3)); for (let i = 0; i < 3; i++) { const r = mesh(rbox(0.04, 0.4, 0.04, 0.015), M.cr3); r.rotation.z = (i * Math.PI) / 3; g.add(r); } return g; };
  const r1 = rueda(), r2 = rueda(); r1.position.set(0.72, 0.35, 0); r2.position.set(-0.68, 0.35, 0); gm.add(r1, r2); ruedasMoto.push(r1, r2);
  gm.add(mesh(rbox(1.15, 0.28, 0.42, 0.1), M.navy3, -0.05, 0.62, 0));
  const fr = mesh(rbox(0.26, 0.75, 0.46, 0.1), M.navy3, 0.6, 0.85, 0); fr.rotation.z = -0.3; gm.add(fr);
  gm.add(mesh(rbox(0.3, 0.06, 0.47, 0.03), M.cr, 0.62, 0.62, 0));
  gm.add(mesh(rbox(0.66, 0.13, 0.4, 0.06), M.navy, -0.22, 0.84, 0));
  gm.add(mesh(rbox(0.5, 0.05, 0.44, 0.02), M.cr, -0.2, 0.76, 0));
  gm.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.8, 10).rotateX(Math.PI / 2), M.navy, 0.72, 1.28, 0));
  for (const s of [-1, 1]) gm.add(mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.12, 10).rotateX(Math.PI / 2), M.goma, 0.72, 1.28, s * 0.38));
  gm.add(mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.05, 16).rotateZ(Math.PI / 2), ML.faro, 0.86, 1.1, 0));
  gm.add(mesh(rbox(0.12, 0.08, 0.2, 0.03), M.red, -0.66, 0.7, 0));
  const esc = mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.5, 10).rotateZ(Math.PI / 2), M.acero, -0.5, 0.35, 0.2); gm.add(esc);
  sombras(MOTO);
}
MOTO.userData.asiento = V3(-0.2 * 0.82, 0.9 * 0.82, 0);
// =====================================================================================================
// EL RELOJ DE PARED (crearReloj: esfera crema, borde navy, agujas que giran según t) arriba del tablero de llaves
// =====================================================================================================
const RELOJ = crearReloj(0.32); RELOJ.position.set(4.7, 2.62, ZF + 0.16); scene.add(RELOJ);
// =====================================================================================================
// EL SEDÁN DEL TURNO DE LAS 9:30 (navy claro, SCD 7315), en la vereda frente al portón
// =====================================================================================================
const sedan = crearAuto(0x9fb3cc, "SCD 7315", {}); sedan.position.set(PCX - 0.3, 0.12, ZF - 2.6); sedan.rotation.y = 0; scene.add(sedan);
// =====================================================================================================
// LA SILLA DE PLÁSTICO (crema), EL TACHO (navy con bolsa crema), LA BOLSITA DE NYLON
// =====================================================================================================
function crearSilla() {
  const g = new THREE.Group(), m = mat(0xe9e6d8, 0.45);
  g.add(caja(0.46, 0.04, 0.44, m, 0, 0.44, 0, 0.02));
  const resp = caja(0.46, 0.4, 0.035, m, 0, 0.66, -0.21, 0.03); resp.rotation.x = -0.12; g.add(resp);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const p = mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.44, 8), m, sx * 0.2, 0.22, sz * 0.19); p.rotation.set(sz * 0.08, 0, -sx * 0.08); g.add(p); }
  for (const sx of [-1, 1]) g.add(caja(0.04, 0.03, 0.4, m, sx * 0.24, 0.6, 0.0, 0.01));
  return sombras(g);
}
const SILLA_P = { x: 0.95, z: -1.75, giro: -1.25 };
const silla = crearSilla(); silla.position.set(SILLA_P.x, 0, SILLA_P.z); silla.rotation.y = SILLA_P.giro; scene.add(silla);
const TACHO = new THREE.Group(); scene.add(TACHO);
{ TACHO.add(mesh(new THREE.CylinderGeometry(0.22, 0.19, 0.62, 28), M.navy3, 0, 0.31, 0)); const bo = mesh(new THREE.TorusGeometry(0.22, 0.03, 8, 28).rotateX(Math.PI / 2), mat(0xefeee5, 0.9), 0, 0.62, 0); TACHO.add(bo); const b2 = mesh(new THREE.CircleGeometry(0.2, 24), mat(0x0e1526, 0.9), 0, 0.6, 0); b2.rotation.x = -Math.PI / 2; TACHO.add(b2); sombras(TACHO); }
const TACHO_P = V3(-5.45, 0, 1.05); TACHO.position.copy(TACHO_P);
const BOLSA = new THREE.Group(); scene.add(BOLSA);
{
  const nylon = new THREE.MeshStandardMaterial({ color: 0xf4f6f8, roughness: 0.25, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide });
  const geo = new THREE.CylinderGeometry(0.075, 0.08, 0.2, 20, 4, true); const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i); const a = Math.atan2(p.getZ(i), p.getX(i)); const k = 1 + Math.sin(a * 5 + y * 20) * 0.06 - (y > 0.06 ? (y - 0.06) * 2.4 : 0); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); }
  geo.computeVertexNormals();
  const b = mesh(geo, nylon, 0, 0.1, 0); b.castShadow = false; BOLSA.add(b);
  for (const s of [-1, 1]) { const a = mesh(new THREE.TorusGeometry(0.035, 0.006, 6, 16, Math.PI), nylon, s * 0.03, 0.2, 0); a.castShadow = false; BOLSA.add(a); }
}
