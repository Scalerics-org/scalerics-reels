
// la mano que toca con el índice (Q2o: Óscar toca "Enviar"): la de inserto con el índice estirado
function crearManoDedo(piel, manga) {
  const g = crearManoInserto(piel, manga);
  const m = mat(piel, 0.55);
  const ind = new THREE.Group(); ind.position.set(0.05, -0.006, 0.0); g.add(ind);
  const d1 = mesh(new THREE.CapsuleGeometry(0.0118, 0.05, 4, 12), m, 0.0, 0.035, 0); ind.add(d1);
  const un = mesh(new THREE.SphereGeometry(1, 12, 8), mat(0xf2d9c8, 0.35), 0.0, 0.066, 0.009); un.scale.set(0.007, 0.009, 0.002); ind.add(un);
  g.children.filter((o) => o.isMesh && o.geometry.type === "CapsuleGeometry" && Math.abs(o.position.y + 0.012) < 0.001).forEach((o) => (o.visible = false));
  g.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  g.userData.punta = V3(0.05, 0.066, 0);
  return g;
}
// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const oscar = crearPersonaje({ ...ELENCO.oscar, franja: null, cuelloAlto: 0.03, dedos: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const maxi = crearPersonaje({ ...ELENCO.maxi, mangas: "largas", dedos: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const walter = crearPersonaje({ ...ELENCO.walter, dedos: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const TODOS = [oscar, maxi, walter];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
const GRASA = new THREE.MeshStandardMaterial({ color: 0x2a2d33, roughness: 0.6, transparent: true, opacity: 0.7, depthWrite: false });
{ const mp = mesh(new THREE.SphereGeometry(1, 12, 8), GRASA, 0.11, 0.18, 0.215); mp.scale.set(0.035, 0.022, 0.01); oscar.cuerpo.add(mp); }
// el trapo de Óscar: en el hombro (parte 2) o en la mano
const trapoT = lienzo(256, 256, (x, w) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, w); x.fillStyle = "rgba(58,63,74,0.55)"; for (const [cx, cy, r] of [[70, 80, 34], [170, 160, 26], [120, 200, 18]]) { x.beginPath(); x.ellipse(cx, cy, r, r * 0.7, 0.5, 0, 7); x.fill(); } x.strokeStyle = "#1f3254"; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, w - 10); });
const trapoM = new THREE.MeshStandardMaterial({ map: trapoT, roughness: 0.9, side: THREE.DoubleSide });
const trapoHombro = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.3, 3, 3), trapoM); oscar.cuerpo.add(trapoHombro); trapoHombro.position.set(-0.17, 0.42, 0.06); trapoHombro.rotation.set(-0.25, 0.25, 0.35);
// la llave de Walter con el llavero verde (mano derecha)
const llave = new THREE.Group(); walter.brazos[1].mano.add(llave); llave.position.set(0, -0.1, 0.04);
{ llave.add(caja(0.035, 0.05, 0.015, M.navy, 0, 0, 0, 0.008)); llave.add(caja(0.012, 0.055, 0.004, M.acero, 0, 0.05, 0, 0.002)); llave.add(mesh(new THREE.TorusGeometry(0.018, 0.004, 6, 14), M.acero, 0, -0.035, 0)); llave.add(caja(0.04, 0.055, 0.012, M.g, 0, -0.075, 0, 0.012)); }
// el celular de Walter (en la mano izquierda, sentado)
const pantCelT = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.fillRect(20, 40, w - 40, 60); x.fillStyle = "#2c4268"; for (let i = 0; i < 4; i++) x.fillRect(20, 140 + i * 110, w - 40, 80); });
const celW = crearCelular(pantCelT, MARCA.navy3, 0.07, 0.142); scene.add(celW);
// el pelo de Maxi se esconde con el casco puesto
const peloMaxi = []; maxi.cabeza.traverse((o) => { if (o.isMesh && o.material && o.material.color && o.material.color.getHex() === ELENCO.maxi.pelo) peloMaxi.push(o); });
const cascoCab = crearCasco(); maxi.cabeza.add(cascoCab); cascoCab.position.set(0, 0.31, -0.01); cascoCab.visible = false;
// la tablet de mano (Maxi en Q2, Óscar en Q5)
const pantTabT = lienzo(900, 1280, () => {});
const tabletO = new THREE.Group(); scene.add(tabletO);
{ tabletO.add(caja(0.235, 0.33, 0.014, M.navy, 0, 0, 0, 0.014)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.215, 0.31), new THREE.MeshBasicMaterial({ map: pantTabT, toneMapped: false })); p.position.z = 0.0075; tabletO.add(p); sombras(tabletO); }
const manoDedoO = crearManoDedo(ELENCO.oscar.piel, MARCA.navy2); scene.add(manoDedoO);
const manoBolsa = crearManoInserto(ELENCO.maxi.piel, ELENCO.maxi.piel); scene.add(manoBolsa);
