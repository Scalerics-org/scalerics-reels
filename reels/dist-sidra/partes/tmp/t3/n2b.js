const TODOS = [ruben, dario, graciela, hector, nico, marta];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// los celulares: Graciela (funda verde), Héctor (navy), Nico (navy claro); el de Rubén (celR) y la tablet vienen de arriba
const pantG = lienzo(600, 1215, () => {}), pantH = lienzo(600, 1215, () => {}), pantN = lienzo(600, 1215, () => {});
const celG = crearCel(pantG, C.g); scene.add(celG);
const celH = crearCel(pantH, C.navy); scene.add(celH);
const celN = crearCel(pantN, C.edge); scene.add(celN);
const TAB = { W: 0.2, H: 0.28 };
const pantT = lienzo(840, 1176, () => {});
const tablet = crearCel(pantT, C.navy, TAB.W, TAB.H); scene.add(tablet);
{ const correa = caja(0.05, TAB.H * 0.82, 0.03, M.navy3, 0, 0, -0.018, 0.008); correa.rotation.z = Math.PI / 2; tablet.add(correa); }
