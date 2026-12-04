// Genera todo corralon-cuenta desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, las envolventes de las voces
//     (bocas) y CORTE (dónde arranca la segunda mitad de cada línea en dos tiempos)
//   - compositions/*.html: la capa plana de arriba (CORRALONES del cuadro 0, los chips de fecha, el cartel "Una cuenta
//     clara más tarde…", "Comentá CUENTA" y la línea chica final); las burbujas y los rótulos son 3D pegados a la cámara
//     (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Esqueleto de reels/corralon-presupuesto (la mezcla: bus → ganancia a -14 LUFS → recién ahí el limitador).
// LIMPIO=1: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además stems voz / resto. SINAUDIO=1: no rehace
// la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija · VER=portada: la cámara del fondo de la portada.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): m1 Mónica "Gustavo, ¿quién es Pepe?" · g2 Gustavo "Tu peón." · m3 "Yo no
// tengo ningún Pepe." · g4 "Firmó acá." · m5 "Eso es un resorte." · g6 "Te lo descuento." · p7 Pepe "Buenas. Cuarenta
// portland, a cuenta de lo de Mónica." (P5 y Q1) · m8 "¿Y vos quién sos?" · p9 "Pepe." (P5 y Q1) · g10 "Firmá acá." (P6 y
// Q1) · nar "Una cuenta clara más tarde." · g12 "¿Nombre?" · m13 "¡Ah! Ese es Pepe." · t14 Tito "Doce hierros del ocho. A
// cuenta de lo de Mónica." · g15 "No figurás." · t16 "Bueno. Pago yo." · g17 "¿Algo para descontar?" · m18 "Nada. Ya
// conozco a Pepe." · g19 "Comentá CUENTA y te mando cómo funciona para tu corralón."
const VOCES = ["m1", "g2", "m3", "g4", "m5", "g6", "p7", "m8", "p9", "g10", "g12", "m13", "t14", "g15", "t16", "g17", "m18", "g19"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = { g19: JSON.parse(fs.readFileSync("assets/voice/palabras-g19.json", "utf8")) };
const T = {};
const ALIAS = { p7b: "p7", p9b: "p9", g10b: "g10" };
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
// dónde arranca la segunda mitad de las líneas en dos tiempos (silencedetect -38 dB sobre assets/voice, ver NOTAS)
const CORTE = { m1: 0.8, p7: 0.75, m13: 0.98, t14: 1.4, t16: 0.78, m18: 0.6 };
// ---- parte 1 · fin de mes, 18:00, el mostrador de tarde ----
// P1 · cuadro 0: Mónica con el dedo en el cuaderno de retiros: "Gustavo, ¿quién es Pepe?" · P1g Gustavo: "Tu peón." · P1m
// Mónica: "Yo no tengo ningún Pepe."
T.m1 = 0.12;
T.p1g = r2(fin("m1") + 0.02); T.g2 = r2(fin("m1") + 0.1);
T.p1m = r2(fin("g2") + 0.08); T.m3 = r2(T.p1m + 0.06);
// P2 · el montaje sin voz: cenital del cuaderno, el dedo baja renglón por renglón y cada uno se encierra en rojo
T.p2 = r2(fin("m3") + 0.1);
T.circ = [0.15, 0.39, 0.63, 0.87].map((d) => r2(T.p2 + d)); T.rotR = r2(T.p2 + 1.08);   // (r3) cada 0,24 s: el montaje 0,25 s más corto (el aire va al remate del final)
// P3 · plano medio: "Firmó acá." · P3i inserto de la firma: "Eso es un resorte." · P3p la pausa (los dos mirando, el camión)
T.p3 = r2(T.p2 + 1.65); T.g4 = r2(T.p3 + 0.2);   // (r3) -0,25 / -0,1
T.p3i = r2(fin("g4") + 0.1); T.m5 = r2(T.p3i + 0.3);
T.p3p = r2(fin("m5") + 0.1);
// P4 · el remate: "Te lo descuento." y tacha el total; rótulo "Descontado"; Mónica cierra la carpeta
T.p4 = r2(T.p3p + 0.5); T.g6 = r2(T.p4 + 0.15);   // (r1) g6 sin el aire: la pausa muda queda en ~0,9 s
T.tacha = r2(fin("g6") + 0.08); T.rotD = r2(T.tacha + 0.32); T.carpeta = r2(T.rotD + 0.1);
// P5 · el remate del remate: Mónica va hacia el portón, entra Pepe con la carretilla vacía
T.p5 = r2(T.rotD + 0.6); T.p7 = r2(T.p5 + 0.35); T.m8 = r2(fin("p7") + 0.3); T.p9 = r2(fin("m8") + 0.12);   // (r1) Pepe ya en cuadro; Mónica se frena antes de hablar
// P6 · Gustavo, por reflejo, le alcanza el cuaderno: "Firmá acá." · P6i Pepe firma: el mismo resorte
T.p6 = r2(fin("p9") + 0.5); T.g10 = r2(T.p6 + 0.22);   // el "…" de Mónica se queda 0,45 s
T.p6i = r2(fin("g10") + 0.08); T.firma2 = r2(T.p6i + 0.12);
const P1 = r2(T.p6i + 1.0);
const P2 = r2(P1 + Math.max(2.0, LEN.nar + 0.12));
// ---- parte 2 ----
// Q1 · día 12, 7:30: el mismo encuadre de P5; Pepe entra con la carretilla vacía (el mismo audio) · Q1g "¿Nombre?" / "Pepe."
// · Q1t la tablet: la lista de autorizados de la obra → "Firmá acá." (el mismo audio): la firma (el mismo resorte), la
// foto, "Retiro registrado ✓"
T.q1 = P2; T.p7b = r2(P2 + 0.2);
T.q1g = r2(fin("p7b") + 0.04); T.g12 = r2(T.q1g + 0.1); T.p9b = r2(fin("g12") + 0.1);
T.q1t = r2(fin("p9b") + 0.1); T.busca = r2(T.q1t + 0.12); T.encontrado = r2(T.q1t + 0.5); T.rotQ1 = r2(T.q1t + 0.3);
T.g10b = r2(T.q1t + 0.92); T.q1f = r2(T.g10b - 0.06); T.firmaT = r2(T.g10b + 0.25); T.foto = r2(T.g10b + 1.05);
T.registrado = r2(T.foto + 0.42); T.rotQ1b = r2(T.registrado + 0.05);
// Q2 · la obra de Mónica: el aviso en su celular (con la foto) · Q2m Pepe llega con la carretilla cargada: "¡Ah! Ese es
// Pepe." y toca OK (el celular en la mano: "Confirmado ✓")
T.q2 = r2(T.registrado + 0.4); T.llega = r2(T.q2 + 0.1); T.rotQ2 = r2(T.q2 + 0.35);
T.q2m = r2(T.q2 + 0.9); T.m13 = r2(T.q2m + 0.15); T.ok = r2(fin("m13") + 0.02);
// (r1) Q2ok · inserto del celular en su mano: toca OK → "Confirmado ✓"
T.q2ok = r2(fin("m13") - 0.05);
// Q3 · día 18, 16:10: Tito "Doce hierros del ocho. A cuenta de lo de Mónica." · Q3t la tablet: no está en la lista; "No
// figurás." y pide autorización · Q3c el celular de Mónica: "No lo reconozco" · Q3b Tito: "Bueno. Pago yo."
T.q3 = r2(T.q2ok + 0.62); T.t14 = r2(T.q3 + 0.12);
T.q3t = r2(fin("t14") + 0.05); T.g15 = r2(T.q3t + 0.2); T.pide = r2(fin("g15") + 0.05);
T.q3c = r2(T.pide + 0.15); T.rotQ3 = r2(T.q3c + 0.2); T.noRec = r2(T.q3c + 0.6); T.noAut = r2(T.noRec + 0.1);
T.q3b = r2(T.q3c + 0.95); T.t16 = r2(T.q3b + 0.12); T.billetera = r2(T.t16 + CORTE.t16 - 0.1);
// Q4 · fin de mes, 18:00: el encuadre del cuadro 0: "¿Algo para descontar?" · Q4c el estado de cuenta en el celular,
// "Pagar" → "Pagado ✓" · Q4m "Nada. Ya conozco a Pepe." y Pepe saluda desde el portón
T.q4 = r2(fin("t16") + 0.22); T.g17 = r2(T.q4 + 0.25);
T.q4c = r2(fin("g17") + 0.06); T.rotQ4 = r2(T.q4c + 0.3); T.pagar = r2(T.q4c + 0.6); T.pagado = r2(T.pagar + 0.1);
T.q4m = r2(T.q4c + 1.0); T.m18 = r2(T.q4m + 0.1); T.para = r2(T.q4m + 0.35); T.saludo = r2(T.q4m + 0.85);   // (r3) Pepe frena, suelta la carretilla y recién después gira y saluda
// C · Gustavo a cámara atrás del mostrador: "Comentá CUENTA…"
T.c = r2(fin("m18") + 0.41); T.g19 = r2(T.c + 0.04);   // (r3) +0,35 s de aire después de "Ya conozco a Pepe."
const iCom = PAL.g19.findIndex((w) => /CUENTA/i.test(w.text ?? w.word ?? ""));
T.palabra = r2(T.g19 + Math.max(0.2, (PAL.g19[iCom >= 0 ? iCom : 1].start ?? 0.2) + 0.02));
const DUR = Math.ceil((Math.ceil((T.g19 + LEN.g19) * 30) / 30) * 1e4) / 1e4;   // (r2) g19 trae 0,06 s de cola; cierre ≤ 3,0 s
T.cierre = r2(Math.max(T.palabra + 0.6, DUR - 2.05));   // (r3) la línea final ≥ 2 s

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
fs.writeFileSync("assets/tiempos3d.js", `// lo genera gen.mjs\nexport const DUR = ${DUR};\nexport const P1 = ${P1};\nexport const P2 = ${P2};\nexport const T = ${JSON.stringify(T)};\nexport const LEN = ${JSON.stringify(LEN)};\nexport const CORTE = ${JSON.stringify(CORTE)};\nexport const ENV = ${JSON.stringify(ENV)};\nexport const LIMPIO = ${!!process.env.LIMPIO}; // sin burbujas ni rótulos (fondo de la portada)\nexport const VER = ${JSON.stringify(process.env.VER || "")};\n`);

// ================= CAPA PLANA (HTML) =================
const NAVY = "#0b1220", CR = "#efeee5", G = "#5ce611", RED = "#c7655b";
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
    P .chip { position: absolute; left: 44px; padding: 14px 30px 18px; border-radius: 22px; background: ${NAVY}; border: 6px solid ${CR}; font: 900 62px/1 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; box-shadow: 10px 12px 0 rgba(3,6,12,0.55); white-space: nowrap; }
    P .chip.rojo { color: ${RED}; border-color: ${RED}; }
    P .chip.verde { color: ${G}; border-color: ${G}; }`;

// P1 · el rubro: "CORRALONES" enorme arriba (navy en el recuadro verde de selección, caja navy con borde crema), entero
// desde el cuadro 0, y el chip "Fin de mes, 18:00." debajo; se van con el corte a Gustavo
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p1g);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 34px; right: 34px; top: 70px; padding: 16px 0 24px; border-radius: 40px; background: ${NAVY}; border: 7px solid ${CR}; box-shadow: 14px 16px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 138px/1.1 "Lexend", sans-serif; letter-spacing: -0.045em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; }
    P .sel b { position: absolute; inset: -6px 0 -4px; background: ${G}; border: 7px solid ${CR}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 284px; font-size: 70px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>CORRALONES</em></span></div></div>
      <div class="chip">Fin de mes, 18:00.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips de fecha (arriba a la izquierda)
const CHIPS = [
  ["s01-chip", r2(T.q1 + 0.02), T.q1g, "Día 12, 7:30.", "verde"],
  ["s02-chip", T.q3, T.q3t, "Día 18, 16:10.", "verde"],
  ["s03-chip", T.q4, T.q4c, "Fin de mes, 18:00.", "verde"],
];
for (const [id, ini0, fin0, txt, cls] of CHIPS) {
  const ini = r2(ini0), dur = r2(fin0 - ini0);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: 96px; }`,
    html: `      <div class="chip ${cls}">${txt}</div>`,
    js: `      tl.fromTo(q(".chip"), { scale: 0.9, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.14, ease: "back.out(1.6)", immediateRender: true }, 0);`,
  });
}

// el cartel "Una cuenta clara más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas. No dice
// "Scalerics".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabraL = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabraL).join('<span class="esp"></span>')}</span>`;
  const MAS = Number(process.env.MAS ?? 1.08);   // "más tarde…" entra cuando el narrador dice "más"
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 620px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 128px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; }
    P .linea + .linea { margin-top: 14px; }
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
          <circle class="bu" cx="240" cy="1560" r="34" fill="none" stroke="${CR}" stroke-width="10"/>
          <circle class="bu" cx="1270" cy="1600" r="26" fill="none" stroke="${CR}" stroke-width="9"/>
          <circle class="bu" cx="330" cy="1680" r="18" fill="none" stroke="${NAVY}" stroke-width="8"/>
          <circle class="bu" cx="1290" cy="1440" r="40" fill="none" stroke="${NAVY}" stroke-width="10"/>
          <circle class="bu" cx="500" cy="1990" r="22" fill="none" stroke="${CR}" stroke-width="8"/>
          <circle class="bu" cx="560" cy="460" r="30" fill="none" stroke="${CR}" stroke-width="9"/>
        </g>
      </svg>
      <div class="texto" data-layout-allow-overlap data-layout-allow-overflow>
        ${lin("a", ["Una", "cuenta"])}
        ${lin("b", ["clara"])}
        ${lin("c", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const nA = qa(".linea.a .l").length, nB = qa(".linea.b .l").length;
      qa(".l").forEach((l, i) => {
        const t0 = i < nA ? i * 0.03 : i < nA + nB ? 0.66 + (i - nA) * 0.03 : ${MAS} + (i - nA - nB) * 0.03;
        tl.fromTo(l, { scale: 0.35, opacity: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, opacity: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.08, ease: "power2.in" }, ${r2(dur - 0.5)});   // se va con el barrido (sin cuadros verdes vacíos)`,
  });
}

// C · "Comentá CUENTA" + "y te mando cómo funciona para tu corralón", debajo de la cara de Gustavo
{
  const id = "s10-palabra", ini = T.palabra, dur = Math.ceil((DUR - T.palabra) * 100) / 100;   // hasta el último cuadro
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 50px; right: 50px; top: 1010px; padding: 12px 10px 20px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 80px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 108px/1.12 "Lexend", sans-serif; letter-spacing: -0.04em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 20px; margin-top: 4px; }
    P .sel b { position: absolute; inset: 6px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 8px; font: 700 48px/1.2 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>CUENTA</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu corralón</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 1 }, { scale: 1.06, duration: 0.14, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.32);`,
  });
}
// la línea chica final: qué es y la web
{
  const id = "s11-cierre", ini = T.cierre, dur = Math.ceil((DUR - T.cierre) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 100px; right: 100px; top: 1450px; padding: 10px 18px 14px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 44px/1.2 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.015em; white-space: nowrap; }
    P .b { margin-top: 6px; font: 800 56px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Cuenta corriente con autorizados</div><div class="a">y aviso de cada retiro</div><div class="b">scalerics.com</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.2, ease: "back.out(1.6)", immediateRender: true }, 0.0);
      tl.fromTo(q(".b"), { scale: 0.8, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.35, ease: "back.out(2)", immediateRender: true }, 0.3);`,
  });
}

// ================= SONIDO: una pista premezclada =================
// [archivo, inicio en el reel, ganancia dB, opciones: { desde, dur, fin (fundido de salida s), fi (fundido de entrada),
//  voz: true (sin techo), loop: true, lp (pasabajos), hp (pasaaltos), vel (cambio de velocidad/tono, asetrate),
//  duck: [[a, b, k]] (baja la cama k en fundidos de 0,4 s), techo, pico }]
// Techo por efecto ANTES de la ganancia final (~+7 dB): en el final, ningún efecto ni la cama pasan -31 LUFS.
const TECHO = -38;
const esCama = (f) => f.startsWith("bgm/") || /calle/.test(f);
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(t), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.3), r2(t + LEN[f] + 0.4)]); };
const noti = (t, techo = -38) => { s("sfx/vibra.wav", t - 0.2, 0, { techo: techo - 2, dur: 0.5, fin: 0.1 }); s("sfx/notification.mp3", t - 0.05, 0, { techo, dur: 0.35, fin: 0.12 }); };
const ding = (t, techo = -39) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -38) => s("sfx/click-soft.mp3", t, 0, { techo });
const tic = (t, techo = -41) => s("sfx/k-tick-1.wav", t, 0, { techo });
const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t, 0, { techo });
const tecla = (t, techo = -43) => s("sfx/key-press.mp3", t, 0, { desde: 0.1, techo, dur: 0.15, fin: 0.05 });
const pasos = (a, b, techo = -44, cada = 0.3) => { for (let t = a, i = 0; t < b; t += cada, i++) s(`sfx/paso-${i % 5}.wav`, t, 0, { techo }); };
const papel = (t, techo = -40, dur = 0.6) => s("sfx/papel.wav", t, 0, { desde: 0.38, techo, dur, fin: 0.12 });   // (r2) el archivo tiene 0,4 s mudos al principio
const calle = (a, b, techo = -44) => s("sfx/calle-tramo.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.1, fin: 0.12, techo, lp: 2400 });
const birome = (t, dur = 0.5, techo = -42) => s("sfx/birome.wav", t, 0, { techo, dur, fin: 0.08 });
const carretilla = (a, b, techo = -44) => s("sfx/bsb-carretilla.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.08, fin: 0.15, techo, lp: 3200 });   // rueda de carretilla (BigSoundBank #2516, CC0)
const bolsa = (t, k = 0, techo = -42) => s(["sfx/k-bolsa-0.wav", "sfx/k-bolsa-2.wav", "sfx/k-bolsa-m.wav"][k % 3], t, 0, { techo });
// ---- parte 1 ----
// P1-P4 · el galpón a fin de mes: los tubos, la calle de tarde por el portón, la música; el dedo en la hoja
s("sfx/zumbido.wav", 0, 0, { loop: true, dur: r2(P1 + 0.02), fi: 0.05, fin: 0.1, techo: -47, lp: 700 });
calle(0, r2(P1 + 0.03), -47);
s("bgm/pizzicato-lleno.wav", 0, 0, { dur: r2(T.p3p + 0.02), fin: 0.05, techo: -38, duck: [[T.m5 - 0.4, T.p3p + 0.3, -0.8]] });   // la música se corta seca en la pausa; (r1) bajo "Eso es un resorte." sube ~7 dB para que el corte se oiga
s("sfx/k-page-turn.wav", 0.05, 0, { techo: -44, dur: 0.5, fin: 0.12 });
voz("m1", T.m1, -1);
whoosh(T.p1g - 0.05, -48);
voz("g2", T.g2, -1);
whoosh(T.p1m - 0.05, -48);
voz("m3", T.m3, -1);
// P2 · el montaje: whoosh cenital, un tic + el trazo rojo por renglón, el pop del rótulo
whoosh(T.p2 - 0.05, -45); papel(T.p2 + 0.02, -44, 0.5);
for (const t of T.circ) { tic(t, -42); birome(t + 0.03, 0.32, -44); }
pop(T.rotR, -40);
// P3 · el dedo en la firma (golpecito en la mesada), el inserto, la pausa con el camión que pasa por la calle
whoosh(T.p3 - 0.05, -48);
s("sfx/madera-golpe.wav", T.g4 + 0.12, 0, { techo: -46, dur: 0.25, fin: 0.06 });
voz("g4", T.g4, -1);
whoosh(T.p3i - 0.04, -47);
voz("m5", T.m5, -1);
s("sfx/bsb-camion.wav", T.p3p - 0.1, 0, { techo: -41, dur: r2(T.p4 - T.p3p + 0.8), fi: 0.25, fin: 0.5, lp: 900 });
// P4 · "Te lo descuento." · el tachón con el lápiz, el pop del rótulo, la carpeta que se cierra
s("sfx/k-tono.wav", T.g6 - 0.12, 0, { techo: -47, dur: 0.6, fin: 0.3, lp: 600 });
voz("g6", T.g6, -1);
s("sfx/tiza.wav", T.tacha, 0, { techo: -42, dur: 0.38, fin: 0.08, lp: 3000 });
pop(T.rotD, -40);
s("sfx/madera-tabla.wav", T.carpeta + 0.22, 0, { techo: -42, dur: 0.3, fin: 0.08 });
// P5 · Mónica camina al portón, la carretilla vacía de Pepe entra; "¿Y vos quién sos?" / "Pepe."
s("bgm/pizzicato.wav", T.p5, 0, { desde: 2.0, dur: r2(P1 - T.p5 + 0.02), fi: 0.15, fin: 0.12, techo: -40 });
whoosh(T.p5 - 0.05, -48);
pasos(T.p5 + 0.05, T.p7 + 2.2, -46, 0.32);   // (r3) hasta que Pepe frena
carretilla(T.p5 - 0.2, T.p7 + 2.3, -46);
voz("p7", T.p7, -1);
s("sfx/paso-3.wav", r2(fin("p7") + 0.05), 0, { techo: -44 });   // (r2) la frenada de Mónica
voz("m8", T.m8, -1);
voz("p9", T.p9, -1);
pop(T.p9 + LEN.p9 + 0.01, -46);   // (r3) el "…" mudo de Mónica
// P6 · el cuaderno se desliza por la mesada; "Firmá acá."; el inserto: la birome (el mismo resorte); stinger al cartel
s("sfx/k-cloth_2.wav", T.p6 + 0.05, 0, { techo: -45, dur: 0.4, fin: 0.1 });
voz("g10", T.g10, -1);
whoosh(T.p6i - 0.04, -46); birome(T.firma2, 0.85, -44);
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -42 });
s("sfx/stinger.wav", P1 + 0.03, 0, { techo: -38, dur: 0.6, fin: 0.25 });
s("voice/narrador.wav", P1 + 0.04, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.2), r2(P1 + 0.04 + LEN.nar + 0.3)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -42, sinDuck: true, sinHueco: true });
for (const d of [0.02, 0.66, Number(process.env.MAS ?? 1.08)]) pop(P1 + d + 0.02, -44);   // un pop por renglón que entra ("Una cuenta", "clara", "más tarde…")
s("sfx/whoosh.mp3", P2 - 0.3, 0, { techo: -44 });
// ---- parte 2 ----
// (el archivo dura 12,68 s: segunda vuelta con fundido cruzado para que la parte 2 no quede sin música)
{ const LL = r2(durWav("assets/bgm/pizzicato-lleno.wav") - 1.0), t2 = r2(P2 + LL - 0.35);
  s("bgm/pizzicato-lleno.wav", P2, 0, { desde: 1.0, dur: LL, fi: 0.4, fin: 0.35, techo: -38 });
  s("bgm/pizzicato-lleno.wav", t2, 0, { desde: 1.0, dur: r2(DUR - t2), fi: 0.35, fin: 0.5, techo: -38 }); }
// Q1 · de mañana: pájaros y la calle por el portón; la carretilla vacía de Pepe; "¿Nombre?" / "Pepe."; la tablet
s("sfx/pajaro.wav", P2 + 0.1, 0, { techo: -46, dur: 2.5, fin: 0.6 });
calle(P2, T.q2, -48);
s("sfx/zumbido.wav", P2, 0, { loop: true, dur: r2(T.q2 - P2), fi: 0.1, fin: 0.2, techo: -48, lp: 700 });
pasos(P2 + 0.05, T.p7b + 2.8, -46, 0.32);   // (r3) hasta que Pepe frena
carretilla(P2 + 0.05, T.p7b + 2.85, -43);
voz("p7", T.p7b, -1);
whoosh(T.q1g - 0.05, -48);
voz("g12", T.g12, -1);
voz("p9", T.p9b, -1);
whoosh(T.q1t - 0.04, -48); toque(T.q1t + 0.08, -42);
for (let k = 0; k < 4; k++) tecla(T.busca + k * 0.08, -44);
ding(T.encontrado, -42); pop(T.rotQ1, -43);
toque(T.q1f + 0.05, -42);
voz("g10", T.g10b, -1);
s("sfx/birome.wav", T.firmaT, 0, { techo: -46, dur: 0.7, fin: 0.1, hp: 900 });   // el dedo sobre el vidrio (más agudo)
s("sfx/bsb-foto.wav", T.foto - 0.02, 0, { techo: -39 });   // el obturador (BigSoundBank #2394, CC0)
toque(T.registrado - 0.08, -42); ding(T.registrado + 0.02, -40); pop(T.rotQ1b, -43);
// Q2 · la obra de Mónica: la calle, la notificación, el rótulo; la carretilla cargada de Pepe; OK → ding
calle(T.q2, T.q3, -46);
noti(T.llega, -40); pop(T.rotQ2, -43);
whoosh(T.q2m - 0.05, -48);
carretilla(T.q2m, T.m13 + 0.6, -45);
voz("m13", T.m13, -1);
whoosh(T.q2ok - 0.04, -48); toque(T.ok, -42); ding(T.ok + 0.1, -41);
// Q3 · el mostrador de tarde: los codos de Tito, la tablet, el celular de Mónica, la billetera
s("sfx/zumbido.wav", T.q3, 0, { loop: true, dur: r2(DUR - T.q3), fi: 0.1, fin: 0.2, techo: -48, lp: 700 });
calle(T.q3, DUR, -48);
s("sfx/madera-golpe.wav", T.q3 + 0.04, 0, { techo: -44, dur: 0.3, fin: 0.08 });
voz("t14", T.t14, -1);
whoosh(T.q3t - 0.04, -48);
voz("g15", T.g15, -1);
toque(T.pide, -41); s("sfx/whoosh.mp3", T.pide + 0.06, 0, { techo: -45, vel: 1.5, dur: 0.4, fin: 0.1 });
noti(T.q3c + 0.05, -40); pop(T.rotQ3, -43);
toque(T.noRec, -41); s("sfx/k-tick-2.wav", T.noAut, 0, { techo: -45 });   // (r3) -3: pegado al arranque de "Bueno. Pago yo."
whoosh(T.q3b - 0.05, -48);
voz("t16", T.t16, -1);
s("sfx/k-cloth_2.wav", T.billetera, 0, { techo: -44, dur: 0.4, fin: 0.1 });   // la billetera sale del bolsillo
// Q4 · fin de mes otra vez: "¿Algo para descontar?"; el estado de cuenta; Pagar → ding; Pepe pasa con la carretilla
whoosh(T.q4 - 0.05, -46); pop(T.q4 + 0.02, -44);   // (r1) el corte a fin de mes
voz("g17", T.g17, -1);
whoosh(T.q4c - 0.04, -48); pop(T.rotQ4, -43);
for (let k = 0; k < 4; k++) tic(T.q4c + 0.15 + k * 0.1, -46);
toque(T.pagar, -41); ding(T.pagado, -39);
whoosh(T.q4m - 0.05, -48);
voz("m18", T.m18, -1);
carretilla(T.q4m, T.para + 0.05, -47); s("sfx/madera-golpe.wav", T.para + 0.03, 0, { techo: -46, dur: 0.25, fin: 0.06 });   // (r3) frena: la carretilla se apoya
// C · Gustavo a cámara: pop en CUENTA, la línea chica
whoosh(T.c - 0.06, -47);
voz("g19", T.g19, -1, { fin: 0.1 });
pop(T.palabra + 0.02, -40);
pop(T.cierre + 0.05, -44);
// pop suave en la entrada de cada burbuja (y de la segunda mitad de las líneas en dos tiempos)
for (const t of [T.m1, T.g2, T.m3, T.g4, T.m5, T.g6, T.p7, T.p7 + CORTE.p7, T.m8, T.p9, T.g10, T.p7b, T.p7b + CORTE.p7, T.g12, T.p9b, T.g10b, T.m13, T.m13 + CORTE.m13, T.t14, T.t14 + CORTE.t14, T.g15, T.t16, T.t16 + CORTE.t16, T.g17, T.m18, T.m18 + CORTE.m18]) pop(t - 0.04, -45);
// duck de la cama (~-7 dB) mientras habla alguien
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => b >= x[1] && a <= x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a, b, 0.2])]; }
// en los tramos SIN voz la cama baja (HUECO_K): los huecos quedan ≤ -31 LUFS con los efectos adelante
const HUECO_K = Number(process.env.HUECO_K ?? 0.58);   // (r1) los huecos sin voz un pelo más abajo del techo
{
  const V = VOZ.slice().sort((a, b) => a[0] - b[0]); const libres = []; let c = 0;
  for (const [a0, b0] of V) { const a = a0 + 0.2, b = b0 - 0.25; if (a > c + 0.25) libres.push([c, a]); c = Math.max(c, b); } if (DUR > c + 0.25) libres.push([c, DUR]);
  for (const x of S) if (esCama(x[0]) && !x[3].sinDuck && !x[3].sinHueco) x[3].duck = [...(x[3].duck || []), ...libres.filter(([a, b]) => b > x[1] && a < x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a - 0.05, b + 0.05, HUECO_K, 0.12])];
}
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
// CAMA: la música y la calle suben CAMA dB sobre su techo (se oyen bajo la voz); los huecos sin voz se verifican con
// medir-sfx.py (≤ -31)
const CAMA = Number(process.env.CAMA ?? 9);
const ganancia = ([f, , db, o]) => { if (o.voz) return db; const L = lufsTramo(f, o); return r2(Math.min(db, Math.min(o.techo ?? TECHO, TECHO) - 6 - L.M, (o.pico ?? PICO) - L.pk) + (esCama(f) ? CAMA : 0) + (o.extra ?? 0)); };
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
    if (o.voz) c += ",acompressor=threshold=-24dB:ratio=2:attack=8:release=150:makeup=2.5";
    c += `,volume=${ganancia(x)}dB`;
    for (const [a0, b0, k, rr = 0.4] of o.duck || []) { if (!k) continue; const a = r2(a0 - ini), b = r2(b0 - ini); c += `,volume='1-${k}*clip((t-${a})/${rr},0,1)*clip((${b}-t)/${rr},0,1)':eval=frame`; }
    c += `,adelay=${Math.round(ini * 1000)}|${Math.round(ini * 1000)},apad=whole_dur=${dur}[a${i}]`;
    filtros.push(c);
  });
  filtros.push(`anullsrc=r=48000:cl=stereo,atrim=duration=${dur}[z]`);   // ancla: amix sin entrada en t = 0 daba silencio
  filtros.push(`[z]${lista.map((_, i) => `[a${i}]`).join("")}amix=inputs=${lista.length + 1}:normalize=0:dropout_transition=0,atrim=duration=${dur}[m]`);
  args.push("-filter_complex", filtros.join(";"), "-map", "[m]", "-ar", "48000", "-c:a", "pcm_f32le", salida);
  execFileSync("ffmpeg", args, { maxBuffer: 1e8 });
}
if (!process.env.SINAUDIO) {
  fs.mkdirSync("assets/audio", { recursive: true });
  mezcla(S, "assets/audio/mezcla-cruda.wav", DUR);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-cruda.wav", "-af", "volume=6dB,acompressor=threshold=-24dB:ratio=1.5:attack=30:release=400:makeup=1", "-ar", "48000", "-c:a", "pcm_f32le", "assets/audio/mezcla-bus.wav"]);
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
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-bus.wav", "-af", `volume=${gan}dB,alimiter=limit=0.8:attack=3:release=60:level=false,atrim=duration=${DUR}`, "-ar", "48000", "-c:a", "pcm_s16le", "assets/audio/mezcla.wav"]);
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
const ROT = r2(P1), IRIS = r2(P2 - 0.4);
const IRIS_C = "540px 1000px";   // el iris abre sobre el portón (Pepe entra por ahí)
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
      <div id="precarga">CORRALONES</div><div id="precarga2">Pepe 20.800</div>
      <div id="fondo" class="clip" data-start="0" data-duration="${DUR}" data-track-index="0"></div>
${abajo}
      <div id="capa3d" class="clip" data-start="0" data-duration="${DUR}" data-track-index="1"><canvas id="tres" width="1080" height="1920"></canvas></div>
${arriba}
      <audio id="mezcla" src="assets/audio/mezcla.wav" data-start="0" data-duration="${DUR}" data-track-index="40" data-volume="1"></audio>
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
      // corte seco al cartel; la parte 2 entra por un iris que se abre sobre el mostrador
      tl.set("#capa3d", { opacity: 0 }, ${ROT});
      tl.set("#capa3d", { scale: 1, rotation: 0, opacity: 1, clipPath: "circle(0px at ${IRIS_C})" }, ${r2(ROT + 0.27)});
      tl.fromTo("#capa3d", { clipPath: "circle(90px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.38, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 - 0.02)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.c} (${r2(DUR - T.c)} s) · parte 2 ${r2(DUR - P2)} s (${Math.round((100 * (DUR - P2)) / DUR)} %)`);
console.log(JSON.stringify(LEN));
