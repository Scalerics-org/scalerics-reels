# Revisión SONIDO, RITMO, GUION Y DATOS · dist-la-nuestra · ronda 2
Sobre `renders/dist-la-nuestra-final.mp4` (52,0 s, 15 fps) y `portada.png`. Cuadros cada 0,5 s y tiras de los pasajes clave; mezcla medida de cero con script propio (`renders/qa-sg-r2/an.py`, `f0.py`). **Nadie escuchó el audio:** es onda, espectro, tono, niveles y el STT ya hecho (`medidas.tsv`; no se volvió a llamar).

**ALTA: 0. MEDIA: 1. BAJA: 7.** Ninguna pide regrabar voces.

## MEDIA
1. **51,94-52,00 · el reel se corta sobre la última palabra (defecto nuevo, lo trajo el corte de r21).**
   - "Funciona" suena a -12/-13 dB hasta 51,91 y a los 51,95 ya es silencio. El video termina 0,05 s después: no hay cola ni aire.
   - El corte en sí está limpio: cae en el cierre de la "p" de "para", sin resto de la palabra siguiente. Pero la frase se cortó por la mitad y el tono queda arriba (~240 Hz, baja solo a ~190; la misma voz cierra "segundos." en ~65-70). Sin aire detrás, suena probablemente a interrumpido, justo en la acción que se pide.
   - Causa: en `gen.mjs`, `DUR` suma `LEN.r21 + 0.1` desde `T.c`, y la voz arranca en `T.c + 0.1`.
   - Arreglo: `DUR` desde `T.r21 + LEN.r21 + 0.3`. El cierre pasa de 2,62 a ~2,9 s y el total a ~52,3 (tope 53). Que la música siga en ese aire y el fundido de 0,6 s termine ahí.

## BAJA
2. **11,20 · la palmada del apretón suena 0,4 s tarde (nuevo).** Las manos se toman en 10,80 (`apreton.png`); el golpe está en 11,20, sin nada que se mueva. Arreglo: el SFX en `T.baja3 + 0.13` (10,80), o cerrar las manos después del "$ 420", que además es el orden lógico: primero el precio, después el trato.
3. **50,39-52 · "Cada cliente, con su vendedor y su precio / scalerics.com" queda 1,6 s**, junto con la tarjeta de cuatro renglones. Se resuelve con el punto 1.
4. **38,73-38,85 · en Q3 Rubén pregunta "¿Qué otra?" casi pegado** (0,12 s; en P3 hay 0,67). El guion dice que se congela primero. Funciona como reflejo; con 0,2 s más se vería el susto. Solo si sobra tiempo.
5. **Portada · en el recorte 4:5 el sello "DISTRIBUIDORAS" queda contra el borde de arriba** y se le corta la punta derecha del recuadro (la letra no; `portada-chica.png`). Arreglo: `sello_top` ~310 px.
6. **fuentes.md, tabla de la cuenta · quedó vieja:** lunes "$ 540 (lista; no se ve)"; ahora se ve tachado desde el cuadro 0.
7. **ideas.md, línea 356 · la reserva sigue con "Comentá CLIENTES" y el diálogo viejo.** Corregir al pasarla a Hechos.
8. **"Corrimos solos. Y salimos segundos." sigue sin fuente** (fuentes.md lo dice). Se entiende literal; avisarle a Juan.

**Aviso:** el MP4 está a 15 fps, igual que en r1. Si el entregable va a 30, volver a mirar el sincronismo sobre ese archivo.

## Mezcla, medida de cero
| | medido | objetivo |
|---|---|---|
| Sonoridad integrada | -14,0 LUFS | -14 |
| Pico real | -3,0 dBTP | ≤ -1,5 |
| Clipping | ninguno (factor plano 0) | 0 |
| Voz sobre el resto, por tramo de 0,5 s | mínimo 15,5 LU en los tramos con habla | ≥ 6 |
| Idem, peor ventana de 100 ms | 5,9 en 36,25 (el arranque de "¡Jefe!" contra la puerta); las demás, 9 o más | - |
| Con `medir.py` (momentánea, ventanas pareadas) | mínimo 6,1, mediana 27,5 | ≥ 6 |
| Tramos sin voz, máximo | -31,3 LUFS | ≤ -31 |

El MP4 es la mezcla (correlación 0,9996, sin desfase) y la suma de los stems la reproduce (0,9994).

## Voces nuevas o cambiadas
- **"¿Qué otra?" (09-d; 16,75 y 38,85): queda, mucho mejor.** Tres golpes separados: "qué" (con la "k" a la vista y la vocal en "e"), "o", "tra", a -13, -10 y -11 dB. En la toma vieja "tra" casi no estaba. El tono sube (145 a 260 Hz), como pregunta. La pausa interna real es 0,13 s, sin clic. El STT oye "qué otra".
- **Cierre (r21, 1,08):** ritmo normal, "Comentá" con el tono más alto en "tá". Falla solo el final: punto 1.
- **n7 (1,22) y a8 (1,21):** 6,6 y 6,8 síl/s sin contar la pausa; rápidas pero dentro de lo hablado. a8 conserva 0,27 s después de "Jefe…". Sin cortes ni ecos a la vista.
- **r11 (1,18):** 5 y 5,8 síl/s, 0,23 s entre las dos frases. Sigue siendo la más pausada de Rubén.
- **Cartel (1,16):** 5,5 síl/s; "más tarde…" entra cuando lo dice.
- **r17 (1,0):** ya no va apurada.

**Pausas de los remates (silencio real de la voz):** antes de "¿Qué otra?" 0,67 · antes de "La nuestra." 0,54 · antes de "La de verdad." 0,62 · antes de "Había que probar." 0,44 · antes de "Comentá" 0,47. Están donde tienen que estar, con la música cortada.

## Con ojos de dueño
- **Remate: pega.** La carpeta y la camisa iguales avisan en P2; "La nuestra." llega con las dos carpetas a la vista. "La de verdad." y "Había que probar." también cierran bien.
- **Sin sonido: se entiende entero,** ahora también la plata: $ 540 tachado desde el cuadro 0, "Nos cuesta $ 470" 1,3 s y "Lista $ 540: − $ 4.800".
- **Qué compra: claro.** El aviso antes de pasar precio, el cliente con su vendedor y su precio, y el panel con "20" tachado y "0".
- **Cuentas:** 40 × 120 = 4.800 · 20 × 4.800 = 96.000 · 40 × 540 = 21.600. Bien.
- **Precios y días:** 540 → 510 → 480 → 450 → 420, sin saltos; parte 2, $ 540 en todas las pantallas. Miércoles, jueves, viernes, viernes 18:00 / martes ("Lunes: le pasó $ 540"), miércoles, viernes 18:00. Bien.
- **fuentes.md:** el reel no usa datos externos; el aviso por WhatsApp ya figura. No reabrí los links.
- **descripcion.txt:** empieza con "Comentá VENDEDORES", plural, videollamada, 6 hashtags, y ya no contradice al reel. Bien.
- **Portada:** "Perdimos a Graciela." / "¿Quién fue?" con las dos carpetas iguales. Intriga, es del reel, no quema el remate y se lee en chico.
- Parte 2 + cierre = 50 %. Rubro en el cuadro 0. Ortografía y voseo bien.

## Ronda 1, punto por punto
**Sonido**
| # | punto | estado |
|---|---|---|
| 1 | "¿Qué otra?" sin "Qu" | arreglado (toma nueva) |
| 2 | La plata sin golpe en el celular | arreglado: +14 y +18 dB entre 300 Hz y 6 kHz; el segundo cae en la pausa de la voz |
| 3 | "Nos cuesta $ 470" 0,53 s | arreglado: 1,3 s |
| 4 | Cierre apurado | a medias: el ritmo sí; quedó sin cola (MEDIA 1) |
| 5 | Fibrón sobre "primero." | arreglado |
| 6 | "Ahora sí. Salimos primeros." rápida | arreglado |
| 7 | El "0" debajo de la voz | arreglado: cae en la pausa |
| 8 | "Mandar pedido" sin toque | arreglado |
| 9 | Aire más fuerte que la música | arreglado: -51 dB debajo de 300 Hz |
| 10 | Remate final sin respiro | arreglado: 0,47 s |
| 11 | El apretón casi no suena | a medias: ahora se distingue, pero a destiempo (BAJA 2) |
| 12 | "Avisado" 0,7 s | arreglado: 0,95 s y más grande |

**Guion**
| # | punto | estado |
|---|---|---|
| 1 | "Nos cuesta $ 470" | arreglado |
| 2 | El "$ 540" de la nada | arreglado |
| 3 | "Clientes · Nati" | arreglado: "Celular de Nati" |
| 4 | "0" sin antes | arreglado |
| 5 | descripcion.txt contradictoria | arreglado |
| 6 | Bar Walter corto | arreglado en parte: 1,25 s; "Sin vendedor" sigue en el encabezado. Alcanza |
| 7 | Falta la "a" de persona | igual, por decisión (no regrabar) |
| 8 | Segunda vez de "¿quién viene el lunes?" | igual (1,9 s). Aceptable |
| 9 | WhatsApp en fuentes.md | arreglado |
| 10 | Portada ambigua | arreglado |
| 11 | ideas.md con CLIENTES | igual (BAJA 7) |
| 12 | El dicho sin fuente | igual (BAJA 8) |

**Defectos nuevos de la corrección:** dos, el final sin cola (MEDIA 1) y la palmada a destiempo (BAJA 2).
