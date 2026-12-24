// manos enteras (de ferreteria-cosito): "agarre" | "indice" | "pinza" y, nueva, "abierta" (palma con los dedos separados)
const EJE = (r) => V3(0, 0.1, 0.022 + r);
function crearMano(piel, tipo, r = 0.012) {
  const g = new THREE.Group(), m = mat(piel, 0.55), rd = 0.0165;
  const dedo = (pts, rr_ = rd) => { const c = new THREE.CatmullRomCurve3(pts); g.add(mesh(new THREE.TubeGeometry(c, 22, rr_, 12), m)); for (const p of [pts[0], pts[pts.length - 1]]) g.add(mesh(new THREE.SphereGeometry(rr_, 14, 12), m, p.x, p.y, p.z)); };
  g.add(mesh(new THREE.SphereGeometry(0.047, 22, 16), m)); { const u = mesh(new THREE.CylinderGeometry(0.045, 0.044, 0.05, 20), m, 0, 0.022, 0); g.add(u); }
  g.add(mesh(rbox(0.122, 0.112, 0.046, 0.021, 4), m, 0, 0.078, 0));
  const X = [0.043, 0.0145, -0.0145, -0.043];
  const curl = (x) => dedo([V3(x, 0.122, -0.002), V3(x, 0.147, 0.022), V3(x, 0.13, 0.052), V3(x, 0.098, 0.048)]);
  if (tipo === "agarre") {
    const c = EJE(r), R = r + rd * 0.95;
    for (const x of X) { const pts = [V3(x, 0.118, 0)]; for (const a of [2.0, 1.2, 0.3, -0.6, -1.3]) pts.push(V3(x, c.y + Math.sin(a) * R, c.z + Math.cos(a) * R)); dedo(pts); }
    dedo([V3(0.05, 0.045, 0.008), V3(0.066, c.y - R * 0.9, c.z * 0.55), V3(0.058, c.y - R * 0.95, c.z + R * 0.45), V3(0.04, c.y - R * 0.35, c.z + R * 1.05)], 0.0185);
  } else if (tipo === "abierta") {
    [[0.043, 0.1, 0.02], [0.0145, 0.115, 0.004], [-0.0145, 0.108, -0.01], [-0.043, 0.086, -0.03]].forEach(([x, L, ab]) => dedo([V3(x, 0.12, 0), V3(x + ab * 0.5, 0.12 + L * 0.5, 0.004), V3(x + ab, 0.12 + L, 0.002)]));
    dedo([V3(0.05, 0.045, 0.004), V3(0.082, 0.082, 0.01), V3(0.1, 0.118, 0.012)], 0.0185);
  } else {
    for (const x of X.slice(1)) curl(x);
    if (tipo === "indice") { dedo([V3(X[0], 0.12, 0), V3(X[0], 0.17, 0.003), V3(X[0], 0.225, 0.003)]); dedo([V3(0.052, 0.045, 0.01), V3(0.066, 0.078, 0.036), V3(0.036, 0.108, 0.066)], 0.0185); }
    else { dedo([V3(X[0], 0.12, 0), V3(X[0] + 0.004, 0.178, 0.02), V3(X[0] + 0.01, 0.202, 0.062), V3(X[0] + 0.012, 0.178, 0.098)]); dedo([V3(0.052, 0.045, 0.01), V3(0.09, 0.075, 0.045), V3(0.085, 0.108, 0.088), V3(0.062, 0.132, 0.104)], 0.0185); }
  }
  g.visible = false; scene.add(g); return sombras(g);
}
// la pone en la muñeca del personaje (i: 0 izquierda, 1 derecha): dedos hacia y, palma hacia z
function ponerMano(H, per, i, y, z, k = 1) {
  per.raiz.updateMatrixWorld(true); const b = per.brazos[i]; b.mano.visible = false; H.visible = true; H.position.copy(b.mano.getWorldPosition(new THREE.Vector3()));
  const Y = y.clone().normalize(), Z = z.clone().addScaledVector(Y, -z.dot(Y)).normalize(), X = new THREE.Vector3().crossVectors(Y, Z);
  H.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z)); H.scale.set(i === 0 ? -k : k, k, k); H.updateMatrixWorld(true); return H;
}
// agarra una varilla de dirección d (mundo): el pulgar hacia la punta de d; `y` = hacia dónde van los dedos
function agarrar(H, per, i, d, y, r, k = 1) { const D = d.clone().normalize(), X = i === 0 ? D.clone().negate() : D, Y = y.clone().addScaledVector(D, -y.dot(D)).normalize(), Z = new THREE.Vector3().crossVectors(X, Y); ponerMano(H, per, i, Y, Z, k); return H.localToWorld(EJE(r)); }
const MG = { mate: crearMano(PIEL.media, "agarre", 0.062), nI: crearMano(PIEL.trigueña, "abierta"), nD: crearMano(PIEL.trigueña, "abierta") };
