// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, partes/procesar.sh): w1 Walter "Bruno, ¿me lo cuidás? Es una noche nomás." (P1 y Q3) · b2 "¿Hasta
// cuándo?" · w3 "Hasta el dos." · w4 "Ese está vacío." · b5 "Es de Coco." · w6 "¿Y Coco?" · b7 "Viene." · g8 papá de Coco
// (audio) "¡Felices fiestas, Bruno! Al final a Coco lo llevamos a la playa." · g9 (audio) "¿Me lo guardás para Turismo?"
// (P5 y Q5) · b10 "Reservado." (resignado) · nar · g12 "Bruno, guardame a Coco para las fiestas." · b13 "Te mando el
// link." · b14 "Nueve. Ya las reservaste." · i15 Inés "¿Y Coco?" · b16 "Avisó." · b17 "Reservado." (contento) · i18
// "Comentá GUARDERÍA y te mando cómo funciona para tu veterinaria."
const VOCES = ["w1", "b2", "w3", "w4", "b5", "w6", "b7", "g8", "g9", "b10", "g12", "b13", "b14", "i15", "b16", "b17", "i18"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const T = {};
// ---- parte 1 ---- (24 de diciembre, 20:10, la recepción con la guardería de seis caniles al fondo)
// P1 · cuadro 0: Walter en la puerta con Simón, la bolsa de ración al hombro y la camita; Bruno con gorro de Navidad
// detrás del mostrador; al fondo, el canil 6 vacío con la pizarrita RESERVADO · COCO · FIESTAS · "Bruno, ¿me lo
// cuidás? Es una noche nomás." · P1b contraplano de Bruno: "¿Hasta cuándo?" · P1c Walter: "Hasta el dos."
T.w1 = 0.35;
T.p1b = r2(T.w1 + LEN.w1 + 0.12); T.b2 = r2(T.p1b + 0.12);
T.p1c = r2(T.b2 + LEN.b2 + 0.1); T.w3 = r2(T.p1c + 0.1);
// P2 · Bruno abre el cuaderno (plano medio) · P2i el cuaderno a pantalla (LLENO, "C6 Coco · fiestas (de palabra)") · P2v
// Walter señala con el mentón: "Ese está vacío." y la cámara viaja al canil 6 · P2b los dos: "Es de Coco." / "¿Y Coco?" /
// pausa / "Viene." · Walter se va
T.p2 = r2(T.w3 + LEN.w3 + 0.2); T.abre = r2(T.p2 + 0.15);
T.p2i = r2(T.p2 + 0.65);
T.p2v = r2(T.p2i + 1.35); T.w4 = r2(T.p2v + 0.1);
T.p2b = r2(T.w4 + LEN.w4 + 0.3); T.b5 = r2(T.p2b + 0.1); T.w6 = r2(T.b5 + LEN.b5 + 0.12);
T.b7 = r2(T.w6 + LEN.w6 + 0.62); T.vase = r2(T.b7 + LEN.b7 + 0.15);
// P3 · montaje mudo: 21:30 el teléfono del mostrador, burbuja "Lleno." (el contador "Dijimos que no: 1 → 3 → 4") · P3i el
// chat 22:40 "¿Tenés lugar del 24 al 2?" / "Lleno."
T.p3 = r2(T.vase + 0.55); T.ring = r2(T.p3 + 0.05); T.lleno1 = r2(T.p3 + 0.35);
T.cont = [r2(T.p3 + 0.12), r2(T.p3 + 0.85), r2(T.p3 + 1.25)];
T.p3i = r2(T.p3 + 0.7); T.msg3 = r2(T.p3i + 0.08); T.lleno2 = r2(T.p3i + 0.42);
// P4 · 23:58: el chat del papá de Coco a pantalla (la foto de Coco en la playa y el audio) · P4c el canil 6 vacío + el
// rótulo de la plata
T.p4i = r2(T.p3i + 0.9); T.foto = r2(T.p4i + 0.12); T.audio1 = r2(T.p4i + 0.3); T.g8 = r2(T.p4i + 0.42);
T.p4c = r2(T.g8 + LEN.g8 + 0.05); T.rot = r2(T.p4c + 0.12);
// P5 · el remate del remate: otro audio, "¿Me lo guardás para Turismo?" (Bruno con el celular, primer plano) · pausa ·
// P5p la pizarrita: la manga borra FIESTAS y la tiza escribe TURISMO · "Reservado." · P5g 00:00, fuegos por la ventana y
// los cinco perros aúllan delante del canil vacío · stinger
T.p5 = r2(T.rot + 1.2); T.g9 = r2(T.p5 + 0.15);
T.p5p = r2(T.g9 + LEN.g9 + 0.45); T.borra = r2(T.p5p + 0.1); T.escribe = r2(T.p5p + 0.55);
T.b10 = r2(T.p5p + 1.3);
T.p5g = r2(T.b10 + LEN.b10 + 0.2); T.fuegos = r2(T.p5g + 0.05); T.aulla = r2(T.p5g + 0.25);
const P1 = r2(T.p5g + 1.35);   // termina la parte 1 (arranca el cartel)
const P2 = r2(P1 + Math.max(2.1, LEN.nar + 0.08));
// ---- parte 2 ----
// Q1 · noviembre, de día: el papá de Coco en el mostrador con Coco en brazos: "Bruno, guardame a Coco para las fiestas." /
// "Te mando el link." · Q1i el link en su celular: calendario con el cupo → 24/12 → 2/1 → la ficha → seña → Reservado ✓
T.q1 = P2; T.g12 = r2(P2 + 0.3); T.b13 = r2(T.g12 + LEN.g12 + 0.12);
T.q1i = r2(T.b13 + 0.35); T.cal = r2(T.q1i + 0.15); T.elige = r2(T.q1i + 0.6); T.ficha = r2(T.q1i + 1.15); T.pagar = r2(T.q1i + 1.75); T.reservado1 = r2(T.q1i + 2.0); T.rq1 = r2(T.q1i + 0.5);
// Q2 · 20 de diciembre: el recordatorio en el celular del papá de Coco, toca "No vamos" · "Canil 6 liberado" · Q2w el
// celular de Walter: "Se liberó un lugar…" → Reservar → Reservado ✓ · Simón · Canil 6
T.q2 = r2(T.q1i + 2.9); T.novamos = r2(T.q2 + 0.75); T.liberado = r2(T.q2 + 1.0);
T.q2w = r2(T.q2 + 1.5); T.reservar = r2(T.q2w + 0.6); T.reservado2 = r2(T.q2w + 0.8); T.rq2 = r2(T.q2w + 0.35);
// Q3 · 24 de diciembre, 20:10, el mismo encuadre del cuadro 0: "Bruno, ¿me lo cuidás? Es una noche nomás." (el mismo audio)
// · Q3b Bruno con la tablet: "Nueve. Ya las reservaste." · Q3i el check-in en la tablet → Ingresó
T.q3 = r2(T.q2w + 1.7); T.w1b = r2(T.q3 + 0.3);
T.q3b = r2(T.w1b + LEN.w1 + 0.1); T.b14 = r2(T.q3b + 0.1);
T.q3i = r2(T.b14 + LEN.b14 + 0.05); T.ingreso = r2(T.q3i + 0.75);
// Q4 · Inés en la puerta del consultorio, Simón ya en el canil 6: "¿Y Coco?" / "Avisó." · Q4t el panel de ocupación
// (noches vacías 9 → 0)
T.q4 = r2(T.q3i + 1.3); T.i15 = r2(T.q4 + 0.2); T.b16 = r2(T.i15 + LEN.i15 + 0.2);
T.q4t = r2(T.b16 + LEN.b16 + 0.2); T.cero = r2(T.q4t + 0.75); T.rq4 = r2(T.q4t + 0.35);
// Q5 · 00:00: el celular de Bruno: el audio "¿Me lo guardás para Turismo?" (el mismo) y encima cae "Nueva reserva · Coco ·
// Semana de Turismo · seña ✓" · Q5b Bruno: "Reservado." · fuegos y los seis perros aúllan
T.q5 = r2(T.q4t + 1.65); T.g9b = r2(T.q5 + 0.25); T.nueva = r2(T.g9b + LEN.g9 - 0.2);
T.q5b = r2(T.g9b + LEN.g9 + 0.2); T.b17 = r2(T.q5b + 0.1); T.aulla2 = r2(T.b17 + LEN.b17 + 0.1);
// C · Inés a cámara en la recepción, Toto de moño en el mostrador: "Comentá GUARDERÍA…"
T.c = r2(T.aulla2 + 0.85); T.i18 = r2(T.c + 0.15); T.palabraR = r2(T.c + 0.2);
const DUR = Math.ceil((Math.ceil((T.i18 + LEN.i18 + 0.3) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(DUR - 2.0);

