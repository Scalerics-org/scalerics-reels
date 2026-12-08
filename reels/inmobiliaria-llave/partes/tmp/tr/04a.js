
// =====================================================================================================
// LOS PERSONAJES: Silvana, Diego y Romina (los de la serie), Ana y Martín (la pareja de inmobiliaria-visitas) y RAMÓN,
// el portero (NUEVO: ~65, piel morena, costados grises, cejas finas grises, campera de trabajo gris con cierre, llavero
// enorme en el cinturón y escoba)
// =====================================================================================================
const silvana = crearPersonaje({ ...DEFECTO, nombre: "Silvana", mejillasBajas: true, piel: PIEL.clara, pelo: 0x9ea3ad, peinado: "rodete", rodeteAtras: 0.42, cejasColor: 0x8a7f72, cejaFina: true, pestanas: 0x1a1414, cuelloFino: true,
  camisa: C.cr, mangas: "largas", cuello: C.cr, cuelloBotones: false, campera: { color: C.navy3, cuello: C.navy3, cierre: C.navy2, abierta: true },
  pantalon: C.navy, zapatos: C.navy2, aros: C.g, labiosPegados: true, labios: 0xb5555a, mejillas: 0xe8968a, panza: 1.02, nariz: 0.05, alto: 0.98, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const diego = crearPersonaje({ ...DEFECTO, nombre: "Diego", mejillasBajas: true, piel: PIEL.clara, pelo: PELO.castaño, peinado: "jopo", jopoAlto: 0.7, barba: 0x4a3222, barbaLarga: 0.4, barbaOpacidad: 0.6, cejasColor: 0x4a3222,
  camisa: 0xf7f7f2, mangas: "largas", cuello: 0xf7f7f2, cuelloBotones: false, campera: { color: C.navy2, cuello: C.navy2, cierre: C.navy3, abierta: true },
  pantalon: 0x3a3f4a, zapatos: 0x3b2a20, panza: 0.98, nariz: 0.056, mejillas: 0xe39282, alto: 1.03, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const romina = crearPersonaje({ ...DEFECTO, nombre: "Romina", mejillasBajas: true, piel: PIEL.trigueña, pelo: 0x3a2418, peinado: "coleta", cejasColor: 0x2a1e18, cejaFina: true, pestanas: 0x1a1414, cuelloFino: true,
  camisa: C.navy3, mangas: "largas", cuello: C.cr, cuelloBotones: false, cuelloAlto: 0.06, pantalon: C.cr2, zapatos: C.navy, aros: C.cr, labiosPegados: true, labios: 0x9a4a4a, mejillas: 0xc9785e,
  panza: 0.96, nariz: 0.046, alto: 0.96, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const ana = crearPersonaje({ ...DEFECTO, nombre: "Ana", mejillasBajas: true, piel: PIEL.clara, pelo: PELO.rubio, peinado: "coleta", cejasColor: 0x9a7a4a, cejaFina: true, pestanas: 0x1a1414, cuelloFino: true,
  camisa: C.cr, mangas: "largas", campera: { color: C.cr, cuello: C.cr2, cierre: C.cr3, abierta: false }, pantalon: C.navy2, zapatos: C.cr, labiosPegados: true, labios: 0xb5555a, mejillas: 0xe8968a, nariz: 0.046, alto: 0.96, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const martin = crearPersonaje({ ...DEFECTO, nombre: "Martín", mejillasBajas: true, piel: PIEL.media, pelo: PELO.negro, peinado: "texturado", texturaAlto: 0.6, cejasColor: 0x2a2220,
  camisa: C.navy3, mangas: "largas", cuello: C.cr, cuelloBotones: false, pantalon: 0x3a3f4a, zapatos: 0x2a2220, nariz: 0.056, mejillas: 0xd98a78, alto: 1.03, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const ramon = crearPersonaje({ ...DEFECTO, nombre: "Ramón", mejillasBajas: true, piel: 0xa9714c, pelo: 0x9a9894, peinado: "costados", cejasColor: 0xb9b5ad, cejaFina: true,
  camisa: 0x5f6672, mangas: "largas", cuello: 0x5f6672, cuelloBotones: false, campera: { color: 0x8a909a, cuello: 0x777d87, cierre: 0x4a505a, abierta: false },
  pantalon: C.navy2, zapatos: 0x2a2220, panza: 1.12, nariz: 0.066, mejillas: 0xb8644e, alto: 0.98, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const TODOS = [silvana, diego, romina, ana, martin, ramon];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// ---- utilería en las manos ----
// EL LLAVERO DE ROMINA: aro de 10 cm con 25 llaves (parte 1: etiquetas kraft a mano; "P. C." adelante, al medio); en la
// parte 2 lleva solo las dos que sacó (PTC-07 y PCA-03), con etiqueta impresa
function crearLlavero(lista, R = 0.05) {
  const g = new THREE.Group();
  g.add(mesh(new THREE.TorusGeometry(R, 0.0045, 8, 40), plata));
  const n = lista.length, ll = [];
  lista.forEach(([tipo, txt, cod, i], k) => {
    const u = n === 1 ? 0.5 : k / (n - 1), a = lerp(-1.5, 1.5, u);   // ángulo desde abajo
    const l = crearLlave({ tipo, txt, codigo: cod, sem: i + 1, metal: i % 3 === 1 ? 1 : 0, forma: i % 4 === 2 ? 1 : 0, R: 0.034, hilo: tipo === "kraft" ? 0.014 + (k % 3) * 0.01 : 0.012 });
    l.position.set(Math.sin(a) * R, -Math.cos(a) * R, ((k * 7) % 5 - 2) * 0.006);
    l.rotation.z = a * 0.55; l.rotation.y = ((k * 11) % 7 - 3) * 0.12;
    l.userData.a = a; l.userData.i = i; g.add(l); ll.push(l);
  });
  g.userData.ll = ll;
  return sombras(g);
}
// orden de la parte 1: "P. C." al medio y adelante, con "Pocitos" y "Malvín N." a los costados y "Cordón 2°", "¿?", "Prado" cerca
const ORDEN1 = [10, 14, 7, 16, 18, 20, 12, 4, 3, 0, 2, 1, 5, 6, 8, 9, 11, 13, 15, 17, 19, 21, 22, 23, 24];
const llavero1 = crearLlavero(ORDEN1.map((i) => ["kraft", LLAVES[i][0], "", i])); scene.add(llavero1);
{ const pc = llavero1.userData.ll.find((l) => l.userData.i === I_PTC); pc.position.z = 0.03; pc.rotation.y = 0; pc.rotation.z = 0.0; pc.userData.eg.position.z += 0.01; llavero1.userData.pc = pc; }
const llavero2 = crearLlavero([["qr", LLAVES[21][1], LLAVES[21][2], 21], ["qr", LLAVES[I_PTC][1], LLAVES[I_PTC][2], I_PTC]], 0.035); scene.add(llavero2);
{ const pc = llavero2.userData.ll[1]; pc.position.z = 0.02; pc.rotation.y = 0; llavero2.userData.pc = pc; }
// la PTC-07 suelta (la cuelga Romina, la retira Diego, la levanta en "Acá.", la vuelve a colgar)
const llavePTC = crearLlave({ tipo: "qr", txt: LLAVES[I_PTC][1], codigo: LLAVES[I_PTC][2], sem: I_PTC + 1, R: 0.04, hilo: 0.012 }); scene.add(llavePTC);
// EL LLAVERO DE RAMÓN: aro grande en el cinturón con 14 llaves sin etiqueta (las conoce todas)
const llaveroR = new THREE.Group();
{
  llaveroR.add(mesh(new THREE.TorusGeometry(0.045, 0.005, 8, 36), plata));
  llaveroR.add(caja(0.03, 0.06, 0.012, mat(0x3a2a20, 0.7), 0, 0.05, 0, 0.004));   // la presilla de cuero
  for (let k = 0; k < 14; k++) {
    const a = lerp(-1.4, 1.4, k / 13), R = 0.03, m = k % 3 ? bronce : plata;
    const l = new THREE.Group(); l.position.set(Math.sin(a) * 0.045, -Math.cos(a) * 0.045, ((k * 5) % 3 - 1) * 0.006); l.rotation.z = a * 0.5; llaveroR.add(l);
    l.add(mesh(new THREE.CylinderGeometry(R * 0.42, R * 0.42, R * 0.1, 12).rotateX(Math.PI / 2), m, 0, -R * 0.5, 0)); l.add(cajaS(R * 0.22, R * 1.4, R * 0.08, m, 0, -R * 1.5, 0));
  }
  sombras(llaveroR);
}
ramon.cuerpo.add(llaveroR); llaveroR.position.set(-0.215, -0.05, 0.1); llaveroR.rotation.set(0, -0.9, 0); llaveroR.scale.setScalar(1.15);
// la escoba de Ramón (mango navy, cepillo de paja)
const escoba = new THREE.Group();
{
  escoba.add(mesh(new THREE.CylinderGeometry(0.014, 0.014, 1.25, 10), M.navy3, 0, 0.62, 0));
  escoba.add(caja(0.34, 0.07, 0.07, mat(0x3a4a66, 0.6), 0, 0.02, 0, 0.01));
  escoba.add(caja(0.33, 0.12, 0.06, mat(0xc9a86a, 0.95), 0, -0.07, 0, 0.01));
  sombras(escoba); scene.add(escoba);
}
// la carpeta de la garantía de Ana (navy, con elástico y un papel crema asomando)
const carpeta = new THREE.Group();
{
  carpeta.add(caja(0.25, 0.33, 0.03, M.navy3, 0, 0, 0, 0.006));
  carpeta.add(caja(0.21, 0.04, 0.032, M.cr, 0.0, 0.17, -0.002, 0.002));
  carpeta.add(caja(0.012, 0.335, 0.034, M.navy, 0.09, 0, 0, 0.003));
  sombras(carpeta); scene.add(carpeta);
}
// los celulares en la mano
const celD = crearCelular(pantD, C.navy3, 0.09, 0.18); scene.add(celD);
const celR = crearCelular(pantR, C.gd, 0.09, 0.18); scene.add(celR);
