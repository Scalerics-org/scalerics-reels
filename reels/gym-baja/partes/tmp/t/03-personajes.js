
// =====================================================================================================
// LOS PERSONAJES: Mauro (de gym-cupo), Nacho (nuevo: de oficina y de gimnasio), y de relleno Graciela, Majo y Sole
// =====================================================================================================
const parp = (...ts) => ts.filter((v) => typeof v === "number" && !Number.isNaN(v)).map(r2);
const mauro = crearPersonaje({ ...ELENCO.mauro, peinado: "corto", cortoMechas: true, franja: null, dedos: true, parpadeoCada: 999, parpadeosExtra: parp(T.n1 + 0.6, T.q1 + 0.35) });
// la franja verde de marca en el pecho de Mauro: una banda chata solo adelante (como en gym-cupo)
{ const f = mesh(new THREE.TorusGeometry(0.222, 0.011, 6, 40, Math.PI * 0.9), mat(MARCA.g, 0.5), 0, 0.33, 0); f.rotation.set(Math.PI / 2, 0, Math.PI * 0.05); f.scale.set(1, 0.875, 2.6); f.castShadow = false; mauro.cuerpo.add(f); }
const nacho = crearPersonaje({ ...ELENCO.nacho, dedos: true, parpadeoCada: 999, parpadeosExtra: parp(T.p1m + 1.2, T.q2 + 0.2) });
const nachoG = crearPersonaje({ ...ELENCO.nachoGym, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const graciela = crearPersonaje({ ...ELENCO.clienta, lentes: null, camisa: MARCA.cr, cuello: MARCA.cr2, cuelloFino: true, cuelloBotones: false, pollera: null, pantalon: MARCA.navy, zapatos: MARCA.cr, aros: null, parpadeoCada: 999 });
{ const v = mesh(new THREE.TorusGeometry(0.29, 0.03, 10, 40), mat(MARCA.g, 0.8), 0, 0.33, -0.015); v.rotation.x = Math.PI / 2 - 0.42; v.scale.set(1.04, 1.06, 0.62); v.castShadow = false; graciela.cabeza.add(v); }
const majo = crearPersonaje({ ...ELENCO.majo, parpadeoCada: 999 });
const sole = crearPersonaje({ ...ELENCO.sole, parpadeoCada: 999 });
const TODOS = [mauro, nacho, nachoG, graciela, majo, sole];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
