# vete-turno-bano · notas del constructor (corrida 06-12, segunda mitad)

Estado al retomar: voces (13 tomas + narrador reusado), gen.mjs, tres.js (los 3 sets, todos los planos, poses,
insertos, globos), capas HTML y mezcla ya estaban hechos. Faltaba: QA, check, render, paso 10, portada.

Comandos (desde reels/vete-turno-bano; todo lo que abre Chrome con `flock /tmp/hyperframes.lock`):
- `node gen.mjs` (MEDIR=1 escribe stems; SINAUDIO=1 no rehace la mezcla; LIMPIO=1 sin capa plana ni burbujas)
- `python3 medir.py` (voz sobre resto por tramos) · `python3 medir-sfx.py <mp4|mezcla.wav> assets/audio/stem-voz.wav`
- `bash pasada.sh <n>` (3D cada 0,5 s) · `bash pasada-snap.sh <n>` (con HTML) · `bash cortes.sh <n> < /dev/null`
- render: `flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/vete-turno-bano.mp4`
  y `bash paso10.sh` -> renders/vete-turno-bano-final.mp4
- portada (desde la raíz del worktree): `flock /tmp/hyperframes.lock node herramientas/portada.mjs vete-turno-bano`

Cambios de esta mitad:
- s09-cierre (línea chica final) arranca a DUR-2,0 (antes 1,7) para que se lea 2 s.
- pasada-snap.sh: `< /dev/null` a snap.sh y hojas.sh (npx/ffmpeg se comían la lista de tiempos).

Medidas: DUR 48,9 s · P1 21,86 · P2 23,97 · solución (P2..DUR) 24,93 s = 51 % (56 % con el cartel) ·
voz-resto mínimo 14,7 LU (pareado), 7,1 criterio viejo · máximo sin voz -31,0 LUFS · integrado -14,0 · check 0 errores.

## Estado final (corrida 06-12)
- QA 3D cada 0,5 s (pasada p0), con capa HTML cada 0,5 s (s1/s2), cuadro a cuadro en los cortes de P1-P5 (c1) y de la
  parte 2 (c2), y sobre el MP4 final cada 0,5 s desfasado (renders/qa2): sin defectos de gravedad alta.
- Render: 34 min 17 s de captura (2 workers, SwiftShader, sin contar la espera del candado). Paso 10 (paso10.sh): 1 min 5 s.
  renders/vete-turno-bano-final.mp4: 48,9 s, -14,0 LUFS, pico -5,0 dBFS, máximo sin voz -31,0 LUFS.
- Portada: portada.json + portada-src/fondo-portada-7.9.png (LIMPIO=1, cámara 40.95,1.66,1.05 -> 39.68,0.72,-1.3, fov 60).
  "Sábado, 10:40." / "¿Con qué mano?" / VETERINARIAS. Regenerar: desde la raíz, flock ... node herramientas/portada.mjs vete-turno-bano.
- Defectos menores que quedan: el copo que cae en P5 y Q5 se ve como un disco blanco chato un instante antes de caer;
  en el plano de la nariz (P3) la cabeza de Bruno toca el borde izquierdo (primer plano de perfil, a propósito).
