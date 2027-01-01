
// =====================================================================================================
// UTILIDADES DE MODELADO
// =====================================================================================================
const RC = 0.3, CCY = RC * 0.92;   // radio y centro del cráneo (los de personajes.js), en el espacio de la cabeza
const suave = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
// una superficie de grilla (nu × nv) desde una función (u, v) -> [x, y, z, tono]
function grilla(nu, nv, f, color, { cerrada = false, rough = 0.85, lado = THREE.DoubleSide } = {}) {
  const pos = [], col = [], idx = [], c0 = new THREE.Color(color), c = new THREE.Color();
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const [x, y, z, k = 1] = f(i / nu, j / nv); pos.push(x, y, z); c.copy(c0).multiplyScalar(k); col.push(c.r, c.g, c.b); }
  const N = nu + 1; for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * N + i; idx.push(a, a + N, a + 1, a + 1, a + N, a + N + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
  if (cerrada) { const n = g.attributes.normal; for (let j = 0; j <= nv; j++) { const a = j * N, b = a + nu; const v = V3(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z); } }
  return new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: rough, side: lado }));
}
// un tubo de radio variable por una curva: pts [x, y, z], radios (en los mismos puntos), aplasta = [ancho, alto]
function tuboVar(pts, radios, color, { nu = 48, nv = 20, aplasta = [1, 1], pelo = 0, rough = 0.8, tapa = true } = {}) {
  const cu = new THREE.CatmullRomCurve3(pts.map((p) => V3(...p))), fr = cu.computeFrenetFrames(nu, false);
  const rad = (u) => { const x = u * (radios.length - 1), i = Math.min(radios.length - 2, Math.floor(x)), f = suave(x - i); return lerp(radios[i], radios[i + 1], f); };
  const lat = V3(1, 0, 0);
  return grilla(nv, nu, (a, u) => {
    const p = cu.getPoint(u), T0 = fr.tangents[Math.round(u * nu)], s = lat.clone().addScaledVector(T0, -lat.dot(T0)).normalize(), n = V3().crossVectors(T0, s);
    let r = rad(u); if (tapa) r *= Math.sqrt(cl(Math.min(u / 0.05, (1 - u) / 0.05), 0.0004, 1));
    const an = a * Math.PI * 2, w = pelo ? Math.sin(an * 7 + u * 26 + Math.sin(u * 40) * 1.4) * 0.5 + Math.sin(an * 13 - u * 17) * 0.5 : 0; r *= 1 + pelo * w;
    p.addScaledVector(s, Math.cos(an) * r * aplasta[0]).addScaledVector(n, Math.sin(an) * r * aplasta[1]);
    return [p.x, p.y, p.z, 1 + pelo * 2.2 * w];
  }, color, { cerrada: true, rough });
}
