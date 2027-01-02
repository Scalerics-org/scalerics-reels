// =====================================================================================================
// LOS PERSONAJES. Nadie tiene nada en las manos
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, mejillasBajas: true, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.12, parpadeosExtra: cfg.parp ?? [] });
const nucaMechas = (per, color) => { const pm = mat(color, 0.8), g = new THREE.IcosahedronGeometry(1, 1); let sd = 5; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 46; i++) { const a = Math.PI * (0.5 + 1.0 * rnd()), e = 0.35 + 1.45 * rnd(); const p = V3(Math.sin(a) * Math.sin(e), Math.cos(e), Math.cos(a) * Math.sin(e)).multiplyScalar(0.309); const m = mesh(g, pm, p.x, 0.296 + p.y, p.z); m.scale.setScalar(0.045 + 0.025 * rnd()); m.castShadow = false; per.cabeza.add(m); } };
const gotas = (per) => { const S = new THREE.Group(); per.cabeza.add(S); const gm = new THREE.MeshStandardMaterial({ color: 0x9fd0ee, roughness: 0.05, transparent: true, opacity: 0.95 });
  for (const [a, el, s] of [[-1.02, 0.16, 0.02], [1.0, 0.1, 0.021], [-1.12, -0.22, 0.018], [0.82, -0.5, 0.018], [-0.62, -0.58, 0.018]]) { const m = mesh(new THREE.SphereGeometry(1, 12, 10), gm); m.position.copy(V3(Math.sin(a) * Math.cos(el), Math.sin(el), Math.cos(a) * Math.cos(el)).multiplyScalar(0.306).add(V3(0, 0.276, 0))); m.scale.set(s * 0.8, s * 1.35, s * 0.6); S.add(m); } return S; };
const leandro = mkP({ ...ELENCO.leandro, campera: null, camisa: 0xf6f4ea, mangas: "cortas", cuello: MARCA.g, cuelloFino: true, cuelloBotones: false, cuelloAlto: 0.05, franja: null, pantalon: 0x1f3254, zapatos: 0xffffff });
nucaMechas(leandro, 0x4e3424);
{ const f = mesh(new THREE.TorusGeometry(0.243, 0.02, 8, 48), mat(MARCA.g, 0.5), 0, 0.1, 0); f.rotation.x = Math.PI / 2; f.scale.set(1, 0.86, 1); leandro.cuerpo.add(f); }
{ const v = mesh(new THREE.TorusGeometry(0.296, 0.03, 10, 44), mat(MARCA.g, 0.8), 0, 0.36, -0.01); v.rotation.x = Math.PI / 2 - 0.3; v.scale.set(1.03, 1.04, 0.95); leandro.cabeza.add(v); }
const SUDOR_L = gotas(leandro);
// Mauro: el de siempre, y el de Q4 con short crema (las piernas son de piel y el short va arriba del muslo)
function crearMauro(short) {
  const m = mkP({ ...ELENCO.mauro, auriculares: null, peinado: "corto", cortoMechas: true, franja: null, ...(short ? { pantalon: null } : {}) });
  { const f = mesh(new THREE.TorusGeometry(0.222, 0.011, 6, 40, Math.PI * 0.9), mat(MARCA.g, 0.5), 0, 0.33, 0); f.rotation.set(Math.PI / 2, 0, Math.PI * 0.05); f.scale.set(1, 0.875, 2.6); m.cuerpo.add(f); }
  { const pm = mat(ELENCO.mauro.pelo, 0.85); for (const s of [-1, 1]) for (const [a, e, r] of [[1.3, 0.3, 0.05], [1.5, 0.22, 0.055], [1.75, 0.18, 0.055], [2.0, 0.1, 0.06], [2.3, 0.0, 0.065]]) m.cabeza.add(mesh(new THREE.SphereGeometry(r, 14, 10), pm, Math.sin(s * a) * Math.cos(e) * 0.292, 0.276 + Math.sin(e) * 0.292, Math.cos(a) * Math.cos(e) * 0.292)); }
  m.cuerpo.add(crearToallaCuello(1.0, 0xf3f1e8));
  if (short) { const sm = mat(0xf3f1e8, 0.8); for (const piv of m.raiz.children[0].children.slice(0, 2)) { piv.add(mesh(new THREE.CylinderGeometry(0.084, 0.092, 0.2, 20), sm, 0, -0.085, 0)); piv.add(mesh(new THREE.SphereGeometry(0.085, 18, 12), sm, 0, 0.0, 0)); } }
  return m;
}
const mauro = crearMauro(false), mauroS = crearMauro(true); const SUDOR_M = gotas(mauroS);
const graciela = mkP({ ...ELENCO.clienta, lentes: null, camisa: 0xcfeebc, mangas: "largas", cuello: 0xb9dca4, cuelloFino: true, cuelloBotones: false, pollera: null, pantalon: MARCA.navy, zapatos: MARCA.g, aros: null });
{ const v = mesh(new THREE.TorusGeometry(0.29, 0.03, 10, 40), mat(MARCA.g, 0.8), 0, 0.33, -0.015); v.rotation.x = Math.PI / 2 - 0.42; v.scale.set(1.04, 1.06, 0.62); graciela.cabeza.add(v); }
const nacho = mkP({ ...ELENCO.nachoGym, camisa: 0x2f6a24, cuello: MARCA.cr, pantalon: 0x3a4a66, zapatos: 0xffffff }); nucaMechas(nacho, 0x6a4428);
const sole = mkP({ ...ELENCO.sole, camisa: 0x1b2c4c, cuello: MARCA.cr, pantalon: 0x5b6b85, zapatos: MARCA.g });
// Walter, recién llegado: remera crema de manga larga y el bolso cruzado, fijo al cuerpo
const walter = mkP({ ...ELENCO.walter, ojeras: null, corbata: null, campera: null, camisa: MARCA.cr, cuello: MARCA.cr2, cuelloFino: true, mangas: "cortas", pantalon: 0x1f3254, zapatos: 0xffffff }); nucaMechas(walter, PELO.castaño);
{ const c = crearCinta([[0.2, 0.47, 0.05], [0.13, 0.4, 0.215], [-0.05, 0.2, 0.262], [-0.24, 0.0, 0.17], [-0.3, -0.06, 0.0], [-0.22, 0.02, -0.19], [0.02, 0.26, -0.255], [0.16, 0.44, -0.15], [0.2, 0.47, 0.05]], 0.05, { onda: 0, color: MARCA.navy }); walter.cuerpo.add(c);
  const b = new THREE.Group(); b.position.set(-0.4, -0.1, 0.02); b.rotation.y = Math.PI / 2; b.add(mesh(rbox(0.46, 0.27, 0.2, 0.09, 4), M.navy2)); b.add(caja(0.47, 0.045, 0.205, M.g, 0, 0.03, 0, 0.02)); walter.cuerpo.add(b); }
// los de relleno: una sola pose, horneados (una malla por material); giran la cabeza y el torso
const muj = { cejaFina: true, pestanas: 0x1a1414, labiosPegados: true };
const RELLENO = [
  { nombre: "A", piel: PIEL.morena, pelo: PELO.negro, peinado: "texturado", texturaAlto: 0.5, cejasColor: 0x1e1a18, camisa: 0x8fb0cc, pantalon: MARCA.navy2, alto: 1.03, br: "costado" },
  { nombre: "B", piel: PIEL.clara, pelo: PELO.rubio, peinado: "mediaCola", cejasColor: 0x8a6a40, ...muj, labios: 0xb5555a, camisa: 0xe9e4d2, pantalon: MARCA.navy, alto: 0.95, br: "jarras" },
  { nombre: "C", piel: PIEL.trigueña, pelo: 0x3b2a22, peinado: "corto", cejasColor: 0x2a2220, barba: 0x2a2220, barbaLarga: 0.3, barbaOpacidad: 0.4, camisa: 0x6e8fbe, pantalon: 0x3a3f4a, alto: 1.0, br: "jarras" },
  { nombre: "D", piel: PIEL.media, pelo: PELO.castaño, peinado: "coleta", cejasColor: 0x4a3222, ...muj, labios: 0xa8484f, camisa: 0xcfeebc, pantalon: MARCA.navy, alto: 0.96, br: "costado" },
].map(({ br, ...c }) => { const p = mkP({ ...DEFECTO, mangas: "cortas", cuelloFino: true, cuelloBotones: false, cuelloAlto: 0.05, zapatos: MARCA.cr, nariz: 0.05, ...c }); p.br = br; return p; });
const ACTORES = { leandro, mauro, mauroS, graciela, nacho, sole, walter }, TODOS = [...Object.values(ACTORES), ...RELLENO];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
for (const S of [SUDOR_L, SUDOR_M]) S.traverse((o) => { o.castShadow = false; });
// la mano ABIERTA (palma, cuatro dedos, pulgar) en el lugar del índice del módulo: dedoI/dedoD 0 puño, 1 abierta; se orienta en manosAbiertas (08)
for (const p of Object.values(ACTORES)) for (const b of p.brazos) {
  const m = b.mano.children[0].material; b.cerrada = b.mano.children.filter((o) => o !== b.dedo && o.isMesh && o !== b.mano.children[0]); while (b.dedo.children.length) b.dedo.remove(b.dedo.children[0]);
  b.dedo.position.set(0, 0, 0); const g = new THREE.Group(); g.scale.setScalar(1.35); b.dedo.add(g);
  g.add(mesh(rbox(0.122, 0.11, 0.042, 0.02), m, 0, -0.055, 0));
  const D = (x, y, a, L, r) => { const f = new THREE.Group(); f.position.set(x, y, 0); f.rotation.z = a; g.add(f); f.add(mesh(new THREE.CylinderGeometry(r * 0.92, r, L, 12), m, 0, -L / 2, 0)); f.add(mesh(new THREE.SphereGeometry(r * 0.94, 12, 10), m, 0, -L, 0)); f.add(mesh(new THREE.SphereGeometry(r, 12, 10), m, 0, 0, 0)); };
  const s = b.s; D(s * 0.045, -0.1, s * 0.26, 0.085, 0.0165); D(s * 0.016, -0.108, s * 0.08, 0.1, 0.0172); D(s * -0.014, -0.106, s * -0.1, 0.094, 0.0168); D(s * -0.043, -0.097, s * -0.3, 0.072, 0.0152); D(s * 0.05, -0.035, s * 0.98, 0.082, 0.02);
}
for (const p of TODOS) for (const b of p.brazos) for (const o of b.mano.children) if (o.isMesh && Math.abs(o.scale.x - 0.004) < 1e-6) { o.scale.set(0.003, 0.014, 0.003); o.position.y = -0.092; o.position.z = 0.0355; }
