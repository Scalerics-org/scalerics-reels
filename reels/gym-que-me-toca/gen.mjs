// Genera todo gym-que-me-toca desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, las envolventes de las voces
//     (bocas) y CORTE (dónde arranca cada frase de las líneas en varios tiempos)
//   - compositions/*.html: la capa plana de arriba (GIMNASIOS del cuadro 0, los chips de hora, el cartel "Un sistema más
//     tarde…", "Comentá RUTINA" y la línea chica final); las burbujas, los rótulos, los contadores, la ficha, los celulares y
//     la tablet son 3D pegados a la cámara (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Esqueleto de reels/gym-clase-suspendida (la mezcla: bus → ganancia a -14 LUFS → recién ahí el limitador).
// LIMPIO=1: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además stems voz / resto. SINAUDIO=1: no rehace
// la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija · VER=portada: la cámara del fondo de la portada.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): g1 Graciela "Mauro, ¿qué me toca hoy?" · m2 Mauro "Ya te digo. Busco tu ficha." ·
// n3 Nacho "Mauro, ¿me cambiás la rutina?" · m4 "Acá dice: cambiar en cuatro semanas." · n5 "¿Y cuántas van?" · m6 "…Treinta y
// cinco." · m7 "Graciela, la tuya no aparece. Hacé la de Nacho." · g8 "Esa la sé de memoria." · nar "Un sistema más tarde." ·
// m9 "Graciela, ¿qué te toca hoy?" · g10 "Piernas. Acá la tengo." · m11 "Nacho. Semana cuatro. Te toca cambio." · n12 "¿Ya?
// ¿Cuántas van?" · m13 "Cuatro." · g14 "Nacho, ¿y eso?" · n15 "Rutina nueva." · g16 "Esa no la sé." · m17 "Dale cuatro semanas." ·
// m18 "Comentá RUTINA y te mando cómo funciona para tu gimnasio."
const VOCES = ["g1", "m2", "n3", "m4", "n5", "m6", "m7", "g8", "m9", "g10", "m11", "n12", "m13", "g14", "n15", "g16", "m17", "m18"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const PAL = Object.fromEntries(VOCES.map((v) => [v, JSON.parse(fs.readFileSync(`assets/voice/palabras-${v}.json`, "utf8"))]));
const ini = (v, re) => { const w = PAL[v].find((w) => re.test(w.text ?? w.word ?? "")); if (!w) throw new Error(`no encuentro ${re} en ${v}`); return r2(w.start); };
// dónde arranca cada frase de las líneas en varios tiempos (del STT por palabra)
const CORTE = { m2: [ini("m2", /Busco/i)], m4: [ini("m4", /cambiar/i)], m7: [2.0], g10: [ini("g10", /Ac/i)], m11: [ini("m11", /Semana/i), ini("m11", /^Te/i)], n12: [0.77] };   // m7 y n12 son dos tomas pegadas (procesar.sh, pega): el corte es el largo de la primera + el hueco
const T = {};
const fin = (k) => r2(T[k] + LEN[k]);
// ---- parte 1 · lunes, 19:00, la sala llena ----
// P1 · cuadro 0: GIMNASIOS, Mauro agachado con el cronómetro junto a Nacho en plancha, Graciela le toca el hombro: "Mauro, ¿qué
// me toca hoy?" · Mauro se para: "Ya te digo. Busco tu ficha."
T.g1 = 0.2;
T.para = r2(fin("g1") + 0.02); T.m2 = r2(fin("g1") + 0.22);
// P2 · el montaje: P2a la caja de zapatos, los dedos pasan Gabriel, Gimena, Gonzalo, Gustavo · P2b la cola desde atrás del
// mostrador: las burbujas mudas, el contador 1 → 9 → 23, el reloj 19:00 → 19:35; al fondo Nacho se desploma; el rótulo rojo
T.p2 = r2(fin("m2") + 0.08);
T.fichas = [0.06, 0.4, 0.74].map((d) => r2(T.p2 + d));   // (r1) tres nombres: Gabriel, Gimena, Gustavo
T.p2b = r2(T.p2 + 1.1);
T.cont = [0.12, 0.5, 0.88].map((d) => r2(T.p2b + d));
T.cae = r2(T.p2b + 1.05); T.rot2 = r2(T.p2b + 0.45);   // (r1 S9) el rótulo entra antes del golpe (su pop va 4 dB más abajo)
T.p3 = r2(T.p2b + 1.65);
// P3 · 19:35, la esquina del mostrador: "Mauro, ¿me cambiás la rutina?" · saca la ficha · P3f la ficha de frente: "Acá dice:
// cambiar en cuatro semanas." · P3n Nacho: "¿Y cuántas van?" · P3d el dorso: el dedo cuenta las tildes (pausa ≥ 0,7) · P3m
// "…Treinta y cinco." · P3x Nacho quieto con los rótulos de la plata
T.n3 = r2(T.p3 + 0.15);
T.saca = r2(fin("n3") + 0.03); T.p3f = r2(T.saca + 0.24); T.m4 = r2(T.p3f + 0.08);
T.p3n = r2(fin("m4") + 0.1); T.n5 = r2(T.p3n + 0.1);
T.p3d = r2(fin("n5") + 0.08);
T.m6 = r2(Math.max(T.p3d + 0.8, fin("n5") + 0.75)); T.p3m = r2(T.m6 - 0.12);
T.p3x = r2(fin("m6") + 0.22);
// (r1 G1) la plata en dos pasos legibles: "La misma rutina hace 8 meses" (≥ 1,4 s, cruza el corte) → "4 se fueron así · $ 7.600 por mes" (≥ 1,4 s)
T.rot = [r2(T.m6 + 0.25), r2(Math.max(T.m6 + 0.25 + 1.3, T.p3x + 0.15))]; T.rot[2] = T.rot[1];
// (r2 dur) el rótulo de la plata sigue sobre la caja dada vuelta: visible de rot[1] a p4 + 0,6 (≥ 1,5 s)
T.p4 = r2(T.rot[1] + 0.95); T.rot[3] = r2(T.p4 + 0.6);
// P4 · la caja dada vuelta: "Graciela, la tuya no aparece. Hacé la de Nacho." / pausa / "Esa la sé de memoria." · P4s la
// sentadilla a la par (dos socios más los siguen); stinger
T.p4m = r2(T.p4 + 0.4); T.m7 = r2(T.p4 + 0.2);
T.p4g = r2(fin("m7") + 0.1); T.g8 = r2(fin("m7") + 0.4);
T.p4s = r2(fin("g8") + 0.12);
const P1 = r2(T.p4s + 1.4);   // (r1 S7) dos sentadillas completas
const P2 = r2(P1 + Math.max(1.7, LEN.nar + 0.04));
// ---- parte 2 · el mismo lunes, otra vez ----
// Q1 · el MISMO encuadre del cuadro 0: el cronómetro llega a 0:30 ✓, Nacho se levanta; entra Graciela mirando su celular;
// pregunta Mauro: "Graciela, ¿qué te toca hoy?" / "Piernas. Acá la tengo." · Q1i su celular: toca el primero → 1 de 5
T.q1 = P2; T.crono = r2(P2 + 0.3); T.levanta = r2(T.crono + 0.08); T.sube = r2(T.crono + 0.1);
T.m9 = r2(P2 + 0.42); T.g10 = r2(fin("m9") + 0.12);
// (r1) la línea entera se dice en el plano (con su burbuja); el celular entra al final y el rótulo está todo el inserto
T.q1i = r2(fin("g10") - 0.12);
T.toca = r2(T.q1i + 0.5); T.ok1 = r2(T.toca + 0.12); T.rotQ1 = r2(T.q1i + 0.1);
T.q2 = r2(T.ok1 + 0.42);
// Q2 · el mostrador: la tablet donde estaba la caja (la caja dice BANDAS) · Q2i el panel: "Nacho. Semana cuatro. Te toca
// cambio." · Q2n a dos con Nacho: "¿Ya? ¿Cuántas van?" · Q2m "Cuatro." · Q2e el editor: tres cambios, Guardar y enviar →
// Enviada a Nacho ✓ · 19:02 · Q2c el celular de Nacho: Rutina B
// (r1) Q2 ≥ 0,9 s: "Nacho." lo dice todavía en el plano de la tablet; el panel entra con "Semana cuatro."
T.m11 = r2(T.q2 + 0.3); T.q2i = r2(Math.max(T.q2 + 0.92, T.m11 + CORTE.m11[0] - 0.1));
T.n12 = r2(fin("m11") + 0.15); T.q2n = r2(T.n12 - 0.18);
T.q2m = r2(fin("n12") + 0.08); T.m13 = r2(fin("n12") + 0.22);
T.q2e = r2(fin("m13") + 0.22);
// (r1 G5) el editor más rápido: la sentadilla se arrastra y queda la pesa rusa; los otros dos cambian juntos; Guardar y enviar
T.ed = [0.4, 0.72, 0.72].map((d) => r2(T.q2e + d)); T.guarda = r2(T.q2e + 1.0); T.enviada = r2(T.guarda + 0.12);
// (r2 dur, G5) sin el plano Q2c (el celular de Nacho): "Enviada a Nacho ✓ · 19:02" queda 0,7 s y se pasa al panel del turno
T.q3 = r2(T.enviada + 0.7); T.q2c = T.q3;
// Q3 · 19:35, el panel del turno: "¿Qué me toca?: 0", 23 de 23, vencidas 0 · Q3s Mauro le acomoda la sentadilla a Graciela
T.q3s = r2(T.q3 + 1.5);
T.q4 = r2(T.q3s + 0.85);
// Q4 · Nacho balancea la pesa rusa; Graciela arranca a copiarlo y se frena: "Nacho, ¿y eso?" / "Rutina nueva." / "Esa no la
// sé." / Mauro pasa por detrás: "Dale cuatro semanas." · Q4c el celular de Graciela: 3 de 5 ✓
T.g14 = r2(T.q4 + 0.25);
T.q4n = r2(fin("g14") + 0.06); T.n15 = r2(fin("g14") + 0.15);
T.q4g = r2(fin("n15") + 0.08); T.g16 = r2(fin("n15") + 0.18);
T.m17 = r2(fin("g16") + 0.3);
T.q4c = r2(fin("m17") + 0.12); T.ok3 = r2(T.q4c + 0.14);   // (r1 G13) el inserto abre con el toque en curso: "3 de 5 ✓" ≥ 0,9 s
T.c = r2(T.ok3 + 0.78);
// C · Mauro a cámara, apoyado en el mostrador con la tablet: "Comentá RUTINA y te mando cómo funciona para tu gimnasio."
T.m18 = r2(T.c - 0.62);   // (r1 S11) la voz del cierre arranca sobre el celular: el hueco sin voz queda en ~0,6 s
const iPal = PAL.m18.findIndex((w) => /rutina/i.test(w.text ?? w.word ?? ""));
T.palabra = r2(Math.max(T.c + 0.03, T.m18 + Math.max(0.05, (PAL.m18[iPal >= 0 ? iPal : 1].start ?? 0.4) - 0.3)));
const DUR = Math.ceil((Math.ceil((fin("m18") + 0.2) * 30) / 30) * 1e4) / 1e4;
T.chica = r2(DUR - 1.5);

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
    P .chip.verde { color: ${G}; border-color: ${G}; }
    P .chip.chico { font-size: 50px; padding: 10px 24px 14px; border-width: 5px; }
    P .chip.der { left: auto; right: 44px; }`;
// P1 · el rubro: "GIMNASIOS" enorme arriba (navy en el recuadro verde de selección, caja navy con borde crema), entero
// desde el cuadro 0, y el chip "Lunes, 19:00." debajo; se van con el montaje de la caja
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p2);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 78px; padding: 18px 4px 26px; border-radius: 40px; background: ${NAVY}; border: 7px solid ${CR}; box-shadow: 14px 16px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 138px/1.1 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; }
    P .sel b { position: absolute; inset: -6px 0 -4px; background: ${G}; border: 7px solid ${CR}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 300px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>GIMNASIOS</em></span></div></div>
      <div class="chip">Lunes, 19:00.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);
      tl.to([q(".caja"), q(".chip")], { y: -60, opacity: 0, duration: 0.16, ease: "power1.in" }, ${r2(T.p2 - 0.2)});`,
  });
}
// los chips de hora (arriba a la izquierda)
const CHIPS = [
  ["s03-chip", r2(T.q1 - 0.05), T.q1i, "Lunes, 19:00.", "", 96],
  ["s06-chip", T.q3s, T.q4, "19:35 · Mauro: enseñando", "verde chico", 96],
];
for (const [id, ini0, fin0, txt, cls, top] of CHIPS) {
  const ini = r2(ini0), dur = r2(fin0 - ini0);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: ${top}px; }`,
    html: `      <div class="chip ${cls}">${txt}</div>`,
    js: `      tl.fromTo(q(".chip"), { scale: 0.9, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.14, ease: "back.out(1.6)", immediateRender: true }, 0);`,
  });
}

// el cartel "Un sistema más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas. No dice
// "Scalerics".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabraL = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabraL).join('<span class="esp"></span>')}</span>`;
  const LB = Number(process.env.LB ?? 0.45), LC = Number(process.env.LC ?? 0.22);   // "más tarde…" entra con la voz
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 560px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 136px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; white-space: nowrap; }
    P .linea + .linea { margin-top: 14px; }
    P .linea.a { font-size: 150px; } P .linea.c { font-size: 156px; }
    P .l { display: inline-block; position: relative; color: ${CR}; -webkit-text-stroke: 20px ${NAVY}; paint-order: stroke fill; text-shadow: 0 18px 0 ${NAVY}, 12px 18px 0 ${NAVY}; }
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
        ${lin("a", ["Un", "sistema"])}
        ${lin("c", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const nA = qa(".linea.a .l").length, nB = qa(".linea.b .l").length;
      qa(".l").forEach((l, i) => {
        const t0 = i < nA ? i * 0.02 : i < nA + nB ? ${LB} + (i - nA) * 0.02 : ${LC} + (i - nA - nB) * 0.02;   // (r2) la frase entera a los ~0,6 s: se lee completa ~1 s
        tl.fromTo(l, { scale: 0.35, opacity: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, opacity: 1, y: 0, rotation: 0, duration: 0.3, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; t0 + 0.32 + k * 0.2 < ${r2(dur - 0.25)}; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.32 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { opacity: 0, duration: 0.06, ease: "none" }, ${r2(dur - 0.08)});   // (r2) el texto queda hasta que el iris lo tapa: sin verde vacío`,
  });
}

// C · "Comentá RUTINA" + "y te mando cómo funciona para tu gimnasio", debajo de la cara de Mauro
{
  const id = "s20-palabra", ini = T.palabra, dur = Math.ceil((DUR - T.palabra) * 100) / 100;   // (r1 A2) la tarjeta queda entera hasta el final
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 50px; right: 50px; top: 930px; padding: 8px 10px 16px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 74px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 140px/1.12 "Lexend", sans-serif; letter-spacing: -0.04em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 20px; margin-top: 4px; }
    P .sel b { position: absolute; inset: 6px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 8px; font: 700 46px/1.18 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>RUTINA</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu gimnasio</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 1 }, { scale: 1.08, duration: 0.14, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.32);
`,
  });
}
// la línea chica final: qué es y la web (el último 1,5 s)
{
  const id = "s21-cierre", ini = T.chica, dur = Math.ceil((DUR - ini) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 50px; right: 50px; top: 1348px; padding: 8px 18px 12px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 42px/1.2 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.02em; white-space: nowrap; }
    P .b { margin-top: 4px; font: 800 58px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">La rutina de cada socio, en su celular</div><div class="b">scalerics.com</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.2, ease: "back.out(1.6)", immediateRender: true }, 0.0);
      tl.fromTo(q(".b"), { scale: 0.8, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.35, ease: "back.out(2)", immediateRender: true }, 0.3);`,
  });
}

// ================= SONIDO: una pista premezclada =================
// [archivo, inicio en el reel, ganancia dB, opciones: { desde, dur, fin (fundido de salida s), fi (fundido de entrada),
//  voz: true (sin techo), loop: true, lp (pasabajos), hp (pasaaltos), vel (cambio de velocidad/tono, asetrate),
//  duck: [[a, b, k]] (baja la cama k en fundidos de 0,4 s), techo, pico }]
// Techo por efecto ANTES de la ganancia final: en el final, ningún efecto ni la cama pasan -31 LUFS.
const G_FINAL = (() => { try { return Number(fs.readFileSync("assets/audio/ganancia.txt", "utf8")) || 8.5; } catch { return 8.5; } })();
const TECHO = r2(-31 - Math.max(8.5, G_FINAL) - 2.5);   // -2,5: margen para dos efectos que se pisan en la misma ventana
const esCama = (f) => f.startsWith("bgm/") || /murmullo|ventilador/.test(f);
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(t), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.3), r2(t + (o.dur ?? LEN[f]) + 0.4)]); };
const noti = (t, techo = -40, full = false) => s("sfx/notification.mp3", t - 0.05, 0, { techo, dur: 0.35, fin: 0.12, full });
const vibra = (t, techo = -42) => s("sfx/vibra.wav", t, 0, { techo, dur: 0.5, fin: 0.1, full: true, hp: 150 });   // (r1 S8)
const ding = (t, techo = -39) => s("sfx/cero.mp3", t, 0, { techo: techo - 1.5, full: true });   // -1,5: los toques y dings de las pantallas quedaban en -30,5 en los huecos
const toque = (t, techo = -41) => s("sfx/click-soft.mp3", t, 0, { techo: techo - 1.5, full: true });
const tic = (t, techo = -41) => s("sfx/k-tick-1.wav", t, 0, { techo });
const whoosh = (t, techo = -40) => s("sfx/whoosh-short.mp3", t, 0, { techo: Math.max(techo, -40) });
const pasos = (a, b, techo = -44, cada = 0.3) => { for (let t = a, i = 0; t < b; t += cada, i++) s(`sfx/paso-${i % 5}.wav`, t, 0, { techo, hp: 200 }); };
const MUS = (t0, t1, o = {}) => s("bgm/spinning.mp3", t0, 0, { desde: 8 + (t0 % 30), dur: r2(t1 - t0), fi: 0.15, fin: 0.15, techo: -42, ...o });
const murmullo = (a, b, techo = -46, o = {}) => s("sfx/bsb-murmullo.wav", a, 0, { loop: true, desde: (a * 1.7) % 6, dur: r2(b - a), fi: 0.12, fin: 0.15, techo, ...o });
const hierro = (t, techo = -46, k = 0) => s(`sfx/${["k-metal-pesado-0", "k-metal-medio-1", "k-metal-pesado-2", "k-metal-medio-3"][k % 4]}.wav`, t, 0, { techo, lp: 2600 });
const carton = (t, techo = -42) => s("sfx/k-book_flip_1.wav", t - 0.04, 0, { techo, desde: 0.5 });   // (r1 S1) el chasquido del archivo está en 0,56 s
// ---- parte 1 ----
// la sala: murmullo, la música de gimnasio baja (más baja todavía en la pausa de las tildes), hierros lejos
murmullo(0, P1, -47);
MUS(0, r2(P1 - 0.24), { techo: -44, fi: 0.05, fin: 0.03, duck: [[T.p3d - 0.2, fin("m6") + 0.3, 0.85]] });
[1.1, 3.6, 6.2, 9.4, 16.9, 19.6].forEach((t, k) => { if (t < P1 - 0.5) hierro(t, -47, k); });
// P1 · el cronómetro (un tic por segundo), el título, las burbujas; Mauro se para; la grúa
for (let t = 0.02; t < T.para - 0.2; t += 1.0) tic(t, -45);
pop(0.25, -44);
voz("g1", T.g1, -1);
s("sfx/k-cloth_1.wav", T.para, 0, { techo: -44, dur: 0.3, fin: 0.1 }); whoosh(T.para + 0.1, -44);
voz("m2", T.m2, -1);
// P2 · la caja: cartón por cada ficha; la cola: pop por burbuja, tic por número del contador; Nacho se desploma; el rótulo
whoosh(T.p2 - 0.04, -44);
T.fichas.forEach((t) => carton(t, -41));
whoosh(T.p2b - 0.04, -45);
for (let k = 0; k < 5; k++) pop(T.p2b + 0.08 + k * 0.17, -47);
T.cont.forEach((t) => tic(t, -42));
s("sfx/k-book_place_1.wav", T.cae + 0.12, 0, { techo: -38, lp: 2500, full: true }); s("sfx/k-cloth_2.wav", T.cae + 0.1, 0, { techo: -42, dur: 0.35, fin: 0.1 });
pop(T.rot2, -46);
// P3 · la esquina del mostrador: la ficha sale de un tirón; se da vuelta; el dedo por las tildes; los rótulos de la plata
whoosh(T.p3 - 0.04, -45);
voz("n3", T.n3, -1);
s("sfx/papel.wav", T.saca - 0.04, 0, { techo: -38, desde: 0.26, dur: 0.3, fin: 0.08, full: true }); carton(T.saca + 0.06, -39); pop(T.p3f, -45);   // (r1 S4) el tirón
voz("m4", T.m4, -1);
voz("n5", T.n5, -1);
s("sfx/k-page-turn.wav", T.p3d - 0.02, 0, { techo: -39, desde: 0.5, full: true });   // (r1 S2)
for (let k = 0; k < 7; k++) tic(T.p3d + 0.36 + k * ((T.m6 - 0.1 - (T.p3d + 0.36)) / 7), -45);
voz("m6", T.m6, -1);
pop(T.rot[0], -43); s("sfx/glitch-1.mp3", T.rot[1] - 0.02, 0, { techo: -42, dur: 0.4, fin: 0.15 }); pop(T.rot[1], -42);
// P4 · la caja dada vuelta (cartón y fichas), la sentadilla a la par (pop por número), el stinger
s("sfx/k-book_place_1.wav", T.p4 + 0.02, 0, { techo: -41, dur: 0.22, fin: 0.08 }); s("sfx/papel.wav", T.p4 + 0.08, 0, { techo: -44, dur: 0.45, fin: 0.15, desde: 0.1 });
voz("m7", T.m7, -1);
voz("g8", T.g8, -1);
whoosh(T.p4s - 0.04, -44); pop(T.p4s + 0.1, -44); pop(T.p4s + 0.72, -44);
for (const t of [T.p4s + 0.35, T.p4s + 0.97]) s("sfx/k-cloth_1.wav", t, 0, { techo: -45, dur: 0.25, fin: 0.1 });
// ---- cartel ----
s("sfx/stinger.wav", P1 - 0.24, 0, { techo: -36, dur: 0.7, fin: 0.25, full: true });   // (r1 S3) el stinger ANTES del narrador, con la música cortada ahí
s("voice/narrador.wav", P1 + 0.06, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 + 0.02), r2(P1 + 0.06 + LEN.nar + 0.3)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -42, sinDuck: true, sinHueco: true });
for (const d of [0.02, Number(process.env.LC ?? 0.22)]) pop(P1 + d + 0.04, -44);
s("sfx/whoosh.mp3", P2 - 0.3, 0, { techo: -44 });
// ---- parte 2 ----
// la sala otra vez: la música más llena, menos murmullo
murmullo(P2, DUR, -49);
MUS(P2, DUR, { techo: -41, fi: 0.2, fin: 0.4 });
[P2 + 2.2, T.q2 + 0.3, T.q3s + 0.4, T.q4 + 2.4].forEach((t, k) => hierro(t, -47, k + 1));
// Q1 · 0:30 ✓ (ding), Nacho se levanta, el celular de Graciela: el toque y el ✓
for (let t = P2 + 0.05; t < T.crono - 0.1; t += (T.crono - P2) / 3) tic(t, -45);
ding(T.crono + 0.02, -42); s("sfx/k-cloth_1.wav", T.levanta + 0.1, 0, { techo: -44, dur: 0.3, fin: 0.1 }); whoosh(T.sube + 0.1, -45);
voz("m9", T.m9, -1);
voz("g10", T.g10, -1);
whoosh(T.q1i - 0.04, -45); toque(T.toca - 0.04, -42); pop(T.ok1 + 0.02, -44); pop(T.rotQ1, -45);
// Q2 · la tablet: el panel, el editor (arrastra, dos toques, Guardar y enviar → ding), el celular de Nacho que vibra
whoosh(T.q2 - 0.04, -45); toque(T.q2 + 0.3, -44); whoosh(T.q2i - 0.04, -46); pop(T.q2i + 0.3, -46);
voz("m11", T.m11, -1);
voz("n12", T.n12, -1);
voz("m13", T.m13, -1); toque(T.m13 + 0.1, -44);
whoosh(T.q2e - 0.04, -45); pop(T.q2e + 0.3, -46);
s("sfx/whoosh-short.mp3", T.ed[0] - 0.22, 0, { techo: -46 }); pop(T.ed[0], -47);
toque(T.ed[1] - 0.04, -42); tic(T.ed[1] + 0.05, -44);
toque(T.guarda - 0.04, -43); ding(T.enviada + 0.03, -43);
// Q3 · el panel del turno: el 23 de 23 en tics, el ✓; la sala
whoosh(T.q3 - 0.04, -45); pop(T.q3 + 0.05, -44);
for (let k = 0; k < 6; k++) tic(T.q3 + 0.27 + k * 0.11, -45); ding(T.q3 + 1.0, -43); pop(T.q3 + 1.3, -44);
whoosh(T.q3s - 0.04, -45); pop(T.q3s + 0.1, -46);
// Q4 · el aire de la pesa rusa (en ritmo), los pasos de Mauro, el celular de Graciela (✓)
whoosh(T.q4 - 0.04, -45);
{ const per = (2 * Math.PI) / 5.2, b0 = fin("n15") + 0.25;   // (arreglo final) la pesa quieta arriba hasta b0: el aire solo cuando balancea y Nacho está en cuadro (antes de Q4g)
  for (let t = b0 + per / 2; t < T.q4g - 0.1; t += per) s("sfx/whoosh-short.mp3", t, 0, { techo: -47, lp: 1800 }); }
voz("g14", T.g14, -1);
voz("n15", T.n15, -1);
voz("g16", T.g16, -1);
pasos(T.g16 - 0.25, T.m17 - 0.15, -47, 0.28);
voz("m17", T.m17, -1);
whoosh(T.q4c - 0.04, -46); toque(T.ok3 - 0.05, -42); pop(T.ok3 + 0.02, -44);
// C · Mauro a cámara: pop en RUTINA, la línea chica
whoosh(T.c - 0.04, -46);
voz("m18", T.m18, -1);
pop(T.palabra + 0.02, -40);
pop(T.chica + 0.05, -45);
// pop suave en la entrada de cada burbuja
for (const k of VOCES) if (k !== "m18") pop(T[k] - 0.04, -46);
const DUCK_K = Number(process.env.DUCK_K ?? 0.2);
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => b >= x[1] && a <= x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a, b, DUCK_K])]; }
// en los tramos SIN voz la cama baja (HUECO_K): los huecos quedan ≤ -31 LUFS con los efectos adelante
const HUECO_K = Number(process.env.HUECO_K ?? 0.12);   // (r1 S10) la cama más pareja en los huecos sin voz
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
// CAMA: la música y el murmullo suben CAMA dB sobre su techo (se oyen bajo la voz); los huecos sin voz se verifican con
// medir-sfx.py (≤ -31)
const CAMA = Number(process.env.CAMA ?? 2.5);
SFX_DB = Number(process.env.SFX_DB ?? -4);   // todo lo que no es voz baja 4 dB: los efectos que se pisan (los que caen en la misma ventana) quedaban sobre -31
const ganancia = ([f, , db, o]) => { if (o.voz) return db; const L = lufsTramo(f, o); return r2(Math.min(db, (o.techoPropio ? o.techo : Math.min(o.techo ?? TECHO, TECHO)) - 6 - L.M, (o.pico ?? PICO) - L.pk) + (esCama(f) ? CAMA : 0) + (o.extra ?? 0) + (o.full ? 0 : SFX_DB)); };   // full: sin el -4 parejo (r1 S2/S3)
var SFX_DB;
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
    if (o.voz) c += ",acompressor=threshold=-22dB:ratio=3.5:attack=1.5:release=120:makeup=1";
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
  const OBJ = Number(process.env.OBJ ?? -14), LIM = Number(process.env.LIM ?? 0.75);
  const medirI = (f) => Number([...execSync(`ffmpeg -hide_banner -i ${f} -af ebur128 -f null - 2>&1`).toString().matchAll(/I:\s+(-?[\d.]+) LUFS/g)].at(-1)[1]);
  let gan = r2(OBJ - medirI("assets/audio/mezcla-bus.wav"));
  let usada = gan;
  for (let k = 0; k < 3; k++) {
    usada = gan;
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-bus.wav", "-af", `volume=${gan}dB,alimiter=limit=${LIM}:attack=1:release=50:level=false,atrim=duration=${DUR}`, "-ar", "48000", "-c:a", "pcm_s16le", "assets/audio/mezcla.wav"]);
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
const IRIS_C = process.env.IRIS_C || "600px 1500px";   // el iris abre sobre el cronómetro, sobre la espalda de Nacho en la colchoneta, no desde una cara
fs.writeFileSync("index.html", `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      @font-face { font-family: "Lexend"; font-weight: 100 900; font-display: block; src: url("assets/fonts/Lexend-var.woff2") format("woff2"); }
      @font-face { font-family: "Caveat"; font-weight: 400 700; font-display: block; src: url("assets/fonts/Caveat-var.woff2") format("woff2"); }
      #precarga { position: absolute; left: -9999px; font: 800 40px "Lexend"; } #precarga2 { position: absolute; left: -9999px; font: 700 40px "Caveat"; }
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
      <div id="precarga">GIMNASIOS</div><div id="precarga2">FICHAS</div>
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
      // corte seco al cartel; la parte 2 entra por un iris que se abre sobre el cronómetro
      tl.set("#capa3d", { opacity: 0 }, ${ROT});
      tl.set("#capa3d", { scale: 1, rotation: 0, opacity: 1, clipPath: "circle(0px at ${IRIS_C})" }, ${r2(ROT + 0.27)});
      tl.fromTo("#capa3d", { clipPath: "circle(90px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.38, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 - 0.02)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.c} (${r2(DUR - T.c)} s) · parte 2 ${r2(DUR - P2)} s (${Math.round((100 * (DUR - P2)) / DUR)} %)`); console.log(JSON.stringify(T));
console.log(JSON.stringify(LEN));
