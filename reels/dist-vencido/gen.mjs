// Genera todo dist-vencido desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, las envolventes de las voces
//     (bocas) y CORTE (el silencio interno de cada línea en dos tiempos)
//   - compositions/*.html: la capa plana de arriba (DISTRIBUIDORAS del cuadro 0, los chips de mes, el cartel "Un sistema
//     más tarde…", "Comentá VENCE" y la línea chica final); las burbujas y los rótulos son 3D pegados a la cámara
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Esqueleto de reels/dist-camion (la mezcla: bus → ganancia a -14 LUFS → recién ahí el limitador).
// LIMPIO=1: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además stems voz / resto. SINAUDIO=1: no rehace
// la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh): n1 Nico "Jefe, atrás de la mayonesa hay más mayonesa." (P1 y Q2) · r2
// Rubén "Mejor. Más stock." · n3 Nico "Venció en octubre." · n4 Nico "¿La ponemos en oferta?" (P4 y Q3) · r5 Rubén "La
// oferta era en septiembre, Nico." · n6 Nico "Jefe… atrás hay otro." (P5 y Q5) · r7 Rubén "No mires." · nar "Un sistema
// más tarde." · r9 "Ya sé. Es la que sale primero." · r10 "Ya salió. En septiembre." · g11 Graciela "¿Veinte por ciento?
// Mandame diez." · r12 "Mirá tranquilo." · r13 "Comentá VENCE y te mando cómo funciona para tu distribuidora."
const VOCES = ["n1", "r2", "n3", "n4", "r5", "n6", "r7", "r9", "r10", "g11", "r12", "r13"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const T = {};
const ALIAS = { n1b: "n1", n4b: "n4", n6b: "n6" };
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
function silencios(k) {
  const txt = execSync(`ffmpeg -hide_banner -i assets/voice/${k}.wav -af silencedetect=n=-38dB:d=0.1 -f null - 2>&1`).toString();
  const ini = [...txt.matchAll(/silence_start: ([\d.]+)/g)].map((m) => +m[1]), fn = [...txt.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);
  const L = []; ini.forEach((a, i) => { const b = fn[i]; if (b !== undefined && a > 0.05 && b < LEN[k] - 0.05) L.push([a, b]); });
  return L;
}
const corteVoz = (k) => { const L = silencios(k); if (!L.length) return r2(LEN[k] * 0.45); const s = L.reduce((m, x) => (x[1] - x[0] > m[1] - m[0] ? x : m)); return r2(s[1] - 0.02); };
const CORTE = { r2: corteVoz("r2"), n6: corteVoz("n6"), r9: corteVoz("r9"), r10: corteVoz("r10"), g11: corteVoz("g11") };
const K = (k, def) => Number(process.env[k] ?? def);
// ---- parte 1 · noviembre ----
// P1 · el plano general (cuadro 0): Nico ya sacó con la transpaleta el pallet de adelante; al fondo de la fila, el pallet
// gris con la telaraña; Rubén con el mate, sin mirar (sorbo)
T.n1 = 0.15; T.sorbo = 0.3;   // (ronda 1) el sorbo quedó sin sonido: es solo el gesto
T.r2 = r2(fin("n1") + 0.12);
// P2 · push-in a la etiqueta: Nico le pasa la manga, "12 OCT" en rojo, cae el sello VENCIDO · "Venció en octubre."
T.p2 = r2(fin("r2") + 0.15); T.limpia = r2(T.p2 + 0.06); T.n3 = r2(T.p2 + 0.15); T.rojo = r2(T.n3 + 0.1); T.sello = r2(fin("n3") + 0.05);   // (ronda 1) el sello cae cuando termina "octubre"
// P3 · el travelling por la fila: ENTRÓ NOV · OCT · SET · JUL; los dos rótulos
T.p3 = r2(Math.max(fin("n3") + 0.12, T.sello + 0.6)); /* (ronda 2) el sello queda 0,6 s */ T.rot1 = r2(T.p3 + 0.12); T.rot2 = r2(T.p3 + 0.8 * K("P3D", 2.0));   // (ronda 3) la plata entra cuando la cámara ya llegó al pallet de julio
// P4 · los dos frente al pallet: "¿La ponemos en oferta?" · la pausa (la música baja) · P4r primer plano de Rubén: "La
// oferta era en septiembre, Nico."
T.p4 = r2(T.p3 + K("P3D", 2.0));   // (ronda 3) 1,8 → 2,0 s, con pausas en cada etiqueta
 T.n4 = r2(T.p4 + 0.26); T.baja = r2(fin("n4") - 0.05); T.p4r = r2(fin("n4") + 0.25); T.r5 = r2(fin("n4") + K("PAUSA", 0.6));
// P5 · Nico se asoma atrás del pallet: las galletitas · P5r Rubén se va de espaldas: "No mires."
T.p5 = r2(fin("r5") + 0.38); T.n6 = r2(T.p5 + 0.15); T.p5r = r2(fin("n6") + 0.1); T.r7 = r2(T.p5r + 0.28);
// termina la parte 1 (arranca el cartel)
const P1 = r2(fin("r7") + 0.32);   // (ronda 3) 0,42 → 0,32
const NAR0 = -0.1;
const P2 = r2(P1 + Math.max(2.0, NAR0 + LEN.nar + 0.2));
// ---- parte 2 ----
// Q1 · 12 de julio, el muelle: Nico carga la entrada en la tablet (Q1t), toca Guardar; Q1e la etiqueta se prende en verde
T.q1 = P2; T.q1t = r2(P2 + 0.25); T.vence = r2(T.q1t + 0.32); T.guardar = r2(T.q1t + 0.82); T.guardado = r2(T.guardar + 0.1); T.rotQ1 = r2(T.q1t + 0.15);
T.q1e = r2(T.q1t + 1.25); T.verde = r2(T.q1e + 0.18);
// Q2 · agosto, el mismo encuadre del cuadro 0 y el mismo audio · "Ya sé." / Q2i el armado en el celular: "Es la que sale
// primero." · Q2b el pallet del fondo sale al frente
T.q2 = r2(T.q1e + 0.62); T.n1b = r2(T.q2 + 0.1); T.r9 = r2(fin("n1b") + 0.1); T.q2i = r2(T.r9 + CORTE.r9 - 0.12); T.rotQ2 = r2(T.q2i + 0.3);   // (ronda 1) el rótulo entra ya sobre el inserto del armado y sigue en Q2b
T.q2b = r2(Math.max(fin("r9") + 0.12, T.q2i + 1.25));
// Q3 · 12 de septiembre: el aviso en el celular de Rubén, toca Enviar · Q3d los dos: "¿La ponemos en oferta?" · Q3r
// "Ya salió. En septiembre."
T.q3 = r2(T.q2b + 0.75); T.avisoR = r2(T.q3 + 0.08); T.rotQ3 = r2(T.q3 + 0.45); T.enviar = r2(T.q3 + 0.8); /* (ronda 3) "Enviada ✓" queda 0,65 s */ T.enviada = r2(T.enviar + 0.1);
T.q3d = r2(T.q3 + 1.45); T.n4b = r2(T.q3d + 0.1); T.q3r = r2(fin("n4b") + 0.08); T.r10 = r2(T.q3r + 0.1);
// Q4 · la rotisería: la promo en el celular de Graciela · "¿Veinte por ciento?" · Q4r escribe "Mandame 10" · Q4c el lote
// baja 18 → 8 → 0
T.q4 = r2(fin("r10") + 0.12); T.promo = r2(T.q4 + 0.08); T.q4g = r2(T.q4 + 0.82); T.g11 = r2(T.q4g + 0.08);
T.q4r = r2(T.g11 + CORTE.g11 - 0.08); T.escribe = r2(T.q4r + 0.08); T.manda = r2(T.q4r + 0.46);
T.q4c = r2(Math.max(fin("g11") + 0.1, T.manda + 0.62)); T.c8 = r2(T.q4c + 0.36); T.c0 = r2(T.q4c + 0.7);   // (ronda 3) el contador cambia cuando la tanda terminó de salir   // (ronda 1) "Mandame 10" enviado queda 0,62 s
// Q5 · octubre: el panel "Vence este mes" · Q5n Nico en el fondo de la fila (el mismo audio) · Q5r Rubén ni se levanta:
// "Mirá tranquilo." · Q5g las galletitas con etiqueta verde, Nico festeja
T.q5 = r2(T.q4c + 1.33);   // (ronda 2) el estado final "18 → 8 → 0" queda 0,91 s
 T.rotQ5 = r2(T.q5 + 0.2); T.q5n = r2(T.q5 + 1.6); /* (ronda 3) el panel "Vence este mes" 1,0 → 1,6 s */ T.n6b = r2(T.q5n + 0.1);
T.q5r = r2(fin("n6b") + 0.08); T.r12 = r2(T.q5r + 0.12); T.q5g = r2(fin("r12") + 0.12);
// C · Rubén a cámara en el pasillo, la fila 3 con etiquetas verdes atrás
T.c = r2(T.q5g + 0.56);
T.r13 = r2(T.c - 0.15);   // (ronda 3) "Comentá" arranca sobre el festejo de Nico (corte J): el cierre queda en ≤ 3 s
// "VENCE" empieza donde termina el primer silencio de la toma
const SIL13 = [...execSync(`ffmpeg -hide_banner -i assets/voice/r13.wav -af silencedetect=n=-35dB:d=0.05 -f null - 2>&1`).toString().matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]).filter((x) => x > 0.15 && x < 1.0);
const PAL13 = JSON.parse(fs.readFileSync("assets/voice/palabras-r13.json", "utf8"));
T.palabra = r2(T.r13 + (PAL13[1]?.start ?? 0.3) + 0.02);   // "VENCE" (el silencio de la toma viene después de la palabra)
const DUR = Math.ceil((Math.ceil((T.r13 + LEN.r13 + 0.3) * 30) / 30) * 1e4) / 1e4;   // (ronda 3) 0,3 s de cola
T.cierre = r2(Math.max(T.palabra + 0.7, DUR - 1.9));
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
    P .chip { position: absolute; left: 44px; padding: 14px 30px 18px; border-radius: 22px; background: ${NAVY}; border: 6px solid ${CR}; font: 900 62px/1 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; box-shadow: 10px 12px 0 rgba(3,6,12,0.55); white-space: nowrap; }`;

// P1 · el rubro: "DISTRIBUIDORAS" enorme arriba (navy en el recuadro verde de selección, caja navy con borde crema), entero
// desde el cuadro 0, y el chip "Noviembre." debajo; se van con el corte al primer plano de Rubén
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p2);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 40px; right: 40px; top: 70px; padding: 20px 4px 26px; border-radius: 40px; background: ${NAVY}; border: 7px solid ${CR}; box-shadow: 14px 16px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 96px/1.12 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 18px; }
    P .sel b { position: absolute; inset: -10px 0 -6px; background: ${G}; border: 7px solid ${CR}; border-radius: 10px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 272px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>DISTRIBUIDORAS</em></span></div></div>
      <div class="chip">Noviembre.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips de mes (arriba a la izquierda)
const CHIPS = [
  ["s04-chip", r2(T.q1 - 0.1), T.q1e, "12 de julio."],
  ["s05-chip", T.q2, Math.max(T.q2i, T.q2 + 1.3), "Agosto."],
  ["s06-chip", T.q3, T.q3d, "12 de septiembre."],
  ["s07-chip", T.q5, T.q5n, "Octubre."],
];
for (const [id, ini0, fin0, txt] of CHIPS) {
  const ini = r2(ini0), dur = r2(fin0 - ini0);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: 96px; }`,
    html: `      <div class="chip">${txt}</div>`,
    js: `      tl.fromTo(q(".chip"), { scale: 0.9, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.14, ease: "back.out(1.6)", immediateRender: true }, 0);`,
  });
}

// el cartel "Un sistema más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas. No
// dice "Scalerics".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabraL = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabraL).join('<span class="esp"></span>')}</span>`;
  const MAS = 0.78;   // "más tarde…" entra cuando el narrador dice "más"
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 600px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 150px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.c { margin-top: 18px; font-size: 128px; }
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
        ${lin("a", ["Un"])}
        ${lin("a", ["sistema"])}
        ${lin("c", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nA = qa(".linea.a .l").length;
      letras.forEach((l, i) => {
        const t0 = i < nA ? i * 0.03 : ${MAS} + (i - nA) * 0.03;
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.08, ease: "power2.in" }, ${r2(dur - 0.43)});   // se va con el iris (ronda 3: sin cuadros de verde liso antes)`,
  });
}

// C · "Comentá VENCE" + "y te mando cómo funciona para tu distribuidora", debajo de la cara de Rubén
{
  const id = "s10-palabra", ini = T.palabra, dur = Math.ceil((DUR - T.palabra) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 90px; right: 90px; top: 1010px;   /* (ronda 3) sin la franja navy: Rubén en plano medio llena el cuadro */ padding: 14px 10px 22px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 84px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 132px/1.12 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; margin-top: 6px; }
    P .sel b { position: absolute; inset: 6px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 10px; font: 700 50px/1.2 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>VENCE</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu distribuidora</div></div>`,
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
    P .caja { position: absolute; left: 90px; right: 90px; top: 1440px; padding: 12px 18px 16px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 44px/1.2 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.015em; white-space: nowrap; }
    P .b { margin-top: 8px; font: 800 60px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Stock con lotes y vencimientos</div><div class="b">scalerics.com</div></div>`,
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
const esCama = (f) => f.startsWith("bgm/") || /calle|pajaro|omnibus|cafeteria|chisporroteo|motor-bajo/.test(f);
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(t), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
// (ronda 1) niveles parejos entre líneas (medidos en el stem de voz, ±1 LU): ganancia por línea
const GV = { n1: -1, n3: 0.5, n4: -0.5, n6: 2.7, r2: 1.2, r5: 1.5, r7: 0.6, r9: 0.5, r10: 1.8, g11: 0, r12: 1.7, r13: 2 };
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db + (GV[f] ?? 0), { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.3), r2(t + LEN[f] + 0.4)]); };
const vibra = (t, techo = -40, dur = 0.6) => s("sfx/vibra.wav", t, 0, { techo, dur, fin: 0.12 });
const ring = (t, dur, techo = -38) => s("sfx/bsb-ring.wav", t, 0, { desde: 0.2, dur, fin: 0.04, techo });
const noti = (t, techo = -38) => { s("sfx/vibra.wav", t - 0.2, 0, { techo: techo - 2, dur: 0.5, fin: 0.1 }); s("sfx/notification.mp3", t - 0.05, 0, { techo, dur: 0.35, fin: 0.12 }); };
const ding = (t, techo = -39) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -38) => s("sfx/click-soft.mp3", t, 0, { techo });
const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t, 0, { techo });
const cajaS = (t, techo = -40, k = 1) => s(`sfx/k-book_place_${k}.wav`, t, 0, { techo });
const pasos = (a, b, techo = -44, cada = 0.3) => { for (let t = a, i = 0; t < b; t += cada, i++) s(`sfx/paso-${i % 5}.wav`, t, 0, { techo }); };
const calle = (a, b, techo = -44) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 2.0, dur: r2(b - a), fi: 0.06, fin: 0.08, techo, lp: 2200 });
const rotiseria = (a, b, techo = -47) => s("sfx/chisporroteo.wav", a, 0, { loop: true, desde: 1.0, dur: r2(b - a), fi: 0.05, fin: 0.06, techo, lp: 3000 });
const cafeteria = (a, b, techo = -46) => s("sfx/bsb-cafeteria.wav", a, 0, { desde: 2.0, dur: r2(b - a), fi: 0.05, fin: 0.06, techo });
const oficina = (a, b, techo = -48) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 6.0, dur: r2(b - a), fi: 0.06, fin: 0.06, techo, lp: 900 });
const motorIdle = (a, b, techo = -44) => s("sfx/k-motor-bajo.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.1, fin: 0.15, techo, lp: 1500 });
const deposito = (a, b, techo = -47) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 6.0, dur: r2(b - a), fi: 0.06, fin: 0.06, techo, lp: 1100 });
const tic = (t, techo = -42, k = 1) => s(`sfx/k-tick-${k}.wav`, t, 0, { techo });
const teclas = (t, dur = 0.4, techo = -42) => s("sfx/bsb-teclas.wav", t, 0, { desde: 0.1, dur, fin: 0.06, techo });
// ---- parte 1 · el depósito en noviembre ----
s("bgm/pizzicato-lleno.wav", 0, 0, { dur: r2(T.baja + 0.3), fin: 0.3, techo: -38.5 });   // (ronda 3) -40 → -38,5: P3 quedaba casi mudo
deposito(0, P1 + 0.02);
// P1: la transpaleta que frena con el pallet (metal + madera), el sorbo de mate
s("sfx/k-metal-pesado-2.wav", 0, 0, { techo: -44 }); s("sfx/madera-golpe.wav", 0, 0, { techo: -44 });   // (ronda 1) más bajos y en 0,00: que se oiga "Jefe"
voz("n1", T.n1, -1); voz("r2", T.r2, -1);
// P2: la manga sobre el film, el "12 OCT" en rojo, el sello
whoosh(T.p2 - 0.04, -44);
s("sfx/k-cloth_1.wav", T.limpia + 0.02, 0, { techo: -38 });
voz("n3", T.n3, -1);
tic(T.rojo, -42, 4);
s("sfx/sello.wav", T.sello - 0.02, 0, { techo: -33, dur: 0.5, fin: 0.15 });
// P3: el travelling (whoosh largo), un golpecito por etiqueta que pasa, los rótulos
s("sfx/whoosh.mp3", T.p3 - 0.03, 0, { techo: -40 });
for (const d of [0.25, 0.75, 1.2]) cajaS(T.p3 + d, -44, d > 0.5 && d < 1 ? 2 : 1);
pop(T.rot1, -42); pop(T.rot2, -40);
s("sfx/glitch-1.mp3", T.rot2 + 0.05, 0, { techo: -40, dur: 0.22, fin: 0.06 });
// P4: la mano en la caja, la pausa (la música ya bajó), el remate en seco
cajaS(T.p4 + 0.05, -48, 1);
voz("n4", T.n4, -1);
s("sfx/k-tono.wav", T.p4r - 0.02, 0, { techo: -46, vel: 0.5, dur: 0.5, fin: 0.3 });
voz("r5", T.r5, -1);
// P5: Nico se asoma (ropa), las galletitas; Rubén se va (pasos)
s("sfx/k-cloth_1.wav", T.p5 + 0.02, 0, { techo: -42 });
voz("n6", T.n6, -1);
pasos(T.p5r + 0.02, P1 - 0.05, -40, 0.3);
voz("r7", T.r7, -1);
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -39 });
s("sfx/stinger.wav", P1 + 0.03, 0, { techo: -31, dur: 0.6, fin: 0.25 });
s("voice/narrador.wav", P1 + NAR0, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 + NAR0 - 0.3), r2(P1 + NAR0 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.1, 0.25, 0.86, 1.1]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.42, 0, { techo: -38 });
// ---- parte 2 ----
s("bgm/pizzicato-lleno.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(T.c - P2 + 0.1), fi: 0.4, fin: 0.1, techo: -37 });
S.at(-1)[3].duck = [[T.q1t + 0.3, T.q2 - 0.1, 0.25, 0.3]];   // (ronda 3) en Q1 (dings y teclas) la cama baja un poco: el total no pasa -31
s("bgm/pizzicato-lleno.wav", T.c - 0.05, 0, { desde: 8.0, dur: r2(DUR - T.c + 0.05), fi: 0.45, fin: 0.6, techo: -38 });
// Q1: el muelle (el camión en marcha), los toques en la tablet, Guardado, la etiqueta verde
deposito(r2(P2 - 0.4), T.q4, -48); S.at(-1)[3].duck = [[T.q1t, T.q2, 0.35, 0.3]]; motorIdle(r2(P2 - 0.4), T.q2, -54);   // (ronda 3) más bajo: con la cama más alta en los huecos, Q1 pasaba -31
pop(T.rotQ1, -44);
teclas(T.vence, 0.4, -39); toque(T.guardar, -40); ding(T.guardado + 0.08, -42);
whoosh(T.q1e - 0.03, -46); ding(T.verde, -41);
// Q2: la transpaleta otra vez, el celular de Rubén, el pallet del fondo sale
s("sfx/k-metal-pesado-2.wav", T.q2 + 0.04, 0, { techo: -42 });
voz("n1", T.n1b, -1); voz("r9", T.r9, -1);
whoosh(T.q2i - 0.03, -46); ding(T.q2i + 0.12, -44); pop(T.rotQ2, -44);
s("sfx/k-metal-pesado-0.wav", T.q2b + 0.08, 0, { techo: -40 }); s("sfx/madera-golpe.wav", T.q2b + 0.45, 0, { techo: -42 });
// Q3: el aviso (vibra + notificación), Enviar, enviada
noti(T.avisoR + 0.12, -41); pop(T.rotQ3, -45);
toque(T.enviar, -41); whoosh(T.enviada, -43); ding(T.enviada + 0.14, -43);
voz("n4", T.n4b, -1); voz("r10", T.r10, -1);
// Q4: la rotisería (el spiedo), la promo que llega, Graciela escribe y manda; el contador del lote
rotiseria(T.q4, T.q4c, -46);
noti(T.promo + 0.12, -41);
voz("g11", T.g11, -1);
teclas(T.escribe, 0.4, -44); whoosh(T.manda, -44);
deposito(T.q4c, T.q5, -47);
pop(T.q4c + 0.03, -44); tic(T.c8, -43, 1); cajaS(T.c8 - 0.2, -45, 2); whoosh(T.c8 - 0.22, -49); tic(T.c0, -43, 1); cajaS(T.c0 - 0.2, -45, 1); whoosh(T.c0 - 0.22, -49); ding(T.c0 + 0.2, -41);
// Q5: la oficina (el panel), el fondo de la fila, "Mirá tranquilo."
oficina(T.q5, T.q5n, -47); ding(T.q5 + 0.3, -43); pop(T.rotQ5, -44);
deposito(T.q5n, T.q5r, -47);
voz("n6", T.n6b, -1);
oficina(T.q5r, T.q5g, -47);
voz("r12", T.r12, -1);
deposito(T.q5g, DUR, -48);
ding(T.q5g + 0.12, -38); whoosh(T.q5g + 0.02, -36);   // (ronda 1) el festejo de Nico
// C: Rubén a cámara
whoosh(T.c - 0.08, -47);
voz("r13", T.r13, -1);
pop(T.palabra + 0.02, -40);
pop(T.cierre + 0.05, -44);
// pop suave en la entrada de cada burbuja (y de la segunda mitad de las líneas en dos tiempos)
for (const t of [T.n1, T.r2, T.r2 + CORTE.r2, T.n3, T.n4, T.r5, T.n6, T.n6 + CORTE.n6, T.r7, T.n1b, T.r9, T.r9 + CORTE.r9, T.n4b, T.r10, T.r10 + CORTE.r10, T.g11, T.g11 + CORTE.g11, T.n6b, T.n6b + CORTE.n6, T.r12]) pop(t - 0.04, -42);
// la cama se agacha bajo la voz
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => a >= x[1] - 0.5 && b <= x[1] + (x[3].dur ?? 99) + 0.5).map(([a, b]) => [a, b, 0.2])]; }
// (ronda 1) cama más estable: CAMA 11 → 8 y HUECO_K 0,6 → 0,42 con rampas de 0,35 s (antes subía ~6 dB al entrar la voz en 0,12 s; ahora ~3 dB)
// los tramos SIN voz: la cama más abajo (k = HUECO_K) para que los efectos manden y los huecos queden ≤ -31 LUFS
const HUECO_K = Number(process.env.HUECO_K ?? 0.3);   // (ronda 3) 0,42 → 0,3: los huecos sin voz quedaban casi mudos (-33/-36)
{
  const V = VOZ.slice().sort((a, b) => a[0] - b[0]); const libres = []; let c = 0;
  for (const [a0, b0] of V) { const a = a0 + 0.2, b = b0 - 0.25; if (a > c + 0.25) libres.push([c, a]); c = Math.max(c, b); } if (DUR > c + 0.25) libres.push([c, DUR]);
  for (const x of S) if (esCama(x[0]) && !x[3].sinDuck && !x[3].sinHueco) x[3].duck = [...(x[3].duck || []), ...libres.filter(([a, b]) => b > x[1] && a < x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a - 0.12, b + 0.12, HUECO_K, 0.35])];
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
// (r1) CAMA: la música, el patio y el ventilador suben CAMA dB sobre su techo (se oyen bajo la voz); los huecos sin voz se
// verifican con medir-sfx.py (≤ -31)
const CAMA = Number(process.env.CAMA ?? 8);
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
    if (o.voz) c += (o.suave ?? true) ? ",acompressor=threshold=-24dB:ratio=2:attack=8:release=150:makeup=2.5" : ",acompressor=threshold=-28dB:ratio=5:attack=3:release=100:makeup=4,alimiter=limit=0.34:attack=1.5:release=40:level=false";
    c += `,volume=${ganancia(x)}dB`;
    for (const [a0, b0, k, rr = 0.4] of o.duck || []) { if (!k) continue; const a = r2(a0 - ini), b = r2(b0 - ini); c += `,volume='1-${k}*clip((t-${a})/${rr},0,1)*clip((${b}-t)/${rr},0,1)':eval=frame`; }
    c += `,adelay=${Math.round(ini * 1000)}|${Math.round(ini * 1000)},apad=whole_dur=${dur}[a${i}]`;
    filtros.push(c);
  });
  filtros.push(`anullsrc=r=48000:cl=stereo,atrim=duration=${dur}[z]`);   // (r1) ancla: amix sin entrada en t = 0 daba silencio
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
    if (process.env.STEMS) { mezcla(S.filter((x) => !x[3].voz && esCama(x[0])), "assets/audio/stem-cama.wav", DUR); mezcla(S.filter((x) => !x[3].voz && !esCama(x[0])), "assets/audio/stem-sfx.wav", DUR); }
  }
  if (process.env.LISTA) { for (const x of S) if (x[1] > +process.env.LISTA - 1.5 && x[1] < +process.env.LISTA + 0.5) console.log(x[1], x[0], JSON.stringify(x[3]).slice(0, 90)); }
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
const ROT = r2(P1), IRIS = r2(P2 - 0.4);
const IRIS_C = "540px 1050px";   // el iris abre sobre el pallet nuevo del muelle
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
      <div id="precarga">Distribuidoras</div><div id="precarga2">Pollo</div>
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
      // corte seco al cartel; la parte 2 entra por un iris que se abre desde el piso del depósito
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
