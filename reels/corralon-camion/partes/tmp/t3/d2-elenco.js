// Pepe (ELENCO.pepe): el peón de la obra de Mónica, casco crema
const pepe = crearPersonaje({ ...ELENCO.pepe, dedos: true, parpadeoCada: 999, parpadeosExtra: parp(1.6, T.p4 + 0.4) });
casco(pepe, C.cr).scale.setScalar(1.1);
// Cacho (NUEVO, ELENCO.cacho): el chofer del camión de Materiales Gustavo (~55): cara ancha y curtida, bigote canoso tupido,
// patillas grises, gorra navy con visera crema, camisa crema de trabajo de manga corta con un parche navy "MG", panza
const cacho = crearPersonaje({ ...ELENCO.cacho, dedos: true, parpadeoCada: 999, parpadeosExtra: parp(T.p3 + 0.5, T.p3c + 1.2, T.q3c + 0.8) });
function gorra(per, color = C.navy3, visera = C.cr) {
  const g = new THREE.Group(); g.position.set(0, CC0 + 0.05, -0.01); g.rotation.x = -0.1; per.cabeza.add(g);
  const m = mat(color, 0.7);
  g.add(mesh(new THREE.SphereGeometry(R0 * 1.07, 32, 14, 0, Math.PI * 2, 0, Math.PI * 0.5), m, 0, 0, 0));
  g.add(mesh(new THREE.SphereGeometry(0.03, 10, 8), mat(visera, 0.6), 0, R0 * 1.06, 0));
  const vis = mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.022, 24, 1, false, -Math.PI / 2, Math.PI), mat(visera, 0.6), 0, 0.012, R0 * 0.98); vis.scale.set(1.12, 1, 0.95); vis.rotation.x = 0.12; g.add(vis);
  const fr = caja(0.1, 0.07, 0.01, mat(visera, 0.6), 0, 0.12, R0 * 1.02, 0.01); fr.rotation.x = -0.35; g.add(fr);
  return sombras(g);
}
gorra(cacho, C.navy3, C.cr);
{ const pa = lienzo(128, 96, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 54); x.fillText("MG", w / 2, h / 2 + 3); });
  const p = plano(0.09, 0.065, pa, -0.13, 0.33, 0.255); p.rotation.y = -0.35; cacho.cuerpo.add(p); }
// el peón de Tito (sin voz): casco, camisa gris
const peonT = crearPersonaje({ nombre: "peón", piel: PIEL.media, pelo: PELO.negro, peinado: "costados", cejasColor: 0x2a2220, camisa: 0x8a8f98, mangas: "largas", cuello: null, cuelloBotones: false, pantalon: MARCA.navy2, zapatos: 0x2a2220, panza: 1.0, nariz: 0.058, alto: 1.0, dedos: true, parpadeoCada: 999 });
casco(peonT, C.cr);
const TODOS = [gustavo, tito, monica, pepe, cacho, peonT];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }

// ---- avatares para las pantallas (la cara del personaje 3D en un círculo) y la foto de la entrega ----
const AVATAR = {};
{
  const rt = new THREE.WebGLRenderTarget(256, 256); rt.texture.colorSpace = THREE.SRGBColorSpace;
  const esc = new THREE.Scene();
  esc.add(new THREE.HemisphereLight(0xffffff, 0x8a8a8a, 2.2)); const dl = new THREE.DirectionalLight(0xffffff, 1.6); dl.position.set(1, 2, 3); esc.add(dl);
  const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 20);
  const leerRT = (W, H, c2) => { const px = new Uint8Array(W * H * 4); renderer.readRenderTargetPixels(c2, 0, 0, W, H, px); const cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d"); const id = x.createImageData(W, H); for (let y = 0; y < H; y++) id.data.set(px.subarray((H - 1 - y) * W * 4, (H - y) * W * 4), y * W * 4); x.putImageData(id, 0, 0); return cv; };
  const leer = (per, fondo, alto = 0.25, lejos = 1.6, cara = CARA.sonrisa) => {
    esc.background = new THREE.Color(fondo);
    const padre = per.raiz.parent; esc.add(per.raiz);
    per.poner({ x: 0, y: 0, z: 0, giro: 0, ...cara, ...BRAZOS.costado, t: 0 });
    per.raiz.updateMatrixWorld(true);
    const c = per.cabeza.localToWorld(V3(0, alto, 0));
    cam.position.set(c.x + 0.12, c.y + 0.04, c.z + lejos); cam.lookAt(c.x, c.y - 0.03, c.z);
    renderer.setRenderTarget(rt); renderer.render(esc, cam); renderer.setRenderTarget(null);
    const cv = leerRT(256, 256, rt);
    if (padre) padre.add(per.raiz); else esc.remove(per.raiz);
    return cv;
  };
  AVATAR.gustavo = leer(gustavo, 0x5ce611, 0.25, 1.6);
  AVATAR.monica = leer(monica, 0xd9d7c9, 0.27, 1.65);
  AVATAR.pepe = leer(pepe, 0xcfeebc, 0.3, 1.75, CARA.feliz);
  AVATAR.cacho = leer(cacho, 0xd9d7c9, 0.3, 1.75, CARA.sonrisa);
  rt.dispose();
  // la foto de la entrega: Pepe con el pulgar arriba al lado de la arena sobre la lona, en la obra (cielo claro, ladrillo)
  const rf = new THREE.WebGLRenderTarget(480, 360); rf.texture.colorSpace = THREE.SRGBColorSpace;
  esc.background = new THREE.Color(0xdde4e2);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(8, 6), new THREE.MeshBasicMaterial({ color: 0xcfc9b6 })); piso.rotation.x = -Math.PI / 2; esc.add(piso);
  const mu = new THREE.Mesh(new THREE.PlaneGeometry(8, 1.1), new THREE.MeshStandardMaterial({ map: (() => { const t = ladMurT.clone(); t.needsUpdate = true; t.repeat.set(16, 4.5); return t; })() })); mu.position.set(0, 0.75, -1.6); esc.add(mu);
  const lo = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshBasicMaterial({ color: 0x2c4268 })); lo.rotation.x = -Math.PI / 2; lo.position.set(-0.75, 0.005, -0.3); esc.add(lo);
  const pila = new THREE.Mesh(new THREE.ConeGeometry(0.75, 0.68, 11), M.arenaO); pila.position.set(-0.75, 0.34, -0.3); esc.add(pila);
  const padre = pepe.raiz.parent; esc.add(pepe.raiz);
  pepe.poner({ x: 0.45, y: 0, z: 0, giro: -0.35, ...CARA.feliz, ...BRAZOS.costado, manoD: [-0.2, 0.55, 0.32], codoD: [-1, -0.5, 0.1], dedoD: 0, t: 0 });
  const cf2 = new THREE.PerspectiveCamera(36, 480 / 360, 0.05, 30); cf2.position.set(0.3, 1.25, 2.6); cf2.lookAt(-0.05, 0.75, 0);
  renderer.setRenderTarget(rf); renderer.render(esc, cf2); renderer.setRenderTarget(null);
  AVATAR.foto = leerRT(480, 360, rf);
  if (padre) padre.add(pepe.raiz); rf.dispose();
}
function avatar(x, cv, cx, cy, r) {
  x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.closePath(); x.clip(); x.drawImage(cv, cx - r, cy - r, 2 * r, 2 * r); x.restore();
  x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
}
