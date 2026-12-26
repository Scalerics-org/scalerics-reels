# dist-la-nuestra · notas del constructor (26-12) · wip en reel/dist-la-nuestra

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). La escena 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh` (nunca tocar assets/tres.js):
01 luces · 02 la rotisería (x = 0) y la oficina (x = 60) · 03 tarjetas · 04 bidón, atril, carpeta, pedido, celulares · 05 pantallas · 06 personajes y poses · 07 burbujas, cámaras y PLANOS · 08 render y `globos()`.
**CAM_0** es el encuadre del mostrador (P1, P1b, P2, P2b, P2c, Q1, Q1b, Q2), al milímetro. `dibujarMarca` es el dibujo único de la carpeta y del cartel de la oficina.

## Comandos (desde reels/dist-la-nuestra)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh                                  # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py
./pk.sh nombre p1+0.4 q3+1    # solo 3D, tiempos relativos a los beats · ./cxc.sh nombre desde hasta (30 fps)
./snap.sh "$(python3 partes/ts.py p1+0 q5s+1)" s ; ./snap.sh "$(python3 cortes.py)" cortes ; ./pasada-snap.sh p1 0.5 0
FPS=15 bash paso10.sh ; bash wip.sh "<paso>"
```

## Voces (elegidas por STT, duración y la onda; nadie las escuchó). STT: 103 s, 40 tomas, una vez cada una
Toma, tempo y recortes en `partes/procesar.sh`. g1a (la primera frase de g1), r9, n10 y g12 suenan dos veces: es el mismo audio. El cartel es la toma de `dist-cartera`, a 1,10.
- **Dudosas:** r21 "Comentá" (el STT oye "comenta" en las dos tomas) · r9 "¿Qué otra?" (oye solo "otra"; en la onda el primer golpe está y es fuerte) · a15 (oye "atiende mico": la "Te" puede ser débil) · n7 ("Graciela la otra").
- Tempos altos, por la duración: a16 1,22 · r21 1,21 · n7 1,19 · n2 y a5 1,18 · a8 1,17. Escuchar que no suenen apuradas.

## Duración: 52,87 s (plan 51, objetivo 50-52, tope 53)
Parte 1 0-24,36 · cartel 24,36-26,63 · parte 2 26,63-49,49 · cierre 3,38. **Parte 2 + cierre 26,2 s = 50 %.**
P1s 2,20 · P1b 4,77 · P2 5,59 · P2s 7,02 · P2b 10,02 · P2c 10,84 · P3 11,88 · P3m 16,44 · P3r 17,06 · P3n 18,12 · P4 19,52 (plata 19,66 y 20,36, hasta 22,31) · P5 22,31 · Q1 26,63 · Q1c 27,25 (ámbar 27,85-29,37) · Q1b 31,07 ·
Q2 32,80 · Q2n 33,87 · Q2c 34,83 · Q3 36,57 · Q3r 39,22 · Q3n 40,28 · Q4 41,95 · Q5 44,23 · Q5s 46,26 · C 49,49. Pausas: "¿Qué otra?" 0,68 antes y 0,48 después; "La de verdad." 0,58; "Había que probar." 0,40.

## Qué cambió del plan
- **Se usaron los recortes previstos:** la 06 sin "Bajale.", y sin la 14 ("Mejor. No sabía a cuál llamar."): el inserto del pedido entra después de "La nuestra.". La 17 quedó, sobre el panel.
- **El mostrador corre hacia la cámara** y separa a los dos: así entran las dos caras, el bidón, el atril y la carpeta de frente ("DISTRIBUIDORA RUBÉN" ocupa medio cuadro).
- **La pista de P2:** la carpeta está en el mismo lugar con Nico y con Nati; en P2 cae delante de cámara. En la partida, Rubén tiene atrás el cartel de la empresa con el mismo dibujo.
- La orden de Rubén termina de sonar sobre el atril que baja (P1b, P2b). Los chips de día van abajo, en el canto del mostrador; en la oficina, a la misma altura.
- **Oficina:** Rubén adelante y los dos atrás. En el plano de los dos (P3m, P3n, Q3n) Rubén y el escritorio no se dibujan.
- La cuenta: "40 bidones a $ 420 / en lugar de $ 540: − $ 4.800" y "20 clientes así, por mes: − $ 96.000". El aviso a Nico: "Avisado · Le llega por WhatsApp".
- **Q4** es una partida: el panel arriba y Rubén abajo. **Q5:** "Nico. Al mismo precio." ya va en la partida con Graciela.
- "DISTRIBUIDORAS" va a 104 px y no a 130: catorce letras no entran más grandes en un renglón.

## Mezcla
Voz-resto: mediana 26,6 LU; mínimo 4,5 en un solo tramo (10,5 s, la cola de "primero." contra el fibrón); el resto, 6 o más. Sin voz, máximo -31,4. Mp4 -13,9 LUFS, pico -3,2 dBTP, loudnorm linear.

## Pasadas propias
- Armado: caras de perfil puro, la burbuja sobre la cara del que llama, "ACEITE" tapado, el celular del escritorio fuera de cuadro, los rótulos de plata sobre la boca de Rubén.
- Pasada 1 (cada 0,5 s, y un cuadro antes y después de cada corte): Nati parecía enojada en vez de apenada (el flequillo tapaba las cejas), el "$ 540" cortado en Q2n, el cartel verde contra el borde, anteojos de Graciela sobre el bidón, cabezas cortadas por el acercamiento en P3n y Q3n.
- Pasada 2 (sobre el mp4, cada 0,25 s): la blusa asomando por el delantal, las cejas de Nati contenta. Después, el mp4 nuevo cada 0,5 s y tres cuadros en cada corte.
- check: 0 errores (sobre la versión final).

## Portada
`LIMPIO=1 VER=cam:60,1.95,3.0,60,0.72,-1.2,42 SINAUDIO=1 node gen.mjs && ./snap.sh "$(python3 partes/ts.py a8+0.35)" portada` → portada-src/fondo-limpio.png; después `SINAUDIO=1 node gen.mjs` y desde la raíz
`flock /tmp/hyperframes.lock node herramientas/portada.mjs dist-la-nuestra` (pide el mp4 final).

## Dudoso
- En P3 la cabeza de Rubén y la burbuja tapan parte del papel "PEDIDO"; en P3 el tercio de abajo es escritorio.
- En las partidas, la burbuja del que llama sigue a la vista mientras contesta Rubén.
- P5 y Q5: el celular está parado mirando a cámara, no a ellos. · Cierre de 3,4 s.
- En la portada el sello pisa la cabecera del papel, y el título, el borde de abajo de las carpetas.
