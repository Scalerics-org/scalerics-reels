// =====================================================================================================
// LOS PERSONAJES Y LOS PERROS
// =====================================================================================================
const PJ = (c, extra = {}) => crearPersonaje({ ...c, dedos: true, parpadeoCada: 999, labioContorno: true, ...extra });
const bruno = PJ(ELENCO.bruno), gerardo = PJ(ELENCO.gerardo), ines = PJ(ELENCO.ines, { sinFlequillo: true });
const TODOS = [bruno, gerardo, ines];
ines.cabeza.traverse((o) => { if (o.isMesh && o.material?.color?.getHex?.() === 0x5a4636) o.position.y -= 0.03; });
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// el estetoscopio navy de Inés (al cuello)
{ const pts = [V3(-0.05, 0.31, 0.19), V3(-0.1, 0.44, 0.14), V3(-0.1, 0.53, 0.0), V3(0, 0.55, -0.1), V3(0.1, 0.53, 0.0), V3(0.1, 0.44, 0.14), V3(0.07, 0.36, 0.19)];
  ines.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.011, 8), M.navy)); const c = mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.016, 20), M.metal, -0.05, 0.3, 0.2); c.rotation.x = Math.PI / 2 - 0.25; ines.cuerpo.add(c); }
const coco = crearPerro({ ...PERROS.cocoPro }), mora = crearPerro({ ...PERROS.mora, escala: 0.6 }), negro = crearPerro({ ...PERROS.negro, escala: 0.6 });
for (const d of [coco, mora, negro]) { scene.add(d.raiz); d.raiz.traverse((o) => { if (o.isMesh) o.receiveShadow = false; }); }
// el jamón que cuelga de la boca (hijo del hocico)
coco.hoc.add(JAM);
function ponerPerro(d, p) { d.poner(p); d.panuelo.visible = false; d.curita.visible = false; d.raiz.updateMatrixWorld(true); }
// ---- FOTOS para los avatares del panel y de la ficha ----
const FOTO = {};
const fotoPerro = (d, y, dist, fondo) => { const v = d.raiz.scale.x; const cv = fotoRT(256, 256, (esc) => { ponerPerro(d, { sentado: 1, cola: 0.6, orejas: 0.8, jadeo: 0.5, cejas: 0.4, cabeza: { giro: 0.1, asiente: 0, ladea: 0.1 }, t: 0.3 }); return prestar(esc, d.raiz, V3(0, 0, 0), 0); }, [0, y + 0.05, dist], [0, y, 0], fondo, 30); return cv; };
JAM.visible = false; FOTO.coco = fotoPerro(coco, 0.64, 1.25, 0x365f28); FOTO.mora = fotoPerro(mora, 0.46, 0.95, 0xcfeebc); FOTO.negro = fotoPerro(negro, 0.46, 0.95, 0xefeee5);
for (const d of [mora, negro]) scene.remove(d.raiz);   // solo para las fotos del panel
