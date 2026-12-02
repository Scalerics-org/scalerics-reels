# taller-garantia · revisión de guion y datos · ronda 1 (02-12)

Revisado leyendo `guion.txt`, `ganchos.md`, `plan.md`, `fuentes.md`, `descripcion.txt`, `portada.json`,
`NOTAS-constructor.md`, `partes/*.txt`, `gen.mjs`, `assets/tres.js` y `assets/tiempos3d.js`. No se abrió Chrome ni se
miró el render; no se escuchó ninguna voz. Tiempos de `assets/tiempos3d.js` (46,33 s).

## Veredicto
**Pasa en guion y datos: ningún defecto ALTO.** Cinco MEDIOS, todos de tiempo de lectura o de proporción, no de
contenido. Las cuentas y las fechas cierran todas.

## Lo que está bien (verificado)
- Rubro en el cuadro 0: `s00-rubro` "TALLERES / MECÁNICOS" de 0 a 2,71 s + chip "Lunes, 8:30." (gen.mjs 165-181).
- Plata del caso: 6.800 + 2.100 = 8.900 (rótulos tres.js 908-909); la misma cifra en historial (805), orden (833-837) y
  panel (852). Contador del panel baja de 8.900 a 0 (846).
- Fechas: 16/11/2026 y 15/09/2025 son lunes los dos. 15/09/2025 → 16/11/2026 = 14 meses y 1 día. 6 meses desde
  15/09/2025 = 15/03/2026. 16/11/2026 + 6 meses = 16/05/2027. 148.900 - 131.200 = 17.700 km en 14 meses (creíble).
- SBC 4127 igual en patente (404), buscador (774), historial (798), orden (818), panel (852) y comprobante (875).
  SAF 2290 y SCD 7315 del panel son dos de los blancos de la vereda (405). Orden 1.482 igual en orden y panel.
- "Blancos hay nueve" (en el sistema) no choca con los cuatro en cuadro de la parte 1.
- Las 17 burbujas (tres.js 887-904) coinciden palabra por palabra con `partes/*.txt`. Cartel "Un / historial / más
  tarde…" (gen.mjs 206) = narrador `11b`. Tarjeta de cierre = voz o18 = primera línea de `descripcion.txt`.
- `descripcion.txt`: palabra en la línea 1, línea de videollamada en la 5, 6 hashtags.
- Sin rayas largas, sin emojis, sin "bot/chatbot", sin marcas, "garantía del taller" (nada legal), nada fuera del
  producto. Voseo correcto ("Anotalo" sin tilde y "Cambiáselo" con tilde están bien).
- Portada: `grande` "¿Fui yo?" (2 palabras, entre signos), `chica` 4 palabras, `sello` TALLERES, navy y verde.
- Nadie queda mal parado: Walter de buena fe, Óscar "Fui yo, sí". Callbacks uno a uno. Pausa de 0,5 s antes del remate.
- No repite remates de los otros tres talleres ni de los del 01-12 y 02-12 (buscado en "Hechos").

## Defectos
1. **MEDIA** · 38,20-39,05 · `Q5i` (gen.mjs 97): el comprobante en el celular dura 0,85 s. Es a lo que apunta "La que
   dice ahí, Walter." y lo que el cliente recibe; no da para leer "Garantía hasta el 16/05/2027". Llevarlo a ~1,3 s.
2. **MEDIA** · 19,57-20,41 · `P6i` (tres.js 1340): la boleta nueva termina de escribirse a los 0,6 s y corta a los
   0,84 s: "(dijo él)" queda entero ~0,25 s. Es el remate del remate para el que mira sin sonido.
3. **MEDIA** · 32,69-36,39 · `Q3i` 1,9 s (5 renglones + tachado + "cobrado" + rótulo de 2 líneas) y `Q4` 1,8 s (3
   tarjetas, 5 pastillas, contador y rótulo): es donde se entiende qué compra y es lo más denso y lo más corto. Sin voz
   encima, así que se puede estirar, o sacarle al panel las líneas chicas de 44 px (853, 855, 857).
4. **MEDIA** · proporción: parte 2 + cierre = 23,24 s = 50,2 % justo, y los primeros 1,7 s de Q1 (23,09-24,80) repiten
   el problema; la solución en pantalla arranca en 24,8 (46 %). La parte 1 dura 21,0 s (el plan pedía ≤ 20). Si se
   estiran 1-3 sale de la parte 1 ("¡Ese soy yo!" a burbuja muda, como dice el plan).
5. **MEDIA** · voces sin escuchar (NOTAS 94): w1 el STT oye "Óscar y tú" a 1,2x, o13 "Yoshi…", o6 sin las "O". w1
   suena dos veces (0,08 y 23,19) y es el gancho. Que el revisor de sonido las confirme.
6. **BAJA** · 12,53-13,55: "Alternador $ 6.800 + mano de obra $ 2.100" dura ~1,0 s; la suma apenas se lee.
7. **BAJA** · tres.js 903 y `partes/16-walter.txt`: "¿Dos años no?" lleva coma: "¿Dos años, no?".
8. **BAJA** · chips 8:30 → 12:10 son 3 h 40 y el rótulo dice "Y media mañana de Maxi" (910): es casi la mañana entera.
9. **BAJA** · buscador "5 trabajos" (783) y el historial muestra 3 (800, 809); con la orden de hoy serían 4. Además
   están de más viejo a más nuevo. Poner "3 trabajos" o dejarlo.
10. **BAJA** · continuidad con `taller-service` (misma SBC 4127): ahí "Service: 12/03 · 85.000 km"; acá el historial
    tiene "12/03/2026 · Service" (809) con el auto ya en 131.200 km en 09/2025. Solo lo nota quien vio los dos.
11. **BAJA** · boletas N.º 0388, 0402, 0417 y la de hoy 0431 (509-511): 14 boletas en 14 meses de taller.
12. **BAJA** · el rasgo de Walter (cree que fue hace poco) y "Anotalo, eh." repiten el mecanismo de `taller-service`
    ("hace poquito", "Ponele otro papelito"). `ganchos.md` lo asume; el texto es otro. No bloquea.
13. **BAJA** · callback de la lata de bizcochos: se sacó el plano Q5m; en el cierre la lata va en la mano de Óscar sin
    tapa y con la tarjeta en y 1010. Que el director de arte confirme que se lee como "la lata, ahora con bizcochos".
14. **BAJA** · `descripcion.txt` línea 2: "Como no hay cómo saber" suena trabado; "Como no hay forma de saberlo".
15. **BAJA** · documentación vieja: `guion.txt` 1 (45,5 s, 52 %), 27 (cartel con "por matrícula") y 46 (Maxi abre la
    lata); `gen.mjs` 5 y 23; `plan.md`; `ganchos.md` 8. Al pasar a "Hechos", el cartel es "Un historial más tarde…".
