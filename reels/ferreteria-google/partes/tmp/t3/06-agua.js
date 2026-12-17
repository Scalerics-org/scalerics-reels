// =====================================================================================================
// EL AGUA (función pura de t, semilla fija): el abanico que sale alrededor de la mano de Rulo (chorros de gotas alargadas
// celeste muy pálido con borde blanco), el chorro a la cara cuando se le resbala la mano, las salpicaduras, las gotas del
// flexible de la obra de Tito y la gota que le cae de la nariz a Rulo mojado.
// =====================================================================================================
const AGUA_M = new THREE.MeshStandardMaterial({ color: 0xdff1f6, emissive: 0x9cc7d6, emissiveIntensity: 0.35, roughness: 0.08, metalness: 0.0, transparent: true, opacity: 0.82, depthWrite: false });
const AGUA_B = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, depthWrite: false });
const geoGota = new THREE.SphereGeometry(1, 10, 8);
function crearChorro(N) {
  const g = new THREE.Group(); const ps = [];
  for (let i = 0; i < N; i++) { const m = new THREE.Mesh(geoGota, i % 4 ? AGUA_M : AGUA_B); m.castShadow = false; m.receiveShadow = false; m.renderOrder = 5; g.add(m); ps.push(m); }
  g.userData.ps = ps; scene.add(g); return g;
}
// los chorros del abanico: dirección (en el mundo) y velocidad; ninguno va hacia Rulo (que está a la izquierda, -x / +z)
const ABANICO = [[0.9, 0.55, 0.25, 1.7], [0.55, 0.85, 0.5, 1.6], [0.3, -0.2, 0.95, 1.5], [0.85, -0.1, 0.6, 1.8], [0.2, 0.95, 0.15, 1.35], [0.6, 0.3, 0.75, 1.9], [0.95, -0.35, 0.1, 1.4]].map(([x, y, z, v]) => [V3(x, y, z).normalize(), v]);
const NPC = 9;   // gotas por chorro
const CHORROS = crearChorro(ABANICO.length * NPC);
const CARA_CH = crearChorro(26);      // el chorro a la cara
const SALPICA = crearChorro(18);      // salpicaduras alrededor de la cara
const GOTEO_O = crearChorro(4);       // las gotas del flexible de Tito
const GOTA_N = crearChorro(1);        // la gota de la nariz de Rulo (mojado)
const G_ = 9.8;
// k: intensidad 0..1 del abanico (0 = no se ve)
function ponerAbanico(t, k, origen = PIPE) {
  const ps = CHORROS.userData.ps; CHORROS.visible = k > 0.02;
  if (!CHORROS.visible) return;
  ABANICO.forEach(([d, v], j) => {
    for (let i = 0; i < NPC; i++) {
      const m = ps[j * NPC + i];
      const f = (t * 2.6 + i / NPC + j * 0.137) % 1, s = f * 0.24 * (0.8 + 0.2 * Math.sin(j * 3.1));   // segundos de vuelo
      const vx = d.x * v * k, vy = d.y * v * k, vz = d.z * v * k;
      m.position.set(origen.x + 0.02 * d.x + vx * s, origen.y + 0.02 * d.y + vy * s - 0.5 * G_ * s * s, origen.z + 0.02 * d.z + vz * s);
      // alargada en la dirección de la velocidad
      const vel = V3(vx, vy - G_ * s, vz), L = Math.max(0.012, vel.length() * 0.03);
      m.quaternion.setFromUnitVectors(V3(0, 1, 0), vel.normalize());
      const r = (0.006 + 0.005 * (1 - f)) * (0.6 + 0.4 * k);
      m.scale.set(r, L * (0.7 + 0.3 * k), r);
      m.visible = m.position.y > 0.01;
    }
  });
}
// el chorro a la cara: de PIPE a `cara` (mundo), con k 0..1 de fuerza
function ponerChorroCara(t, k, cara) {
  const ps = CARA_CH.userData.ps; CARA_CH.visible = k > 0.02;
  if (!CARA_CH.visible) return;
  const d = cara.clone().sub(PIPE), L = d.length(); d.normalize();
  ps.forEach((m, i) => {
    const f = (t * 3.2 + i / ps.length) % 1, along = f * L * Math.min(1, k * 1.4);
    const lado = V3(-d.z, 0, d.x).normalize();
    m.position.copy(PIPE).addScaledVector(d, along).addScaledVector(lado, Math.sin(i * 2.3 + t * 9) * 0.012).add(V3(0, 0.05 * Math.sin(f * Math.PI), 0));
    m.quaternion.setFromUnitVectors(V3(0, 1, 0), d);
    const r = 0.012 + 0.006 * Math.sin(i * 1.7);
    m.scale.set(r, 0.035, r);
    m.visible = along < L - 0.02;
  });
}
// salpicaduras: gotas que salen de `c` en todas direcciones (u 0..1 desde el golpe)
function ponerSalpica(u, c) {
  const ps = SALPICA.userData.ps; SALPICA.visible = u > 0 && u < 1;
  if (!SALPICA.visible) return;
  ps.forEach((m, i) => {
    const a = i * 2.39996, el = 0.3 + (i % 5) * 0.22, v = 0.9 + (i % 3) * 0.35, s = u * 0.45;
    const dx = Math.cos(a) * Math.cos(el), dy = Math.sin(el), dz = Math.sin(a) * Math.cos(el);
    m.position.set(c.x + dx * v * s, c.y + dy * v * s - 0.5 * G_ * s * s, c.z + dz * v * s);
    const r = 0.007 * (1 - u * 0.5); m.scale.set(r, r * 1.4, r); m.quaternion.identity();
    m.visible = true;
  });
}
// gotas que caen de un punto cada `cada` s hasta una altura `piso`
function ponerGoteo(grupo, t, desde, piso, cada = 0.42, r = 0.009) {
  const ps = grupo.userData.ps; grupo.visible = true;
  ps.forEach((m, i) => {
    const f = ((t + i * cada) % (cada * ps.length)) / cada;   // 0..N
    if (f < 0.55) { m.position.copy(desde); m.position.y -= r * 0.5; const k = f / 0.55; m.scale.set(r * (0.6 + 0.4 * k), r * (0.8 + 0.7 * k), r * (0.6 + 0.4 * k)); m.visible = true; m.quaternion.identity(); return; }
    const s = (f - 0.55) * cada, y = desde.y - r - 0.5 * G_ * s * s;
    m.position.set(desde.x, y, desde.z); m.scale.set(r * 0.8, r * 1.6, r * 0.8); m.visible = y > piso;
  });
}
