# taller-el-ruido · fuentes

En pantalla y en la voz **no hay estadísticas**. Lo único técnico que se afirma es "Suena a homocinética", sobre un clac-clac-clac al doblar a fondo y
despacio. El resto es un caso inventado. Consultado el 25-12-2026.

## El clac-clac al doblar puede ser la junta homocinética
- RACE (automóvil club de España), leída: sonido metálico y rítmico, "clac-clac-clac", sobre todo con la dirección girada al máximo y a baja velocidad.
  Por el guardapolvos de goma roto se va la grasa y entra suciedad. https://www.race.es/junta-homocinetica-rota-sintomas
- AA1Car (referencia técnica de talleres, EE. UU.), leída: "A popping or clicking noise when turning". https://www.aa1car.com/library/cvjoint2.htm
- Tercera, leída: Autonoción, "el dichoso clac-clac-clac al girar: es el síntoma de manual". https://www.autonocion.com/junta-homocinetica-que/
- **Por eso es intermitente:** suena doblando, no derecho. Es una posibilidad, no un diagnóstico: Óscar dice "Suena a" y lo manda al elevador.
- No usar el "90 %" que da RACE: no hay segunda fuente.

## Un objeto suelto hace un ruido que parece del auto
- Carbuyer (Reino Unido), leída: una de las mejores maneras de empezar es sacar todo lo suelto de los huecos, la guantera y el baúl; casi cualquier cosa
  puede golpear contra el plástico. https://carbuyer.co.uk/tips-and-advice/305948/does-your-car-make-a-rattling-noise-heres-what-to-do
- Dummies (Auto Repair), leída: revisar si hay algo en la guantera o en el baúl que se mueva.
  https://www.dummies.com/article/home-auto-hobbies/automotive/car-repair-maintenance/general-car-repair-maintenance/how-to-assess-vehicle-squeaks-rattles-and-vibrations-196492/
- Que ruede justo al doblar es física simple: lo empuja la curva.

## El ruido que en el taller no aparece, y grabarlo
- VehicleServicePros (revista de talleres), leída: a los técnicos les tocan problemas intermitentes y reproducir el síntoma puede llevar mucho tiempo.
  https://www.vehicleservicepros.com/industry-news/article/53089693/diagnosing-intermittent-drivability-issues
- Brake & Front End (vista solo en el resumen del buscador): si el problema intermitente no aparece en la visita, pedirle al cliente que guarde el clip.
  https://www.brakeandfrontend.com/dash-cams-and-goofing-around/
- National Post, 31-8-2018 (solo resumen del buscador, la página dio 403): grabar el ruido con el celular y contar la velocidad y las condiciones.
  https://www.pressreader.com/canada/national-post-latest-edition/20180831/282389810353301

## Seguridad: no graba el que maneja
- Decreto 181/2025 (IMPO), leído: "Conducir manipulando teléfono celular" (4.4.2) quita 6 puntos. https://impo.com.uy/bases/decretos/181-2025/5
- Intendencia de Montevideo, listado de infracciones: "conduce manipulando celular", decreto 81/014 (solo resumen del buscador).
  https://montevideo.gub.uy/sites/default/files/biblioteca/listadoinfraccionesyvaloractualizadovelocidad0.pdf
- El reel no cita la norma: la muestra (Graciela le gana de mano) y la página lo pide: "Que grabe el acompañante, o con el auto frenado".

## La cuenta del caso (inventada; no va a pantalla más que el total)
| vez | taller y vuelta manzana |
|---|---|
| Lunes 9:00 | 1 h 30 |
| Lunes, cuando vuelve de la esquina | 30 min |
| Miércoles | 1 h 15 |
| Viernes | 1 h 15 |
| **4 veces** | **4 h 30** |
- 4,5 h × $ 1.600 = **$ 7.200**. La hora es la de `taller-la-de-diez` y `taller-ya-que-estas` (rango y salvedades en el `fuentes.md` de esos reels:
  una sola fuente en pesos). No se muestra la tarifa ni se dice que sea "el precio".
- "1 visita · 10 minutos": del caso, no una promesa. Órdenes 1.702 y 1.703, matrículas, horas y "Mecánica Óscar": inventados, de la serie.

## Lo que hace el producto (y lo que no se promete)
El cliente abre el link de su turno, graba un video corto y marca cuándo lo hace; queda guardado en la orden de ese auto; el taller lo ve en la tablet
antes de que llegue y anota qué va a revisar. **El sistema no escucha, no reconoce ruidos ni diagnostica: el que diagnostica es Óscar.** No promete
que alcance con el video ni que se evite levantar el auto, y no manda nada solo mientras se maneja.
Que es realizable: el atributo HTML `capture` abre la cámara desde una página web, sin instalar una app.
https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/capture

## Marcas
Ninguna: auto, termo, tablet, celular y página genéricos.

## Voces y sonido
Óscar Charon · Maxi Puck · Walter Umbriel · Graciela Gacrux · cartel Rasalgethi (toma nueva). Música y efectos: los de `taller-ya-que-estas` y
`taller-la-de-diez` (créditos en su `fuentes.md`). Nada sintetizado con ffmpeg. **Bajados por el constructor (25-12; Freesound, previews HQ, CC0 1.0 verificado en cada página; solo recorte, fundidos y remuestreo):**
- **El TAC del termo:** "Stainless Steel Thermos.wav" de **FullMetalJedi**, #431143, golpes en un termo de acero.
  https://freesound.org/people/FullMetalJedi/sounds/431143/ . `assets/sfx/fs-tac-1.wav` (34,18 s) y `fs-tac-2.wav` (50,69 s): elegidos por hueco (la energía
  entre 200 y 800 Hz) y cola corta, medidos, no escuchados. El primer y el tercer golpe son el 1; el segundo, el 2.
- **El roce al rodar:** "dish - metal thermos sounds 01.wav" de **Anthousai**, #399005 (4,30-5,40 s, `assets/sfx/fs-rueda.wav`).
  https://freesound.org/people/Anthousai/sounds/399005/
- El clac-clac-clac del auto de Sergio: `k-metal-medio-1.wav` (Kenney, CC0; en `taller-esta-pronto/assets/sfx`) repetido parejo. Es recreado, no la grabación de una homocinética.
