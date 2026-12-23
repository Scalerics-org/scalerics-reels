# taller-la-de-diez · plan · TALLERES MECÁNICOS, dolor + solución (3D real), ~51,6 s estimados

**De qué trata.** Miércoles 9:40, el auto de Graciela arriba del elevador y falta la de diez. Se busca toda la mañana, se compra
la séptima del año. Entra Walter con un "ruidito": bajo el capó están las otras siete. Parte 2: cada herramienta con su
código; se sabe quién la tiene, y al cerrar la orden avisa que falta una antes de que el auto se vaya.

- **Producto:** sistema a medida de herramientas. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura:** parte 1 22,6 s + cartel 2,6 s + parte 2 23,2 s + cierre 3,2 s. Parte 2 + cierre = 26,4 s (**51 %**).
- **Si la parte 1 se alarga:** 1) el inserto del cajón baja a 0,8 s; 2) sale "Andá a comprar otra." (se pasa directo al
  casco). **Si se alarga la parte 2:** 1) Q4 baja a 1,8 s; 2) sale "Cuando termines, pasámela.". La solución no baja del 50 %.
- **No se tocan:** la pausa antes de ver el motor (≥ 0,9 s, música cortada); el inserto de las siete (≥ 1,2 s);
  "¿Cuál?"; el aviso "Falta devolver" (≥ 1,8 s); la pausa antes de "¿Será grave?" (≥ 0,7 s, sin música).
- **Nadie queda mal:** la llave queda en el motor porque se trabaja con las manos ocupadas. Walter es inocente y Óscar tiene el humor seco.
- **Base 3D: copia de `reels/taller-el-repuesto`** (tiene el `vano` motor con capó que abre, el auto de Graciela, el lector, la
  tablet en atril y el panel de herramientas). De `taller-el-rayon`: tablet en mano, auto que sale por el portón, Walter
  al volante, `./mk.sh` y `partes/*.sh`. De `taller-quien-autorizo`: reloj de pared y el auto arriba del elevador.

## Voces (Gemini TTS; para `partes/lineas.tsv`)
| id | quién | voz | texto | dónde | tono |
|---|---|---|---|---|---|
| 01-oscar | Óscar | Charon | ¿Quién tiene la de diez? | P1 **y Q2 (mismo audio)** | en voz alta, trabajando, sin enojo |
| 02-maxi | Maxi | Puck | Ayer estaba. | P1 | liviano |
| 03-oscar | Óscar | Charon | Ayer la compré. | P1 | seco, bajito, pausa antes |
| 04-maxi | Maxi | Puck | Hay de ocho, de nueve y de once. | P2 | revolviendo, servicial |
| 05-oscar | Óscar | Charon | Andá a comprar otra. | P2 | resignado |
| 06-maxi | Maxi | Puck | En la ferretería preguntan si las coleccionamos. | P2 | contando algo cierto, sin chiste |
| 07-walter | Walter | Umbriel | Óscar, me hace un ruidito. | P3 | amable, algo preocupado |
| 08-oscar | Óscar | Charon | ¿Desde cuándo? | P3 | profesional |
| 09-walter | Walter | Umbriel | Desde que vengo acá. | P3 | inocente total |
| 10-maxi | Maxi | Puck | Jefe… la de diez. | P3 (remate) | bajito, pausa en "Jefe…" |
| 11-oscar | Óscar | Charon | ¿Cuál? | P3 | seco, corto |
| 12-walter | Walter | Umbriel | ¿No venían con el auto? | P3 (remate del remate) | sorprendido de verdad |
| 13-narrador | Narrador | Rasalgethi | Un código en cada llave más tarde. | cartel | caricaturesco |
| 14-maxi | Maxi | Puck | Yo, jefe. En el de Walter. | Q2 | al toque, canchero |
| 15-oscar | Óscar | Charon | Cuando termines, pasámela. | Q2 | tranquilo |
| 16-maxi | Maxi | Puck | ¡Pará, Walter! Falta la de diez. | Q3 | apurado, sin gritar feo |
| 17-walter | Walter | Umbriel | ¿Esa tampoco venía con el auto? | Q3 | decepcionado, simpático |
| 18-oscar | Óscar | Charon | Esa es mía, Walter. | Q3 | media sonrisa |
| 19-walter | Walter | Umbriel | Óscar… no hace ruido. | Q5 | extrañado, escuchando |
| 20-walter | Walter | Umbriel | ¿Será grave? | Q5 (remate final) | preocupado en serio |
| 21-oscar | Óscar | Charon | Andá, Walter. | Q5 | cariñoso, cansado |
| 22-oscar | Óscar | Charon | Comentá DIEZ y te mando cómo funciona para tu taller. | cierre | a cámara, cálido |

22 tomas. Cierre de tono de siempre: "Uruguayo de Montevideo, acento rioplatense, voz de persona común, no de locutor. Natural.".

## Plano por plano
Burbujas ≥ 44 px; chips ≥ 44 px; rótulos ≥ 46 px; textos de tablet ≥ 40 px y el dato clave ≥ 80 px, medidos en el cuadro final.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-5,6 | Cuadro 0: medio-general bajo: el auto elevado llena la franja de arriba, bajo el título; Óscar debajo, el brazo estirado hacia cámara, palma vacía en primer término; atrás el panel con la silueta vacía. Push-in al "10" (0,8 s). Plano a dos con Maxi. Primer plano de Óscar en "Ayer la compré." | "TALLERES MECÁNICOS" ≥ 130 px (caja navy, recuadro verde), hasta 1,5 s. Chip "Miércoles, 9:40.". "10" en la silueta ≥ 120 px en el push-in |
| **P2** 5,6-12,4 | Inserto del cajón ≥ 60 %: manos de Maxi y llaves "8", "9", "11", "12" (1,2 s). General: el reloj corre, Óscar mira el auto arriba. 11:10: Maxi en plano medio, casco puesto, llave nueva con etiqueta. General del elevador con el rótulo | Chip "11:10.". Rótulo rojo apagado, guía al auto: "Este año: 7 llaves de diez · $ 1.400" / "10 h 30 de elevador parado: $ 16.800" |
| **P3** 12,4-22,6 | El auto de Walter entra al portón y frena temblando. Walter en la ventanilla / contraplano de Óscar. Contrapicado desde el motor: el capó sube y se ven las caras de Óscar y Maxi mirando para abajo (pausa). **Inserto cenital ≥ 60 %: las siete llaves**, una cae. Maxi; Óscar con la nueva en la mano; Walter se mete entre los dos. Óscar a cámara 0,5 s | Burbuja chica "clinc" en cada frenada. En el inserto, contador crema 1 → 7 (0,7 s) |
| **Cartel** 22,6-25,2 | - | Time card verde: "Un código" / "en cada llave" / "más tarde…" |
| **Q1** 25,2-28,2 | Plano medio del panel completo, con chapitas; Maxi descuelga la de 10, lector, pip. Inserto de la tablet (1,6 s) | Tablet: título "Llave de 10" (90 px) · "La tiene: Maxi" (80 px, verde) · "Auto: SBC 4127 · Walter" · "Salió 9:31". Rótulo verde "Cada herramienta, con su código" |
| **Q2** 28,2-33,4 | **El mismo encuadre del cuadro 0**; Óscar gira la cabeza. Contraplano: Maxi en el auto de Walter, capó abierto, levanta la llave. Inserto de la tablet en atril (1,2 s) bajo la voz de Maxi. Óscar vuelve a lo suyo | Chip "9:40.". Tablet: la misma ficha. Rótulo verde "Buscando la de diez: 0 minutos" |
| **Q3** 33,4-40,6 | Inserto: la llave sobre la batería y el capó que baja (0,9 s). Maxi toca la tablet. **Inserto ≥ 60 % (2,0 s).** Maxi con la mano en alto delante del auto; el capó sube; Walter en la ventanilla; Óscar con la llave; pip | Chip "9:55.". Tablet: "Orden 1.684 · SBC 4127" · [Cerrar orden] → tarjeta con borde rojo apagado: "Falta devolver: 1" (100 px) · "Llave de 10 · Maxi · desde 9:31". Después: "Devuelta 9:56 ✓" · "Orden cerrada ✓" |
| **Q4** 40,6-42,8 | Push-in a la tablet del atril | "Herramientas afuera: 3" → "2" (90 px) · "Llave de 10 · En su lugar ✓" · "Criquet · Maxi · SDA 6182" · "Torquímetro · Óscar · SAF 2290". Rótulo verde "Qué falta, quién la tiene y en qué auto" |
| **Q5** 42,8-48,4 | El auto avanza parejo, sin temblar, y frena en el portón. Walter asoma, la mano en la oreja. Plano a dos de Óscar y Maxi (pausa). Walter preocupado. Óscar lo despide con la mano; el auto sale | Rótulo verde, guía al panel sin siluetas vacías: "Llaves de diez compradas: 0" |
| **Cierre** 48,4-51,6 | Óscar a cámara delante del panel completo, la de 10 en la mano; push-in suave | Tarjeta "Comentá" / "DIEZ" (recuadro verde) / "y te mando cómo funciona para tu taller" · último 1,5 s: "Cada herramienta: quién la tiene y en qué auto" / "scalerics.com" |

## Objetos 3D
- **Reusar:** taller, portón, elevador, banco con cajón, tablet, lector, reloj, sedán de Graciela, hatchback con vano motor y capó, los tres personajes.
- **Nuevo:**
  - **Llave combinada de 10:** boca abierta de un lado y estrella del otro, acero claro, "10" en relieve navy, a escala
    exagerada (~1,6×). Es la protagonista: tiene que leerse como llave de mecánico. Variantes 8, 9, 11 y 12; etiqueta de precio en la nueva.
  - **Panel de siluetas** (ampliar el que hay): fondo crema, siluetas navy con número, gancho "10" vacío o lleno.
  - **Chapita con código** verde en cada herramienta, solo en la parte 2.
  - **Siete llaves en el motor**, posiciones fijas y separadas: batería, tapa de válvulas, filtro, radiador, depósito y dos en el piso del vano.
  - **Casco** de moto de Maxi (navy, franja verde), si no sirve el de `taller-filtro`.
- **Continuidad:** en la parte 1 no hay chapitas ni lector a la vista; en la parte 2 el gancho "10" está vacío de 9:31 a
  9:56 y lleno desde Q4. En Q2 el auto de Walter está en el piso, al lado del elevador (su lugar de `taller-el-repuesto`).

## Fondo y paleta
Paredes navy claro `#16243d`, zócalo y panel crema `#efeee5`, acento verde `#5ce611`, rojo apagado solo en el rótulo de P2 y
en "Falta devolver". Luz de mañana. Capa plana sobre navy `#0b1220`. Recurso principal: el panel crema con siluetas, para que no sea igual al rayón.

## Sonido
| acción | SFX |
|---|---|
| Ambiente | `calle-tramo.wav`, `bsb-neumatica.wav` lejana |
| Push-in y cortes de cámara | `whoosh-short.mp3` |
| Cajón y llaves revueltas | `bsb-cajon-cierra.wav`, `k-metal-click.wav` |
| Reloj que corre | `k-tick-1.wav` |
| Maxi vuelve | `paso-0..4.wav` |
| **Clinc del auto (al frenar, × 3) y la llave que cae** | **FALTA: llave contra metal, real, CC0** |
| Auto entra / sale | `auto-entra.wav` / `motor.mp3` (Q5 sin ningún clinc) |
| Capó sube / baja | `k-chapa-pesada.wav` |
| Pausa antes de las siete llaves | música cortada seca |
| Contador 1 → 7 | `k-tick-1.wav` |
| Óscar a cámara | `stinger.wav` |
| Lector | `bsb-pip.wav` |
| [Cerrar orden] / aviso de que falta | `click-soft.mp3` / `notification.mp3` |
| Cada ✓ | `cero.mp3` |
| Rótulos | `pop.mp3` |

## Portada
Cuadro limpio del 0,9 s (`fondo_limpio`): Óscar con la palma vacía hacia cámara y la silueta "10" atrás, en la mitad de arriba.
`chica` "Miércoles, 9:40." · `grande` "¿Y la de diez?" · `sello` "TALLERES" · acento y sello `#5ce611` · fondo `#0b1220` · velo
"11,18,32". Copiar el `portada.json` de `taller-el-rayon`. No usar el motor con las siete llaves: quema el remate.
