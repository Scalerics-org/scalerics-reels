// ---- avatares para las pantallas: la cara del personaje 3D en un círculo; la foto del retiro (Pepe con la carretilla) ----
const AVATAR = {};
{
  const rt = new THREE.WebGLRenderTarget(256, 256); rt.texture.colorSpace = THREE.SRGBColorSpace;
  const esc = new THREE.Scene();
  esc.add(new THREE.HemisphereLight(0xffffff, 0x8a8a8a, 2.2)); const dl = new THREE.DirectionalLight(0xffffff, 1.6); dl.position.set(1, 2, 3); esc.add(dl);
  const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 20);
  const leer = (per, fondo, alto = 0.25, lejos = 1.6, cara = CARA.sonrisa) => {
    esc.background = new THREE.Color(fondo);
    const padre = per.raiz.parent; esc.add(per.raiz);
    per.poner({ x: 0, y: 0, z: 0, giro: 0, ...cara, ...BRAZOS.costado, t: 0 });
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
  AVATAR.gustavo = leer(gustavo, 0x5ce611, 0.25, 1.6);
  AVATAR.monica = leer(monica, 0xd9d7c9, 0.27, 1.65);
  AVATAR.pepe = leer(pepe, 0xcfeebc, 0.3, 1.75, CARA.feliz);
  AVATAR.tito = leer(tito, 0xd9d7c9, 0.28, 1.7);
  rt.dispose();
  // la foto del retiro: Pepe de frente con la carretilla cargada, en el portón de mañana (fondo crema y chapa navy)
  const rf = new THREE.WebGLRenderTarget(480, 360); rf.texture.colorSpace = THREE.SRGBColorSpace;
  esc.background = new THREE.Color(0xe9e2d0);
  const fondo = new THREE.Mesh(new THREE.PlaneGeometry(6, 3), new THREE.MeshBasicMaterial({ color: 0x1f3254 })); fondo.position.set(-2.6, 1.5, -1.2); esc.add(fondo);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(8, 6), new THREE.MeshBasicMaterial({ color: 0xd9d7c9 })); piso.rotation.x = -Math.PI / 2; esc.add(piso);
  const cf = crearCarretilla(true); esc.add(cf);
  const padre = pepe.raiz.parent; esc.add(pepe.raiz);
  pepe.poner({ x: 0, y: 0, z: -0.15, giro: 0, ...CARA.feliz, ...BRAZOS.costado, t: 0 });
  ponerCarretilla(cf, 0, -0.15, 0, 0);
  pepe.raiz.updateMatrixWorld(true);
  const [pi, pd] = punos(cf); const pp = { x: 0, y: 0, z: -0.15, giro: 0, ...CARA.feliz, ...BRAZOS.costado, t: 0 };
  pepe.poner(pp); pepe.raiz.updateMatrixWorld(true);
  const a1 = pepe.cuerpo.worldToLocal(pi.clone()), a2 = pepe.cuerpo.worldToLocal(pd.clone()); pp.manoI = [a1.x, a1.y, a1.z]; pp.manoD = [a2.x, a2.y, a2.z]; pepe.poner(pp);
  const cf2 = new THREE.PerspectiveCamera(34, 480 / 360, 0.05, 30); cf2.position.set(0.9, 1.35, 2.3); cf2.lookAt(0.05, 0.85, 0.1);
  renderer.setRenderTarget(rf); renderer.render(esc, cf2); renderer.setRenderTarget(null);
  const px = new Uint8Array(480 * 360 * 4); renderer.readRenderTargetPixels(rf, 0, 0, 480, 360, px);
  const cv = document.createElement("canvas"); cv.width = 480; cv.height = 360; const x = cv.getContext("2d"); const id = x.createImageData(480, 360);
  for (let y = 0; y < 360; y++) id.data.set(px.subarray((359 - y) * 1920, (360 - y) * 1920), y * 1920);
  x.putImageData(id, 0, 0); AVATAR.foto = cv;
  if (padre) padre.add(pepe.raiz); esc.remove(cf); rf.dispose();
  // Raúl, el capataz: avatar genérico (un casco crema sobre fondo navy claro), no aparece en 3D
  const cr = document.createElement("canvas"); cr.width = cr.height = 256; const y = cr.getContext("2d");
  y.fillStyle = "#b9c3d3"; y.fillRect(0, 0, 256, 256); y.fillStyle = "#1f3254"; y.beginPath(); y.arc(128, 300, 120, 0, 7); y.fill();
  y.fillStyle = "#c9a888"; y.beginPath(); y.arc(128, 140, 62, 0, 7); y.fill();
  y.fillStyle = "#efeee5"; y.beginPath(); y.arc(128, 118, 70, Math.PI, 0); y.fill(); y.fillRect(44, 112, 168, 16);
  AVATAR.raul = cr;
}
function avatar(x, cv, cx, cy, r) {
  x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.closePath(); x.clip(); x.drawImage(cv, cx - r, cy - r, 2 * r, 2 * r); x.restore();
  x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
}
