// =====================================================================================================
// LOS PERSONAJES Y LOS PERROS
// =====================================================================================================
const PJ = (c, extra = {}) => crearPersonaje({ ...c, dedos: true, parpadeoCada: 999, labioContorno: true, ...extra });
const bruno = PJ(ELENCO.bruno), gerardo = PJ(ELENCO.gerardo, { camisa: 0x365f28, cuello: 0x365f28, cuelloBotones: false }), ines = PJ(ELENCO.ines, { sinFlequillo: true }), walter = PJ(ELENCO.walter, { cuello: null, corbata: null }), graciela = PJ(ELENCO.clienta, { lentesSimples: true });
for (const b of walter.brazos) if (b.puno) { b.puno.visible = true; b.puno.material = M.navy2; }
const TODOS = [bruno, gerardo, ines, walter, graciela];
ines.cabeza.traverse((o) => { if (o.isMesh && o.material?.color?.getHex?.() === 0x5a4636) o.position.y -= 0.03; });
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// el estetoscopio navy de Inés (al cuello)
const ESTET = new THREE.Group(); ines.cuerpo.add(ESTET);
{ const pts = [V3(0.0, 0.24, 0.225), V3(-0.05, 0.31, 0.2), V3(-0.1, 0.44, 0.14), V3(-0.1, 0.53, 0.0), V3(0, 0.55, -0.1), V3(0.1, 0.53, 0.0), V3(0.1, 0.44, 0.14), V3(0.05, 0.31, 0.2), V3(0.0, 0.24, 0.225)];
  ESTET.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.011, 8), M.navy)); const c = mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.016, 20), M.metal, 0.0, 0.225, 0.232); c.rotation.x = Math.PI / 2 - 0.25; ESTET.add(c); }
const COCO_K = 0.74;
const coco = crearPerro({ ...PERROS.cocoPro, escala: COCO_K }), simon = crearPerro({ ...PERROS.simon, escala: 1.4, ojosClaros: true }), mora = crearPerro({ ...PERROS.mora, escala: 0.62 });
simon.hk.children.forEach((o) => { if (o.isMesh && Math.abs(o.position.y - 0.075) < 1e-6 && Math.abs(o.position.z - 0.118) < 1e-6) o.visible = false; });   // (r1) la franja de la frente, afuera (r2): de perfil era una astilla
simon.hk.children.forEach((o) => { if (o.isGroup && Math.abs(Math.abs(o.position.x) - 0.06) < 1e-6 && Math.abs(o.position.y - 0.088) < 0.02 && Math.abs(o.position.z - 0.128) < 1e-6) o.visible = false; });   // las cejas crema, de perfil, eran dos bolitas sueltas
for (const d of [coco, simon, mora]) { scene.add(d.raiz); d.raiz.traverse((o) => { if (o.isMesh) o.receiveShadow = false; }); }
simon.collar.children[0].scale.set(0.94, 1.0, 1.15); simon.collar.children[0].position.z = 0.012;   // el collar pegado al cuello
{ const pe = simon.raiz.children[0].children[0].children[1]; pe.position.set(0, 0.012, 0.402); pe.scale.set(0.1, 0.125, 0.105); }   // (r2) el pecho crema, más afuera: contorno redondo, sin las dos puntas
function ponerPerro(d, p) { d.poner(p); d.panuelo.visible = false; d.curita.visible = false; d.raiz.updateMatrixWorld(true); }
const fotoPerro = (d, y, dist, fondo) => fotoRT(256, 256, (esc) => { ponerPerro(d, { sentado: 1, cola: 0.6, orejas: 0.8, jadeo: 0.5, cejas: 0.4, cabeza: { giro: 0.1, asiente: 0, ladea: 0.1 }, t: 0.3 }); return prestar(esc, d.raiz, V3(0, 0, 0), 0); }, [0, y + 0.05, dist], [0, y, 0], fondo, 30);
const FOTO = { coco: fotoPerro(coco, 0.71 * COCO_K, 1.39 * COCO_K, 0x365f28) };
// ---- (r1) MANOS ABIERTAS: la palma apoyada en una superficie y los dedos que doblan por el borde. Eje +y = los dedos, -z = hacia lo que toca ----
function crearManoAb(piel, manga = null) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  g.add(mesh(rbox(0.112, 0.105, 0.05, 0.023, 4), m, 0, 0, 0.026)); g.userData.dedos = [];
  for (let i = 0; i < 4; i++) { const x = -0.041 + i * 0.0273, piv = new THREE.Group(); piv.position.set(x, 0.045, 0.02); g.add(piv); const l = [0.03, 0.036, 0.034, 0.024][i]; piv.add(mesh(new THREE.CapsuleGeometry(0.0155, l, 5, 12), m, 0, l / 2, 0)); const p2 = new THREE.Group(); p2.position.y = l + 0.002; piv.add(p2); p2.add(mesh(new THREE.CapsuleGeometry(0.0148, 0.03, 5, 12), m, 0, 0.016, 0)); g.userData.dedos.push([piv, p2]); if (i) g.add(caja(0.003, 0.03, 0.005, som, x - 0.0137, 0.032, 0.05, 0.001)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0175, 0.045, 5, 12), m, 0.066, 0.0, 0.016); p.rotation.z = -0.7; g.add(p); g.userData.pulgar = p;
  g.userData.dobla = (a, b) => { for (const [q, r] of g.userData.dedos) { q.rotation.x = -a; r.rotation.x = -b; } };
  scene.add(g); sombras(g); g.visible = false; return g;
}
const MAB = {}; for (const [n, p] of [["gerardo", gerardo], ["bruno", bruno], ["ines", ines], ["walter", walter], ["graciela", graciela]]) for (const l of "ID") { MAB[n + l] = crearManoAb(p.cfg.piel); }
// la mano `lado` de `per` apoyada en el punto w del mundo: f = para dónde van los dedos, n = hacia adentro de lo que toca (mundo). Devuelve la muñeca
const _mx = new THREE.Vector3(), _my = new THREE.Vector3(), _mz = new THREE.Vector3(), _mm = new THREE.Matrix4();
function apoyarMano(per, quien, lado, w, f, n, dobla = [0.7, 0.8], e = 1.08) {
  const g = MAB[quien + lado]; g.visible = true; per.brazos[lado === "I" ? 0 : 1].mano.visible = false; _my.copy(f).normalize(); _mz.copy(n).negate(); _mz.addScaledVector(_my, -_mz.dot(_my)).normalize(); _mx.crossVectors(_my, _mz);
  g.position.copy(w); g.quaternion.setFromRotationMatrix(_mm.makeBasis(_mx, _my, _mz)); g.scale.set(lado === "I" ? -e : e, e, e); g.userData.dobla(...dobla); return w.clone().addScaledVector(_my, -0.055).addScaledVector(_mz, 0.026);
}
