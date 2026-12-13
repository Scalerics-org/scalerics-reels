// ---- parte 1 · viernes 27/11, 18:30 ----
// P1 · cuadro 0: Óscar con la orden y la llave, Walter estira la mano: "¿Cuánto es, Óscar?" · P1o contraplano de Óscar:
// "Dieciocho mil cuatrocientos." · P1b "Te transfiero." · P1k inserto: Walter agarra el cartón, Óscar no suelta la llave
// (el piolín tenso) · P1r "Nada. Andá con cuidado." y Walter se va
T.w1 = 0.1; T.o2 = r2(fin("w1") + 0.12); T.p1o = r2(T.o2 - 0.06); T.p1b = r2(fin("o2") + 0.04); T.w3 = r2(fin("o2") + 0.15);
T.p1k = r2(fin("w3") - 0.05); T.agarra = r2(T.p1k + 0.3); T.suelta = r2(T.agarra + 0.72); T.p1r = r2(T.suelta + 0.18); T.o4 = r2(T.p1r + 0.08);
// P2 · el auto se va (bocinazo) · la pizarra "ME TRANSFIEREN" que crece (la mano de Maxi con el marcador, la cámara sigue el
// renglón): Walter · Graciela ("Te transfiero a la noche.") · Daniel ("Te transfiero mañana.") · Sergio · TOTAL $ 71.800 ·
// la cámara se abre: rótulo "De esto, $ 38.600 son repuestos que le debés al proveedor"
T.p2a = r2(fin("o4") + 0.12); T.bocina = r2(T.p2a + 0.3);
T.p2b = r2(T.p2a + 0.5); T.wr0 = r2(T.p2b + 0.08);
T.p2c = r2(T.wr0 + 0.55); T.g5 = r2(T.p2c + 0.06);
T.p2d = r2(fin("g5") + 0.02); T.wr1 = r2(T.p2d + 0.05);
T.p2e = r2(T.wr1 + 0.55); T.d6 = r2(T.p2e + 0.06);
T.p2f = r2(fin("d6") + 0.02); T.wr2 = r2(T.p2f + 0.05); T.wr3 = r2(T.wr2 + 0.48); T.tot = r2(T.wr3 + 0.48);
T.ancho = r2(T.tot + 0.45); T.rotRep = r2(T.ancho + 0.2);
// P3 · sábado 10:00: "Jefe, ¿transfirieron?" · P3i el dedo tira para abajo la app del banco, tres veces · P3o "Está cargando."
T.p3 = r2(T.rotRep + 1.15); T.m7 = r2(T.p3 + 0.1);
T.p3i = r2(fin("m7") + 0.08); T.p3o = r2(T.p3i + 1.2); T.o8 = r2(T.p3o + 0.1);
// P4 · lunes 30, 9:00: Hugo ya adentro · P4h "Óscar, son sesenta y cuatro mil." y la factura · rótulo de la cuenta · Óscar
// mira la pizarra (la cámara va a la pizarra y corta ahí) · P4o "Te transfiero." · P4l Hugo saca la libreta · P4i el mismo
// título, escribe "Óscar" (≥ 1,3 s) · P4u "Sos el quinto hoy."
T.p4 = r2(fin("o8") + 0.25); T.p4h = r2(T.p4 + 0.5); T.h9 = r2(T.p4h + 0.08); T.rotCta = r2(T.h9 + 0.8);
T.mira = r2(fin("h9") + 0.55); T.p4o = r2(T.mira + 0.72); T.o10 = r2(T.p4o + 0.2);
T.p4l = r2(fin("o10") + 0.22); T.p4i = r2(T.p4l + 0.38); T.escribe = r2(T.p4i + 0.15); T.p4u = r2(T.p4i + 1.35); T.h11 = r2(T.p4u + 0.1);
const P1 = r2(fin("h11") + 0.35);
const P2 = r2(P1 + Math.max(2.0, LEN.nar + 0.1));
// ---- parte 2 · el mismo viernes ----
// Q1 · el cuadro 0 · Q1t Óscar toca "Cerrar orden y enviar" · Q1b "¿Cuánto es, Óscar?" / "Te llegó al celular." · Q1w el
// detalle con "Pagar" en el celular de Walter → "Pago recibido" (≥ 0,8 s) · Q1p la tablet: "Pagado ✓" · Q1k la llave pasa de
// una · "Andá con cuidado."
T.q1 = P2; T.q1t = r2(P2 + 0.35); T.tap = r2(T.q1t + 0.42); T.q1b = r2(T.q1t + 0.85); T.w1b = r2(T.q1b + 0.1); T.o13 = r2(fin("w1b") + 0.08);
T.q1w = r2(fin("o13") + 0.05); T.rotQ1 = r2(T.q1w + 0.2); T.paga = r2(T.q1w + 0.55); T.recibido = r2(T.paga + 0.3);
T.q1p = r2(T.recibido + 0.85); T.q1k = r2(T.q1p + 0.55); T.da = r2(T.q1k + 0.3); T.o4b = r2(T.q1k + 0.25); T.q1r = r2(T.da + 0.32);
// Q2d · sábado 10:00, al lado de su camioneta: el recordatorio a Daniel: "Uh, cierto. Ahí va." y paga (sin el plano de
// Graciela en la silla: ella pasa a "Pagado" en el panel)
T.q2d = r2(fin("o4b") + 0.3); T.d14 = r2(T.q2d + 0.3); T.dpaga = r2(T.d14 + CORTE.d14 + 0.1); T.rotQ2 = r2(T.q2d + 0.2);
// Q3 · "Jefe, ¿transfirieron?" · Q3t el panel "Por cobrar" baja con cada tilde: "Ya cargó. Todos." · Q3b Maxi borra el título
T.q3 = r2(Math.max(fin("d14") + 0.3, T.rotQ2 + 1.3)); T.m7b = r2(T.q3 + 0.1);
T.q3t = r2(fin("m7b") + 0.05); T.o15 = r2(T.q3t + 0.7); T.cero = r2(T.q3t + 0.57);
T.q3b = r2(Math.max(fin("o15") + 0.1, T.cero + 0.3)); T.q4 = r2(T.q3b + 0.85);
// Q4 · lunes 30, 9:00: "Óscar, son sesenta y cuatro mil." / "Te transfiero." con el celular · Q4t toca "Confirmar" · Q4n le
// llega a Hugo (≥ 1,2 s quieta) · Q4h "¿Ya? Sos el primero." · Q4l tacha "Óscar" en la libreta
T.h9b = r2(T.q4 + 0.15); T.o10b = r2(fin("h9b") + 0.12); T.q4t = r2(T.o10b + 0.3); T.transf = r2(T.q4t + 0.4);
T.q4n = r2(T.transf + 0.45); T.noti = r2(T.q4n + 0.08); T.q4h = r2(T.noti + 1.25); T.h16 = r2(T.q4h + 0.05);
T.q4l = r2(fin("h16") + 0.1);
// C · Óscar a cámara: "Comentá COBRO…"
T.c = r2(T.q4l + 0.75); T.o17 = r2(T.c + 0.06);
const iCom = PAL.o17.findIndex((w) => /COBRO/i.test(w.word ?? w.w ?? w.text ?? ""));
T.palabra = r2(T.o17 + Math.max(0.3, (PAL.o17[iCom >= 0 ? iCom : 1].start ?? PAL.o17[iCom >= 0 ? iCom : 1].a) - 0.05));
const DUR = Math.ceil((Math.ceil((T.o17 + LEN.o17 + 0.2) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(Math.max(T.palabra + 0.6, DUR - 1.6));
