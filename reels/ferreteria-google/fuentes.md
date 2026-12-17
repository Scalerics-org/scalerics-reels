# ferreteria-google · fuentes

**El reel no afirma ningún dato de afuera en voz.** Es un caso inventado (Materiales Gustavo, Susana, Rulo, Tito y "la
señora" del teléfono viejo) y todos los números son del caso. No se presenta ninguna estadística ni se dice "a todas las
ferreterías les pasa", ni cuánta gente busca desde el celular (no hace falta para el chiste: no se afirma).

## Lo que la interfaz da por cierto (verificado)
1. **Una ficha de empresa en el buscador y en el mapa muestra el horario del local, y el dueño lo puede editar (horario
   normal y horario especial para feriados).** Es lo que se ve en P1 (la ficha con "Cerrado · Abre a las 10:00", el
   horario viejo) y en Q1 (Gustavo corrige el horario y queda "Abierto · Cierra 18:30").
   - Google, Ayuda de Perfil de Empresa, "Edit your business hours" (fuente oficial): se editan desde "Edit profile" en
     Search o en Maps, para que los clientes vean el horario "most up to date and accurate".
     https://support.google.com/business/answer/15300403
   - Google, Ayuda de Perfil de Empresa, "How to set special hours": horario especial para feriados o días distintos.
     https://support.google.com/business/answer/6303076
   - BrightLocal (independiente), "How to Manage Your Business Opening Hours on Google Business Profile": el horario
     cargado se muestra "in the Local Pack, Local Finder, Google Maps, and Business Profile".
     https://www.brightlocal.com/?p=92832
2. **La ficha lleva el teléfono y el link al sitio web, y el dueño los cambia** (Q1: el teléfono pasa del fijo viejo al
   WhatsApp del local; se agrega "Sitio web").
   - Google, Ayuda de Perfil de Empresa, "Manage your contact info": Edit profile > Contact > Phone number / Website; un
     número principal y hasta 2 más. https://support.google.com/business/answer/16750496
   - Zoho Publish (independiente), guía de Google Business Profile, "Business information": "You can add one primary
     phone number and up to two additional ones" y el link al sitio de cada local.
     https://www.zoho.com/publish/google-business-profile-guide/business-information/

**Qué NO se dice:** que la página "te pone primero", que "aparecés más" o cualquier posicionamiento; solo que el que te
busca ve el horario de verdad y te puede escribir al toque. Tampoco se dice cómo se reasignan los números fijos en
Uruguay: la señora que atiende el teléfono viejo es ficción del caso (no se afirma que pase siempre).

## Marcas
- **Google no se nombra ni se dibuja en el video.** En pantalla es "el buscador" genérico: barra de búsqueda crema, ficha
  con tarjetas navy/crema, mapa dibujado con calles crema; sin logo, sin los cuatro colores, sin tipografía ni íconos de
  Google ni de Maps. Motivo: no hace falta para entender (todo dueño reconoce una ficha con horario y "Cerrado") y así no
  se dibuja una marca real.
- En `descripcion.txt` se nombra una vez en texto ("tu ficha de Google"), sin logo, para que el dueño entienda qué
  dejamos al día; es en positivo, sin comparar ni atacar.
- WhatsApp: solo en texto (`descripcion.txt` y el botón "Escribinos por WhatsApp" en crema/navy, sin el verde ni el logo).
- "La otra" ferretería no tiene nombre ni marca: bolsa rojo apagado lisa.

## Números del caso (inventados, coherentes entre sí)
- La ficha vieja: "Lun a vie 10:00 a 19:00" (el horario del padre). El de verdad: "Lun a vie 7:30 a 18:30 · Sáb 8:00 a
  13:00". "Hace once años que abro a las siete y media" (Gustavo tomó el local hace once años).
- Lo que Rulo compró en la otra: llave de paso 3/4, 2 flexibles y 2 codos = **$ 3.900**; lo que le compró a Gustavo: un
  teflón, **$ 90**. En la parte 2, todo en Materiales Gustavo: **$ 3.990** (3.900 + 90).
- "Llamadas por tornillos: 0" (la señora, parte 2). Ninguna otra cifra.

## Voces
Gemini TTS (herramientas/voz.mjs): Gustavo Alnilam, Susana Vindemiatrix, Rulo Achird, Tito Enceladus, la señora del
teléfono Gacrux (solo voz, por el auricular; fallback Sulafat), narrador Rasalgethi. Ver partes/lineas.tsv.

## Música y efectos
Se reusan los de `reels/corralon-camion` y `reels/ferreteria-gremio` (créditos en sus `fuentes.md`; los archivos están en
`assets/sfx` y `assets/bgm`). Si hace falta agua a presión, gotas, un reloj de pared o un tono de llamada de fijo que no
estén, uno real CC0 (BigSoundBank, Freesound o Kenney) con autor, link y licencia anotados acá; nunca sintetizado.
