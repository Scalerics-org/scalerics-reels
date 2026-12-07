// ---- luces de la oficina ----
const solOf = new THREE.DirectionalLight(0xfff6ea, 1.5);
solOf.castShadow = true; solOf.shadow.mapSize.set(2048, 2048); solOf.shadow.bias = -0.0008; solOf.shadow.radius = 3;
Object.assign(solOf.shadow.camera, { left: -4, right: 4, top: 4.5, bottom: -4.5, near: 0.5, far: 22 });
solOf.position.set(1.2, 4.5, 7.5); solOf.target.position.set(0, 0.8, 0.5); scene.add(solOf, solOf.target);
const cieloOf = new THREE.HemisphereLight(0xf7f4ec, 0x4a4e5a, 2.0); scene.add(cieloOf);
const rellenoOf = new THREE.DirectionalLight(0xe8eefa, 0.7); rellenoOf.position.set(-3, 2.5, 3); rellenoOf.target.position.set(0, 1, 1); scene.add(rellenoOf, rellenoOf.target);

