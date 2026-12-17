// ---- el rollo de teflón: carretel crema con la cinta blanca ----
const TEFLON = new THREE.Group(); scene.add(TEFLON);
{ const c = cil(0.03, 0.03, 0.022, M.blanco, 24); c.position.y = 0.014; TEFLON.add(c); for (const y of [0.002, 0.026]) { const t = cil(0.036, 0.036, 0.004, M.cr3, 24); t.position.y = y; TEFLON.add(t); } const e = cil(0.012, 0.012, 0.03, M.navy3, 14); e.position.y = 0.014; TEFLON.add(e); TEFLON.scale.setScalar(1.5); sombras(TEFLON); }
