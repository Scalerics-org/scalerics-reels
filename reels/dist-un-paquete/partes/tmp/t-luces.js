// ---- luces: la oficina, el depósito (parte 1 más baja y fría; parte 2 bien iluminado), la chapa, la vereda ----
const sol = new THREE.DirectionalLight(0xfff6e8, 1.6);
sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -0.0006; sol.shadow.radius = 3;
Object.assign(sol.shadow.camera, { left: -3.5, right: 3.5, top: 3.5, bottom: -3.5, near: 1, far: 20 });
sol.position.set(-1.6, 5.2, 3.6); sol.target.position.set(0, 0.6, -1.2); scene.add(sol, sol.target);
const cielo = new THREE.HemisphereLight(0xeef3f8, 0x5a5048, 1.85); scene.add(cielo);
const relleno = new THREE.DirectionalLight(0xe2eafa, 0.7); relleno.position.set(3, 3, 5); relleno.target.position.set(0, 1, -1); scene.add(relleno, relleno.target);
const luzFondo = new THREE.HemisphereLight(0xe6edf5, 0x5a5048, 0.9); scene.add(luzFondo);   // lo que se ve por el vidrio
const luzDep = new THREE.DirectionalLight(0xeef2f8, 1.45);
luzDep.castShadow = true; luzDep.shadow.mapSize.set(2048, 2048); luzDep.shadow.bias = -0.0006; luzDep.shadow.radius = 3;
Object.assign(luzDep.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 30 });
luzDep.position.set(-2.5, 9.0, -3.5); luzDep.target.position.set(0.5, 0, -10.0); scene.add(luzDep, luzDep.target);
const cieloDep = new THREE.HemisphereLight(0xe9eef6, 0x4d4a48, 1.6); scene.add(cieloDep);
const rellenoDep = new THREE.DirectionalLight(0xe2eafa, 0.6); rellenoDep.position.set(4, 3, 2); rellenoDep.target.position.set(0, 1, -9); scene.add(rellenoDep, rellenoDep.target);
const luzCal = new THREE.DirectionalLight(0xfff4e2, 1.8); luzCal.castShadow = true; luzCal.shadow.mapSize.set(2048, 2048); luzCal.shadow.bias = -0.0006; luzCal.shadow.radius = 3;
Object.assign(luzCal.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40 });
luzCal.position.set(CX + 6, 12, 9); luzCal.target.position.set(CX - 2, 0.5, -1); scene.add(luzCal, luzCal.target);
const cieloCal = new THREE.HemisphereLight(0xeef3f8, 0x7a7466, 1.75); scene.add(cieloCal);
// (r1) luz de frente para las caras que miran al fondo del depósito (P3: Rubén con el celular) y relleno de la oficina
const frenteDep = new THREE.DirectionalLight(0xfff4e6, 1.8); frenteDep.position.set(1.5, 3.2, -9.0); frenteDep.target.position.set(1.0, 1.3, -3.0); scene.add(frenteDep, frenteDep.target);
const frenteOfi = new THREE.DirectionalLight(0xfff4e6, 0.45); frenteOfi.position.set(1.0, 2.6, -5.0); frenteOfi.target.position.set(0.2, 1.2, -1.5); scene.add(frenteOfi, frenteOfi.target);
// afuera del portón (Chela contra la chapa): sol suave de frente
const luzCh = new THREE.DirectionalLight(0xfff4e2, 1.75); luzCh.castShadow = true; luzCh.shadow.mapSize.set(2048, 2048); luzCh.shadow.bias = -0.0006; luzCh.shadow.radius = 3;
Object.assign(luzCh.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 20 });
luzCh.position.set(PX - 2.2, 4.6, 3.4); luzCh.target.position.set(PX, 0.9, -2.2); scene.add(luzCh, luzCh.target);
const cieloCh = new THREE.HemisphereLight(0xeef3f8, 0x7a7466, 1.7); scene.add(cieloCh);
// el portón visto desde adentro (P4): la luz de frente le pega a los que miran al depósito
frenteDep.position.set(PX - 2.5, 3.6, -9.5); frenteDep.target.position.set(PX, 1.2, -2.8); frenteDep.intensity = 2.1; rellenoDep.position.set(PX + 3.5, 2.6, -8.5); rellenoDep.target.position.set(PX - 0.4, 1.2, -3.6); rellenoDep.intensity = 1.1;
luzDep.position.set(PX - 3.5, 8.0, -8.5); luzDep.target.position.set(PX - 0.5, 0, -3.5);
frenteDep.castShadow = false;
const LUCES = { ofi: [sol, cielo, relleno, luzFondo, frenteOfi], dep: [luzDep, cieloDep, rellenoDep, frenteDep], chapa: [luzCh, cieloCh], cal: [luzCal, cieloCal] };
function ponerLuces(lugar, t) {
  for (const key in LUCES) for (const l of LUCES[key]) l.visible = key === lugar;
  luzDep.intensity = 1.5; cieloDep.intensity = 1.55; luzFondo.intensity = t >= P2 ? 1.05 : 0.8;
}
const FONDO = { ofi: 0x34507a, dep: 0x34507a, chapa: 0x9fb3c9, cal: 0xe7eef3 };
const GRUPOS = { ofi: [OF, FUERA], dep: [FUERA, PERS, AFUERA], chapa: [FUERA, PERS, AFUERA], cal: [CAL] };
function verLugares(L) { const on = new Set(L.flatMap((l) => GRUPOS[l])); for (const k in GRUPOS) for (const g of GRUPOS[k]) g.visible = on.has(g); }
