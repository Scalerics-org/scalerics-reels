// Personajes 3D de Scalerics: figuras de juguete low-poly con cabeza grande y caras expresivas.
// Reutilizable en cualquier reel con la base Three.js de reels/caso-pedidosya (r170 local en
// assets/vendor/three). Todo es función pura de los parámetros: nada de azar sin semilla ni relojes.
//
//   import { crearPersonaje, ELENCO, poseEn, parpadeo } from "./personajes.js";
//   const dueno = crearPersonaje(ELENCO.almacenero); scene.add(dueno.raiz);
//   dueno.poner({ x: 0, z: -2, giro: 0, cabeza: { giro: 0.3 }, cejas: { ang: -0.6 }, boca: { sonrisa: -0.5 } });
//
// Coordenadas del personaje: pies en y = 0, mira hacia +z, su izquierda es +x. Alto ~1,7 u.
// Las manos se mueven por objetivo (IK de dos huesos): manoI / manoD = [x, y, z] en el espacio del
// cuerpo (el grupo `cuerpo`, que se inclina con el torso). `cuerpo` acepta hijos (un celular, una bolsa).
//
// Pose (todo opcional; lo que falta queda en POSE_BASE):
//   x, y, z, giro                       posición y giro del personaje entero (rad, sobre y)
//   inclina, ladea, torso, aplasta      el cuerpo: adelante/atrás, costado, torsión, squash (+ aplasta, - estira)
//   respira                             0..1, amplitud de la respiración (la fase la da `t`)
//   cabeza: { giro, asiente, ladea }    yaw, pitch (+ baja la cabeza), roll
//   ojos:   { x, y, abiertos, tension, feliz, guiño }   mirada -1..1; abiertos 0..1; tension -1 enojo..+1 pena;
//           feliz 0..1 achina; guiño -1..1 cierra un solo ojo (+ el izquierdo del personaje, - el derecho)
//   paso                                 0..1, camina en el lugar (piernas y rebote; la fase es t). Mover x/z aparte.
//   cejas:  { alto, ang, asim }         alto -1..1; ang -1 enojo..+1 preocupado; asim levanta una sola (-1 der..+1 izq)
//   boca:   { sonrisa, abierta, ancho } sonrisa -1..1; abierta 0..1; ancho 0.6..1.4
//   manoI, manoD: [x, y, z]; dedoI, dedoD: 0..1 (índice que señala); codoI, codoD: [x, y, z] hacia dónde sale el codo
//   reflejo                              0..1, una pantalla reflejada en los lentes (si tiene)
//   t                                    tiempo (para respirar y parpadear solo)
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, u) => a + (b - a) * u;
const eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const mat = (color, rough = 0.6, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, ...extra });
const rbox = (w, h, d, r = 0.02, seg = 3) => new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001));

// ---------- paleta: marca + tonos naturales ----------
export const MARCA = { navy: 0x0b1220, navy2: 0x16243d, navy3: 0x1f3254, g: 0x5ce611, gd: 0x3fa60a, cr: 0xefeee5, cr2: 0xd9d7c9, red: 0xc7655b };
export const PIEL = { clara: 0xf2c9a8, media: 0xdba57f, trigueña: 0xc28a62, morena: 0x96613f };
export const PELO = { canoso: 0xb9b6b0, gris: 0x8d8c8c, castaño: 0x5a3b28, negro: 0x2a2220, rubio: 0xd8b56f, lila: 0xb7a9c9 };

// ---------- el elenco fijo (vuelve en otros reels) ----------
export const ELENCO = {
  // importadora-dolar (26-11): Paola, la dueña de Casa Pao · Importados (de tienda-tenes-stock, ~38): morocha de rodete
  // atrás, buzo canguro verde de marca, jean oscuro, zapatillas crema. Mica, la del depósito (~23): castaño claro de
  // coleta baja, remera navy3 y chaleco crema (el cúter lo cuelga tres.js). Seba, el vendedor de calle de la importadora
  // (~28, nuevo): trigueño, pelo negro corto texturado alto (los rulitos de arriba los suma tres.js), sin barba, camisa crema
  // de manga corta con cuello navy, pantalón navy2, zapatillas crema; la riñonera navy cruzada la cuelga tres.js.
  paola: { nombre: "Paola", mejillasBajas: true, piel: PIEL.media, pelo: 0x2a1a12, peinado: "rodete", rodeteAtras: 0.42, cejasColor: 0x22160f, pestanas: 0x1a1414, cuelloFino: true,
    camisa: MARCA.g, mangas: "largas", cuello: MARCA.g, cuelloBotones: false, cuelloAlto: 0.07, pantalon: MARCA.navy2, zapatos: MARCA.cr, aros: MARCA.cr,
    labiosPegados: true, labios: 0xa8524f, mejillas: 0xd08470, panza: 1.0, nariz: 0.048, alto: 1.0 },
  mica: { nombre: "Mica", mejillasBajas: true, piel: PIEL.clara, pelo: 0x8a5a34, peinado: "coleta", cejasColor: 0x6a4428, cejaFina: true, pestanas: 0x1a1414, cuelloFino: true,
    camisa: MARCA.navy3, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false, cuelloAlto: 0.14, chaleco: { color: MARCA.cr2, botones: MARCA.navy3 },
    pantalon: 0x3a3f4a, zapatos: MARCA.navy, labiosPegados: true, labios: 0xb35a5a, mejillas: 0xe8968a, panza: 0.96, nariz: 0.045, alto: 0.95 },
  seba: { nombre: "Seba", piel: PIEL.trigueña, pelo: 0x1e1814, peinado: "texturado", texturaAlto: 1.0, cejasColor: 0x1e1814,
    camisa: MARCA.cr, mangas: "cortas", cuello: MARCA.navy, cuelloBotones: true, pantalon: MARCA.navy2, zapatos: MARCA.cr,
    panza: 0.97, nariz: 0.06, mejillas: 0xc07a5e, alto: 1.03 },
  // dist-comisiones (25-11): Javi, el otro vendedor de la calle de Rubén (zona Centro, ~32): castaño corto con un jopo
  // bajo, barba de tres días, chomba verde apagado con cuello crema (sin campera: que no se confunda con Leo ni con Nico),
  // pantalón gris. Canchero de buena fe. La mochila de muestras crema la cuelga tres.js.
  javi: { nombre: "Javi", piel: PIEL.media, pelo: 0x4a3020, peinado: "jopo", jopoAlto: 0.6, cejasColor: 0x3b2a22,
    barba: 0x3b2a22, barbaLarga: 0.3, barbaOpacidad: 0.5, camisa: 0x365f28, mangas: "cortas", cuello: MARCA.cr, cuelloBotones: true,
    pantalon: 0x6d717a, zapatos: 0x2a2220, panza: 1.02, nariz: 0.062, mejillas: 0xc9806a, alto: 1.04 },
  // dist-cartera (24-11): Leo, el vendedor de la calle de la zona Este de Rubén (~30): castaño oscuro texturado corto,
  // barba de tres días, chomba crema y campera de nylon verde apagado abierta, pantalón navy. Que no se parezca a Nico.
  leo: { nombre: "Leo", piel: PIEL.clara, pelo: 0x3b2a22, peinado: "texturado", texturaAlto: 0.55, cejasColor: 0x3b2a22,
    barba: 0x3b2a22, barbaLarga: 0.35, barbaOpacidad: 0.42, camisa: MARCA.cr, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false, cuelloAlto: 0.05,
    campera: { color: 0x365f28, cuello: MARCA.cr, cierre: MARCA.navy3, abierta: true }, pantalon: MARCA.navy2, zapatos: 0x3b2a20,
    panza: 0.98, nariz: 0.058, mejillas: 0xe39a86, alto: 1.03 },
  // Rubén, el almacenero: 55 años, pelado con costados canosos, bigote, camisa crema arremangada y delantal navy.
  almacenero: { nombre: "Rubén", piel: PIEL.media, pelo: PELO.canoso, peinado: "pelado", bigote: PELO.gris, cejasColor: 0x5b5048,
    camisa: MARCA.cr, mangas: "cortas", delantal: MARCA.navy2, delantalBorde: MARCA.g, pantalon: 0x3a3f4a, zapatos: 0x2a2220,
    panza: 1.18, nariz: 0.068, mejillas: 0xd98a78, alto: 1.0 },
  // Rubén desde el 13-11 (de reels/abren-hoy/assets/personajes.js): el mismo (cara, bigote, panza) pero dueño de una
  // distribuidora mayorista, no almacenero. Camisa navy de manga larga con cuello crema, sin delantal. Usar este.
  ruben: { nombre: "Rubén", piel: PIEL.media, pelo: PELO.canoso, peinado: "pelado", bigote: PELO.gris, cejasColor: 0x5b5048,
    camisa: MARCA.navy3, mangas: "largas", cuello: MARCA.cr, pantalon: 0x3a3f4a, zapatos: 0x2a2220,
    panza: 1.18, nariz: 0.068, mejillas: 0xd98a78, alto: 1.0 },
  // Graciela, la clienta: 65 años, batido de rulos lila-canoso, lentes, cárdigan verde, chismosa de feria.
  clienta: { nombre: "Graciela", piel: PIEL.clara, pelo: PELO.lila, peinado: "rulos", lentes: MARCA.navy2, cejasColor: 0x8a7f8f,
    camisa: MARCA.g, mangas: "largas", cuello: MARCA.cr, pollera: MARCA.navy3, pantalon: null, zapatos: 0x6b3f2e,
    panza: 1.06, nariz: 0.052, mejillas: 0xf09a94, labios: 0xb5555a, aros: MARCA.cr, alto: 0.97 },
  // Walter (las-siete-y-cincuenta-y-nueve, 08-11): ~40, oficinista que sale tarde del trabajo y llega 19:59. Pelo castaño
  // corto con un jopo bajo despeinado, ojeras suaves, camisa blanca con corbata navy floja, campera crema abierta con
  // cuello navy, pantalón navy y mochila. Simpático, nunca canchero: cara de "perdón".
  walter: { nombre: "Walter", piel: PIEL.clara, pelo: PELO.castaño, peinado: "texturado", texturaAlto: 0.25, cejasColor: 0x4a3222, ojeras: 0xb88a8a,
    camisa: 0xf7f7f2, mangas: "largas", cuello: 0xf7f7f2, cuelloBotones: false, corbata: MARCA.navy, pantalon: MARCA.navy2, zapatos: 0x3b2a20,
    campera: { color: MARCA.cr2, cuello: MARCA.navy, cierre: 0xb4b2a3, abierta: true }, panza: 1.0, nariz: 0.058, mejillas: 0xe8968a, alto: 1.0 },
  // Héctor (me-haces-precio, 10-11): ~70, jubilado canchero que regatea por deporte. Costados blancos cortos bajo una
  // boina navy inclinada, cejas blancas tupidas, afeitado, lentes finos, camisa celeste muy pálida, chaleco de lana
  // mostaza abierto con botones navy, pantalón navy y zapatos marrones. Sonrisa de costado, nunca burlona.
  hector: { nombre: "Héctor", piel: PIEL.clara, pelo: 0xd3cfc6, peinado: "costados", cejasColor: 0xe8e4dc, cejaGruesa: true,
    bigote: null, camisa: 0xdfe6ee, mangas: "largas", cuello: 0xdfe6ee, pantalon: MARCA.navy2, zapatos: 0x6b3f2e,
    panza: 0.94, nariz: 0.064, mejillas: 0xe8968a, alto: 1.03, lentes: MARCA.navy3, lentesFinos: true,
    boina: MARCA.navy3, chaleco: { color: 0xd9a441, botones: MARCA.navy3 } },
  // Para reels futuros: el empleado joven y la dueña de la cafetería.
  empleado: { nombre: "Nico", piel: PIEL.trigueña, pelo: PELO.negro, peinado: "corto", cejasColor: 0x2a2220,
    camisa: MARCA.g, mangas: "cortas", pantalon: MARCA.navy2, zapatos: 0xefeee5, panza: 1.0, nariz: 0.055, mejillas: 0xc9785e, alto: 1.02 },
  duena: { nombre: "Marta", piel: PIEL.morena, pelo: PELO.negro, peinado: "rodete", cejasColor: 0x1e1a18,
    camisa: MARCA.cr, mangas: "largas", delantal: MARCA.g, delantalBorde: MARCA.navy, pantalon: MARCA.navy2, zapatos: 0x2a2220,
    panza: 1.04, nariz: 0.055, mejillas: 0xb8644e, labios: 0x8e3f3c, aros: MARCA.g, alto: 0.98 },
  // Sofi de Scalerics (personaje genérico, no es una persona real del equipo): 28 años, coleta castaña,
  // buzo navy claro con cuello crema y auriculares con micrófono verdes (atiende las videollamadas).
  sofi: { nombre: "Sofi", piel: PIEL.clara, pelo: 0x5a3a26, peinado: "coletaLado", cejasColor: 0x5a3a26, cejaFina: true,
    pestanas: 0x1a1414, ojoEscala: 1.05, cuelloFino: true, camisa: MARCA.g, mangas: "largas", cuello: null, cuelloBotones: false, franja: MARCA.navy, cuelloAlto: 0.09, labiosPegados: true,
    pantalon: MARCA.navy, zapatos: MARCA.navy2, panza: 0.97, nariz: 0.042, mejillas: 0xf2a094, labios: 0xc0505a,
    aros: MARCA.g, auriculares: MARCA.g, auricularFino: true, alto: 0.95 },
  // Gonzalo de Scalerics. Rasgos parametrizados para ajustarlos a la referencia: pelo/peinado/jopoAlto, barba/barbaLarga,
  // lentes, piel, panza (complexión), alto, camisa/franja (ropa): ~30 años, jopo castaño oscuro con volumen,
  // barba corta, chomba verde de marca con franja navy, vincha fina con micrófono a la boca (atiende las videollamadas).
  gonzalo: { nombre: "Gonzalo", piel: 0xe9b894, pelo: 0x1f1714, peinado: "texturado", texturaAlto: 1, barba: 0x2c211b, barbaLarga: 0.5, barbaOpacidad: 0.5, barbaBigote: true,
    cejasColor: 0x1c1512, cejaGruesa: true, torsoSuave: true, ojosColor: 0x3a2214, caraLarga: 1.12,
    camisa: 0x1b1c20, mangas: "largas", cuello: null, cuelloBotones: false, franja: null, cuelloAlto: 0.07, dedos: false,
    pantalon: MARCA.navy, zapatos: MARCA.navy2, panza: 0.9, nariz: 0.05, mejillas: 0xe39a86,
    auriculares: MARCA.g, auricularFino: true, alto: 1.0, lentes: null },
  // estetica-turnos (16-11): el centro de estética de Lorena. Lorena, la dueña (~45, castaño cobrizo en media cola,
  // chaqueta de estética navy con franja verde); Vale, la cosmetóloga (~25, coleta alta negra, ambo verde de marca);
  // Carolina, la clienta (~32, rubia de coleta baja, campera corta crema con cuello navy); Jimena y Mariana, clientas que
  // solo salen como avatar (que no se parezcan a las otras tres).
  lorena: { nombre: "Lorena", piel: PIEL.trigueña, pelo: 0x7a4a2e, peinado: "melena", cejasColor: 0x6a3f27,   /* (r2 11:11) cerca del pelo: donde la ceja asoma por el flequillo no queda una mota oscura */ cejaFina: true,
    pestanas: 0x1a1414, cuelloFino: true, camisa: MARCA.navy3, mangas: "largas", cuello: null, cuelloBotones: false, franja: MARCA.g, cuelloAlto: 0.08,
    labiosPegados: true, pantalon: MARCA.navy, zapatos: MARCA.cr, panza: 1.02, nariz: 0.05, mejillas: 0xd98a7a, labios: 0xa8484f,
    aros: MARCA.cr, alto: 0.98 },
  vale: { nombre: "Vale", piel: PIEL.clara, pelo: PELO.negro, peinado: "coletaAlta", cejasColor: 0x2a2220, cejaFina: true,
    pestanas: 0x1a1414, cuelloFino: true, camisa: MARCA.g, mangas: "cortas", cuello: null, cuelloBotones: false, franja: MARCA.navy, cuelloAlto: 0.06,
    labiosPegados: true, pantalon: MARCA.gd, zapatos: MARCA.cr, panza: 0.96, nariz: 0.045, mejillas: 0xf2a094, labios: 0xc0606a,
    aros: MARCA.g, alto: 0.95, sinFlequillo: true },
  carolina: { nombre: "Carolina", piel: PIEL.media, pelo: PELO.rubio, peinado: "coleta", cejasColor: 0x8a6a40, cejaFina: true,
    pestanas: 0x1a1414, cuelloFino: true, camisa: MARCA.cr, mangas: "largas", cuello: MARCA.navy, cuelloBotones: false, cuelloAlto: 0.06,
    labiosPegados: true, pantalon: MARCA.navy2, zapatos: MARCA.cr, panza: 0.97, nariz: 0.046, mejillas: 0xe39282, labios: 0xb5555a,
    alto: 0.97 },
  jimena: { nombre: "Jimena", piel: PIEL.clara, pelo: PELO.castaño, peinado: "mediaCola", cejasColor: 0x4a3222, cejaFina: true,
    pestanas: 0x1a1414, cuelloFino: true, camisa: 0xb9cde0, mangas: "largas", cuello: null, cuelloBotones: false, cuelloAlto: 0.06,
    labiosPegados: true, pantalon: MARCA.navy2, zapatos: MARCA.navy, panza: 0.96, nariz: 0.048, mejillas: 0xf0a090, labios: 0xc25a62,
    aros: MARCA.cr, alto: 0.96 },
  mariana: { nombre: "Mariana", piel: PIEL.morena, pelo: PELO.negro, peinado: "rodete", cejasColor: 0x1e1a18, cejaFina: true,
    pestanas: 0x1a1414, lentes: MARCA.navy, camisa: MARCA.red, mangas: "largas", cuello: null, cuelloBotones: false, cuelloAlto: 0.06,
    labiosPegados: true, pantalon: MARCA.navy2, zapatos: MARCA.navy, panza: 1.0, nariz: 0.05, mejillas: 0xb8644e, labios: 0x8e3f3c,
    alto: 0.97 },
  // parrilla-comanda (03-12): Susana, la clienta de la mesa 9 (~58, melena corta castaño rojizo con flequillo, sin lentes,
  // blusa terracota apagado, pantalón navy, aros verdes; abrigo navy con cuello crema que se pone al irse). Cálida, con
  // ironía tranquila. No es Graciela (otra cara, otro pelo, otra ropa).
  susana: { nombre: "Susana", frenteLibre: true, mejillasBajas: true, piel: PIEL.media, pelo: 0x8a4a2e, peinado: "melena", cejasColor: 0x6a3a24, cejaFina: true,
    pestanas: 0x1a1414, cuelloFino: true, camisa: 0x9a5a48, mangas: "largas", cuello: null, cuelloBotones: false, cuelloAlto: 0.06,
    labiosPegados: true, pantalon: MARCA.navy2, zapatos: 0x6b3f2e, panza: 1.04, nariz: 0.052, mejillas: 0xe08a7a, labios: 0xa8484f,
    aros: MARCA.g, alto: 0.95, campera: { color: MARCA.navy3, cuello: MARCA.cr, cierre: MARCA.cr, abierta: false } },
  // parrilla-no-vuelve (16-11): Raúl, dueño de la parrilla (~52, pelo corto entrecano y barba corta canosa completa,
  // camisa navy claro de manga corta, delantal de parrillero crema gastado con borde verde oscuro; nada de Rubén: Rubén
  // es pelado con bigote y camisa navy3). Fabián, el mozo (~28, jopo negro, camisa blanca con chaleco navy).
  raul: { nombre: "Raúl", piel: PIEL.trigueña, pelo: 0x77706a, peloSienes: 0x9d978f, peinado: "cortoCano", cejasColor: 0x4a3f38,
    barba: 0x9a948c, barbaLarga: 0.45, barbaOpacidad: 0.8, barbaBigote: true, bigoteColor: 0x8a847c,
    camisa: MARCA.navy2, mangas: "cortas", cuello: MARCA.navy2, cuelloBotones: true, delantal: MARCA.cr2, delantalBorde: MARCA.gd,
    pantalon: 0x3a3f4a, zapatos: 0x2a2220, panza: 1.14, nariz: 0.066, mejillas: 0xc9785e, alto: 1.02 },
  fabian: { nombre: "Fabián", piel: PIEL.morena, pelo: PELO.negro, peinado: "jopo", jopoAlto: 0.9, cejasColor: 0x1e1a18,
    camisa: 0xf7f7f2, mangas: "largas", cuello: 0xf7f7f2, cuelloBotones: false, chaleco: { color: MARCA.navy, botones: MARCA.cr },
    pantalon: MARCA.navy, zapatos: MARCA.navy, panza: 0.95, nariz: 0.052, mejillas: 0xb8644e, alto: 1.03 },
  // parrilla-fin-de-ano (05-12): Leandro, el que organiza la cena de fin de año de su empresa (~40, pelo castaño corto
  // prolijo, barba de dos días, saco gris abierto, camisa crema sin corbata; la credencial con cinta verde apagado la
  // pone tres.js). Simpático y entrador, siempre sonriente. No es Raúl (canoso con barba canosa y delantal) ni Fabián
  // (jopo negro, chaleco navy) ni Walter (corbata, campera crema).
  leandro: { nombre: "Leandro", piel: 0xeebd98, pelo: 0x4e3424, peinado: "texturado", texturaAlto: 0.5, cejasColor: 0x3e2a1e,
    barba: 0x4e3424, barbaLarga: 0.25, barbaOpacidad: 0.32, barbaBigote: true,
    camisa: MARCA.cr, mangas: "largas", cuello: MARCA.cr, cuelloBotones: true, pantalon: 0x40444c, zapatos: 0x2a2220,
    campera: { color: 0x7d838c, cuello: 0x6a7079, cierre: 0x7d838c, abierta: true },
    panza: 1.02, nariz: 0.057, mejillas: 0xe8968a, alto: 1.01 },
  // pizzeria-pedidos: Sabri, la repartidora
  sabri: { nombre: "Sabri", piel: PIEL.clara, pelo: PELO.castaño, peinado: "coleta", cejasColor: 0x4a3222, cejaFina: true,
    pestanas: 0x1a1414, cuelloFino: true, camisa: MARCA.cr, mangas: "largas", cuello: MARCA.navy2, cuelloBotones: false, cuelloAlto: 0.06,
    franja: MARCA.navy2, labiosPegados: true, pantalon: MARCA.navy2, zapatos: MARCA.navy, panza: 0.96, nariz: 0.046,
    mejillas: 0xf0a090, labios: 0xc25a62, alto: 0.96 },
  // parrilla-para-llevar (09-12): Carlos Pérez, el cliente que retira (~55, nuevo): canoso con entradas (costados
  // cortos debajo de la gorrita), bigote corto gris, chomba celeste apagado de manga corta, bermuda beige, zapatillas
  // crema. La gorrita navy sin logo se la pone tres.js. Cara de paciencia infinita, simpático, nunca enojado. No es Héctor
  // (boina, chaleco mostaza, lentes) ni Raúl (barba canosa, delantal) ni Rubén (pelado, camisa navy3).
  perez: { nombre: "Pérez", piel: PIEL.media, pelo: 0x9e9a93, peinado: "costados", bigote: 0x9a968f, cejasColor: 0x8d8880,
    camisa: 0x8fa9bb, mangas: "cortas", cuello: 0x8fa9bb, cuelloBotones: true, pantalon: 0xc9b48c, zapatos: MARCA.cr2,
    panza: 1.1, nariz: 0.062, mejillas: 0xd98a78, alto: 1.0 },
  // taller-presupuestos (16-11): "Mecánica Óscar". Óscar, el dueño (~52, pelo gris corto y parejo, barba candado gris,
  // mameluco navy con la franja verde de marca); Maxi, el ayudante (~22, jopo negro, mameluco verde oscuro con franja
  // navy); Sergio, el cliente del embrague (~40, castaño corto, camisa crema y campera navy abierta). El trapo, la grasa
  // y la llave con el llavero verde se agregan en el tres.js del reel.
  oscar: { nombre: "Óscar", mejillasBajas: true, piel: PIEL.trigueña, pelo: PELO.gris, peinado: "texturado", texturaAlto: 0.4, cejasColor: 0x5a5550, cejaGruesa: true,
    barba: 0x6d6a66, barbaLarga: 0.55, barbaOpacidad: 0.75, barbaBigote: true, bigoteColor: 0x5f5c58,
    camisa: MARCA.navy2, mangas: "largas", cuello: MARCA.navy3, cuelloBotones: false, cuelloAlto: 0.07, franja: MARCA.g,
    pantalon: MARCA.navy2, zapatos: 0x2a2220, panza: 1.12, nariz: 0.064, mejillas: 0xc9785e, alto: 1.02 },
  maxi: { nombre: "Maxi", piel: PIEL.morena, pelo: PELO.negro, peinado: "jopo", jopoAlto: 1.1, cejasColor: 0x1e1a18,
    camisa: MARCA.gd, mangas: "cortas", cuello: MARCA.navy, cuelloFino: true, cuelloBotones: false, cuelloAlto: 0.06, franja: null,
    pantalon: MARCA.gd, zapatos: MARCA.cr, panza: 1.0, nariz: 0.052, mejillas: 0xb8644e, alto: 1.0 },   // (r2) sin franja: quedaba como un aro despegado en la cintura
  sergio: { nombre: "Sergio", piel: PIEL.media, pelo: PELO.castaño, peinado: "corto", cejasColor: 0x4a3222,
    camisa: MARCA.cr, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false, pantalon: 0x3a3f4a, zapatos: 0x3b2a20,
    campera: { color: MARCA.navy3, cuello: MARCA.cr, cierre: MARCA.navy2, abierta: true }, panza: 1.0, nariz: 0.058, mejillas: 0xe39282, alto: 1.0 },
  // veterinaria-vacunas (17-11): "Veterinaria Inés". Inés, la doctora y dueña (~45, castaño entrecano en coleta baja,
  // lentes navy, ambo verde oscuro con cuello crema); Vero, la dueña de Toto (~38, rulos negros, buzo crema y campera navy
  // abierta); Bruno, ayudante y recepción (~24, castaño texturado, barba de pocos días, chaqueta navy con franja verde).
  // El estetoscopio, la lapicera y Toto (assets/perro.js) se agregan en el tres.js del reel.
  ines: { nombre: "Inés", piel: PIEL.clara, pelo: 0x7d6a5c, peinado: "coleta", cejasColor: 0x5a4636, cejaFina: true,
    pestanas: 0x1a1414, cuelloFino: true, lentes: null, camisa: MARCA.gd, mangas: "cortas", cuello: MARCA.cr, cuelloBotones: false, cuelloAlto: 0.06,
    labiosPegados: true, pantalon: MARCA.gd, zapatos: MARCA.cr, panza: 1.0, nariz: 0.05, mejillas: 0xe39282, labios: 0xa8484f, alto: 0.98 },
  vero: { nombre: "Vero", piel: PIEL.morena, pelo: PELO.negro, peinado: "rulos", cejasColor: 0x1e1a18, cejaFina: true,
    pestanas: 0x1a1414, cuelloFino: true, camisa: MARCA.cr2, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false, cuelloAlto: 0.06,
    campera: { color: MARCA.navy2, cuello: MARCA.cr, cierre: MARCA.navy3, abierta: true },
    labiosPegados: true, pantalon: 0x3a4a66, zapatos: MARCA.cr, panza: 0.98, nariz: 0.046, mejillas: 0xb8644e, labios: 0x8e3f3c, aros: MARCA.cr, alto: 0.97 },
  bruno: { nombre: "Bruno", piel: PIEL.media, pelo: PELO.castaño, peinado: "texturado", texturaAlto: 0.8, cejasColor: 0x4a3222,
    barba: 0x4a3222, barbaLarga: 0.35, barbaOpacidad: 0.4, camisa: MARCA.navy3, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false, cuelloAlto: 0.06,
    franja: null, pantalon: MARCA.navy, zapatos: MARCA.cr, panza: 0.95, nariz: 0.056, mejillas: 0xd98a78, alto: 1.02 },   // (r1) sin franja: se leía como un aro en la cintura
  // pilates-cuota (17-11): "Estudio Ceci". Ceci, dueña e instructora (~42, trigueña, castaño oscuro en coleta alta sin
  // flequillo, buzo verde apagado, calza navy, medias crema); Alicia, la alumna de años (~60, rubio ceniza en rodete, remera
  // crema de manga larga, calza navy claro); Joaco, el otro instructor (~27, moreno, pelo corto con barba, remera navy).
  ceci: { nombre: "Ceci", mejillasBajas: true, piel: PIEL.trigueña, pelo: 0x3b2a22, peinado: "coletaAlta", sinFlequillo: true, cejasColor: 0x3b2a22, cejaFina: true,
    pestanas: 0x1a1414, cuelloFino: true, camisa: MARCA.gd, mangas: "largas", cuello: null, cuelloBotones: false, cuelloAlto: 0.07, franja: null,
    labiosPegados: true, pantalon: MARCA.navy, zapatos: MARCA.cr, panza: 0.94, nariz: 0.047, mejillas: 0xd98a7a, labios: 0xa8484f,
    aros: MARCA.cr, alto: 1.0 },
  alicia: { nombre: "Alicia", mejillasBajas: true, piel: PIEL.clara, pelo: 0xcdb07a, peinado: "rodete", rodeteAtras: 0.42, cejasColor: 0x8a6a40, cejaFina: true,
    pestanas: 0x1a1414, cuelloFino: true, camisa: MARCA.cr, mangas: "largas", cuello: MARCA.navy2, cuelloBotones: false, cuelloAlto: 0.06,
    labiosPegados: true, pantalon: MARCA.navy2, zapatos: MARCA.navy3, panza: 1.04, nariz: 0.05, mejillas: 0xe39282, labios: 0xb5555a,
    aros: MARCA.g, alto: 0.95 },
  joaco: { nombre: "Joaco", mejillasBajas: true, piel: PIEL.morena, pelo: PELO.negro, peinado: "corto", cortoMechas: true, cejasColor: 0x1e1a18,
    barba: 0x2a2220, barbaLarga: 0.3, barbaOpacidad: 0.55, camisa: MARCA.navy3, mangas: "cortas", cuello: MARCA.cr, cuelloFino: true, cuelloBotones: false, cuelloAlto: 0.05,
    franja: null, pantalon: 0x3a3f4a, zapatos: MARCA.cr, panza: 0.96, nariz: 0.056, mejillas: 0xb8644e, alto: 1.04 },

  // dist-quien-debe (18-11): Patricia, la ejecutiva de empresas del banco (~40, castaño oscuro en rodete recogido, lentes
  // finos navy sin patillas, blazer navy2 abierto sobre camisa crema, aros chicos crema; la credencial lisa la cuelga el
  // reel). Amable y de protocolo, nunca villana.
  patricia: { nombre: "Patricia", mejillasBajas: true, piel: PIEL.clara, pelo: 0x3b2a22, peinado: "rodete", rodeteAtras: 0.42, cejasColor: 0x3b2a22, cejaFina: true,
    pestanas: 0x1a1414, lentes: MARCA.navy, lentesFinos: true, sinPatillas: true, cuelloFino: true, camisa: MARCA.cr, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false,
    campera: { color: MARCA.navy2, cuello: MARCA.navy2, cierre: MARCA.navy3, abierta: true }, labiosPegados: true, pantalon: MARCA.navy2, zapatos: MARCA.navy,
    panza: 0.96, nariz: 0.05, mejillas: 0xe39282, labios: 0xa8484f, aros: MARCA.cr, alto: 0.99 },
  // taller-esta-pronto (18-11): Daniel, el cliente del sedán clavado en el elevador (~45, castaño oscuro con entradas
  // grandes, lentes de marco navy, afeitado, camisa crema de manga larga con saco navy3 abierto, pantalón gris; la mochila
  // de laptop la cuelga el reel). Buena onda, apurado, de oficina: nunca culpable.
  daniel: { nombre: "Daniel", mejillasBajas: true, piel: PIEL.clara, pelo: 0x3b2a22, peinado: "costados", cejasColor: 0x3b2a22,
    lentes: MARCA.navy2, camisa: MARCA.cr, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false,
    campera: { color: MARCA.navy3, cuello: MARCA.navy3, cierre: MARCA.navy3, abierta: true }, pantalon: 0x3a3f4a, zapatos: 0x3b2a20,
    panza: 1.05, nariz: 0.06, mejillas: 0xe39282, alto: 1.03 },
  // taller-te-transfiero (10-12): Hugo, el de los repuestos (~55, proveedor que reparte a los talleres): alto y flaco (que no
  // se confunda con Rubén), canoso de costados, bigote gris, camisa de trabajo gris clara con cuello navy, pantalón navy.
  // La libreta en el bolsillo y la carpeta de facturas se agregan en el tres.js del reel.
  hugo: { nombre: "Hugo", mejillasBajas: true, piel: PIEL.clara, pelo: PELO.canoso, peinado: "costados", cejasColor: 0x8d8c8c, cejaGruesa: true,
    bigote: PELO.gris, camisa: 0xc3c9d1, mangas: "largas", cuello: MARCA.navy3, cuelloBotones: true, pantalon: MARCA.navy2, zapatos: 0x2a2220,
    panza: 0.9, nariz: 0.066, mejillas: 0xe39282, alto: 1.06 },
};

// valores neutros para lo que un personaje no define (sin bigote, sin lentes, sin delantal...)
export const DEFECTO = { nombre: "Alguien", piel: PIEL.media, pelo: PELO.castaño, peinado: "corto", cejasColor: 0x3a2f2a,
  camisa: MARCA.cr, mangas: "cortas", pantalon: 0x3a3f4a, zapatos: 0x2a2220, panza: 1.0, nariz: 0.058, mejillas: 0xe08a7a, alto: 1.0,
  bigote: null, lentes: null, delantal: null, delantalBorde: null, pollera: null, cuello: null, labios: null, aros: null, auriculares: null,
  pestanas: null, pantuflas: null, campera: null, chaleco: null, boina: null, lentesFinos: false, corbata: null, ojeras: null, barba: null, barbaBigote: false, cejaGruesa: false, ojosColor: null, caraLarga: 1, texturaAlto: 1, barbaLarga: 0.5, jopoAlto: 1, dedos: false, cuelloAlto: 0, labiosPegados: false, labioContorno: false, cuelloFino: false, cejaFina: false, ojoEscala: 1, franja: null, cuelloBotones: true, parpadeoCada: 3.1, parpadeoDur: 0.16 };

export const POSE_BASE = {
  x: 0, y: 0, z: 0, giro: 0, inclina: 0, ladea: 0, torso: 0, aplasta: 0, respira: 1, t: 0, reflejo: 0, paso: 0, sentado: 0, piernasRectas: 0, pasoVel: 9,
  cabeza: { giro: 0, asiente: 0, ladea: 0 },
  ojos: { x: 0, y: 0, abiertos: 1, tension: 0, feliz: 0, guiño: 0 },
  cejas: { alto: 0, ang: 0, asim: 0 },
  boca: { sonrisa: 0.15, abierta: 0, ancho: 1 },
  manoI: [0.3, 0.58, 0.06], manoD: [-0.3, 0.58, 0.06], dedoI: 0, dedoD: 0, codoI: null, codoD: null,
};

// mezcla profunda de poses (números y arreglos de números); lo que falta en `b` sale de `a`
export function mezclar(a, b, u) {
  if (typeof a === "number") return typeof b === "number" ? lerp(a, b, u) : a;
  if (Array.isArray(a)) return Array.isArray(b) ? a.map((v, i) => lerp(v, b[i], u)) : a;
  if (a && typeof a === "object") {
    const o = {};
    for (const k of new Set([...Object.keys(a), ...Object.keys(b || {})])) o[k] = k in a ? mezclar(a[k], b?.[k], u) : b[k];
    return o;
  }
  return b ?? a;
}
export const completar = (p) => mezclar(POSE_BASE, p, 1);

// Pose en el tiempo desde claves [[t, pose, dur?], ...]: cada clave es el estado al que se llega EN t,
// partiendo dur s antes (por defecto 0.3) con ease in-out; entre claves se sostiene (con vida: respira y parpadea).
export function poseEn(t, claves) {
  let p = completar(claves[0][1]);
  for (let i = 1; i < claves.length; i++) {
    const [ti, pose, dur = 0.3, curva] = claves[i];
    if (t <= ti - dur) break;
    const u = cl((t - (ti - dur)) / dur);
    p = mezclar(p, mezclar(p, pose, 1), (curva || eio)(u));
  }
  p.t = t;
  return p;
}

// parpadeo automático determinista: devuelve cuánto cierra (0..1) en t
export function parpadeo(t, semilla = 1, cada = 3.1, d = 0.16) {
  const fase = (t + semilla * 1.37) % cada;
  return fase < d ? Math.sin((fase / d) * Math.PI) : 0;
}

// ---------- geometrías compartidas ----------
const G = {
  esfera: new THREE.SphereGeometry(1, 28, 20),
  esferaLow: new THREE.SphereGeometry(1, 14, 10),
  parpado: new THREE.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2),
  cil: (() => { const g = new THREE.CylinderGeometry(1, 1, 1, 16, 1); g.translate(0, -0.5, 0); return g; })(),
};

// casquete del párpado: esfera unitaria desde el polo de arriba hasta el ángulo que corresponde a `cub` (0..1),
// con un poco de margen arriba siempre (cachea por valor redondeado)
const _caps = {};
function capParpado(cub) {
  const k = Math.round(cl(cub) * 40);
  return (_caps[k] ??= new THREE.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.max(0.05, Math.PI * (0.06 + 0.94 * (k / 40)))));
}

export function crearPersonaje(cfg) {
  // ojo: lo que no viene en cfg sale de DEFECTO (neutro), nunca de otro personaje
  const c = { ...DEFECTO, ...cfg };
  const raiz = new THREE.Group();
  const escala = new THREE.Group(); escala.scale.setScalar(c.alto ?? 1); raiz.add(escala);
  const M = {
    piel: mat(c.piel, 0.55), pielSombra: mat(new THREE.Color(c.piel).multiplyScalar(0.86).getHex(), 0.6),
    pelo: mat(c.pelo, 0.75), cejas: mat(c.cejasColor ?? 0x3a2f2a, 0.7), camisa: mat(c.camisa, 0.7),
    pantalon: mat(c.pantalon ?? 0x3a3f4a, 0.7), zapatos: mat(c.zapatos, 0.45),
    blanco: mat(0xffffff, 0.25), pupila: mat(c.ojosColor ?? 0x111722, 0.18), boca: mat(0x3a1b20, 0.6), lengua: mat(0xd8737a, 0.5),
    labio: mat(c.labios ?? 0x6b3a35, 0.5),
    mejilla: new THREE.MeshStandardMaterial({ color: c.mejillas ?? 0xe08a7a, roughness: 0.8, transparent: true, opacity: 0.55, depthWrite: false }),
  };
  const mesh = (g, m, x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); return o; };

  // ---- piernas (en la raíz: no se inclinan con el torso) ----
  const CADERA = 0.56;
  // hacen-envios (ronda 1): la pierna tiene rodilla (muslo + canilla). sentado = 1: muslo horizontal, rodilla a 90°
  const LM = (CADERA - 0.06) / 2;
  const piernas = [-1, 1].map((s) => {
    const piv = new THREE.Group(); piv.position.set(s * 0.1, CADERA, 0); escala.add(piv);
    const pm = c.pantalon ? M.pantalon : M.piel;
    piv.add(mesh(G.cil, pm, 0, 0, 0, 0.068, LM + 0.01, 0.068));
    const rod = new THREE.Group(); rod.position.y = -LM; piv.add(rod);
    rod.add(mesh(G.esferaLow, pm, 0, 0, 0, 0.068));
    rod.add(mesh(G.cil, pm, 0, 0, 0, 0.066, LM, 0.066));
    const pie = new THREE.Group(); pie.position.y = LM - CADERA; rod.add(pie);   // los pies cuelgan de la rodilla (de pie: en el piso)
    if (c.pantuflas) {
      // hacen-envios (11-11): pantuflas de felpa (más bajas, anchas y redondeadas que un zapato), con el borde de
      // crema alrededor de la boca y la suela navy. { color, borde, suela }
      const k = c.pantuflas;
      const pf = new THREE.Group(); pf.position.set(0, 0, 0.05); pie.add(pf);
      pf.add(mesh(rbox(0.17, 0.028, 0.3, 0.012), mat(k.suela ?? MARCA.navy, 0.6), 0, 0.014, 0));
      const cu = mesh(G.esfera, mat(k.color, 0.95), 0, 0.05, 0.02, 0.085, 0.05, 0.15); pf.add(cu);
      const bo = mesh(new THREE.TorusGeometry(0.06, 0.018, 8, 24), mat(k.borde ?? MARCA.cr, 0.9), 0, 0.085, -0.045); bo.rotation.x = Math.PI / 2; bo.scale.set(1.05, 1.25, 1); pf.add(bo);
      pf.add(mesh(G.esferaLow, mat(new THREE.Color(k.color).multiplyScalar(0.82).getHex(), 0.95), 0, 0.075, 0.1, 0.05, 0.022, 0.04));
    } else pie.add(mesh(rbox(0.15, 0.09, 0.25, 0.04), M.zapatos, 0, 0.045, 0.04));
    return { piv, rod, s };
  });

  // ---- cuerpo (pivote en la cadera) ----
  const cuerpo = new THREE.Group(); cuerpo.position.y = CADERA; escala.add(cuerpo);
  const P = c.panza ?? 1;
  // torso de torno: más ancho abajo (panza) y redondeado arriba (hombros)
  let perfil = [[0, -0.02], [0.2 * P, 0.0], [0.235 * P, 0.1], [0.235 * P, 0.22], [0.215, 0.36], [0.19, 0.44], [0.12, 0.5], [0, 0.515]].map(([r, y]) => new THREE.Vector2(r, y));
  // torsoSuave: perfil interpolado y más segmentos (en remeras lisas oscuras se veían escalones en los hombros)
  if (c.torsoSuave) { const cu = new THREE.SplineCurve(perfil.slice(1)); perfil = [perfil[0], ...cu.getPoints(40)]; }
  const torsoGeo = new THREE.LatheGeometry(perfil, c.torsoSuave ? 64 : 28);
  const torso = mesh(torsoGeo, M.camisa); torso.scale.z = 0.86; cuerpo.add(torso);
  const delantalMs = [];
  const _n0 = cuerpo.children.length;
  if (c.delantal) {
    // delantal: un panel curvo por delante, con tira al cuello y borde de color
    const dm = mat(c.delantal, 0.72);
    const rEn = (y) => { for (let i = 1; i < perfil.length; i++) { const a = perfil[i - 1], b = perfil[i]; if (y <= b.y) return lerp(a.x, b.x, cl((y - a.y) / Math.max(1e-6, b.y - a.y))); } return 0; };
    const PH = 1.0;
    const pts = []; for (let k = 0; k <= 16; k++) { const y = -0.02 + (k / 16) * 0.47; pts.push(new THREE.Vector2(rEn(Math.max(0.005, y)) * 1.035 + 0.006, y)); }
    const del = mesh(new THREE.LatheGeometry(pts, 24, -PH, 2 * PH), dm); del.scale.z = 0.86; del.material.side = THREE.DoubleSide; cuerpo.add(del);
    if (c.delantalBorde) {
      const bm = mat(c.delantalBorde, 0.55);
      const r0 = pts[0].x + 0.004, bp = []; for (let k = 0; k <= 20; k++) { const ph = -PH + (k / 20) * 2 * PH; bp.push(new THREE.Vector3(r0 * Math.sin(ph), -0.02, r0 * Math.cos(ph) * 0.86)); }
      cuerpo.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(bp), 24, 0.012, 6), bm));
      const zb = (rEn(0.12) * 1.035 + 0.012) * 0.86;
      const bolsillo = mesh(rbox(0.12, 0.07, 0.012, 0.006), bm, 0, 0.12, zb); cuerpo.add(bolsillo);
    }
  }
  for (let i = _n0; i < cuerpo.children.length; i++) delantalMs.push(cuerpo.children[i]);
  if (c.pollera) {
    const pol = mesh(new THREE.CylinderGeometry(0.21, 0.29, 0.3, 28), mat(c.pollera, 0.75), 0, -0.1, 0); pol.scale.z = 0.88; cuerpo.add(pol);
  }
  if (c.cuello) {
    const cu = mesh(new THREE.TorusGeometry(c.cuelloFino ? 0.085 : 0.1, c.cuelloFino ? 0.016 : 0.03, 8, 24), mat(c.cuello, 0.6), 0, c.cuelloFino ? 0.505 : 0.5, 0.01); cu.rotation.x = Math.PI / 2 - 0.15; cuerpo.add(cu);
    if (c.cuelloBotones) for (const b of [0.36, 0.26, 0.16]) cuerpo.add(mesh(G.esferaLow, mat(c.cuello, 0.4), 0, b, 0.2 * P + 0.012 - (b - 0.16) * 0.06, 0.018));
  }
  if (c.franja) {
    // franja de marca en el pecho (buzo): un aro que sigue el torso
    const fm = mat(c.franja, 0.5);
    for (const [y, r] of [[0.3, 0.226], [0.255, 0.231]]) { const f = mesh(new THREE.TorusGeometry(r * (y < 0.28 ? Math.max(1, P * 0.98) : 1), y < 0.28 ? 0.012 : 0.022, 8, 40), fm, 0, y, 0); f.rotation.x = Math.PI / 2; f.scale.set(1, 0.86, 1); cuerpo.add(f); }
  }
  // radio del torso (sin escalar en z) a la altura y, para pegar cosas al pecho
  const radioEn = (y) => { for (let i = 1; i < perfil.length; i++) { const a = perfil[i - 1], b = perfil[i]; if (y <= b.y) return lerp(a.x, b.x, cl((y - a.y) / Math.max(1e-6, b.y - a.y))); } return 0; };
  if (c.corbata) {
    // corbata floja: nudo bajo y un poco torcido, la pala cae sobre la panza
    const cm = mat(c.corbata, 0.5);
    const nudo = mesh(rbox(0.055, 0.045, 0.03, 0.012), cm, 0.012, 0.425, radioEn(0.425) * 0.86 + 0.012); nudo.rotation.set(-0.35, 0, 0.18); cuerpo.add(nudo);
    const pts = [0.4, 0.33, 0.26, 0.19, 0.14].map((y, i) => new THREE.Vector3(0.015 + i * 0.008, y, radioEn(y) * 0.86 + 0.012));
    const pala = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.026, 6), cm); pala.scale.set(1.25, 1, 0.45); pala.position.z = pts[2].z * 0.55; cuerpo.add(pala);
  }
  // campera: un grupo separable (se saca) que engorda el torso, alarga y engrosa las mangas y tapa el delantal
  let campera = null, camperaPuesta = false, rbK = 1;
  const M2 = {};
  if (c.campera) {
    const k = c.campera; campera = new THREE.Group(); cuerpo.add(campera);
    M2.campera = mat(k.color, 0.75); M2.solapa = mat(new THREE.Color(k.color).multiplyScalar(0.82).getHex(), 0.7); M2.cuello = mat(k.cuello ?? k.color, 0.6); M2.cierre = mat(k.cierre ?? k.cuello ?? k.color, 0.5);
    const pc = perfil.filter((v) => v.y > -0.01 && v.y < 0.47).map((v) => new THREE.Vector2(v.x * 1.09 + 0.006, v.y));
    pc.unshift(new THREE.Vector2(pc[0].x, -0.03)); pc.push(new THREE.Vector2(0.15, 0.47));
    const gap = k.abierta ? 0.42 : 0;
    const geo = new THREE.LatheGeometry(pc, 32, gap, Math.PI * 2 - 2 * gap);
    const sh = mesh(geo, M2.campera); sh.scale.z = 0.86; sh.material.side = THREE.DoubleSide; campera.add(sh);
    // cuello alzado
    const cu = mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.08, 24, 1, true, gap * 0.8, Math.PI * 2 - 1.6 * gap), M2.cuello, 0, 0.5, -0.005); cu.scale.z = 0.88; cu.material.side = THREE.DoubleSide; campera.add(cu);
    // ruedo
    const ru = mesh(new THREE.TorusGeometry(pc[1].x, 0.018, 6, 32, Math.PI * 2 - 2 * gap), M2.cuello, 0, -0.02, 0); ru.rotation.set(Math.PI / 2, 0, Math.PI / 2 + gap); ru.scale.y = 0.86; campera.add(ru);
    if (k.abierta) {
      // solapas abiertas: dos bordes del color del cuello a cada lado de la abertura
      for (const s of [-1, 1]) {
        const pts = [0.46, 0.36, 0.24, 0.12, 0.0].map((y) => { const r = radioEn(Math.max(0.0, y)) * 1.09 + 0.012; return new THREE.Vector3(s * Math.sin(gap) * r, y, Math.cos(gap) * r * 0.86); });
        campera.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.017, 6), M2.solapa)); // solapas del tono de la campera (con la corbata se leían como un "ii")
      }
    } else {
      // cierre al medio, del color de acento
      const pts = [0.46, 0.38, 0.28, 0.16, 0.04, -0.02].map((y) => new THREE.Vector3(0, y, (radioEn(Math.max(0, y)) * 1.09 + 0.012) * 0.86 + 0.004));
      campera.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, 0.012, 6), M2.cierre));
      const tir = mesh(rbox(0.025, 0.05, 0.012, 0.005), M2.cierre, 0, 0.4, pts[1].z + 0.01); campera.add(tir);
    }
    campera.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  }
  // chaleco (Héctor): una cáscara sin mangas, abierta adelante, de lana (un poco más ancha que el torso), con el ruedo,
  // las sisas marcadas y los botones de un lado. No toca las mangas (la camisa se sigue viendo en los brazos).
  if (c.chaleco && c.chaleco.limpio) {
    // (parrilla-la-cuenta r1) chaleco sin costuras: una sola superficie suave separada de la camisa, con escote en V que se abre hacia
    // arriba y un ribete que sigue el borde. El de abajo, con pocas caras, se hundía en el torso (bordes en zigzag y astillas).
    const k = c.chaleco, mc = mat(k.color, 0.8, { side: THREE.DoubleSide }), mb = mat(k.botones ?? MARCA.navy3, 0.45), mo = mat(new THREE.Color(k.color).multiplyScalar(1.35).getHex(), 0.8);
    const cv = new THREE.SplineCurve(perfil.slice(1)).getPoints(80), rad = (y) => { for (let i = 1; i < cv.length; i++) if (cv[i].y >= y) { const a = cv[i - 1], b = cv[i], u = cl((y - a.y) / Math.max(1e-6, b.y - a.y)); return a.x + (b.x - a.x) * u; } return cv[cv.length - 1].x; };
    const Y0 = -0.035, Y1 = 0.5, R_ = (y) => Math.max(rad(Math.max(0.004, y)), y < 0.24 ? rad(0.1) * 0.985 : 0) + 0.022, gapY = (y) => 0.1 + 0.36 * Math.pow(cl((y - 0.15) / 0.33), 1.1)   /* (no-quedo r1) los tirantes suben hasta el cuello */, pt = (y, phi) => new THREE.Vector3(Math.sin(phi) * R_(y), y, Math.cos(phi) * R_(y) * 0.88);
    const NU = 96, NV = 40, ps = [], ix = []; for (let v = 0; v <= NV; v++) { const y = lerp(Y0, Y1, v / NV), g0 = gapY(y); for (let u = 0; u <= NU; u++) { const q = pt(y, g0 + (u / NU) * (Math.PI * 2 - 2 * g0)); ps.push(q.x, q.y, q.z); } }
    for (let v = 0; v < NV; v++) for (let u = 0; u < NU; u++) { const a = v * (NU + 1) + u; ix.push(a, a + 1, a + NU + 1, a + 1, a + NU + 2, a + NU + 1); }
    const gg = new THREE.BufferGeometry(); gg.setAttribute("position", new THREE.Float32BufferAttribute(ps, 3)); gg.setIndex(ix); gg.computeVertexNormals(); const sh = mesh(gg, mc); sh.castShadow = false; cuerpo.add(sh);
    for (const s of [-1, 1]) { const L = []; for (let v = 0; v <= 14; v++) { const y = lerp(Y0, Y1, v / 14); L.push(pt(y, s * gapY(y))); } cuerpo.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(L), 40, 0.007, 8), mo)); }
    for (const y of [0.13, 0.055, -0.01]) { const q = pt(y, 0.17); cuerpo.add(mesh(G.esferaLow, mb, q.x, q.y, q.z + 0.004, 0.015, 0.015, 0.009)); }
  } else if (c.chaleco) {
    const k = c.chaleco, mc = mat(k.color, 0.85), mb = mat(k.botones ?? MARCA.navy3, 0.45), mo = mat(new THREE.Color(k.color).multiplyScalar(0.8).getHex(), 0.85);
    const pc = perfil.filter((v) => v.y > -0.01 && v.y < 0.45).map((v) => new THREE.Vector2(v.x * 1.07 + 0.008, v.y));
    pc.unshift(new THREE.Vector2(pc[0].x, -0.04)); pc.push(new THREE.Vector2(0.16, 0.46));
    const gap = 0.34;
    const sh = mesh(new THREE.LatheGeometry(pc, 36, gap, Math.PI * 2 - 2 * gap), mc); sh.scale.z = 0.86; sh.material.side = THREE.DoubleSide; cuerpo.add(sh);
    // ruedo de punto
    const ru = mesh(new THREE.TorusGeometry(pc[1].x, 0.016, 6, 36, Math.PI * 2 - 2 * gap), mo, 0, -0.03, 0); ru.rotation.set(Math.PI / 2, 0, Math.PI / 2 + gap); ru.scale.y = 0.86; cuerpo.add(ru);
    // bordes delanteros (tapeta) y botones del lado izquierdo del personaje
    for (const s of [-1, 1]) {
      const pts = [0.44, 0.36, 0.24, 0.12, -0.02].map((y) => { const r = radioEn(Math.max(0.0, y)) * 1.07 + 0.014; return new THREE.Vector3(s * Math.sin(gap) * r, y, Math.cos(gap) * r * 0.86); });
      cuerpo.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.014, 6), mo));
      if (s > 0) for (const y of [0.3, 0.19, 0.08]) { const r = radioEn(y) * 1.07 + 0.024; cuerpo.add(mesh(G.esferaLow, mb, Math.sin(gap) * r + 0.012, y, Math.cos(gap) * r * 0.86 + 0.004, 0.017, 0.017, 0.01)); }
    }
    // sisas: aro alrededor de cada hombro
    for (const s of [-1, 1]) { const a = mesh(new THREE.TorusGeometry(0.075, 0.016, 6, 20), mo, s * 0.205, 0.4, 0); a.rotation.y = Math.PI / 2; cuerpo.add(a); }
  }
  const CA = c.cuelloAlto || 0;
  // cuelloAlto: la cabeza sube y se ve un cuello de verdad (sin el aro de la camisa haciendo de pedestal)
  const cuello = CA ? mesh(G.cil, M.piel, 0, 0.54 + CA + 0.1, 0, 0.056, 0.17 + CA, 0.05) : mesh(G.cil, M.piel, 0, 0.58, 0, 0.065, 0.1, 0.065); cuerpo.add(cuello);   // (pilates-cuota r2) el cuello entra en la cabeza: no queda la tapa del cilindro ni una franja de fondo bajo la barbilla

  // ---- cabeza (pivote en el cuello) ----
  const R = 0.3;
  const cabeza = new THREE.Group(); cabeza.position.set(0, 0.54 + CA, 0); cuerpo.add(cabeza);
  if (c.caraLarga && c.caraLarga !== 1) cabeza.scale.set(1 / Math.sqrt(c.caraLarga), c.caraLarga, 1); // cara más alargada (mandíbula marcada)
  const CC = R * 0.92; // centro del cráneo sobre el pivote
  const craneo = mesh(G.esfera, M.piel, 0, CC, 0, R, R * 0.97, R * 0.95); cabeza.add(craneo);
  // punto sobre la superficie: az (rad, + a la izquierda del personaje = +x), el (rad, + arriba)
  const sup = (az, el, k = 1) => new THREE.Vector3(R * k * Math.sin(az) * Math.cos(el), CC + R * 0.97 * k * Math.sin(el), R * 0.95 * k * Math.cos(az) * Math.cos(el));
  const mirarAfuera = (o, az, el) => { const n = sup(az, el, 2); o.lookAt(n.x, n.y, n.z); };
  const sobre = (o, az, el, k = 1) => { const p = sup(az, el, k); o.position.copy(p); mirarAfuera(o, az, el); return o; };

  // orejas, nariz, mejillas
  for (const s of [-1, 1]) { const o = mesh(G.esferaLow, M.piel, 0, 0, 0, 0.05, 0.075, 0.035); sobre(o, s * 1.5, -0.05, 0.98); cabeza.add(o); }
  const nariz = mesh(G.esfera, M.pielSombra, 0, 0, 0, c.nariz ?? 0.06, (c.nariz ?? 0.06) * 0.9, (c.nariz ?? 0.06) * 0.85); sobre(nariz, 0, -0.1, 1.0); cabeza.add(nariz);
  const mejillas = [-1, 1].map((s) => { const m = mesh(G.esferaLow, M.mejilla, 0, 0, 0, 0.065, 0.045, 0.012); sobre(m, s * (c.mejillasBajas ? 0.62 : 0.55), (c.barba ? -0.18 : -0.24) - (c.mejillasBajas ? 0.07 : 0), 1.0); cabeza.add(m); return m; });   // mejillasBajas (pilates-cuota r2): el rubor no pisa el blanco de los ojos

  if (c.ojeras) for (const s of [-1, 1]) { const m = mesh(G.esferaLow, new THREE.MeshStandardMaterial({ color: c.ojeras, roughness: 0.8, transparent: true, opacity: 0.5, depthWrite: false }), 0, 0, 0, 0.06, 0.02, 0.01); sobre(m, s * 0.34, -0.1, 0.99); cabeza.add(m); }
  // ojos: blanco + pupila + brillo, con párpado superior que rota (abre/cierra) y se inclina (humor)
  const ojos = [-1, 1].map((s) => {
    const g = new THREE.Group(); sobre(g, s * 0.34, 0.06, 0.9); g.scale.setScalar(c.ojoEscala ?? 1); cabeza.add(g);
    const blanco = mesh(G.esfera, M.blanco, 0, 0, 0, 0.068, 0.076, 0.05); g.add(blanco);
    const pup = new THREE.Group(); g.add(pup);
    pup.add(mesh(G.esfera, M.pupila, 0, 0, 0.034, 0.036, 0.042, 0.022));
    const brillo = mesh(G.esferaLow, M.blanco, 0.012, 0.016, 0.052, 0.011); pup.add(brillo);
    const lidPivote = new THREE.Group(); g.add(lidPivote);
    // que-en-paz-descanse (09-11): el párpado es un casquete que baja desde arriba (cubre todo el globo de arriba hasta
    // el borde, adelante y atrás): a media asta no asoma el blanco por arriba ni recorta la pupila (antes era una media
    // esfera que rotaba y a medio camino dejaba ver el globo encima del párpado)
    const lid = new THREE.Mesh(capParpado(0.5), M.piel); lid.scale.set(0.079, 0.087, 0.068); lidPivote.add(lid);
    const lidLow = new THREE.Group(); g.add(lidLow);
    const lidLowM = mesh(G.parpado, M.piel, 0, 0, 0, 0.0745, 0.0825, 0.0565); lidLowM.rotation.z = Math.PI; lidLow.add(lidLowM);
    if (c.pestanas) {
      // pestañas: tres trazos finos en el borde de arriba, hacia afuera (se mueven con el párpado)
      const pm = mat(c.pestanas, 0.5), abajo = new THREE.Vector3(0, -1, 0);
      for (const [a, L] of [[1.0, 0.014], [1.22, 0.018], [1.44, 0.015]]) {
        const d = new THREE.Vector3(s * Math.sin(a), Math.cos(a), 0.3).normalize();
        const m = mesh(G.cil, pm, s * Math.sin(a) * 0.066, Math.cos(a) * 0.074, 0.026, 0.005, L, 0.005);
        m.quaternion.setFromUnitVectors(abajo, d); g.add(m);
      }
      // delineado arriba
      const del = mesh(new THREE.TorusGeometry(0.073, 0.008, 6, 24, Math.PI * 0.75), pm, 0, 0.004, 0.02); del.rotation.z = Math.PI * 0.125; g.add(del);
    }
    // ojo cerrado (parpadeo, guiño, sorbo): el ojo se esconde y queda una línea curva oscura, como en el dibujo animado
    // (las-siete-y-cincuenta-y-nueve, ronda 1: el párpado cerrado se veía como una bola de piel)
    const ARC = Math.PI * 0.62;
    const cerrado = mesh(new THREE.TorusGeometry(0.056, 0.0105, 6, 18, ARC), mat(c.pestanas ?? 0x2a1d1a, 0.6), 0, 0.03, 0.035); // el arco (la mitad de abajo del aro) queda centrado en el ojo
    cerrado.rotation.z = -Math.PI / 2 - ARC / 2; cerrado.scale.set(1, 0.75, 1); cerrado.visible = false; g.add(cerrado);
    return { g, blanco, pup, lidPivote, lid, lidLow, s, cerrado, brillo, pupila: pup.children[0] };
  });
  // cejas
  const cejas = [-1, 1].map((s) => {
    const piv = new THREE.Group(); sobre(piv, s * 0.34, 0.33, 1.0); cabeza.add(piv);
    const b = c.cejaFina ? mesh(rbox(0.115, 0.022, 0.022, 0.01), M.cejas) : c.cejaGruesa ? mesh(rbox(0.14, 0.044, 0.034, 0.016), M.cejas) : mesh(rbox(0.13, 0.034, 0.03, 0.014), M.cejas); piv.add(b);
    return { piv, b, s, base: piv.position.clone() };
  });
  // boca: curva de tubo (se rehace si cambia) + interior oscuro cuando se abre
  const bocaG = new THREE.Group(); sobre(bocaG, 0, -0.32, 0.985); cabeza.add(bocaG);   // (veterinaria r3) un poco más arriba: de 3/4 no cae fuera de la mandíbula
  const bocaLinea = new THREE.Mesh(new THREE.BufferGeometry(), c.labios ? M.labio : M.boca); bocaG.add(bocaLinea); bocaLinea.scale.z = 0.55;
  const bocaAbierta = mesh(G.esfera, M.boca, 0, 0, 0.0, 0.07, 0.04, 0.02); bocaG.add(bocaAbierta);
  const lengua = mesh(G.esferaLow, M.lengua, 0, -0.012, 0.008, 0.04, 0.016, 0.014); bocaG.add(lengua);
  let bocaClave = "";
  function ponerBoca(sonrisa, abierta, ancho) {
    const w = 0.075 * ancho, k = sonrisa * 0.045 * (c.labiosPegados ? Math.max(0, 1 - 2.6 * cl(abierta)) : 1);   // (veterinaria r2) con labios, al hablar la sonrisa se aplana del todo: no queda una segunda boca arriba // con labios: al abrir, el labio se aplana sobre la boca (no queda una sonrisa flotando)
    const kB = c.barbaBigote ? Math.min(k, 0.013) : k;   // (no-quedo r1) con bigote las puntas de la sonrisa no asoman arriba
    const clave = `${Math.round(sonrisa * 40)}|${Math.round(abierta * 30)}|${Math.round(ancho * 30)}`;
    if (clave !== bocaClave && c.labioContorno && cl(abierta) > 0.04) {
      // (dist-un-paquete r1) al hablar, el labio rodea la boca (un aro que sigue la abertura y la esfera de la cara): sin barra recta
      bocaClave = clave; const ab = cl(abierta), A = w * 0.86, B = 0.01 + ab * 0.05, yc = -ab * 0.026, ks = sonrisa * 0.022, pts = [];
      for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2, x = Math.cos(a) * A, y = yc + Math.sin(a) * B + ks * (x / A) * (x / A); pts.push(new THREE.Vector3(x, y, 0.005 - (x * x) / (2 * 0.29))); }
      bocaLinea.geometry.dispose(); bocaLinea.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 40, c.labios ? 0.0105 : 0.006, 6, true);
    } else if (clave !== bocaClave) {
      bocaClave = clave;
      const yAb = -abierta * 0.045;
      // (veterinaria r3) la curva sigue la esfera de la cabeza (los extremos se hunden x²/2R): de perfil ya no sale del
      // contorno como una lengüeta; el tubo va aplastado contra la cara (scale.z)
      const q = new THREE.QuadraticBezierCurve3(new THREE.Vector3(-w, kB + yAb * 0.3, 0), new THREE.Vector3(0, -k + yAb * 0.2, 0), new THREE.Vector3(w, kB + yAb * 0.3, 0));
      const pts = q.getPoints(16).map((v) => new THREE.Vector3(v.x, v.y, 0.006 - (v.x * v.x) / (2 * 0.29)));
      bocaLinea.geometry.dispose();
      bocaLinea.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, c.labios ? 0.013 : 0.011, 6, false);
    }
    const ab = cl(abierta);
    bocaAbierta.visible = lengua.visible = ab > 0.04; if (ancho < 0.5) lengua.visible = false;   // (no-quedo r2) la boca chica en "o", sin lengua
    bocaAbierta.scale.set(w * 0.85, 0.008 + ab * 0.05, 0.012);
    bocaAbierta.position.y = c.labiosPegados ? (-ab * 0.045 * 0.25 - 0.004) - (0.008 + ab * 0.05) * 0.75 : -ab * 0.028 - sonrisa * 0.008;
    if (c.labioContorno && ab > 0.04) { bocaAbierta.scale.set(w * 0.84, 0.01 + ab * 0.05, 0.01); bocaAbierta.position.y = -ab * 0.026 + sonrisa * 0.006; }
    lengua.position.y = bocaAbierta.position.y - ab * 0.022;
    lengua.scale.set(w * 0.5, 0.012 + ab * 0.01, 0.014);
  }

  // pelo
  if (c.peinado === "texturado") {
    // varón: corto con textura, un poco despeinado arriba, mechones cortos hacia adelante y costados más cortos
    const TX = c.texturaAlto ?? 1;
    const mecha = (az, el, sx, sy, sz, k = 1.0, rz = 0, rx = 0) => { const m = mesh(G.esfera, M.pelo, 0, 0, 0, sx, sy, sz); sobre(m, az, el, k); m.rotation.z += rz; m.rotation.x += rx; cabeza.add(m); return m; };
    { const cap = mesh(new THREE.SphereGeometry(1, 40, 18, 0, Math.PI * 2, 0, Math.PI * 0.4), M.pelo, 0, CC + 0.004, -0.01, R * 1.03, R * 1.03, R * 1.035); cap.rotation.x = -0.22; cabeza.add(cap); }
    // costados rebajados y patillas
    for (const sg of [-1, 1]) { mecha(sg * 1.5, 0.48, 0.1, 0.075, 0.016, 1.0, 0); mecha(sg * 1.34, 0.2, 0.024, 0.065, 0.014, 1.0, sg * 0.05); }
    // arriba: mechones cortos desordenados (semilla fija), apuntando hacia adelante
    let sd = 7; const az0 = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 26; i++) {
      const az = (az0() - 0.5) * 1.9, el = 0.78 + az0() * 0.5;
      mecha(az, el, 0.05 + az0() * 0.025, 0.028 + az0() * 0.015, 0.028 * TX + az0() * 0.02 * TX, 1.015 + 0.015 * TX, (az0() - 0.5) * 0.8, 0.5 + az0() * 0.3);
    }
    // flequillo: puntas cortas que caen hacia la frente
    for (const [az, el, rz] of [[-0.5, 0.66, 0.4], [-0.25, 0.7, 0.15], [0.02, 0.71, -0.05], [0.28, 0.7, -0.2], [0.52, 0.65, -0.4]]) mecha(az, el, 0.06, 0.04, 0.024, 1.025, rz, 0.55);
  } else if (c.peinado === "pelado") {
    const corona = mesh(new THREE.SphereGeometry(1, 32, 16, Math.PI * 0.93, Math.PI * 1.14, Math.PI * 0.34, Math.PI * 0.3), M.pelo, 0, CC, 0, R * 1.035, R * 1.0, R * 0.985);
    cabeza.add(corona);
    // cfg.mechones (de lo-mismo-que-la-otra-vez): en vez de la cáscara (que en planos medios se veía como un arco de
    // alambre despegado sobre la oreja), una herradura de pelo con volumen alrededor de la nuca
    if (c.mechones) {
      corona.visible = false;
      const pelo = mat(c.pelo, 0.8);
      const herr = new THREE.Group(); herr.position.set(0, CC - 0.015, -0.005); herr.rotation.y = -0.12; herr.scale.set(1, 1.3, 0.95); cabeza.add(herr);
      const arco = Math.PI + 0.24, rr = R * 0.975, tubo = 0.032;
      const anillo = mesh(new THREE.TorusGeometry(rr, tubo, 12, 48, arco), pelo); anillo.rotation.x = -Math.PI / 2; herr.add(anillo);
      for (const th of [0, arco]) { const pt = mesh(G.esfera, pelo, rr * Math.cos(th), 0, -rr * Math.sin(th), tubo); herr.add(pt); }
    }
    craneo.material = M.piel.clone(); craneo.material.roughness = 0.38; // brillo de pelado
  } else if (c.peinado === "rulos") {
    let s = 11;
    const az = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    const rulo = new THREE.IcosahedronGeometry(1, 1);
    for (let i = 0; i < 52; i++) {
      const a = az() * Math.PI * 2, e = 0.1 + Math.pow(az(), 0.75) * 1.3;
      if (Math.cos(a) > 0.1 && e > 0.55) continue; // la cara libre
      const r = 0.062 + az() * 0.028;
      const p = new THREE.Vector3(Math.sin(a) * Math.sin(e), Math.cos(e), Math.cos(a) * Math.sin(e)).multiplyScalar(R * 1.02);
      const m = mesh(rulo, M.pelo, p.x, CC + p.y * 1.05 + 0.03, p.z - 0.01, r);
      cabeza.add(m);
    }
    // flequillo
    for (let i = -3; i <= 3; i++) { const m = mesh(rulo, M.pelo, 0, 0, 0, 0.058); sobre(m, i * 0.17, 0.7 + Math.abs(i) * 0.05, 1.02); cabeza.add(m); }
  } else if (c.peinado === "costados") {
    // costados y nuca cortos (debajo de una boina): mechones redondeados y opacos que siguen el cráneo, sin bordes
    // rectos (me-haces-precio, ronda 2: la banda de casquete se leía como un bloque semitransparente de nuca)
    const pm = mat(c.pelo, 0.9);
    // (ronda 2 de arte: arrancan detrás de la oreja, no en la mejilla: de perfil tapaban media cara como una nube; más
    // chicos y más chatos, pegados al cráneo: de espaldas se leen como pelo corto y no como una masa)
    for (const el of [0.28, 0.1]) {
      const n = el > 0.2 ? 15 : 13;
      const a0 = el > 0.2 ? 1.5 : 1.62;
      for (let i = 0; i < n; i++) {
        const az = a0 + (i / (n - 1)) * (Math.PI * 2 - 2 * a0);       // de detrás de una oreja a la otra por la nuca
        const m = mesh(G.esfera, pm, 0, 0, 0, 0.068, el > 0.2 ? 0.062 : 0.058, 0.032); sobre(m, az, el, 0.99); cabeza.add(m);
      }
    }
    for (const sg of [-1, 1]) { const p = mesh(G.esfera, pm, 0, 0, 0, 0.03, 0.065, 0.026); sobre(p, sg * 1.28, 0.1, 0.99); cabeza.add(p); }
  } else if (c.peinado === "corto" && c.cortoMechas) {
    // (pilates-cuota r1) corto con textura: casquete inclinado hacia atrás (la frente libre) y mechones redondos en la línea
    // del pelo, sin el bloque de flequillo que se leía como casco con gorro
    const cap = mesh(new THREE.SphereGeometry(1, 36, 16, 0, Math.PI * 2, 0, Math.PI * 0.44), M.pelo, 0, CC + 0.01, -0.012, R * 1.045, R * 1.03, R * 1.03); cap.rotation.x = -0.32; cabeza.add(cap);
    for (const [az, el, sx] of [[-0.75, 0.5, 0.075], [-0.38, 0.6, 0.085], [0.0, 0.64, 0.09], [0.38, 0.6, 0.085], [0.75, 0.5, 0.075], [-1.15, 0.35, 0.06], [1.15, 0.35, 0.06]]) { const m = mesh(G.esfera, M.pelo, 0, 0, 0, sx, 0.05, 0.06); sobre(m, az, el, 1.02); cabeza.add(m); }
  } else if (c.peinado === "corto") {
    cabeza.add(mesh(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.42), M.pelo, 0, CC + 0.01, -0.01, R * 1.05, R * 1.02, R * 1.02));
    const flequillo = mesh(rbox(0.36, 0.08, 0.12, 0.035), M.pelo); sobre(flequillo, 0, 0.72, 1.0); flequillo.rotation.x -= 0.4; cabeza.add(flequillo);
  } else if (c.peinado === "coleta") {
    // casquete con raya al costado, flequillo de lado y coleta alta que cae atrás
    cabeza.add(mesh(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.44), M.pelo, 0, CC + 0.008, -0.012, R * 1.05, R * 1.03, R * 1.03));
    const fl = mesh(G.esfera, M.pelo, 0, 0, 0, 0.17, 0.06, 0.07); sobre(fl, 0.22, 0.66, 1.0); fl.rotation.z += 0.35; cabeza.add(fl);
    for (const s of [-1, 1]) { const m = mesh(G.esfera, M.pelo, 0, 0, 0, 0.045, 0.13, 0.05); sobre(m, s * 1.25, 0.25, 0.99); cabeza.add(m); }
    const nudo = mesh(G.esferaLow, mat(MARCA.g, 0.5), 0, CC + R * 0.62, -R * 0.78, 0.045); cabeza.add(nudo);
    const coleta = new THREE.Group(); coleta.position.set(0, CC + R * 0.62, -R * 0.84); coleta.rotation.x = 0.5; cabeza.add(coleta);
    coleta.add(mesh(G.esfera, M.pelo, 0, -0.12, -0.03, 0.075, 0.16, 0.07));
    coleta.add(mesh(G.esfera, M.pelo, 0, -0.26, -0.02, 0.055, 0.1, 0.05));
  } else if (c.peinado === "coletaAlta" || c.peinado === "coletaLado" || c.peinado === "mediaCola") {
    // base con volumen: casquete un poco más grande que el cráneo + mechas sueltas atrás y a los costados
    const mecha = (az, el, sx, sy, sz, k = 1.0, rz = 0) => { const m = mesh(G.esfera, M.pelo, 0, 0, 0, sx, sy, sz); sobre(m, az, el, k); m.rotation.z += rz; cabeza.add(m); return m; };
    { const cap = mesh(new THREE.SphereGeometry(1, 40, 18, 0, Math.PI * 2, 0, Math.PI * 0.46), M.pelo, 0, CC + 0.01, -0.02, R * 1.08, R * 1.07, R * 1.08); cap.rotation.x = -0.32; cabeza.add(cap); }
    for (const [az, el, sx, sy] of [[Math.PI, 0.05, 0.2, 0.17], [2.45, 0.08, 0.16, 0.16], [-2.45, 0.08, 0.16, 0.16], [1.95, 0.12, 0.13, 0.15], [-1.95, 0.12, 0.13, 0.15]]) mecha(az, el, sx, sy, 0.1, 0.98);
    // mechones a los costados de la cara (caen delante de la oreja hasta la mandíbula)
    for (const sg of [-1, 1]) { mecha(sg * 1.2, 0.02, 0.034, 0.16, 0.04, 1.02, sg * 0.18); mecha(sg * 1.32, -0.12, 0.03, 0.12, 0.035, 1.0, sg * 0.1); }
    const tie = mat(MARCA.g, 0.45);
    if (c.sinFlequillo) {
      // (estetica-turnos r2) sin flequillo: dos mechas altas que no tapan los ojos de 3/4
      for (const sg of [-1, 1]) mecha(sg * 0.35, 0.82, 0.16, 0.06, 0.07, 1.04, -sg * 0.4);
    } else if (c.peinado !== "mediaCola") {
      // flequillo de costado: tres mechas que barren la frente
      for (const [az, el, sx, sy, rz] of [[-0.62, 0.48, 0.12, 0.05, 0.75], [-0.35, 0.58, 0.16, 0.06, 0.45], [-0.05, 0.64, 0.16, 0.06, 0.32], [0.28, 0.62, 0.14, 0.055, 0.3], [0.58, 0.52, 0.11, 0.05, 0.55], [0.85, 0.38, 0.07, 0.045, 0.9]]) mecha(az, el + (c.flequilloAlto || 0), sx, sy, 0.07, 1.04, rz);   // flequilloAlto (estetica-turnos): el flequillo más arriba, sin tapar el ojo
    } else {
      // flequillo cortina, abierto al medio
      for (const sg of [-1, 1]) { mecha(sg * 0.28, 0.6, 0.15, 0.065, 0.08, 1.04, -sg * 0.5); mecha(sg * 0.62, 0.45, 0.1, 0.06, 0.07, 1.04, -sg * 0.8); }
    }
    if (c.peinado === "coletaAlta") {
      // coleta alta: nace arriba atrás, se ve por encima y al costado de la cabeza
      const co = new THREE.Group(); co.position.set(0, CC + R * 0.62, -R * 0.62); co.rotation.set(0.25, 0, 0.32); cabeza.add(co);
      co.add(mesh(new THREE.TorusGeometry(0.05, 0.018, 8, 18), tie, 0, 0, -0.04).rotateX(Math.PI / 2 - 0.4));
      for (const [y, z, sx, sy, sz] of [[0.03, -0.12, 0.11, 0.1, 0.12], [-0.12, -0.2, 0.09, 0.14, 0.085], [-0.28, -0.2, 0.075, 0.13, 0.07], [-0.41, -0.15, 0.05, 0.09, 0.05]]) co.add(mesh(G.esfera, M.pelo, 0, y, z, sx, sy, sz));
    } else if (c.peinado === "coletaLado") {
      // coleta baja al costado, cae por delante del hombro izquierdo: se ve de frente
      const co = new THREE.Group(); co.position.set(R * 0.82, CC - 0.13, -R * 0.35); cabeza.add(co);
      co.add(mesh(new THREE.TorusGeometry(0.045, 0.017, 8, 18), tie, 0, 0, 0).rotateZ(0.3));
      for (const [x, y, z, sx, sy, sz] of [[0.03, -0.06, 0.04, 0.075, 0.1, 0.075], [0.06, -0.19, 0.12, 0.08, 0.13, 0.075], [0.05, -0.33, 0.17, 0.065, 0.12, 0.06], [0.03, -0.44, 0.18, 0.045, 0.08, 0.045]]) co.add(mesh(G.esfera, M.pelo, x, y, z, sx, sy, sz));
    } else {
      // media cola: pelo suelto hasta los hombros + rodetito arriba atrás
      for (const [az, el, sx, sy] of [[Math.PI, -0.45, 0.22, 0.2], [2.4, -0.4, 0.17, 0.2], [-2.4, -0.4, 0.17, 0.2], [1.75, -0.35, 0.1, 0.2], [-1.75, -0.35, 0.1, 0.2]]) mecha(az, el, sx, sy, 0.11, 1.0);
      cabeza.add(mesh(G.esfera, M.pelo, 0, CC + R * 0.85, -R * 0.55, 0.085));
      cabeza.add(mesh(new THREE.TorusGeometry(0.05, 0.016, 8, 18), tie, 0, CC + R * 0.78, -R * 0.5).rotateX(-0.6));
    }
  } else if (c.peinado === "cortoCano") {
    // (parrilla-no-vuelve r2) Raúl: pelo corto entrecano pegado al cráneo, la frente despejada (sin flequillo ni visera),
    // las sienes y la nuca más canosas
    const cap = mesh(new THREE.SphereGeometry(1, 40, 18, 0, Math.PI * 2, 0, Math.PI * 0.4), M.pelo, 0, CC + 0.004, -0.012, R * 1.03, R * 1.015, R * 1.03); cap.rotation.x = -0.32; cabeza.add(cap);
    const cano = mat(c.peloSienes ?? 0xa39d94, 0.8);
    const nuca = mesh(new THREE.SphereGeometry(1, 32, 12, Math.PI + 0.35, Math.PI - 0.7, Math.PI * 0.3, Math.PI * 0.16), cano, 0, CC, -0.005, R * 1.02, R * 0.99, R * 1.0); cabeza.add(nuca);
    // (parrilla-abren-el-24 r2) volumen: el casquete liso se leía como gorro. Mechones mate del mismo gris (sin manchas
    // canosas arriba), que sobresalen del casquete y cortan su borde: la línea del pelo irregular, la coronilla con
    // textura y la silueta de arriba quebrada
    cap.material = mat(c.pelo, 0.95);
    const pm = cap.material, pm2 = mat(new THREE.Color(c.pelo).multiplyScalar(0.88).getHex(), 0.95), pc = mat(c.peloSienes ?? 0xa39d94, 0.95);
    let sd = 23; const rn = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
    const tufo = (az, el, sx, sy, sz, k, m, rz = 0) => { const t = mesh(G.esfera, m, 0, 0, 0, sx, sy, sz); sobre(t, az, el, k); t.rotation.z += rz; cabeza.add(t); return t; };
    for (let i = 0; i <= 20; i++) {
      const az = -1.45 + (i / 20) * 2.9, el = 0.5 + 0.2 * Math.cos(az * 0.9) + (rn() - 0.5) * 0.06;
      tufo(az, el, 0.05 + rn() * 0.02, 0.035 + rn() * 0.015, 0.024, 1.02, Math.abs(az) > 1.1 ? pc : (i % 2 ? pm : pm2), (rn() - 0.5) * 0.9);
    }
    for (let i = 0; i < 40; i++) { const az = (rn() - 0.5) * Math.PI * 2, el = 0.75 + rn() * 0.8; tufo(az, el, 0.06 + rn() * 0.025, 0.045 + rn() * 0.02, 0.026, 1.035, i % 3 ? pm : pm2, rn() * 3); }
    for (let i = 0; i < 16; i++) { const az = 1.5 + (i / 15) * (Math.PI * 2 - 3.0), el = 0.22 + (rn() - 0.5) * 0.08; tufo(az, el, 0.05, 0.04, 0.022, 1.005, pc, (rn() - 0.5)); }
  } else if (c.peinado === "melena") {
    // estetica-turnos (ronda 2): melena con caída hasta los hombros. Casquete liso arriba con raya al costado, una cortina
    // que cae por detrás y a los costados (abierta adelante, sin tapar la cara) y que se abre hacia abajo en las puntas,
    // y un flequillo de costado. De espaldas tiene silueta (cae y se abre), no es una bola.
    const pm = M.pelo, pm2 = mat(new THREE.Color(c.pelo).multiplyScalar(1.18).getHex(), 0.7);
    { const cap = mesh(new THREE.SphereGeometry(1, 48, 20, 0, Math.PI * 2, 0, Math.PI * 0.5), pm, 0, CC + 0.01, -0.015, R * 1.06, R * 1.05, R * 1.06); cap.rotation.x = -0.18; cabeza.add(cap); }
    // la cortina: un torno (perfil que baja desde la sien y se abre en las puntas), abierta adelante
    const perfilM = [[1.06, 0.15], [1.08, 0.0], [1.08, -0.2], [1.06, -0.42], [1.08, -0.62], [1.16, -0.8], [1.2, -0.9], [1.12, -0.95]].map(([r, y]) => new THREE.Vector2(r * R, y * R));
    const abre = 1.05;   // radianes libres adelante (la cara)
    const cort = mesh(new THREE.LatheGeometry(perfilM, 48, abre, Math.PI * 2 - 2 * abre), pm, 0, CC - 0.02, -0.01);   // phi 0 = adelante (+z)
    cort.material = pm.clone(); cort.material.side = THREE.DoubleSide; cort.scale.set(1, 1, 0.98); cabeza.add(cort);
    // (r1 11:11) de espaldas no era pelo sino un casquete con bultos regulares: sin las mechas-bulto; en cambio, surcos de
    // mechón irregulares en la cortina y en el casquete (desplazamiento por ángulo, sin período fijo), puntas desparejas y
    // una media cola con pinza verde atrás que corta la silueta
    const surco = (phi, k) => 1 + k * (0.55 * Math.sin(phi * 13 + 0.8 * Math.sin(phi * 4)) + 0.3 * Math.sin(phi * 23 + 1.7) + 0.15 * Math.sin(phi * 7 + 0.4));
    // (r2 11:11) además de los surcos, vetas de color por vértice (más oscuro en el surco, más claro en la cresta): de
    // espaldas ya no se lee como casquete liso
    const base = new THREE.Color(c.pelo), veta = (k0, k) => { const u = Math.max(-1, Math.min(1, (k - 1) / Math.max(1e-4, k0))); const f = 1 + 0.2 * u; return [base.r * f, base.g * f, base.b * f]; };
    { const ps = cort.geometry.attributes.position, y0 = perfilM[0].y, y1 = perfilM[perfilM.length - 1].y, col = [];
      for (let i = 0; i < ps.count; i++) {
        const x = ps.getX(i), y = ps.getY(i), z = ps.getZ(i), phi = Math.atan2(x, z), d = (y0 - y) / (y0 - y1);
        const k0 = 0.03 + 0.045 * d, k = surco(phi, k0);
        const punta = d > 0.8 ? (d - 0.8) / 0.2 * R * (0.06 * (0.5 + 0.5 * Math.sin(phi * 9 + 2.1)) + 0.04 * (0.5 + 0.5 * Math.sin(phi * 17))) : 0;
        ps.setXYZ(i, x * k, y - punta, z * k); col.push(...veta(k0 * 0.8, k));
      }
      cort.geometry.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); cort.material.color.set(0xffffff); cort.material.vertexColors = true;
      cort.geometry.computeVertexNormals(); }
    // (r2 11:11) el casquete: el borde de adelante ya no es una recta (losa): sube un poco (deja ver las cejas) y baja en
    // puntas desparejas de flequillo; vetas de color como la cortina
    { const cap = cabeza.children[cabeza.children.length - 2]; cap.rotation.x = c.frenteLibre ? -0.46 : -0.02; const g = cap.geometry, ps = g.attributes.position, col = [];
      for (let i = 0; i < ps.count; i++) {
        let x = ps.getX(i), y = ps.getY(i), z = ps.getZ(i); const phi = Math.atan2(x, z), lat = Math.max(0, 1 - y);
        const k0 = 0.02 * lat, k = surco(phi + 0.3, k0);
        const frente = Math.max(0, Math.cos(phi)) ** 2, borde = Math.max(0, (0.25 - y) / 0.25);
        if (frente > 0 && borde > 0 && !c.frenteLibre) y -= borde * frente * 0.16 * Math.pow(0.5 + 0.5 * Math.sin(phi * 11 + 0.6 + 0.7 * Math.sin(phi * 3)), 1.5);
        ps.setXYZ(i, x * k, y, z * k); col.push(...veta(Math.max(k0, 0.004) * 0.8, k));
      }
      g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); cap.material = pm.clone(); cap.material.color.set(0xffffff); cap.material.vertexColors = true;
      g.computeVertexNormals(); }
    { // la media cola: un mechón juntado arriba atrás con la pinza verde
      const pinza = mat(MARCA.g, 0.45);
      const nudo = mesh(G.esfera, pm2, 0, CC + R * 0.5, -R * 0.98, 0.08, 0.06, 0.06); nudo.rotation.x = 0.5; cabeza.add(nudo);
      const pz = mesh(new THREE.TorusGeometry(0.07, 0.024, 8, 18, Math.PI * 1.3), pinza, 0, CC + R * 0.36, -R * 1.13); pz.rotation.set(0.35, 0, Math.PI * 1.15); cabeza.add(pz);
      const cola = mesh(G.esfera, pm, 0, CC + R * 0.12, -R * 1.1, 0.075, 0.15, 0.05); cola.rotation.x = -0.25; cabeza.add(cola);
    }
    // flequillo de costado (barre la frente hacia la derecha del personaje, alto: no tapa los ojos)
    for (const [az, el, sx, sy, rz] of [[-0.45, 0.72, 0.15, 0.055, 0.5], [-0.1, 0.78, 0.17, 0.06, 0.3], [0.25, 0.76, 0.15, 0.055, 0.25], [0.6, 0.62, 0.11, 0.05, 0.6]]) { const m = mesh(G.esfera, pm, 0, 0, 0, sx, sy, 0.07); sobre(m, az, el, 1.04); m.rotation.z += rz; cabeza.add(m); }
    // las puntas a los costados de la cara, delante de la oreja hasta la mandíbula
    for (const sg of [-1, 1]) { const m = mesh(G.esfera, pm, 0, 0, 0, 0.05, 0.2, 0.06); sobre(m, sg * 1.18, -0.25, 1.03); m.rotation.z += sg * 0.12; cabeza.add(m); }
  } else if (c.peinado === "jopo") {
    const JA = c.jopoAlto ?? 1; // volumen del jopo (0.5 = corto y prolijo, 1.5 = bien alto)
    // varón: casquete corto con costados rebajados y un jopo con volumen arriba, peinado hacia atrás y a un costado
    const mecha = (az, el, sx, sy, sz, k = 1.0, rz = 0, rx = 0) => { const m = mesh(G.esfera, M.pelo, 0, 0, 0, sx, sy, sz); sobre(m, az, el, k); m.rotation.z += rz; m.rotation.x += rx; cabeza.add(m); return m; };
    { const cap = mesh(new THREE.SphereGeometry(1, 40, 18, 0, Math.PI * 2, 0, Math.PI * 0.37), M.pelo, 0, CC + 0.005, -0.012, R * 1.035, R * 1.025, R * 1.035); cap.rotation.x = -0.34; cabeza.add(cap); }
    // costados cortos (por encima de la oreja) y patillas
    for (const sg of [-1, 1]) { mecha(sg * 1.5, 0.5, 0.1, 0.07, 0.022, 1.0, 0); mecha(sg * 1.34, 0.2, 0.024, 0.06, 0.016, 1.0, sg * 0.05); }
    // el jopo: mechones que suben desde la frente y se van hacia atrás, el del medio más alto
    for (const [az, el, sx, sy, sz, rz] of [[-0.4, 0.84, 0.1, 0.06, 0.11, 0.35], [-0.13, 0.9, 0.12, 0.075, 0.12, 0.12], [0.15, 0.91, 0.12, 0.08, 0.12, -0.08], [0.42, 0.85, 0.1, 0.06, 0.11, -0.3], [0.0, 1.12, 0.16, 0.07, 0.15, 0], [-0.3, 1.08, 0.11, 0.06, 0.12, 0.2], [0.3, 1.08, 0.11, 0.06, 0.12, -0.2]]) mecha(az, el, sx, sy * JA, sz, 1.0 + 0.06 * JA, rz, -0.35);
  } else if (c.peinado === "rodete" && c.rodeteAtras) {
    // (pilates-cuota r1) rodete alto de clase: casquete inclinado hacia atrás (el borde de adelante bien arriba de las cejas,
    // la frente libre), ondas a los costados que tapan el borde y el rodete arriba atrás
    const cap = mesh(new THREE.SphereGeometry(1, 40, 18, 0, Math.PI * 2, 0, Math.PI * 0.47), M.pelo, 0, CC + 0.005, -0.015, R * 1.045, R * 1.03, R * 1.04); cap.rotation.x = -c.rodeteAtras; cabeza.add(cap);
    cabeza.add(mesh(G.esfera, M.pelo, 0, CC + R * 0.98, -R * 0.42, 0.13));
    cabeza.add(mesh(new THREE.TorusGeometry(0.1, 0.018, 8, 20), mat(MARCA.g, 0.45), 0, CC + R * 0.9, -R * 0.36).rotateX(-0.9));
  } else if (c.peinado === "rodete") {
    cabeza.add(mesh(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.45), M.pelo, 0, CC + 0.005, -0.008, R * 1.04, R * 1.02, R * 1.02));
    cabeza.add(mesh(G.esfera, M.pelo, 0, CC + R * 0.95, -R * 0.45, 0.13));
  }
  if (c.barba) {
    // barba de pocos días: sombra translúcida sobre la piel que sigue el mentón y la mandíbula (no tapa las mejillas
    // altas ni llega a la boca) + bigote oscuro y definido arriba del labio
    const BL = c.barbaLarga ?? 0.5, OP = c.barbaOpacidad ?? 0.55;
    const bm = new THREE.MeshStandardMaterial({ color: c.barba, roughness: 0.95, transparent: true, opacity: OP, depthWrite: false });
    const cascara = (az, th0, th1) => { const m = mesh(new THREE.SphereGeometry(1, 40, 10, Math.PI / 2 - az, 2 * az, Math.PI * th0, Math.PI * (th1 - th0)), bm, 0, CC, 0, R * 1.008, R * 0.978, R * 0.958); m.renderOrder = 2; cabeza.add(m); };
    // una sola cáscara con máscara alfa: el borde de arriba sigue la mejilla en curva (bajo en el centro, debajo de la
    // boca; sube hacia las patillas por la mandíbula) y se difumina; nada de borde recto tipo pasamontañas
    {
      const AZ = 1.55, TH0 = 0.56, TH1 = 0.88, W = 256, H = 160;
      const cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d");
      x.fillStyle = "#000"; x.fillRect(0, 0, W, H); x.filter = "blur(5px)"; x.fillStyle = "#fff"; x.beginPath(); x.moveTo(0, H);
      for (let i = 0; i <= W; i++) {
        const az = Math.abs((i / W) * 2 - 1) * AZ, k = Math.min(1, Math.max(0, (az - 0.45) / (1.0 + 0.2 * BL)));
        const sm = k * k * (3 - 2 * k), th = 0.66 - (0.09 + 0.02 * BL) * sm;
        x.lineTo(i, ((th - TH0) / (TH1 - TH0)) * H);
      }
      x.lineTo(W, H); x.closePath(); x.fill();
      const am = new THREE.CanvasTexture(cv);
      const m2 = bm.clone(); m2.alphaMap = am;
      const sh = mesh(new THREE.SphereGeometry(1, 48, 16, Math.PI / 2 - AZ, 2 * AZ, Math.PI * TH0, Math.PI * (TH1 - TH0)), m2, 0, CC, 0, R * 1.008, R * 0.978, R * 0.958); sh.renderOrder = 2; cabeza.add(sh);
    }
    if (c.barbaBigote) {
      const bd = mat(c.bigoteColor ?? 0x1e1612, 0.85);
      for (const s of [-1, 1]) { const bg = mesh(G.esfera, bd, 0, 0, 0, 0.068, 0.017, 0.016); sobre(bg, s * 0.11, -0.262, 1.0); bg.rotation.z += s * 0.1; cabeza.add(bg); }
    }
  }
  if (c.bigote) {
    const bm = mat(c.bigote, 0.7);
    for (const s of [-1, 1]) { const b = mesh(G.esferaLow, bm, 0, 0, 0, 0.075, 0.032, 0.03); sobre(b, s * 0.17, -0.2, 0.995); b.rotation.z += s * -0.32; bocaG.parent.add(b); }
  }
  const reflejos = [], lentesLado = [];
  if (c.lentes) {
    const lm = mat(c.lentes, 0.35);
    const aro = new THREE.TorusGeometry(0.088, c.lentesFinos ? 0.008 : 0.013, 8, 28);
    for (const s of [-1, 1]) { const a = mesh(aro, lm); sobre(a, s * 0.34, 0.06, c.lentesCerca ?? 1.13); cabeza.add(a); const pat = mesh(G.cil, lm, 0, 0, 0, 0.01, 0.26, 0.01); sobre(pat, s * 1.12, 0.08, 1.05); pat.rotation.set(Math.PI / 2, 0, 0); pat.position.z -= 0.08; cabeza.add(pat); lentesLado.push({ s, a, pat }); }
    const puente = mesh(G.cil, lm, 0, 0, 0, 0.011, c.puenteChico ? 0.03 : c.lentesFinos ? 0.05 : 0.07, 0.011); sobre(puente, 0, 0.08, 1.11); puente.rotation.z = Math.PI / 2; puente.position.x += c.puenteChico ? 0.015 : c.lentesFinos ? -0.025 : 0.035; cabeza.add(puente);   // (contable-papeles r2) con lentes finos el puente quedaba metido dentro del lente derecho: centrado (G.cil cuelga desde su punta y rotado va hacia +x)
    // reflejo de una pantalla en los vidrios (pose.reflejo 0..1): un rectángulo de luz fría con renglones
    const cv = document.createElement("canvas"); cv.width = cv.height = 128; const x = cv.getContext("2d");
    const gr = x.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, "rgba(190,225,255,0.55)"); gr.addColorStop(1, "rgba(190,225,255,0.12)");
    x.fillStyle = gr; x.beginPath(); x.arc(64, 64, 64, 0, 7); x.fill();
    x.fillStyle = "rgba(235,248,255,0.95)"; x.fillRect(34, 26, 60, 76);
    x.fillStyle = "rgba(60,90,140,0.9)"; for (const [yy, w] of [[38, 40], [52, 30], [66, 44], [80, 24]]) x.fillRect(42, yy, w, 7);
    x.fillStyle = "rgba(92,230,17,0.95)"; x.fillRect(42, 90, 28, 7);
    const rt = new THREE.CanvasTexture(cv); rt.colorSpace = THREE.SRGBColorSpace;
    for (const s of [-1, 1]) { const r = new THREE.Mesh(new THREE.CircleGeometry(0.082, 28), new THREE.MeshBasicMaterial({ map: rt, transparent: true, opacity: 0, depthWrite: false })); sobre(r, s * 0.34, 0.06, 1.135); r.visible = false; cabeza.add(r); reflejos.push(r); }
  }
  // la-lista (15-11): anteojos de leer de media luna apoyados en la punta de la nariz (cfg.anteojosLeer = color del
  // armazón). Grupo devuelto como `anteojos` (visible/invisible según la escena).
  let anteojosG = null;
  if (c.anteojosLeer) {
    anteojosG = new THREE.Group(); cabeza.add(anteojosG);
    const cilC = new THREE.CylinderGeometry(1, 1, 1, 12, 1);   // centrado (G.cil cuelga del origen)
    const am = mat(c.anteojosLeer, 0.35), vm = new THREE.MeshStandardMaterial({ color: 0xdfeaf2, roughness: 0.05, transparent: true, opacity: 0.22, depthWrite: false });
    for (const s of [-1, 1]) {
      // (ronda 2) la montura pegada a la cara (k 1,12) y la patilla siguiendo la superficie de la cabeza (por detrás de la
      // mejilla), no un palito recto en el aire
      const g = new THREE.Group(); sobre(g, s * 0.24, -0.07, 1.12); anteojosG.add(g);
      const medio = mesh(new THREE.TorusGeometry(0.064, 0.011, 8, 24, Math.PI), am); medio.rotation.z = Math.PI; g.add(medio);
      const barra = mesh(cilC, am, 0, 0, 0, 0.011, 0.128, 0.011); barra.rotation.z = Math.PI / 2; g.add(barra);
      const vid = new THREE.Mesh(new THREE.CircleGeometry(0.062, 20, Math.PI, Math.PI), vm); vid.position.z = -0.002; g.add(vid);
      const pts = []; for (let i = 0; i <= 8; i++) { const u = i / 8; pts.push(sup(s * lerp(0.47, 1.48, u), lerp(-0.06, 0.0, u), lerp(1.06, 1.015, u))); }
      anteojosG.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.008, 6), am));
    }
    const pu = mesh(cilC, am, 0, 0, 0, 0.01, 0.07, 0.01); sobre(pu, 0, -0.04, 1.2); pu.rotateZ(Math.PI / 2); anteojosG.add(pu);   // el puente sobre la nariz
    anteojosG.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  }
  if (c.auriculares && c.auricularFino) {
    const am = mat(MARCA.navy, 0.35), ag = mat(c.auriculares, 0.45);
    const vincha = mesh(new THREE.TorusGeometry(R * 1.11, 0.011, 8, 40, Math.PI), am, 0, CC + 0.005, -0.01); cabeza.add(vincha);
    for (const s of [-1, 1]) { const copa = mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.032, 24), ag, s * R * 1.04, CC - 0.03, -0.005); copa.rotation.z = Math.PI / 2; cabeza.add(copa); cabeza.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.036, 20).rotateZ(Math.PI / 2), am, s * R * 1.06, CC - 0.03, -0.005)); }
    // (estetica-turnos r1 11:11) la varilla separada de la mejilla (la tocaba)
    const vara = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(R * 1.06, CC - 0.06, 0.01), new THREE.Vector3(R * 1.1, CC - 0.16, R * 0.6), new THREE.Vector3(R * 0.46, CC - 0.13, R * 1.1)]), 20, 0.0065, 6);
    cabeza.add(mesh(vara, am));
    cabeza.add(mesh(G.esferaLow, am, R * 0.44, CC - 0.13, R * 1.11, 0.017));
  } else if (c.auriculares) {
    // vincha de auriculares con micrófono (un arco por arriba, dos copas y la varilla al costado de la boca)
    const am = mat(MARCA.navy, 0.4), ag = mat(c.auriculares, 0.45);
    const vincha = mesh(new THREE.TorusGeometry(R * 1.1, 0.018, 8, 32, Math.PI), am, 0, CC + 0.01, 0); cabeza.add(vincha);
    for (const s of [-1, 1]) { const copa = mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.05, 20), ag, s * R * 1.06, CC - 0.02, 0); copa.rotation.z = Math.PI / 2; cabeza.add(copa); }
    const vara = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-R * 1.08, CC - 0.04, 0.02), new THREE.Vector3(-R * 0.95, CC - 0.16, R * 0.55), new THREE.Vector3(-R * 0.42, CC - 0.28, R * 0.92)]), 16, 0.011, 6);
    cabeza.add(mesh(vara, am));
    cabeza.add(mesh(G.esferaLow, ag, -R * 0.4, CC - 0.285, R * 0.93, 0.026));
  }
  let boinaG = null;
  if (c.boina) {
    // boina: un disco de paño aplanado, más ancho que el cráneo, con el borde abullonado (vincha) y el piquito arriba;
    // inclinada hacia la derecha del personaje (-x) y un poco hacia adelante
    const bm = mat(c.boina, 0.92), bb = mat(new THREE.Color(c.boina).multiplyScalar(0.8).getHex(), 0.9);
    boinaG = new THREE.Group(); boinaG.position.set(-0.02, CC + R * 0.66, -0.01); boinaG.rotation.set(0.12, 0, 0.2); cabeza.add(boinaG);
    const disco = mesh(G.esfera, bm, -0.03, 0.05, 0, R * 1.16, R * 0.36, R * 1.12); boinaG.add(disco);
    const vincha = mesh(new THREE.TorusGeometry(R * 0.86, 0.034, 10, 40), bb, 0, -0.005, 0); vincha.rotation.x = Math.PI / 2; vincha.scale.set(1, 1.02, 1); boinaG.add(vincha);
    const pico = mesh(new THREE.CylinderGeometry(0.008, 0.014, 0.05, 8), bb, -0.02, 0.15, 0); pico.rotation.z = -0.3; boinaG.add(pico);
  }
  if (c.aros) for (const s of [-1, 1]) { const a = mesh(G.esferaLow, mat(c.aros, 0.3), 0, 0, 0, 0.026); sobre(a, s * 1.5, -0.3, 1.0); cabeza.add(a); }

  // ---- brazos (IK de dos huesos, en el espacio del cuerpo) ----
  const HOMBRO_Y = 0.44, HOMBRO_X = 0.215, L1 = 0.285, L2 = 0.275, RB = 0.058;
  const mangaMat = M.camisa;
  const brazos = [1, -1].map((s) => { // s = +1 izquierdo (+x), -1 derecho
    const hombro = new THREE.Vector3(s * HOMBRO_X, HOMBRO_Y, 0);
    const bola = mesh(G.esfera, mangaMat, hombro.x, hombro.y, hombro.z, RB * 1.12); cuerpo.add(bola);
    const sup1 = mesh(G.cil, mangaMat); cuerpo.add(sup1);
    const codo = mesh(G.esfera, c.mangas === "largas" ? mangaMat : M.piel, 0, 0, 0, RB * 0.92); cuerpo.add(codo);
    const ante = mesh(G.cil, c.mangas === "largas" ? mangaMat : M.piel); cuerpo.add(ante);
    const puno = mesh(new THREE.TorusGeometry(1, 0.35, 8, 20), mangaMat); puno.visible = c.mangas === "largas"; cuerpo.add(puno);
    const mano = new THREE.Group(); cuerpo.add(mano);
    mano.add(mesh(G.esfera, M.piel, 0, -0.045, 0, 0.068, 0.078, 0.05));
    const pulgar = mesh(G.esferaLow, M.piel, s * -0.05, -0.03, 0.03, 0.026, 0.04, 0.026); mano.add(pulgar);
    const dedo = new THREE.Group(); dedo.position.set(0, -0.1, 0.01); mano.add(dedo);
    dedo.add(mesh(G.cil, M.piel, 0, 0, 0, 0.024, 0.12, 0.024));
    dedo.add(mesh(G.esferaLow, M.piel, 0, -0.12, 0, 0.024));
    // dedos: nudillos de los dedos doblados en el borde de la palma (la mano deja de ser una bola)
    if (c.dedos) { mano.add(mesh(rbox(0.11, 0.06, 0.05, 0.022), M.piel, 0, -0.095, 0.012)); for (const k of [-1, 0, 1]) mano.add(mesh(G.esferaLow, M.pielSombra ?? M.piel, k * 0.028, -0.096, 0.038, 0.004, 0.024, 0.004)); }
    return { s, hombro, bola, sup1, codo, ante, puno, mano, dedo };
  });
  const _d = new THREE.Vector3(), _n = new THREE.Vector3(), _u = new THREE.Vector3(), _e = new THREE.Vector3(), _f = new THREE.Vector3(), _abajo = new THREE.Vector3(0, -1, 0), _q = new THREE.Quaternion();
  function hueso(m, a, dir, largo, radio, radio2 = radio) { m.position.copy(a); m.quaternion.setFromUnitVectors(_abajo, dir); m.scale.set(radio, largo, radio2); }
  function ponerBrazo(b, objetivo, polo, dedo) {
    const S = b.hombro;
    _d.set(objetivo[0], objetivo[1], objetivo[2]).sub(S);
    let d = _d.length(); const dir = _d.clone().normalize();
    d = cl(d, 0.08, L1 + L2 - 0.004);
    const cosA = cl((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1), A = Math.acos(cosA);
    // el codo sale hacia el polo (por defecto: atrás, abajo y hacia afuera)
    const pol = polo ? new THREE.Vector3(...polo) : new THREE.Vector3(b.s * 0.5, -0.6, -0.8);
    _n.crossVectors(dir, pol).normalize();
    if (_n.lengthSq() < 1e-6) _n.set(1, 0, 0);
    _u.copy(dir).applyAxisAngle(_n, A);
    // elegir el lado del codo que más se acerca al polo
    const alt = dir.clone().applyAxisAngle(_n, -A);
    if (alt.dot(pol) > _u.dot(pol)) _u.copy(alt);
    _e.copy(S).addScaledVector(_u, L1);
    const T = S.clone().addScaledVector(dir, d);
    _f.copy(T).sub(_e).normalize();
    hueso(b.sup1, S, _u, L1, RB * rbK, RB * rbK);
    b.codo.position.copy(_e); b.codo.scale.setScalar(RB * 0.92 * rbK); b.bola.scale.setScalar(RB * 1.12 * rbK);
    hueso(b.ante, _e, _f, L2 * (rbK > 1 ? 0.9 : 0.98), RB * 0.85 * rbK, RB * 0.85 * rbK);
    if (b.puno) { b.puno.position.copy(_e).addScaledVector(_f, L2 * (rbK > 1 ? 0.88 : 0.9)); b.puno.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), _f); b.puno.scale.setScalar(RB * 0.95 * rbK); }
    b.mano.position.copy(T);
    b.mano.quaternion.setFromUnitVectors(_abajo, _f);
    b.dedo.visible = dedo > 0.02;
    b.dedo.scale.set(1, cl(dedo), 1);
  }

  // ---- poner una pose ----
  function poner(pose) {
    const p = completar(pose);
    const V = p.pasoVel ?? 9;
    raiz.position.set(p.x, p.y + Math.abs(Math.sin(p.t * V)) * 0.03 * p.paso * (V / 9), p.z); raiz.rotation.y = p.giro;
    for (const pi of piernas) {
      const fase = Math.sin(p.t * V) * pi.s;
      pi.piv.rotation.x = fase * 0.5 * p.paso * Math.min(1.5, V / 9) - (Math.PI / 2) * (p.sentado || 0);
      // al caminar la rodilla se dobla cuando la pierna va hacia atrás; sentado, a 90°
      pi.rod.rotation.x = Math.max(0, -fase) * 0.55 * p.paso + (Math.PI / 2) * (p.sentado || 0) * (1 - (p.piernasRectas || 0));   // (pilates-cuota) piernasRectas: sentado con las piernas estiradas adelante (en el carro del reformer)
      pi.piv.rotation.z = p.sentado ? pi.s * 0.05 * p.sentado : 0;
    }
    const resp = Math.sin(p.t * 2.1) * 0.012 * p.respira;
    cuerpo.rotation.set(p.inclina, p.torso, p.ladea);
    cuerpo.scale.set(1 + p.aplasta * 0.5, 1 - p.aplasta + resp, 1 + p.aplasta * 0.5);
    cabeza.rotation.set(p.cabeza.asiente, p.cabeza.giro, p.cabeza.ladea, "YXZ");
    cabeza.position.y = 0.54 + CA + resp * 0.5;   // (veterinaria r1) respeta cuelloAlto
    // ojos
    let parp = parpadeo(p.t, c.nombre.length, c.parpadeoCada, c.parpadeoDur);
    // parpadeos puestos a mano (momentos sin hablar en los primeros planos)
    if (c.parpadeosExtra) for (const a of c.parpadeosExtra) { const f = (p.t - a) / (c.parpadeoDur ?? 0.12); if (f >= 0 && f < 1) parp = Math.max(parp, Math.sin(f * Math.PI)); }
    for (const o of ojos) {
      const ab = cl(p.ojos.abiertos * (1 - parp) * (1 - cl(p.ojos.guiño * o.s)));
      o.pup.position.set(p.ojos.x * 0.024, p.ojos.y * 0.026, 0);
      const cub = cl(1 - ab, 0, 1); // cuánto tapa el párpado (0 abierto, 1 cerrado)
      o.lid.geometry = capParpado(cub); o.lid.visible = cub > 0.06;
      o.lidPivote.rotation.set(0, 0, -o.s * p.ojos.tension * 0.3);
      o.lidLow.rotation.set(lerp(Math.PI * 0.62, 0.3, cl(p.ojos.feliz)), 0, 0);
      o.blanco.scale.y = 0.076 * (1 - p.ojos.feliz * 0.15);
      const cer = ab < 0.45; // casi cerrado ya es la línea (el casquete casi entero se leía como un bulto de piel)
      // párpado a media asta (tapa más de ~40 %): sin brillo (atravesaba el párpado como un granito); más bajo, sin pupila
      o.brillo.visible = ab > 0.8; o.pupila.visible = ab > 0.3;
      o.cerrado.visible = cer; o.blanco.visible = o.pup.visible = o.lidPivote.visible = o.lidLow.visible = !cer;
    }
    // cejas
    for (const e of cejas) {
      e.piv.position.copy(e.base);
      const alto = p.cejas.alto + (p.cejas.asim * e.s > 0 ? Math.abs(p.cejas.asim) * 0.9 : 0);
      e.piv.position.y += alto * 0.045 - Math.max(0, -p.cejas.ang) * 0.012;
      e.b.rotation.z = e.s * -p.cejas.ang * 0.42 + (c.cejaFina ? -e.s * 0.14 : 0);
    }
    ponerBoca(p.boca.sonrisa, p.boca.abierta, p.boca.ancho);
    for (const r of reflejos) { r.visible = p.reflejo > 0.01; r.material.opacity = 0.9 * cl(p.reflejo); }
    mejillas.forEach((m) => (m.scale.y = 0.045 * (1 + Math.max(0, p.boca.sonrisa) * 0.3)));
    // brazos
    ponerBrazo(brazos[0], p.manoI, p.codoI, p.dedoI);
    ponerBrazo(brazos[1], p.manoD, p.codoD, p.dedoD);
    return p;
  }

  // ponerCampera(true/false): la campera puesta (mangas largas y gruesas del color de la campera, delantal tapado) o no
  function ponerCampera(on) {
    if (!campera || on === camperaPuesta) return;
    camperaPuesta = on; campera.visible = on; rbK = on ? 1.16 : 1;
    for (const m of delantalMs) m.visible = !on;
    for (const b of brazos) {
      b.bola.material = b.sup1.material = on ? M2.campera : mangaMat;
      b.codo.material = b.ante.material = on ? M2.campera : c.mangas === "largas" ? mangaMat : M.piel;
      b.puno.visible = on || c.mangas === "largas"; b.puno.material = on ? M2.cierre : mangaMat;
    }
  }
  if (campera) { campera.visible = false; ponerCampera(true); }
  // ojoLejano(posición de la cámara): de perfil o 3/4 (más de ~35°) el ojo del lado de atrás asomaba por fuera del
  // contorno de la cara: se esconde
  const _hw = new THREE.Vector3(), _hf = new THREE.Vector3(), _ec = new THREE.Vector3(), _e0 = new THREE.Vector3(), _e1 = new THREE.Vector3();
  function ojoLejano(cam) {
    cabeza.updateMatrixWorld(true);
    cabeza.getWorldPosition(_hw); _hf.set(0, 0, 1).transformDirection(cabeza.matrixWorld); _ec.copy(cam).sub(_hw);
    _hf.y = 0; _ec.y = 0; _hf.normalize(); _ec.normalize();
    const ang = Math.acos(Math.max(-1, Math.min(1, _hf.dot(_ec))));
    ojos[0].g.getWorldPosition(_e0); ojos[1].g.getWorldPosition(_e1);
    const lejos = _e0.distanceTo(cam) > _e1.distanceTo(cam) ? 0 : 1;
    ojos[0].g.visible = ojos[1].g.visible = true; cejas[0].piv.visible = cejas[1].piv.visible = true;
    if (ang > 0.62) { ojos[lejos].g.visible = false; cejas[lejos].piv.visible = false; }   // (veterinaria r4) la ceja de atrás se va con el ojo
    // (taller-el-repuesto r1) de perfil la ceja de adelante (una barra recta) salía por delante de la frente: se angosta y se
    // hunde hacia la cabeza a medida que gira
    { const k = cl((ang - 0.7) / 0.5); for (const e of cejas) { e.b.scale.set(lerp(1, 0.6, k), 1, lerp(1, 0.5, k)); e.b.position.z = -0.012 * k; } }
    mejillas.forEach((m, i) => (m.visible = !(ang > 0.45 && i === lejos)));   // (veterinaria r4) el rubor de atrás salía del contorno
    // (veterinaria r3) de 3/4 o perfil (> ~30°) la boca se aplasta contra la cara: no asoma del contorno
    if (c.bigote || c.barbaBigote) bocaLinea.visible = !(ang > 0.22 && !(bocaAbierta.visible && bocaAbierta.scale.y > 0.014));   // (la-de-diez r2) de perfil y callado, la boca queda detrás del bigote (asomaba en dos puntas)
    { const k = cl((ang - 0.4) / 0.6); bocaG.scale.set(lerp(1, 0.62, k), lerp(1, 0.8, k), lerp(1, 0.3, k)); }
    for (const L of lentesLado) { L.a.visible = true; L.pat.visible = !c.sinPatillas; if (ang > 0.62 && L.s === ojos[lejos].s) L.a.visible = false; if (ang > 0.5 && L.s !== ojos[lejos].s && c.lentesCerca) L.pat.visible = false; if (ang > 0.62 && L.s === ojos[lejos].s && c.lentesCerca) L.pat.visible = false; }   // (me-haces-precio r2: de 3/4 se ven los dos ojos)   // la ceja de atrás sobresalía de la silueta
  }
  poner({});
  return { raiz, cuerpo, cabeza, poner, cfg: c, CADERA, brazos, campera, ponerCampera, ojoLejano, anteojos: anteojosG, boina: boinaG, mano: (lado) => brazos[lado === "I" ? 0 : 1].mano };
}

// ---------- expresiones listas (se mezclan con mezclar()) ----------
export const CARA = {
  neutra: { ojos: { abiertos: 1, tension: 0, feliz: 0 }, cejas: { alto: 0, ang: 0, asim: 0 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 1 } },
  feliz: { ojos: { abiertos: 0.95, tension: 0, feliz: 0.55 }, cejas: { alto: 0.35, ang: 0.15, asim: 0 }, boca: { sonrisa: 1, abierta: 0.35, ancho: 1.2 } },
  sonrisa: { ojos: { abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.2, ang: 0 }, boca: { sonrisa: 0.85, abierta: 0, ancho: 1.1 } },
  sorpresa: { ojos: { abiertos: 1, tension: 0, feliz: 0 }, cejas: { alto: 1, ang: 0.25, asim: 0 }, boca: { sonrisa: 0, abierta: 0.7, ancho: 0.7 } },
  fastidio: { ojos: { abiertos: 0.5, tension: -0.3, feliz: 0 }, cejas: { alto: -0.4, ang: -0.55, asim: 0 }, boca: { sonrisa: -0.55, abierta: 0, ancho: 0.85 } },
  incredula: { ojos: { abiertos: 0.55, tension: 0, feliz: 0 }, cejas: { alto: 0.1, ang: 0, asim: 0.9 }, boca: { sonrisa: -0.35, abierta: 0, ancho: 0.8 } },
  resignado: { ojos: { abiertos: 0.32, tension: 0.6, feliz: 0 }, cejas: { alto: 0.3, ang: 0.85, asim: 0 }, boca: { sonrisa: -0.75, abierta: 0, ancho: 0.95 } },
  esperanza: { ojos: { abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.6, ang: 0.5 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 0.95 } },
  concentrada: { ojos: { abiertos: 0.7, y: -0.9, tension: 0 }, cejas: { alto: -0.15, ang: 0.15 }, boca: { sonrisa: 0, abierta: 0, ancho: 0.7 } },
};

// ---------- posturas de brazos listas (espacio del cuerpo) ----------
export const BRAZOS = {
  costado: { manoI: [0.29, -0.08, 0.04], manoD: [-0.29, -0.08, 0.04], dedoI: 0, dedoD: 0 }, // casi estirados (con los brazos largos, más arriba quedaban en jarra)
  apoyado: { manoI: [0.3, 0.32, 0.36], manoD: [-0.3, 0.32, 0.36], dedoI: 0, dedoD: 0 }, // manos sobre un mostrador
  celular: { manoI: [0.075, 0.33, 0.3], manoD: [-0.075, 0.33, 0.3], codoI: [0.6, -0.8, -0.3], codoD: [-0.6, -0.8, -0.3], dedoI: 0, dedoD: 0 },
  jarras: { manoI: [0.3, 0.2, -0.02], manoD: [-0.3, 0.2, -0.02], codoI: [1, 0, -0.3], codoD: [-1, 0, -0.3] },
};
// puño arriba (Héctor, me-haces-precio): el brazo derecho levantado, puño cerrado a la altura de la boina, el codo
// afuera (no pasa por delante de la cara)
BRAZOS.puno = { manoD: [-0.5, 0.86, 0.14], codoD: [-1, -0.25, 0.0], dedoD: 0 };   // (r2: un poco más abajo y afuera: no toca el ala de la boina)
// ofrecer (de abren-hoy): las dos manos adelante, a la altura del pecho, sosteniendo algo de `ancho`
BRAZOS.ofrece = (ancho = 0.3, alto = 0.4, adelante = 0.44) => ({ manoI: [ancho / 2 + 0.03, alto, adelante], manoD: [-ancho / 2 - 0.03, alto, adelante], codoI: [0.8, -0.8, -0.2], codoD: [-0.8, -0.8, -0.2], dedoI: 0, dedoD: 0 });
// saludo con la mano izquierda (lado +x): ida y vuelta según t
export const saludo = (t, lado = "I", fuerza = 1) => {
  const s = lado === "I" ? 1 : -1, w = Math.sin(t * 15) * 0.1 * fuerza;
  return { [`mano${lado}`]: [s * (0.42 + w * 0.6), 0.88 + Math.abs(w) * 0.25, 0.1 - w * 0.5], [`codo${lado}`]: [s * 1, -0.6, -0.2], [`dedo${lado}`]: 0 };
};
// facepalm con la mano derecha: palma contra la frente/ojos (espacio del cuerpo, cabeza derecha)
export const FACEPALM = { manoD: [-0.01, 0.72, 0.43], codoD: [-0.8, -0.5, 0.1], dedoD: 0, inclina: 0.18, cabeza: { asiente: 0.45 } };


// ---------- pegar algo a la cámara (burbujas, números, carteles) ----------
// Siempre arriba de todo y en la capa 1 (las cámaras de un render target, que ven solo la capa 0, no lo ven).
// OJO: clona los materiales. Antes se ponía depthTest = false directo sobre materiales compartidos (p. ej. el navy
// de la escena) y TODO lo que usaba ese material se dibujaba encima de lo demás (trabajar-con-scalerics, 05-11).
// Uso: pegarACamara(grupo, camera, 30); y acordate de camera.layers.enable(1).
export function pegarACamara(g, camera, orden = 30) {
  g.traverse((o) => {
    o.layers.set(1);
    if (o.isMesh) {
      o.material = Array.isArray(o.material) ? o.material.map((m) => m.clone()) : o.material.clone();
      (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { m.depthTest = false; m.transparent = true; });
      o.renderOrder = orden + (o.userData.orden || 0);
      o.castShadow = false;
    }
  });
  camera.add(g);
  return g;
}

// ---------- utilería reutilizable ----------
// Mate (calabaza de cuero marrón, virola de metal, yerba y bombilla). Origen en la base; mide ~0.17 de alto.
export function crearMate() {
  const g = new THREE.Group();
  const perfil = [[0, 0], [0.045, 0.004], [0.075, 0.03], [0.085, 0.07], [0.078, 0.11], [0.062, 0.135], [0.058, 0.14]].map(([r, y]) => new THREE.Vector2(r, y));
  g.add(new THREE.Mesh(new THREE.LatheGeometry(perfil, 24), mat(0x6b3f22, 0.55)));
  const virola = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.008, 8, 28), mat(0xc9ccd2, 0.25, { metalness: 0.6 })); virola.rotation.x = Math.PI / 2; virola.position.y = 0.14; g.add(virola);
  const yerba = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.01, 20), mat(0x6f8a2c, 0.9)); yerba.position.y = 0.136; g.add(yerba);
  const bombilla = new THREE.Group(); bombilla.position.set(0.012, 0.12, 0); bombilla.rotation.z = -0.32; g.add(bombilla);
  const metal = mat(0xd5d8de, 0.2, { metalness: 0.7 });
  const tubo = new THREE.Mesh(new THREE.CylinderGeometry(0.0065, 0.0065, 0.2, 8), metal); tubo.position.y = 0.09; bombilla.add(tubo);
  const pico = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.0065, 0.03, 8), metal); pico.position.y = 0.2; pico.rotation.z = 0.5; bombilla.add(pico);
  g.userData.punta = new THREE.Vector3(-0.045, 0.31, 0); // dónde va la boca al tomar (aprox., en el espacio del mate)
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}
// Termo genérico (cuerpo crema, tapa y pico navy). Origen en la base; ~0.36 de alto.
export function crearTermo(cuerpo = MARCA.cr, detalle = MARCA.navy2) {
  const g = new THREE.Group();
  const c = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.3, 24), mat(cuerpo, 0.4)); c.position.y = 0.15; g.add(c);
  const banda = new THREE.Mesh(new THREE.CylinderGeometry(0.057, 0.057, 0.03, 24), mat(MARCA.g, 0.45)); banda.position.y = 0.2; g.add(banda);
  const hombro = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.055, 0.03, 24), mat(detalle, 0.45)); hombro.position.y = 0.315; g.add(hombro);
  const pico = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.03, 0.05, 16), mat(detalle, 0.45)); pico.position.y = 0.355; g.add(pico);
  const asa = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.011, 8, 16, Math.PI), mat(detalle, 0.45)); asa.position.set(-0.07, 0.17, 0); asa.rotation.z = Math.PI / 2; g.add(asa);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

// variantes de Sofi que se probaron (05-11): A coleta alta, B coleta baja al costado (la elegida: la coleta se ve de frente), C media cola
// variantes de Gonzalo que se probaron contra la referencia (GONZALOTEST=1 node gen.mjs)
export const GONZALO_VARIANTES = {
  A: ELENCO.gonzalo,
  B: { ...ELENCO.gonzalo, barbaOpacidad: 0.7, barbaLarga: 0.8 },
  C: { ...ELENCO.gonzalo, barbaOpacidad: 0.35, barbaLarga: 0.3 },
};
export const SOFI_VARIANTES = {
  A: { ...ELENCO.sofi, peinado: "coletaAlta", camisa: MARCA.navy3, cuello: MARCA.g, franja: MARCA.g, pelo: 0x6b4429 },
  B: ELENCO.sofi,
  C: { ...ELENCO.sofi, peinado: "mediaCola", camisa: MARCA.cr, cuello: MARCA.g, franja: MARCA.g, pelo: 0x2e2220 },
};

// ---------- utilería de las-siete-y-cincuenta-y-nueve (08-11) ----------
// Mochila de oficina (cuerpo, bolsillo y tira de color). Origen en el centro de la espalda; se cuelga del `cuerpo`
// en (0, 0.3, -0.2) aprox. Mide ~0.36 de alto.
export function crearMochila(color = MARCA.navy3, tira = MARCA.g) {
  const g = new THREE.Group(), m = mat(color, 0.7), mt = mat(tira, 0.5);
  g.add(new THREE.Mesh(rbox(0.3, 0.38, 0.14, 0.05), m));
  const bol = new THREE.Mesh(rbox(0.22, 0.16, 0.06, 0.03), m); bol.position.set(0, -0.07, -0.08); g.add(bol);
  const t = new THREE.Mesh(rbox(0.23, 0.025, 0.065, 0.01), mt); t.position.set(0, 0.0, -0.08); g.add(t);
  for (const s of [-1, 1]) { const a = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.016, 6, 16, Math.PI * 0.9), mt); a.position.set(s * 0.1, 0.08, 0.1); a.rotation.set(0, Math.PI / 2, Math.PI * 0.55); g.add(a); }
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}
// Bolsa de papel crema con fuelle, doblez arriba y manijas verdes. Origen en la base, ~0.36 de alto. Acepta hijos.
export function crearBolsa(papel = 0xe6d9b8, manija = MARCA.g) {
  const g = new THREE.Group(), m = mat(papel, 0.95), m2 = mat(new THREE.Color(papel).multiplyScalar(0.84).getHex(), 0.95), mm = mat(manija, 0.5);
  const W = 0.27, H = 0.36, D = 0.16;
  const cuerpo = new THREE.Mesh(new THREE.BoxGeometry(W, H, D), m); cuerpo.position.y = H / 2; g.add(cuerpo);
  // fuelle: los pliegues hundidos a los costados y las arrugas verticales del papel
  for (const s of [-1, 1]) { const f = new THREE.Mesh(new THREE.BoxGeometry(0.008, H - 0.04, D * 0.55), m2); f.position.set(s * (W / 2 + 0.001), H / 2, 0); g.add(f); }
  for (const x of [-0.08, 0.035, 0.1]) for (const z of [-1, 1]) { const a = new THREE.Mesh(new THREE.BoxGeometry(0.004, H * 0.8, 0.003), m2); a.position.set(x, H * 0.45, z * (D / 2 + 0.001)); g.add(a); }
  // el borde de arriba doblado hacia afuera
  const bo = new THREE.Mesh(new THREE.BoxGeometry(W + 0.012, 0.03, D + 0.012), m2); bo.position.y = H - 0.015; g.add(bo);
  // la boca abierta (oscura) y las manijas de cordón verde
  const boca = new THREE.Mesh(new THREE.BoxGeometry(W - 0.02, 0.005, D - 0.02), mat(0x6b5a3a, 0.9)); boca.position.y = H - 0.02; g.add(boca);
  for (const z of [-1, 1]) { const a = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.009, 6, 18, Math.PI), mm); a.position.set(0, H, z * (D / 2 - 0.01)); g.add(a); }
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}
// Gancho de cortina: varilla navy larga con la punta en U. Origen en la punta (la U), la varilla sube por +y ~1.1.
export function crearGancho(color = MARCA.navy3) {
  const g = new THREE.Group(), m = mat(color, 0.4, { metalness: 0.3 });
  const v = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.1, 8), m); v.position.y = 0.6; g.add(v);
  const u = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.011, 6, 14, Math.PI), m); u.position.set(0.035, 0.05, 0); u.rotation.z = Math.PI; g.add(u);
  const p = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.05, 8), m); p.position.set(0.07, 0.07, 0); g.add(p);
  const mango = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.16, 10), mat(MARCA.g, 0.5)); mango.position.y = 1.1; g.add(mango);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}
// Lapicera (cuerpo navy, punta y tapa crema). Origen en el centro; larga en y (~0.15).
export function crearLapicera() {
  const g = new THREE.Group();
  const c = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.13, 8), mat(MARCA.navy3, 0.4)); g.add(c);
  const p = new THREE.Mesh(new THREE.ConeGeometry(0.008, 0.025, 8), mat(MARCA.cr2, 0.4)); p.position.y = -0.077; p.rotation.x = Math.PI; g.add(p);
  const cl2 = new THREE.Mesh(rbox(0.004, 0.04, 0.006, 0.002), mat(MARCA.g, 0.4)); cl2.position.set(0, 0.04, 0.01); g.add(cl2);
  return g;
}
// Campera colgada (de un gancho o de la mano): el torso vacío que cae con las mangas colgando. Origen en el gancho
// (arriba); cuelga hacia -y ~0.62. Mismo color/cierre/cuello que la opción `campera` del personaje.
export function crearCamperaColgada(k = { color: MARCA.navy3, cuello: MARCA.navy3, cierre: MARCA.g }) {
  const g = new THREE.Group(), m = mat(k.color, 0.75), mc = mat(k.cuello ?? k.color, 0.6), mz = mat(k.cierre ?? k.cuello ?? k.color, 0.5);
  const perfil = [[0.05, 0.0], [0.13, -0.03], [0.2, -0.1], [0.21, -0.3], [0.2, -0.5], [0.19, -0.56], [0.16, -0.58]].map(([r, y]) => new THREE.Vector2(r, y));
  const sh = new THREE.Mesh(new THREE.LatheGeometry(perfil, 24), m); sh.scale.z = 0.45; sh.material.side = THREE.DoubleSide; g.add(sh);
  const cu = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.025, 6, 18), mc); cu.rotation.x = Math.PI / 2; cu.position.y = -0.02; g.add(cu);
  const z = new THREE.Mesh(rbox(0.018, 0.55, 0.01, 0.004), mz); z.position.set(0, -0.3, 0.097); g.add(z);
  for (const s of [-1, 1]) {
    const man = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.5, 10), m); man.position.set(s * 0.22, -0.3, 0.02); man.rotation.z = s * 0.12; g.add(man);
    const pu = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.016, 6, 14), mz); pu.rotation.x = Math.PI / 2; pu.position.set(s * 0.25, -0.55, 0.02); g.add(pu);
  }
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

// ---------- utilería de que-en-paz-descanse (09-11) ----------
// Marta "de luto": vestido navy casi negro con cuello crema (sin delantal) y un broche verde chiquito (lo pone el reel).
export const MARTA_LUTO = { ...ELENCO.duena, camisa: MARCA.navy, cuello: MARCA.cr, cuelloBotones: false, delantal: null, delantalBorde: null,
  pollera: MARCA.navy, pantalon: MARCA.navy, zapatos: 0x1a1414, aros: MARCA.cr, mangas: "largas" };
// Un bizcocho suelto (para comer): tipo "med" (medialuna), "can" (cañoncito de dulce de leche) o "gra" (bizcocho de grasa).
// Origen en el centro. Medidas reales x ~1,3 (los personajes tienen cabeza grande).
export function crearBizcocho(tipo = "med") {
  const g = new THREE.Group();
  const dorado = mat(0xd99a4a, 0.45, { emissive: 0x3a1e05, emissiveIntensity: 0.15 }), claro = mat(0xeccb8a, 0.6), dulce = mat(0x7a3f1c, 0.35);
  if (tipo === "med") {
    // medialuna: arco grueso, más fino en las puntas, con las vueltas marcadas y brillo de almíbar
    const n = 7;
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1), a = -1.15 + u * 2.3, r = 0.03 * (1 - Math.pow(Math.abs(u - 0.5) * 2, 1.6) * 0.6);
      const s = new THREE.Mesh(G.esfera, i % 2 ? dorado : mat(0xc98a3c, 0.4)); s.position.set(Math.sin(a) * 0.055, 0, Math.cos(a) * 0.055 - 0.045); s.scale.set(r * 1.05, r * 0.85, r * 1.15); s.rotation.y = a; g.add(s);
    }
  } else if (tipo === "can") {
    // cañoncito: tubo de hojaldre (anillos) con el dulce de leche asomando por las dos puntas, azúcar arriba
    for (let i = 0; i < 5; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.012, 8, 16), i % 2 ? claro : dorado); t.position.x = -0.05 + i * 0.025; t.rotation.y = Math.PI / 2; g.add(t); }
    for (const s of [-1, 1]) { const d = new THREE.Mesh(G.esfera, dulce); d.position.x = s * 0.066; d.scale.set(0.012, 0.02, 0.02); g.add(d); }
    for (let i = 0; i < 6; i++) { const a = new THREE.Mesh(G.esferaLow, mat(0xffffff, 0.8)); a.position.set(-0.045 + i * 0.018, 0.036, (i % 2) * 0.006); a.scale.setScalar(0.004); g.add(a); }
  } else {
    // bizcocho de grasa: redondito y aplastado, con la tapa más tostada y una cruz marcada
    const b = new THREE.Mesh(G.esfera, claro); b.scale.set(0.042, 0.02, 0.042); g.add(b);
    const tapa = new THREE.Mesh(G.esfera, dorado); tapa.position.y = 0.006; tapa.scale.set(0.036, 0.016, 0.036); g.add(tapa);
    for (const r of [0, Math.PI / 2]) { const c = new THREE.Mesh(rbox(0.05, 0.004, 0.005, 0.002), mat(0x9c6a30, 0.6)); c.position.y = 0.022; c.rotation.y = r; g.add(c); }
  }
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}
// Bandeja ovalada de panadería (crema plateada mate) con una servilleta blanca a medias y bizcochos uruguayos:
// medialunas, cañoncitos de dulce de leche y bizcochos de grasa. Origen en la base. ~0,46 x 0,32.
export function crearBandejaBizcochos() {
  const g = new THREE.Group();
  const bm = mat(0xd9d7cf, 0.32, { metalness: 0.35 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.012, 40), bm); base.scale.set(0.24, 1, 0.16); base.position.y = 0.006; g.add(base);
  const borde = new THREE.Mesh(new THREE.TorusGeometry(1, 0.06, 6, 48), bm); borde.rotation.x = Math.PI / 2; borde.scale.set(0.24, 0.16, 0.25); borde.position.y = 0.016; g.add(borde);
  // servilleta: un cuadrado blanco girado, apenas levantado en una punta
  const sv = new THREE.Mesh(rbox(0.18, 0.004, 0.13, 0.002), mat(0xffffff, 0.85)); sv.position.set(0.05, 0.016, -0.01); sv.rotation.set(0, 0.6, 0.04); g.add(sv);
  const P = [["med", -0.12, 0.03, 0.4], ["med", -0.06, -0.06, -0.5], ["med", 0.04, 0.06, 2.4], ["can", 0.1, -0.04, 0.3], ["can", 0.14, 0.04, -0.2], ["gra", -0.15, -0.06, 0], ["gra", 0.0, -0.01, 0], ["gra", 0.06, 0.0, 0], ["med", 0.02, -0.07, 1.2]];
  g.userData.bizcochos = [];
  for (const [tp, x, z, r] of P) { const b = crearBizcocho(tp); b.position.set(x, tp === "gra" ? 0.035 : tp === "can" ? 0.05 : 0.04, z); b.rotation.y = r; g.add(b); g.userData.bizcochos.push(b); }
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}
// Pañuelo de tela crema con borde de puntilla. Origen en el centro; cuelga un poco (plano doblado).
export function crearPanuelo() {
  // tela blanca con puntilla crema en el borde, con pliegues (vértices ondulados) y una punta que cae
  const g = new THREE.Group();
  const cv = document.createElement("canvas"); cv.width = cv.height = 128; const x = cv.getContext("2d");
  x.fillStyle = "#ffffff"; x.fillRect(0, 0, 128, 128); x.fillStyle = "#e9e4cf";
  for (let i = 0; i < 16; i++) for (const [a, b] of [[i * 8 + 4, 4], [i * 8 + 4, 124], [4, i * 8 + 4], [124, i * 8 + 4]]) { x.beginPath(); x.arc(a, b, 4, 0, 7); x.fill(); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.95, side: THREE.DoubleSide });
  const tela = (w, h, amp, fase) => {
    const geo = new THREE.PlaneGeometry(w, h, 10, 8), pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) { const px = pos.getX(i), py = pos.getY(i); pos.setZ(i, amp * Math.sin(px * 70 + fase) + amp * 0.6 * Math.cos(py * 60) - (py / h) * (py / h) * 0.02); }
    geo.computeVertexNormals(); return geo;
  };
  const a = new THREE.Mesh(tela(0.12, 0.08, 0.005, 0), m); a.position.y = 0.02; a.rotation.z = 0.12; g.add(a);
  const b = new THREE.Mesh(tela(0.09, 0.07, 0.006, 1.3), m); b.position.set(0.01, -0.035, 0.01); b.rotation.set(-0.45, 0, -0.25); g.add(b);
  return g;
}
// Corona de flores de velorio: aro de hojas verde oscuro y navy con claveles blancos, crema y algún rojo apagado,
// sobre un trípode de madera; cinta crema cruzada con un texto (canvas). Origen en el piso, al pie del trípode;
// el aro (diámetro ~1) queda centrado en y = 1.0, mirando a +z.
export function crearCorona(texto = "ALMACÉN RUBÉN · Q.E.P.D.", fuente = '800 60px "Lexend", sans-serif') {
  const g = new THREE.Group();
  const aro = new THREE.Group(); aro.position.y = 1.0; g.add(aro);
  let s = 23; const az = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const hojas = [mat(0x3fa60a, 0.6), mat(0x2f7d0a, 0.6), mat(0x1f3254, 0.7)];
  const hojaG = new THREE.SphereGeometry(1, 8, 6);
  aro.add(new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.07, 10, 40), mat(0x245f0a, 0.8)));
  for (let i = 0; i < 90; i++) {
    const a = az() * Math.PI * 2, rr = 0.4 + (az() - 0.5) * 0.14;
    const h = new THREE.Mesh(hojaG, hojas[i % 3]); h.position.set(Math.cos(a) * rr, Math.sin(a) * rr, (az() - 0.3) * 0.08);
    h.scale.set(0.06, 0.025, 0.02); h.rotation.set(az() * 0.6, az() * 0.6, a + (az() - 0.5) * 1.4); aro.add(h);
  }
  const clavel = new THREE.IcosahedronGeometry(1, 1);
  const flores = [mat(0xffffff, 0.75, { flatShading: true }), mat(0xefeee5, 0.75, { flatShading: true }), mat(0xc7655b, 0.7, { flatShading: true })];
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2 + az() * 0.1, rr = 0.4 + (i % 2 ? 0.05 : -0.04);
    const f = new THREE.Mesh(clavel, flores[i % 9 === 4 ? 2 : i % 2]); f.position.set(Math.cos(a) * rr, Math.sin(a) * rr, 0.07);
    f.scale.setScalar(0.05 + az() * 0.012); f.rotation.set(az() * 3, az() * 3, az() * 3); aro.add(f);
  }
  // trípode
  const mad = mat(0x8a5a36, 0.6);
  for (const [x, z, rz, rx] of [[-0.32, 0.05, -0.17, 0.05], [0.32, 0.05, 0.17, 0.05], [0, -0.3, 0, -0.32]]) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 1.32, 8), mad); p.position.set(x / 2, 0.62, z / 2); p.rotation.set(rx, 0, rz); g.add(p);
  }
  // la cinta: banda crema cruzada apenas en diagonal sobre el aro, con el texto en navy
  const W = 1.12, H = 0.13;
  const cv = document.createElement("canvas"); cv.width = 2048; cv.height = Math.round(2048 * H / W); const x = cv.getContext("2d");
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, cv.width, cv.height);
  x.fillStyle = "#c7655b"; x.fillRect(0, 10, cv.width, 8); x.fillRect(0, cv.height - 18, cv.width, 8);
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle";
  let tam = 150; x.font = fuente.replace(/\d+px/, tam + "px"); while (x.measureText(texto).width > cv.width - 120 && tam > 40) { tam -= 4; x.font = fuente.replace(/\d+px/, tam + "px"); }
  x.fillText(texto, cv.width / 2, cv.height / 2 + 6);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const cm = new THREE.MeshStandardMaterial({ map: t, roughness: 0.7, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.25 });
  const cinta = new THREE.Mesh(rbox(W, H, 0.012, 0.004), [mat(0xefeee5), mat(0xefeee5), mat(0xefeee5), mat(0xefeee5), cm, mat(0xefeee5)]);
  cinta.position.set(0, -0.03, 0.15); cinta.rotation.z = 0.13; aro.add(cinta);
  // las puntas de la cinta que cuelgan
  // las puntas de la cinta que cuelgan, onduladas como tela (con el corte en V abajo)
  for (const sx of [-1, 1]) {
    const geo = new THREE.PlaneGeometry(0.1, 0.36, 2, 14), pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) { const py = pos.getY(i), px = pos.getX(i); const u = (0.18 - py) / 0.36; pos.setX(i, px + sx * 0.05 * Math.sin(u * 3.2)); pos.setZ(i, 0.025 * Math.sin(u * 5 + sx)); if (u > 0.97 && Math.abs(px) < 0.01) pos.setY(i, py + 0.035); }
    geo.computeVertexNormals();
    const p = new THREE.Mesh(geo, mat(0xefeee5, 0.7, { side: THREE.DoubleSide })); p.position.set(sx * 0.46, -0.24 + sx * 0.05, 0.13); p.rotation.z = sx * 0.1; aro.add(p);
  }
  g.userData.aro = aro; g.userData.cinta = cinta;
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}
// Celular: cuerpo redondeado con funda de color y pantalla (textura canvas, sin luz: se lee siempre). Mira a +z.
export function crearCelular(textura, funda = MARCA.navy3, W = 0.08, H = 0.162) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(rbox(W + 0.006, H + 0.006, 0.013, 0.012), mat(funda, 0.5)));
  const p = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.004, H - 0.006), new THREE.MeshBasicMaterial({ map: textura, toneMapped: false })); p.position.z = 0.0068; g.add(p);
  g.userData.pantalla = p;
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

// ---------- utilería del almacén (de reels/abren-hoy/assets/personajes.js, 05-11) ----------
const etiquetaTex = (w, h, dibujo) => {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const x = cv.getContext("2d");
  dibujo(x, w, h);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};
const LX = (peso, px) => `${peso} ${px}px "Lexend", sans-serif`;
const ajustar = (x, txt, peso, px, ancho) => { let s = px; x.font = LX(peso, s); while (x.measureText(txt).width > ancho && s > 10) { s -= 2; x.font = LX(peso, s); } return s; };
const sombra = (g) => { g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
const caras = (lado, frente, atras = lado) => [lado, lado, lado, lado, frente, atras]; // RoundedBox: [+x, -x, +y, -y, +z, -z]

// Paquete de yerba de 1 kg: ladrillo de papel vertical con el fuelle de arriba doblado hacia adelante.
export function crearYerba() {
  const g = new THREE.Group();
  const W = 0.16, H = 0.26, D = 0.09;
  const papel = mat(0xefeee5, 0.92);
  const frente = etiquetaTex(512, 832, (x, w, h) => {
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
    x.fillStyle = "#c7655b"; x.fillRect(0, 0, w, 150); x.fillRect(0, h - 90, w, 90);
    // hoja de yerba
    x.save(); x.translate(w / 2, 400); x.rotate(-0.5); x.fillStyle = "#4f7a2a"; x.beginPath(); x.ellipse(0, 0, 70, 150, 0, 0, Math.PI * 2); x.fill();
    x.strokeStyle = "#efeee5"; x.lineWidth = 9; x.beginPath(); x.moveTo(0, -140); x.lineTo(0, 150); x.stroke();
    for (const k of [-90, -40, 10, 60]) { x.beginPath(); x.moveTo(0, k); x.lineTo(48, k - 40); x.moveTo(0, k); x.lineTo(-48, k - 40); x.stroke(); }
    x.restore();
    x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle";
    ajustar(x, "YERBA", 900, 150, w - 50); x.fillText("YERBA", w / 2, 620);
    ajustar(x, "MATE", 900, 120, w - 80); x.fillText("MATE", w / 2, 730);
    x.fillStyle = "#efeee5"; x.font = LX(800, 70); x.fillText("1 kg", w / 2, 80);
  });
  const fm = new THREE.MeshStandardMaterial({ map: frente, roughness: 0.9 });
  const cuerpo = new THREE.Mesh(rbox(W, H, D, 0.008, 2), caras(papel, fm, fm)); cuerpo.position.y = H / 2; g.add(cuerpo);
  // fuelle: la parte de arriba aplastada y doblada hacia adelante
  const pliegue = new THREE.Mesh(rbox(W * 0.98, 0.07, 0.02, 0.006, 2), [papel, papel, papel, papel, new THREE.MeshStandardMaterial({ color: 0xc7655b, roughness: 0.9 }), papel]);
  pliegue.position.set(0, H + 0.006, D * 0.18); pliegue.rotation.x = 1.25; g.add(pliegue);
  const borde = new THREE.Mesh(rbox(W * 0.98, 0.012, D * 0.7, 0.004, 1), papel); borde.position.set(0, H + 0.004, -D * 0.12); g.add(borde);
  g.userData.tam = [W, H + 0.03, D];
  return sombra(g);
}

// Galletitas de agua: paquete tubular de celofán crema, acostado (eje x), las galletitas se marcan en anillos,
// los extremos plisados y retorcidos, banda roja con el nombre.
export function crearGalletitas() {
  const g = new THREE.Group();
  const L = 0.3, R = 0.055;
  const celo = new THREE.MeshPhysicalMaterial({ color: 0xe9e3cf, roughness: 0.32, clearcoat: 0.8, clearcoatRoughness: 0.25, metalness: 0 });
  // perfil con un anillo por galletita
  const pts = [];
  const N = 22, L0 = L * 0.86;
  pts.push(new THREE.Vector2(0.0001, -L0 / 2));
  for (let i = 0; i <= N * 4; i++) { const u = i / (N * 4); pts.push(new THREE.Vector2(R * (0.965 + 0.035 * Math.cos(u * N * Math.PI * 2)), -L0 / 2 + u * L0)); }
  pts.push(new THREE.Vector2(0.0001, L0 / 2));
  const tubo = new THREE.Mesh(new THREE.LatheGeometry(pts, 32), celo); tubo.rotation.z = Math.PI / 2; g.add(tubo);
  // banda roja con el nombre (cilindro abierto un poco más grande, solo al frente)
  // el texto corre a lo largo del tubo (eje v de la textura del cilindro)
  const banda = etiquetaTex(512, 1024, (x, w, h) => {
    x.fillStyle = "#c7655b"; x.fillRect(0, 0, w, h);
    x.save(); x.translate(w / 2, h / 2); x.rotate(Math.PI / 2);
    x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle";
    ajustar(x, "GALLETITAS", 900, 150, h * 0.86); x.fillText("GALLETITAS", 0, -60);
    ajustar(x, "DE AGUA", 800, 100, h * 0.6); x.fillText("DE AGUA", 0, 80);
    x.restore();
  });
  const bm = new THREE.MeshStandardMaterial({ map: banda, roughness: 0.45 });
  const b = new THREE.Mesh(new THREE.CylinderGeometry(R * 1.02, R * 1.02, L0 * 0.52, 32, 1, true, -1.25, 2.5), bm);
  b.rotation.set(0, 0, Math.PI / 2); b.rotation.y = 0; g.add(b);
  // la banda mira a +z: CylinderGeometry arranca en +z con thetaStart 0 → con el giro en z queda hacia +z
  // extremos plisados y retorcidos
  for (const s of [-1, 1]) {
    const c = new THREE.Mesh(new THREE.ConeGeometry(R * 0.95, 0.05, 10, 1, true), celo); c.rotation.z = -s * Math.PI / 2; c.position.x = s * (L0 / 2 + 0.022); g.add(c);
    const nudo = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.012, 0.03, 8), celo); nudo.rotation.z = Math.PI / 2; nudo.position.x = s * (L0 / 2 + 0.055); g.add(nudo);
  }
  g.position.y = 0; g.children.forEach((o) => (o.position.y += R));
  g.userData.tam = [L, 2 * R, 2 * R];
  return sombra(g);
}

// Dulce de leche: pote de plástico blanco levemente cónico, tapa navy, etiqueta mostaza.
export function crearDulceDeLeche() {
  const g = new THREE.Group();
  const H = 0.1, R0 = 0.05, R1 = 0.058;
  const blanco = mat(0xf6f5ef, 0.35);
  const pote = new THREE.Mesh(new THREE.CylinderGeometry(R1, R0, H, 32), blanco); pote.position.y = H / 2; g.add(pote);
  const tex = etiquetaTex(1024, 256, (x, w, h) => {
    x.fillStyle = "#d9a441"; x.fillRect(0, 0, w, h);
    x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle";
    ajustar(x, "DULCE DE LECHE", 900, 110, w * 0.48); x.fillText("DULCE DE LECHE", w / 2, h / 2 + 4);
  });
  const et = new THREE.Mesh(new THREE.CylinderGeometry(R1 * 0.995 + 0.002, R0 * 1.0 + 0.002 + (R1 - R0) * 0.15, H * 0.62, 32, 1, true), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 }));
  et.position.y = H * 0.48; et.rotation.y = -Math.PI / 2; g.add(et);
  const tapa = new THREE.Mesh(new THREE.CylinderGeometry(R1 + 0.005, R1 + 0.005, 0.018, 32), mat(0x16243d, 0.4)); tapa.position.y = H + 0.008; g.add(tapa);
  const aro = new THREE.Mesh(new THREE.TorusGeometry(R1 + 0.005, 0.004, 6, 32), mat(0x0b1220, 0.4)); aro.rotation.x = Math.PI / 2; aro.position.y = H + 0.002; g.add(aro);
  g.userData.tam = [2 * R1, H + 0.02, 2 * R1];
  return sombra(g);
}

// Fideos: paquete largo de spaghetti de plástico transparente, los fideos mostaza adentro, etiqueta crema/navy.
export function crearFideos() {
  const g = new THREE.Group();
  const W = 0.08, H = 0.3, D = 0.035;
  const fideosTex = etiquetaTex(128, 512, (x, w, h) => {
    x.fillStyle = "#d9a441"; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) { const xx = 3 + i * 4.8; x.fillStyle = i % 2 ? "#e8bb5c" : "#c08b2e"; x.fillRect(xx, 0, 2.2, h); }
  });
  const haz = new THREE.Mesh(rbox(W * 0.9, H * 0.94, D * 0.75, 0.01, 2), new THREE.MeshStandardMaterial({ map: fideosTex, roughness: 0.45 })); haz.position.y = H / 2; g.add(haz);
  const plast = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.12, transparent: true, opacity: 0.28, clearcoat: 1, depthWrite: false });
  const bolsa = new THREE.Mesh(rbox(W, H, D, 0.012, 2), plast); bolsa.position.y = H / 2; bolsa.renderOrder = 2; g.add(bolsa);
  const tex = etiquetaTex(256, 640, (x, w, h) => {
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
    x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 120); x.fillRect(0, h - 70, w, 70);
    x.save(); x.translate(w / 2, h / 2 + 30); x.rotate(-Math.PI / 2); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle";
    ajustar(x, "SPAGHETTI", 900, 150, h * 0.62); x.fillText("SPAGHETTI", 0, 0); x.restore();
    x.fillStyle = "#efeee5"; x.textAlign = "center"; x.font = LX(800, 54); x.fillText("500 g", w / 2, 80);
  });
  const et = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.92, H * 0.55), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 }));
  et.position.set(0, H * 0.52, D / 2 + 0.002); g.add(et);
  const cierre = new THREE.Mesh(rbox(W * 1.02, 0.014, D * 0.5, 0.004, 1), mat(0xdedcd2, 0.4)); cierre.position.y = H - 0.005; g.add(cierre);
  g.userData.tam = [W, H, D];
  return sombra(g);
}

// Maple de huevos: maple de cartón gris crema de 12 (3 x 4) con sus cúpulas y 12 huevos crema marrón claro.
export function crearMaple() {
  const g = new THREE.Group();
  const carton = mat(0xbdb6a3, 0.95), huevo = mat(0xe7cfa8, 0.55);
  const P = 0.058, NX = 4, NZ = 3;
  const W = NX * P + 0.02, D = NZ * P + 0.02;
  const base = new THREE.Mesh(rbox(W, 0.03, D, 0.008, 2), carton); base.position.y = 0.015; g.add(base);
  const copa = new THREE.SphereGeometry(0.028, 14, 8, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55);
  const ovo = new THREE.SphereGeometry(1, 18, 14);
  for (let i = 0; i < NX; i++) for (let k = 0; k < NZ; k++) {
    const x = (i - (NX - 1) / 2) * P, z = (k - (NZ - 1) / 2) * P;
    const c = new THREE.Mesh(copa, carton); c.position.set(x, 0.05, z); c.scale.set(1, 1.2, 1); g.add(c);
    const h = new THREE.Mesh(ovo, huevo); h.scale.set(0.022, 0.03, 0.022); h.position.set(x, 0.058, z); g.add(h);
  }
  // los conitos del medio (separadores) de cartón
  for (let i = 0; i < NX - 1; i++) for (let k = 0; k < NZ - 1; k++) { const s = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.05, 8), carton); s.position.set((i - (NX - 2) / 2) * P, 0.05, (k - (NZ - 2) / 2) * P); g.add(s); }
  g.userData.tam = [W, 0.09, D];
  return sombra(g);
}

// Bolsa de papel madera abierta arriba, con la boca doblada hacia afuera (las cosas asoman).
export function crearBolsaPapel() {
  const g = new THREE.Group();
  const W = 0.24, H = 0.28, D = 0.15, e = 0.006;
  const kraft = mat(0xc49a63, 0.95), kraftIn = mat(0x9c7442, 0.95, { side: THREE.DoubleSide });
  const pared = (w, h, d, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), kraft); m.position.set(x, y, z); g.add(m); return m; };
  pared(W, e, D, 0, e / 2, 0);
  pared(W, H, e, 0, H / 2, D / 2); pared(W, H, e, 0, H / 2, -D / 2);
  pared(e, H, D, W / 2, H / 2, 0); pared(e, H, D, -W / 2, H / 2, 0);
  const inside = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.01, H - 0.02), kraftIn); inside.position.set(0, H / 2, -D / 2 + 0.005); g.add(inside);
  // la boca doblada: un marco un poco más ancho
  for (const [w, d, x, z] of [[W + 0.012, 0.012, 0, D / 2 + 0.004], [W + 0.012, 0.012, 0, -D / 2 - 0.004], [0.012, D + 0.02, W / 2 + 0.004, 0], [0.012, D + 0.02, -W / 2 - 0.004, 0]]) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.04, d), kraft); m.position.set(x, H - 0.02, z); g.add(m);
  }
  // pliegues verticales del frente (líneas más oscuras)
  for (const s of [-1, 1]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.004, H * 0.9, 0.002), mat(0xa27a46, 0.95)); l.position.set(s * W * 0.32, H * 0.47, D / 2 + 0.004); g.add(l); }
  g.userData.tam = [W, H, D];
  return sombra(g);
}


// ---------- utilería de me-lo-guardas (09-11) ----------
// Papelito crema escrito a mano (Caveat 700, navy) con una tira de cinta amarillenta arriba. Origen en el centro;
// mira a +z. `lineas`: 1 o 2 renglones. W x H en metros (por defecto 0,17 x 0,11). Cargar Caveat antes (document.fonts).
export function crearPapelito(lineas, { W = 0.17, H = 0.11, inclina = 0, fuente = "Caveat", color = "#16243d", fondo = "#efeee5", tilde = false } = {}) {
  const g = new THREE.Group();
  const cw = 1024, ch = Math.round((cw * H) / W);
  const cv = document.createElement("canvas"); cv.width = cw; cv.height = ch; const x = cv.getContext("2d");
  x.fillStyle = fondo; x.fillRect(0, 0, cw, ch);
  // renglones apenas marcados (papel de almacén)
  x.strokeStyle = "rgba(22,36,61,0.10)"; x.lineWidth = 4;
  for (let y = ch * 0.3; y < ch; y += ch * 0.22) { x.beginPath(); x.moveTo(30, y); x.lineTo(cw - 30, y); x.stroke(); }
  x.fillStyle = color; x.textAlign = "center"; x.textBaseline = "middle";
  const n = lineas.length, alto = ch / (n + 0.6);
  lineas.forEach((l, i) => {
    let s = Math.round(alto * (fuente === "Caveat" ? 1.05 : 0.92)); const peso = fuente === "Caveat" ? 700 : 800;
    x.font = `${peso} ${s}px "${fuente}", sans-serif`;
    const max = cw * (tilde && i === 0 ? 0.78 : 0.9);
    while (x.measureText(l).width > max && s > 20) { s -= 4; x.font = `${peso} ${s}px "${fuente}", sans-serif`; }
    x.save(); x.translate(cw / 2 - (tilde && i === 0 ? 70 : 0), ch / 2 + (i - (n - 1) / 2) * alto * 0.98 + s * 0.06); x.rotate(inclina * (i % 2 ? -1 : 1));
    x.fillText(l, 0, 0); x.restore();
  });
  if (tilde) {
    // círculo verde con tilde navy a la derecha del primer renglón
    const cx = cw - 110, cy = ch / 2 - ((n - 1) / 2) * alto * 0.98;
    x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, cy, 70, 0, 7); x.fill();
    x.strokeStyle = "#0b1220"; x.lineWidth = 22; x.lineCap = "round"; x.lineJoin = "round";
    x.beginPath(); x.moveTo(cx - 36, cy + 2); x.lineTo(cx - 8, cy + 30); x.lineTo(cx + 38, cy - 28); x.stroke();
  }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  g.userData.lienzo = { cv, x, t };
  const fr = new THREE.MeshStandardMaterial({ map: t, roughness: 0.85, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.22 });
  const dorso = mat(0xe4e2d6, 0.9);
  const hoja = new THREE.Mesh(new THREE.BoxGeometry(W, H, 0.002), [dorso, dorso, dorso, dorso, fr, dorso]); g.add(hoja);
  const cinta = new THREE.Mesh(new THREE.BoxGeometry(W * 0.42, H * 0.2, 0.0025), new THREE.MeshStandardMaterial({ color: 0xf3e6a8, roughness: 0.3, transparent: true, opacity: 0.6, depthWrite: false }));
  cinta.position.set(0, H / 2 - H * 0.04, 0.0016); cinta.rotation.z = -0.06; g.add(cinta);
  g.userData.hoja = hoja; g.userData.cinta = cinta;
  hoja.castShadow = true;
  return g;
}
// Telaraña: hilos radiales y vueltas, tubos gruesos (que la compresión no los borre). En el plano XY, centro en el
// origen, radio ~r. userData.crecer(u) la hace aparecer desde el centro (0..1).
export function crearTelarana(r = 0.16, grosor = 0.0032, seed = 5) {
  const g = new THREE.Group();
  let s = seed; const az = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const m = new THREE.MeshStandardMaterial({ color: 0xf4f2e8, roughness: 0.5, emissive: 0xefeee5, emissiveIntensity: 0.35, transparent: true, opacity: 0.92 });
  const N = 7, ang = [], lar = [];
  for (let i = 0; i < N; i++) { ang.push(-0.25 + (i / (N - 1)) * (Math.PI * 0.5 + 0.5) + (az() - 0.5) * 0.15); lar.push(r * (0.8 + az() * 0.35)); }
  // abanico de 7 hilos (la telaraña de una esquina: del borde de la bolsa a la tabla)
  const radios = [];
  for (let i = 0; i < N; i++) {
    const p1 = new THREE.Vector3(Math.cos(ang[i]) * lar[i], Math.sin(ang[i]) * lar[i], 0);
    const tb = new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(0, 0, 0), p1), 1, grosor, 6), m); g.add(tb); radios.push(tb);
  }
  const vueltas = [];
  for (const k of [0.32, 0.58, 0.84]) {
    const pts = [];
    for (let i = 0; i < N; i++) {
      const a = ang[i], l = lar[i] * k;
      pts.push(new THREE.Vector3(Math.cos(a) * l, Math.sin(a) * l, 0));
      if (i < N - 1) { const a2 = (ang[i] + ang[i + 1]) / 2, l2 = ((lar[i] + lar[i + 1]) / 2) * k * 0.9; pts.push(new THREE.Vector3(Math.cos(a2) * l2, Math.sin(a2) * l2, 0)); }
    }
    const tb = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, grosor * 0.85, 6), m); g.add(tb); vueltas.push(tb);
  }
  g.userData.crecer = (u) => {
    radios.forEach((tb) => { tb.scale.setScalar(Math.max(0.001, Math.min(1, u * 1.6))); });
    vueltas.forEach((tb, i) => { const v = Math.min(1, Math.max(0, u * 1.6 - 0.3 - i * 0.2) / 0.5); tb.visible = v > 0.02; tb.scale.setScalar(Math.max(0.001, v)); });
  };
  return g;
}
// Zapallo entero (tipo kabutiá): verde oscuro con gajos marcados y manchas crema, cabito marrón. Origen en la base.
export function crearZapallo(R = 0.11) {
  const g = new THREE.Group();
  const verde = mat(0x2f5a2c, 0.6), mancha = mat(0xd9d2a6, 0.8), cabo = mat(0x6e4a2e, 0.8);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const gj = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), verde); gj.scale.set(R * 0.45, R * 0.66, R * 0.62);
    gj.position.set(Math.cos(a) * R * 0.52, R * 0.66, Math.sin(a) * R * 0.52); gj.rotation.y = -a; g.add(gj);
  }
  let s = 11; const az = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 9; i++) { const a = az() * Math.PI * 2, h = 0.25 + az() * 0.6; const mm = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), mancha); mm.scale.set(R * 0.12, R * 0.06, R * 0.03); mm.position.set(Math.cos(a) * R * 0.98, R * (0.3 + h * 0.7), Math.sin(a) * R * 0.98); mm.lookAt(mm.position.x * 3, mm.position.y, mm.position.z * 3); g.add(mm); }
  const c = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.07, R * 0.1, R * 0.3, 8), cabo); c.position.y = R * 1.32; c.rotation.z = 0.2; g.add(c);
  g.userData.tam = [2 * R, 1.4 * R, 2 * R];
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}
// Horma de queso envuelta en papel blanco, atada con hilo rojo apagado en cruz. Origen en la base.
export function crearQueso() {
  const g = new THREE.Group();
  const W = 0.2, H = 0.09, D = 0.14;
  const papel = mat(0xf7f6f0, 0.85), hilo = mat(0xc7655b, 0.6);
  const b = new THREE.Mesh(rbox(W, H, D, 0.025, 3), papel); b.position.y = H / 2; g.add(b);
  // los pliegues del papel en las puntas
  for (const sx of [-1, 1]) { const p = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.05, 4), papel); p.rotation.z = sx * Math.PI / 2; p.position.set(sx * (W / 2 + 0.012), H / 2, 0); p.scale.set(1, 1, 0.5); g.add(p); }
  const h1 = new THREE.Mesh(rbox(W + 0.006, H + 0.006, 0.008, 0.003, 1), hilo); h1.position.y = H / 2; g.add(h1);
  const h2 = new THREE.Mesh(rbox(0.008, H + 0.006, D + 0.006, 0.003, 1), hilo); h2.position.y = H / 2; g.add(h2);
  const moño = new THREE.Mesh(new THREE.TorusGeometry(0.018, 0.004, 6, 12), hilo); moño.position.set(0, H + 0.006, 0); moño.rotation.x = Math.PI / 2; g.add(moño);
  g.userData.tam = [W, H, D];
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}
// Pan flauta: largo, dorado, con los cortes en diagonal. Origen en el centro, a lo largo de x.
export function crearPanFlauta(L = 0.42) {
  const g = new THREE.Group();
  const dorado = mat(0xd39a4f, 0.55, { emissive: 0x3a1e05, emissiveIntensity: 0.12 }), corte = mat(0xf0d29a, 0.7);
  const p = new THREE.Mesh(new THREE.CapsuleGeometry(0.034, L - 0.07, 6, 16), dorado); p.rotation.z = Math.PI / 2; p.scale.set(1, 1, 0.85); g.add(p);
  for (let i = 0; i < 5; i++) { const c = new THREE.Mesh(rbox(0.06, 0.008, 0.02, 0.004, 1), corte); c.position.set(-L * 0.36 + i * L * 0.18, 0.031, 0); c.rotation.set(0, 0.6, 0); g.add(c); }
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}
// Estante GUARDADOS: laterales navy3, `ys.length` tablas de madera clara con frente navy3 que se pueden arquear
// (curvar(k): k en metros de flecha en el centro), y arriba un cartel de madera crema con "GUARDADOS" en navy.
// Origen: centro abajo, contra la pared (mira a +z). flecha(i, x) = cuánto baja la tabla i en la x local.
export function crearEstanteGuardados({ W = 1.5, D = 0.42, ys = [0.62, 1.15, 1.68], cartelY = 2.12, texto = "GUARDADOS" } = {}) {
  const g = new THREE.Group();
  const madera = mat(0xc89a64, 0.55), navy3 = mat(MARCA.navy3, 0.6);
  for (const sx of [-1, 1]) { const l = new THREE.Mesh(rbox(0.06, cartelY - 0.1, D + 0.02, 0.015), navy3); l.position.set(sx * (W / 2 + 0.03), (cartelY - 0.1) / 2, 0); g.add(l); }
  const tablas = [];
  for (const y of ys) {
    const geo = new THREE.BoxGeometry(W, 0.045, D, 24, 1, 1), frente = new THREE.BoxGeometry(W, 0.06, 0.03, 24, 1, 1);
    const t = new THREE.Mesh(geo, madera); t.position.set(0, y, 0); g.add(t);
    const f = new THREE.Mesh(frente, navy3); f.position.set(0, y - 0.005, D / 2 + 0.005); g.add(f);
    tablas.push({ t, f, y, p0: geo.attributes.position.array.slice(), q0: frente.attributes.position.array.slice() });
  }
  // el cartel de madera crema con letras navy (canvas), con dos cadenitas
  const cw = 2048, ch = 400;
  const cv = document.createElement("canvas"); cv.width = cw; cv.height = ch; const x = cv.getContext("2d");
  x.fillStyle = "#e9dcc0"; x.fillRect(0, 0, cw, ch);
  x.strokeStyle = "rgba(155,106,67,0.35)"; x.lineWidth = 6; for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(0, 30 + i * 44); x.bezierCurveTo(600, 20 + i * 44, 1300, 50 + i * 44, cw, 30 + i * 44); x.stroke(); }
  x.strokeStyle = "#0b1220"; x.lineWidth = 22; x.strokeRect(14, 14, cw - 28, ch - 28);
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle";
  let s = 260; x.font = `800 ${s}px "Lexend", sans-serif`; while (x.measureText(texto).width > cw - 160) { s -= 6; x.font = `800 ${s}px "Lexend", sans-serif`; }
  x.fillText(texto, cw / 2, ch / 2 + 14);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const cm = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.18 });
  const mc = mat(0xd9c7a0, 0.6);
  const CW = W * 0.86, CH = (CW * ch) / cw;
  const cartel = new THREE.Mesh(rbox(CW, CH, 0.04, 0.012), [mc, mc, mc, mc, cm, mc]); cartel.position.set(0, cartelY, 0.0); g.add(cartel);
  const frenteK = (u) => Math.sin(Math.PI * Math.min(1, Math.max(0, u)));
  const curvar = (k) => {
    for (const tb of tablas) for (const [m, p0] of [[tb.t, tb.p0], [tb.f, tb.q0]]) {
      const a = m.geometry.attributes.position;
      for (let i = 0; i < a.count; i++) { const px = p0[i * 3]; a.array[i * 3 + 1] = p0[i * 3 + 1] - k * frenteK(px / W + 0.5); }
      a.needsUpdate = true; m.geometry.computeVertexNormals();
    }
  };
  g.userData = { W, D, ys, tablas, cartel, curvar, flecha: (k, xl) => k * frenteK(xl / W + 0.5) };
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}

// ---------- utilería de el-audio (10-11) ----------
// Paquete de polenta de 1 kg (genérico, sin marca): ladrillo vertical mostaza con una banda crema al medio que dice
// "POLENTA" en Lexend 800 navy, la parte de arriba plegada. Origen en la base; mide ~0.21 de alto. Mira a +z.
export function crearPolenta() {
  const g = new THREE.Group();
  const W = 0.13, H = 0.2, D = 0.065;
  const papel = mat(0xd9a441, 0.85);
  const frente = etiquetaTex(512, 788, (x, w, h) => {
    x.fillStyle = "#d9a441"; x.fillRect(0, 0, w, h);
    x.fillStyle = "#efeee5"; x.fillRect(0, h * 0.36, w, h * 0.3);
    x.fillStyle = "#0b1220"; x.fillRect(0, h * 0.36 - 10, w, 10); x.fillRect(0, h * 0.66, w, 10);
    x.textAlign = "center"; x.textBaseline = "middle";
    ajustar(x, "POLENTA", 800, 150, w - 40); x.fillText("POLENTA", w / 2, h * 0.51 + 6);
    // granos de maíz (círculos crema) arriba, "1 kg" abajo
    x.fillStyle = "#f3d27a"; for (let i = 0; i < 9; i++) { x.beginPath(); x.arc(90 + (i % 3) * 60 + (i > 2 ? 30 : 0), 70 + Math.floor(i / 3) * 52, 22, 0, 7); x.fill(); }
    x.fillStyle = "#0b1220"; x.font = LX(800, 92); x.fillText("1 kg", w / 2, h * 0.84);
  });
  const fm = new THREE.MeshStandardMaterial({ map: frente, roughness: 0.8 });
  const cuerpo = new THREE.Mesh(rbox(W, H, D, 0.006, 2), caras(papel, fm, fm)); cuerpo.position.y = H / 2; g.add(cuerpo);
  const pliegue = new THREE.Mesh(rbox(W * 0.98, 0.04, 0.016, 0.005, 2), papel); pliegue.position.set(0, H + 0.004, D * 0.15); pliegue.rotation.x = 1.2; g.add(pliegue);
  g.userData.tam = [W, H + 0.02, D];
  return sombra(g);
}
// Reloj de pared redondo: marco navy, esfera crema con marcas navy, agujas navy gruesas y segundero verde.
// Mira a +z. poner(horas, minutos, segundos) gira las agujas. Radio ~0.2.
export function crearReloj(R = 0.2) {
  const g = new THREE.Group();
  const marco = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.05, 40).rotateX(Math.PI / 2), mat(MARCA.navy3, 0.45)); g.add(marco);
  const esf = etiquetaTex(512, 512, (x, w) => {
    x.fillStyle = "#efeee5"; x.beginPath(); x.arc(w / 2, w / 2, w / 2, 0, 7); x.fill();
    x.fillStyle = "#0b1220";
    for (let h = 0; h < 12; h++) { const a = (h / 12) * Math.PI * 2; x.save(); x.translate(w / 2 + Math.sin(a) * 200, w / 2 - Math.cos(a) * 200); x.rotate(a); x.fillRect(h % 3 ? -6 : -11, -22, h % 3 ? 12 : 22, h % 3 ? 34 : 46); x.restore(); }
  });
  const cara = new THREE.Mesh(new THREE.CircleGeometry(R * 0.86, 40), new THREE.MeshStandardMaterial({ map: esf, roughness: 0.5 })); cara.position.z = 0.026; g.add(cara);
  const aguja = (L, A, color, z) => { const p = new THREE.Group(); const m = new THREE.Mesh(rbox(A, L, 0.008, A / 2 - 0.001, 2), mat(color, 0.4)); m.position.y = L / 2 - A; p.add(m); p.position.z = z; g.add(p); return p; };
  const hor = aguja(R * 0.5, 0.026, MARCA.navy, 0.032), min = aguja(R * 0.74, 0.018, MARCA.navy, 0.04), seg = aguja(R * 0.78, 0.008, MARCA.g, 0.048);
  const eje = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.03, 16).rotateX(Math.PI / 2), mat(MARCA.navy, 0.4)); eje.position.z = 0.045; g.add(eje);
  g.userData.poner = (h, m, s = 0) => { hor.rotation.z = -((h % 12) + m / 60) / 12 * Math.PI * 2; min.rotation.z = -(m + s / 60) / 60 * Math.PI * 2; seg.rotation.z = -s / 60 * Math.PI * 2; };
  g.userData.poner(10, 15);
  return sombra(g);
}
// Vapor del mate: bocanadas crema semiopacas que suben ondulando (deterministas por t). Origen en la boca del mate.
// actualizar(t, intensidad 0..1).
export function crearVapor(N = 9) {
  const g = new THREE.Group();
  const geo = new THREE.SphereGeometry(1, 14, 10);
  const puffs = [];
  for (let i = 0; i < N; i++) {
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xf6f4ec, emissive: 0xefeee5, emissiveIntensity: 0.35, roughness: 1, transparent: true, opacity: 0.6, depthWrite: false }));
    m.castShadow = false; m.receiveShadow = false; g.add(m); puffs.push(m);
  }
  g.userData.actualizar = (t, k = 1) => {
    puffs.forEach((m, i) => {
      const f = (t * 0.55 + i / N) % 1;                     // fase de subida 0..1
      const cinta = i % 3;                                   // tres cintas que se cruzan
      const y = 0.01 + f * 0.19;
      const x = Math.sin(t * 2.2 + f * 5 + cinta * 2.1) * 0.025 * (0.4 + f) + (cinta - 1) * 0.012 - f * 0.05;   // se va hacia afuera (no por delante de la cara)
      const z = Math.cos(t * 1.7 + f * 4 + cinta) * 0.016 * (0.4 + f);
      m.position.set(x, y, z);
      const r = 0.014 + f * 0.03;
      m.scale.set(r, r * 1.25, r);
      m.material.opacity = k * 0.62 * Math.sin(Math.PI * Math.min(1, f * 1.15));
      m.visible = m.material.opacity > 0.02;
    });
  };
  return g;
}

// ---------- utilería de me-haces-precio (10-11) ----------
// Tablet en un atril (de reels/abren-hoy/assets/personajes.js): marco navy oscuro y pantalla con la textura que se le
// pase. La pantalla mira a +z y el atril la inclina hacia atrás.
export function crearTablet(textura, W = 0.26, H = 0.18, incl = 0.42) {
  const g = new THREE.Group();
  const marco = mat(0x0b1220, 0.35);
  const pivote = new THREE.Group(); pivote.position.set(0, 0.03, 0); pivote.rotation.x = -incl; g.add(pivote);
  const cuerpo = new THREE.Mesh(rbox(W, H, 0.012, 0.014, 3), marco); cuerpo.position.y = H / 2; pivote.add(cuerpo);
  const pant = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.92, H * 0.88), new THREE.MeshBasicMaterial({ map: textura, toneMapped: false }));
  pant.position.set(0, H / 2, 0.0065); pivote.add(pant);
  const atril = mat(0x2c4268, 0.5);
  const pata = new THREE.Mesh(rbox(W * 0.5, 0.012, 0.16, 0.005, 1), atril); pata.position.set(0, 0.006, -0.02); g.add(pata);
  const ha = Math.max(0.03, H * 0.55 * Math.cos(incl)), apoyo = new THREE.Mesh(rbox(W * 0.4, ha, 0.012, 0.005, 1), atril); apoyo.position.set(0, ha / 2, -H * 0.55 * Math.sin(incl) + 0.01); apoyo.rotation.x = -0.15; g.add(apoyo);
  const tope = new THREE.Mesh(rbox(W * 0.9, 0.02, 0.025, 0.006, 1), atril); tope.position.set(0, 0.012, 0.02); g.add(tope);
  g.userData.pantalla = pant; g.userData.pivote = pivote; g.userData.tam = [W, H];
  return sombra(g);
}
// Monedero de cuero marrón con boquilla de metal dorado (dos bolitas que cierran). Origen en la base de la bolsa;
// abrir(u) separa las dos mitades de la boquilla (0 cerrado, 1 abierto). ~0.11 de ancho.
export function crearMonedero(cuero = 0x6b3f2e) {
  const g = new THREE.Group(), mc = mat(cuero, 0.55), mo = mat(0xd9b04a, 0.25, { metalness: 0.75 });
  const cuerpo = new THREE.Mesh(G.esfera, mc); cuerpo.scale.set(0.058, 0.042, 0.028); cuerpo.position.y = 0.04; g.add(cuerpo);
  const costura = new THREE.Mesh(new THREE.TorusGeometry(1, 0.06, 6, 28, Math.PI), mat(new THREE.Color(cuero).multiplyScalar(0.7).getHex(), 0.6)); costura.scale.set(0.05, 0.034, 0.03); costura.position.set(0, 0.04, 0.0); costura.rotation.z = Math.PI; g.add(costura);
  const mitades = [-1, 1].map((s) => {
    const p = new THREE.Group(); p.position.set(0, 0.07, 0); g.add(p);
    const arco = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.0045, 6, 24, Math.PI), mo); arco.position.z = s * 0.006; p.add(arco);
    const tapa = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), mc); tapa.scale.set(0.05, 0.02, 0.012); tapa.position.set(0, 0.0, s * 0.012); p.add(tapa);
    const bola = new THREE.Mesh(G.esferaLow, mo); bola.scale.setScalar(0.0085); bola.position.set(s * 0.008, 0.052, s * 0.006); p.add(bola);
    return { p, s };
  });
  const boca = new THREE.Mesh(G.esferaLow, mat(0x2a1812, 0.9)); boca.scale.set(0.045, 0.004, 0.001); boca.position.y = 0.072; g.add(boca);
  g.userData.abrir = (u) => { for (const { p, s } of mitades) p.rotation.x = s * u * 0.9; boca.scale.z = 0.001 + u * 0.018; };
  g.userData.abrir(0);
  return sombra(g);
}
// Moneda genérica: disco dorado liso con el borde marcado y un "5" en relieve (geo del "5" aparte, ver tres.js).
// Origen en el centro, acostada (cara arriba). Radio ~0.024.
export function crearMoneda(geo5 = null, R = 0.024) {
  const g = new THREE.Group(), mo = mat(0xc9a24a, 0.3, { metalness: 0.7 }), mb = mat(0xa8842f, 0.35, { metalness: 0.7 });
  const d = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.006, 28), mo); g.add(d);
  const b = new THREE.Mesh(new THREE.TorusGeometry(R * 0.86, 0.0016, 4, 28), mb); b.rotation.x = Math.PI / 2; b.position.y = 0.0031; g.add(b);
  if (geo5) { const n = new THREE.Mesh(geo5, mb); n.rotation.x = -Math.PI / 2; n.position.y = 0.0032; g.add(n); }
  return sombra(g);
}
// Billete genérico de 200 (no copia ningún billete real): papel crema con guarda verde oscuro y "200" grande navy
// en las dos esquinas. Origen en el centro, acostado. 0.16 x 0.075.
export function crearBillete(W = 0.16, H = 0.075) {
  const tex = etiquetaTex(1024, 480, (x, w, h) => {
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
    x.strokeStyle = "#3fa60a"; x.lineWidth = 34; x.strokeRect(17, 17, w - 34, h - 34);
    x.lineWidth = 8; x.strokeRect(58, 58, w - 116, h - 116);
    // (me-haces-precio r2: el "200" grande al centro, que se lea desde el cenital)
    x.fillStyle = "#3fa60a"; x.beginPath(); x.ellipse(170, h / 2, 70, 70, 0, 0, 7); x.fill();
    x.fillStyle = "#efeee5"; x.beginPath(); x.ellipse(170, h / 2, 48, 48, 0, 0, 7); x.fill();
    x.fillStyle = "#0b1220"; x.textBaseline = "middle"; x.textAlign = "center"; x.font = LX(900, 270); x.fillText("200", w / 2 + 90, h / 2 + 12);
  });
  const fm = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }), dm = mat(0xe4e2d6, 0.9);
  const m = new THREE.Mesh(new THREE.BoxGeometry(W, 0.0015, H), [dm, dm, fm, dm, dm, dm]);
  const g = new THREE.Group(); g.add(m); return sombra(g);
}
// Latita redonda de galletitas vieja (navy3, sin marca) con tapa que se levanta (abrir(u) 0..1). Origen en la base.
// Adentro, monedas doradas. R ~0.075, alto ~0.07.
export function crearLatita(color = MARCA.navy3) {
  const g = new THREE.Group(), ml = mat(color, 0.35, { metalness: 0.4 }), mr = mat(0xc9ccd2, 0.3, { metalness: 0.6 }), mo = mat(0xc9a24a, 0.3, { metalness: 0.7 });
  const R = 0.075, H = 0.065;
  const c = new THREE.Mesh(new THREE.CylinderGeometry(R, R, H, 32, 1, true), ml); c.position.y = H / 2; c.material.side = THREE.DoubleSide; g.add(c);
  const fondo = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.004, 32), ml); fondo.position.y = 0.002; g.add(fondo);
  const franja = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.0015, R + 0.0015, 0.012, 32, 1, true), mat(MARCA.cr, 0.4)); franja.position.y = H * 0.45; g.add(franja);
  for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.004, 16), mo); m.position.set(Math.cos(i * 2.3) * 0.04 * (i % 3) / 2, H * 0.55 + (i % 2) * 0.004, Math.sin(i * 2.3) * 0.04 * (i % 3) / 2); m.rotation.set((i % 3) * 0.2, 0, (i % 2) * 0.25); g.add(m); }
  const tapaP = new THREE.Group(); tapaP.position.set(0, H, -R); g.add(tapaP);
  const tapa = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.004, R + 0.004, 0.012, 32), ml); tapa.position.set(0, 0.006, R); tapaP.add(tapa);
  const aro = new THREE.Mesh(new THREE.TorusGeometry(R + 0.004, 0.003, 6, 32), mr); aro.rotation.x = Math.PI / 2; aro.position.set(0, 0.0, R); tapaP.add(aro);
  g.userData.abrir = (u) => { tapaP.rotation.x = -u * 1.9; };
  g.userData.tapa = tapaP;
  return sombra(g);
}
// Banquito de madera: asiento redondo y cuatro patas con travesaños. Origen en el piso, al centro. Asiento a `alto`.
export function crearBanquito(alto = 0.62) {
  const g = new THREE.Group(), md = mat(0xb07a48, 0.6), mo = mat(0x8a5a36, 0.6);
  const as = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.165, 0.04, 28), md); as.position.y = alto - 0.02; g.add(as);
  for (let i = 0; i < 4; i++) {
    const a = Math.PI / 4 + (i * Math.PI) / 2, x = Math.cos(a) * 0.12, z = Math.sin(a) * 0.12;
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.021, alto - 0.04, 10), mo); p.position.set(x * 1.08, (alto - 0.04) / 2, z * 1.08); p.rotation.set(-z * 0.25, 0, x * 0.25); g.add(p);
  }
  for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2; const t = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.2, 8), mo); t.position.set(Math.cos(a + Math.PI / 4) * 0.093, alto * 0.38, Math.sin(a + Math.PI / 4) * 0.093); t.rotation.set(0, -a, Math.PI / 2); g.add(t); }
  return sombra(g);
}
// Lamparita colgante: cable navy, pantalla de chapa navy3 (cono abierto) y foco ámbar. Origen en el foco.
export function crearLamparita(cable = 0.6, foco = 0xe9a65a) {
  const g = new THREE.Group();
  const c = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, cable, 6), mat(MARCA.navy, 0.5)); c.position.y = 0.1 + cable / 2; g.add(c);
  const p = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.13, 24, 1, true), mat(MARCA.navy3, 0.45, { side: THREE.DoubleSide, metalness: 0.3 })); p.position.y = 0.05; g.add(p);
  const borde = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.008, 6, 24), mat(MARCA.cr2, 0.4)); borde.rotation.x = Math.PI / 2; borde.position.y = -0.015; g.add(borde);
  const f = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 12), new THREE.MeshBasicMaterial({ color: foco })); f.position.y = -0.01; g.add(f);
  g.userData.foco = f;
  return g;
}

// ---------- utilería de anotamelo (12-11): la libreta del fiado, el lápiz que se gasta, el almanaque ----------
const GRAFITO = "#3a3f4a";
const CAVEAT = (px, peso = 700) => `${peso} ${px}px "Caveat", cursive`;
// Lápiz hexagonal de toda la vida: cuerpo mostaza, virola gris, goma rojo apagado, punta de madera clara con grafito.
// Eje +y: la goma en y = 0, la punta en y = largo. setLargo(L) lo acorta desde la punta (goma y virola no cambian).
export function crearLapiz(largo = 0.24, R = 0.0135) {
  const g = new THREE.Group();
  const goma = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.96, R * 0.96, 0.022, 14), mat(MARCA.red, 0.7)); goma.position.y = 0.011; g.add(goma);
  const virola = new THREE.Mesh(new THREE.CylinderGeometry(R * 1.07, R * 1.07, 0.018, 14), mat(0xb9bcc2, 0.3, { metalness: 0.6 })); virola.position.y = 0.031; g.add(virola);
  for (const y of [0.025, 0.037]) { const a = new THREE.Mesh(new THREE.TorusGeometry(R * 1.07, 0.0014, 4, 14), mat(0x8d9096, 0.3, { metalness: 0.6 })); a.rotation.x = Math.PI / 2; a.position.y = y; g.add(a); }
  const cuerpo = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 1, 6), mat(0xd9a441, 0.5)); g.add(cuerpo);
  const madera = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.32, R * 0.98, 0.034, 6), mat(0xe2bf8c, 0.75)); g.add(madera);
  const grafito = new THREE.Mesh(new THREE.ConeGeometry(R * 0.32, 0.011, 8), mat(0x2a2f3a, 0.35)); g.add(grafito);
  const BASE = 0.04, PUNTA = 0.034 + 0.011;
  g.userData.setLargo = (L) => {
    const lb = Math.max(0.003, L - BASE - PUNTA);
    cuerpo.scale.y = lb; cuerpo.position.y = BASE + lb / 2;
    madera.position.y = BASE + lb + 0.017; grafito.position.y = BASE + lb + 0.034 + 0.0055;
    g.userData.largo = BASE + lb + PUNTA;
  };
  g.userData.setLargo(largo);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}
// Sacapuntas de metal plateado (sin marca): bloque con el agujero cónico de un lado y la cuchilla arriba. Origen en
// la base; el agujero mira a +x. ~0.05 de largo.
export function crearSacapuntas() {
  const g = new THREE.Group(), me = mat(0xc4c8ce, 0.28, { metalness: 0.75 }), os = mat(0x2a2f3a, 0.6);
  const b = new THREE.Mesh(rbox(0.05, 0.026, 0.032, 0.006), me); b.position.y = 0.013; g.add(b);
  const ag = new THREE.Mesh(new THREE.CircleGeometry(0.0105, 18), os); ag.position.set(0.0251, 0.013, 0); ag.rotation.y = Math.PI / 2; g.add(ag);
  const cu = new THREE.Mesh(rbox(0.034, 0.003, 0.02, 0.001, 1), mat(0x8d9096, 0.2, { metalness: 0.8 })); cu.position.set(0.0, 0.0275, 0.0); g.add(cu);
  const to = new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.0025, 0.004, 10), os); to.position.set(-0.012, 0.03, 0); g.add(to);
  for (const s of [-1, 1]) { const r = new THREE.Mesh(rbox(0.04, 0.012, 0.002, 0.001, 1), mat(0x9a9ea5, 0.35, { metalness: 0.7 })); r.position.set(-0.002, 0.013, s * 0.0165); g.add(r); }
  g.userData.boca = new THREE.Vector3(0.026, 0.013, 0);
  return sombra(g);
}
// Viruta de sacapuntas: un rizo de madera clara con el borde mostaza (de la pintura del lápiz). Origen en el centro.
export function crearViruta(k = 0) {
  const g = new THREE.Group();
  const r = 0.008 + (k % 3) * 0.0025;
  const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.0032, 5, 14, Math.PI * (1.25 + (k % 2) * 0.4)), mat(0xe2bf8c, 0.8));
  m.scale.z = 0.35; g.add(m);
  const b = new THREE.Mesh(new THREE.TorusGeometry(r + 0.0028, 0.0013, 4, 14, Math.PI * (1.25 + (k % 2) * 0.4)), mat(0xd9a441, 0.6)); b.scale.z = 0.4; g.add(b);
  return g;
}

// La página de la libreta (canvas 1024 x 1340: renglones celeste pálido de 6 px, margen rojo apagado, letra Caveat
// grafito). `renglones`: [{ t: texto, y: renglón (0 = el primero), x?, px?, rot?, k? (0..1 cuánto está escrito) }].
// `extra(x, w, h)` dibuja lo que haga falta encima (la mancha de mate, garabatos). fondo: "hoja" o "carton".
export const PAG = { W: 1024, H: 1340, R0: 270, DR: 152, MX: 150 };
export function dibujarPagina(x, renglones = [], { fondo = "hoja", extra = null, cabecera = null } = {}) {
  const { W, H, R0, DR, MX } = PAG;
  x.save();
  x.fillStyle = fondo === "carton" ? "#d6cfb6" : "#f4f2e8"; x.fillRect(0, 0, W, H);
  if (fondo === "hoja") {
    x.fillStyle = "#b9cde0"; for (let y = R0; y < H - 30; y += DR) x.fillRect(0, y, W, 6);
    x.fillStyle = "#c7655b"; x.fillRect(MX - 22, 0, 6, H);
    // los agujeritos de la espiral arriba
    x.fillStyle = "#d9d7c9"; for (let i = 0; i < 15; i++) { x.beginPath(); x.arc(52 + i * 65, 38, 13, 0, 7); x.fill(); }
  } else {
    x.fillStyle = "rgba(120,100,60,0.18)"; for (let i = 0; i < 40; i++) x.fillRect((i * 263) % W, (i * 151) % H, 3, 90);
  }
  if (cabecera) { x.fillStyle = GRAFITO; x.font = CAVEAT(96); x.textBaseline = "alphabetic"; x.fillText(cabecera, MX, R0 - 26); x.fillRect(MX, R0 - 14, x.measureText(cabecera).width, 6); }
  x.fillStyle = GRAFITO; x.textBaseline = "alphabetic"; x.textAlign = "left";
  for (const r of renglones) {
    const px = r.px ?? 118, k = r.k ?? 1;
    if (k <= 0) continue;
    x.save();
    x.font = CAVEAT(px);
    const X = r.x ?? MX, Y = R0 + r.y * DR - 14;
    x.translate(X, Y); x.rotate(r.rot ?? 0);
    const w = x.measureText(r.t).width;
    if (k < 1) { x.beginPath(); x.rect(-10, -px * 1.2, (w + 20) * k, px * 1.6); x.clip(); }
    x.fillText(r.t, 0, 0);
    x.restore();
  }
  if (extra) extra(x, W, H);
  x.restore();
}
// La libreta del fiado: tapa dura navy3 con los cantos gastados (crema2), espiral metálica ARRIBA (anillos que se ven
// de a uno), hojas crema con renglones y margen rojo apagado, etiqueta crema torcida "FIADO" en la tapa.
// Origen: el centro de la línea de la espiral, sobre la mesa. La hoja abierta va hacia +z desde la espiral (el texto
// se lee con la espiral arriba, mirando desde +z). Estados (se ponen con poner()):
//   T: grosor del taco de hojas de abajo · T2: grosor de lo que se dio vuelta (tapa + hojas pasadas)
//   tapa: 0 cerrada (encima), 1 abierta (acostada detrás de la espiral, del lado -z)
//   hoja: -1 sin hoja pasando; 0..1 una hoja que pasa de abajo hacia atrás por la espiral
//   gorda: 0..1 hojas que asoman y la gomita
export function crearLibretaFiado({ W = 0.27, H = 0.35, paginaTex = null, hojaTex = null, hojaDorsoTex = null, contraTex = null } = {}) {
  const g = new THREE.Group();
  const navy3 = mat(MARCA.navy3, 0.62), canto = mat(MARCA.cr2, 0.8), hoja = mat(0xf4f2e8, 0.85), metal = mat(0xc9ccd2, 0.25, { metalness: 0.7 });
  // abajo: contratapa + taco de hojas (se escala en y) + la página de arriba (plano con textura)
  const contra = new THREE.Mesh(rbox(W + 0.012, 0.005, H + 0.01, 0.002, 2), navy3); contra.position.set(0, 0.0025, H / 2 + 0.006); g.add(contra);
  const taco = new THREE.Mesh(new THREE.BoxGeometry(W, 1, H), hoja); taco.position.set(0, 0, H / 2 + 0.008); g.add(taco);
  const pagina = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshStandardMaterial({ map: paginaTex, roughness: 0.85, polygonOffset: true, polygonOffsetFactor: -2 }));
  pagina.rotation.x = -Math.PI / 2; pagina.position.set(0, 0, H / 2 + 0.008); g.add(pagina);
  // el interior de la contratapa (se ve cuando ya no quedan hojas)
  const contraIn = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshStandardMaterial({ map: contraTex, roughness: 0.9 }));
  contraIn.rotation.x = -Math.PI / 2; contraIn.position.set(0, 0.0055, H / 2 + 0.008); contraIn.visible = false; g.add(contraIn);
  // hojas que asoman por abajo (gorda) y puntas dobladas
  const asoman = new THREE.Group(); g.add(asoman);
  for (let i = 0; i < 6; i++) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(W * (0.25 + (i % 3) * 0.12), 0.0015, 0.03), hoja);
    p.position.set((i - 2.5) * W * 0.13, 0.004 + i * 0.004, H + 0.012 + (i % 2) * 0.008); p.rotation.y = ((i * 37) % 9 - 4) * 0.03; asoman.add(p);
  }
  // atrás: lo que se dio vuelta (tapa + hojas pasadas), pivote en la espiral
  const atras = new THREE.Group(); g.add(atras);
  const atrasTaco = new THREE.Mesh(new THREE.BoxGeometry(W, 1, H), hoja); atras.add(atrasTaco);
  const tapaTex = etiquetaTex(1024, 1330, (x, w, h) => {
    x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h);
    // cantos gastados
    x.fillStyle = "#d9d7c9"; for (const [cx, cy] of [[0, h], [w, h]]) { x.beginPath(); x.arc(cx, cy, 70, 0, 7); x.fill(); }
    x.fillStyle = "rgba(217,215,201,0.5)"; x.fillRect(0, h - 18, w, 18); x.fillRect(0, 0, 14, h); x.fillRect(w - 14, 0, 14, h);
    // la etiqueta crema torcida "FIADO"
    x.save(); x.translate(w / 2, h * 0.5); x.rotate(-0.07);
    x.fillStyle = "#efeee5"; x.fillRect(-300, -140, 600, 280);
    x.strokeStyle = "#b9cde0"; x.lineWidth = 5; x.strokeRect(-282, -122, 564, 244);
    x.fillStyle = GRAFITO; x.font = CAVEAT(220); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("FIADO", 0, 14);
    x.restore();
  });
  const tapaM = new THREE.MeshStandardMaterial({ map: tapaTex, roughness: 0.62 });
  const tapa = new THREE.Mesh(rbox(W + 0.012, 0.005, H + 0.01, 0.002, 2), [navy3, navy3, tapaM, navy3, navy3, navy3]); atras.add(tapa);
  // la hoja que pasa (dos caras), pivote en la espiral
  const hojaP = new THREE.Group(); g.add(hojaP);
  const hf = new THREE.Mesh(new THREE.PlaneGeometry(W, H, 1, 6), new THREE.MeshStandardMaterial({ map: hojaTex, roughness: 0.85, side: THREE.FrontSide }));
  const hb = new THREE.Mesh(new THREE.PlaneGeometry(W, H, 1, 6), new THREE.MeshStandardMaterial({ map: hojaDorsoTex, color: hojaDorsoTex ? 0xffffff : 0xf4f2e8, roughness: 0.85, side: THREE.FrontSide }));
  for (const [m, s] of [[hf, 1], [hb, -1]]) { m.rotation.x = -Math.PI / 2 * s; m.position.z = H / 2; if (s < 0) m.rotation.z = Math.PI; hojaP.add(m); }
  // la curva de la hoja que pasa (se dobla un poco en el medio del giro)
  const curvar = (k) => { for (const m of [hf, hb]) { const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const v = (p.getY(i) / H) + 0.5; p.setZ(i, Math.sin(v * Math.PI) * 0.05 * k * (m === hf ? 1 : -1)); } p.needsUpdate = true; } };
  // la espiral: anillos de a uno
  const espiral = new THREE.Group(); g.add(espiral);
  const n = Math.round(W / 0.019);
  for (let i = 0; i < n; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(1, 0.11, 6, 16), metal); r.rotation.y = Math.PI / 2; r.position.x = -W / 2 + 0.012 + (i * (W - 0.024)) / (n - 1); espiral.add(r); }
  // la gomita crema2 cruzada (cuando está cerrada y gorda)
  const gomita = new THREE.Group(); g.add(gomita);
  const gm = mat(0xd9c9a8, 0.6);
  for (const y of [1, -1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.004, H + 0.03), gm); b.userData.y = y; gomita.add(b); }
  for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.012, 1, 0.004), gm); b.userData.s = s; gomita.add(b); }
  g.userData = {
    W, H, pagina, contraIn, hojaP, hf, hb, tapa, atras,
    // poner el estado (ver arriba)
    poner({ T = 0.012, T2 = 0.008, tapa: ta = 1, hoja: ho = -1, gorda = 0, sinHojas = false }) {
      taco.scale.y = Math.max(0.0005, T); taco.position.y = 0.005 + T / 2;
      pagina.position.y = 0.005 + T + 0.0004; pagina.visible = !sinHojas;
      contraIn.visible = sinHojas;
      taco.visible = !sinHojas;
      const top = sinHojas ? 0.0056 : 0.005 + T;
      // lo de atrás: cerrado (ta = 0) encima del taco; abierto (ta = 1) acostado detrás, del lado -z, sobre la mesa
      const a = Math.PI * eio(cl(ta));
      atras.position.set(0, top + (T2 + 0.005 - top) * (a / Math.PI), 0);
      atras.rotation.set(-a, 0, 0);
      atrasTaco.scale.y = Math.max(0.0005, T2); atrasTaco.position.set(0, T2 / 2, H / 2 + 0.008);
      tapa.position.set(0, T2 + 0.0025, H / 2 + 0.006);
      // la hoja que pasa
      hojaP.visible = ho >= 0 && ho <= 1;
      if (hojaP.visible) { const u = eio(cl(ho)); hojaP.position.set(0, top + 0.001, 0); hojaP.rotation.set(-Math.PI * u, 0, 0); curvar(Math.sin(Math.PI * u)); }
      // espiral: rodea el taco entero (radio según el grosor)
      const R = Math.max(0.011, (Math.max(top, T2 + 0.005) + 0.006) / 2 + 0.004);
      espiral.children.forEach((r) => { r.scale.setScalar(R); r.position.y = R * 0.85; r.position.z = 0.002; });
      asoman.visible = gorda > 0.01; asoman.position.y = T * 0.2; asoman.scale.set(1, 1, 1);
      gomita.visible = gorda > 0.5 && ta < 0.01;
      const altoT = top + T2 + 0.006;
      gomita.children.forEach((b) => {
        if (b.userData.y !== undefined) { b.position.set(W * 0.42, b.userData.y > 0 ? altoT + 0.002 : -0.002, H / 2 + 0.006); }
        else { b.scale.y = altoT + 0.004; b.position.set(W * 0.42, altoT / 2, b.userData.s > 0 ? H + 0.024 : -0.012); }
      });
    },
  };
  g.userData.poner({});
  return sombra(g);
}
// Taco de almanaque de pared: tablita de cartón navy3 con su colgante y un bloque de hojas crema; el número del día
// en Lexend 900 navy grande y "MES" arriba en chico. La hoja de arriba se arranca y vuela (hojaVuela).
// Origen: el centro de la tablita, mira a +z. dia(n, { cobrar }) cambia la hoja de arriba.
export function crearAlmanaque() {
  const g = new THREE.Group();
  const W = 0.34, Hb = 0.5;
  const tabla = new THREE.Mesh(rbox(W, Hb, 0.012, 0.012), mat(MARCA.navy3, 0.6)); g.add(tabla);
  const filete = new THREE.Mesh(rbox(W - 0.04, 0.05, 0.004, 0.003, 1), mat(MARCA.g, 0.5)); filete.position.set(0, Hb / 2 - 0.06, 0.008); g.add(filete);
  const clavo = new THREE.Mesh(new THREE.SphereGeometry(0.01, 10, 8), mat(0x9a9ea5, 0.3, { metalness: 0.6 })); clavo.position.set(0, Hb / 2 + 0.05, 0.0); g.add(clavo);
  for (const s of [-1, 1]) { const h = new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.0025, 0.08, 6), mat(0x9a9ea5, 0.3, { metalness: 0.6 })); h.position.set(s * 0.025, Hb / 2 + 0.02, 0.002); h.rotation.z = s * 0.6; g.add(h); }
  const HW = 0.28, HH = 0.34, Y0 = -0.05;
  const bloque = new THREE.Mesh(new THREE.BoxGeometry(HW, HH, 0.03), mat(0xe9e6da, 0.85)); bloque.position.set(0, Y0, 0.021); g.add(bloque);
  const tex = {};
  const hojaTex = (n, cobrar) => (tex[`${n}|${cobrar}`] ??= etiquetaTex(560, 680, (x, w, h) => {
    x.fillStyle = "#f4f2e8"; x.fillRect(0, 0, w, h);
    x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, 120);
    x.fillStyle = "#efeee5"; x.font = LX(800, 70); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("MES", w / 2, 64);
    x.fillStyle = "#0b1220"; x.font = LX(900, 380); x.fillText(String(n), w / 2, 410);
    if (cobrar) {
      x.strokeStyle = "#c7655b"; x.lineWidth = 22; x.lineCap = "round";
      x.beginPath(); x.ellipse(w / 2 + 4, 408, 238, 196, -0.08, 0.25, Math.PI * 2 + 0.05); x.stroke();
      x.save(); x.translate(w / 2, 640); x.rotate(-0.05); x.fillStyle = "#c7655b"; x.font = CAVEAT(118); x.fillText("COBRAR", 0, -10); x.restore();
    }
  }));
  const arriba = new THREE.Mesh(new THREE.PlaneGeometry(HW, HH), new THREE.MeshStandardMaterial({ map: hojaTex(1), roughness: 0.8 })); arriba.position.set(0, Y0, 0.0365); g.add(arriba);
  // la hoja que vuela: pivote en el borde de arriba del bloque
  const vuela = new THREE.Group(); vuela.position.set(0, Y0 + HH / 2, 0.037); g.add(vuela);
  const vm = new THREE.Mesh(new THREE.PlaneGeometry(HW, HH), new THREE.MeshStandardMaterial({ map: hojaTex(1), roughness: 0.8, side: THREE.DoubleSide })); vm.position.y = -HH / 2; vuela.add(vm);
  g.userData = {
    W, Hb, hojaTex,
    dia(n, cobrar = false) { arriba.material.map = hojaTex(n, cobrar); },
    // la hoja `n` (la de antes) arrancándose: u 0..1 (se dobla hacia arriba, se suelta y cae girando de costado)
    vuela(n, u, lado = 1) {
      vuela.visible = u > 0 && u < 1;
      if (!vuela.visible) return;
      vm.material.map = hojaTex(n);
      const a = eio(cl(u / 0.35)), b = cl((u - 0.35) / 0.65);
      vuela.position.set(lado * b * 0.32, Y0 + HH / 2 - b * b * 0.75, 0.037 + b * 0.12 + a * 0.02);
      vuela.rotation.set(-a * 1.1 - b * 0.8, lado * b * 1.6, lado * b * 2.2);
    },
  };
  return sombra(g);
}
// Diario doblado en cuatro (sin cabezal de ningún diario real): columnas de texto gris simuladas y el recuadro
// CRUCIGRAMA con la grilla navy. Origen en el centro, acostado (mira a +y). letras(n): cuántas letras de FIADO van.
export function crearDiario() {
  const W = 0.36, H = 0.27;
  const cv = document.createElement("canvas"); cv.width = 1200; cv.height = 900; const x = cv.getContext("2d");
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const CX = 470, CY = 260, CS = 108;
  const dibujar = (nl) => {
    x.fillStyle = "#e4e0cf"; x.fillRect(0, 0, 1200, 900);
    x.fillStyle = "#9a978a"; for (let c = 0; c < 2; c++) for (let i = 0; i < 26; i++) x.fillRect(40 + c * 190, 60 + i * 31, 160 - ((i * 7 + c * 3) % 5) * 14, 14);
    x.fillStyle = "#0b1220"; x.font = LX(900, 64); x.textAlign = "left"; x.textBaseline = "alphabetic"; x.fillText("CRUCIGRAMA", CX, 120);
    x.fillRect(CX, 140, 640, 8);
    // la grilla: 6 x 5 casillas, algunas negras
    const negras = new Set(["0,0", "5,0", "2,1", "0,3", "4,3", "5,4", "1,4", "3,4"]);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) {
      const X = CX + i * CS, Y = CY + j * CS;
      x.fillStyle = negras.has(`${i},${j}`) ? "#16243d" : "#f4f2e8"; x.fillRect(X, Y, CS, CS);
      x.strokeStyle = "#16243d"; x.lineWidth = 6; x.strokeRect(X, Y, CS, CS);
    }
    x.fillStyle = "#16243d"; x.font = LX(700, 26); for (const [i, j, n] of [[0, 2, 1], [1, 0, 2], [3, 0, 3]]) x.fillText(String(n), CX + i * CS + 8, CY + j * CS + 28);
    // FIADO en la fila 2 (horizontal 1), de la casilla 0 a la 4
    x.fillStyle = GRAFITO; x.textAlign = "center"; x.textBaseline = "middle";
    [..."FIADO"].forEach((l, i) => { if (i < nl) { x.save(); x.translate(CX + i * CS + CS / 2, CY + 2 * CS + CS / 2 + 6); x.rotate(((i * 13) % 5 - 2) * 0.04); x.font = CAVEAT(104); x.fillText(l, 0, 0); x.restore(); } });
    tex.needsUpdate = true;
  };
  dibujar(0);
  const g = new THREE.Group();
  const papel = new THREE.Mesh(new THREE.BoxGeometry(W, 0.008, H), [mat(0xd8d4c2, 0.9), mat(0xd8d4c2, 0.9), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }), mat(0xd8d4c2, 0.9), mat(0xd8d4c2, 0.9), mat(0xd8d4c2, 0.9)]);
  papel.position.y = 0.004; g.add(papel);
  // el doblez (un lomo un poco más grueso de un lado)
  const lomo = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, H, 8), mat(0xd8d4c2, 0.9)); lomo.rotation.x = Math.PI / 2; lomo.position.set(-W / 2, 0.005, 0); g.add(lomo);
  let nl0 = -1;
  // casilla i de FIADO en coordenadas del diario (para que la punta del lápiz vaya ahí)
  const casilla = (i) => new THREE.Vector3(((CX + i * CS + CS / 2) / 1200 - 0.5) * W, 0.009, ((CY + 2 * CS + CS / 2) / 900 - 0.5) * H);
  g.userData = { letras(n) { if (n !== nl0) { nl0 = n; dibujar(n); } }, casilla, W, H };
  return sombra(g);
}
// Caja registradora chica genérica: cuerpo navy3, teclas crema, visor y cajón. Origen en la base.
export function crearCaja() {
  const g = new THREE.Group(), n3 = mat(MARCA.navy3, 0.5), cr = mat(MARCA.cr, 0.6);
  const c = new THREE.Mesh(rbox(0.34, 0.12, 0.3, 0.02), n3); c.position.y = 0.06; g.add(c);
  const tp = new THREE.Mesh(rbox(0.3, 0.06, 0.2, 0.02), n3); tp.position.set(0, 0.14, -0.03); tp.rotation.x = -0.35; g.add(tp);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const k = new THREE.Mesh(rbox(0.04, 0.014, 0.035, 0.005, 1), cr); k.position.set(-0.075 + i * 0.05, 0.172 - j * 0.017, 0.0 - j * 0.045 + 0.02); k.rotation.x = -0.35; g.add(k); }
  const vis = new THREE.Mesh(rbox(0.14, 0.06, 0.03, 0.008), mat(MARCA.navy, 0.4)); vis.position.set(0, 0.21, -0.12); g.add(vis);
  const vv = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.04), new THREE.MeshBasicMaterial({ color: MARCA.g, toneMapped: false })); vv.position.set(0, 0.21, -0.104); g.add(vv);
  const caj = new THREE.Mesh(rbox(0.3, 0.05, 0.02, 0.006), mat(MARCA.cr2, 0.6)); caj.position.set(0, 0.035, 0.152); g.add(caj);
  return sombra(g);
}
// Decal escrito a mano sobre la piel de una superficie de revolución (antebrazo): un trozo de cilindro abierto con
// textura transparente (renglones en Caveat grafito). `lineas`: [[texto, px, subrayado?]], de arriba (muñeca) a abajo.
export function crearDecalAntebrazo(lineas, { r = 0.0505, largo = 0.235, arco = 2.3 } = {}) {
  const cw = 640, ch = Math.round((cw * largo) / (r * arco));
  const tex = etiquetaTex(cw, ch, (x, w, h) => {
    x.clearRect(0, 0, w, h);
    x.fillStyle = GRAFITO; x.strokeStyle = GRAFITO; x.textAlign = "center"; x.textBaseline = "middle";
    const paso = h / (lineas.length + 0.4);
    lineas.forEach(([t, px, sub], i) => {
      x.save(); x.translate(w / 2 + ((i * 17) % 7 - 3) * 4, paso * (i + 0.7)); x.rotate(((i * 11) % 5 - 2) * 0.02);
      x.font = CAVEAT(px); x.globalAlpha = 0.92; x.fillText(t, 0, 0);
      if (sub) { const tw = x.measureText(t).width; x.lineWidth = 7; x.lineCap = "round"; x.beginPath(); x.moveTo(-tw / 2, px * 0.48); x.quadraticCurveTo(0, px * 0.56, tw / 2, px * 0.44); x.stroke(); }
      x.restore();
    });
  });
  const geo = new THREE.CylinderGeometry(r, r, largo, 28, 1, true, -arco / 2, arco);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.06, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }));   // (ronda 2) solo el trazo: sin fondo ni sombreado propio
  m.renderOrder = 3;
  return m;
}
// Decal escrito sobre la coronilla (casquete del cráneo de crearPersonaje: centro (0, CC, 0), radios R, .97R, .95R).
// Se arma proyectando una grilla plana sobre el cráneo: el texto se lee mirando la coronilla desde adelante del
// personaje, con la nuca "arriba". Va como hijo de per.cabeza.
export function crearDecalPelada(lineas, { ancho = 0.34, alto = 0.25, zc = 0.0, R = 0.3 } = {}) {
  const CC = R * 0.92;
  const cw = 1024, ch = Math.round((cw * alto) / ancho);
  const tex = etiquetaTex(cw, ch, (x, w, h) => {
    x.clearRect(0, 0, w, h);
    x.fillStyle = GRAFITO; x.textAlign = "center"; x.textBaseline = "middle";
    lineas.forEach(([t, px], i) => { x.save(); x.translate(w / 2, h * (i + 0.5) / lineas.length); x.rotate(i ? 0.02 : -0.03); x.font = CAVEAT(px); x.globalAlpha = 0.93; x.fillText(t, 0, 0); x.restore(); });
  });
  const geo = new THREE.PlaneGeometry(1, 1, 24, 18);
  const p = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const u = uv.getX(i), v = uv.getY(i);
    const X = (u - 0.5) * ancho, Z = zc - (v - 0.5) * alto;
    const k = Math.max(0, 1 - (X / R) ** 2 - (Z / (R * 0.95)) ** 2);
    const Y = CC + R * 0.97 * Math.sqrt(k);
    // un poco afuera de la superficie, siguiendo la normal
    const n = new THREE.Vector3(X / (R * R), (Y - CC) / ((R * 0.97) ** 2), Z / ((R * 0.95) ** 2)).normalize();
    p.setXYZ(i, X + n.x * 0.0025, Y + n.y * 0.0025, Z + n.z * 0.0025);
  }
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.06, roughness: 0.5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, side: THREE.DoubleSide }));
  m.renderOrder = 3;
  return m;
}
// Poses nuevas de anotamelo (espacio del cuerpo): la mano derecha al lápiz de la oreja (por el costado, sin cruzar la
// cara), escribir en el mostrador, el antebrazo izquierdo dado vuelta hacia adelante (palma arriba, a la altura del
// pecho) y agachar la cabeza para mostrar la coronilla (cuello y torso; las manos apoyadas: NO es FACEPALM).
BRAZOS.oreja = { manoD: [-0.33, 0.62, 0.06], codoD: [-1, -0.2, -0.2], dedoD: 0 };
BRAZOS.escribe = { manoD: [-0.12, 0.34, 0.5], codoD: [-0.9, -0.7, -0.1], manoI: [0.16, 0.33, 0.48], codoI: [0.9, -0.7, -0.1], dedoD: 0, dedoI: 0 };
BRAZOS.muestraBrazo = { manoI: [0.3, 0.46, 0.44], codoI: [1, -0.7, 0.1], dedoI: 0 };
export const AGACHA = { inclina: 0.42, cabeza: { giro: 0, asiente: 0.75, ladea: 0 }, ...BRAZOS.apoyado };
