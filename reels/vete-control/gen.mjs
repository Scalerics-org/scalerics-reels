// Genera todo vete-control desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, y las envolventes de
//     las voces (bocas)
//   - compositions/*.html: la capa plana de arriba (el rubro del cuadro 0, el cartel "Una automatización más tarde…",
//     "Comentá CONTROL" y la línea chica final); las burbujas, chips y rótulos son 3D pegados a la cámara (assets/tres.js)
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
// Voces (assets/voice, partes/procesar.sh): i1 Inés "¿Coco?" (P1 y Q4) · b2 "No vino." · i3 "¿Pancho?" (P1 y Q4) · b4 "No
// vino." · i5 "¿Luna?" · b6 "Tampoco." · g7 Gerardo "Doctora, volvió lo del oído." · i8 "¿Y las gotas?" · g9 "Las dejé.
// Se le veía bien." · i10 "Se le veía." · i11 "Gotas hasta el control del jueves. Aunque lo veas bien." (P4 y Q1) · g12
// "¿Y si se le ve bien, no vengo?" (P4 y Q1) · i13 "Venís." · nar · b15 "Ya tenés turno." · g16 "Dale, Coco. Hasta el
// jueves." · i17 "Hola. ¿Pancho está peor? Traelo hoy." · b18 "Llegó." · b19 "Vino el lunes." · i20 "Ahora sí. Está
// bien." · g21 "Se le veía." · i22 "Comentá CONTROL y te mando cómo funciona para tu veterinaria."
const VOCES = ["i1", "b2", "i3", "b4", "i5", "b6", "g7", "i8", "g9", "i10", "i11", "i11c", "g12", "i13", "b15", "g16", "i17", "b18", "b19", "i20", "g21", "i22"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const T = {};
// ---- parte 1 ---- (jueves de controles, 10:00, el consultorio de Veterinaria Inés)
// P1 · cuadro 0: la mesa de acero VACÍA, Inés con el otoscopio, Bruno en la puerta con la agenda: "¿Coco?" · P1b Bruno:
// "No vino." y tacha · P1c Inés: "¿Pancho?" · P1d Bruno: "No vino." (tacha sin levantar la vista) · P1e Inés: "¿Luna?" ·
// P1f el plano general: "Tampoco.", Inés baja el otoscopio · P1g la agenda a pantalla: los tres tachones y las tres que
// faltan se tachan solas, "Vinieron: 0 de 6"
T.i1 = 0.3;
// el globo "No vino." se demora (pausa después de "¿Coco?") para que VETERINARIAS quede entero ~1,35 s y se vaya (1,54) antes
T.p1b = r2(T.i1 + LEN.i1 + 0.1); T.b2 = r2(T.p1b + 0.6); T.tacha1 = r2(T.b2 + LEN.b2 + 0.0);
T.p1c = r2(T.b2 + LEN.b2 + 0.4); T.i3 = r2(T.p1c + 0.08);
T.p1d = r2(T.i3 + LEN.i3 + 0.06); T.b4 = r2(T.p1d + 0.08); T.tacha2 = r2(T.b4 + 0.08);
T.p1e = r2(T.b4 + LEN.b4 + 0.3); T.i5 = r2(T.p1e + 0.1);
T.p1f = r2(T.i5 + LEN.i5 + 0.06); T.b6 = r2(T.p1f + 0.12); T.tacha3 = r2(T.b6 + 0.1); T.baja = r2(T.b6 + LEN.b6 + 0.05);
// P1g lleva también la plata del mes (rotP arriba de la agenda, ≥ 1,8 s en pantalla)
T.p1g = r2(T.b6 + LEN.b6 + 0.5); T.tachaR = r2(T.p1g + 0.1); T.rot0 = r2(T.p1g + 0.3); T.rotP = r2(T.p1g + 0.5);
// P2 · "Tres semanas después.": la campanita, Gerardo entra con Coco en brazos y lo apoya en la mesa: "Doctora, volvió lo
// del oído." · P2c (desde "volvió") Coco se rasca la oreja con la pata de atrás (primer plano) · P2d los dos: "¿Y las
// gotas?" / "Las dejé. Se le veía bien." · P2e pausa: Coco sacude la cabeza y se rasca · P2f Inés: "Se le veía."
T.p2 = r2(T.rotP + 1.85); T.entra = r2(T.p2 + 0.05); T.apoya = r2(T.p2 + 0.75);
T.g7 = r2(T.p2 + 0.2);
T.p2c = r2(T.g7 + 0.62); T.rasca1 = r2(T.p2c + 0.05);
T.p2d = r2(T.g7 + LEN.g7 + 0.25); T.i8 = r2(T.p2d + 0.08); T.g9 = r2(T.i8 + LEN.i8 + 0.15);
T.p2e = r2(T.g9 + LEN.g9 + 0.06); T.rasca2 = r2(T.p2e + 0.05);
T.p2f = r2(T.p2e + 0.52); T.i10 = r2(T.p2f + 0.12);   // la pausa antes de "Se le veía." 0,7 s (≥ 0,6: sagrada)
// P4 · el remate del remate: Inés le da el frasco nuevo: "Gotas hasta el control del jueves. Aunque lo veas bien." · P4b
// Gerardo con el frasco: "¿Y si se le ve bien, no vengo?" · P4c Inés: "Venís." · pausa · P4d la agenda en el escritorio:
// Bruno escribe "10:00 Coco · control" y le pone la cruz · P4e Bruno levanta la vista y se encoge de hombros; el rótulo de
// la plata del mes ("22 controles · vinieron 6" / "16 × $ 900 = $ 14.400")
T.p4 = r2(T.i10 + LEN.i10 + 0.35); T.da = r2(T.p4 + 0.1); T.i11 = r2(T.p4 + 0.2); T.pase = r2(T.i11 + 1.4);   // (r1) en el pase del frasco corta a Gerardo (P4b, push-in)
T.p4b = r2(T.i11 + LEN.i11 + 0.06); T.g12 = r2(T.p4b + 0.08);
T.p4c = r2(T.g12 + LEN.g12 + 0.04); T.i13 = r2(T.p4c + 0.1);
T.p4d = r2(T.i13 + LEN.i13 + 0.55); T.escribe = r2(T.p4d + 0.12); T.cruz = r2(T.p4d + 0.85);   // (r1) la cruz terminada ~0,45 s antes de P4e   // pausa ≥ 0,5 s; el inserto ≥ 1,4 s
T.p4e = r2(T.p4d + 1.6); T.hombros = r2(T.p4e + 0.15);   // P4e: solo el encogimiento de hombros (la plata pasó a P1g)
const P1 = r2(T.p4e + 0.9);   // termina la parte 1 (arranca el cartel)
const P2 = r2(P1 + Math.max(2.15, LEN.nar + 0.08));
// ---- parte 2 ----
// Q1 · "Jueves 26/11, 18:00. Consulta.": la misma consulta con Bruno y la tablet: "Aunque lo veas bien." (el mismo audio)
// · Q1b Gerardo: "¿Y si se le ve bien, no vengo?" · Q1c Bruno toca "Enviar indicaciones y control": "Ya tenés turno." ·
// Q1i el celular de Gerardo: la indicación, el control, Reservar → "Control reservado ✓"
// (ronda 1: sin "Aunque lo veas bien.": Q1 arranca en la pregunta de Gerardo, en el plano de dos)
T.q1 = P2; T.g12b = r2(P2 + 0.35);
T.q1c = r2(T.g12b + LEN.g12 - 0.1); T.b15 = r2(T.q1c + 0.12); T.toca = r2(T.q1c + 0.3); T.enviado = r2(T.q1c + 0.5);
T.q1i = r2(T.b15 + LEN.b15 + 0.1); T.vibra1 = r2(T.q1i - 0.08); T.rq1 = r2(T.q1i + 0.3); T.reservar = r2(T.q1i + 1.1); T.reservado = r2(T.q1i + 1.3);
// Q2 · "Domingo, 21:00.": la cocina de Gerardo: abre el cajón con el frasco en la mano · vibra el celular en la mesada ·
// Q2i "¿Cómo sigue Coco?" [Bien] [Igual] [Peor] → toca Bien → "Seguí con las gotas…" · Q2b saca la mano con el frasco, Coco
// se sienta: "Dale, Coco. Hasta el jueves."
T.q2 = r2(T.q1i + 2.3); T.cajon = r2(T.q2 + 0.0); T.vibra2 = r2(T.q2 + 0.35);
T.q2i = r2(T.q2 + 0.65); T.rq2 = r2(T.q2i + 0.25); T.bien = r2(T.q2i + 0.55); T.resp = r2(T.q2i + 0.75);
T.q2b = r2(T.q2i + 2.15); T.g16 = r2(T.q2b + 0.15); T.cierraC = r2(T.g16 + LEN.g16 + 0.02);
// Q3 · "Lunes.": el panel en la tablet del escritorio: "Para llamar: 2" · Inés toca Llamar en Pancho · Q3b Inés al
// teléfono: "Hola. ¿Pancho está peor? Traelo hoy."
T.q3 = r2(T.g16 + LEN.g16 + 0.3); T.rq3 = r2(T.q3 + 0.3); T.llamar = r2(T.q3 + 1.2);
T.q3b = r2(T.q3 + 1.6); T.i17 = r2(T.q3b + 0.18);
// Q4 · "Jueves, 10:00. Controles.": el encuadre del cuadro 0 con Coco en la mesa y Gerardo: "¿Coco?" · Q4b Bruno con la
// tablet: "Llegó." · Q4f "¿Pancho?" · Q4g "Vino el lunes." · Q4c el otoscopio en la oreja de Coco, el contador 6 → 20 de
// 22: "Ahora sí. Está bien." · Q4d Gerardo: "Se le veía." · Q4e la agenda de papel al cajón
T.q4 = r2(T.i17 + LEN.i17 + 0.15); T.i1b = r2(T.q4 + 0.3);   // (r1) Q3b ≤ 3 s
T.q4b = r2(T.i1b + LEN.i1 + 0.04); T.b18 = r2(T.q4b + 0.08);
T.q4f = r2(T.b18 + LEN.b18 + 0.08); T.i3b = r2(T.q4f + 0.08);
T.q4g = r2(T.i3b + LEN.i3 + 0.04); T.b19 = r2(T.q4g + 0.08);
T.q4c = r2(T.b19 + LEN.b19 + 0.08); T.cont = r2(T.q4c + 0.2); T.i20 = r2(T.q4c + 0.38);
T.q4d = r2(T.i20 + LEN.i20 + 0.08); T.g21 = r2(T.q4d + 0.12);
// (ronda 1: sin Q4e, el cajón: de "Se le veía." directo al cierre; q4e = c para lo que todavía lo nombra)
// C · Inés a cámara en el consultorio, Coco en la mesa: "Comentá CONTROL…"
T.c = r2(T.g21 + LEN.g21 + 0.2); T.q4e = T.c; T.i22 = r2(T.c + 0.03); T.palabraR = r2(T.c + 0.06);
const DUR = Math.ceil((Math.ceil((T.i22 + LEN.i22 + 0.08) * 30) / 30) * 1e4) / 1e4;   // (r1) cierre ≤ 3,6 s
T.cierre = r2(DUR - 1.9);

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
// cuando Bruno contesta
{
  const id = "s00-rubro", ini = 0, dur = r2(T.b2 + 0.02);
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
      tl.to(q(".caja"), { y: -420, duration: 0.18, ease: "power2.in" }, ${r2(dur - 0.18)});`,
  });
}

// el cartel "Una automatización más tarde…" (time card de dibujito, de marca, hecho de cero; el de contable-papeles, con
// la misma toma del narrador). Va DEBAJO del canvas. No dice "Scalerics".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabra = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabra).join('<span class="esp"></span>')}</span>`;
  const MAS = Number(process.env.MAS ?? 0.9);   // "más tarde…" entra cuando el narrador dice "más" (la toma arranca en P1 + 0,05)
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 640px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 130px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.b { font-size: 112px; margin-top: 12px; }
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
        ${lin("a", ["Una"])}
        ${lin("b", ["automatización"])}
        ${lin("c", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        const t0 = i < nAB ? i * 0.03 : ${MAS} + (i - nAB) * 0.03;
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.08, ease: "power2.in" }, ${r2(dur - 0.4)});   // se va antes del iris`,
  });
}

// C · "Comentá CONTROL" + "y te mando cómo funciona para tu veterinaria", debajo de la cara de Inés
{
  const id = "s05-palabra", ini = r2(T.c + 0.04), dur = r2(DUR - ini + 0.1);   // arranca después del corte a Inés
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 1060px; padding: 10px 10px 16px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 74px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 120px/1.12 "Lexend", sans-serif; letter-spacing: -0.03em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; margin-top: 6px; }
    P .sel b { position: absolute; inset: 8px 0 -6px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 10px; font: 700 44px/1.18 "Lexend", sans-serif; color: ${NAVY}; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>CONTROL</em></span></div><div class="c">y te mando cómo funciona<br>para tu veterinaria</div></div>`,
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
    P .caja { position: absolute; left: 60px; right: 60px; top: 1440px; padding: 12px 22px 16px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 42px/1.22 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; }
    P .b { margin-top: 8px; font: 800 62px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">El control y el seguimiento,</div><div class="a">automáticos</div><div class="b">scalerics.com</div></div>`,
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
const ladrido = (t, f = "ladrido-corgi_fs630648", techo = -40) => s(`sfx/${f}.wav`, t, 0, { techo, pico: -14, dur: 0.4, fin: 0.1, lp: 3000 });
// la birome en el papel (tachar y escribir): un tramo de birome.wav (el mismo de los vete anteriores)
const birome = (t, dur = 0.4, techo = -36, desde = 0.3) => s("sfx/birome.wav", t, 0, { desde, dur, fin: 0.06, fi: 0.03, techo });
// el rascado de la pata (tela/pelo) y las orejas que flamean (Kenney cloth, CC0)
const rascado = (t, dur = 0.7, techo = -38) => s("sfx/k-cloth_1.wav", t, 0, { dur, fin: 0.12, techo, vel: 1.25 });
const orejas = (t, techo = -38) => s("sfx/k-cloth_2.wav", t, 0, { techo, vel: 1.4, hp: 300 });
const cajonAbre = (t, techo = -36) => s("sfx/bsb-cajon-abre.wav", t, 0, { techo, dur: 0.8, fin: 0.15 });
const cajonCierra = (t, techo = -36) => s("sfx/bsb-cajon-cierra.wav", t, 0, { techo, dur: 0.7, fin: 0.15 });
// ---- parte 1 ----
s("bgm/pizzicato.wav", 0, 0, { loop: true, dur: r2(P1 - 0.3), fin: 0.03, techo: -30, duck: [[r2(T.p2e - 0.3), r2(T.i10 + 0.3), 0.75], [r2(T.i13 - 0.5), r2(P1), 0.8]] });
ambiente(0, P1);
// P1 · la regla de tres: pop del título y del chip, los "No vino." con la birome que tacha
pop(0.08, -42);
voz("i1", T.i1, -1);
voz("b2", T.b2, -1);
birome(T.tacha1, 0.4, -35);
voz("i3", T.i3, -1);
voz("b4", T.b4, -1); birome(T.tacha2, 0.35, -37, 0.9);
voz("i5", T.i5, -1);
voz("b6", T.b6, -1); birome(T.tacha3, 0.35, -38, 1.5);
s("sfx/k-cloth_2.wav", T.baja, 0, { techo: -44 });   // Inés baja el otoscopio
whoosh(T.p1g, -48); birome(T.tachaR, 0.45, -37, 2.0); tic(T.rot0, -39, 1); pop(T.rot0, -41); tic(T.rotP, -38, 2); pop(T.rotP, -41); tic(T.rotP + 0.3, -39, 0);
// P2 · la puerta y la campanita, Gerardo entra, apoya a Coco; el rascado, las orejas; nada en la pausa salvo el perro
s("sfx/puerta-abre.wav", T.entra - 0.1, 0, { techo: -40, dur: 0.6, fin: 0.15 }); campanita(T.entra, -37);
s("sfx/k-cloth_1.wav", T.apoya - 0.1, 0, { techo: -42, dur: 0.4, fin: 0.1 });
voz("g7", T.g7, -1);
rascado(T.rasca1, 0.75, -37); orejas(T.rasca1 + 0.72, -39);
voz("i8", T.i8, -1);
voz("g9", T.g9, -1);
orejas(T.rasca2, -38); rascado(T.rasca2 + 0.25, 0.45, -38);
voz("i10", T.i10, -1);
// P4 · el frasco en la mano, "Venís.", la pausa, la birome que escribe y la cruz (más rápida); la música se corta en el stinger
s("sfx/k-plastico.wav", T.pase + 0.6, 0, { techo: -40 });   // (r1) el frasco suena cuando pasa de mano
voz("i11", T.i11, -1);
voz("g12", T.g12, -1);
voz("i13", T.i13, 1);
whoosh(T.p4d, -48); birome(T.escribe, 0.7, -34, 0.2); birome(T.cruz, 0.25, -33, 1.2);
s("sfx/k-cloth_1.wav", T.hombros, 0, { techo: -42, dur: 0.4, fin: 0.1 });
s("sfx/stinger.wav", P1 - 0.55, 0, { techo: -38, dur: 0.6, fin: 0.25 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -44 });
s("voice/narrador.wav", P1 + 0.05, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.05 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.3, fin: 0.3, techo: -38, sinDuck: true });
for (const d of [0.12, 0.38, 0.92, 1.15]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ---- (la música más presente desde Q2)
s("bgm/pizzicato.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(DUR - P2), fi: 0.9, fin: 0.5, techo: -30, duck: [[P2, T.q2, 0.3]] });
ambiente(P2, T.c);
// Q1 · la misma consulta; Bruno toca la tablet; "Enviar"; el celular vibra en el bolsillo; Reservar; Control reservado ✓
s("sfx/k-plastico.wav", T.q1 + 0.15, 0, { techo: -41 });
voz("g12", T.g12b, -1);
voz("b15", T.b15, -1); toque(T.toca, -36); pop(T.enviado, -42);
vibra(T.vibra1, -38, 0.4); noti(T.q1i + 0.05, -40); toque(T.reservar, -36); ding(T.reservado, -36);
// Q2 · la cocina de noche: el cajón, el celular que vibra en la mesada, Bien, la respuesta; el cajón se cierra
cajonAbre(T.cajon, -36); vibra(T.vibra2, -37, 0.45);
whoosh(T.q2i, -48); noti(T.q2i + 0.05, -40); toque(T.bien, -36); pop(T.resp, -40);
voz("g16", T.g16, -1); cajonCierra(T.cierraC, -38);
// Q3 · el panel, Llamar, el tono corto
whoosh(T.q3, -46); for (let i = 0; i < 3; i++) tic(T.q3 + 0.2 + i * 0.12, -42, i); toque(T.llamar, -36);
s("sfx/k-tono.wav", T.llamar + 0.2, 0, { techo: -42, dur: 0.35, fin: 0.1 });
voz("i17", T.i17, -1);
// Q4 · la campanita, "¿Coco?" / "Llegó." / "¿Pancho?" / "Vino el lunes.", el contador, el ladrido contento, "Se le veía."
campanita(T.q4 + 0.02, -38);
voz("i1", T.i1b, -1);
voz("b18", T.b18, -1);
voz("i3", T.i3b, -1);
voz("b19", T.b19, -1);
for (let i = 0; i < 4; i++) tic(T.cont + i * 0.09, -41, i); ding(T.cont + 0.4, -35);
voz("i20", T.i20, -1);
ladrido(T.q4d - 0.12, "ladrido-corgi_fs630648", -42);
voz("g21", T.g21, -1);
// C · Inés a cámara: la tarjeta y la línea chica
whoosh(T.c, -44);
voz("i22", T.i22, -1);
pop(T.palabraR + 0.02, -38);
pop(T.cierre + 0.05, -42);
// la cama +4 dB (nunca por encima del techo)
for (const x of S) { const [f, , , o] = x; if (o.voz || o.libre) continue; if (f.startsWith("bgm/")) o.techo = Math.min(TECHO - 1.2, (o.techo ?? TECHO) + 4); }
// la música: duck debajo de cada voz para que la voz quede ≥ 6 LU arriba
for (const x of S) if (x[0] === "bgm/pizzicato.wav" && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => a >= x[1] - 0.5 && b <= x[1] + x[3].dur + 0.5).map(([a, b]) => [a, b, 0.38])]; }

for (const x of S) if (!Number.isFinite(x[1])) throw new Error(`tiempo inválido: ${x[0]}`);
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
const IRIS_C = "540px 1050px";   // el iris se abre desde Coco en la mesa (Q1)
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
