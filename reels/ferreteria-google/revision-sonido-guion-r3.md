# ferreteria-google · revisión de sonido, ritmo, guion y datos · ronda 3 (revisor independiente, 17-12)

Material: `renders/ferreteria-google-final.mp4` (44,90 s, 1080x1920, 30 fps, AAC 48 kHz), `assets/audio/stem-voz.wav` /
`stem-resto.wav`, `assets/tiempos3d.js`, `gen.mjs`, `partes/procesar.sh`, `partes/rec/medidas.tsv`. Sin STT, sin Chrome.
Cuadros: hojas cada 0,5 s (0-25 s y 25-45 s), tira a 30 fps de 19,4-19,8 s y del final (scratchpad de la sesión).

## Mediciones (MP4 final)
- Integrado **-14,0 LUFS** · true peak **-2,3 dBFS** · astats pico -2,37 dB, flat factor 0 (sin clipping) · LRA 5,0. Pasa.
- Voz contra resto (`medir.py`, ventanas pareadas por tramo de 0,5 s): mediana **+26,7 LU**, mínimo **+10,9 LU**; ningún
  tramo con voz por debajo de +6. Pasa.
- SFX sin voz (momentánea del MP4, sin voz a ±0,4 s): máximo **-33,3 LUFS** (26,4 s, los dings de la tablet); 9,5 s
  (chorro/salpicadura) -34,5; 31,9 s -34,2; 41,0 s -34,5. Bajo el techo de -31. Pasa.
- Cola del cierre (RMS cada 50 ms): la voz de "ferretería." termina a **44,60 s**; queda **0,30 s** de aire hasta 44,90
  (MP4 en -44/-54 dB). **Defecto 2 de r2 resuelto.**
- El audio del MP4 coincide con los stems (misma envolvente al final, a la ganancia de `ganancia.txt`).

## Ritmo
- Parte 2 + cierre: 23,64-44,90 = 21,26 s = **47,3 %**; con el cartel (21,40) **52,3 %**. La página web entera ahora
  29,18-31,72 = **2,54 s** (en r2 1,84). Defecto 1 de r2 mejorado; queda a decisión del coordinador (ver abajo).
- Pausa antes de "¿Qué señora?": la burbuja entra a 19,60 con la voz (19,63), cara quieta antes; rótulo de la plata
  19,75-21,40 (1,65 s). Intactos.
- P3: los dos rótulos ("En el buscador: Cerrado" / "Abierto desde las 7:30") entran juntos (9,36) y quedan hasta 10,13.
  **Defecto 3 de r2 resuelto** (0,77 s en pantalla; corto pero se leen los dos a la vez).
- Rótulo de Q2 "Horario, rubros, mapa y WhatsApp: en el celular" entra 29,28, con la página ya abierta (29,18); a 29,0 la
  ficha "Abierto" está sin rótulo. **Defecto 5 de r2 resuelto.**
- Escenas fijas > 3 s: ninguna. Q2i (28,72-33,39) cambia cada ≤ 2,5 s (ficha → página → chat → "Te lo separo.").
- Cierre: 41,85-44,90 = 3,05 s (tarjeta "Comentá WEB" desde 41,89 = 3,01 s), con 0,3 s de cola de voz incluida.
- Burbujas: todas entran con su voz y ninguna se corta en el borde ni queda partida ("¿Qué señora?", "Chau, horario de
  papá.", "Rulo, ¿quién abre tan temprano?", "Gustavo. Abierto.", "Duerme hasta las diez.").

## "Oyó:" (medidas.tsv, tomas que usa procesar.sh)
01-rulo-a "acá dice que Gustavo abre a las 10" · 02-susana-d "ese es el horario del padre" · 03-senora-c "no mi hijo hace
años que me piden tornillos" · 04-rulo-f "Gustavo tenés teflón" · 05-gustavo-b "linda bolsa" · 06-rulo-a "abrías a las 10"
· 07-gustavo-a "hace 11 años que abro a las 7:30" · 08-rulo-a "avísale a la señora" · 09-gustavo-d "qué señora" ·
10-narrador-b "una página web más tarde" · 11-gustavo-e "chau horario de papa" · 13b-tito-c "rulo quién abre tan temprano"
· 14-rulo-b "Gustavo abierto" · 15-gustavo-b "te lo separó" · 16-gustavo-c "linda bolsa" · 17-rulo-a "y con teflón" ·
18-rulo-a "y la señora" · 19-gustavo-a "duerme hasta las 10" · 20-gustavo-a "comenta web y te mando cómo funciona para tu
ferretería". Coinciden con guion.txt (diferencias solo de tildes del STT). g12 ("Y el teléfono, el mío.") no está en la
mezcla, como dice el guion.

## Guion y datos
- Cuadro 0: "FERRETERÍAS" gigante + chip "Lunes, 7:40." + Rulo con el caño, Susana, el agua y la burbuja. Pasa.
- Afirmaciones: el video no afirma datos de afuera; la interfaz (el dueño edita horario, teléfono y sitio de su ficha)
  tiene fuente oficial + independiente en `fuentes.md`. Números del caso coherentes: $ 3.900 + $ 90 = $ 3.990 (ticket
  "Todo acá: $ 3.990"); ficha nueva = pizarrón = ticket ("Abrimos 7:30"). Google no se nombra ni se dibuja en el video.
- "Comentá WEB": en pantalla (tarjeta, WEB en el recuadro verde), en la voz y como primera línea de `descripcion.txt`,
  antes de "Agendá una videollamada gratis en scalerics.com (link en el perfil)". Pasa.
- Sin "bot"/"chatbot", sin rayas largas (0 en descripción, composiciones y tres.js). Voseo y plural. Cartel sin "Scalerics".

## Defectos
1. **BAJA · 25,46 s · pop de burbuja huérfano**: `gen.mjs` línea 378 sigue sumando `pop(T.g12 - 0.04)` aunque g12 se
   recortó (no hay burbuja). Cae pegado al toque del teléfono (25,53), así que se oye como parte del toque; no molesta.
   Si se toca gen.mjs, sacar `T.g12` de esa lista.
2. **BAJA · 41,85-44,90 · cierre 3,05 s** (0,05 s sobre "≤ 3 s"), por la cola de 0,3 s que pidió r2. Aceptable.
3. **BAJA (decisión del coordinador) · parte 2 + cierre 47,3 %** (52,3 % con el cartel, que nombra "Una página web").
   Se entiende qué compra y la página ahora se ve 2,5 s. No bloquea.
4. **BAJA · sigue de r2 (6)**: g16 "Linda bolsa." orgullosa y el acento de "Comentá" no los escuchó nadie (el STT no
   juzga entonación). Que el coordinador los escuche una vez.
5. **BAJA · sigue de r2 (8-9)**: "tu ficha de Google al día" como servicio (confirmar que se ofrece) y, para "Hechos", la
   mecánica de Q2 parecida a `que-en-paz-descanse`.
6. (Visual, fuera de mi rol, solo lo anoto) ~33,9-34,2 s: el general de Q3 muestra a Gustavo cortado por el borde derecho
   al entrar el plano cerrado; que lo confirme el director de arte.

## Estado de r2
1 proporción: mejorada (47 % / 52 %) · 2 cola del cierre: ✓ (0,30 s) · 3 rótulos de P3 juntos: ✓ · 4 gota/bombilla en P4:
no aplica (constructor: no hay gota que caiga ni sorbo en P4; en los cuadros Gustavo tiene el mate en el mostrador, sin
llevarlo a la boca) · 5 rótulo de Q2: ✓ · 6 tomas sin escuchar: sigue (4) · 7 botón/chat: sin logo ni verde de WhatsApp ✓
· 8-9: siguen (5).

## Veredicto
Sin defectos altos ni medios de sonido, ritmo, guion o datos. Mezcla en norma (-14,0 LUFS / -2,3 dBTP / voz ≥ +10,9 LU /
SFX sin voz ≤ -33,3). **Se puede entregar** por mi parte; lo único sugerido es la escucha de g16 y de "Comentá".
