// Capa 3D de ferreteria-google (Three.js r170 local). Base técnica: reels/ferreteria-gremio (el local "Materiales Gustavo"
// con la pared de cajoncitos, globos pegados a la cámara en píxeles de pantalla, avatares por render target, poses por
// claves, bocas por envolvente, PLANOS con Catmull-Rom, insertos a pantalla, globos en dos tiempos con CORTE) + Tito de
// reels/corralon-camion. renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar
// sin semilla. Se armó una vez concatenando partes/tmp/t3/*.js; desde ahí se edita DIRECTO acá.
// Lugares:
//   - EL BAÑO DE SUSANA (x = XB): el caño roto, el chorro, Rulo sentado en el balde, el celular con la ficha "Cerrado".
//   - EL LOCAL (origen): el mostrador de Materiales Gustavo, el pizarrón "ABRIMOS 7:30", el cartel ABIERTO en el portón.
//   - LA OBRA DE TITO (x = XT): la pileta nueva y el flexible que gotea en el balde.
//   - EL LIVING DE LA SEÑORA (x = XL): el teléfono fijo callado, la taza, el tejido, el reloj en las 7:58.
//   PARTE 1: "Acá dice que Gustavo abre a las diez." / "Ese es el horario del padre." / la nariz en "Llamar", la señora por el
//            altavoz, el chorro a la cara · 7:45 el local abierto, solo · 8:30 Rulo mojado con la bolsa roja: "¿Tenés
//            teflón?" / "Linda bolsa." / "Abrías a las diez." / "Hace once años…" / "Avisale a la señora." / "¿Qué señora?"
//   PARTE 2: la ficha corregida en la tablet · la obra de Tito: la ficha "Abierto", la página, el chat "Te lo separo." · 7:55
//            la bolsa navy: "Linda bolsa." / "Y con teflón." / el ticket / "¿Y la señora?" / "Duerme hasta las diez." · el
//            living callado · "Comentá WEB…"
