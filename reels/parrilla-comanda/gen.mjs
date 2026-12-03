// Genera todo parrilla-comanda desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, y las envolventes de
//     las voces (bocas)
//   - compositions/*.html: la capa plana de arriba (PARRILLAS del cuadro 0, los chips de día y hora, el cartel "Un agente
//     de IA más tarde…", la tarjeta "Comentá RESERVA" y la línea chica final); las burbujas de diálogo, los rótulos y los
//     insertos de las pantallas son 3D pegados a la cámara (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Esqueleto de reels/dist-quien-debe (la mezcla: bus → ganancia a -14 LUFS → recién ahí el limitador) con el set de
// reels/parrilla-no-vuelve. Parte 1 (0 a P1), el cartel (P1 a P2, HTML debajo del canvas) y la parte 2 (P2 a DUR, la
// solución funcionando, con el cierre adentro).
// LIMPIO=1 node gen.mjs: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además escribe stems voz / resto.
// SINAUDIO=1: no rehace la mezcla. VER="cam:px,py,pz,mx,my,mz,fov": fija la cámara (depuración).
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): s1 Susana "Dos entrañas, jugosas. Y una provoleta." (P1 y Q1) · f1 Fabián
// "¡Ya sale!" (P1 y Q1) · s2 "¿Y lo nuestro?" · f2 "Ya sale." · s3 "¿Y lo nuestro?" (seca) · f3 "Raúl, ¿y la de la nueve?" ·
// r1 Raúl "¿Qué nueve?" · f4 "Ya sale…" · s4 "Ya salimos nosotros." · r2 "Ya salió." · nar "Un sistema de comandas más
// tarde." · r3 "Nueve. Jugosas." · f5 "Queda una. ¿Te la marco?" · s5 "¿Ya?" · f6 "Ya salió." · r4 "Costumbre." · r5
// "Comentá COMANDA y te mando cómo funciona para tu parrilla."
const VOCES = ["s1", "f1", "s2", "f2", "s3", "f3", "r1", "f4", "s4", "r2", "r3", "f5", "s5", "f6", "r4", "r5"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PALN = JSON.parse(fs.readFileSync("assets/voice/palabras-nar.json", "utf8"));
const T = {};
// ---- parte 1 ----
// P1 · cuadro 0, sábado 21:40: la mesa 9; Susana pide, Fabián escribe en la libreta y arranca la hoja: "¡Ya sale!"
T.s1 = 0.11; T.escribe = [r2(T.s1 + 0.2), r2(T.s1 + LEN.s1 - 0.05)]; T.f1 = r2(T.s1 + LEN.s1 + 0.06); T.arranca = r2(T.f1 + 0.08);
// P2 · Fabián lleva la hoja al riel y la engancha · P2b el riel: el papelito se suelta y se mete abajo de la tabla
T.p2 = r2(T.f1 + LEN.f1 + 0.08); T.clip = r2(T.p2 + 0.6);
T.rot15 = r2(T.p2 + 0.1); T.p2b = r2(T.clip + 0.5); T.cae = r2(T.p2b + 0.4); T.bajo = r2(T.cae + 0.9);
// P3 · 22:05, la mesa con la panera vacía: Fabián pasa con los platos · "¿Y lo nuestro?" / "Ya sale." y sigue
T.p3 = r2(T.bajo + 0.65); T.s2 = r2(T.p3 + 0.25); T.f2 = r2(T.s2 + LEN.s2 + 0.1); T.mira = r2(T.f2 + LEN.f2 + 0.05);
// P4 · 22:25: Susana levanta la mano: "¿Y lo nuestro?" · P4b en la parrilla: "Raúl, ¿y la de la nueve?" · P4c "¿Qué
// nueve?" · P4d dos entrañas a la parrilla de apuro
T.p4 = r2(T.mira + 0.2); T.s3 = r2(T.p4 + 0.2);
T.p4b = r2(T.s3 + LEN.s3 + 0.08); T.f3 = r2(T.p4b + 0.2);
T.p4c = r2(T.f3 + LEN.f3 + 0.02); T.r1 = r2(T.p4c + 0.15);
T.tira = r2(T.r1 + LEN.r1 + 0.05); T.p4d = 999;   // (sin el plano de la parrilla: las tira en el primer plano)
// P5 · 22:40: las cuatro paradas con los abrigos; Fabián sin plato: "Ya sale…" · pausa · P5b "Ya salimos nosotros." ·
// P5c se van (campanita) y el rótulo de la mesa que se fue
T.p5 = r2(T.tira + 0.25); T.f4 = r2(T.p5 + 0.35);
T.p5b = r2(T.f4 + LEN.f4 + 0.22); T.s4 = r2(T.p5b + 0.38);
T.p5c = r2(T.s4 + LEN.s4 + 0.1); T.rot6 = r2(T.p5c + 0.05); T.campana = r2(T.p5c + 0.9);
// P6 · Raúl levanta la tabla para servir las entrañas: abajo, la comanda · P6b el papel · P6c "Ya salió." · el rótulo
T.p6 = r2(T.p5c + 1.1); T.levanta = r2(T.p6 + 0.35);
T.p6b = r2(T.p6 + 1.05); T.p6c = r2(T.p6b + 0.55); T.r2 = r2(T.p6c + 0.3); T.rotE = r2(T.r2 + LEN.r2);
const P1 = r2(T.rotE + 1.15);   // termina la parte 1 (arranca el cartel)
const P2 = r2(P1 + Math.max(2.25, LEN.nar + 0.02));
T.mas = r2(PALN[4].start);   // "más" en el audio del cartel
// ---- parte 2 ----
// Q1 · 21:40 otra vez, el encuadre del cuadro 0: el mismo pedido; Q1i el celular de Fabián: toques, "Enviar", "Enviada" ·
// "¡Ya sale!" (el mismo audio)
T.q1 = P2; T.s1b = r2(P2 + 0.3); T.q1i = r2(T.s1b + 0.75);
T.toques = [0.9, 1.25, 1.7, 2.2].map((d) => r2(T.s1b + d)); T.enviar = r2(T.s1b + LEN.s1 + 0.05); T.enviada = r2(T.enviar + 0.25);
T.f1b = r2(T.enviada + 0.1);
// Q2 · la cámara viaja a la pantalla de la parrilla: cae la comanda; "Nueve. Jugosas."; Raúl tira las entrañas
T.q2 = r2(T.f1b + LEN.f1 + 0.15); T.cae9 = r2(T.q2 + 0.7); T.r3 = r2(T.cae9 + 0.4); T.tiraQ = r2(T.r3 + LEN.r3 - 0.1);
// Q3 · la pantalla de cerca: la mesa 12 se pone roja y avisa; "Lista" en la mesa 4 y al celular de Fabián
T.q3 = r2(T.r3 + LEN.r3 + 0.3); T.rotQ3 = r2(T.q3 + 0.15); T.rojo12 = r2(T.q3 + 0.45); T.aviso12 = r2(T.q3 + 0.75); T.lista4 = r2(T.q3 + 1.45); T.aviso4 = r2(T.q3 + 1.7);
// Q4 · la mesa 3: "¿Hay entraña?" (muda); el celular: queda 1 · "Queda una. ¿Te la marco?" · agotada
T.q4 = r2(T.q3 + 2.6); T.hay = r2(T.q4 + 0.15); T.stock = r2(T.q4 + 0.75); T.f5 = r2(T.q4 + 1.0); T.agotada = r2(T.f5 + LEN.f5 + 0.05);
// Q5 · 21:54, la mesa 9: llegan las entrañas y la provoleta · "¿Ya?" / "Ya salió."
T.q5 = r2(T.agotada + 0.6); T.apoya = [r2(T.q5 + 0.25), r2(T.q5 + 0.5)]; T.s5 = r2(T.q5 + 0.8); T.f6 = r2(T.s5 + LEN.s5 + 0.15); T.ent9 = r2(T.f6 + 0.3);
// Q6 · domingo 0:50: el panel de la noche en el celular de Raúl · Raúl levanta la tabla por costumbre: nada · "Costumbre."
T.q6i = r2(T.f6 + LEN.f6 + 0.5); T.panel = r2(T.q6i + 0.05); T.q6 = r2(T.panel + 1.7); T.levanta2 = r2(T.q6 + 0.3); T.q6b = r2(T.levanta2 + 0.25); T.q6c = r2(T.q6b + 0.6); T.r4 = r2(T.q6c + 0.15);   // (r2) Q6b: el mostrador vacío donde estaba la comanda
// C · Raúl a cámara: "Comentá COMANDA…" · la tarjeta entra con la voz
const PAL5 = JSON.parse(fs.readFileSync("assets/voice/palabras-r5.json", "utf8"));
T.c = r2(T.r4 + LEN.r4 + 0.2); T.r5 = r2(T.c + 0.08); T.palabra = r2(T.r5 + PAL5[1].start - 0.02);   // (r1) la tarjeta entra en "comanda" (≤ 3 s)
const DUR = Math.ceil((Math.ceil((T.r5 + LEN.r5 + 0.1) * 30) / 30) * 1e4) / 1e4;   // múltiplo de un cuadro
T.cierre = r2(DUR - 1.35);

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
const CHIP = `
    P .chip { position: absolute; left: 44px; padding: 14px 30px 18px; border-radius: 22px; background: ${NAVY}; border: 6px solid ${CR}; font: 900 62px/1 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; box-shadow: 10px 12px 0 rgba(3,6,12,0.55); white-space: nowrap; }`;

// P1 · el rubro: "PARRILLAS" enorme arriba (navy en el recuadro verde de selección, caja navy con borde crema), entero
// desde el cuadro 0, y el chip "Viernes, 21:00." debajo; se van con el corte a la escalada
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p2);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 70px; right: 70px; top: 70px; padding: 22px 4px 28px; border-radius: 40px; background: ${NAVY}; border: 7px solid ${CR}; box-shadow: 14px 16px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 128px/1.1 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; }
    P .sel b { position: absolute; inset: -8px 0 -6px; background: ${G}; border: 7px solid ${CR}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 312px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>PARRILLAS</em></span></div></div>
      <div class="chip">Sábado, 21:40.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips de día y hora (arriba a la izquierda): la noche avanza
const CHIPS = [
  ["s01-chip", T.p2, T.p3, "Sábado, 21:40."],
  ["s02-chip", T.p3, T.p4, "Sábado, 22:05."],
  ["s03-chip", T.p4, T.p5, "Sábado, 22:25."],
  ["s04-chip", T.p5, P1, "Sábado, 22:40."],
  ["s11-chip", T.q1, T.q2, "Sábado, 21:40."],
  ["s12-chip", T.q5, T.q6i, "Sábado, 21:54."],
  ["s13-chip", T.q6i, T.c, "Domingo, 0:50."],
];
for (const [id, ini0, fin, txt] of CHIPS) {
  const ini = r2(ini0), dur = r2(fin - ini0);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: 70px; }`,
    html: `      <div class="chip">${txt}</div>`,
    js: `      tl.fromTo(q(".chip"), { scaleY: 0.2, transformOrigin: "50% 0%" }, { scaleY: 1, duration: 0.12, ease: "back.out(1.6)", immediateRender: true }, 0);`,
  });
}

// el cartel "Un sistema de comandas más tarde…" (time card de dibujito, de marca, hecho de cero; el de corralon-portland). Va
// DEBAJO del canvas. No dice "Scalerics".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabra = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabra).join('<span class="esp"></span>')}</span>`;
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 700px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 128px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.b { font-size: 118px; }
    P .linea.c { font-size: 134px; margin-top: 26px; }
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
        ${lin("a", ["Un", "sistema"])}
        ${lin("b", ["de", "comandas"])}
        ${lin("c", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        const t0 = i < nAB ? i * 0.03 : ${r2(T.mas + 0.02)} + (i - nAB) * 0.03;   // "más tarde…" entra cuando el narrador dice "más"
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.08, ease: "power2.in" }, ${r2(dur - 0.36)});   // se va antes del iris`,
  });
}

// C · la tarjeta de cierre abajo de la cara de Raúl: "Comentá" / RESERVA (recuadro verde) / "y te mando cómo funciona para
// tu restaurante"; entra en la palabra "RESERVA" y queda hasta el final
{
  const id = "s05-palabra", ini = T.palabra, dur = r2(DUR - T.palabra + 0.05);   // (r2) hasta el último cuadro
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 1060px; padding: 22px 10px 30px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 100%; }
    P .a { font: 800 88px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 150px/1.08 "Lexend", sans-serif; letter-spacing: -0.03em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 30px; margin-top: 6px; }
    P .sel b { position: absolute; inset: 8px 0 -6px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 14px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 18px; font: 700 50px/1.2 "Lexend", sans-serif; color: ${NAVY}; letter-spacing: -0.01em; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>COMANDA</em></span></div><div class="c">y te mando cómo funciona<br>para tu parrilla</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 80 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 1 }, { scale: 1.08, duration: 0.14, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.4);`,
  });
}
// la línea chica final (abajo de la tarjeta, nunca sobre la cara): qué es y la web
{
  const id = "s09-cierre", ini = T.cierre, dur = r2(DUR - T.cierre + 0.05);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 1596px; padding: 20px 26px 26px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 46px/1.2 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; }
    P .b { margin-top: 10px; font: 800 70px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Comandas del celular a la parrilla,</div><div class="a">con reloj y stock</div><div class="b">scalerics.com</div></div>`,
    js: `      tl.fromTo(q(".caja"), { y: 420 }, { y: 0, duration: 0.28, ease: "back.out(1.4)", immediateRender: true }, 0.0);
      tl.fromTo(q(".b"), { scale: 0.8, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.3, ease: "back.out(2)", immediateRender: true }, 0.25);`,
  });
}

// ================= SONIDO: una pista premezclada =================
// [archivo, inicio en el reel, ganancia dB, opciones: { desde, dur, fin (fundido de salida s), fi (fundido de entrada),
//  voz: true (sin techo), loop: true, lp (pasabajos), hp (pasaaltos), vel (cambio de velocidad/tono, asetrate),
//  duck: [[a, b, k]] (baja la cama k en fundidos de 0,4 s), techo, pico }]
// Techo por efecto: cada SFX (y la música y el ambiente) queda como mucho en TECHO LUFS (sonoridad momentánea máxima del
// tramo que suena); las voces van sin techo y se miden después por tramos (voz ≥ 6 LU sobre el resto).
const TECHO = -43.5;
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(t), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.6), r2(t + LEN[f] + 0.4)]); };
const noti = (t, techo = -36) => { s("sfx/vibra.wav", t - 0.2, 0, { techo: techo - 2, dur: 0.5, fin: 0.1 }); s("sfx/notification.mp3", t - 0.05, 0, { techo, dur: 0.35, fin: 0.12 }); };
const vibra = (t, techo = -38) => s("sfx/vibra.wav", t, 0, { techo, dur: 0.45, fin: 0.1 });
const ding = (t, techo = -38) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -36) => s("sfx/click-soft.mp3", t, 0, { techo });
const tic = (t, techo = -42, k = 0) => s(["sfx/k-tick-1.wav", "sfx/k-tick-2.wav", "sfx/k-tick-4.wav"][k % 3], t, 0, { techo, hp: 900 });
const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t, 0, { techo });
const campana = (t, techo = -35) => { s("sfx/campanita.wav", t, 0, { techo, dur: 0.9, fin: 0.3 }); s("sfx/puerta-abre.wav", t - 0.05, 0, { techo: -49, dur: 0.6, fin: 0.2 }); };
const pinza = (t, techo = -38) => s("sfx/k-metal-click.wav", t, 0, { techo });
const tela = (t, techo = -40, k = 1) => s(`sfx/k-cloth_${k}.wav`, t, 0, { techo, dur: 0.35, fin: 0.1 });
const birome = (a, b, techo = -36) => s("sfx/birome.wav", a, 0, { techo, dur: r2(b - a), fin: 0.08 });
const cubiertos = (t, d = 0.6, techo = -36) => s("sfx/cubiertos.wav", t, 0, { techo, dur: d, fin: 0.12 });
const tenedor = (t, techo = -36) => s("sfx/tenedor.wav", t, 0, { techo, dur: 0.45, fin: 0.1 });
const amb = (f, a, b, techo, o = {}) => s(f, a, 0, { loop: true, dur: r2(b - a), fi: o.fi ?? 0.15, fin: o.fin ?? 0.3, techo, ...o });
// ---- parte 1 ----
// el sábado lleno: el murmullo del salón, la carne que chisporrotea y la leña; la cama: el pizzicato, que baja antes de
// cada remate y se corta seco en el stinger
const papel = (t, techo = -38, d = 0.3) => s("sfx/k-page-turn.wav", t, 0, { techo, vel: 1.25, dur: d, fin: 0.08 });
const plato = (t, techo = -37, k = 0) => s(`sfx/k-plato-00${k % 2}.wav`, t, 0, { techo, dur: 0.5, fin: 0.12 });
const paso = (t, k = 0, techo = -44) => s(`sfx/paso-${k % 5}.wav`, t, 0, { techo, dur: 0.3, fin: 0.08 });
const chis = (t, techo = -38, d = 1.2) => s("sfx/chisporroteo.wav", t, 0, { techo, desde: 1, dur: d, fi: 0.03, fin: 0.4 });
amb("sfx/salon.wav", 0, T.p6 + 0.05, -36, { fi: 0.05, fin: 0.25, lp: 5000 });
amb("sfx/salon.wav", T.p6, T.r2 - 0.2, -52, { desde: 6, fi: 0.1, fin: 0.3, lp: 4000 });
amb("sfx/chisporroteo.wav", 0, P1 + 0.05, -41, { fi: 0.05, fin: 0.2 });
amb("sfx/fuego.wav", 0, P1 + 0.05, -45, { fi: 0.05 });
s("bgm/pizzicato.wav", 0, 0, { loop: true, dur: r2(T.s4 - 0.3), fin: 0.25, techo: -36 });
s("bgm/pizzicato.wav", T.p5c + 0.3, 0, { desde: 9, dur: r2(T.r2 - 0.35 - T.p5c - 0.3), fi: 0.2, fin: 0.25, techo: -38 });
// P1 · el pedido, la birome sobre el papel, la hoja que se arranca, "¡Ya sale!"
voz("s1", T.s1, -1);
s("sfx/birome.wav", T.escribe[0], 0, { techo: -40, forzar: true, dur: r2(T.escribe[1] - T.escribe[0]), fin: 0.08 });
voz("f1", T.f1, -1);
papel(T.arranca, -36);
// P2 · los pasos hasta la parrilla, el clic del riel; el papelito que se suelta y cae; la tabla
for (let i = 0; i < 4; i++) paso(T.p2 + 0.1 + i * 0.2, i, -48);
whoosh(T.p2 - 0.03, -49);
pinza(T.clip, -48);
pop(T.rot15, -40);
s("sfx/k-cloth_1.wav", T.cae, 0, { techo: -40, dur: 0.3, fin: 0.1 });
papel(T.cae + 0.55, -41, 0.25);
pop(T.bajo - 0.03, -41);   // (r2) el rótulo de la comanda
s("sfx/madera-tabla.wav", T.bajo - 0.05, 0, { techo: -42, dur: 0.25, fin: 0.08 });
// P3 · el chip, los platos en el brazo, la pregunta, "Ya sale.", los pasos que se van
tic(T.p3 + 0.02, -40);
for (let i = 0; i < 3; i++) paso(T.p3 + 0.1 + i * 0.28, i + 1);
plato(T.p3 + 0.5, -42, 1);
voz("s2", T.s2, -1);
voz("f2", T.f2, -1);
for (let i = 0; i < 3; i++) paso(T.f2 + LEN.f2 + 0.1 + i * 0.26, i + 2);
// P4 · el chip, la mano arriba, el whoosh a la parrilla, "¿y la de la nueve?", "¿Qué nueve?", las entrañas al fuego
tic(T.p4 + 0.02, -40);
tela(T.s3 - 0.15, -42, 2);
voz("s3", T.s3, -1);
whoosh(T.p4b - 0.04, -45);
voz("f3", T.f3, -1);
voz("r1", T.r1, -1);
s("sfx/chisporroteo.wav", T.tira + 0.15, 0, { techo: -39, forzar: true, desde: 1, dur: 1.0, fi: 0.03, fin: 0.4 }); pinza(T.tira - 0.05, -39);
// P5 · el chip, las sillas, los abrigos; "Ya sale…"; la pausa (la música se va); "Ya salimos nosotros."; la campanita
tic(T.p5 + 0.02, -40);
s("sfx/silla.wav", T.p5 + 0.05, 0, { techo: -39, dur: 0.5, fin: 0.12 }); tela(T.p5 + 0.25, -41, 1);
voz("f4", T.f4, -1);
voz("s4", T.s4, -1);
for (let i = 0; i < 4; i++) paso(T.p5c + 0.15 + i * 0.22, i, -45);
pop(T.rot6, -39);
pop(T.p6 + 0.02, -45);   // (r2) el rótulo de las entrañas
campana(T.campana, -48);
// P6 · la tabla que se levanta, el papel; la pausa; "Ya salió."; el rótulo; el stinger
s("sfx/madera-tabla.wav", T.levanta, 0, { techo: -46, dur: 0.35, fin: 0.1 });
papel(T.levanta + 0.25, -41, 0.25);
whoosh(T.p6b - 0.04, -46);
voz("r2", T.r2, -1);
pop(T.rotE, -39);
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -39 });
s("sfx/stinger.wav", P1 + 0.03, 0, { techo: -41, dur: 0.6, fin: 0.25 });
s("voice/narrador.wav", P1 + 0.02, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.02 + LEN.nar + 0.4)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.12, 0.4, T.mas + 0.04, T.mas + 0.3]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ----
s("bgm/pizzicato.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(T.q6i - P2), fi: 0.6, fin: 0.4, techo: -36 });
s("bgm/pizzicato.wav", T.q6i, 0, { desde: 14, dur: r2(DUR - T.q6i), fi: 0.3, fin: 0.6, techo: -39 });
amb("sfx/salon.wav", P2, T.q6i, -38, { desde: 12, fi: 0.15, fin: 0.3, lp: 5000 });
amb("sfx/chisporroteo.wav", P2, T.q6i, -42, { desde: 2 });
amb("sfx/fuego.wav", P2, DUR, -46, { desde: 10 });
amb("sfx/grillos.wav", T.q6i, DUR, -47, { fi: 0.3, lp: 5000, hp: 1500 });
// Q1 · el pedido (el mismo audio), los toques en el celular, "Enviada", "¡Ya sale!"
voz("s1", T.s1b, -1);
whoosh(T.q1i - 0.04, -45);
T.toques.forEach((t) => s("sfx/click-soft.mp3", t, 0, { techo: -39, forzar: true }));
s("sfx/click-soft.mp3", T.enviar, 0, { techo: -39, forzar: true }); s("sfx/cero.mp3", T.enviar + 0.02, 0, { techo: -40, forzar: true });
voz("f1", T.f1b, -1);
// Q2 · el viaje a la pantalla, la comanda que cae (ding), "Nueve. Jugosas.", la carne al fuego
s("sfx/whoosh.mp3", T.q2 - 0.05, 0, { techo: -40 });
s("sfx/ding.mp3", T.cae9, 0, { techo: -37 }); pop(T.cae9 + 0.1, -41);
pop(T.cae9 + 0.35, -42);
voz("r3", T.r3, -1);
s("sfx/chisporroteo.wav", T.tiraQ + 0.15, 0, { techo: -44, forzar: true, desde: 1, dur: 1.1, fi: 0.03, fin: 0.4 }); pinza(T.tiraQ - 0.05, -39);
// Q3 · el push-in, el rótulo, la mesa 12 que se pone roja (aviso), "Lista" (toque) y el aviso verde
whoosh(T.q3 - 0.04, -44); pop(T.rotQ3, -40);
s("sfx/k-dos-tonos.wav", T.rojo12, 0, { techo: -47, dur: 0.5, fin: 0.12 });
noti(T.aviso12, -46);
toque(T.lista4, -44); ding(T.lista4 + 0.05, -46);
noti(T.aviso4, -45);
// Q4 · la mesa 3: pop de la burbuja, el celular, "Queda una…", el toque, agotada
whoosh(T.q4 - 0.04, -45); pop(T.hay, -40); pop(T.stock, -41);
voz("f5", T.f5, -1);
toque(T.agotada, -35); ding(T.agotada + 0.05, -37); pop(T.agotada + 0.2, -41);
// Q5 · el chip, los platos en la mesa, "¿Ya?", "Ya salió.", la tarjetita
tic(T.q5 + 0.02, -40);
T.apoya.forEach((t, i) => plato(t, -46, i));
voz("s5", T.s5, -1);
voz("f6", T.f6, -1);
pop(T.ent9, -46); ding(T.ent9 + 0.05, -47);
// Q6 · el chip, el panel renglón por renglón, la tabla que se levanta, "Costumbre."
tic(T.q6i + 0.02, -47); whoosh(T.q6i - 0.04, -48);
for (let i = 0; i < 5; i++) tic(T.panel + i * 0.22, -47, i);
ding(T.panel + 3 * 0.22 + 0.05, -47);
whoosh(T.q6 - 0.04, -46);
s("sfx/madera-tabla.wav", T.levanta2, 0, { techo: -38, dur: 0.35, fin: 0.1 });
whoosh(T.q6b - 0.04, -48); whoosh(T.q6c - 0.04, -48);
voz("r4", T.r4, -1);
// C · whoosh al primer plano, pop en COMANDA, la línea chica
whoosh(T.c - 0.06, -44);
voz("r5", T.r5, -1);
pop(T.palabra + 0.02, -39);
pop(T.cierre + 0.05, -44);
// en los tramos sin voz (la escalada muda, la demo de la interfaz) los SFX +4 dB (nunca por encima del techo)
for (const x of S) { const [f, t0, , o] = x; if (o.voz || o.loop || f.startsWith("bgm/")) continue;
  if (en(t0, T.p2, T.p3) || en(t0, T.q3, T.q4)) o.techo = Math.min(TECHO, o.techo ?? TECHO); }
// (r2) la cama arriba en la demo sin voz de Q2 (un tramo propio, sin duck)
// la cama +6 dB (con su duck)
for (const x of S) { const [f, , , o] = x; if (o.voz) continue; if (f.startsWith("bgm/")) o.techo = Math.min(-44, o.techo ?? -44); if (/salon|fuego|chisporroteo|grillos/.test(f) && o.loop) o.techo = Math.min(-48, o.techo ?? -48); }
// la música: duck debajo de cada voz (~0,6) para que la voz quede ≥ 6 LU arriba
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => a >= x[1] - 0.5 && b <= x[1] + x[3].dur + 0.5).map(([a, b]) => [a, b, 0.6])]; }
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
// el bus suma +6 dB antes de la ganancia: el techo se cumple DESPUÉS del bus (por eso -6)
const ganancia = ([f, , db, o]) => { if (o.voz) return db; const L = lufsTramo(f, o); return r2(Math.min(db, (o.forzar ? o.techo : Math.min(o.techo ?? TECHO, TECHO)) - 6 - L.M, (o.pico ?? PICO) - L.pk)); };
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
  args.push("-filter_complex", filtros.join(";"), "-map", "[m]", "-ar", "48000", "-c:a", "pcm_f32le", salida);
  execFileSync("ffmpeg", args, { maxBuffer: 1e8 });
}
if (!process.env.SINAUDIO) {
  fs.mkdirSync("assets/audio", { recursive: true });
  mezcla(S, "assets/audio/mezcla-cruda.wav", DUR);
  // el bus: +6 dB y compresor suave; después la ganancia a -14 LUFS y RECIÉN AHÍ el limitador (techo ≈ -3,4 dBFS)
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-cruda.wav", "-af", "volume=6dB,acompressor=threshold=-24dB:ratio=2.5:attack=30:release=400:makeup=1", "-ar", "48000", "-c:a", "pcm_f32le", "assets/audio/mezcla-bus.wav"]);
  if (process.env.MEDIR) {
    mezcla(S.filter((x) => x[3].voz), "assets/audio/stem-voz.wav", DUR);
    mezcla(S.filter((x) => !x[3].voz), "assets/audio/stem-resto.wav", DUR);
  }
  const OBJ = Number(process.env.OBJ ?? -14);
  const medirI = (f) => Number([...execSync(`ffmpeg -hide_banner -i ${f} -af ebur128 -f null - 2>&1`).toString().matchAll(/I:\s+(-?[\d.]+) LUFS/g)].at(-1)[1]);
  let gan = r2(OBJ - medirI("assets/audio/mezcla-bus.wav"));
  let usada = gan;
  for (let k = 0; k < 3; k++) {
    usada = gan;
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-bus.wav", "-af", `volume=${gan}dB,alimiter=limit=0.675:attack=1:release=50:level=false,atrim=duration=${DUR}`, "-ar", "48000", "-c:a", "pcm_s16le", "assets/audio/mezcla.wav"]);
    const I = medirI("assets/audio/mezcla.wav");
    if (Math.abs(OBJ - I) <= 0.2) break;
    gan = r2(gan + (OBJ - I));
  }
  fs.writeFileSync("assets/audio/ganancia.txt", String(usada));   // medir.py le suma los +6 del bus
  fs.unlinkSync("assets/audio/mezcla-bus.wav"); fs.unlinkSync("assets/audio/mezcla-cruda.wav");
}

// ================= INDEX =================
const LIMPIO = !!process.env.LIMPIO;
const capa = (c) => (LIMPIO ? [] : ESC.filter((e) => e[3] === c));
const host = ([id, a, d], i, z) => `      <div id="el-${id}" class="scene" style="z-index:${z}" data-composition-id="${id}" data-composition-src="compositions/${id}.html" data-start="${a}" data-duration="${d}" data-track-index="${2 + i}" data-track-kind="graphics"></div>`;
const abajo = ESC.filter((e) => e[3] === "abajo").map((e, i) => host(e, 20 + i, 1)).join("\n"); // el cartel va siempre
const arriba = capa("arriba").map((e, i) => host(e, i, 3)).join("\n");
const ROT = r2(P1), IRIS = r2(P2 - 0.3);
const IRIS_C = "540px 1100px";   // el iris se abre desde la mesa 9 (Q1)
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
      <div id="precarga">Raúl</div><div id="precarga2">Mesa 9</div>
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
      // corte seco al cartel; la parte 2 entra por un iris que se abre desde el celular del local
      tl.set("#capa3d", { opacity: 0 }, ${ROT});
      tl.set("#capa3d", { scale: 1, rotation: 0, opacity: 1, clipPath: "circle(0px at ${IRIS_C})" }, ${r2(ROT + 0.27)});
      tl.fromTo("#capa3d", { clipPath: "circle(90px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.3, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 + 0.01)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.c} · parte 2 ${r2(DUR - P2)} s (${Math.round(((DUR - P2) / DUR) * 100)} %)`);
console.log(JSON.stringify(LEN));
