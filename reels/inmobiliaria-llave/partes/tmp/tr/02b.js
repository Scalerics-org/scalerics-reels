{
  const OW = OFI.x1 - OFI.x0, OD = OFI.z1 - OFI.z0, OZ = (OFI.z0 + OFI.z1) / 2;
  const pisoT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.strokeStyle = "#22355a"; x.lineWidth = 5; x.strokeRect(0, 0, w, h); });
  pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set(OW / 0.9, OD / 0.9);
  const piso = mesh(new THREE.PlaneGeometry(OW, OD), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.85 }), 0, 0, OZ); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; OF.add(piso);
  OF.add(cajaS(OW, 0.1, OD, mat(0xf2f0e8, 0.95, { emissive: 0xb8b6ac, emissiveIntensity: 0.8 }), 0, OFI.alto + 0.05, OZ));
  for (const [x, z] of [[-1.2, -0.8], [1.2, -0.8], [-1.2, 1.6], [1.2, 1.6]]) { const l = mesh(new THREE.PlaneGeometry(1.0, 0.5), new THREE.MeshBasicMaterial({ color: 0xfbfaf4 }), x, OFI.alto - 0.005, z); l.rotation.x = Math.PI / 2; l.castShadow = false; OF.add(l); }
  const fondo = mesh(new THREE.BoxGeometry(OW, OFI.alto, 0.12), new THREE.MeshStandardMaterial({ map: ladrilloT, roughness: 0.92 }), 0, OFI.alto / 2, OFI.z0 - 0.06); fondo.castShadow = false; OF.add(fondo);
  OF.add(caja(OW, 0.25, 0.025, M.g, 0, 2.15, OFI.z0 + 0.012, 0.004));
  const nombreT = lienzo(2048, 200, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "SILVANA PROPIEDADES", 800, 150, w - 40); x.fillText("SILVANA PROPIEDADES", w / 2, h / 2 + 6); });
  const nm = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.146), new THREE.MeshStandardMaterial({ map: nombreT, transparent: true, roughness: 0.5 })); nm.position.set(-0.28, 2.5, OFI.z0 + 0.05); OF.add(nm); cartelNombre = nm;
  for (const x of [OFI.x0, OFI.x1]) { const p = mesh(new THREE.BoxGeometry(0.12, OFI.alto, OD), paredM, x, OFI.alto / 2, OZ); p.castShadow = false; OF.add(p); OF.add(caja(0.03, 0.12, OD, M.navy3, x - Math.sign(x) * 0.07, 0.06, OZ)); }
  OF.add(caja(OW, 0.12, 0.03, M.navy3, 0, 0.06, OFI.z0 + 0.02));
  for (const x of [-2.75, -1.4, 0, 1.4, 2.75]) OF.add(caja(0.09, OFI.alto, 0.12, M.navy3, x, OFI.alto / 2, OFI.z1));
  OF.add(caja(OW, 0.12, 0.14, M.navy3, 0, 0.06, OFI.z1)); OF.add(caja(OW, 0.14, 0.14, M.navy3, 0, 2.55, OFI.z1));
  calleM = new THREE.MeshBasicMaterial({ color: 0xe6ebec }); enfrenteM = new THREE.MeshBasicMaterial({ color: 0xcfd6da });
  const calle = mesh(new THREE.PlaneGeometry(14, 6), calleM, 0, 2.5, OFI.z1 + 3.5); calle.rotation.y = Math.PI; calle.castShadow = false; OF.add(calle);
  const enfrente = mesh(new THREE.PlaneGeometry(14, 2.3), enfrenteM, 0, 1.15, OFI.z1 + 3.4); enfrente.rotation.y = Math.PI; enfrente.castShadow = false; OF.add(enfrente);
  // una planta grande en el rincón de la derecha
  const mac = new THREE.Group(); mac.position.set(1.75, 0, -2.2); OF.add(mac);
  mac.add(mesh(new THREE.CylinderGeometry(0.2, 0.16, 0.42, 20), M.navy3, 0, 0.21, 0));
  semilla = 5; for (let i = 0; i < 14; i++) { const h = mesh(new THREE.SphereGeometry(0.13, 10, 8), M.hoja, (az() - 0.5) * 0.36, 0.6 + az() * 0.7, (az() - 0.5) * 0.3); h.scale.set(1, 1.7, 0.6); h.rotation.z = (az() - 0.5) * 1.2; mac.add(h); }
}
