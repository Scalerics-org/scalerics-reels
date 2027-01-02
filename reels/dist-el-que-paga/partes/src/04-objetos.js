// =====================================================================================================
// LA PILA: cajas kraft lisas de frente, "FIDEOS" sin marca. 12 = 2 x 2 x 3; 6 = las cuatro de abajo y dos arriba; la del depósito, otra (lisas)
// =====================================================================================================
const KB = { x: 0.35, y: 0.27, z: 0.26 };
const fidT = lienzo(740, 570, (x, w, h) => { x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.fillStyle = "#b8935a"; x.fillRect(0, 0, w, 22); x.fillRect(0, h - 22, w, 22); x.fillRect(w / 2 - 44, 0, 88, 90); x.fillStyle = "#f7f4e6"; rr(x, 40, 130, w - 80, h - 220, 26); x.strokeStyle = "#16243d"; x.lineWidth = 12; x.beginPath(); x.roundRect(40, 130, w - 80, h - 220, 26); x.stroke(); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "FIDEOS", 900, 220, w - 150); x.fillText("FIDEOS", w / 2, 312); });
const lisaT = lienzo(740, 570, (x, w, h) => { x.fillStyle = "#d6cfb8"; x.fillRect(0, 0, w, h); x.fillStyle = "#c3bb9f"; x.fillRect(0, 0, w, 22); x.fillRect(0, h - 22, w, 22); x.fillStyle = "#5ce611"; x.fillRect(w / 2 - 44, 0, 88, h); });
const arrT = (a, b) => lienzo(512, 400, (x, w, h) => { x.fillStyle = a; x.fillRect(0, 0, w, h); x.fillStyle = b; x.fillRect(w / 2 - 30, 0, 60, h); x.fillStyle = "rgba(90,60,25,0.35)"; x.fillRect(0, h / 2 - 2, w, 4); });
const kGeo = rbox(KB.x - 0.006, KB.y - 0.004, KB.z - 0.006, 0.012, 2), kMats = (t, top, lado) => { const m = (q) => new THREE.MeshStandardMaterial({ map: q, roughness: 0.85 }), l = mat(lado, 0.85), f = m(t); return [l, l, m(top), l, f, f]; };
const CAJ_F = kMats(fidT, arrT("#d1ad74", "#b8935a"), C.kraft), CAJ_L = kMats(lisaT, arrT("#ddd7c2", "#5ce611"), 0xcfc8b0);
const PILA = Array.from({ length: 12 }, () => { const c = new THREE.Mesh(kGeo, CAJ_F); c.castShadow = c.receiveShadow = true; scene.add(c); return c; });
// n cajas en (x, y, z): de abajo hacia arriba, primero la fila de atrás
function ponerPila(n, x, y, z, liso = false) { PILA.forEach((c, i) => { c.visible = i < n; if (i >= n) return; const k = Math.floor(i / 4), a = i % 2 ? 1 : -1, b = i % 4 < 2 ? 1 : -1; c.material = LIMPIO && k < 2 ? M.kraft : liso ? CAJ_L : CAJ_F; c.position.set(x + a * (KB.x / 2 + 0.002) + [0.006, -0.008, 0.004][k], y + KB.y / 2 + k * KB.y, z + b * (KB.z / 2)); c.rotation.y = [0.012, -0.02, 0.015][k] * (i % 4 === 1 ? 1.6 : 1); }); }
// ---- el bolsillo de Héctor: el celular asoma 2 cm, verde, y vibra; el halo y las rayitas miran a la cámara ----
const BOLS = new THREE.Group(), BOL_L = new THREE.Mesh(rbox(0.074, 0.11, 0.012, 0.006, 2), new THREE.MeshBasicMaterial({ color: C.g, toneMapped: false }));
const haloT = lienzo(256, 256, (x) => { const d = x.createRadialGradient(128, 128, 10, 128, 128, 126); d.addColorStop(0, "rgba(92,230,17,0.95)"); d.addColorStop(0.45, "rgba(92,230,17,0.5)"); d.addColorStop(1, "rgba(92,230,17,0)"); x.fillStyle = d; x.fillRect(0, 0, 256, 256); });
const rayT = lienzo(512, 512, (x) => { x.lineCap = "round"; for (const s of [-1, 1]) for (const [r, w] of [[128, 30], [190, 30]]) for (const [c, lw] of [["#16243d", w + 16], ["#5ce611", w]]) { x.strokeStyle = c; x.lineWidth = lw; x.beginPath(); if (s > 0) x.arc(256, 256, r, -0.5, 0.5); else x.arc(256, 256, r, Math.PI - 0.5, Math.PI + 0.5); x.stroke(); } });
const mkSpr = (t, o) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, depthTest: false, toneMapped: false })); m.renderOrder = o; scene.add(m); return m; };
const HALO = mkSpr(haloT, 12), RAYAS = mkSpr(rayT, 13);
// ---- celulares ----
function crearCel(tex, funda = C.navy) { const g = new THREE.Group(); g.add(caja(0.098, 0.2, 0.014, mat(funda, 0.45), 0, 0, 0, 0.013)); if (tex) { const p = plano(0.088, 0.186, tex, 0, 0, 0.0078, true); p.receiveShadow = false; g.add(p); } g.add(caja(0.03, 0.045, 0.006, M.edge, -0.025, 0.065, -0.009, 0.006)); scene.add(g); return sombras(g); }
const miniT = (a, b, c, dx = 0) => lienzo(440, 930, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, w, 12); x.fillStyle = "#efeee5"; x.textBaseline = "middle"; x.textAlign = "center"; ajustar(x, a, 900, 62, w - 40); x.fillText(a, w / 2, 78); x.fillStyle = "#16243d"; x.font = F(800, 62); x.fillText(b, w / 2 + dx, 300); x.fillStyle = "#ffffff"; rr(x, 30, 370, w - 60, 130, 30); x.fillStyle = "#5ce611"; rr(x, 40, 730, w - 80, 120, 40); x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText(c, w / 2, 794); });
const CEL_U = crearCel(miniT("Súper Héctor", "El que paga", "Mandar"), C.cr), CEL_H = crearCel(null, C.navy);
// ---- mano que toca con el índice: +y = hacia donde apunta, +z = el dorso. Origen en la muñeca. El pulgar abierto, los otros tres doblados ----
function crearManoToque(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  g.add(mesh(rbox(0.12, 0.115, 0.055, 0.024, 4), m, 0, 0.055, 0));
  const ind = mesh(new THREE.CapsuleGeometry(0.0185, 0.1, 6, 14), m, -0.038, 0.16, 0.004); g.add(ind); g.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.012, 0.014, 0.005), un, -0.038, 0.207, 0.0205));
  for (let i = 0; i < 3; i++) { g.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.022, 5, 12).rotateX(0.9), m, 0.0 + i * 0.03, 0.118 - i * 0.005, -0.008)); if (i) g.add(caja(0.0035, 0.03, 0.006, som, -0.015 + i * 0.03, 0.112, 0.022, 0.001)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0185, 0.055, 5, 12), m, -0.078, 0.07, -0.004); p.rotation.z = 0.8; g.add(p);
  if (izq) g.scale.x = -1;
  g.userData.punta = V3(-0.038, 0.228, 0); return sombras(g);
}

// la mano que sostiene un celular por atrás: la palma y los cuatro dedos detrás, el pulgar por delante del borde. Origen en el centro del teléfono
function crearSosten(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), cap = (r, a, c) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 6, 16), m); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); g.add(o); };
  const p = mesh(rbox(0.1, 0.12, 0.04, 0.019, 4), m, 0.006, -0.06, -0.034); g.add(p); for (let i = 0; i < 4; i++) cap(0.0145, V3(0.02, 0.005 - i * 0.03, -0.03), V3(-0.056, 0.012 - i * 0.03, -0.012)); cap(0.0165, V3(0.05, -0.08, -0.02), V3(0.058, -0.02, 0.012)); cap(0.0155, V3(0.058, -0.02, 0.012), V3(0.036, 0.012, 0.018));
  if (izq) g.scale.x = -1; scene.add(g); return sombras(g);
}
const SOS_U = crearSosten(ELENCO.ruso.piel, true), SOS_H = crearSosten(ELENCO.hector.piel);
// la muñeca: une el puño de la manga con la mano que sostiene
const TAPM = mesh(new THREE.SphereGeometry(0.062, 20, 14), mat(ELENCO.ruso.piel, 0.55)); scene.add(TAPM);   // tapa el hueco del puño
const MUN = mesh(new THREE.CylinderGeometry(0.046, 0.052, 1, 20), mat(ELENCO.ruso.piel, 0.55)); scene.add(MUN);
