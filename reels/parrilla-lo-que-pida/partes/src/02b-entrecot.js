// =====================================================================================================
// EL ENTRECOT CON PAPAS (entero y cocido): la costra con las marcas de la parrilla, la tira de grasa crema, sobre papas fritas
// =====================================================================================================
const enRuido = (() => { semilla = 77; const G = Array.from({ length: 4096 }, () => az()); const g = (i, j) => G[((i & 63) + (j & 63) * 64) & 4095]; return (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return lerp(lerp(g(i, j), g(i + 1, j), a), lerp(g(i, j + 1), g(i + 1, j + 1), a), b); }; })();
const enFbm = (x, y) => 0.55 * enRuido(x, y) + 0.3 * enRuido(x * 2.1 + 7, y * 2.1 + 3) + 0.15 * enRuido(x * 4.3 + 1, y * 4.3 + 9);
const EW = 0.34, EH = 0.2;
const enBordeP = (a) => { const c = Math.cos(a), s = Math.sin(a), n = 2 / 2.6, x = (EW / 2) * Math.sign(c) * Math.pow(Math.abs(c), n), u = x / (EW / 2); const k = 1 - 0.12 * u + (s > 0 ? 0.04 * Math.sin(u * 6 + 2) : -0.12 * Math.exp(-((u - 0.25) ** 2) / 0.05)); return [x, (EH / 2) * Math.sign(s) * Math.pow(Math.abs(s), n) * k]; };
const costraT = lienzo(768, 460, (x, w, h) => {
  const im = x.createImageData(w, h), px = im.data;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const X = i / w, Y = j / h, n = enFbm(X * 15, Y * 9), m = enFbm(X * 44 + 8, Y * 26); const k = 0.66 + n * 0.5 + (m - 0.5) * 0.45; let c = [150 * k, 84 * k, 44 * k];
    const g = cl((X - 0.845 - 0.025 * Math.sin(Y * 8)) / 0.02); c = c.map((v, q) => lerp(v, [240, 212, 156][q] * (0.7 + m * 0.42), g));
    const f = ((X * 5.4 + Y * 2.2) % 1 + 1) % 1, bar = cl((0.16 - Math.abs(f - 0.5) + (m - 0.5) * 0.05) / 0.04) * (g > 0.5 ? 0.45 : 0.9); c = c.map((v, q) => lerp(v, [34, 16, 8][q], bar));
    const o = (j * w + i) * 4; px[o] = c[0]; px[o + 1] = c[1]; px[o + 2] = c[2]; px[o + 3] = 255;
  }
  x.putImageData(im, 0, 0); semilla = 33; for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(255,250,238,${0.6 + az() * 0.4})`; const s = 4 + az() * 5; x.save(); x.translate(az() * w * 0.82, 20 + az() * (h - 40)); x.rotate(az() * 3); x.fillRect(-s / 2, -s / 2, s, s * 0.8); x.restore(); }
});
function crearEntrecotPlato() {
  const g = new THREE.Group(), s = new THREE.Shape(); for (let i = 0; i <= 72; i++) { const [x, y] = enBordeP((i / 72) * Math.PI * 2); i ? s.lineTo(x, y) : s.moveTo(x, y); }
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.01, bevelSegments: 4, steps: 1, curveSegments: 12 });
  const p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / (EW + 0.03) + 0.5, p.getY(i) / (EH + 0.03) + 0.5);
  g.add(mesh(geo, new THREE.MeshPhysicalMaterial({ map: costraT, roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.35 }))); return sombras(g);
}
const PLATO_E = new THREE.Group(); scene.add(PLATO_E);
{
  PLATO_E.add(crearPlato(0.235)); const pa = [mat(0xe9b94a, 0.6), mat(0xf0c860, 0.6), mat(0xd9a238, 0.65)]; semilla = 12;
  for (let i = 0; i < 34; i++) { const c = caja(0.022, 0.022, 0.1 + az() * 0.04, pa[i % 3], 0, 0, 0, 0.004); const u = (i * 0.618) % 1; c.position.set(-0.14 + 0.29 * u, 0.04 + (i % 4) * 0.024, -0.085 + 0.03 * az()); c.rotation.set(-0.7 + az() * 1.2, az() * 3, (az() - 0.5) * 0.9); PLATO_E.add(c); }
  const e = crearEntrecotPlato(); e.rotation.x = -Math.PI / 2 + 0.5; e.position.set(0.0, 0.05, 0.07); e.scale.setScalar(0.98); PLATO_E.add(e);
  const he = mesh(HOJA_G, mat(0x4d7f20, 0.5), -0.02, 0.105, 0.075); he.scale.setScalar(0.035); he.rotation.x = 0.5; PLATO_E.add(he); sombras(PLATO_E);
}
