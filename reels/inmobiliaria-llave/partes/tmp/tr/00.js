// Capa 3D de inmobiliaria-llave (Three.js r170 local). Base técnica: reels/inmobiliaria-busqueda (la oficina de Silvana
// Propiedades, tarjetas pegadas a la cámara, cámara por planos con Catmull-Rom, avatares) + el tablero de llaves de
// reels/inmobiliaria-visitas (crearLlave, ahora con etiquetas impresas con QR).
// renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lugares:
//   EL PORTAL DE UN EDIFICIO DE PUNTA CARRETAS (x = 60): fachada de piedra clara, portal de hierro navy de dos hojas con
//     vidrio, plataforma de granito con dos escalones, portero eléctrico de 8 botones, cartel ALQUILA en el vidrio, un
//     plátano en la vereda; detrás, el HALL (granito, buzones, ascensor)
//   LA VEREDA DE CARRASCO (x = 120): reja blanca baja, cerco verde, casa crema de techo de teja, cartel VENDE en la reja
//   LA OFICINA DE "SILVANA PROPIEDADES" (alrededor del origen): el tablero de llaves con etiquetas impresas y QR, la tablet
//     al costado, los escritorios de Diego, Romina y Silvana, el monitor vertical de Silvana
//   PARTE 1: "¿Y la llave?" · "La tiene Romina. Ya viene." · el llavero de 25 · "P. C." · "¿Punta Carretas o Paso
//            Carrasco?" · "Tenemos otra a las once." · "¡Llegué! ¿Y ellos?" · "Se fueron." · "¿Les mostraste algo?" ·
//            "La puerta." · Ramón: "¿Para el 4A? Yo tengo copia."
//   PARTE 2: la agenda avisa "Llave PTC-07: afuera" · el aviso a Romina · la etiqueta nueva · el tablero y la tablet ·
//            "¿Y la llave?" / "Acá." · "Todo. El lunes firman." · "Dónde está cada llave" · "Comentá LLAVES…"
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, DEFECTO, PIEL, PELO, CARA, BRAZOS, saludo, pegarACamara, crearCelular } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, PAL, LIMPIO, VER as VERM } from "./tiempos3d.js";
