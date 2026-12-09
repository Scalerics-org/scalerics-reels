# estetica-gift-card · notas del constructor (09-12)

Proyecto con la forma de estetica-te-toca: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html,
index.html, assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js`, armada con las utilidades, el set del
centro, los globos/rótulos pegados a la cámara y los insertos de `reels/estetica-te-toca/assets/tres.js` + lo nuevo. Se
escribió por partes (fragmentos en el scratchpad) y se pegó en un solo archivo: editar `assets/tres.js` directo.
`assets/personajes.js` = el de estetica-te-toca sin cambios (Walter, Graciela = `clienta`, Jimena y Mariana con variantes
para la fila).

## Comandos (desde reels/estetica-gift-card)
```
TOMAS="a b c" bash partes/reintentar.sh                                   # tomas Gemini (partes/lineas.tsv)
LINEAS=partes/lineas-extra.tsv TOMAS="d e f" bash partes/reintentar.sh    # retomas de 02, 05, 13 (y lineas-extra2.tsv: 08)
bash partes/medir-tomas.sh      # recorta silencios a partes/rec/ y mide duración + "oyó:" (partes/rec/medidas.tsv)
bash partes/procesar.sh         # assets/voice/ desde las tomas elegidas (atempo y pausas internas acortadas)
node gen.mjs                    # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 sin capa plana ni globos
python3 medir.py                # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-huecos.py         # música y SFX solos en los tramos sin voz
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre               # snapshots con el candado
flock /tmp/hyperframes.lock node prev.mjs "t1;t2@px,py,pz,mx,my,mz,fov" renders/prev/x   # solo la capa 3D (FULL=1 a 1080)
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/estetica-gift-card.mp4
bash paso10.sh                  # paso 10 (loudnorm en dos pasadas) → renders/estetica-gift-card-final.mp4
```

## Voces
Ver `partes/voces.md`. Lorena Kore · Walter Umbriel · Graciela Gacrux · cartel Rasalgethi reusado de tienda-tenes-stock
(recortado a 2,30 s). w1, g5, l8 y g11 son el MISMO audio en la parte 1 y en la parte 2.
