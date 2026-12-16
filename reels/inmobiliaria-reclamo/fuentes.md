# inmobiliaria-reclamo · fuentes

Reel de la línea "ANTES QUE TODO" (rubro + dolor + solución), comedia de situación con personajes inventados de la serie
de Silvana Propiedades (Silvana, Diego, Agustina y don Alberto; Julio el sanitario y el vecino del 2B son nuevos y
mudos). **No afirma estadísticas, porcentajes de mercado, años, resultados ni nada legal sobre alquileres.** Ni en la
voz ni en pantalla se dice quién tiene que pagar la reparación: don Alberto aprueba el presupuesto porque es el caso, no
porque el reel lo enseñe como regla.

## Contexto verificado (NO se dice en el reel; solo confirma que el caso es verosímil)
- Que una rotura de cañería o una humedad que afecta la habitabilidad le toque al propietario es la regla general en
  Uruguay según el Ministerio de Economía y Finanzas (Garantía de Alquileres, "Derechos y obligaciones del arrendador":
  las reparaciones edilicias que garantizan la habitabilidad son de su cargo; las locativas por el uso, del inquilino):
  https://www.gub.uy/ministerio-economia-finanzas/garantia-de-alquileres/propietarios/derechos-obligaciones-del-arrendador
- Marco legal de alquileres urbanos (Decreto-Ley 14.219, IMPO): https://impo.com.uy/bases/decretos-ley/14219-1974
- Como esto depende del contrato y del caso, **el guion no lo afirma** y nada en pantalla dice "le corresponde a…".

## Números del caso (no son estadísticas ni promesas de resultado)
- **Reclamos de Agustina en la parte 1:** lunes 23:40 (1), miércoles (2, en el chat), jueves 23:40 (3), sábado (4),
  lunes (5); la llamada es el martes siguiente: **"Reclamos del 3B: 5 · 9 días"** (del lunes al martes de la otra
  semana).
- **Presupuesto del sanitario: $ 6.800** (techo de la cocina del 3B; precio del caso, no de mercado). En la parte 1 llega
  el martes 10:12 al chat de Diego (el día después del primer reclamo, lunes 23:40) y queda ahí: "En un chat desde el martes · don Alberto no lo vio".
- **Administración de don Alberto: 3 apartamentos × $ 2.400 por mes = $ 7.200 por mes.** Los $ 2.400 son la comisión de
  administración del 3B que ya se mostró en la liquidación de `reels/inmobiliaria-alquileres` (alquiler $ 30.000); los
  otros dos apartamentos se toman con el mismo monto. Uno de ellos es el **2B** (el de abajo).
- **Parte 2:** reclamo **N.º 128** (lunes 23:40) · asignado el martes 9:00 a Julio para el **jueves 10:00** · presupuesto
  $ 6.800 aprobado el martes 12:10 · resuelto el jueves → **"resuelto en 3 días"** (lunes a jueves) · "Reclamos
  abiertos: 0" (ronda 1: se sacó el rótulo "Agustina renueva en marzo": la parte 1 nunca planteó que se iba).

## Lo que se dice del producto
Un sistema a medida de reclamos de mantenimiento para la inmobiliaria: el inquilino carga el reclamo desde un link (con
su propiedad ya cargada), con tipo, foto y una línea; queda con número, propiedad y estado; la inmobiliaria lo ve en el
panel "Reclamos abiertos" y lo asigna a un técnico con día y hora; el técnico carga el presupuesto; al propietario le
llega la foto y el presupuesto y lo aprueba con un toque; el inquilino ve cada paso (Recibido · Técnico asignado ·
Presupuesto aprobado · En camino · Resuelto). Es lo que CLAUDE.md lista en "Sistemas a medida". No se promete conseguir
técnicos, precios de reparación, detección de goteras ni ningún resultado en números fuera del caso.

## Sin marcas
"Silvana Propiedades" es inventada. Chat, PDF, formulario y panel genéricos (burbujas crema/navy, sin el verde ni el logo
de ninguna app); celulares, heladera, paraguas y baldes sin logo.

## Música y efectos
Los de la serie (ver `reels/inmobiliaria-alquileres/fuentes.md` y `reels/inmobiliaria-llave/fuentes.md`, todos CC0). Si
hacen falta la gota, el timbre o la lluvia sobre el paraguas y no están en `assets/sfx`, uno real CC0 (Freesound o
Kenney) con autor, link y licencia anotados acá. Nada sintetizado con ffmpeg.

### Efectos usados (constructor, 16-12)
Reusados del repo, todos CC0 y ya acreditados en otros reels:
- `assets/sfx/gota.wav` (la gota en el balde, la olla, el paraguas y el 2B): "Drops of water #1" (#1384), Joseph Sardin,
  BigSoundBank, CC0 1.0 (de `reels/taller-presupuestos` / `reels/contable-papeles`).
- `assets/sfx/bsb-lluvia-ventana.wav` (la gota sobre la tela del paraguas, P4b, muy bajo): "Summer Rain on Terrace"
  (#1019), https://bigsoundbank.com/summer-rain-on-terrace-s1019.html, Joseph Sardin, BigSoundBank, CC0 1.0 (de
  `reels/gym-clase-suspendida`).
- `assets/sfx/bsb-timbre.wav` (el timbre del 3B, Q4): "Doorbell house #1" (#0159),
  https://bigsoundbank.com/doorbell-house-1-s0159.html, BigSoundBank, CC0 1.0 (de `reels/vete-racion`).
- El resto (pop, whoosh, whoosh-short, vibra, notification, tic-real, k-tick-1, k-tono, click-soft, ding, cero,
  k-cloth_*, k-metal-medio-1, k-plastico, puerta-abre, zumbido, zumbido-largo, stinger, pizzicato, pizzicato-lleno):
  los de `reels/inmobiliaria-llave` (ver su `fuentes.md`). Nada sintetizado con ffmpeg.
