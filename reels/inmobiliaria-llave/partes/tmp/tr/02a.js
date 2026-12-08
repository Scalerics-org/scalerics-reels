// =====================================================================================================
// LA OFICINA DE "SILVANA PROPIEDADES" (alrededor del origen, piso y = 0)
//   pared del fondo (z = -2.6): ladrillo pintado crema, franja verde, "SILVANA PROPIEDADES"; EL TABLERO DE LLAVES (versión
//   B: etiquetas impresas con QR y el código arriba de cada gancho) a la derecha, con la tablet en su soporte al costado;
//   Silvana sentada en (0, 0.3) mirando a +z con su monitor vertical; Diego en su escritorio a la izquierda (mira a +z);
//   Romina en el suyo a la derecha (mira a -x)
// =====================================================================================================
const OF = new THREE.Group(); scene.add(OF);
const OFI = { x0: -2.8, x1: 2.8, z0: -2.6, z1: 5.15, alto: 3.0 };
const MESA_Y = 0.76;
const SIL = { x: 0, z: 0.3 };
const DESK_S = { x0: -0.72, x1: 0.72, z0: 0.78, z1: 1.52 };
const DG = { x: -1.62, z: -1.25 };                                   // Diego sentado (mira a +z)
const DESK_D = { x0: -2.35, x1: -0.95, z0: -0.82, z1: -0.2 };
const RO = { x: 2.12, z: 0.55 };                                     // Romina sentada (mira a -x)
const DESK_R = { x0: 1.18, x1: 1.78, z0: -0.1, z1: 1.2 };
const MS = { x: -0.47, z: 1.2, ry: Math.atan2(0.47, -0.9), W: 0.34, H: 0.544 };   // el monitor de Silvana (vertical, mira hacia ella)
const pantD = lienzo(600, 1200, () => {});        // el celular de Diego
const pantR = lienzo(600, 1200, () => {});        // el celular de Romina
const pantT = lienzo(800, 1100, () => {});        // la tablet del tablero
const pantMS = lienzo(1000, 1600, () => {});      // el monitor de Silvana
let cartelNombre, monS, calleM, enfrenteM, sillaD, sillaR;
const paredM = mat(0xefeee5, 0.9);
const ladrilloT = lienzo(1024, 1024, (x, w, h) => {
  x.fillStyle = "#d9d7c9"; x.fillRect(0, 0, w, h);
  const bh = 64, bw = 200;
  for (let r = 0; r < h / bh; r++) for (let c = -1; c < w / bw + 1; c++) {
    const ox = (r % 2) * (bw / 2);
    x.fillStyle = (r * 7 + c * 3) % 5 === 0 ? "#ebe9df" : "#efeee5"; x.fillRect(c * bw + ox + 6, r * bh + 6, bw - 12, bh - 12);
  }
});
ladrilloT.wrapS = ladrilloT.wrapT = THREE.RepeatWrapping; ladrilloT.repeat.set(5.6 / 2.2, 3.0 / 2.2);
