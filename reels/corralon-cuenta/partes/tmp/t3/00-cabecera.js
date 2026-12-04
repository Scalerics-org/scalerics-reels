// Capa 3D de corralon-cuenta (Three.js r170 local). Base técnica: reels/corralon-presupuesto (el mismo galpón "Materiales
// Gustavo", globos pegados a la cámara en píxeles de pantalla, avatares por render target, poses por claves, bocas por
// envolvente, PLANOS con Catmull-Rom, insertos a pantalla, globos en dos tiempos con CORTE). renderAt(t) es una función pura
// del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lugares:
//   - EL GALPÓN (origen): el mostrador de Materiales Gustavo. Fin de mes de tarde (cielo crema-durazno plano por el portón,
//     sol bajo y cálido) en la parte 1, Q3, Q4 y el cierre; de mañana (7:30) en Q1.
//   - LA CALLE (x = XC): la obra de Mónica enfrente del corralón (terreno, cimientos, hiladas, arena, andamio): Q2.
//   PARTE 1: el cuaderno de retiros (espiral, tapas navy, la birome atada con piolín): "Gustavo, ¿quién es Pepe?" / "Tu
//            peón." / "Yo no tengo ningún Pepe." · cenital: los 4 renglones encerrados en rojo · "Firmó acá." · la firma es
//            un resorte: "Eso es un resorte." · pausa · "Te lo descuento." (tacha el total) · Mónica se va; en el portón
//            entra Pepe con la carretilla: "Buenas. Cuarenta portland, a cuenta de lo de Mónica." / "¿Y vos quién sos?" /
//            "Pepe." · Gustavo le alcanza el cuaderno: "Firmá acá." y sale otro resorte.
//   PARTE 2: día 12, Pepe con el mismo pedido: "¿Nombre?" / "Pepe." · la tablet: la lista de autorizados de la obra, la
//            firma (sigue siendo un resorte), la foto, "Retiro registrado ✓" · en su obra, a Mónica le llega el aviso con la
//            foto: "¡Ah! Ese es Pepe." (OK ✓) · día 18, Tito: "Doce hierros del ocho…" / "No figurás." / el celular de
//            Mónica: "No lo reconozco" / "Bueno. Pago yo." · fin de mes: "¿Algo para descontar?" / el estado de cuenta /
//            "Nada. Ya conozco a Pepe." · "Comentá CUENTA…"
