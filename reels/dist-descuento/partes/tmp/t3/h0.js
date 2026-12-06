// Capa 3D de dist-sidra (Three.js r170 local). Base técnica: reels/dist-armado (utilidades, `fusionar`, la oficina vidriada
// de Rubén con el descanso, la escalera y el depósito de abajo, la rotisería de Graciela, la vereda del Súper Héctor, el
// camión y la zorra, tarjetas pegadas a la cámara, pantalla partida con dos cámaras, insertos de pantalla). renderAt(t) es
// una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lugares del mismo mundo, lejos uno del otro:
//   LA OFICINA VIDRIADA DE RUBÉN (origen, piso y = 0) y, abajo, EL DEPÓSITO (y = -3,2) con guirnaldas crema y verde: el
//     pallet de sidra (100 cajas con film) en el pasillo, frente a los racks; el muelle hacia +x
//   LA ROTISERÍA DE GRACIELA (x = 40) · LA CALLE (x = 100): el Súper Héctor
//   PARTE 1: 1/12 Héctor pide, Rubén escribe HÉCTOR (costado +z) · 3/12 Nico pega GRACIELA sin mirar (costado -x) · 9/12
//            Darío escribe MARTA (costado +x) · órbita · 23/12 los tres cartones · "Le queda un costado." (-z liso) ·
//            Héctor sentado en cajas grises: "¿Te vendo?"
//   PARTE 2: los mismos momentos con el celular (Disponible / Reservado), la etiqueta impresa en los cuatro costados, el
//            aviso "Faltan 200", tres pallets etiquetados y el panel; "¿Te vendo pan dulce?"
