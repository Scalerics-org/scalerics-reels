# vete-historia · revisión de arte r3 (QA visual independiente sobre renders/vete-historia-final.mp4, 43,07 s)

Material en `renders/qa-arte-r3/`: cuadros cada 0,25 s (`f/fNNN.png`, fNNN = (N-1)·0,25 s), hojas 8x3 (`hoja0.png` = 0-5,75 s …
`hoja7.png` = 42-43), cuadros enteros `full/t<seg>.png`, pares a media escala `p_<a>_<b>.png`, recortes `z_*.png`, y cuadro por
cuadro a 30 fps ±0,3 s en los 25 cortes detectados (scene > 0,2: 1,57 · 2,97 · 3,77 · 5,8 · 6,67 · 8,07 · 8,37 · 8,47 · 10,67 ·
12,67 · 13,77 · 14,47 · 16,0 · 16,7 · 19,97 · 23,83 · 24,6 · 25,5 · 29,13 · 30,2 · 31,2 · 33,83 · 34,03 · 36,23 · 39,6, más el iris
22,1-22,4) en `cortes/c_<seg>.png`, agrupados en `cortes/v_a.png` … `v_d.png`; el mate en `cortes/mate_16.2.png`, Q5 en
`cortes/q5.png` y `cortes/toto_turn.png`. Portada en `portada_chk.png` (líneas rojas = y 285 / 1635).

**Veredicto: sin ALTAS. Se puede entregar.** Las 2 ALTA de r2 están resueltas: en Q5 Toto ya no toca a Bruno (mira el premio y
con "¡Pollo, no!" gira la cabeza en ~5 cuadros, suave) y el puente de los lentes de Fede va sobre la nariz, sin cruzar el ojo
(`z_15_lens.png`). Quedan 4 MEDIAS: 3 vienen de r2 sin resolver y 1 resuelta a medias. Ninguna se ve como un bug grosero.

Lo que está bien: cuadro 0 con "VETERINARIAS" y la escena en curso; burbujas de P4f y Q3v arriba de la cabeza con la cola
hacia abajo; P4 la ficha casi a sangre; la notificación muda de Q4 se lee (≥ 40 px, ~60 % del ancho, `p_34.25_34.6.png`);
contraplanos de Vero sin la cabeza de Toto flotando; iris del cartel a Q1 limpio; cierre ~3,5 s con la tarjeta "Comentá
FICHA" legible; sin texto fantasma, sin pantallas negras ni lisas en ningún corte. Ortografía de burbujas, rótulos e interfaz:
sin errores. Portada: Fede, Toto y Vero llenan la mitad de arriba, sello VETERINARIAS, "Sábado de guardia." / "¿Es alérgico?",
todo entre y 285 y 1635, sin texto del video asomando.

## Estado de r2

| r2 | Gravedad | Defecto | Estado r3 |
|---|---|---|---|
| 1 | ALTA | hocico/lengua de Toto en la cara de Bruno (Q5) | **Resuelto** (`cortes/q5.png`, `z_37.5.png`: la oreja de Toto pasa por detrás de la cara de Bruno, sin contacto; giro suave en 38,1-38,3) |
| 2 | ALTA | varilla atravesando el ojo de Fede | **Resuelto** (`z_15_lens.png`; también en Q5 y portada) |
| 3 | MEDIA | burbujas sobre la frente con la cola hacia arriba | **Resuelto** (`p_13.9_15.0.png`, `p_27.0_32.0.png`) |
| 4 | MEDIA | lentes de 3/4 = monóculo + raya suelta | **Resuelto según lo pedido** (dos aros, sin patilla suelta). Queda que de perfil el aro lejano flota fuera de la silueta de la cara (BAJA 5) |
| 5 | MEDIA | pop del mate en P4b | **Parcial**: la bajada final a la arena es suave, pero el brazo y el mate saltan del pecho a la rodilla en un cuadro (ver 4) |
| 6 | MEDIA | celular de Inés en la oreja no se lee | **No resuelto** (ver 1) |
| 7 | MEDIA | guía de "Sala de espera: llena" en la cabeza de Vero | **No resuelto** (ver 3) |
| 8 | MEDIA | cabeza de Toto flotando en los contraplanos de Vero | **Resuelto** (queda una astilla naranja en el borde, BAJA 11) |
| 9 | MEDIA | franja vacía abajo en P4 | **Resuelto en lo principal** (franja de ~100 px, BAJA 10) |
| 10 | MEDIA | notificación de Inés chica | **Resuelto** |
| 11 | MEDIA | mechón de pelo atravesando el sombrero | **No resuelto** (ver 2) |
| 12-22 | BAJA | entrega de ficha, guía de Fede, oreja en Q3v, guía PREMIOS, medias palabras en P2f, patilla de Inés, mano gigante, burbuja pisa rótulo, "Hoy 10:15" vacío, asa del termo, celular de Vero | Resueltos: 14, 15 (punto en el borde), 17, 22 aceptable. Siguen: 12, 13, 16, 18, 19 (ahora pisa más), 20, 21 |

## Defectos r3

### ALTA
Ninguna.

### MEDIA

1. **9,0-13,6 s (P3 "¡¿Qué?! ¡Hay viento!" y P3c "¡Está en la ficha!")** · `z_9.5_phone.png`, `p_9.5_12.0.png` (izquierda),
   `hoja1.png` filas 2-3, `hoja2.png` fila 1. Inés tiene el puño en la sien y lo único que se ve del celular es una banda navy en
   la muñeca: se lee como pulsera, no como teléfono. Sin sonido no se entiende que está hablando por teléfono (el chiste de
   gritar por el viento). Pendiente desde r1.
   *Sugerencia:* el celular por delante de la mano, de canto a cámara, del alto de la oreja a la mandíbula, con la pantalla
   o el borde crema visible; o la mano abierta sosteniéndolo.

2. **16,0-16,7 s (P4b), 35,0-36,0 s (Q4) y, chico, 39,6-43 s (cierre)** · `z_16.25_hat.png`, `p_34.75_35.25.png` (derecha),
   `p_40.5_42.5.png` (derecha). Un bulto de pelo castaño atraviesa la copa y el ala del sombrero de Inés (se ve encima del ala,
   delante de la copa). En P4b y Q4 el plano es cerrado y se ve claro. Pendiente de r2.
   *Sugerencia:* esconder el rodete/coleta bajo el sombrero (escala ~0,7 o bajarlo) o agrandar la copa; mirarlo desde las
   cámaras de P4b y Q4.

3. **18,7-19,97 s (P5, rótulo "Sala de espera: llena")** · `z_19_guia.png`, `p_17.5_19.0.png` (derecha), `hoja3.png` fila 1. La
   guía cruza la espalda de Vero y termina en el cuello/la mandíbula de Vero (justo delante de la persona de la sala). Se sigue
   leyendo como que Vero es "la sala de espera". Pendiente de r2.
   *Sugerencia:* que el punto termine en la gente de la sala, a la derecha de Vero (x ≈ 980-1040, y ≈ 900-1000 en 1080x1920),
   con la línea pasando por la derecha de Vero, o sacar la guía.

4. **16,23→16,27 s (P4b, Inés apoya el mate)** · `cortes/mate_16.2.png` (cuadros 4→5), `cortes/c_16.0.png`. El mate y el
   antebrazo saltan del pecho a la rodilla en un cuadro; después sí baja suave hasta la arena (16,27-16,45). Se ve como un
   tirón en un plano quieto de 0,7 s que es el "gesto" del remate.
   *Sugerencia:* que el plano arranque con el mate ya a la altura de la rodilla (el resto ya está bien), o interpolar el brazo
   desde el pecho en 0,2-0,3 s.

### BAJA

5. **2,97-3,77 s y 6,67-8,07 s (P2/P2b, Fede de perfil)** · `z_3.25_lens.png`, `z_6.8_lens.png`. El aro lejano de los lentes
   queda entero por fuera de la silueta de la cara, flotando en el aire, y sin patillas los lentes no se apoyan en nada. Se
   entiende como lentes, pero se ven "pegados" delante de la cara. *Sugerencia:* que el aro lejano quede detrás del perfil (recortado por la cabeza).
6. **7,0 s (P2b) y 24,5-25,3 s (Q1)** · `z_7.0_stick.png`, `p_24.5_25.0.png` (derecha). La cola de Toto (blanca con punta
   naranja) asoma horizontal desde atrás del hombro/codo de Fede como un palito o un cigarrillo. *Sugerencia:* cola más
   arriba o hacia el otro lado.
7. **9,0-10,7 s (P3)** · `z_9.5_burb.png`. La burbuja "¡¿Qué?!" pisa ~40 px el borde de abajo del rótulo "Inés: de vacaciones.".
   Se lee, pero se ve amontonado. *Sugerencia:* bajar la burbuja 50 px o subir el rótulo.
8. **8,4-8,7 s (P3, la mano agarra el celular)** · `cortes/c_8.0.png` fila 2, `p_7.0_8.5.png` (derecha). Mano gigante con dedos
   como bultos que tapa casi todo el cuadro por ~0,3 s. Se entiende, se ve tosca. (r2 18)
9. **0,75-1,6 s (P1)** · `p_0.0_1.0.png` (derecha). La guía de "Fede · suplente de los sábados" termina en el borde de la mesa,
   delante de las piernas de Fede, no en el pecho. (r2 13)
10. **13,77-14,45 s (P4, la mancha)** · `p_13.9_15.0.png` (izquierda). Queda una franja navy de ~100 px abajo (y ≈ 1820-1920)
    bajo la ficha. Menor que en r2. *Sugerencia:* bajar/agrandar la ficha un 5 %.
11. **23,83-25,3 s (Q1b, "Eso lo sa…")** · `p_24.5_25.0.png` (izquierda). Una astilla naranja (oreja de Toto) en el borde izquierdo, y ≈ 780.
12. **25,5-27,3 s (Q2)** · `hoja4.png` filas 1-2. La tarjeta "Hoy 10:15 · Guardia" vacía ~1,9 s antes de que se escriba
    "Picadura de abeja". (r2 20)
13. **4,0-6,5 s (P2f)** · `p_3.25_4.5.png` (derecha). Medias palabras arriba y abajo de la burbuja "¿Esto dice…" ("bueno,",
    "ver estudio 3/1"). (r2 16)
14. **3,25 s (P2)** · `p_3.25_4.5.png` (izquierda). La entrega de la ficha no se ve: Fede estira el brazo hacia la mano de Bruno
    que tiene el inalámbrico. (r2 12)
15. **36,2-39,6 s (Q5)** · `p_37.5_38.5.png`. El premio en la mano de Bruno no se distingue (puño junto a la pata de Toto); el
    chiste se sostiene por la bolsita y el rótulo.
16. **9-17 s, 34-37 s (playa)** · `p_9.5_12.0.png`. El asa del termo sigue como una "C" despegada. (r2 21)

Conteo: 0 ALTA · 4 MEDIA · 12 BAJA.
