# contable-quien-presento · fuentes

Reel de la línea "ANTES QUE TODO" (rubro + dolor + solución), comedia de situación con personajes inventados (Adriana,
Lucas, Belén y Fernández, del "Estudio Adriana" de `contable-papeles` y `contable-consultas`). **No da porcentajes,
tasas, montos oficiales, fechas oficiales de vencimiento ni estadísticas.** Lo único que toca la realidad tributaria es
que pasarse de un vencimiento genera "multa y recargos" y que los clientes tienen vencimientos de DGI y de BPS cada mes;
eso está verificado abajo con dos fuentes cada uno (búsqueda del 03-12-2026).

## 1. Pagar fuera de plazo genera multa por mora y recargos (DGI)
Se usa en: "el recargo lo pagamos nosotros" (Adriana) y el rótulo "Multa y recargos de Fernández: $ 7.300".
- Código Tributario (Decreto-ley 14.306), art. 94 "Mora", texto en IMPO (fuente oficial de normas): la mora se configura
  por no pagar el tributo en el momento que corresponde, por el solo vencimiento del término, y se sanciona con multa y
  recargos: https://impo.com.uy/bases/codigo-tributario/14306-1974/94
- Ley 16.869 (sustituyó el art. 94, "Infracciones tributarias. Mora"), IMPO: https://impo.com.uy/bases/leyes/16869-1997
- DGI, publicación "Sanciones" (contexto de las sanciones que aplica la DGI):
  https://www.gub.uy/direccion-general-impositiva/comunicacion/publicaciones/sanciones-2
- La DGI además sanciona la presentación tardía de declaraciones juradas como contravención (Res. DGI 3056/2024, IMPO):
  https://www.impo.com.uy/bases/resoluciones-dgi-originales/3056-2024 · DGI, "Multa por contravención":
  https://www.gub.uy/direccion-general-impositiva/comunicacion/publicaciones/multa-contravencion-0
  (No se cita en el reel: por eso el rótulo dice "multa y recargos" en general y no un concepto ni un monto oficial.)

**Lo que NO se dice (no se pudo confirmar la escala vigente):** los porcentajes de la multa por mora (las fuentes
muestran una escala según los días de atraso, pero no confirmé que esté vigente), la tasa del recargo mensual
(Decreto 274/008 la fija con una fórmula, https://www.impo.com.uy/bases/decretos/274-2008) ni el monto de la multa por
contravención. Ninguno aparece en el guion ni en pantalla.

## 2. BPS también cobra multa y recargos por pagar fuera de fecha
Se usa en: "¿Y lo del BPS?" (que también vencía y también se puede pasar).
- BPS, "Multas y recargos por mora": el no pago a la fecha del vencimiento ocasiona multa por mora (gradual según la
  demora) y recargos mensuales: https://www.bps.gub.uy/18132/multas-y-recargos-por-mora.html
- BPS, "Facturación y pago" (las obligaciones son mensuales y la deuda no paga pasa a la factura del mes siguiente con
  multas y recargos): https://www.bps.gub.uy/10800/facturacion-y-pago.html
- BPS, "Aportación y pagos · empresas": https://www.bps.gub.uy/8749/aportacion-y-pagos-empresas.html
- Independiente (r2, revisión de guion): Tributo Simple (plataforma contable uruguaya, no del BPS), "Aportes BPS Uruguay":
  "Los aportes al BPS son mensuales y se pagan al mes siguiente de generada la actividad, según el calendario oficial de
  vencimientos publicado por el organismo. Es fundamental respetar las fechas establecidas para evitar multas, recargos y
  sanciones.": https://tributosimple.com/aportes-bps-duenos-socios-empresas-uruguay/
- Norma (IMPO): Ley 17.963 "Régimen de facilidades de pago · Banco de Previsión Social", sobre las multas y recargos de
  las deudas con el BPS: https://impo.com.uy/bases/leyes/17963-2006
- No hay nota de prensa económica específica; lo que afirma el reel es genérico y sin cifras (BPS + Tributo Simple + IMPO).

## 3. Cada cliente tiene sus vencimientos, que cambian por mes y por obligación
Se usa en: el planteo (72 clientes, cada uno con IVA y BPS en días distintos: "IVA · 18", "BPS · 17").
Ya verificado en `reels/contable-consultas/fuentes.md`:
- DGI, "Vencimientos 2026. Calendario general actualizado":
  https://www.gub.uy/direccion-general-impositiva/comunicacion/publicaciones/vencimientos-2026-calendario-general-actualizado
- DGI, "Vencimientos del mes": https://www.gub.uy/direccion-general-impositiva/comunicacion/noticias/vencimientos-del-mes
- Segunda fuente (explica que el día varía según el último dígito del RUT): https://yo-facturo.com/blog/calendario-vencimientos-dgi-uruguay-2026/
**Por eso "el 18" y "el 17" son los vencimientos DE FERNÁNDEZ en el caso**, no una regla general: no se dice "el IVA
vence el 18" ni "BPS vence el 17" como dato.

## Números del caso (ficticios y verosímiles; no son estadísticas, tarifas ni promesas de resultado)
- **72 clientes · 3 personas · 1 planilla:** el tamaño del Estudio Adriana (en `contable-papeles` eran "60" los que
  tenían que mandar comprobantes ese mes; no todos los clientes mandan papeles, así que 72 en total es coherente).
- **$ 7.300:** la multa y los recargos que paga el estudio por Fernández, en el caso. No se presenta como tarifa ni se
  calcula con porcentajes oficiales. Verosímil para el atraso de un IVA mensual de una ferretería chica.
- **Día 19, 9:05** (el día después del vencimiento de Fernández). Parte 2: diciembre; aviso el **día 15** (3 días antes
  del 18); IVA presentado el **15** por Lucas; BPS presentado el **16** por Belén (vence el 17).
- Panel del mes: **Presentados 118 → 141, Por vencer 46 → 23, Vencidos 0, Sin responsable 0** (164 obligaciones del mes
  en el caso: 72 clientes con IVA, BPS y alguno con otra; los números solo tienen que cerrar entre sí).

## Lo que se dice del producto
Que el estudio tiene a cada cliente con sus vencimientos del mes; que cada vencimiento tiene un responsable con nombre;
que el responsable recibe un aviso unos días antes; que cada tarea tiene estado (pendiente, en curso, presentado) y el
comprobante adjunto que se le puede mandar al cliente; que la dueña ve el panel del mes. Es un sistema a medida de los
que arma Scalerics ("Sistemas a medida" y "Automatizaciones: recordar turnos y pagos" en CLAUDE.md). No se dice que
presente declaraciones solo ni que se conecte con la DGI o el BPS (no se promete integración). No se promete ningún
resultado en números fuera del caso.

## Sin marcas
"Estudio Adriana" y "Fernández · Ferretería" son inventados. La planilla es una grilla genérica sin logo ni interfaz de
ningún software real; sin logos de DGI ni BPS (se nombran solo como texto). Teléfono, celular y monitor sin marca.

## Sonido (constructor, 03-12)
Sin SFX nuevos descargados. Reusados del repo, ya acreditados: `bsb-ring.wav` ("Phone Ring #5", BigSoundBank, CC0 1.0;
ver reels/vete-castracion/fuentes.md), `silla.wav`, `k-cloth_1.wav`, `k-plastico.wav`, `k-metal-click.wav`, `k-tick-1/2.wav`
(Kenney, CC0), `cero.mp3`, `ding.mp3`, `stinger.wav`, `vibra.wav`, `notification.mp3`, `zumbido-largo.wav`, `calle.wav`,
`madera-golpe.wav`, `glitch-1.mp3`, `whoosh*.mp3`, `pop.mp3`, `click*.mp3`, `key-press.mp3` (créditos en
reels/contable-consultas/fuentes.md y reels/parrilla-comanda/fuentes.md); música `bgm/pizzicato.wav` (la de contable-consultas).
