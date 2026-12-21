// Genera todo dist-devoluciones desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, las envolventes de las voces
//     (bocas) y CORTE (el silencio interno de las líneas en dos tiempos)
//   - compositions/*.html: la capa plana de arriba (DISTRIBUIDORAS del cuadro 0, los chips, el contador del montaje, el
//     cartel "Un sistema más tarde…", "Comentá DEVOLUCIÓN" y la línea chica final); las burbujas, los rótulos y las
//     tarjetas son 3D pegados a la cámara (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Esqueleto de reels/dist-inventario. LIMPIO=1: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además stems voz /
// resto. SINAUDIO=1: no rehace la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh). Parte 1: h1 Héctor "Rubén, te pago. Menos las devoluciones." · r2 Rubén
// "¿Qué devoluciones?" · h3 "Las del rincón." · g4 Graciela (altavoz) "Rubén, te descuento seis de pan dulce." · r5 "¿Las
// del rincón?" · g6 "Esas." · n7 Nico "Jefe, no hay aceite. ¿Pido?" · r8 "Hay. En el rincón." · n9 "¿Eso cuenta?" · r10
// "Cuenta. En contra." (remate) · h11 "Y en enero te devuelvo el pan dulce que sobre." · r12 "Al rincón. Se descuenta solo."
// (remate del remate) · nar "Un sistema más tarde." · Parte 2: g14 Graciela "Seis de pan dulce, aplastados. Foto y listo." ·
// n7b (el MISMO n7) · r15 "Hay. Volvió a la venta." · n9b (el MISMO n9) · r16 "Cuenta. A favor." · h1b (el MISMO h1) · r17
// "Ya están descontadas." · h11b (el MISMO h11) · r18 "Cargalo. Se descuenta solo." · r19 "Comentá devolución y te mando
// cómo funciona para tu distribuidora."
const VOCES = ["h1", "r2", "h3", "g4", "r5", "g6", "n7", "r8", "n9", "r10", "h11", "r12", "g14", "r15", "r16", "r17", "r18", "r19"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v}.wav`)]));
const T = {};
const ALIAS = { h1b: "h1", n7b: "n7", n9b: "n9", h11b: "h11" };
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
function silencios(k) {
  const txt = execSync(`ffmpeg -hide_banner -i assets/voice/${k}.wav -af silencedetect=n=-38dB:d=0.08 -f null - 2>&1`).toString();
  const ini = [...txt.matchAll(/silence_start: ([\d.]+)/g)].map((m) => +m[1]), fn = [...txt.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);
  const L = []; ini.forEach((a, i) => { const b = fn[i]; if (b !== undefined && a > 0.05 && b < LEN[k] - 0.05) L.push([a, b]); });
  return L;
}
// el final del silencio interno n.º i (donde arranca la frase siguiente)
const corte = (k, i = 0) => { const L = silencios(k); return L.length > i ? r2(L[i][1] - 0.02) : r2(LEN[k] * 0.45); };
const CORTE = { h1: corte("h1"), g4: corte("g4"), n7: corte("n7"), n7z: corte("n7", 1), r8: corte("r8"), r10: corte("r10"), h11: corte("h11"), r12: corte("r12"), g14: corte("g14"), g14z: corte("g14", 1), r15: corte("r15"), r16: corte("r16"), r18: corte("r18") };
// ---- parte 1 · 29 de diciembre, la cobranza ----
// P1 · cuadro 0: la oficina, Héctor en la cabecera del escritorio (de espaldas 3/4, con la tira de la calculadora), Rubén
// de frente; por el vidrio, el rincón · P1i inserto de la tira sobre "Menos las devoluciones." · P1r contraplano Rubén ·
// P1h el plano a dos otra vez: Héctor señala con el pulgar por el vidrio, sin darse vuelta
T.h1 = 0.1; T.p1i = r2(T.h1 + CORTE.h1 - 0.06); T.p1r = r2(fin("h1") + 0.04); T.r2 = r2(fin("h1") + 0.1);
T.p1h = r2(fin("r2") + 0.06); T.pulgar = r2(fin("r2") + 0.1); T.h3 = r2(fin("r2") + 0.52);
// P2 · la grúa: atraviesa el vidrio y baja al rincón (rótulos "¿De quién?" y "¿Nota de crédito? No")
T.p2 = r2(fin("h3") - 0.05); T.rotQuien = r2(T.p2 + 0.62); T.rotNota = r2(T.p2 + 0.78);
// P3 · Rubén en la baranda: vibra el celular, Graciela en altavoz · P3b de atrás de Rubén "¿Las del rincón?" · P3c push-in
// a la pila "Esas." · rótulo "Descontado este mes: − $ 84.000 · Notas de crédito: 0"
T.p3 = r2(T.p2 + 1.0); T.vibra = r2(T.p3 - 0.08); T.atiende = r2(T.p3 + 0.16); T.g4 = r2(T.p3 + 0.24);
T.p3b = r2(fin("g4") + 0.02); T.r5 = r2(fin("g4") + 0.1); T.p3c = r2(fin("r5") + 0.04); T.g6 = r2(fin("r5") + 0.1); T.rot84 = r2(T.g6 + 0.05);
// P4 · el pasillo: Nico frente al estante del aceite vacío (tablet "Stock: 0") · Rubén entra con el mate y señala el rincón
// ("Hay. En el rincón.", paneo a las diez cajas de aceite de la base) · P4d a dos "¿Eso cuenta?" · P4r la pausa y el
// primer plano "Cuenta. En contra." · rótulo "Aceite ×10: devuelto, descontado… y comprado otra vez"
T.p4 = r2(fin("g6") + 0.34); T.n7 = r2(T.p4 + 0.16); T.p4i = r2(T.n7 + CORTE.n7 - 0.05); T.p4b = r2(T.n7 + CORTE.n7z - 0.02); T.r8 = r2(fin("n7") + 0.14); T.paneo = r2(T.r8 + CORTE.r8 - 0.12);
T.p4d = r2(fin("r8") + 0.05); T.n9 = r2(fin("r8") + 0.12); T.p4r = r2(fin("n9") + 0.12); T.r10 = r2(fin("n9") + 0.62);
T.rotAceite = r2(T.r10 + CORTE.r10 - 0.04);
// P5 · la puerta de la oficina: Héctor yéndose ("Transferido $ 364.000") · P5r la pausa: Rubén mira por el vidrio ·
// "Al rincón." · P5c "Se descuenta solo.": Darío tira una caja arriba de la pila, la estrella se ladea · stinger
T.p5 = r2(fin("r10") + 0.38); T.h11 = r2(T.p5 + 0.2); T.p5r = r2(fin("h11") + 0.05); T.r12 = r2(fin("h11") + 0.72);
T.p5c = r2(T.r12 + CORTE.r12 - 0.1); T.tira = r2(T.p5c + 0.02); T.cae = r2(T.tira + 0.55); T.stinger = r2(fin("r12") + 0.04);
const P1 = r2(Math.max(fin("r12") + 0.3, T.cae + 0.3));
const NAR0 = -0.1;
const MAS_NAR = (() => { const txt = execSync(`ffmpeg -hide_banner -i assets/voice/nar.wav -af silencedetect=n=-38dB:d=0.06 -f null - 2>&1`).toString(); const fn = [...txt.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]).filter((x) => x < LEN.nar - 0.3); return fn.length ? fn.at(-1) : LEN.nar * 0.72; })();
const P2 = r2(P1 + Math.max(1.6, NAR0 + LEN.nar + 0.02));
// ---- parte 2 · el mismo 29 de diciembre, con el sistema ----
// Q1 · la rotisería: Graciela le saca una foto a la caja aplastada · Q1i el celular: la devolución D-118 en pasos
T.q1 = P2; T.g14 = r2(P2 + 0.28); T.foto = r2(T.g14 + CORTE.g14 - 0.12); T.q1i = r2(T.g14 + CORTE.g14z - 0.06);
T.ui1 = r2(T.q1i + 0.05); T.ui2 = r2(T.q1i + 0.3); T.ui3 = r2(T.q1i + 0.55); T.envia = r2(fin("g14") + 0.05); T.enviada = r2(T.envia + 0.16);
// Q2 · la vereda: el Ruso escanea cada caja (seis beeps) · Q2i "Retiradas 6 de 6 ✓" · Q2n el celular de Graciela: la nota
T.q2 = r2(T.enviada + 0.42); T.scan0 = r2(T.q2 + 0.08); T.q2i = r2(T.q2 + 0.78); T.q2n = r2(T.q2i + 0.42); T.nota = r2(T.q2n + 0.12);
// Q3 · la oficina, el monitor "Stock ajustado" · Q3a el pasillo (el plano de P4): Darío repone · "Jefe, no hay aceite.
// ¿Pido?" (MISMO audio) · "Hay. Volvió a la venta." · "¿Eso cuenta?" (MISMO) · "Cuenta. A favor."
T.q3m = r2(T.q2n + 0.9); T.st1 = r2(T.q3m + 0.12); T.st2 = r2(T.q3m + 0.34); T.st3 = r2(T.q3m + 0.6); T.st10 = r2(T.q3m + 0.72);
T.q3 = r2(T.q3m + 1.0); T.n7b = r2(T.q3 + 0.14); T.r15 = r2(fin("n7b") + 0.14); T.q3d = r2(fin("r15") + 0.04); T.n9b = r2(fin("r15") + 0.1); T.r16 = r2(fin("n9b") + 0.14);
// Q4 · el encuadre del cuadro 0: "Rubén, te pago. Menos las devoluciones." (MISMO) · "Ya están descontadas." · Q4i el
// celular de Héctor con el saldo → "Pagado ✓" · por el vidrio, el rincón vacío
T.q4 = r2(fin("r16") + 0.24); T.h1b = r2(T.q4 + 0.12); T.r17 = r2(fin("h1b") + 0.12); T.q4v = r2(T.r17 - 0.06); T.q4i = r2(T.r17 + 0.7); T.pagado = r2(fin("r17") + 0.12);
// Q5 · la puerta: "Y en enero te devuelvo el pan dulce que sobre." (MISMO) · "Cargalo. Se descuenta solo." · Q5m el monitor: el
// panel "Devoluciones · diciembre"
T.q5 = r2(T.pagado + 0.4); T.h11b = r2(T.q5 + 0.12); T.r18 = r2(fin("h11b") + 0.16); T.q5m = r2(T.r18 + CORTE.r18 - 0.1);
T.bar1 = r2(T.q5m + 0.1); T.bar2 = r2(T.q5m + 0.2); T.bar3 = r2(T.q5m + 0.3); T.v23 = r2(T.q5m + 0.55);
// C · Rubén a cámara en la baranda: "Comentá DEVOLUCIÓN y te mando cómo funciona para tu distribuidora."
T.c = r2(Math.max(fin("r18") + 0.36, T.v23 + 0.3)); T.r19 = r2(T.c + 0.0);   // (r2) el corte cae en la voz
T.palabra = r2(T.r19 + 0.1);
// (r2) Q4v: el rincón vacío por el vidrio sobre "Ya están descontadas."; el cierre corta en la voz y deja 0,12 s de cola
const DUR = Math.ceil((Math.ceil((T.r19 + LEN.r19 + 0.12) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(Math.max(T.r19 + 1.1, DUR - 1.7));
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
for (const [a, b] of Object.entries(ALIAS)) ENV[a] = ENV[b];
fs.writeFileSync("assets/tiempos3d.js", `// lo genera gen.mjs\nexport const DUR = ${DUR};\nexport const P1 = ${P1};\nexport const P2 = ${P2};\nexport const T = ${JSON.stringify(T)};\nexport const LEN = ${JSON.stringify({ ...LEN, ...Object.fromEntries(Object.entries(ALIAS).map(([a, b]) => [a, LEN[b]])) })};\nexport const CORTE = ${JSON.stringify(CORTE)};\nexport const ENV = ${JSON.stringify(ENV)};\nexport const LIMPIO = ${!!process.env.LIMPIO}; // sin burbujas ni rótulos (fondo de la portada)\nexport const VER = ${JSON.stringify(process.env.VER || "")};\n`);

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


// P1 · el rubro: "DISTRIBUIDORAS" enorme arriba, entero desde el cuadro 0; se va con el contraplano de Rubén
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p1r);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 40px; right: 40px; top: 60px; padding: 16px 0 22px; border-radius: 36px; background: ${NAVY}; border: 6px solid ${CR}; box-shadow: 12px 14px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 108px/1.12 "Lexend", sans-serif; letter-spacing: -0.055em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 12px; }
    P .sel b { position: absolute; inset: -10px 0 -6px; background: ${G}; border: 7px solid ${CR}; border-radius: 10px; }
    P .sel em { position: relative; font-style: normal; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>DISTRIBUIDORAS</em></span></div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips (la hora; dos renglones en la parte 2)
const CHIPS = [
  ["s01-chip", 0, T.p1r, "29 de diciembre", "Cobranza", 226],
  ["s13-chip", T.q1, T.q1i, "29 de diciembre", "Con el sistema", 70],
];
for (const [id, ini0, fin0, txt, dia, top] of CHIPS) {
  const ini = r2(ini0), dur = r2(fin0 - ini0);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: ${top}px; ${dia ? "" : "font-size: 50px; padding: 14px 24px 16px; border-width: 5px;"} } P .chip i { font-style: normal; font-size: 40px; font-weight: 800; color: ${G}; } P .chip small { display: block; margin-top: 10px; font: 800 46px/1 "Lexend", sans-serif; color: ${G}; }`,
    html: `      <div class="chip">${txt}${dia ? `<small>${dia}</small>` : ""}</div>`,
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
  const MAS = r2(Math.min(NAR0 + MAS_NAR - 0.04, 0.95));
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 700px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 150px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; white-space: nowrap; }
    P .linea.c { margin-top: 18px; }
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
        ${lin("c", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nA = qa(".linea.a .l").length;
      letras.forEach((l, i) => {
        const t0 = i < nA ? i * 0.03 : ${MAS} + (i - nA) * 0.035;
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.07, ease: "power2.in" }, ${r2(dur - 0.17)});   // se va con el iris (ronda 1: el iris arranca a P2 − 0,16)`,
  });
}
// C · "Comentá DEVOLUCIÓN" + "y te mando cómo funciona para tu distribuidora", debajo de la cara de Rubén
{
  const id = "s10-palabra", ini = T.palabra, dur = Math.ceil((DUR - T.palabra) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 70px; right: 70px; top: 960px; padding: 14px 10px 22px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 84px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 108px/1.12 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; margin-top: 6px; }
    P .sel b { position: absolute; inset: 6px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 10px; font: 700 50px/1.2 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>DEVOLUCIÓN</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu distribuidora</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 60 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 1 }, { scale: 1.06, duration: 0.14, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.5);`,
  });
}
// la línea chica final: qué es y la web
{
  const id = "s11-cierre", ini = T.cierre, dur = Math.ceil((DUR - T.cierre) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 60px; right: 60px; top: 1420px; padding: 12px 18px 16px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 48px/1.2 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.015em; white-space: nowrap; }
    P .b { margin-top: 8px; font: 800 60px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Un sistema para tus</div><div class="a">devoluciones</div><div class="b">scalerics.com</div></div>`,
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
const esCama = (f) => f.startsWith("bgm/") || /calle|pajaro|omnibus|cafeteria|chisporroteo|motor-bajo|olas|viento|murmullo|zumbido|bsb-camion/.test(f);
const S = [];
const DEJA_Q3 = [0.45, 1.5, 2.6, 3.7];   // (r1) Darío apoya cada caja (tres.js usa los mismos)
const s = (f, t, db, o = {}) => S.push([f, r2(t), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.3), r2(t + LEN[f] + 0.4)]); };
const tel = { tel: true };   // la voz del otro lado del teléfono (cuando no se lo ve)
const vibra = (t, techo = -40, dur = 0.6) => s("sfx/vibra.wav", t, 0, { techo, dur, fin: 0.12 });
const noti = (t, techo = -38) => { s("sfx/vibra.wav", t - 0.2, 0, { techo: techo - 2, dur: 0.5, fin: 0.1 }); s("sfx/notification.mp3", t - 0.05, 0, { techo, dur: 0.35, fin: 0.12 }); };
const ding = (t, techo = -39) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -40) => s("sfx/click-soft.mp3", t, 0, { techo });
let nWh = 0; const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t, 0, { techo, vel: [1.0, 0.86, 1.18, 0.93, 1.1][nWh++ % 5] });
const pasos = (a, b, techo = -46, cada = 0.3) => { for (let t = a, i = 0; t < b; t += cada, i++) s(`sfx/paso-${i % 5}.wav`, t, 0, { techo }); };
const calle = (a, b, techo = -44) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 2.0, dur: r2(b - a), fi: 0.06, fin: 0.08, techo, lp: 2200 });
const oficina = (a, b, techo = -48) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 6.0, dur: r2(b - a), fi: 0.06, fin: 0.06, techo, lp: 900 });
const deposito = (a, b, techo = -47) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 3.0, dur: r2(b - a), fi: 0.06, fin: 0.06, techo, lp: 700 });
const viento = (a, b, techo = -46) => s("sfx/bsb-viento.wav", a, 0, { loop: true, desde: 2.0, dur: r2(b - a), fi: 0.3, fin: 0.25, techo, lp: 1500 });
const rueda = (a, b, techo = -50) => s("sfx/bsb-rueditas.wav", a, 0, { desde: 0.5, dur: r2(b - a), fi: 0.15, fin: 0.12, techo, lp: 800, vel: 0.8 });
const golpecito = (t, techo = -45, extra = 0) => s("sfx/k-book_place_1.wav", t, 0, { techo, vel: 1.3, extra });   // extra: dB sobre el techo general (-38)
const tic = (t, techo = -45) => s("sfx/k-tick-1.wav", t, 0, { techo });
const deposito2 = (a, b, techo = -50) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 9.0, dur: r2(b - a), fi: 0.06, fin: 0.06, techo, lp: 500 });   // la nave de noche
const lapicera = (t, d = 0.32, techo = -44) => s("sfx/bsb-fibron.wav", t, 0, { desde: 0.9, dur: d, fi: 0.02, fin: 0.06, techo, hp: 900, vel: 1.25 });
const papel = (t, techo = -45, d = 0.35) => s("sfx/papel.wav", t, 0, { techo, dur: d, fin: 0.08 });
const murmullo = (a, b, techo = -47) => s("sfx/bsb-murmullo.wav", a, 0, { loop: true, desde: 1.0, dur: r2(b - a), fi: 0.06, fin: 0.08, techo, lp: 2500 });
const spiedo = (a, b, techo = -49) => s("sfx/chisporroteo.wav", a, 0, { loop: true, desde: 0.5, dur: r2(b - a), fi: 0.06, fin: 0.08, techo });
const cajaG = (t, techo = -40, vel = 1) => s("sfx/bsb-caja.wav", t, 0, { techo, vel });
const tela = (t, techo = -47, vel = 1.1) => s("sfx/k-cloth_1.wav", t, 0, { techo, vel });
// ---- parte 1 ----
s("bgm/pizzicato-lleno.wav", 0, 0, { dur: r2(P1 + 0.05), fin: 0.3, techo: -40, duck: [[r2(fin("r2") - 0.1), r2(T.h3 + 0.3), 0.85], [r2(fin("n9") - 0.1), r2(T.r10 + 0.3), 0.85], [r2(fin("h11") - 0.1), r2(T.r12 + 0.3), 0.85]] });   // casi nada en las tres pausas antes de los remates (no se corta seca)
oficina(0, T.p2 + 0.3, -48);
voz("h1", T.h1, 0);
whoosh(T.p1i - 0.03, -47); papel(T.p1i + 0.04, -45, 0.3);
whoosh(T.p1r - 0.03, -47); voz("r2", T.r2, -1);
whoosh(T.p1h - 0.03, -48); tela(T.pulgar + 0.05, -46); voz("h3", T.h3, 0);
// P2: la grúa por el vidrio hasta el rincón; el cartón cruje al llegar; los dos rótulos
s("sfx/whoosh.mp3", T.p2 - 0.05, 0, { techo: -41, vel: 0.85 });
deposito(T.p2, P1, -47);
cajaG(T.p2 + 0.78, -40, 0.85); cajaG(T.p3 - 0.1, -38, 0.95);   // (r2) la grúa se asienta con un golpe de caja   // (r1) la revelación del rincón suena pop(T.rotQuien + 0.02, -44); pop(T.rotNota + 0.02, -45);
// P3: la baranda, vibra, altavoz
vibra(T.vibra, -40, 0.3); toque(T.atiende, -43);
voz("g4", T.g4, 0, tel);
whoosh(T.p3b - 0.03, -48); voz("r5", T.r5, -1);
s("sfx/whoosh.mp3", T.p3c - 0.04, 0, { techo: -45, vel: 1.1 }); voz("g6", T.g6, 1, tel); pop(T.rot84 + 0.02, -43);
// P4: el pasillo, la tablet, el mate que señala, el paneo, la pausa, el remate
whoosh(T.p4 - 0.03, -46); toque(T.p4 + 0.06, -44); s("sfx/k-tick-1.wav", T.p4 + 0.1, 0, { techo: -44 });
voz("n7", T.n7, 0); whoosh(T.p4i - 0.03, -48); s("sfx/k-tick-1.wav", T.p4i + 0.1, 0, { techo: -44 }); whoosh(T.p4b - 0.03, -49);
pasos(T.r8 - 0.6, T.r8 - 0.05, -50, 0.28); voz("r8", T.r8, -1); tela(T.r8 + 0.05, -46);
s("sfx/whoosh-short.mp3", T.paneo, 0, { techo: -47, vel: 0.8 });
whoosh(T.p4d - 0.03, -48); voz("n9", T.n9, 0);
whoosh(T.p4r - 0.03, -49); voz("r10", T.r10, -1); pop(T.rotAceite + 0.02, -43);
// P5: la puerta, la transferencia, la pausa, la caja que vuela, el stinger
s("sfx/puerta-abre.wav", T.p5 - 0.02, 0, { techo: -44, dur: 0.9, fin: 0.2 }); noti(T.p5 + 0.12, -45);
voz("h11", T.h11, 0);
whoosh(T.p5r - 0.03, -49); s("sfx/sorbo.wav", T.p5r + 0.15, 0, { techo: -46, dur: 0.45, fin: 0.1 });
voz("r12", T.r12, -1);
whoosh(T.p5c - 0.03, -47); tela(T.tira, -45, 0.9); s("sfx/whoosh-short.mp3", T.tira + 0.12, 0, { techo: -46, vel: 0.75 });
cajaG(T.cae, -38, 0.92); cajaG(T.cae + 0.09, -44, 1.15); s("sfx/campanita.wav", T.cae + 0.06, 0, { techo: -47, dur: 0.6, fin: 0.3 });
s("sfx/stinger.wav", T.stinger, 0, { techo: -33, dur: 0.8, fin: 0.25 });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -39, vel: 0.8 });
s("voice/nar.wav", P1 + NAR0, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 + NAR0 - 0.3), r2(P1 + NAR0 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.12, 0.4, MAS_NAR + NAR0, MAS_NAR + NAR0 + 0.25]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.28, 0, { techo: -38, vel: 1.15 });
// ---- parte 2 ----
s("bgm/pizzicato-lleno.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(T.c - P2 + 0.3), fi: 0.5, fin: 0.1, techo: -38.5 });
s("bgm/pizzicato-lleno.wav", T.c - 0.05, 0, { desde: 8.0, dur: r2(DUR - T.c + 0.05), fi: 0.1, fin: 0.6, techo: -38 });
// Q1: la rotisería (murmullo y spiedo), la foto, el celular
murmullo(P2, T.q2, -48); spiedo(P2, T.q2, -50);
voz("g14", T.g14, 0);
s("sfx/bsb-foto.wav", T.foto, 0, { techo: -40 });
whoosh(T.q1i - 0.03, -47); for (const t of [T.ui1, T.ui2, T.ui3, T.envia]) toque(t, -44); ding(T.enviada, -41);
// Q2: la vereda (calle, el camión en ralentí), seis beeps, la nota de crédito
calle(T.q2, T.q2n, -45); s("sfx/bsb-camion.wav", T.q2, 0, { loop: true, desde: 1.0, dur: r2(T.q2n - T.q2), fi: 0.05, fin: 0.08, techo: -49, lp: 900 });
whoosh(T.q2 - 0.03, -46); for (let i = 0; i < 6; i++) s("sfx/scan.mp3", T.scan0 + i * 0.11, 0, { techo: -43, dur: 0.12, fin: 0.03 });
whoosh(T.q2i - 0.03, -47); ding(T.q2i + 0.08, -44);
murmullo(T.q2n, T.q3m, -48); whoosh(T.q2n - 0.03, -48); noti(T.nota, -42);
// Q3: el monitor (un tic por renglón, ding en 0 → 10) y el pasillo (Darío apoya las cajas)
oficina(T.q3m, T.q3, -49);
whoosh(T.q3m - 0.03, -45); for (const t of [T.st1, T.st2, T.st3]) s("sfx/k-tick-1.wav", t, 0, { techo: -42 }); ding(T.st10, -42);
deposito(T.q3, T.q4, -47);
whoosh(T.q3 - 0.03, -49); voz("n7", T.n7b, 0);
for (const d of DEJA_Q3) cajaG(T.q3 + d, -46, 1.1);
voz("r15", T.r15, -1);
whoosh(T.q3d - 0.03, -48); voz("n9", T.n9b, 0);
voz("r16", T.r16, -1);
// Q4: el encuadre del cuadro 0, el saldo, "Pagado ✓"
oficina(T.q4, T.c, -49);
whoosh(T.q4 - 0.03, -46); voz("h1", T.h1b, 0); whoosh(T.q4v - 0.03, -48);
voz("r17", T.r17, -1);
whoosh(T.q4i - 0.03, -48); noti(T.q4i + 0.12, -45); s("sfx/sello.wav", T.pagado, 0, { techo: -40 });
// Q5: la puerta, el panel del mes
s("sfx/puerta-abre.wav", T.q5 - 0.02, 0, { techo: -46, dur: 0.8, fin: 0.2 });
voz("h11", T.h11b, 0);
voz("r18", T.r18, -1);
whoosh(T.q5m - 0.03, -47); for (const t of [T.bar1, T.bar2, T.bar3]) s("sfx/k-tick-1.wav", t, 0, { techo: -43 }); ding(T.v23, -41);
// C: Rubén a cámara en la baranda
deposito(T.c, DUR, -48);
whoosh(T.c - 0.03, -46);
voz("r19", T.r19, -1);
pop(T.palabra + 0.02, -42);
pop(T.cierre + 0.05, -44);
for (const t of [0, T.q1]) s("sfx/k-tick-1.wav", t + 0.02, 0, { techo: -46, vel: 0.9 });   // los chips
// pop suave en la entrada de cada burbuja
for (const t of [T.h1, T.r2, T.h3, T.g4, T.r5, T.g6, T.n7, T.r8, T.n9, T.r10, T.h11, T.r12, T.g14, T.n7b, T.r15, T.n9b, T.r16, T.h1b, T.r17, T.h11b, T.r18]) pop(t - 0.04, -47);
// la cama se agacha bajo la voz
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => a >= x[1] - 0.5 && b <= x[1] + (x[3].dur ?? 99) + 0.5).map(([a, b]) => [a, b, 0.12])]; }   // (r1) la cama ~+2,5 dB bajo la voz (antes 0,35)
// los tramos SIN voz: la cama más abajo (k = HUECO_K) para que los efectos manden y los huecos queden ≤ -31 LUFS
const HUECO_K = Number(process.env.HUECO_K ?? 0.6);
{
  const V = VOZ.slice().sort((a, b) => a[0] - b[0]); const libres = []; let c = 0;
  for (const [a0, b0] of V) { const a = a0 + 0.45, b = b0 - 0.25; if (a > c + 0.25) libres.push([c, a]); c = Math.max(c, b); } if (DUR > c + 0.25) libres.push([c, DUR]);
  const kHueco = (a, b) => (a >= T.enviada - 0.6 && b <= T.q3 + 0.6) || (a >= T.p2 - 0.6 && b <= T.p3 + 0.6) ? (a >= T.enviada - 0.6 ? 0.2 : 0.5) : HUECO_K;   // (r2) en la solución la cama SUBE (tramo de cama musical, ~-28 LUFS)   // (r1) sin pozo en la solución ni en la revelación del rincón
  for (const x of S) if (esCama(x[0]) && !x[3].sinDuck && !x[3].sinHueco) x[3].duck = [...(x[3].duck || []), ...libres.filter(([a, b]) => b > x[1] && a < x[1] + (x[3].dur ?? 99)).map(([a, b]) => [a - 0.05, b + 0.05, kHueco(a, b), 0.12])];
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
const CAMA = Number(process.env.CAMA ?? 11);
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
    if (o.tel) c += ",highpass=f=350,highpass=f=350,lowpass=f=3200,lowpass=f=3200,equalizer=f=1700:t=q:w=1:g=3,volume=1dB";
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
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-bus.wav", "-af", `volume=${gan}dB,alimiter=limit=0.75:attack=1:release=50:level=false,atrim=duration=${DUR}`, "-ar", "48000", "-c:a", "pcm_s16le", "assets/audio/mezcla.wav"]);
    const I = medirI("assets/audio/mezcla.wav");
    if (Math.abs(OBJ - I) <= 0.1) break;   // (r3) 0,1 LU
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
const ROT = r2(P1), IRIS = r2(P2 - 0.09);   // arranca cuando el texto del cartel ya se fue (P2 − 0,10)
const IRIS_C = "540px 1000px";   // el iris abre sobre la caja aplastada del mostrador
fs.writeFileSync("index.html", `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      @font-face { font-family: "Lexend"; font-weight: 100 900; font-display: block; src: url("assets/fonts/Lexend-var.woff2") format("woff2"); }
      @font-face { font-family: "Caveat"; font-weight: 400 700; font-display: block; src: url("assets/fonts/Caveat-var.woff2") format("woff2"); }
      @font-face { font-family: "Plex Mono"; font-weight: 600; font-display: block; src: url("assets/fonts/IBMPlexMono-600.woff2") format("woff2"); }
      #precarga3 { position: absolute; left: -9999px; font: 600 40px "Plex Mono"; }
      #precarga { position: absolute; left: -9999px; font: 800 40px "Lexend"; }
      #precarga2 { position: absolute; left: -9999px; font: 700 40px "Caveat"; }
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { width: 1080px; height: 1920px; overflow: hidden; background: #16243d; }
      #root { position: relative; width: 1080px; height: 1920px; overflow: hidden; background: #16243d; }
      #fondo { position: absolute; inset: 0; background: #16243d; z-index: 0; }
      #capa3d { position: absolute; inset: 0; width: 1080px; height: 1920px; z-index: 2; transform-origin: 540px 960px; }
      #tres { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; display: block; }
      .scene { position: absolute; inset: 0; width: 100%; height: 100%; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${DUR}" data-width="1080" data-height="1920">
      <div id="precarga">Distribuidoras</div>
      <div id="precarga2">devol.</div>
      <div id="precarga3">412.000</div>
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
      // corte seco al cartel; la parte 2 entra por un iris
      tl.set("#capa3d", { opacity: 0 }, ${ROT});
      tl.set("#capa3d", { scale: 1, rotation: 0, opacity: 1, clipPath: "circle(0px at ${IRIS_C})" }, ${r2(ROT + 0.27)});
      tl.fromTo("#capa3d", { clipPath: "circle(0px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.09, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 - 0.02)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · cartel ${r2(P2 - P1)} · P2 ${P2} · cierre ${T.c} (${r2(DUR - T.c)} s) · parte 2 + cierre ${r2(DUR - P2)} s (${((100 * (DUR - P2)) / DUR).toFixed(1)} %)`);
console.log(JSON.stringify(LEN));
