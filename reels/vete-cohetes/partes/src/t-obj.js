// =====================================================================================================
// LOS OBJETOS
// =====================================================================================================
// ---- el fichero metálico navy sobre el mostrador: el cajón sale hacia el lado de Inés y Bruno (+z) ----
const FICHERO = new THREE.Group(); FICHERO.position.set(1.7, MOS.alto, MOS.z - 0.03); scene.add(FICHERO);
const FCAJON = new THREE.Group(); FICHERO.add(FCAJON);
{
  const w = 0.36, h = 0.27, d = 0.4;
  FICHERO.add(caja(w, 0.02, d, M.edge, 0, h - 0.01, 0, 0.006)); FICHERO.add(caja(w, 0.02, d, M.edge, 0, 0.01, 0, 0.006)); for (const s of [-1, 1]) FICHERO.add(caja(0.02, h, d, M.edge, s * (w / 2 - 0.01), h / 2, 0, 0.006)); FICHERO.add(caja(w, h, 0.02, M.edge, 0, h / 2, -d / 2 + 0.01, 0.006));
  const et = lienzo(512, 200, (x, W, H) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 120); x.fillText("FICHAS", W / 2, H / 2 + 8); });
  { const p = plano(0.25, 0.098, et, 0, h / 2, -d / 2 - 0.002); p.rotation.y = Math.PI; FICHERO.add(p); }
  FCAJON.add(caja(w - 0.05, 0.015, d - 0.03, M.navy3, 0, 0.035, 0, 0.004)); for (const s of [-1, 1]) FCAJON.add(caja(0.012, 0.13, d - 0.03, M.navy3, s * (w / 2 - 0.035), 0.1, 0, 0.004)); FCAJON.add(caja(w - 0.045, h - 0.05, 0.02, M.navy3, 0, h / 2, d / 2 - 0.005, 0.006)); FCAJON.add(caja(0.1, 0.025, 0.03, M.acero, 0, h / 2, d / 2 + 0.018, 0.008));
  for (let i = 0; i < 9; i++) { const c = caja(w - 0.09, 0.15 + (i % 3) * 0.008, 0.006, i % 4 === 2 ? M.g : M.cr2, 0, 0.12, -d / 2 + 0.06 + i * 0.036, 0.002); c.rotation.x = -0.12; FCAJON.add(c); }
  sombras(FICHERO);
}
// ---- la ficha de cartón de Simón (la misma hoja del inserto) y la birome ----
const FW = 960, FH = 1180;
const fichaT = lienzo(FW, FH, () => {});
const FICHA = new THREE.Group(); scene.add(FICHA);
{ FICHA.add(caja(0.21, 0.258, 0.005, M.cr, 0, 0, 0, 0.002)); const p = plano(0.208, 0.2557, fichaT, 0, 0, 0.0031); FICHA.add(p); const b = plano(0.208, 0.2557, lienzo(512, 630, (x, w, h) => { x.fillStyle = "#e6dfc6"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, 40); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = CAVF(700, 170); x.fillText("SIMÓN", w / 2, h / 2); }), 0, 0, -0.0031); b.rotation.y = Math.PI; FICHA.add(b); sombras(FICHA); }
// ---- la correa: tramos finos en curva (de la mano, o del piso, al collar) ----
const CORREA_N = 10, CORREAS = []; { const m = mat(0x5ce611, 0.6); for (let i = 0; i < CORREA_N; i++) { const c = mesh(CIL1, m); CORREAS.push(c); scene.add(c); } }
function ponerCorrea(a, b, cuelga, r = 0.0085) { let p = a.clone(); for (let i = 0; i < CORREA_N; i++) { const u = (i + 1) / CORREA_N, q = a.clone().lerp(b, u); q.y = Math.max(0.012, q.y - cuelga * 4 * u * (1 - u)); entre(CORREAS[i], p, q, r); p = q; } }
// ---- el pan dulce: alto, papel crema plisado, la cúpula dorada y el moño verde (origen en la base) ----
const PAN_D = new THREE.Group(); scene.add(PAN_D);
{
  const s = []; for (let i = 0; i <= 64; i++) { const a = (i / 64) * Math.PI * 2, r = 0.108 + 0.004 * Math.cos(a * 32); s.push(new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r)); }
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(s), { depth: 0.2, bevelEnabled: false, curveSegments: 1 }); g.rotateX(-Math.PI / 2); PAN_D.add(mesh(g, mat(0xf3ead2, 0.85)));
  const cup = mesh(new THREE.SphereGeometry(0.122, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xb9732f, 0.6), 0, 0.195, 0); cup.scale.y = 0.8; PAN_D.add(cup);
  const a = rng(9); for (let i = 0; i < 16; i++) { const th = a() * 6.28, ph = a() * 1.15, m = i % 3 === 0 ? M.g : i % 3 === 1 ? mat(0x7a3f22, 0.7) : M.cr; PAN_D.add(mesh(ESF, m, Math.sin(ph) * Math.cos(th) * 0.121, 0.195 + Math.cos(ph) * 0.098, Math.sin(ph) * Math.sin(th) * 0.121, 0.012)); }
  const cinta = mesh(new THREE.CylinderGeometry(0.1145, 0.1145, 0.032, 40), M.g, 0, 0.1, 0); PAN_D.add(cinta);
  for (const sx of [-1, 1]) { const l = mesh(ESF, M.g, sx * 0.05, 0.105, 0.122, 0.05, 0.034, 0.02); l.rotation.z = sx * 0.3; PAN_D.add(l); const c = mesh(ESF, M.gd, sx * 0.026, 0.055, 0.12, 0.014, 0.045, 0.01); c.rotation.z = sx * 0.3; PAN_D.add(c); } PAN_D.add(mesh(ESF, M.gd, 0, 0.103, 0.13, 0.02)); sombras(PAN_D);
}
// ---- la tablet en su atril (la pantalla hacia Inés y Bruno, +z), la del consultorio y el celular de Walter ----
const tabletAtril = (tex) => { const T0 = new THREE.Group(), pv = new THREE.Group(); pv.rotation.x = -0.3; T0.add(pv); pv.add(caja(0.27, 0.36, 0.016, M.navy, 0, 0.2, 0, 0.012)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.248, 0.338), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); p.position.set(0, 0.2, 0.009); pv.add(p); const hue = plano(0.1, 0.1, lienzo(128, 128, (x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; huella(x, w / 2, h / 2 + 4, 0.62); }), 0, 0.22, -0.0092); hue.rotation.y = Math.PI; pv.add(hue); T0.add(caja(0.16, 0.014, 0.16, M.navy3, 0, 0.007, -0.03, 0.005)); const ap = caja(0.05, 0.2, 0.012, M.navy3, 0, 0.1, -0.075, 0.005); ap.rotation.x = 0.2; T0.add(ap); sombras(T0); scene.add(T0); return T0; };
const pantT = lienzo(900, 1230, () => {}), pantC = lienzo(900, 1230, () => {}), pantW = lienzo(520, 1060, () => {});
const TABM = tabletAtril(pantT); TABM.position.set(1.12, MOS.alto, MOS.z + 0.02); TABM.rotation.y = -0.12;
const TABC = tabletAtril(pantC); TABC.position.set(CX + 0.62, CMD.alto, CMD.z + 0.05); TABC.scale.setScalar(1.35);
const CELW = crearCelular(pantW, 0x365f28, 0.08, 0.162); CELW.scale.setScalar(1.5); scene.add(CELW);
const MATE = crearMate(); scene.add(MATE);
const BIROME = crearLapicera(); BIROME.scale.setScalar(1.3); scene.add(BIROME);
