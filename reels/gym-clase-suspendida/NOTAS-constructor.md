# gym-clase-suspendida · notas del constructor (09-12)

Proyecto copiado de `reels/gym-prueba` (gen.mjs con CORTE, chips HTML, cartel verde, mezcla bus → ganancia → limitador,
prev.mjs / snap.sh / hojas.sh / medir.py / medir-sfx.py / paso10.sh). Todo sale de `node gen.mjs`. La escena 3D está en
`assets/tres.js` (se armó UNA vez concatenando `partes/tmp/t3/{a,b,h,c,d,e,f}.js`: a = utilidades de gym-prueba, b = la sala
de spinning de gym-cupo, h = tarjetas/insertos de gym-prueba, c-f = lo nuevo); desde ahí se edita DIRECTO, no volver a
concatenar. `assets/personajes.js` = el de gym-prueba + el IK de los pies en los pedales (`p.pies`, traído de gym-cupo:
el de gym-prueba lo había perdido).

## Comandos (desde reels/gym-clase-suspendida)
```
TOMAS="a b c" bash partes/reintentar.sh   # tomas Gemini (partes/lineas.tsv)
bash partes/medir-tomas.sh                # recorta y mide "oyó:" (partes/rec/medidas.tsv)
bash partes/procesar.sh                   # assets/voice/ + assets/voice/corte.json (AT=1.1: todas las líneas un 10 % más rápidas)
node gen.mjs                              # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 sin capa plana
python3 medir.py                          # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # tramos sin voz (techo -31)
flock /tmp/hyperframes.lock node prev.mjs "t1,t2" renders/prev/x       # solo la capa 3D ("t|cam;t|cam" para probar cámaras)
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre           # snapshots con el candado
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/gym-clase-suspendida.mp4
bash paso10.sh                            # → renders/gym-clase-suspendida-final.mp4 (PRUEBA=1: solo audio, da "linear")
```
Portada: `portada.json` con t 16,2 (P3m) y `portada-src/fondo-limpio.png` = `SINAUDIO=1 LIMPIO=1 VER=portada node gen.mjs &&
FULL=1 flock /tmp/hyperframes.lock node prev.mjs 16.2 renders/prev/porf` (VER=portada = `CAM_PORTADA`, más abierta que P3m:
Mauro en pijama con el paraguas dado vuelta, los nueve bajo el alero y el cartel ESTUDIO MAURO arriba). Después
`SINAUDIO=1 node gen.mjs` para volver al normal. `herramientas/portada.mjs` pide el mp4 final en la rama: no se corrió.

## Voces (partes/procesar.sh) — elegidas por STT y duración, NO escuchadas
Romi **Achernar** 01-romi-b (huecos 0,56 → 0,30 y 0,60 → 0,28, atempo 1,12, filtro WhatsApp 300-3400 Hz + compresor) ·
Mauro **Sadaltager** 02-c, 04-c ("suspendí No vieron el grupo": el STT pierde el "La"), 07-a, 11-b, 12-b (las tres de
micrófono: highpass 120 + eco corto), 13-c (atempo 1,08; "Comenta pijama…": PIJAMA se oye) · Graciela **Gacrux** 03-a,
05-a (la más corta y plana; P3 y Q4, MISMO archivo), 09-c (hueco 0,41 → 0,28), 10-b · Nacho **Achird** 06-a · narrador
**Rasalgethi**: la toma `11-narrador-b` de `reels/vete-castracion` (mismo texto), atempo 1,18. Todas las demás con atempo 1,1
(AT). Cada voz a -16 LUFS. CORTE (silencedetect -38 dB, `assets/voice/corte.json`): r1 0,83 / 2,31 · m2 0,95 · m4 0,91 ·
g9 0,77 · g10 0,59 · g3 0,70. En Q1 el audio de Romi se corta en 2,27 s ("Mauro… me quedé sin voz."; la burbuja-audio
muestra el resto): `R1_CORTO`, plan.md "si la parte 2 se alarga".

## Duración y planos (s): 44,00
Parte 1 0-19,42 · cartel 19,42-21,85 · parte 2 21,85-40,22 · cierre 40,22-44,00 (parte 2 + cierre = 22,15 s, 50,3 %).
Para entrar en 44 s: sin la historia de 3 vistas, Q1 con el audio de Romi cortado, voces a 1,1, el celular del manubrio
(Q4c) entra CON "Los cuatro." (no después).
- P1 0 (GIMNASIOS + "Martes, 6:10.", Mauro sentado en el borde de la cama en pijama, el despertador 06:10 a la derecha, la
  burbuja-audio de Romi abajo que se completa con la voz; GIMNASIOS se va a 3,93) · se para 3,98 (grúa) · "Tranquila, Romi.
  Yo aviso." 4,20
- P2 5,81 (inserto del celular, Mauro detrás): el grupo SOCIOS (183): el aviso 5,93, la catarata 6,21, rótulo rojo "Tu aviso:
  40 mensajes más arriba" 6,91 · la lista 7,46 (tildes rojas 7,58-8,34, reloj rojo 6:20 → 6:51, "Avisados a mano: k de 14")
  · el chat de Nacho 8,61 (la foto = render target de la puerta, "¿Abrís?")
- P3 9,43 (la vereda bajo la lluvia, "Martes, 7:00.": Mauro entra corriendo por la izquierda, el paraguas se da vuelta 9,98,
  el contador rojo 9,68/9,98/10,28) · P3b 10,48 (por encima del hombro: "Mauro, ¿y la clase?" 10,58 / "¡La suspendí! ¿No
  vieron el grupo?" 12,03) · pausa 0,62 · P3g 14,52 (primer plano de Graciela con la toalla en la cabeza y gotas: "¿Cuál de los
  cuatro?" 14,62) · P3m 15,53 (Mauro de frente, las llaves, los cuatro chips de grupo 15,61-15,97)
- P4 16,42 (la sala de mañana desde atrás, "7:10.", los nueve en las bicis con charquitos: "¿No estaba suspendida?" 16,74) ·
  P4b 17,98 (Mauro en pijama con los auriculares en la bici de instructor: "La de las siete." 18,30, burbuja de micrófono;
  toca el manubrio y arranca la música 19,06)
- cartel 19,42-21,85 ("Unos avisos" / "automáticos" / "más tarde…"; iris de la parte 2 sobre el despertador, 780,1240)
- Q1 21,85 (el MISMO encuadre del dormitorio; Romi cortada 22,05; "Tranquila, Romi. Yo aviso." 24,44; zambullida al celular
  25,46-25,88) · Q1i 25,88 (la app: Suspender clase 26,22 → opciones → Avisar a los 14 26,80 → Enviado a 14 ✓ · 6:11 26,96;
  rótulo "Un toque: le avisa a cada reservado")
- Q2 27,62 (la casa de Graciela, "6:14.", piloto y bidón; vibra 27,82) · Q2i 28,12 (su WhatsApp, toca "Pasarme a las 19"
  29,17 → "Listo ✓ · Spinning 19:00 · bici 2" 29,31) · Q2b 29,81 ("Bueno. Vuelvo a la cama." 29,91, cuelga el piloto 30,16 y
  deja el bidón)
- Q3 31,82 (el panel "Clase suspendida": 14/14, 0 → 12, otro día 2, 19:00 llena) · Q3p 33,32 (la misma puerta, vacía, "7:00.",
  "En la puerta: 0") · Q3d 34,10 (Mauro dormido en la cama, el celular boca abajo, "6:15 · Mauro: durmiendo", ronquido)
- Q4 34,90 (la sala de noche, 14 bicis ocupadas, contador "Reservados 14 / Vinieron 14 ✓": "Mauro, ¿y el grupo?" 35,20) ·
  Q4b 36,44 (Mauro de gimnasio: "Quedó para los memes." 36,55) · Q4g 37,88 (Graciela en la bici 2: "¿Cuál de los cuatro?"
  38,06) · Q4c 38,99 (el celular del manubrio: el grupo con "¡Feliz cumple, Graciela!"; "Los cuatro." 39,05)
- C 40,22 (Mauro a cámara: "Comentá PIJAMA…" 40,34; tarjeta PIJAMA 40,52-42,45; línea chica 42,45-44,00)

## Mundo
- LA SALA (origen): la de gym-cupo (14 bicis, tarima, parlante, reloj 07:10 / 19:00, ventilador) + una ventana con lluvia en
  la pared +x y charquitos bajo las 9 bicis ocupadas en P4. Luz `salaM` (fría) en P4, `salaN` (la de gym-cupo) en Q4/C.
- EL DORMITORIO (x = -30): pared crema, piso de madera, ventana con lluvia, cama con respaldo navy3 y frazada navy con guarda
  verde, mesita con velador (luz cálida puntual) y despertador digital 06:10 de 7 segmentos (el del reloj de la sala), mate.
- LA CASA DE GRACIELA (x = 40): el living de gym-baja (almohadón lila), ventana con lluvia, perchero de pie, mesita con lámpara.
- LA CALLE (x = 60): la fachada de gym-prueba sin lo de Vera, de mañana gris: puerta de vidrio CERRADA con el cartelito CERRADO,
  alero navy3 con canto crema, vereda mojada (roughness 0,32), 5 charcos con anillos (función de t), farol y árbol.
- Lluvia: `crearLluvia` (230 cajas instanciadas de 1,6 cm × 42 cm, y = H - mod(y0 + v t, H), ladeo 0,12) solo en la calle,
  entre el alero y z 4,2 (más cerca de la cámara se veían barras); ventanas: `crearVidrioLluvia` (canvas redibujado por cuadro,
  cielo plano + trazos gruesos + gotas).
- Personajes: `mauroP` (pijama a rayas = textura en camisa y pantalón, pantuflas, campera navy3 solo en P3, auriculares solo en
  P4, acostado en Q3d rotando la raíz), `mauroG` (Q4/C), `graciela` (piloto = campera 0x2c4268 en P3/Q2; toalla-capucha en P3;
  toalla crema al cuello en P4; vincha y toalla verde en Q4), `nacho` (mochila en P3), 12 socios de relleno (A-G en la puerta y
  P4, H-L se suman en Q4). La foto de Nacho: `renderFoto()` (render target 620×520, una vez, tiempo fijo, sin Mauro ni Nacho).

## Mezcla (MEDIR=1 node gen.mjs)
mezcla.wav -14,0 LUFS; voz contra resto (ventanas pareadas): mediana +28,1 LU, mínimo +19,4 LU. Tramos sin voz: máximo -31,8
LUFS (medir-sfx.py). `PRUEBA=1 bash paso10.sh`: linear, -13,94 LUFS, TP -2,48. SFX_DB = -4 (todo lo que no es voz) para que la
catarata de notificaciones (6,2-6,9) y lluvia + pasos (P3) no pasen -31. Lluvia real CC0 (BigSoundBank, fuentes.md), ronquido
real CC0 (de dist-comisiones). Música: spinning.mp3 arranca seca en 19,06 y corta con el stinger; Q4 bajo las voces.

## Pasadas propias
- prev a-f (capa 3D): todos los planos de personajes estaban pegados a las caras (en 9:16 el ancho manda): cámaras más lejos
  y más altas; P1 se rearmó (Mauro en el borde derecho de la cama, mesita a su derecha, despertador ×1,35 girado a cámara: se
  lee 06:10 entero); la capucha de Graciela tapaba los ojos → casquete inclinado hacia atrás (borde sobre las cejas); P3g la
  cámara estaba dentro de la capucha; P3m Mauro de espaldas → de frente con la cámara en la vereda; P4b y Q4g la cámara estaba
  dentro de una cabeza; Q1 la segunda clave era la cámara vieja (se acercaba a la cara); el mate tapaba el último dígito.
- pasa1 (cada 0,5 s desde 0,25, con capa HTML): el contador de P3 tapaba el cartel ESTUDIO MAURO → abajo a la derecha;
  el paraguas dado vuelta cruzaba la cara de Graciela en P3b → baja al costado de Mauro antes del corte; los chips de hora
  "7:10." / "Martes, 19:00." / "Martes, 6:10." pisaban las burbujas de micrófono y la de Q1 → terminan al empezar esos planos;
  burbujas de micrófono a cy 210 y cámaras de P4b/Q4b/Q4c/C con la cabeza más abajo; "SUSPENDIDA" pisaba "Reservados: 14";
  la tilde de "Enviado a 14" pisaba el texto.
- pasa2 (cada 0,5 s desde 0,5): la lluvia pegada a la lente se veía como barras translúcidas (P3b, P3m) → z1 4,2; la cola de
  la burbuja de Q1 apuntaba para arriba (coronilla más baja); el reloj de la sala cortado en Q4g → oculto en ese plano;
  "Quedó para los memes." tocaba los bordes → 66 px. pasa3: los cuadros corregidos, ok.
- `check --json`: ok (0 errores). No se renderizó el mp4.

## Flojo / para los revisores
- Ninguna voz se escuchó (elegidas por STT). Romi: que el susurro se entienda; m4: el STT no oye el "La" de "¡La suspendí!".
- P2: Mauro detrás del celular apenas se ve (de pecho para abajo); el montaje es casi todo interfaz.
- P3: el paraguas dado vuelta se lee como varillas y tela navy; la toalla-capucha de Graciela parece más gorro que toalla.
- P3b: la nuca de Mauro ocupa el tercio de abajo (plano por encima del hombro).
- P4 (y Q4): plano general desde atrás, las cabezas de la última fila grandes adelante y Mauro chico al fondo.
- Q3d: Mauro acostado ENCIMA de la frazada (no tapado); de perfil.
- Graciela en P3 no se ve "chorreando" salvo las gotas de la capucha en P3g; el pelo de los socios no está mojado.
- Q4c: el celular está "en el soporte del manubrio" como inserto, no se ve el soporte.
- No se miró cuadro por cuadro a 30 fps en los cortes.
