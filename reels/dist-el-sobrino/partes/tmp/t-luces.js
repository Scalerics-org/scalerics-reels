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
// (dist-el-sobrino) P3: la tarde en el depósito, de costado y cálida
luzDep.color.set(0xffe3bb); luzDep.position.set(-3.5, 6.5, -3.2); luzDep.target.position.set(1.0, 0.4, -8.6); luzDep.intensity = 2.0;
rellenoDep.position.set(4.5, 3.0, -3.0); rellenoDep.target.position.set(1.0, 1.0, -8.6); rellenoDep.intensity = 0.9; cieloDep.intensity = 1.35;
const frenteOfi = new THREE.DirectionalLight(0xfff4e6, 0.45); frenteOfi.position.set(1.0, 2.6, -5.0); frenteOfi.target.position.set(0.2, 1.2, -1.5); scene.add(frenteOfi, frenteOfi.target);
// la casa de Rafa: sol cálido que entra por la ventana (izquierda) y relleno de frente
const luzCa = new THREE.DirectionalLight(0xfff3e0, 2.1); luzCa.castShadow = true; luzCa.shadow.mapSize.set(2048, 2048); luzCa.shadow.bias = -0.0006; luzCa.shadow.radius = 3;
Object.assign(luzCa.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 20 });
luzCa.position.set(RX - 2.6, 4.4, 3.2); luzCa.target.position.set(RX, 0.9, -1.8); scene.add(luzCa, luzCa.target);
const cieloCa = new THREE.HemisphereLight(0xfffaf2, 0xa08a70, 2.1); scene.add(cieloCa);
const LUCES = { ofi: [sol, cielo, relleno, luzFondo, frenteOfi], dep: [luzDep, cieloDep, rellenoDep], casa: [luzCa, cieloCa] };
function ponerLuces(lugar, t) {
  for (const key in LUCES) for (const l of LUCES[key]) l.visible = key === lugar;
  luzFondo.intensity = t >= P2 ? 1.05 : 0.85;
  const tarde = lugar === "ofi" && t >= T.p3 && t < P2;   // 16:20: luz de tarde en la oficina
  sol.color.set(tarde ? 0xffd6a0 : 0xfff6e8); sol.position.set(tarde ? -3.4 : -1.6, tarde ? 3.6 : 5.2, 3.6);
}
const FONDO = { ofi: 0x34507a, dep: 0x34507a, casa: 0xd9b384 };
const GRUPOS = { ofi: [OF, FUERA], dep: [FUERA, PAL], casa: [CASA] };
function verLugares(L) { const on = new Set(L.flatMap((l) => GRUPOS[l])); for (const k in GRUPOS) for (const g of GRUPOS[k]) g.visible = on.has(g); }
