// =====================================================================================================
// LA PIZZA (de pizzeria-pedidos): la muzza, la porción en la mano, la caja lisa y el casco liso de Sabri
// =====================================================================================================
const PI = Math.PI;
M.kraft = mat(0xc9a774, 0.85); M.kraftO = mat(0xa98a5a, 0.85);
// ---------- la muzza uruguaya ----------
const PZ = { masa: mat(0xe2b060, 0.85), borde: mat(0xc7843a, 0.6), queso: mat(0xffd75e, 0.75), dorado: mat(0xe0a64e, 0.5), tomate: mat(0xc9512f, 0.5), aceituna: mat(0x5c7a26, 0.35), hueco: mat(0x1f2a10, 0.6), oregano: mat(0x3d5a1a, 0.8) };
function sector(r0, r1, a0, a1, h, bevel = 0.004) {
  const s = new THREE.Shape();
  if (r0 <= 0) { s.moveTo(0, 0); s.lineTo(r1 * Math.cos(a0), r1 * Math.sin(a0)); s.absarc(0, 0, r1, a0, a1, false); s.lineTo(0, 0); }
  else { s.moveTo(r0 * Math.cos(a0), r0 * Math.sin(a0)); s.lineTo(r1 * Math.cos(a0), r1 * Math.sin(a0)); s.absarc(0, 0, r1, a0, a1, false); s.lineTo(r0 * Math.cos(a1), r0 * Math.sin(a1)); s.absarc(0, 0, r0, a1, a0, true); }
  const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 10 });
  g.rotateX(-PI / 2);
  return g;
}
const ACE_G = new THREE.SphereGeometry(0.0135, 12, 8), HUECO_G = new THREE.CircleGeometry(0.0055, 12), DISCO_G = new THREE.CylinderGeometry(1, 1, 0.003, 12);
// una porción (o un pedazo entre r0 y r1): masa + queso + borde inflado + salsa asomando + burbujas + aceituna entera + orégano
function porcion(a0, a1, r0 = 0, r1 = 0.19, conBorde = true, sem = 1) {
  const g = new THREE.Group();
  g.add(mesh(sector(r0, r1, a0, a1, 0.008), PZ.masa));
  const q = mesh(sector(Math.max(0, r0 - 0.001), r1 * 0.88, a0 + 0.01, a1 - 0.01, 0.006, 0.003), PZ.queso); q.position.y = 0.011; g.add(q);
  if (conBorde && r1 > 0.12) {
    const b = mesh(sector(r1 * 0.87, r1, a0, a1, 0.02, 0.008), PZ.borde); g.add(b);
    const sa = mesh(sector(r1 * 0.84, r1 * 0.885, a0 + 0.02, a1 - 0.02, 0.004, 0.002), PZ.tomate); sa.position.y = 0.012; g.add(sa);   // la salsa asoma entre el queso y el borde
  }
  semilla = 97 + sem * 13;
  const am = (a0 + a1) / 2, da = a1 - a0;
  for (let i = 0; i < 4; i++) {   // burbujas doradas
    const rad = lerp(Math.max(r0, 0.03), r1 * 0.78, az()), ang = am + (az() - 0.5) * da * 0.6 * Math.min(1, rad / 0.08), rr2 = 0.01 + az() * 0.009;
    const d = mesh(DISCO_G, PZ.dorado, rad * Math.cos(ang), 0.0185, -rad * Math.sin(ang)); d.scale.set(rr2, 1, rr2 * 0.8); g.add(d);
  }
  const rA = lerp(Math.max(r0, 0.04), r1 * 0.72, 0.6);
  if (rA > r0 + 0.012) {   // la aceituna verde entera, con el hueco
    const ol = mesh(ACE_G, PZ.aceituna, rA * Math.cos(am), 0.021, -rA * Math.sin(am)); ol.scale.set(1, 0.72, 1.25); g.add(ol);
    const h = new THREE.Mesh(HUECO_G, PZ.hueco); h.rotation.x = -PI / 2; h.position.set(rA * Math.cos(am), 0.031, -rA * Math.sin(am)); g.add(h);
  }
  for (let i = 0; i < 7; i++) { const rad = lerp(Math.max(r0, 0.02), r1 * 0.84, az()), ang = am + (az() - 0.5) * da * 0.75; g.add(mesh(new THREE.BoxGeometry(0.007, 0.002, 0.005), PZ.oregano, rad * Math.cos(ang), 0.019, -rad * Math.sin(ang))); }
  return sombras(g);
}
function crearMuzza(saca = []) { const g = new THREE.Group(); for (let i = 0; i < 8; i++) { if (saca.includes(i)) continue; g.add(porcion((i * PI) / 4 + 0.012, ((i + 1) * PI) / 4 - 0.012, 0, 0.19, true, i)); } return g; }
function crearPorcionMano() {
  const g = new THREE.Group(), a = 0.37, R = 0.19, H = 0.09;
  const base = porcion(-a, a, R - H - 0.002, R, true, 3); base.position.x = R; base.rotation.y = PI; g.add(base);
  const bis = new THREE.Group(); bis.position.x = H; g.add(bis);
  const punta = porcion(-a, a, 0, R - H, false, 5); punta.position.x = R - H; punta.rotation.y = PI; bis.add(punta);
  // la mordida (Q4): un hueco en la punta = un disco del color del queso tapado por el "aire": se arma achicando la punta
  g.userData = { bis, punta, largo: R, H };
  return sombras(g);
}
function crearCaja(L = 0.44, H = 0.045) {   // lisa: sin nombre de pizzería
  const g = new THREE.Group();
  g.add(caja(L, 0.004, L, M.kraft, 0, 0.002, 0, 0.002));
  for (const [x, z, w, d] of [[0, L / 2, L, 0.006], [0, -L / 2, L, 0.006], [L / 2, 0, 0.006, L], [-L / 2, 0, 0.006, L]]) g.add(caja(w, H, d, M.kraft, x, H / 2, z, 0.002));
  const bis = new THREE.Group(); bis.position.set(0, H, -L / 2); g.add(bis);
  const tapaT = lienzo(256, 256, (x, w) => { x.fillStyle = "#c9a774"; x.fillRect(0, 0, w, w); x.strokeStyle = "#a98a5a"; x.lineWidth = 6; x.strokeRect(10, 10, w - 20, w - 20); x.beginPath(); x.arc(w / 2, w / 2, 78, 0, 7); x.stroke(); });
  bis.add(mesh(new THREE.BoxGeometry(L + 0.008, 0.005, L + 0.008), [M.kraft, M.kraft, new THREE.MeshStandardMaterial({ map: tapaT, roughness: 0.85 }), M.kraftO, M.kraft, M.kraft], 0, 0.003, L / 2));
  bis.add(caja(L + 0.008, 0.03, 0.005, M.kraft, 0, -0.012, L + 0.004, 0.002));
  g.userData = { bis, L, H };
  return sombras(g);
}
function crearCasco(color = MARCA.navy3) {
  const g = new THREE.Group(); const R = 0.37;
  const cm = mat(color, 0.4), fr = mat(0xefeee5, 0.5), neg = mat(0x14181f, 0.8);
  // arco horizontal (en el plano XZ) de ancho `arco`, centrado en el ángulo `centro` (PI/2 = adelante, -PI/2 = atrás)
  const arcoH = (r, tubo, arco, centro, m, y) => { const p = new THREE.Group(); p.rotation.y = arco / 2 - centro; p.position.y = y; const t = mesh(new THREE.TorusGeometry(r, tubo, 10, 32, arco), m); t.rotation.x = PI / 2; p.add(t); g.add(p); return p; };
  // la cáscara: arriba entera; abajo atrás y a los costados (la cara queda abierta adelante)
  g.add(mesh(new THREE.SphereGeometry(R, 32, 16, 0, PI * 2, 0, PI * 0.42), cm));
  g.add(mesh(new THREE.SphereGeometry(R, 32, 12, PI / 2 + 0.85, PI * 2 - 1.7, PI * 0.42, PI * 0.38), cm));
  // la mentonera: un arco grueso adelante, por debajo de la boca
  arcoH(R * 0.9, 0.036, 1.6, PI / 2, cm, -R * 0.64);
  // el borde negro de la ventana (arriba de las cejas) y la franja reflectiva crema atrás
  arcoH(R * 0.97, 0.018, 1.7, PI / 2, neg, R * Math.cos(PI * 0.42));
  arcoH(R * 1.005, 0.02, PI * 1.3, -PI / 2, fr, 0.05);
  // la visera levantada (bisagra a los costados): un casquete gris humo, semitransparente, sin brillo fuerte
  const vis = new THREE.Group(); g.add(vis);
  vis.add(mesh(new THREE.SphereGeometry(R * 1.04, 24, 10, PI / 2 - 0.95, 1.9, PI * 0.36, PI * 0.26), new THREE.MeshStandardMaterial({ color: 0x3a4250, roughness: 0.4, transparent: true, opacity: 0.6, depthWrite: false })));
  vis.rotation.x = -0.95;   // levantada
  for (const s of [-1, 1]) g.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.02, 14).rotateZ(PI / 2), neg, s * R * 1.0, 0.0, 0.02));
  g.userData = { vis, R };
  return sombras(g);
}
