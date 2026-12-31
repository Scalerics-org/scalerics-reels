// =====================================================================================================
// LOS OBJETOS: la vaca, el papelito del turno, los celulares, la tablet, el mate
// =====================================================================================================
const vaca = crearVaca(); scene.add(vaca.raiz); vaca.raiz.scale.setScalar(1.12);
// ---- el papelito "TURNO 10:00" ----
const PAP = new THREE.Group(); scene.add(PAP);
{ const t = lienzo(560, 440, (x, w, h) => { x.fillStyle = "#fbf6e4"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, 44); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "TURNO", 900, 140, w - 50); x.fillText("TURNO", w / 2, 150); ajustar(x, "10:00", 900, 210, w - 40); x.fillText("10:00", w / 2, 318); });
  PAP.add(caja(0.28, 0.22, 0.004, M.cr, 0, 0, -0.0025, 0.0015)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.278, 0.218), new THREE.MeshStandardMaterial({ map: t, roughness: 0.8, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.22 })); p.castShadow = false; PAP.add(p); }
// ---- los celulares: el de Bruno (Q1, la pantalla de reservar) y el de Walter (Q5, "Jueves, 10:00 ✓") ----
const celB = lienzo(520, 1060, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 74); x.fillText("Consulta", w / 2, 190); x.fillText("corta", w / 2, 276); x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(30, 380, w - 60, 330, 46); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 190); x.fillText("10", w / 2, 510); x.font = F(900, 84); x.fillText("minutos", w / 2, 640); x.fillStyle = "#efeee5"; x.beginPath(); x.roundRect(30, 790, w - 60, 150, 75); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 84); x.fillText("Reservar", w / 2, 868); });
const celW = lienzo(520, 1060, (x, w, h) => { x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "Jueves", 900, 150, w - 50); x.fillText("Jueves", w / 2, 250); ajustar(x, "10:00", 900, 220, w - 40); x.fillText("10:00", w / 2, 450); x.beginPath(); x.arc(w / 2, 760, 140, 0, 7); x.fill(); tilde(x, w / 2, 764, 140, "#5ce611", 36); });
const CELB = crearCelular(celB, 0xefeee5, 0.08, 0.162), CELW = crearCelular(celW, 0x0b1220, 0.08, 0.162); CELB.scale.setScalar(2.3); CELW.scale.setScalar(2.1); scene.add(CELB, CELW);
const MATE = crearMate(); scene.add(MATE);
// ---- las sombras de contacto (manchas suaves) ----
const manchaT = lienzo(128, 128, (x, w) => { x.clearRect(0, 0, w, w); const g = x.createRadialGradient(64, 64, 6, 64, 64, 62); g.addColorStop(0, "rgba(3,6,14,0.95)"); g.addColorStop(0.55, "rgba(3,6,14,0.6)"); g.addColorStop(1, "rgba(3,6,14,0)"); x.fillStyle = g; x.fillRect(0, 0, w, w); });
const MANCHAS = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: manchaT, transparent: true, opacity: 0.7, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.renderOrder = 2; scene.add(m); return m; });
