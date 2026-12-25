# dist-licencia · notas del constructor (25-12) · wip en reel/dist-licencia

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). La escena 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh`
(nunca tocar assets/tres.js): 01 luces · 02 la calle (cuatro locales con persiana en x = 100, 107, 114 y 121; `crearCartel`, `crearHoja` = la hoja con bisagras, `ponerHoja(h, n)`),
el interior del Súper Héctor, la zorra, el camión, el muelle (x = 180) · 03 la cabina (x = 140, sin parantes ni puerta del chofer) y la oficina (x = 220) · 04 tarjetas ·
05 pantallas (celular, hoja de ruta, panel) · 06 personajes (`hectorP` = el Héctor que vuelve de la playa) y poses · 07 burbujas, cámaras y PLANOS · 08 render y `globos()`.

## Comandos (desde reels/dist-licencia)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh                                  # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py
./pk.sh nombre p3i3+0.4 q4+1   # solo 3D, tiempos relativos a los beats · ./cxc.sh nombre desde hasta (30 fps)
./snap.sh "$(python3 cortes.py)" ct ; ./pasada-snap.sh p1 0.5 0
FPS=15 bash paso10.sh ; bash wip.sh "<paso>"
```
`partes/tmp/` y `partes/tomas/` no van a git (.gitignore de la carpeta); las tomas recortadas están en `partes/rec/`.

## Voces (elegidas por STT, duración y la onda; nadie las escuchó). STT: ~148 s, 71 tomas, una vez cada una
Toma y tempo en `partes/procesar.sh`.
- **07 "En diciembre. Dos veces.":** el TTS tomó "dos veces" como una orden y repitió "En diciembre" en las tres tomas. Se usó la b, que dice "En diciembre. Dos veces. En diciembre.", cortada
  antes de la repetición (el STT oyó las tres partes).
- **Dudosas:** r2 "¿Quién cierra en enero?" (el STT nunca escribe "quién") · r14 "¿No parás?" y r16 "Pará" (oyó "paras" y "bara") · r23 "Comentá" (oyó "comenta" en las cinco tomas; ENERO, bien) ·
  u17-c se eligió por corta.

## Duración: 53,97 s (tope del plan: 53)
Parte 1 0-22,25 · cartel 22,25-24,45 · parte 2 24,45-50,39 · cierre 50,39-53,97 (3,58). **Parte 2 + cierre 29,52 s = 55 %.**
P1 0 · P1r 1,49 · P1d 2,87 · P2a 4,21 · P2b 5,86 · P3a 7,51 · P3d 9,42 · P3i1 9,84 · P3r1 11,54 · P3i2 12,21 · P3r2 14,22 (pausa 0,52 sin música) · **P3i3 "Sí, a vos." 15,34** · P3r3 16,87 (cara muda, 0,52) ·
P3i4 17,39 · P3m 18,26 · P4 19,21 · P4r 20,16 (plata a la vista 19,51-22,25: 2,7 s) · Q1 24,45 · Q1c 25,30 (celular 3,86) · Q1h 29,16 · Q2 31,10 · Q2i 33,54 · Q3a 35,09 · Q3d 36,79 · Q3i1 37,24 · Q3r1 39,21 · Q3i2 39,77 ·
Q3r2 41,56 (boca abierta, 0,82 sin música) · Q4 42,38 · Q4h 43,40 · Q4u 44,11 · Q4p 45,33 · Q5 47,28 · Q5b 48,99 · C 50,39.

## Qué cambió del plan
- **P3 y Q3:** la cámara es el cartel. Rubén le habla a la hoja mirando a cámara, y después de "Sí, a vos." hay un plano mudo suyo con el Ruso asomado atrás.
- "Saludos al Ruso." arranca sobre la hoja y termina sobre el gesto del Ruso (mano en el pecho, la hoja entera a la vista): ahorra 0,5 s sin sacar la voz.
- **Q4:** Héctor vuelve de la playa: quemado, con la marca blanca de los lentes, sombrero, toalla al hombro, bermuda y ojotas; levanta la persiana de espaldas y el Ruso ya está ahí. Sin parlamentos nuevos.
- P1: no asoma la cola del camión (el cuadro son las dos caras, el cartel y las cajas). El camión se ve en P4, Q4 y Q4u.
- El primer Rubén de P3a está de frente a cámara con la hoja arriba de su cabeza: el que mira la ve antes. No hay desenfoque de fondo.
- Los letreros van en dos renglones ("GRACIELA / ROTISERÍA"). Los carteles de Graciela, Susana y Walter parten el título en dos renglones.
- Cabina: cortada como maqueta (sin parabrisas, parantes ni puerta del chofer), para que se vean los dos y las persianas que pasan. En Q3 está frenada delante del súper.
- En P4r la plata pasa a un rótulo de dos renglones abajo, para no tapar la cara ni los fideos. El chip "14:00." va abajo: arriba está la burbuja y el cartel.
- "Abiertos 5" y "Antes de cerrar 6" (el plan decía "Entregados antes de cerrar": no entraba a 44 px).

## Mezcla
Voz-resto mínimo 8,9 LU (mediana 25,5). Sin voz, máximo -31,6. Mp4: -14,0 LUFS, pico -2,9 dBTP.

## Pasadas propias
- Armado (pk.sh): título cortado en las hojas, caras de espaldas en P1, P3d, P4 y Q5, rótulos sobre los botones y sobre el 0, puños en la boca del Ruso (Q4), techos marrones, la cabina sin ventanilla a la vista.
- Pasada 1 (cada 0,5 s desde 0): "DISTRIBUIDORAS" salía del recuadro, chips pegados a las burbujas, un pedazo de ojo del Ruso asomando de nuca (P2b), Héctor escondido bajo la boina, la palma metida en el puño.
- Pasada 2 (cada 0,5 s desde 0,25, y un cuadro antes y después de cada corte): "DISTRIBUIDORAS" quedaba un cuadro sobre P1r, "Sí, a vos." llegaba al borde con el acercamiento, el subrayado tapaba "LICENCIA",
  la boca de Rubén en P1 eran dos puntitos bajo el bigote.
- Sobre el mp4 (3,75 cuadros por segundo, entero): sin defectos graves.
- check: 0 errores (corrido sobre la versión final).

## Portada
`LIMPIO=1 VER=cam:100.03,1.62,4.95,100,1.45,0,50 SINAUDIO=1 node gen.mjs && ./snap.sh 3.75 portada` → portada-src/fondo-limpio.png; después `SINAUDIO=1 node gen.mjs` y desde la raíz
`flock /tmp/hyperframes.lock node herramientas/portada.mjs dist-licencia` (pide el mp4 final). `chica` es "5 de enero." y no "Primera semana de enero.": en tres renglones tapaba la cara del Ruso. Es el Rubén de "Todos, jefe.", mirando a cámara.

## Render de revisión (15 fps)
15 min 56 s, 54,0 s. El que se entrega va a 30: `bash paso10.sh`.

## Dudoso
- Voces sin oído humano (arriba), sobre todo el corte de la 07 y "Comentá".
- 54 s y cierre 3,6 s: pasados del plan. Para bajar a 53: sacar "¿Ya?" (h19) o un cartel de P2 a 1,2 s.
- En los insertos de la hoja, la franja de abajo es persiana lisa. En "Todos, jefe." la burbuja tapa el medio del cartel (ya se leyó).
- P3d y Q3d: la mano del Ruso va hacia la hoja pero no llega a tocarla (la hoja está más alta que su brazo).
- Q2: el cartel que pasa por la ventanilla queda a medias detrás de la cabeza de Rubén. · Q5: Nico y el Ruso, de perfil y cortados por los bordes.
