// las toallas al cuello: la de Mauro crema con franjas verdes (todo el reel); la de Graciela verde
const crearToallaCuello = (k = 1, o = {}) => { const g = crearCinta([[0.1, 0.26, 0.225], [0.11, 0.4, 0.2], [0.135, 0.51, 0.06], [0.07, 0.56, -0.1], [-0.07, 0.56, -0.1], [-0.135, 0.51, 0.06], [-0.11, 0.4, 0.2], [-0.095, 0.29, 0.225]], 0.11, { onda: 0.006, franjas: [0.12, 0.88], ...o }); g.scale.setScalar(k); return g; };
mauro.cuerpo.add(crearToallaCuello(1.0, { color: 0xf3f1e8, rayaC: MARCA.g }));
graciela.cuerpo.add(crearToallaCuello(1.05));
// Nacho de gimnasio: la toalla verde al hombro izquierdo (Q5), la mochila verde apagado a la espalda con sus tiras, y la
// remera transpirada (dos manchas más oscuras en el pecho)
const TOALLA_N = crearCinta([[0.17, 0.2, 0.21], [0.175, 0.38, 0.2], [0.17, 0.52, 0.04], [0.165, 0.42, -0.17], [0.16, 0.26, -0.21]], 0.13, { dir: [1, 0, 0], onda: 0.006, franjas: [0.1, 0.9] }); nachoG.cuerpo.add(TOALLA_N);
const MOCH_G = new THREE.Group(); nachoG.cuerpo.add(MOCH_G);
{ const m = crearMochila(C2.verdeA, MARCA.cr); m.position.set(0, 0.3, -0.29); m.scale.setScalar(0.95); MOCH_G.add(m);
  for (const s of [-1, 1]) { const t = mesh(new THREE.TorusGeometry(0.125, 0.014, 6, 24, Math.PI * 1.15), mat(MARCA.cr, 0.6), s * 0.15, 0.36, -0.01); t.rotation.set(0, Math.PI / 2, -0.3); t.scale.set(1.25, 1.2, 1); MOCH_G.add(t); }
  sombras(MOCH_G); }
const SUDOR = [];
{ const ms = mat(0xcfccba, 0.95); for (const [x, y, z, s] of [[0, 0.36, 0.232, 0.075], [0, 0.26, 0.247, 0.05]]) { const d = mesh(new THREE.SphereGeometry(1, 14, 10), ms, x, y, z); d.scale.set(s, s * 0.8, 0.01); d.lookAt(d.position.clone().multiplyScalar(3)); d.scale.set(s, s * 0.8, 0.01); d.castShadow = false; nachoG.cuerpo.add(d); SUDOR.push(d); } }

// ---- avatares para las pantallas: la cara del personaje 3D en un círculo ----
const AVATAR = {};
{
  const rt = new THREE.WebGLRenderTarget(256, 256); rt.texture.colorSpace = THREE.SRGBColorSpace;
  const esc = new THREE.Scene();
  esc.add(new THREE.HemisphereLight(0xffffff, 0x8a8a8a, 2.2)); const dl = new THREE.DirectionalLight(0xffffff, 1.6); dl.position.set(1, 2, 3); esc.add(dl);
  const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 20);
  const leer = (per, fondo, alto = 0.25, lejos = 1.6) => {
    esc.background = new THREE.Color(fondo);
    const padre = per.raiz.parent; esc.add(per.raiz);
    per.poner({ x: 0, y: 0, z: 0, giro: 0, ...CARA.sonrisa, ...BRAZOS.costado, t: 0 });
    per.raiz.updateMatrixWorld(true);
    const c = per.cabeza.localToWorld(V3(0, alto, 0));
    cam.position.set(c.x + 0.12, c.y + 0.04, c.z + lejos); cam.lookAt(c.x, c.y - 0.03, c.z);
    renderer.setRenderTarget(rt); renderer.render(esc, cam); renderer.setRenderTarget(null);
    const px = new Uint8Array(256 * 256 * 4); renderer.readRenderTargetPixels(rt, 0, 0, 256, 256, px);
    const cv = document.createElement("canvas"); cv.width = cv.height = 256; const x = cv.getContext("2d");
    const id = x.createImageData(256, 256);
    for (let y = 0; y < 256; y++) id.data.set(px.subarray((255 - y) * 1024, (256 - y) * 1024), y * 1024);
    x.putImageData(id, 0, 0);
    if (padre) padre.add(per.raiz); else esc.remove(per.raiz);
    return cv;
  };
  MOCH_G.visible = false; TOALLA_N.visible = false;
  AVATAR.mauro = leer(mauro, 0x5ce611, 0.25, 1.6);
  AVATAR.nacho = leer(nachoG, 0xd9d7c9, 0.25, 1.6);
  rt.dispose();
}
