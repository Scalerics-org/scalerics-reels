// Genera todo vete-guarderia desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, y las envolventes de
//     las voces (bocas)
//   - compositions/*.html: la capa plana de arriba (el rubro del cuadro 0, el cartel "Una agenda online más tarde…",
//     "Comentá GUARDERÍA" y la línea chica final); las burbujas, chips y rótulos son 3D pegados a la cámara (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: música, ambiente, SFX y voces mezclados con ffmpeg (techo por efecto)
// Formato completo: parte 1 (0 a P1), el cartel (P1 a P2, HTML debajo del canvas) y la parte 2 (P2 a DUR, la solución
// funcionando, con el cierre adentro).
// LIMPIO=1 node gen.mjs: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además escribe stems voz / resto.
// SINAUDIO=1: no rehace la mezcla. VER=cam:px,py,pz,mx,my,mz,fov fija la cámara (portada).
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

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
T.w1 = 0.25;
T.p1b = r2(T.w1 + LEN.w1 + 0.12); T.b2 = r2(T.p1b + 0.12);
T.p1c = r2(T.b2 + LEN.b2 + 0.1); T.w3 = r2(T.p1c + 0.1);
// P2 · Bruno abre el cuaderno (plano medio) · P2i el cuaderno a pantalla (LLENO, "C6 Coco · fiestas (de palabra)") · P2v
// Walter señala con el mentón: "Ese está vacío." y la cámara viaja al canil 6 · P2b los dos: "Es de Coco." / "¿Y Coco?" /
// pausa / "Viene." · Walter se va
T.p2 = r2(T.w3 + LEN.w3 + 0.1); T.abre = r2(T.p2 + 0.15);
T.p2i = r2(T.p2 + 0.6);
T.p2v = r2(T.p2i + 1.1); T.w4 = r2(T.p2v + 0.1);   // (r2) el cuaderno ≥ 1,1 s
T.p2b = r2(T.w4 + LEN.w4 + 0.15); T.b5 = r2(T.p2b + 0.1); T.w6 = r2(T.b5 + LEN.b5 + 0.12);
T.p2c = r2(T.w6 - 0.12); T.p2d = r2(T.w6 + LEN.w6 + 0.15);   // P2c Walter "¿Y Coco?" · P2d Bruno mira la puerta (la pausa) y "Viene."
T.b7 = r2(T.w6 + LEN.w6 + 0.62); T.vase = r2(T.b7 + LEN.b7 + 0.15); T.p2e = r2(T.b7 + LEN.b7 + 0.08);   // P2e Walter se va (plano general)
// P3 · montaje mudo: 21:30 el teléfono del mostrador, burbuja "Lleno." (el contador "Dijimos que no: 1 → 3 → 4") · P3i el
// chat 22:40 "¿Tenés lugar del 24 al 2?" / "Lleno."
// (r1) el contador cuenta lo que se ve: 1 = Walter (se va, P2e) · 2 = el teléfono · 3 = Lucía
T.p3 = r2(T.vase + 0.55); T.ring = r2(T.p3 - 0.2); T.lleno1 = r2(T.p3 + 0.22);   // (r2) P2e muestra la puerta; el ring suena antes del corte
T.p3i = r2(T.p3 + 0.65); T.msg3 = r2(T.p3i + 0.06); T.lleno2 = r2(T.p3i + 0.32);
T.cont = [r2(T.vase + 0.12), r2(T.lleno1 + 0.1), r2(T.lleno2 + 0.08)];
// P4 · 23:58: el chat del papá de Coco a pantalla (la foto de Coco en la playa y el audio) · P4c el canil 6 vacío + el
// rótulo de la plata
T.p4i = r2(T.p3i + 0.8); T.foto = r2(T.p4i + 0.12); T.audio1 = r2(T.p4i + 0.3); T.g8 = r2(T.p4i + 0.42);
T.p4b = r2(T.g8 + 1.75);   // P4b Bruno escucha el resto del audio (primer plano)
T.p4c = r2(T.g8 + LEN.g8 - 0.6); T.rot = r2(T.p4c + 0.1);   // (r1) el canil vacío entra con "a la playa." y el rótulo queda 1,8 s
// P5 · el remate del remate: otro audio, "¿Me lo guardás para Turismo?" (Bruno con el celular, primer plano) · pausa ·
// P5p la pizarrita: la manga borra FIESTAS y la tiza escribe TURISMO · "Reservado." · P5g 00:00, fuegos por la ventana y
// los cinco perros aúllan delante del canil vacío · stinger
T.p5 = r2(T.rot + 1.65); T.g9 = r2(T.p5 + 0.15);
T.p5p = r2(T.g9 + LEN.g9 + 0.25); T.borra = r2(T.p5p + 0.1); T.escribe = r2(T.p5p + 0.55);
T.b10 = r2(T.p5p + 1.3);
T.p5g = r2(T.b10 + LEN.b10 + 0.2); T.fuegos = r2(T.p5g + 0.05); T.aulla = r2(T.p5g + 0.25);
const P1 = r2(T.p5g + 1.0);   // termina la parte 1 (arranca el cartel)
const P2 = r2(P1 + Math.max(2.1, LEN.nar + 0.08));
// ---- parte 2 ----
// Q1 · noviembre, de día: el papá de Coco en el mostrador con Coco en brazos: "Bruno, guardame a Coco para las fiestas." /
// "Te mando el link." · Q1i el link en su celular: calendario con el cupo → 24/12 → 2/1 → la ficha → seña → Reservado ✓
T.q1 = P2; T.g12 = r2(P2 + 0.1); T.b13 = r2(T.g12 + LEN.g12 + 0.1); T.q1b = r2(T.b13 - 0.08);   // (r1) Q1b contraplano de Bruno
T.q1i = r2(T.b13 + LEN.b13 + 0.05); T.cal = r2(T.q1i + 0.1); T.elige = r2(T.q1i + 0.45); T.ficha = r2(T.q1i + 0.9); T.pagar = r2(T.q1i + 1.25); T.reservado1 = r2(T.q1i + 1.45); T.rq1 = r2(T.q1i + 0.35);
// Q2 · 20 de diciembre: el recordatorio en el celular del papá de Coco, toca "No vamos" · "Canil 6 liberado" · Q2w el
// celular de Walter: "Se liberó un lugar…" → Reservar → Reservado ✓ · Simón · Canil 6
T.q2 = r2(T.reservado1 + 1.2); T.novamos = r2(T.q2 + 0.55); T.liberado = r2(T.q2 + 0.8);   // (r2) "Reservado ✓ Coco" 1,2 s
T.q2w = r2(T.q2 + 1.5); T.reservar = r2(T.q2w + 0.45); T.reservado2 = r2(T.q2w + 0.62); T.rq2 = r2(T.q2w + 0.25);   // (r2) el recordatorio 1,5 s
// Q3 · 24 de diciembre, 20:10, el mismo encuadre del cuadro 0: "Bruno, ¿me lo cuidás? Es una noche nomás." (el mismo audio)
// · Q3b Bruno con la tablet: "Nueve. Ya las reservaste." · Q3i el check-in en la tablet → Ingresó
T.q3 = r2(T.q2w + 1.15); T.w1b = r2(T.q3 + 0.08);
T.q3b = r2(T.w1b + LEN.w1 + 0.05); T.b14 = r2(T.q3b + 0.05);
T.q3i = r2(T.b14 + LEN.b14 + 0.05); T.ingreso = r2(T.q3i + 0.95);
// Q4 · Inés en la puerta del consultorio, Simón ya en el canil 6: "¿Y Coco?" / "Avisó." · Q4t el panel de ocupación
// (noches vacías 9 → 0)
T.q4 = r2(T.q3i + 1.6); T.i15 = r2(T.q4 + 0.15); T.b16 = r2(T.i15 + LEN.i15 + 0.2); T.q4b = r2(T.b16 - 0.1);   // (r1) Q4b contraplano de Bruno para "Avisó."
T.q4t = r2(T.b16 + LEN.b16 + 0.12); T.cero = r2(T.q4t + 0.5); T.rq4 = r2(T.q4t + 0.25);
// Q5 · 00:00: el celular de Bruno: el audio "¿Me lo guardás para Turismo?" (el mismo) y encima cae "Nueva reserva · Coco ·
// Semana de Turismo · seña ✓" · Q5b Bruno: "Reservado." · fuegos y los seis perros aúllan
T.q5 = r2(T.q4t + 1.2); T.g9b = r2(T.q5 + 0.15); T.nueva = r2(T.g9b + LEN.g9 - 0.45);
T.q5b = r2(T.nueva + 1.45); T.b17 = r2(T.q5b + 0.08); T.aulla2 = r2(T.b17 + LEN.b17 + 0.1);   // (r1) la reserva de Turismo queda quieta ≥ 1,4 s
// C · Inés a cámara en la recepción, Toto de moño en el mostrador: "Comentá GUARDERÍA…"
T.i18 = r2(T.aulla2 + 0.65); T.c = r2(T.i18 + 0.35); T.palabraR = r2(T.c + 0.02);   // (r1) J-cut: "Comentá" arranca sobre la cola del aullido; (r2) el aullido de los seis se ve ~0,85 s
const DUR = Math.ceil((Math.ceil((T.i18 + LEN.i18 + 0.1) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(DUR - 2.0);

// ---------- envolventes de las voces a 30 cuadros por segundo (para mover la boca) ----------
function envolvente(archivo) {
  const pcm = execFileSync("ffmpeg", ["-loglevel", "error", "-i", archivo, "-f", "s16le", "-ac", "1", "-ar", "8000", "-"], { maxBuffer: 1e8 });
  const env = [];
  for (let i = 0; (i * 8000) / 30 < pcm.length / 2; i++) {
    let s = 0, c = 0;
    for (let j = Math.floor((i * 8000) / 30); j < Math.min(pcm.length / 2, Math.floor(((i + 1) * 8000) / 30)); j++) { const v = pcm.readInt16LE(j * 2) / 32768; s += v * v; c++; }
    env.push(Math.sqrt(s / Math.max(1, c)));
  }
  const mx = Math.max(...env);
  return env.map((v) => { const k = v / mx; return r2(k < 0.1 ? 0 : Math.pow(k, 0.8)); });
}
const ENV = Object.fromEntries(VOCES.map((v) => [v, envolvente(`assets/voice/${v}.wav`)]));
fs.writeFileSync("assets/tiempos3d.js", `// lo genera gen.mjs\nexport const DUR = ${DUR};\nexport const P1 = ${P1};\nexport const P2 = ${P2};\nexport const T = ${JSON.stringify(T)};\nexport const LEN = ${JSON.stringify(LEN)};\nexport const ENV = ${JSON.stringify(ENV)};\nexport const LIMPIO = ${!!process.env.LIMPIO}; // sin burbujas ni rótulos (fondo de la portada)\nexport const VER = ${JSON.stringify(process.env.VER || "")};\n`);

// ================= CAPA PLANA (HTML) =================
const NAVY = "#0b1220", CR = "#efeee5", G = "#5ce611";
const BASE = (P) => `
    @font-face { font-family: "Lexend"; font-weight: 100 900; font-display: block; src: url("assets/fonts/Lexend-var.woff2") format("woff2"); }
    #root { position: absolute; inset: 0; width: 1080px; height: 1920px; overflow: hidden; pointer-events: none; }
    ${P} .esc { position: absolute; inset: 0; }`;
function escena(id, dur, { css, html, js }) {
  const P = `[data-composition-id="${id}"]`;
  fs.writeFileSync(`compositions/${id}.html`, `<template>
  <script src="assets/vendor/gsap.min.js"></script>
  <style>${BASE(P)}${css.replaceAll("P ", P + " ")}
  </style>
  <div id="root" data-composition-id="${id}" data-width="1080" data-height="1920" data-duration="${dur}">
    <div id="${id}-esc" class="esc clip" data-start="0" data-duration="${dur}" data-track-index="0">
${html}
    </div>
  </div>
  <script>
    (function () {
      const ID = "${id}";
      const root = document.querySelector('[data-composition-id="' + ID + '"]');
      const q = (s) => root.querySelector(s);
      const qa = (s) => Array.from(root.querySelectorAll(s));
      const tl = gsap.timeline({ paused: true });
${js}
      window.__timelines = window.__timelines || {};
      window.__timelines[ID] = tl;
    })();
  </script>
</template>
`);
}
fs.mkdirSync("compositions", { recursive: true });
for (const f of fs.readdirSync("compositions")) if (f.endsWith(".html")) fs.unlinkSync(`compositions/${f}`);
const ESC = [];     // [id, inicio, duración, capa]  capa: "arriba" (sobre el canvas) o "abajo" (el cartel)

// P1 · el rubro: "VETERINARIAS" enorme arriba (navy sobre crema, en el recuadro verde), entero desde el cuadro 0; se va
// antes de que Bruno saque la mano
{
  const id = "s00-rubro", ini = 0, dur = 1.95;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 22px; right: 22px; top: 150px; padding: 30px 0px 30px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; }
    P .tx { font: 900 130px/1.06 "Lexend", sans-serif; letter-spacing: -0.06em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 16px; margin-top: 8px; }
    P .sel b { position: absolute; inset: -14px 0 -6px; background: ${G}; border: 7px solid ${NAVY}; border-radius: 10px; }
    P .sel em { position: relative; font-style: normal; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>VETERINARIAS</em></span></div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);
      tl.to(q(".caja"), { y: -420, duration: 0.22, ease: "power2.in" }, ${r2(dur - 0.24)});`,
  });
}

// el cartel "Una agenda online más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas.
// No dice "Scalerics". "más tarde…" entra cuando el narrador dice "más".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabra = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabra).join('<span class="esp"></span>')}</span>`;
  const MAS = Number(process.env.MAS ?? 1.25);   // "más" en la voz del narrador (desde P1 - 0,05)
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 640px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 128px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.b { font-size: 150px; margin-top: 12px; }
    P .linea.c { font-size: 146px; margin-top: 18px; }
    P .l { display: inline-block; position: relative; color: ${CR}; -webkit-text-stroke: 16px ${NAVY}; paint-order: stroke fill; text-shadow: 0 16px 0 ${NAVY}, 10px 16px 0 ${NAVY}; }
    P .esp { display: inline-block; width: 0.32em; }`,
    html: `      <div class="fondo"></div>
      <svg class="manchas" viewBox="0 0 1480 2320" aria-hidden="true">
        <g class="giraA" style="transform-origin: 740px 1160px">
          <path d="M260 300 C 420 150, 640 260, 600 430 C 570 590, 330 640, 230 520 C 130 410, 140 380, 260 300 Z" fill="#3fa60a"/>
          <path d="M1080 420 C 1280 330, 1420 520, 1320 660 C 1220 800, 1000 760, 960 620 C 930 520, 980 470, 1080 420 Z" fill="${CR}" opacity="0.9"/>
          <path d="M180 1500 C 330 1380, 560 1460, 540 1640 C 520 1800, 300 1840, 200 1730 C 110 1630, 90 1570, 180 1500 Z" fill="${CR}" opacity="0.9"/>
          <path d="M1000 1680 C 1180 1580, 1380 1700, 1330 1880 C 1280 2050, 1040 2070, 960 1940 C 900 1840, 900 1740, 1000 1680 Z" fill="#3fa60a"/>
          <path d="M620 2040 C 760 1980, 880 2060, 850 2160 C 820 2260, 660 2270, 610 2190 C 570 2130, 560 2070, 620 2040 Z" fill="#16243d" opacity="0.85"/>
          <path d="M700 120 C 820 70, 920 140, 890 230 C 860 320, 720 320, 680 250 C 650 200, 640 150, 700 120 Z" fill="#16243d" opacity="0.85"/>
        </g>
        <g class="burbujas">
          <circle class="bu" cx="240" cy="1500" r="34" fill="none" stroke="${CR}" stroke-width="10"/>
          <circle class="bu" cx="1270" cy="1560" r="26" fill="none" stroke="${CR}" stroke-width="9"/>
          <circle class="bu" cx="330" cy="1620" r="18" fill="none" stroke="${NAVY}" stroke-width="8"/>
          <circle class="bu" cx="1290" cy="1400" r="40" fill="none" stroke="${NAVY}" stroke-width="10"/>
          <circle class="bu" cx="500" cy="1960" r="22" fill="none" stroke="${CR}" stroke-width="8"/>
          <circle class="bu" cx="560" cy="560" r="30" fill="none" stroke="${CR}" stroke-width="9"/>
        </g>
      </svg>
      <div class="texto" data-layout-allow-overlap data-layout-allow-overflow>
        ${lin("a", ["Una", "agenda"])}
        ${lin("b", ["online"])}
        ${lin("c", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nA = qa(".linea.a .l").length, nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        const t0 = i < nA ? i * 0.03 : i < nAB ? 0.55 + (i - nA) * 0.025 : ${MAS} + (i - nAB) * 0.03;   // "online" con la voz; "más tarde…" cuando el narrador dice "más"
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.08, ease: "power2.in" }, ${r2(dur - 0.4)});`,
  });
}

// C · "Comentá GUARDERÍA" + "y te mando cómo funciona para tu veterinaria", debajo de la cara de Inés (en la recepción)
{
  const id = "s05-palabra", ini = r2(T.c + 0.04), dur = r2(DUR - ini + 0.1);   // (r3) arranca después del corte a Inés
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 1060px; padding: 10px 10px 16px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 74px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 104px/1.12 "Lexend", sans-serif; letter-spacing: -0.03em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; margin-top: 6px; }
    P .sel b { position: absolute; inset: 8px 0 -6px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 10px; font: 700 44px/1.18 "Lexend", sans-serif; color: ${NAVY}; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>GUARDERÍA</em></span></div><div class="c">y te mando cómo funciona<br>para tu veterinaria</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 1 }, { scale: 1.06, duration: 0.14, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, ${r2(0.3)});`,
  });
}
// la línea chica final (abajo de la tarjeta): qué es y la web
{
  const id = "s09-cierre", ini = T.cierre, dur = r2(DUR - T.cierre + 0.1);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 1420px; padding: 12px 22px 16px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 42px/1.22 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; }
    P .b { margin-top: 8px; font: 800 62px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Una agenda online para tu guardería,</div><div class="a">con cupo y seña</div><div class="b">scalerics.com</div></div>`,
    js: `      tl.fromTo(q(".caja"), { y: 420, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power2.out", immediateRender: true }, 0.0);
      tl.fromTo(q(".b"), { scale: 0.8, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.35, ease: "back.out(2)", immediateRender: true }, 0.3);`,
  });
}
// ================= SONIDO: una pista premezclada =================
// [archivo, inicio en el reel, ganancia dB, opciones: { desde, dur, fin (fundido de salida s), fi (fundido de entrada),
//  voz: true (sin techo), loop: true, lp (pasabajos), hp (pasaaltos), vel (cambio de velocidad/tono, asetrate),
//  duck: [[a, b, k]] (baja la cama k en fundidos de 0,4 s), techo, pico, libre (el techo es la meta medida) }]
// Techo por efecto: cada SFX (y la música) queda como mucho en TECHO LUFS (momentánea máxima del tramo que suena); las
// voces van sin techo y se miden después por tramos (voz ≥ 6 LU sobre el resto).
const TECHO = -31;
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(Math.max(0, t)), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.75), r2(t + LEN[f] + 0.95)]); };
const tic = (t, techo = -42, k = 0) => s(["sfx/k-tick-1.wav", "sfx/k-tick-2.wav", "sfx/k-tick-4.wav"][k % 3], t, 0, { techo, hp: 900 });
const ding = (t, techo = -35) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -33) => s("sfx/click-soft.mp3", t, 0, { techo });
const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t - 0.06, 0, { techo });
const vibra = (t, techo = -36, dur = 0.5) => s("sfx/vibra.wav", t, 0, { techo, dur, fin: 0.1 });
const noti = (t, techo = -37) => s("sfx/notification.mp3", t, 0, { techo, dur: 0.45, fin: 0.15 });
const campanita = (t, techo = -35) => s("sfx/campanita.wav", t, 0, { techo, dur: 0.9, fin: 0.3 });
const ambiente = (a, b, techo = -52) => s("sfx/zumbido-lazo.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.05, fin: 0.08, techo, lp: 900 });
const ladrido = (t, f = "ladrido-golden_fs146343_1", techo = -40) => s(`sfx/${f}.wav`, t, 0, { techo, pico: -14, dur: 0.4, fin: 0.1, lp: 3000 });
// el aullido a coro (BigSoundBank "Dog singing" #2450 y #2451, CC0) y los fuegos lejanos ("Fireworks far Away" #1050, CC0)
const aullido = (t, techo = -33) => { s("sfx/bsb-aullido-1.wav", t, 0, { techo, dur: 1.4, fin: 0.35 }); s("sfx/bsb-aullido-2.wav", t + 0.18, 0, { techo: techo - 3, dur: 1.3, fin: 0.35, vel: 0.85 }); };
const fuegos = (t, dur, techo = -36) => s("sfx/bsb-fuegos-lejos.wav", t, 0, { techo, dur, fi: 0.05, fin: 0.3, lp: 5000 });
// ---- parte 1 ----
s("bgm/pizzicato.wav", 0, 0, { loop: true, dur: r2(T.p5g + 0.02), fin: 0.03, techo: -30, duck: [[r2(T.b7 - 0.7), r2(T.b7 + 0.2), 0.7], [r2(T.g9 + LEN.g9 - 0.3), r2(T.p5g), 0.8]] });
ambiente(0, P1);
// P1 · la campanita de la puerta (Walter recién entró), un ladrido lejano desde los caniles, la bolsa que se acomoda
campanita(0.0, -37); pop(0.08, -42); s("sfx/k-cloth_1.wav", 0.12, 0, { techo: -42, dur: 0.4, fin: 0.1 });
voz("w1", T.w1, -1);
ladrido(T.w1 + LEN.w1 * 0.55, "ladrido-golden_fs146343_2", -45);
voz("b2", T.b2, -1);
voz("w3", T.w3, -1);
// P2 · el cuaderno (la hoja), "Ese está vacío.", el travelling al canil, "Es de Coco." / "¿Y Coco?" / pausa / "Viene."
s("sfx/k-page-turn.wav", T.abre, 0, { techo: -36 }); whoosh(T.p2i, -46);
whoosh(T.p2v + 0.3, -44);
voz("w4", T.w4, -1);
voz("b5", T.b5, -1);
voz("w6", T.w6, -1);
voz("b7", T.b7, 1);
s("sfx/puerta-abre.wav", T.vase + 0.2, 0, { techo: -40, dur: 0.6, fin: 0.15 }); campanita(T.vase + 0.25, -38);
// P3 · el teléfono suena, "Lleno.", el chat, el contador
s("sfx/bsb-ring.wav", T.ring, 0, { techo: -39, dur: 0.45, fin: 0.1 }); pop(T.lleno1, -40);
T.cont.forEach((t, i) => tic(t + 0.02, -40, i));
whoosh(T.p3i, -44); noti(T.msg3, -39); s("sfx/whoosh-short.mp3", T.lleno2, 0, { techo: -41, vel: 1.3 });
// P4 · la foto, el audio, el rótulo de la plata
whoosh(T.p4i, -44); noti(T.audio1 - 0.05, -37);
voz("g8", T.g8, -1, { hp: 250, lp: 4000 });
whoosh(T.p4c, -46); tic(T.rot, -38, 1); pop(T.rot, -40); tic(T.rot + 0.3, -38, 2);
// P5 · otro audio; la tiza; "Reservado."; 00:00: fuegos, aullido a coro, stinger
noti(T.p5 + 0.02, -37);
voz("g9", T.g9, -1, { hp: 250, lp: 4000 });
s("sfx/k-cloth_2.wav", T.borra, 0, { techo: -32, dur: 0.4, fin: 0.1 });
s("sfx/tiza.wav", T.escribe, 0, { techo: -31, dur: 0.85, fin: 0.15 });
voz("b10", T.b10, -1);
fuegos(T.fuegos, r2(P1 - T.fuegos + 0.1), -35);
aullido(T.aulla, -33);
s("sfx/stinger.wav", P1 - 0.55, 0, { techo: -38, dur: 0.6, fin: 0.25 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -44 });
s("voice/narrador.wav", P1 + 0.05, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.05 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.3, fin: 0.3, techo: -38, sinDuck: true });
for (const d of [0.12, 0.38, 0.62, 1.15]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ---- (la música más presente desde Q2)
s("bgm/pizzicato.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(DUR - P2), fi: 0.9, fin: 0.5, techo: -30, duck: [[P2, T.q2, 0.3]] });
ambiente(P2, T.c);
// Q1 · la campanita (de día), "guardame a Coco", "Te mando el link.", el link: fechas, la ficha, Pagar, Reservado ✓
campanita(P2 + 0.02, -38);
voz("g12", T.g12, -1);
voz("b13", T.b13, -1);
whoosh(T.q1i, -46); noti(T.q1i + 0.05, -42); toque(T.elige, -37); toque(T.elige + 0.25, -38); pop(T.ficha, -41); toque(T.pagar, -36); ding(T.reservado1, -36);
// Q2 · el recordatorio, "No vamos", liberado; el de Walter: Reservar, Reservado ✓
whoosh(T.q2, -44); noti(T.q2 + 0.08, -38); toque(T.novamos, -36); pop(T.liberado, -40);
whoosh(T.q2w, -44); vibra(T.q2w + 0.05, -40, 0.3); toque(T.reservar, -36); ding(T.reservado2, -36);
// Q3 · la campanita, "Bruno, ¿me lo cuidás?" (el mismo audio), "Nueve. Ya las reservaste.", el check-in, la reja
campanita(T.q3 + 0.02, -37); s("sfx/k-cloth_1.wav", T.q3 + 0.12, 0, { techo: -42, dur: 0.4, fin: 0.1 });
voz("w1", T.w1b, -1);
voz("b14", T.b14, -1);
whoosh(T.q3i, -46); toque(T.ingreso, -36); ding(T.ingreso + 0.05, -38);
// Q4 · "¿Y Coco?" / "Avisó.", el panel: el 9 que pasa a 0
s("sfx/puerta-abre.wav", T.q4 - 0.05, 0, { techo: -40, dur: 0.6, fin: 0.15 });   // (r1) Inés se asoma (antes: una bolsa que no estaba en cuadro)
voz("i15", T.i15, -1);
voz("b16", T.b16, -1);
whoosh(T.q4t, -46); for (let i = 0; i < 4; i++) tic(T.q4t + 0.12 + i * 0.1, -41, i); ding(T.cero, -35);
// Q5 · 00:00: fuegos, el audio (el mismo), "Nueva reserva", "Reservado.", el aullido a coro
fuegos(T.q5, r2(T.c - T.q5 + 0.2), -36);
noti(T.q5 + 0.05, -38);
voz("g9", T.g9b, -1, { hp: 250, lp: 4000 });
ding(T.nueva, -35);
voz("b17", T.b17, -1);
aullido(T.aulla2, -35);
// C · Inés a cámara: la tarjeta y la línea chica
whoosh(T.c, -44);
voz("i18", T.i18, -1);
pop(T.palabraR + 0.02, -38);
pop(T.cierre + 0.05, -42);
// la cama +4 dB (nunca por encima del techo)
for (const x of S) { const [f, , , o] = x; if (o.voz || o.libre) continue; if (f.startsWith("bgm/")) o.techo = Math.min(TECHO - 1.2, (o.techo ?? TECHO) + 4); }
// la música: duck debajo de cada voz para que la voz quede ≥ 6 LU arriba
for (const x of S) if (x[0] === "bgm/pizzicato.wav" && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => a >= x[1] - 0.5 && b <= x[1] + x[3].dur + 0.5).map(([a, b]) => [a, b, 0.38])]; }   // (r1) la música se agacha menos (antes 0,5): se oye más

// SFX: el archivo que no existe en assets falla acá, no en el render
for (const x of S) if (!fs.existsSync(`assets/${x[0]}`)) throw new Error(`falta assets/${x[0]}`);

for (const x of S) { const o = x[3]; if (o.fin && !o.dur) o.dur = r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 assets/${x[0]}`).toString()) / (o.vel ?? 1) - (o.desde ?? 0)); }
const filtroVel = (o) => (o.vel && o.vel !== 1 ? `asetrate=${Math.round(48000 * o.vel)},aresample=48000,` : "");
const lufs = {};
function lufsTramo(f, o) {
  const k = `${f}@${o.desde ?? 0}@${o.dur ?? "todo"}@${o.lp ?? 0}@${o.hp ?? 0}@${o.vel ?? 1}`;
  if (lufs[k] === undefined) {
    const corte = o.desde || o.dur ? `atrim=start=${o.desde ?? 0}${o.dur ? `:duration=${o.dur}` : ""},` : "";
    const lp = (o.lp ? `lowpass=f=${o.lp},` : "") + (o.hp ? `highpass=f=${o.hp},` : "");
    const txt = execSync(`ffmpeg -hide_banner -nostats ${o.loop ? "-stream_loop 2 " : ""}-i assets/${f} -af "aresample=48000,${filtroVel(o)}${corte}${lp}aformat=channel_layouts=stereo,apad=pad_dur=1,ebur128=peak=true" -f null - 2>&1`).toString();
    const ms = [...txt.matchAll(/M:\s*(-?[\d.]+)/g)].map((m) => Number(m[1])).filter((v) => v > -69);
    const pk = [...txt.matchAll(/Peak:\s+(-?[\d.]+) dBFS/g)].at(-1);
    lufs[k] = { M: ms.length ? Math.max(...ms) : -30, pk: pk ? Number(pk[1]) : -20 };
  }
  return lufs[k];
}
const PICO = Number(process.env.PICO ?? -19);
// el bus suma +6 dB antes del limitador: el techo se cumple DESPUÉS del bus (por eso -6)
const ganancia = ([f, , db, o]) => { if (o.voz) return db; const L = lufsTramo(f, o); return r2(Math.min(db, (o.libre ? o.techo : Math.min(o.techo ?? TECHO, TECHO)) - 6 - L.M, (o.pico ?? PICO) - L.pk)); };
function mezcla(lista, salida, dur) {
  const args = ["-y", "-loglevel", "error"];
  const filtros = [];
  lista.forEach((x, i) => {
    const [f, ini, , o] = x;
    if (o.loop) args.push("-stream_loop", "-1");
    args.push("-i", `assets/${f}`);
    let c = `[${i}:a]aresample=48000,${filtroVel(o)}aformat=channel_layouts=stereo`;
    if (o.desde || o.dur) c += `,atrim=start=${o.desde ?? 0}${o.dur ? `:duration=${o.dur}` : ""},asetpts=PTS-STARTPTS`;
    if (o.lp) c += `,lowpass=f=${o.lp}`;
    if (o.hp) c += `,highpass=f=${o.hp}`;
    if (o.fin && o.dur) c += `,afade=t=out:st=${r2(o.dur - o.fin)}:d=${o.fin}`;
    if (o.fi) c += `,afade=t=in:st=0:d=${o.fi}`;
    if (o.voz) c += ",acompressor=threshold=-28dB:ratio=5:attack=3:release=100:makeup=4,alimiter=limit=0.34:attack=1.5:release=40:level=false";
    c += `,volume=${ganancia(x)}dB`;
    for (const [a0, b0, k] of o.duck || []) { if (!k) continue; const a = r2(a0 - ini), b = r2(b0 - ini); c += `,volume='1-${k}*clip((t-${a})/0.4,0,1)*clip((${b}-t)/0.4,0,1)':eval=frame`; }
    c += `,adelay=${Math.round(ini * 1000)}|${Math.round(ini * 1000)},apad=whole_dur=${dur}[a${i}]`;
    filtros.push(c);
  });
  filtros.push(`${lista.map((_, i) => `[a${i}]`).join("")}amix=inputs=${lista.length}:normalize=0:dropout_transition=0,atrim=duration=${dur}[m]`);
  args.push("-filter_complex", filtros.join(";"), "-map", "[m]", "-ar", "48000", "-c:a", "pcm_s16le", salida);
  execFileSync("ffmpeg", args, { maxBuffer: 1e8 });
}
if (!process.env.SINAUDIO) {
  fs.mkdirSync("assets/audio", { recursive: true });
  mezcla(S, "assets/audio/mezcla-cruda.wav", DUR);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-cruda.wav", "-af", "volume=6dB,alimiter=limit=0.8:attack=2:release=60:level=false", "-ar", "48000", "-c:a", "pcm_s16le", "assets/audio/mezcla-lim.wav"]);
  fs.renameSync("assets/audio/mezcla-lim.wav", "assets/audio/mezcla-cruda.wav");
  if (process.env.MEDIR) {
    mezcla(S.filter((x) => x[3].voz), "assets/audio/stem-voz.wav", DUR);
    mezcla(S.filter((x) => !x[3].voz), "assets/audio/stem-resto.wav", DUR);
  }
  const OBJ = Number(process.env.OBJ ?? -14);
  const txt = execSync(`ffmpeg -hide_banner -i assets/audio/mezcla-cruda.wav -af ebur128 -f null - 2>&1`).toString();
  const I = Number([...txt.matchAll(/I:\s+(-?[\d.]+) LUFS/g)].at(-1)[1]);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-cruda.wav", "-af", `volume=${r2(OBJ - I)}dB,atrim=duration=${DUR}`, "-ar", "48000", "assets/audio/mezcla.wav"]);
  if (process.env.MEDIR) fs.writeFileSync("assets/audio/ganancia.txt", String(r2(OBJ - I)));
}

// ================= INDEX =================
const LIMPIO = !!process.env.LIMPIO;
const capa = (c) => (LIMPIO ? [] : ESC.filter((e) => e[3] === c));
const host = ([id, a, d], i, z) => `      <div id="el-${id}" class="scene" style="z-index:${z}" data-composition-id="${id}" data-composition-src="compositions/${id}.html" data-start="${a}" data-duration="${d}" data-track-index="${2 + i}" data-track-kind="graphics"></div>`;
const abajo = ESC.filter((e) => e[3] === "abajo").map((e, i) => host(e, 10 + i, 1)).join("\n"); // el cartel va siempre
const arriba = capa("arriba").map((e, i) => host(e, i, 3)).join("\n");
const ROT = r2(P1), IRIS = r2(P2 - 0.3);
const IRIS_C = "540px 1000px";   // el iris se abre desde Coco en brazos (Q1)
fs.writeFileSync("index.html", `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      @font-face { font-family: "Lexend"; font-weight: 100 900; font-display: block; src: url("assets/fonts/Lexend-var.woff2") format("woff2"); }
      #precarga { position: absolute; left: -9999px; font: 800 40px "Lexend"; }
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { width: 1080px; height: 1920px; overflow: hidden; background: #0b1220; }
      #root { position: relative; width: 1080px; height: 1920px; overflow: hidden; background: #0b1220; }
      #fondo { position: absolute; inset: 0; background: #0b1220; z-index: 0; }
      #capa3d { position: absolute; inset: 0; width: 1080px; height: 1920px; z-index: 2; transform-origin: 540px 960px; }
      #tres { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; display: block; }
      .scene { position: absolute; inset: 0; width: 100%; height: 100%; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${DUR}" data-width="1080" data-height="1920">
      <div id="precarga">Inés</div>
      <div id="fondo" class="clip" data-start="0" data-duration="${DUR}" data-track-index="0"></div>
${abajo}
      <div id="capa3d" class="clip" data-start="0" data-duration="${DUR}" data-track-index="1"><canvas id="tres" width="1080" height="1920"></canvas></div>
${arriba}
      <audio id="mezcla" src="assets/audio/mezcla.wav" data-start="0" data-duration="${DUR}" data-track-index="30" data-volume="1"></audio>
    </div>
    <script>
      window.__hf = window.__hf || {};
      window.__hf.buildReady = window.__hf.buildReady || {};
      window.__hf.buildReady["tres"] = new Promise((ok) => { window.__tresListo = ok; });
    </script>
    <script type="module" src="assets/tres.js"></script>
    <script>
      window.__timelines = window.__timelines || {};
      const tl = gsap.timeline({ paused: true });
      tl.to("#fondo", { opacity: 1, duration: ${DUR} }, 0);
      // corte seco al cartel; la parte 2 entra por un iris que se abre desde Coco
      tl.set("#capa3d", { opacity: 0 }, ${ROT});
      tl.set("#capa3d", { scale: 1, rotation: 0, opacity: 1, clipPath: "circle(0px at ${IRIS_C})" }, ${r2(ROT + 0.27)});
      tl.fromTo("#capa3d", { clipPath: "circle(90px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.3, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 + 0.01)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.cierre}`);
console.log(JSON.stringify(LEN));
