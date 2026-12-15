# gym-que-me-toca · revisión de arte r3 (QA visual independiente, sobre el MP4 final)

Archivo: `renders/gym-que-me-toca-final.mp4` (45,0 s, 1080x1920, 06:37). Método: cuadros cada 0,25 s en
`/tmp/qa-gym-arte3/f/NNNN.jpg` (cuadro N = segundo (N-1)/4), hojas `/tmp/qa-gym-arte3/hoja0-3.png`, tiras a 30 fps
(±0,17 s) en los 26 cortes de `select='gt(scene,0.3)'` más el cartel y Q1 (`/tmp/qa-gym-arte3/c/c_<t>.png`, unidas en
`c/g1-g4.png`), recortes a tamaño completo (`a.png` … `k.png`, `q1.png`) y la portada (`por.png`).

## Veredicto

**Se puede entregar.** No hay defectos de gravedad alta ni media-alta: nada de texto fantasma, texturas negras, pantallas
lisas, geometría que atraviese caras, brazos de maniquí ni ortografía mala. Cuadro 0 con GIMNASIOS grande (~820 px) y la
escena en curso; tarjeta "Comentá RUTINA" legible (42,2-45,0) con "scalerics.com" en verde. De los 20 defectos de r2,
15 quedaron corregidos; los que siguen son bajos o media-baja (encuadre y franjas). Lo de abajo es opcional.

## Verificación de r2 contra el mp4 nuevo
- 1 Q3s brazo rígido en el hombro: **corregido** (Mauro señala abajo, Graciela en sentadilla con mancuerna; `f/0142.jpg`).
- 2 Q4 Graciela cortada: **corregido** en lo principal (entera; ver r3-5).
- 3 Nacho cortado en P3/Q2n: **corregido** (`f/0026.jpg`, `f/0118.jpg`).
- 4 Reloj tapado en P4m: **corregido** (oculto).
- 5 P4s lejano: **mejorado** (push-in), queda franja de colchoneta (r3-3).
- 6 Cartel: **corregido**, "Un sistema / más tarde…" completo ~1,2 s (20,7-21,9), iris sin verde vacío.
- 7 P2b burbujas sobre caras / nuca: **corregido** (burbujas a los costados, pelo en la nuca, sin techo de afuera).
- 8 Mauro cíclope: **mejorado**; queda un 3/4 en 2,5-3,2 (r3-6).
- 9 franja lisa en la ficha: **corregido** (fondo navy con franja verde).
- 10 ficha de canto: 2 cuadros (~0,07 s), ya no se nota.
- 11 FICHAS tachado → BANDAS: **se lee** ("FICHAS" tachado en rojo arriba de "BANDAS", `f/0107.jpg`).
- 12 cierre: aire arriba **corregido**; franja de abajo sigue (r3-1).
- 13 burbuja/techo en P1: **corregido**.
- 14 Nacho que se levanta rápido: sigue (r3-7).
- 15 cronómetro del pecho: **corregido** (0:30).
- 16 manos sueltas: queda una (r3-4).
- 17 marco lila: **corregido** (navy). 18 "Al día: 20": **corregido** (navy).
- 19 botellas-auriculares: ya no se ve en Q2m (el estante queda arriba de la cabeza).
- 20 "4 se fueron así": sigue (r3-9, guion).

## Defectos que quedan

1. **42,2-45,0 s · media-baja** · cierre: debajo de la tarjeta y la línea de scalerics.com queda ~19 % de piso navy liso
   (y ≈ 1560-1920). `f/0172.jpg`, `f/0180.jpg`, `i.png`. Corrección: subir cámara+tarjeta o meter el mostrador/la tablet
   más abajo; si G3 impide bajar texto, aceptable.
2. **35,9-38,4 s · baja** · Q4 abierto ("Nacho, ¿y eso?"): ~20 % de abajo es colchoneta verde lisa (y ≈ 1580-1830) y asoma
   media cara de un socio en el borde izquierdo detrás de Graciela. `f/0145.jpg`-`f/0150.jpg`, `h.png`. Corrección: bajar la
   mira 3-5° o un push-in leve; sacar al socio del borde.
3. **18,9-20,6 s · baja** · P4s (la sentadilla a la par): mejor que r2, pero ~25 % de abajo sigue siendo colchoneta lisa y
   Graciela toca el borde izquierdo (brazo cortado). `f/0078.jpg`, `c.png` (derecha). Corrección: bajar la mira de la cámara.
4. **14,0-14,5 s · baja** · las fichas desparramadas: una mano suelta (sin brazo ni personaje) asoma debajo de la caja dada
   vuelta, a la izquierda. `f/0058.jpg`, `j.png` (centro). Corrección: ocultar la mano de Mauro en ese plano o encuadrarlo.
5. **35,0-35,8 s · baja** · Q3s "Mauro: enseñando": Mauro cortado por el borde izquierdo (hombro y brazo afuera) y un objeto
   verde suelto pegado al borde. `f/0142.jpg`-`f/0144.jpg`, `g.png` (izquierda). Corrección: correr la cámara 5-8 % a la izquierda.
6. **2,5-3,2 s · baja** · P1 "Ya te digo. Busco tu ficha.": Mauro en 3/4 con un solo ojo y la barba tapando media cara
   (se lee de perfil, pero raro). `f/0012.jpg`, `k.png` (centro). Corrección: menos giro de cabeza en ese tramo.
7. **22,8-23,0 s · baja** · Q1: Nacho se levanta y sale en ~0,3 s pasando por delante del torso de Mauro (la cabeza de Nacho
   tapa un instante la barbilla de Mauro, sin atravesarla). `q1.png` (cuadros 4-6). Corrección: salida en ≥ 0,6 s.
8. **26,2-27,0 s · baja** · Q2 "Nacho.": Mauro mirando la tablet desde arriba se ve como una bola de pelo con dos ojos
   asomando; la cara casi no se lee. `f/0106.jpg`-`f/0109.jpg`, `e.png` (centro). Corrección: cámara un poco más baja.
9. **13,7-15,7 s · baja (guion)** · rótulo "4 se fueron así / $ 7.600 por mes": "así" depende del plano anterior. Ya dado
   por bueno en guion r2; se deja anotado.
10. **33,5-35,0 s y 7,8-9,8 s · baja** · textos chicos de interfaz: "23 en sala", "Lunes · 19:35" del panel y "Turno 19:00 ·
    23 en sala" rondan 20-26 px; no cargan información clave. Franja crema lisa abajo del panel 19:35 (~14 %, `f/0136.jpg`).
    Corrección opcional: subir esos textos a ≥ 30 px.

## Portada (`portada.png`, 1080x1920)
Bien: Graciela (entera, cara completa) y Mauro con la caja FICHAS y la ficha "Gustavo" llenan la mitad de arriba; sello
GIMNASIOS (~y 285-380) sobre la pared, ya no sobre la vincha; "Lunes, 19:00." / "¿Qué me toca?" en verde; todo el texto
entre y 285 y ~1600; fondo limpio sin restos del video, sin reloj. Nada sobre caras. Sin defectos.

## Lo que está bien
Cuadro 0 (GIMNASIOS + escena en curso); contadores coherentes (1 → 9 → 23; 0:14 → 0:30 ✓; 14 → 23 de 23 ✓; 35 tildes);
burbujas y rótulos sin errores de ortografía; cartel legible; callbacks (mismo encuadre de P1 en Q1, caja BANDAS, "Dale
cuatro semanas"); tarjeta de cierre clara.
