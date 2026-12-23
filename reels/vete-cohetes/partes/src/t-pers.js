// =====================================================================================================
// LOS PERSONAJES Y LOS PERROS
// =====================================================================================================
const PJ = (c, extra = {}) => crearPersonaje({ ...c, dedos: true, parpadeoCada: 999, labioContorno: true, ...extra });
const bruno = PJ(ELENCO.bruno), walter = PJ(ELENCO.walter, { cuello: null }), gerardo = PJ(ELENCO.gerardo), graciela = PJ(ELENCO.clienta, { lentesSimples: true }), ines = PJ(ELENCO.ines, { sinFlequillo: true });
// la fila de la vereda (sin nombre): tres vecinos con su perro en brazos
const f1 = PJ(ELENCO.gerardo, { nombre: "f1", piel: PIEL.trigueña, pelo: PELO.negro, peinado: "corto", bigote: null, cejasColor: 0x221a16, camisa: 0x365f28, cuello: MARCA.cr, pantalon: MARCA.navy2, panza: 1.0 });
const f2 = PJ(ELENCO.ines, { nombre: "f2", pelo: 0x3b2a22, camisa: MARCA.cr, cuello: MARCA.navy, pantalon: MARCA.navy3, sinFlequillo: true });
const f3 = PJ(ELENCO.gerardo, { nombre: "f3", piel: PIEL.clara, pelo: PELO.rubio, peinado: "corto", bigote: null, cejasColor: 0xb8964e, camisa: MARCA.navy3, cuello: MARCA.navy3, panza: 1.02 });
const TODOS = [bruno, walter, gerardo, graciela, ines, f1, f2, f3];
const FILA = [f1, f2, f3];
ines.cabeza.traverse((o) => { if (o.isMesh && o.material?.color?.getHex?.() === 0x5a4636) o.position.y -= 0.03; });
for (const b of walter.brazos) if (b.puno) b.puno.visible = false;
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// el estetoscopio navy de Inés (al cuello) y su cartera (al hombro derecho: correa y bolso verde apagado)
{ const pts = [V3(-0.05, 0.31, 0.19), V3(-0.1, 0.44, 0.14), V3(-0.1, 0.53, 0.0), V3(0, 0.55, -0.1), V3(0.1, 0.53, 0.0), V3(0.1, 0.44, 0.14), V3(0.07, 0.36, 0.19)];
  ines.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.011, 8), M.navy)); const c = mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.016, 20), M.metal, -0.05, 0.3, 0.2); c.rotation.x = Math.PI / 2 - 0.25; ines.cuerpo.add(c); }
const CARTERA = new THREE.Group(); ines.cuerpo.add(CARTERA);
{ const cu = mat(0x8a5a34, 0.6); const s = 1;   // al hombro izquierdo (+x)
  CARTERA.add(caja(0.1, 0.22, 0.27, cu, s * 0.345, -0.02, -0.02, 0.035)); CARTERA.add(caja(0.108, 0.1, 0.275, mat(0x6e4526, 0.6), s * 0.345, 0.05, -0.02, 0.03)); CARTERA.add(caja(0.012, 0.035, 0.05, mat(0xd8b45a, 0.35, { metalness: 0.4 }), s * 0.402, 0.02, -0.02, 0.005));
  CARTERA.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0.335, 0.09, 0.08), V3(0.285, 0.27, 0.155), V3(0.2, 0.42, 0.16), V3(0.15, 0.5, 0.075), V3(0.145, 0.522, 0.0), V3(0.15, 0.5, -0.075), V3(0.2, 0.42, -0.16), V3(0.285, 0.27, -0.155), V3(0.335, 0.09, -0.12)]), 48, 0.013, 8), cu)); sombras(CARTERA); }   // (r1) una sola tira que rodea el hombro
const simon = crearPerro({ ...PERROS.simon }), coco = crearPerro({ ...PERROS.coco, escala: 0.6 }), mora = crearPerro({ ...PERROS.mora, escala: 0.6 });
const lola = crearPerro({ ...PERROS.lola, escala: 0.6 }), pancho = crearPerro({ ...PERROS.pancho, escala: 0.6 }), toto = crearPerro({ ...PERROS.toto, escala: 0.6 });
const PERRITOS = [simon, coco, mora, lola, pancho, toto];
for (const d of PERRITOS) { scene.add(d.raiz); d.raiz.traverse((o) => { if (o.isMesh) o.receiveShadow = false; }); }
simon.collar.children[0].scale.set(1.16, 1.16, 1.25);   // el collar por fuera del cuello crema
function ponerPerro(d, p) { d.poner(p); d.panuelo.visible = false; d.curita.visible = false; d.raiz.updateMatrixWorld(true); }
// ---- FOTOS para los avatares del panel y de la ficha ----
const FOTO = {};
const fotoPerro = (d, y, dist, fondo) => { const v = d.raiz.scale.x; const cv = fotoRT(256, 256, (esc) => { ponerPerro(d, { sentado: 1, cola: 0.6, orejas: 0.8, jadeo: 0.5, cejas: 0.4, cabeza: { giro: 0.1, asiente: 0, ladea: 0.1 }, t: 0.3 }); return prestar(esc, d.raiz, V3(0, 0, 0), 0); }, [0, y + 0.05, dist], [0, y, 0], fondo, 30); return cv; };
FOTO.simon = fotoPerro(simon, 0.98, 1.6, 0xcfeebc); FOTO.coco = fotoPerro(coco, 0.45, 0.85, 0xd9d7c9); FOTO.mora = fotoPerro(mora, 0.46, 0.95, 0xcfeebc); FOTO.lola = fotoPerro(lola, 0.45, 0.85, 0xd9d7c9);
FOTO.bruno = fotoRT(256, 256, (esc) => { bruno.poner({ ...CARA.neutra, cabeza: { giro: -0.1, asiente: 0.0, ladea: -0.04 }, ...BRAZOS.costado, t: 0.5 }); bruno.ojoLejano(V3(0.1, 1.45, 1.5)); return prestar(esc, bruno.raiz, V3(0, 0, 0), 0.0); }, [0.04, 1.52, 1.45], [0, 1.48, 0], 0xcfeebc, 30);
FOTO.walter = fotoRT(320, 320, (esc) => { walter.poner({ ...CARA.sonrisa, cabeza: { giro: -0.1, asiente: 0.0, ladea: -0.04 }, ...BRAZOS.costado, t: 0.5 }); walter.ojoLejano(V3(0.1, 1.45, 1.5)); return prestar(esc, walter.raiz, V3(0, 0, 0), 0.0); }, [0.04, 1.5, 1.45], [0, 1.46, 0], 0xcfeebc, 30);
