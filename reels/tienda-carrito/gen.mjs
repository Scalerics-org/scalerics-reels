// Genera todo tienda-paysandu desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, y las envolventes de
//     las voces (bocas)
//   - compositions/*.html: la capa plana de arriba (TIENDAS ONLINE + "Lunes de diciembre, 8:00." del cuadro 0, los chips
//     de P4, Q2 y Q3t, el cartel "Una tienda online más tarde…", "Comentá ENVÍOS" y la línea chica final); las burbujas de diálogo, los
//     rótulos y las notificaciones son 3D pegados a la cámara (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Línea "ANTES QUE TODO" (rubro + dolor + solución + palabra), formato completo de inmobiliaria-visitas: parte 1 (0 a
// P1), el cartel (P1 a P2, HTML debajo del canvas) y la parte 2 (P2 a DUR, la solución funcionando, con el cierre adentro).
// LIMPIO=1 node gen.mjs: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además escribe stems voz / resto.
// SINAUDIO=1: no rehace la mezcla. VER=portada: el plano de la portada.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/voces.md y partes/procesar.sh): mi1 Mica "Pao, ¿y estos quiénes son?" (se reusa en Q3) ·
// pa2 Paola "Ni idea. Llenaron el carrito y se fueron." · g1 Graciela "La freidora para Susana, las copas para Marta… ¿y el
// envío cuánto sale?" (g1c = la cola, Q1) · g2 "¡Hola, mi amor!" (se reusa en Q1) · g3 Graciela (audio) "Pao, ¿cuánto salía
// el envío de la freidora? Es para Navidad." · pa3 "¿Para la del año que viene?" · mi2 "¿Y estos veintidós?" · pa4 "Esos
// vuelven para Carnaval." · nar "Una automatización más tarde." · g4 "¡Justo! Eso iba a preguntar." · pa5 "Graciela,
// Lucía, Rodrigo… Y pagaron." · g5 "¡Pao, llegó! Y es para Navidad." · pa6 "De esta." · mi3 "¿Y los de Carnaval?" · pa7
// "Volvieron hoy." · pa8 "Comentá CARRITO y te mando cómo funciona para tu tienda."
const VOCES = ["mi1", "pa2", "g1", "g1c", "g2", "g3", "pa3", "mi2", "pa4", "g4", "pa5", "g5", "pa6", "mi3", "pa7", "pa8"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = Object.fromEntries(["pa8"].map((k) => [k, JSON.parse(fs.readFileSync(`assets/voice/palabras-${k}.json`, "utf8"))]));
const palabra = (k, i) => r2(PAL[k][i].start ?? PAL[k][i].a);
const T = {};
// ---- parte 1 ----
// P1 · cuadro 0: el depósito lleno de carritos; Mica empuja el de Graciela: "Pao, ¿y estos quiénes son?" / pausa / "Ni idea…"
T.mi1 = 0.12; T.pa2 = r2(T.mi1 + LEN.mi1 + 0.38);
// P1i · la tablet: Carritos abandonados 23 (mientras Paola termina "…y se fueron")
T.p1i = r2(T.pa2 + LEN.pa2 * 0.42);
// P2 · uno de los 23: Graciela arma el carrito · P2i el carrito en el celular (toca la freidora, las copas, el total) · la
// llamada · P2c atiende en altavoz: "¡Hola, mi amor!"
T.p2 = r2(T.pa2 + LEN.pa2 + 0.08); T.g1 = r2(T.p2 + 0.08); T.p2i = r2(T.p2 + 0.7);
T.llamada = r2(T.g1 + LEN.g1 + 0.02); T.toques = [0.2, 1.1, 2.1].map((d) => r2(T.p2i + d)); T.p2c = r2(T.llamada + 0.45); T.g2 = r2(T.p2c + 0.06);
// P2b · el carrito de Graciela en el depósito con el cartelito "Invitado · $ 4.380"
T.p2b = r2(T.g2 + LEN.g2 + 0.03);
// P3 · el 26: "Pao, ¿cuánto salía el envío…? Es para Navidad." · P3i el calendario · pausa · P3c "¿Para la del año que viene?"
T.p3 = r2(T.p2b + 0.68); T.g3 = r2(T.p3 + 0.12); T.p3i = r2(T.g3 + LEN.g3 - 0.6); T.p3c = r2(T.p3i + 1.02); T.pa3 = r2(T.p3c + 0.19);
// P4 · "¿Y estos veintidós?" / pausa / "Esos vuelven para Carnaval." · P4s Mica ya sentada en la trompa del carrito vacío
T.p4 = r2(T.pa3 + LEN.pa3 + 0.42); T.mi2 = r2(T.p4 + 0.08); T.pa4 = r2(T.mi2 + LEN.mi2 + 0.36); T.sube = r2(T.pa4 + LEN.pa4 * 0.55);
const P1 = r2(T.pa4 + LEN.pa4 + 0.3);         // termina la parte 1 (arranca el cartel)
const P2 = r2(P1 + 2.3);                      // cartel de 2,3 s
// ---- parte 2 ----
// Q1i · la tienda pide nombre, WhatsApp y departamento; el mismo "¿Y el envío cuánto sale?"; la llamada · Q1c "¡Hola, mi amor!"
T.q1 = P2; T.g1c = r2(P2 + 0.65); T.llamadaB = r2(T.g1c + LEN.g1c + 0.02); T.q1c = r2(T.llamadaB + 0.42); T.g2b = r2(T.q1c + 0.06);
// Q2 · 22:40: el celular vibra · Q2i el mensaje con el carrito; "¡Justo! Eso iba a preguntar." (se resalta el envío);
// Terminar mi compra; Pagado ✓
T.q2 = r2(T.g2b + LEN.g2 + 0.04); T.q2i = r2(T.q2 + 0.65); T.msg = r2(T.q2i + 0.1); T.g4 = r2(T.msg + 0.95);
T.toca = r2(T.g4 + LEN.g4 + 0.05); T.pagado = r2(T.toca + 0.15);
// Q3 · jueves: el mismo "Pao, ¿y estos quiénes son?" / "Graciela, Lucía, Rodrigo… Y pagaron." · Q3w los 9 carritos se van
// rodando por el pasillo · Q3i la tablet: Recuperados 0 → 9 · Q3m las 9 cajitas de regalo en la mesa
T.q3 = r2(T.pagado + 0.62); T.mi1b = r2(T.q3 + 0.1); T.pa5 = r2(T.mi1b + LEN.mi1 + 0.3); T.vanse = r2(T.pa5 + 0.45);
T.q3i = r2(T.vanse + 2.45); T.cuenta = r2(T.q3i + 0.02); T.q3m = r2(T.q3i + 0.95);
// Q4 · viernes 18: "¡Pao, llegó! Y es para Navidad." · Q4b Paola y el calendario: "De esta."
T.q4 = r2(T.q3m + 0.95); T.g5 = r2(T.q4 + 0.12); T.q4b = r2(T.g5 + LEN.g5 + 0.05); T.pa6 = r2(T.q4b + 0.3);
// Q5 · Mica en la trompa: "¿Y los de Carnaval?" · pausa · Q5i la tablet 9 → 11 de 23: "Volvieron hoy." · Q5p Paola empuja
T.q5 = r2(T.pa6 + LEN.pa6 + 0.35); T.mi3 = r2(T.q5 + 0.12); T.q5i = r2(T.mi3 + LEN.mi3 + 0.1); T.pa7 = r2(T.q5i + 0.32);
T.q5p = r2(T.pa7 + LEN.pa7 + 0.25); T.empuja = r2(T.q5p + 0.05);
// QC · el cierre: Paola a cámara: "Comentá CARRITO y te mando cómo funciona para tu tienda."
T.qc = r2(T.empuja + 0.55); T.pa8 = r2(T.qc + 0.02); T.palabra = r2(T.qc + 0.01);
const DUR = Math.ceil((Math.ceil((T.pa8 + LEN.pa8 + 0.2) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(Math.max(T.pa8 + 0.9, DUR - 2.1));

// ---------- envolventes de las voces a 30 cuadros por segundo (para mover la boca y el led del altavoz) ----------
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

const CHIP = `
    P .chip { position: absolute; left: 44px; padding: 14px 30px 18px; border-radius: 22px; background: ${NAVY}; border: 6px solid ${CR}; font: 900 62px/1 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; box-shadow: 10px 12px 0 rgba(3,6,12,0.55); }`;

// P1 · el rubro: "TIENDAS ONLINE" enorme arriba (navy sobre crema, en el recuadro verde), entero desde el cuadro 0, y el
// chip "Lunes de diciembre, 8:00." debajo; se van cuando entra el inserto de la etiqueta
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p1i + 0.02);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 44px; right: 44px; top: 110px; padding: 26px 6px 28px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; }
    P .tx { font: 900 98px/1.06 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 20px; margin-top: 8px; }
    P .sel b { position: absolute; inset: -14px 0 -6px; background: ${G}; border: 7px solid ${NAVY}; border-radius: 10px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 342px; font-size: 54px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>TIENDAS ONLINE</em></span></div></div>
      <div class="chip">Jueves 17, 9:00.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);
      tl.to(q(".caja"), { y: -460, duration: 0.24, ease: "power2.in" }, ${r2(dur - 0.3)});
      tl.to(q(".chip"), { opacity: 0, duration: 0.18, ease: "power1.in" }, ${r2(dur - 0.3)});   // (r3) fundido (no se desliza cortado)`,
  });
}
// los chips: "Jueves, 17:00." (P4) · "Otro lunes, 8:00." (Q2) · "Lunes, 9:10." (Q3t)
for (const [id, ini, fin, txt] of [["s01-chip", r2(T.p2 + 0.02), r2(T.p2i - 0.02), "Miércoles 16, 21:40."], ["s02-chip", r2(T.p3 + 0.02), r2(T.p3i - 0.02), "26 de diciembre, 11:00."], ["s03-chip", r2(P2 + 0.02), r2(T.g1c - 0.06), "Miércoles 16, 21:40."],
  ["s04-chip", r2(T.q2 + 0.02), r2(T.q2i + 0.36), "22:40."], ["s06-chip", r2(T.q3 + 0.02), r2(T.q3 + 1.5), "Jueves 17, 9:00."], ["s07-chip", r2(T.q4 + 0.02), r2(T.q4 + 1.5), "Viernes 18."]]) {
  const dur = r2(fin - ini);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: 96px; }`,
    html: `      <div class="chip">${txt}</div>`,
    js: `      tl.fromTo(q(".chip"), { scale: 0.6, opacity: 0, transformOrigin: "0% 50%" }, { scale: 1, opacity: 1, duration: 0.2, ease: "back.out(1.6)", immediateRender: true }, 0.02);
      tl.to(q(".chip"), { scale: 0.6, opacity: 0, duration: 0.14, ease: "power2.in" }, ${r2(dur - 0.16)});`,
  });
}

// el cartel "Una automatización más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas.
// No dice "Scalerics".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabra = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabra).join('<span class="esp"></span>')}</span>`;
  const MAS = 1.1;    // "más tarde…" entra cuando el narrador dice "más" (1,2 s)
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 640px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 120px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.b { font-size: 104px; margin-top: 12px; }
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
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.06, ease: "power2.in" }, ${r2(dur - 0.38)});   // se va antes del iris`,
  });
}



// QC · "Comentá ENVÍOS" + "y te mando cómo funciona para tu tienda", debajo de la cara de Paola (y 1080-1500)
{
  const id = "s05-palabra", ini = T.palabra, dur = r2(DUR - T.palabra + 0.1);   // hasta el último cuadro
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 50px; right: 50px; top: 1190px; padding: 14px 10px 20px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 86px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 140px/1.1 "Lexend", sans-serif; letter-spacing: -0.03em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; margin-top: 6px; }
    P .sel b { position: absolute; inset: 8px 0 -6px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 14px; font: 700 46px/1.2 "Lexend", sans-serif; color: ${NAVY}; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>CARRITO</em></span></div><div class="c">y te mando cómo funciona<br>para tu tienda</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 1 }, { scale: 1.06, duration: 0.14, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, ${r2(palabra("pa8", 1) + 0.02)});`,
  });
}
// la línea chica final (arriba de todo, debajo de la tarjeta): qué es y la web
{
  const id = "s09-cierre", ini = T.cierre, dur = r2(DUR - T.cierre + 0.1);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 1610px; padding: 12px 22px 16px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 44px/1.22 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; }
    P .b { margin-top: 8px; font: 800 62px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">El carrito que vuelve solo</div><div class="b">scalerics.com</div></div>`,
    js: `      tl.fromTo(q(".caja"), { y: 420, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power2.out", immediateRender: true }, 0.0);
      tl.fromTo(q(".b"), { scale: 0.8, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.35, ease: "back.out(2)", immediateRender: true }, 0.3);`,
  });
}

// ================= SONIDO: una pista premezclada =================
// [archivo, inicio en el reel, ganancia dB, opciones: { desde, dur, fin (fundido de salida s), fi (fundido de entrada),
//  voz: true (sin techo), loop: true, lp (pasabajos), hp (pasaaltos), vel (cambio de velocidad/tono, asetrate),
//  duck: [[a, b, k]] (baja la cama k en fundidos de 0,4 s), techo, pico }]
// Techo por efecto: cada SFX (y la música y el ambiente) queda como mucho en TECHO LUFS (sonoridad momentánea máxima del
// tramo que suena); las voces van sin techo y se miden después por tramos (voz ≥ 6 LU sobre el resto).
const TECHO = -31;
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(Math.max(0, t)), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, pan = 0) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, pan }); VOZ.push([r2(t - 0.75), r2(t + LEN[f] + 0.95)]); };
const pasos = (a, b, n, techo = -46) => { for (let i = 0; i < n; i++) s(`sfx/paso-${i % 5}.wav`, a + ((b - a) * i) / n, 0, { techo, lp: 2500 }); };
const noti = (t, techo = -36) => { s("sfx/vibra.wav", t - 0.2, 0, { techo: techo - 2, dur: 0.5, fin: 0.1 }); s("sfx/notification.mp3", t - 0.05, 0, { techo, dur: 0.35, fin: 0.12 }); };
const tic = (t, techo = -42, k = 0) => s(["sfx/k-tick-1.wav", "sfx/k-tick-2.wav", "sfx/k-tick-4.wav"][k % 3], t, 0, { techo, hp: 900 });
const ding = (t, techo = -38) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -36) => s("sfx/click-soft.mp3", t, 0, { techo });
const audioEntra = (t) => { s("sfx/whoosh-short.mp3", t - 0.12, 0, { techo: -46 }); s("sfx/k-tick-2.wav", t - 0.04, 0, { techo: -42 }); };   // (r1) sin blip.mp3 (sin origen)
// ---- parte 1 ----
// ambiente: el depósito (zumbido de los tubos, la calle lejana) y el living (la calle más baja); la música
const amb = (a, b2) => { s("sfx/zumbido.wav", a, 0, { loop: true, dur: r2(b2 - a), fi: 0.05, fin: 0.15, techo: -50, lp: 900 }); s("sfx/calle.wav", a, 0, { loop: true, desde: 2, dur: r2(b2 - a), fi: 0.05, fin: 0.15, techo: -52, lp: 1100 }); };
const ambL = (a, b2) => s("sfx/calle.wav", a, 0, { loop: true, desde: 5, dur: r2(b2 - a), fi: 0.1, fin: 0.15, techo: -50, lp: 900 });
amb(0, T.p2); ambL(T.p2, T.p2b); amb(T.p2b, P1 + 0.05);
s("bgm/pizzicato.wav", 0.3, 0, { loop: true, dur: r2(P1 + 0.05 - 0.3), fi: 0.2, fin: 0.3, techo: -33, duck: [[T.p3i - 0.1, T.pa3 + LEN.pa3, 0.8]] });
const ruedas = (t, d = 1.0, techo = -42) => s("sfx/bsb-rueditas.wav", t, 0, { techo, dur: d, fin: 0.2, desde: 0.3 });
// P1 · el carrito que empuja Mica, el título
pop(0.04, -42); s("sfx/campanita.wav", 0.15, 0, { techo: -44, dur: 1.2, fin: 0.4 });
ruedas(0.0, 1.6, -41);
voz("mi1", T.mi1, -1);
voz("pa2", T.pa2, -1);
s("sfx/k-metal-click.wav", T.p1i - 0.25, 0, { techo: -44 });
// P1i · la tablet: los renglones y el rótulo rojo
s("sfx/whoosh-short.mp3", T.p1i - 0.06, 0, { techo: -46 });
for (let i = 0; i < 3; i++) tic(r2(T.p1i + 0.1 + (i + 1) * 0.19), -44, i);
pop(T.p1i + 0.35, -40); s("sfx/glitch-1.mp3", T.p1i + 0.37, 0, { techo: -46, dur: 0.22, fin: 0.08 });
// P2 · el living: Graciela toca los productos; la llamada
s("sfx/whoosh-short.mp3", T.p2 - 0.06, 0, { techo: -46 });
voz("g1", T.g1, -1);
s("sfx/whoosh-short.mp3", T.p2i - 0.05, 0, { techo: -48 });
for (const c of T.toques) toque(c - 0.02, -40);
s("sfx/bsb-ring.wav", T.llamada, 0, { techo: -36, dur: 0.75, fin: 0.15 });
s("sfx/whoosh-short.mp3", T.p2c - 0.05, 0, { techo: -48 }); s("sfx/click-soft.mp3", T.p2c - 0.02, 0, { techo: -42 });
voz("g2", T.g2, -1);
// P2b · el carrito del depósito, el cartelito
s("sfx/whoosh.mp3", T.p2b - 0.12, 0, { techo: -42 }); s("sfx/k-metal-click.wav", T.p2b + 0.05, 0, { techo: -44 }); pop(T.p2b + 0.1, -40);
// P3 · el 26: el audio, el calendario, el silencio antes del remate
s("sfx/whoosh-short.mp3", T.p3 - 0.06, 0, { techo: -46 });
audioEntra(T.g3); voz("g3", T.g3, -1);
s("sfx/whoosh-short.mp3", T.p3i - 0.05, 0, { techo: -48 }); s("sfx/papel.wav", T.p3i + 0.05, 0, { techo: -46, dur: 0.4, fin: 0.1 });
s("sfx/whoosh-short.mp3", T.p3c - 0.05, 0, { techo: -52 });
voz("pa3", T.pa3, -1);
// P4 · Mica y los veintidós; se sube a la trompa
s("sfx/whoosh-short.mp3", T.p4 - 0.06, 0, { techo: -46 });
voz("mi2", T.mi2, -1);
voz("pa4", T.pa4, -1);
s("sfx/k-metal-medio-1.wav", T.sube + 0.35, 0, { techo: -40 }); ruedas(T.sube + 0.3, 0.4, -46);
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -39 });
s("sfx/stinger.wav", P1 + 0.03, 0, { techo: -31, dur: 0.6, fin: 0.25 });
s("voice/narrador.wav", P1 + 0.04, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.04 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.12, 0.4, 1.1, 1.4]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ----
s("bgm/pizzicato-lleno.wav", P2, 0, { loop: true, desde: 5.85, dur: r2(DUR - P2), fi: 0.6, fin: 0.8, techo: -33 });
ambL(P2, T.q3); amb(T.q3, T.q4); ambL(T.q4, T.q4b); amb(T.q4b, DUR);
// Q1 · los campos que se llenan (teclas), el ✓, la llamada
for (let k = 0; k < 6; k++) s("sfx/key-press.mp3", r2(P2 + 0.08 + k * 0.11), 0, { techo: -46 + (k % 2), dur: 0.12 });
ding(P2 + 0.62, -47); pop(P2 + 0.8, -46);
voz("g1c", T.g1c, -1);
s("sfx/bsb-ring.wav", T.llamadaB, 0, { techo: -36, dur: 0.7, fin: 0.15 });
s("sfx/whoosh-short.mp3", T.q1c - 0.05, 0, { techo: -48 }); s("sfx/click-soft.mp3", T.q1c - 0.02, 0, { techo: -42 });
voz("g2", T.g2b, -1);
// Q2 · 22:40: vibra; el mensaje; Terminar mi compra; Pagado ✓
s("sfx/whoosh-short.mp3", T.q2 - 0.06, 0, { techo: -46 });
noti(T.q2 + 0.25, -37);
s("sfx/whoosh-short.mp3", T.q2i - 0.05, 0, { techo: -48 }); pop(T.msg + 0.05, -40); pop(T.msg + 0.35, -42);
voz("g4", T.g4, -1);
toque(T.toca - 0.04, -42); ding(T.pagado + 0.08, -47);
// Q3 · jueves: los carritos que se van (rueditas, whoosh, pop por cada uno), el contador, las cajitas en la mesa
s("sfx/whoosh-short.mp3", T.q3 - 0.06, 0, { techo: -46 });
voz("mi1", T.mi1b, -1);
s("sfx/whoosh-short.mp3", T.vanse - 0.05, 0, { techo: -46 });
for (let k = 0; k < 9; k++) { const a = r2(T.vanse + 0.15 + k * 0.4); if (a > T.q3i - 0.35) break; ruedas(a, Math.min(1.0, r2(T.q3i - a)), -45 - (k % 3)); if (a + 0.5 < T.q3i) s("sfx/k-metal-click.wav", r2(a + 0.5), 0, { techo: -46 - (k % 2) }); }
voz("pa5", T.pa5, -1);
s("sfx/whoosh-short.mp3", T.q3i - 0.05, 0, { techo: -48 });
for (let i = 0; i < 9; i++) tic(r2(T.cuenta + i * 0.1), -46, i); ding(T.cuenta + 0.85, -44);
s("sfx/whoosh-short.mp3", T.q3m - 0.05, 0, { techo: -46 });
for (let i = 0; i < 9; i++) pop(r2(T.q3m + 0.06 + i * 0.08), -47 - (i % 2));
// Q4 · el living: la caja abierta; el audio; Paola y el calendario
s("sfx/whoosh-short.mp3", T.q4 - 0.06, 0, { techo: -50 }); s("sfx/papel.wav", T.q4 + 0.02, 0, { techo: -52, dur: 0.35, fin: 0.1 });
voz("g5", T.g5, -1);
s("sfx/whoosh-short.mp3", T.q4b - 0.05, 0, { techo: -48 });
voz("pa6", T.pa6, -1);
// Q5 · Mica en el carrito; "Volvieron hoy." (9 → 11); Paola empuja
s("sfx/whoosh-short.mp3", T.q5 - 0.06, 0, { techo: -46 });
voz("mi3", T.mi3, -1);
s("sfx/whoosh-short.mp3", T.q5i - 0.05, 0, { techo: -46 }); pop(T.q5i + 0.3, -40); ding(T.q5i + 0.35, -40);
voz("pa7", T.pa7, -1);
s("sfx/whoosh-short.mp3", T.q5p - 0.05, 0, { techo: -46 });
ruedas(T.empuja, 0.8, -40);
// QC · el cierre
s("sfx/whoosh-short.mp3", T.qc - 0.06, 0, { techo: -46 });
voz("pa8", T.pa8, -1);
pop(T.palabra + 0.02, -38); pop(T.pa8 + palabra("pa8", 1) + 0.02, -40);
pop(T.cierre + 0.05, -44);
// la cama +7 dB; en los tramos sin voz (los rótulos, el papel, la pared, el pedido) los SFX +5 dB (nunca sobre el techo)
for (const x of S) { const [f, t0, , o] = x; if (o.voz) continue; if (f.startsWith("bgm/")) { o.techo = Math.min(TECHO, (o.techo ?? TECHO) + 7); continue; }
  o.techo = Math.min(-31, (o.techo ?? TECHO) + 3);   // (r1) SFX de acción +3 dB
  if (en(t0, T.p1i, T.p1i + 1.2) || en(t0, T.q3m - 0.1, T.q4)) o.techo = Math.min(-31, (o.techo ?? TECHO) + 2); }
// la música: duck debajo de cada voz (~0,7) para que la voz quede ≥ 6 LU arriba
for (const x of S) if (x[0].startsWith("bgm/pizzicato") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => b > x[1] && a < x[1] + x[3].dur).map(([a, b]) => [a, b, x[1] >= P2 - 0.1 ? 0.3 : 0.3])]; }
function en(t, a, b) { return t >= a && t < b; }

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
const ganancia = ([f, , db, o]) => { if (o.voz) return db; const L = lufsTramo(f, o); return r2(Math.min(db, Math.min(o.techo ?? TECHO, TECHO) - 6 - L.M, (o.pico ?? PICO) - L.pk)); };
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
    if (o.pan) c += `,pan=stereo|c0=${r2(Math.min(1, 1 - o.pan))}*c0|c1=${r2(Math.min(1, 1 + o.pan))}*c1`;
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
  if (process.env.MEDIR) {
    mezcla(S.filter((x) => x[3].voz), "assets/audio/stem-voz.wav", DUR);
    mezcla(S.filter((x) => !x[3].voz), "assets/audio/stem-resto.wav", DUR);
  }
  // (r1) la ganancia a -14 LUFS va ANTES del limitador (techo -3,4 dBFS); después no se suma nada: sin clipping
  const OBJ = Number(process.env.OBJ ?? -14);
  const medirI = (f) => { const txt = execSync(`ffmpeg -hide_banner -i ${f} -af ebur128=peak=true -f null - 2>&1`).toString(); return { I: Number([...txt.matchAll(/I:\s+(-?[\d.]+) LUFS/g)].at(-1)[1]), TP: Number([...txt.matchAll(/Peak:\s+(-?[\d.]+) dBFS/g)].at(-1)[1]) }; };
  let G = r2(OBJ - medirI("assets/audio/mezcla-cruda.wav").I), fin = null;
  for (let k = 0; k < 3; k++) {
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-cruda.wav", "-af", `volume=${G}dB,alimiter=limit=0.675:attack=2:release=60:level=false,atrim=duration=${DUR}`, "-ar", "48000", "-c:a", "pcm_s16le", "assets/audio/mezcla.wav"]);
    fin = medirI("assets/audio/mezcla.wav"); if (Math.abs(fin.I - OBJ) < 0.2) break; G = r2(G + OBJ - fin.I);
  }
  fs.writeFileSync("assets/audio/ganancia.txt", String(G));
  console.log(`mezcla: ${fin.I} LUFS, pico ${fin.TP} dBTP, ganancia ${G} dB antes del limitador`);
  fs.unlinkSync("assets/audio/mezcla-cruda.wav");
}

// ================= INDEX =================
const LIMPIO = !!process.env.LIMPIO;
const capa = (c) => (LIMPIO ? [] : ESC.filter((e) => e[3] === c));
const host = ([id, a, d], i, z) => `      <div id="el-${id}" class="scene" style="z-index:${z}" data-composition-id="${id}" data-composition-src="compositions/${id}.html" data-start="${a}" data-duration="${d}" data-track-index="${2 + i}" data-track-kind="graphics"></div>`;
const abajo = ESC.filter((e) => e[3] === "abajo").map((e, i) => host(e, 10 + i, 1)).join("\n"); // el cartel va siempre
const arriba = capa("arriba").map((e, i) => host(e, i, 3)).join("\n");
const ROT = r2(P1), IRIS = r2(P2 - 0.3);
const IRIS_C = "540px 1000px";   // el iris se abre desde el centro (el celular de Graciela)
fs.writeFileSync("index.html", `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      @font-face { font-family: "Lexend"; font-weight: 100 900; font-display: block; src: url("assets/fonts/Lexend-var.woff2") format("woff2"); }
      @font-face { font-family: "Caveat"; font-weight: 400 700; font-display: block; src: url("assets/fonts/Caveat-var.woff2") format("woff2"); }
      #precarga { position: absolute; left: -9999px; font: 800 40px "Lexend"; }
      #precarga2 { position: absolute; left: -9999px; font: 700 40px "Caveat"; }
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
      <div id="precarga">Tiendas online</div><div id="precarga2">Invitado $ 4.380</div>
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
      // corte seco al cartel; la parte 2 entra por un iris que se abre desde la caja verde del mostrador
      tl.set("#capa3d", { opacity: 0 }, ${ROT});
      tl.set("#capa3d", { scale: 1, rotation: 0, opacity: 1, clipPath: "circle(0px at ${IRIS_C})" }, ${r2(ROT + 0.27)});
      tl.fromTo("#capa3d", { clipPath: "circle(90px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.3, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 - 0.02)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.qc} (${r2(DUR - T.qc)} s) · parte 2 ${r2(DUR - P2)} s (${Math.round((100 * (DUR - P2)) / DUR)} %)`);
console.log(JSON.stringify(LEN));
if (process.env.DBG) { const tt = Number(process.env.DBG); for (const x of S) { const [f, t0, , o] = x; const d = o.dur ?? 3; if (t0 <= tt + 0.5 && t0 + d >= tt) console.log("DBG", f, t0, d, o.techo, o.voz ? "voz" : ""); } }
