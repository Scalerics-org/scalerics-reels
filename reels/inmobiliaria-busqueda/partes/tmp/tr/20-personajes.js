
// =====================================================================================================
// LOS PERSONAJES (Silvana, Diego y Agustina, los de la serie; don Alberto no tiene cuerpo: avatar "DA") Y EL CACHORRO
// =====================================================================================================
const silvana = crearPersonaje({ ...DEFECTO, nombre: "Silvana", mejillasBajas: true, piel: PIEL.clara, pelo: 0x9ea3ad, peinado: "rodete", rodeteAtras: 0.42, cejasColor: 0x8a7f72, cejaFina: true, pestanas: 0x1a1414, cuelloFino: true,
  camisa: C.cr, mangas: "largas", cuello: C.cr, cuelloBotones: false, campera: { color: C.navy3, cuello: C.navy3, cierre: C.navy2, abierta: true },
  pantalon: C.navy, zapatos: C.navy2, aros: C.g, labiosPegados: true, labios: 0xb5555a, mejillas: 0xe8968a, panza: 1.02, nariz: 0.05, alto: 0.98, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const diego = crearPersonaje({ ...DEFECTO, nombre: "Diego", mejillasBajas: true, piel: PIEL.clara, pelo: PELO.castaño, peinado: "jopo", jopoAlto: 0.7, barba: 0x4a3222, barbaLarga: 0.4, barbaOpacidad: 0.6, cejasColor: 0x4a3222,
  camisa: 0xf7f7f2, mangas: "largas", cuello: 0xf7f7f2, cuelloBotones: false, campera: { color: C.navy2, cuello: C.navy2, cierre: C.navy3, abierta: true },
  pantalon: 0x3a3f4a, zapatos: 0x3b2a20, panza: 0.98, nariz: 0.056, mejillas: 0xe39282, alto: 1.03, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const agustina = crearPersonaje({ ...DEFECTO, nombre: "Agustina", mejillasBajas: true, piel: PIEL.media, pelo: 0x3b2a22, peinado: "coletaAlta", cejasColor: 0x3b2a22, cejaFina: true, pestanas: 0x1a1414, cuelloFino: true,
  camisa: C.navy3, mangas: "largas", cuello: null, cuelloBotones: false, cuelloAlto: 0.06, franja: null, campera: { color: C.cr, cuello: C.cr2, cierre: C.navy3, abierta: true },
  pantalon: 0x34466a, zapatos: C.cr, aros: C.g, labiosPegados: true, labios: 0xb5555a, mejillas: 0xe39282, panza: 0.95, nariz: 0.046, alto: 0.96, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const TODOS = [silvana, diego, agustina];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// el cachorro de Agustina (NUEVO en la serie): caramelo, orejas caídas, collar verde
const perro = crearPerro({ color: 0xe0a85c, claro: 0xf6ead2, oscuro: 0xa5703a, orejaD: "caida", orejaI: "caida", escala: 0.5, collar: 0x5ce611, chapita: 0xefeee5, mancha: true, cachorro: true });
scene.add(perro.raiz); perro.raiz.traverse((o) => { if (o.isMesh) o.receiveShadow = false; }); perro.panuelo.visible = false; perro.curita.visible = false;
// la correa (Q3): un tubo navy de la mano de Agustina al collar
const correaGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0, 0, 0), V3(0, -0.1, 0), V3(0, -0.2, 0)]), 24, 0.0045, 6, false);
const correa = new THREE.Mesh(correaGeo, M.navy); correa.frustumCulled = false; scene.add(correa);
function ponerCorrea(a, b) {
  const m = a.clone().lerp(b, 0.5); m.y -= 0.12 + 0.1 * Math.max(0, 0.6 - a.distanceTo(b));
  correa.geometry.dispose(); correa.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a, a.clone().lerp(m, 0.5).setY(lerp(a.y, m.y, 0.75)), m, m.clone().lerp(b, 0.5).setY(lerp(m.y, b.y, 0.4)), b]), 28, 0.0045, 6, false);
}
// los celulares en la mano: el de Agustina (verde oscuro)
const celA = crearCelular(pantA, C.gd, 0.08 * 1.25, 0.16 * 1.25); scene.add(celA);
