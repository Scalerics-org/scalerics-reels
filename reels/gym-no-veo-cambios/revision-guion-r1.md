# gym-no-veo-cambios · revisión de guion y datos · ronda 1
Sobre `renders/gym-no-veo-cambios-final.mp4` (52,0 s), cuadros cada 0,5 s y cada 0,1 s en 12,5-15,5, 23,8-26,8 y 29,5-32,5. Ningún arreglo pide tomas nuevas de voz.

## ALTA
**A1 · 13,05-13,5 · el cartel del flashback dura ~0,45 s.** "Hace cuatro meses." se va cuando entra "¿No hay una más liviana?" y no vuelve hasta el corte (~14,9). Es el giro del reel (empezó con 20): mismo encuadre, misma ropa, misma sala. Sin sonido, quien no lo alcanzó a leer ve que la barra cambió de 40 a 20 y no sabe por qué, y se caen el rótulo de plata y toda la parte 2.
Arreglo: dejar el chip todo el plano (13,05-14,9), arriba de la burbuja, como ya se hace en 24,3-25,2. En `gen.mjs`, `s02-chip`: fin = `T.p4`, y subir su `top` de 250 a ~160 si pisa la burbuja. Voz: 0 tomas.

## MEDIA
**M1 · 0-22, 27,3-29, 31-33, 40,8-43 · 40 kg de peso muerto es poco para el que nos mira, y la barra se lee como 40 de cada lado.** Hay un "40" en cada punta, con forma de disco: un dueño de gimnasio suma 80, y después el celular dice "40 kg". Y si son 40 en total, el remate de 19,5-22 (un profe que no los mueve con dos manos) no es creíble y deja mal parado a Mauro. Es el comentario fácil del rubro.
Arreglo: decir "por lado" en pantalla: celular "20 kg por lado", tablet "20 → 40 kg por lado", gráfico "40 kg" con "por lado" abajo. Quedan 40 → 80 kg en discos: cierra con los dos números, hace creíble el esfuerzo del primer día y que Mauro no pueda. La voz sirve igual ("Con veinte." / "Cuarenta."). Ajustar `descripcion.txt` ("con 40 kilos por lado", "había empezado con 20") y la cuenta de `fuentes.md` (son 40 kg más en 29 visitas; a 2,5-5 kg por sesión sigue entrando). Voz: 0 tomas.

**M2 · 17,1-19,4 · el rótulo de plata no dice que se fueron ni que es plata perdida.** "3 socios que «no veían cambios» · $ 68.400 · por año" se puede leer como lo que pagan. La cuenta está bien (3 × 1.900 × 12 = 68.400).
Arreglo: "3 se fueron: «no veo cambios»" / "$ 68.400" / "menos por año". Voz: 0 tomas.

## BAJA
**B1 · 33-38 · en la parte 2 Nacho repite "No veo cambios" teniendo el historial en el celular.** Se entiende como callback, pero no se ve de dónde sabe "Con veinte.". Opcional: chip verde "Anotado: 20 kg ✓" sobre "Con veinte." (~37,3-38,1). Voz: 0 tomas.
**B2 · 30,15 contra 41-43 · el montaje muestra "Mes 4. · 35" y el gráfico salta de "Mes 3 · 30" a "Hoy · 40".** No es un error (está previsto en `fuentes.md`), pero falta el 35. Opcional: quinta columna "Mes 4 · 35" si entra sin achicar los textos.
**B3 · 50,25-52 · "Cada entrenamiento anotado, y a quién hablarle"** queda cojo. Mejor: "Cada entrenamiento anotado. Y sabés a quién hablarle."
**B4 · descripcion.txt · "Levantar la persiana no cuenta."** contesta el chiste y suena a reto. Mejor cerrar en la pregunta: "Y vos, ¿hace cuánto que no entrenás en tu propio gimnasio?"

## Revisado y bien
- **Remates:** el mejor es "¿No las anotás vos?" × 2 con las dos burbujas a la vez; "Con menos." y "¿Levantar la persiana cuenta?" también pegan. Sí se lo mandaría un dueño a otro, sobre todo por el final.
- **Cuentas:** 29 visitas en ~17 semanas = 1,7 por semana; responde la pregunta de 3 s. Columnas proporcionales a 20, 25, 30 y 40. Tres tildes al llegar a "Mes 4.".
- **Estructura:** parte 2 + cierre = 28 de 52 s (54 %). Largo dentro de 46-53.
- **Solución:** anotar con un toque, historial y panel: se entiende y es un sistema a medida posible. No dice que se anote solo.
- **No promete** resultados físicos ni que el socio se quede; nadie habla del cuerpo; "misma carga", no "mismo peso".
- **Texto:** voseo, tildes y signos bien; sin rayas largas, emojis, marcas ni "bot".
- **Repetición:** ningún remate repetido en los otros ocho `gym-*`. El esquema "¿cuántas…?" recuerda a `gym-que-me-toca`, con otro chiste.
- **Portada:** 3 palabras, rubro, personajes arriba, "40" entero.
