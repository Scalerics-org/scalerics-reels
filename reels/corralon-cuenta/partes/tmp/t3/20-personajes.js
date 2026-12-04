const CASCO_M = crearCascoSuelto(); scene.add(CASCO_M);
// el celular de Mónica (3D, en la mano: en su obra y en el mostrador a fin de mes); la pantalla se redibuja
const celMT = lienzo(300, 600, () => {});
let claveCelM = "";
function dibujarCelM(e) {
  if (e === claveCelM) return; claveCelM = e; const x = celMT.userData.x, w = 300, h = 600;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 80); x.fillStyle = "#5ce611"; x.fillRect(0, 80, w, 6);
  x.textBaseline = "middle"; x.textAlign = "left";
  if (e === "ok") {
    x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(14, 130, w - 28, 200, 18); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.font = F(800, 30); x.fillText("Retiró: Pepe", 30, 180); x.fillText("40 portland", 30, 226);
    x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 5; x.beginPath(); x.roundRect(14, 360, w - 28, 110, 22); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.font = F(900, 40); x.fillText("Confirmado", 30, 416); tilde(x, 252, 416, 34, "#0b1220", 8);
  } else if (e === "aviso") {
    x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(14, 130, w - 28, 200, 18); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.font = F(800, 30); x.fillText("Retiró: Pepe", 30, 180); x.fillText("40 portland", 30, 226);
    x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 5; x.beginPath(); x.roundRect(14, 360, w - 28, 80, 40); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 38); x.fillText("OK", w / 2, 401);
  } else {
    x.fillStyle = "#16243d"; x.font = F(800, 30); x.fillText("Estado de cuenta", 22, 130);
    for (let i = 0; i < 4; i++) { x.fillStyle = i === 1 ? "#d9d7c9" : "#ffffff"; rr(x, 14, 170 + i * 74, w - 28, 62, 12); }
    x.fillStyle = "#5ce611"; rr(x, 14, 480, w - 28, 80, 24);
  }
  celMT.needsUpdate = true;
}
dibujarCelM("aviso");
const CELU_M = new THREE.Group(); scene.add(CELU_M);
{ CELU_M.add(caja(0.08 * 1.3, 0.165 * 1.3, 0.012, mat(0x1f3254, 0.5), 0, 0, 0, 0.012)); CELU_M.add(plano(0.074 * 1.3, 0.155 * 1.3, celMT, 0, 0, 0.0065, true)); sombras(CELU_M); }
// Pepe (nuevo, ELENCO.pepe en assets/personajes.js): el peón de la obra de Mónica, casco crema, carretilla
const pepe = crearPersonaje({ ...ELENCO.pepe, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
casco(pepe, C.cr);
// las rodilleras empolvadas: manchas grises en el pantalón (a la altura de las rodillas, en el frente de las piernas)
{ const mp = mat(0xb9b6ad, 0.95); pepe.raiz.traverse((o) => { if (o.userData && o.userData.rodilla) o.add(mesh(new THREE.SphereGeometry(0.05, 10, 8), mp, 0, 0, 0.04)); }); }
const TODOS = [gustavo, tito, monica, pepe];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }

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
