// =====================================================================================================
// LA OBRA DE TITO (x = XT): un rincón con la pared de bloque a medio revocar, la pileta nueva recién colocada, el flexible
// que pierde (gotea en el balde que sostiene Tito), bolsas de portland, una escalera, el vano de la ventana con el cielo.
// Otro lunes, 7:40.
// =====================================================================================================
const XT = 60;
const OBRA = new THREE.Group(); OBRA.position.set(XT, 0, 0); scene.add(OBRA);
const ZT = -1.0;
const PIL = { x: 0.15, y: 0.86 };                   // la pileta (borde de arriba)
const GOTEO = V3(XT + 0.21, 0.56, ZT + 0.16);       // la tuerca del flexible que pierde
{
  const g = OBRA;
  // la pared: bloques grises con juntas (izquierda y abajo) y el revoque crema-gris fresco (derecha, arriba)
  const bloT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#9c9a92"; x.fillRect(0, 0, w, h); for (let f = 0; f < 4; f++) for (let c = -1; c < 3; c++) { x.fillStyle = (f + c) % 3 ? "#b9b7ae" : "#aeaca3"; x.fillRect(c * 256 + (f % 2) * 128 + 6, f * 128 + 6, 244, 116); } });
  bloT.wrapS = bloT.wrapT = THREE.RepeatWrapping; bloT.repeat.set(4.0 / 0.8, 2.8 / 0.4);
  const fondo = mesh(new THREE.PlaneGeometry(4.0, 2.8), new THREE.MeshStandardMaterial({ map: bloT, roughness: 0.9 }), 0.0, 1.4, ZT); fondo.castShadow = false; g.add(fondo);
  // el revoque: una mancha grande por delante de los bloques (borde irregular), con la pileta encima
  const sh = new THREE.Shape(); sh.moveTo(-0.9, 0.3); sh.lineTo(1.9, 0.2); sh.lineTo(1.95, 2.8); sh.lineTo(-0.5, 2.8); sh.bezierCurveTo(-0.8, 2.3, -0.6, 1.9, -1.0, 1.6); sh.bezierCurveTo(-0.7, 1.2, -1.1, 0.8, -0.9, 0.3);
  const rev = mesh(new THREE.ShapeGeometry(sh, 16), mat(0xd6d3c8, 0.95), 0, 0, ZT + 0.012); rev.castShadow = false; g.add(rev);
  // la pared lateral derecha (revocada) con el vano de la ventana
  const lat = new THREE.Group(); lat.position.set(1.9, 0, ZT + 1.4); lat.rotation.y = -Math.PI / 2; g.add(lat);
  lat.add(mesh(new THREE.PlaneGeometry(2.8, 0.9), mat(0xd6d3c8, 0.95), 0, 0.45, 0)); lat.add(mesh(new THREE.PlaneGeometry(2.8, 0.8), mat(0xd6d3c8, 0.95), 0, 2.4, 0));
  lat.add(mesh(new THREE.PlaneGeometry(0.6, 1.1), mat(0xd6d3c8, 0.95), -1.1, 1.45, 0)); lat.add(mesh(new THREE.PlaneGeometry(0.9, 1.1), mat(0xd6d3c8, 0.95), 0.95, 1.45, 0));
  lat.add(caja(1.4, 0.08, 0.2, M.hormigon, -0.1, 2.0, -0.05, 0.01));
  // el piso: contrapiso gris y el cielo afuera (por el vano)
  const pi = mesh(new THREE.PlaneGeometry(4.2, 3.6), mat(0xb9b6ac, 0.95), 0, 0, ZT + 1.7); pi.rotation.x = -Math.PI / 2; pi.castShadow = false; g.add(pi);
  // la pileta nueva: blanca, colgada con ménsulas, la canilla cromada; el flexible baja a la llave de paso de la pared
  const cro = mat(0xd5d9de, 0.18, { metalness: 0.75 });
  g.add(mesh(rbox(0.56, 0.18, 0.42, 0.05, 4), M.blanco, PIL.x, PIL.y - 0.09, ZT + 0.23));
  const hu = mesh(new THREE.CircleGeometry(1, 32), mat(0xd3d6d8, 0.3), PIL.x, PIL.y + 0.002, ZT + 0.25); hu.rotation.x = -Math.PI / 2; hu.scale.set(0.22, 0.15, 1); g.add(hu);
  for (const s of [-1, 1]) g.add(caja(0.03, 0.12, 0.3, M.gris, PIL.x + s * 0.2, PIL.y - 0.22, ZT + 0.16, 0.005));
  { const gr = cil(0.017, 0.02, 0.15, cro, 14); gr.position.set(PIL.x, PIL.y + 0.07, ZT + 0.06); g.add(gr); const pico = cil(0.012, 0.012, 0.13, cro, 12); pico.rotation.x = Math.PI / 2; pico.position.set(PIL.x, PIL.y + 0.14, ZT + 0.11); g.add(pico); }
  { const ll = crearLlavePaso(); ll.position.set(GOTEO.x - XT + 0.02, 0.48, ZT + 0.05); ll.rotation.y = Math.PI / 2; ll.scale.setScalar(1.05); g.add(ll); }
  g.add(crearFlexible([V3(GOTEO.x - XT, 0.5, ZT + 0.1), V3(GOTEO.x - XT + 0.03, 0.6, ZT + 0.2), V3(PIL.x + 0.03, 0.72, ZT + 0.16), V3(PIL.x + 0.01, PIL.y - 0.18, ZT + 0.1)], 0.01));
  // el desagüe de PVC
  { const d = cil(0.025, 0.025, 0.5, M.pvc, 12); d.position.set(PIL.x - 0.08, PIL.y - 0.43, ZT + 0.2); g.add(d); }
  // las bolsas de portland a la izquierda, la escalera de madera apoyada, una regla de albañil
  { const p = new THREE.Group(); p.position.set(-1.35, 0, ZT + 0.45); g.add(p); for (let k = 0; k < 4; k++) { const b = crearBolsaPortland(); b.position.set(0, BOL.h / 2 + k * BOL.h * 0.97, 0); b.rotation.y = (k % 2 ? 0.08 : -0.05); p.add(b); } }
  { const es = new THREE.Group(); es.position.set(-0.75, 0, ZT + 0.22); es.rotation.x = -0.2; g.add(es); for (const s of [-1, 1]) es.add(caja(0.05, 2.2, 0.04, M.madera, s * 0.22, 1.1, 0, 0.006)); for (let k = 0; k < 7; k++) es.add(caja(0.44, 0.035, 0.035, M.madera, 0, 0.25 + k * 0.3, 0, 0.005)); }
  { const re = caja(0.05, 1.6, 0.02, M.gris, 1.4, 0.8, ZT + 0.08, 0.004); re.rotation.z = 0.12; g.add(re); }
  sombras(g);
}
fusionar(OBRA);
const BALDE_T = crearBalde(0.17, 0.14, 0.3); scene.add(BALDE_T);
{ const ag = mesh(new THREE.CircleGeometry(0.16, 26), new THREE.MeshStandardMaterial({ color: 0xbcd3da, roughness: 0.15, transparent: true, opacity: 0.85 }), 0, 0.1, 0); ag.rotation.x = -Math.PI / 2; ag.castShadow = false; BALDE_T.add(ag); }
