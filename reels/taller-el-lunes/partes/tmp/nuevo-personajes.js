// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const oscar = crearPersonaje({ ...ELENCO.oscar, franja: null, cuelloAlto: 0.03, dedos: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const maxi = crearPersonaje({ ...ELENCO.maxi, mangas: "largas", dedos: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const walter = crearPersonaje({ ...ELENCO.walter, dedos: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const graciela = crearPersonaje({ ...ELENCO.clienta, dedos: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const daniel = crearPersonaje({ ...ELENCO.daniel, dedos: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const TODOS = [oscar, maxi, walter, graciela, daniel];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
const GRASA = new THREE.MeshStandardMaterial({ color: 0x2a2d33, roughness: 0.6, transparent: true, opacity: 0.7, depthWrite: false });
{ const mp = mesh(new THREE.SphereGeometry(1, 12, 8), GRASA, 0.11, 0.18, 0.215); mp.scale.set(0.035, 0.022, 0.01); oscar.cuerpo.add(mp); }
// la mancha de grasa en la mejilla de Maxi (Q5: sale de abajo del auto)
const grasaMaxi = mesh(new THREE.SphereGeometry(1, 12, 8), GRASA, -0.17, 0.06, 0.27); grasaMaxi.scale.set(0.045, 0.028, 0.012); grasaMaxi.castShadow = false; maxi.cabeza.add(grasaMaxi);
const peloMaxi = []; maxi.cabeza.traverse((o) => { if (o.isMesh && o.material && o.material.color && o.material.color.getHex() === ELENCO.maxi.pelo) peloMaxi.push(o); });
// las llaves: la de Walter con el llavero verde (mano derecha), la de Daniel (P3c), la llave combinada de Maxi (Q5m)
const crearLlave = (llavero) => { const g = new THREE.Group(); g.add(caja(0.035, 0.05, 0.015, M.navy, 0, 0, 0, 0.008)); g.add(caja(0.012, 0.055, 0.004, M.acero, 0, 0.05, 0, 0.002)); g.add(mesh(new THREE.TorusGeometry(0.018, 0.004, 6, 14), M.acero, 0, -0.035, 0)); g.add(caja(0.04, 0.055, 0.012, llavero, 0, -0.075, 0, 0.012)); return g; };
const llave = crearLlave(M.g); walter.brazos[1].mano.add(llave); llave.position.set(0, -0.02, 0.05); llave.scale.setScalar(1.6);
const llaveD = crearLlave(M.cr); daniel.brazos[1].mano.add(llaveD); llaveD.position.set(0, -0.06, 0.04); llaveD.scale.setScalar(1.3);
const llaveM = new THREE.Group(); maxi.brazos[1].mano.add(llaveM); llaveM.add(caja(0.025, 0.2, 0.01, M.acero, 0, -0.06, 0.02, 0.004)); llaveM.add(mesh(new THREE.TorusGeometry(0.022, 0.007, 6, 14), M.acero, 0, 0.05, 0.02)); llaveM.visible = false;
// las manos de los insertos: el dedo de Daniel (el link, el recordatorio) y la mano de Maxi con el fibrón
const manoDedoD = crearManoDedo(ELENCO.daniel.piel, MARCA.navy3); scene.add(manoDedoD);
const manoFib = crearManoInserto(ELENCO.maxi.piel, MARCA.gd); scene.add(manoFib);
