from ed import ed
ed('partes/src/02-mundo.js',[("fusionar(SET); fusionar(MESITA);","""// el mostrador (solo en el cierre: Lorena a cámara, atrás la sala)
const MOSTR = new THREE.Group(); MOSTR.position.set(0.68, 0, 2.72); scene.add(MOSTR);
{ MOSTR.add(caja(3.0, 0.72, 0.4, M.navy3, 0, 0.36, 0, 0.02)); MOSTR.add(caja(3.06, 0.05, 0.46, M.cr, 0, 0.745, 0, 0.015)); MOSTR.add(caja(3.0, 0.035, 0.01, M.g, 0, 0.62, 0.203, 0.004));
  const v = plano(0.62, 0.121, lienzo(1024, 200, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "Lorena Estética", 800, 130, w - 40); x.fillText("Lorena Estética", w / 2, h / 2); }), 0, 0.46, 0.204); v.material.transparent = true; v.castShadow = false; MOSTR.add(v); sombras(MOSTR); }
fusionar(SET); fusionar(MESITA);""")])
ed('partes/src/06-poses.js',[("[0.15, 1.21, -0.22][k]","[0.1, 1.27, -0.32][k]"),("{ x: 1.6 }","{ x: 1.68, zb: 0.4 }"),
 ("{ dz = 0, giro = 0, x = XB[i] } = {}","{ dz = 0, giro = 0, x = XB[i], zb = 0 } = {}"),("z = lerp(ZB, ZB + 0.44 + dz, uu)","z = lerp(ZB, ZB + 0.44 + dz, uu) + zb"),("LOR_C = { x: 0.68, z: 2.2 }","LOR_C = { x: 0.68, z: 2.15 }")])
ed('partes/src/07-escena.js',[('0.68, 0.98, 1.6, 48]','0.68, 1.0, 1.6, 50]')])
ed('partes/src/08-render.js',[("for (const o of [SET, MESITA, HOJA, VIDRIO, CAMPANA, RELOJ]) o.visible = !liv && !inserto;","for (const o of [SET, MESITA, HOJA, VIDRIO, CAMPANA]) o.visible = !liv && !inserto; RELOJ.visible = false; MOSTR.visible = pa === \"C\";"),(' if (pa === "Q4l") RELOJ.visible = false;','')])
