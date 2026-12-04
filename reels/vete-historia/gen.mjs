// Genera todo vete-historia desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, y las envolventes de
//     las voces (bocas)
//   - compositions/*.html: la capa plana de arriba (el rubro del cuadro 0, el cartel "Una historia clínica más
//     tarde…", "Comentá FICHA" y la línea chica final); las burbujas, chips y rótulos son 3D pegados a la cámara
//     (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: música, ambiente, SFX y voces mezclados con ffmpeg (techo por efecto)
// Formato completo (como vete-castracion): parte 1 (0 a P1), el cartel (P1 a P2, HTML debajo del canvas) y la parte 2
// (P2 a DUR, la solución funcionando, con el cierre adentro).
// LIMPIO=1 node gen.mjs: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además escribe stems voz / resto.
// SINAUDIO=1: no rehace la mezcla.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, partes/procesar.sh): f1 Fede "¿Es alérgico a algo?" (P1 y Q1) · v2 Vero "Eso lo sabe Inés." · f3
// "¿Esto dice 'alérgico' o 'alegre'?" · b4 Bruno "Eso lo sabe Inés." · i5 Inés "¡¿Qué?! ¡Hay viento!" · b6 "¿Toto es
// alérgico a algo?" · i7 "¡Está en la ficha!" · f8 "Hay una mancha de mate." · f9 "Le hacemos todo de nuevo." · nar ·
// v11 "Eso lo sa…" · f12 "Al pollo." · f13 "Y alegre." · v14 "¡Ay, ya me llegó!" · f15 "Bruno. Pollo no." · i16 "Comentá
// FICHA y te mando cómo funciona para tu veterinaria."
const VOCES = ["f1", "v2", "f3", "b4", "i5", "b6", "i7", "f8", "f9", "v11", "f12", "f13", "v14", "f15", "i16"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const T = {};
// ---- parte 1 ----
// P1 · cuadro 0, sábado 10:15, el consultorio: Toto en la mesa con el hocico hinchado, Vero, Fede (se saca el
// estetoscopio de las orejas) · "¿Es alérgico a algo?" · P1b contraplano de Vero: "Eso lo sabe Inés." (chip: la Dra. Inés
// de vacaciones)
T.saca = 0.15; T.f1 = 0.35;
T.p1b = r2(T.f1 + LEN.f1 + 0.05); T.v2 = r2(T.p1b + 0.1); T.vac = r2(T.v2 + LEN.v2 - 0.35);
// P2 · Bruno entra por la puerta con la ficha de cartón y el inalámbrico; se la da a Fede · P2f por encima del hombro de
// Fede: la ficha, "¿Esto dice 'alérgico' o 'alegre'?" (Toto ladea la cabeza con "alegre") · P2b Bruno: "Eso lo sabe Inés."
// (se encoge de hombros y marca)
T.p2 = r2(T.v2 + LEN.v2 + 0.1); T.da = r2(T.p2 + 0.45);
T.p2f = r2(T.da + 0.35); T.f3 = r2(T.p2f + 0.08); T.o = r2(T.f3 + 1.65); T.alegre = r2(T.f3 + 2.0);   // (r1) f3 nueva (03-fede-e, atempo 1,1)
T.p2b = r2(T.f3 + LEN.f3 + 0.08); T.b4 = r2(T.p2b + 0.1); T.marca = r2(T.b4 + LEN.b4 + 0.02);
// P3 · la playa: el celular vibra en la heladerita ("BRUNO · llamando"), la cámara se abre, Inés atiende con viento ·
// "¡¿Qué?! ¡Hay viento!" · P3b Bruno al teléfono: "¿Toto es alérgico a algo?" · P3c Inés: "¡Está en la ficha!"
T.p3 = r2(T.marca + 0.15); T.atiende = r2(T.p3 + 0.45); T.i5 = r2(T.p3 + 0.85);
T.p3b = r2(T.i5 + LEN.i5 + 0.1); T.b6 = r2(T.p3b + 0.1);
T.p3c = r2(T.b6 + LEN.b6 + 0.08); T.i7 = r2(T.p3c + 0.1);
// P4 · corte seco a la ficha (el aro de mate sobre "Alergias:") · la música se corta · pausa · P4f Fede: "Hay una mancha
// de mate." · P4b la playa: Inés apoya el mate en la arena
T.p4 = r2(T.i7 + LEN.i7 + 0.08); T.p4f = r2(T.p4 + 0.68); T.f8 = r2(T.p4f + 0.12);
T.p4b = r2(T.f8 + LEN.f8 + 0.12); T.apoya = r2(T.p4b + 0.05);
// P5 · el remate del remate: Fede deja la ficha · "Le hacemos todo de nuevo." · los rótulos del costo · Toto ladra contento
T.p5 = r2(T.p4b + 0.7); T.deja = r2(T.p5 + 0.05); T.f9 = r2(T.p5 + 0.25);
T.rot = [r2(T.f9 + LEN.f9 + 0.05), r2(T.f9 + LEN.f9 + 0.5)]; T.ladra = r2(T.rot[1] + 0.5);   // (r1) dos rótulos: 40 minutos · sala de espera llena
const P1 = r2(T.ladra + 0.6);   // termina la parte 1 (arranca el cartel)
const P2 = r2(P1 + Math.max(2.3, LEN.nar + 0.08));
// ---- parte 2 ----
// Q1 · el mismo sábado 10:15, el mismo encuadre: Fede con el celular · "¿Es alérgico a algo?" (el mismo audio) · Q1b Vero:
// "Eso lo sa…" · Q1c Fede, mirando el celular: "Al pollo." (Vero con la boca abierta)
T.q1 = P2; T.f1b = r2(P2 + 0.3);
T.q1b = r2(T.f1b + LEN.f1 + 0.06); T.v11 = r2(T.q1b + 0.08);
T.q1c = r2(T.v11 + LEN.v11 + 0.04); T.f12 = r2(T.v11 + LEN.v11 + 0.1);   // (r2) "Al pollo." 0,1 s después del corte: se oyen dos voces
// Q2 · la historia clínica en el celular (inserto): ALERGIA: POLLO · "Y alegre." (Carácter: alegre se prende) · Toto ladra
// · desliza a "Consultas y estudios": el estudio del 3 nov · $ 2.800 → $ 0
T.q2 = r2(T.f12 + LEN.f12 + 0.3); T.f13 = r2(T.q2 + 0.6); T.ladra2 = r2(T.f13 + LEN.f13 + 0.08);
T.desliza = r2(T.ladra2 + 0.35); T.escribe = r2(T.desliza + 0.5); T.gira = r2(T.desliza + 1.05);
// Q3 · Enviar receta (toque → Enviada ✓) · Q3v el celular de Vero vibra: la receta · "¡Ay, ya me llegó!" · 40 → 12
T.q3 = r2(T.gira + 0.85); T.toca = r2(T.q3 + 0.5); T.enviada = r2(T.toca + 0.15);
T.q3i = r2(T.enviada + 0.4); T.vibra2 = r2(T.q3i + 0.08); T.q3v = r2(T.q3i + 1.0); T.v14 = r2(T.q3v + 0.1); T.min = r2(T.v14 + LEN.v14 + 0.05);   // Q3i el chat de Vero (inserto) · Q3v su cara
// Q4 · la playa: el celular de Inés se ilumina SIN sonar · lo mira, sonríe, lo da vuelta y toma mate
T.q4 = r2(T.min + 0.85); T.ilumina = r2(T.q4 + 0.2); T.mira = r2(T.q4 + 0.8); T.daVuelta = r2(T.q4 + 1.35); T.toma = r2(T.q4 + 1.9);
// Q5 · el remate de la parte 2: Bruno abre la bolsita PREMIOS · POLLO y le acerca uno a Toto · "Bruno. Pollo no." · lo
// guarda; Toto lo mira ofendido
T.q5 = r2(T.q4 + 2.4); T.bolsa = r2(T.q5 + 0.15); T.acerca = r2(T.q5 + 0.55); T.f15 = r2(T.q5 + 0.95); T.pollo = r2(T.f15 + 1.0);   // (r1) "¡Pollo, no!" arranca a 1,03 s de la toma
T.congela = r2(T.f15 + 0.2); T.guarda = r2(T.f15 + LEN.f15 + 0.05);
// C · Inés a cámara en la playa: "Comentá FICHA…"
T.c = r2(T.guarda + 0.5); T.i16 = r2(T.c + 0.06); T.palabraR = r2(T.i16 + 0.36);
const DUR = Math.ceil((Math.ceil((T.i16 + LEN.i16 + 0.15) * 30) / 30) * 1e4) / 1e4;   // (r1) tarjeta ~3 s
T.cierre = r2(T.palabraR + 0.3);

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
// con el corte al contraplano de Vero (P1b)
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p1b - 0.02);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 30px; right: 30px; top: 150px; padding: 30px 6px 30px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; }
    P .tx { font: 900 120px/1.06 "Lexend", sans-serif; letter-spacing: -0.045em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; margin-top: 8px; }
    P .sel b { position: absolute; inset: -14px 0 -6px; background: ${G}; border: 7px solid ${NAVY}; border-radius: 10px; }
    P .sel em { position: relative; font-style: normal; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>VETERINARIAS</em></span></div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);
      tl.to(q(".caja"), { y: -420, duration: 0.22, ease: "power2.in" }, ${r2(dur - 0.24)});`,
  });
}

// el cartel "Una historia clínica más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas.
// No dice "Scalerics". "más tarde…" entra cuando el narrador dice "más".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabra = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabra).join('<span class="esp"></span>')}</span>`;
  const MAS = Number(process.env.MAS ?? 1.2);   // "más" en la voz del narrador (desde P1 - 0,05)
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 640px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 128px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.b { font-size: 118px; margin-top: 12px; }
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
        ${lin("a", ["Una", "historia"])}
        ${lin("b", ["clínica"])}
        ${lin("c", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nA = qa(".linea.a .l").length, nAB = qa(".linea.a .l, .linea.b .l").length;
      letras.forEach((l, i) => {
        const t0 = i < nA ? i * 0.03 : i < nAB ? 0.55 + (i - nA) * 0.025 : ${MAS} + (i - nAB) * 0.03;   // "clínica" con la voz; "más tarde…" cuando el narrador dice "más"
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.08, ease: "power2.in" }, ${r2(dur - 0.4)});`,
  });
}

// C · "Comentá FICHA" + "y te mando cómo funciona para tu veterinaria", debajo de la cara de Inés (en la playa)
{
  const id = "s05-palabra", ini = r2(T.palabraR - 0.04), dur = r2(DUR - ini + 0.1);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 50px; right: 50px; top: 1180px; padding: 14px 10px 20px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 86px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 150px/1.1 "Lexend", sans-serif; letter-spacing: -0.03em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; margin-top: 6px; }
    P .sel b { position: absolute; inset: 8px 0 -6px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 14px; font: 700 46px/1.2 "Lexend", sans-serif; color: ${NAVY}; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>FICHA</em></span></div><div class="c">y te mando cómo funciona<br>para tu veterinaria</div></div>`,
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
    P .caja { position: absolute; left: 60px; right: 60px; top: 1640px; padding: 12px 22px 16px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 42px/1.22 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; }
    P .b { margin-top: 8px; font: 800 62px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Historia clínica en el celular</div><div class="a">de todo tu equipo</div><div class="b">scalerics.com</div></div>`,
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
const pasos = (a, b, n, techo = -41) => { for (let i = 0; i < n; i++) s(`sfx/paso-${i % 5}.wav`, a + ((b - a) * i) / n, 0, { techo, lp: 2500 }); };
const tic = (t, techo = -42, k = 0) => s(["sfx/k-tick-1.wav", "sfx/k-tick-2.wav", "sfx/k-tick-4.wav"][k % 3], t, 0, { techo, hp: 900 });
const ding = (t, techo = -35) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -33) => s("sfx/click-soft.mp3", t, 0, { techo });
const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t - 0.06, 0, { techo });
const rotS = (t) => { pop(t, -40); tic(t + 0.05, -40, 1); };
// la playa: olas (siempre) y viento (fuerte en la parte 1, suave en la 2 y el cierre). BigSoundBank CC0 (fuentes.md)
const playa = (a, b, viento = -36, olas = -38) => { const d = r2(b - a); s("sfx/bsb-olas.wav", a, 0, { desde: r2((a * 0.37) % 3), dur: d, fi: 0.05, fin: 0.08, techo: olas }); if (viento) s("sfx/bsb-viento.wav", a, 0, { desde: r2((a * 0.53) % 4), dur: d, fi: 0.05, fin: 0.08, techo: viento }); };
const consultorio = (a, b, techo = -52) => s("sfx/zumbido-lazo.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.05, fin: 0.08, techo, lp: 900 });
// ---- parte 1 ----
s("bgm/pizzicato.wav", 0, 0, { loop: true, dur: r2(T.p4 + 0.02), fin: 0.03, techo: -30 });   // (r1) +6 dB: que el corte seco se note   // se corta seca en la ficha (P4)
s("bgm/pizzicato.wav", T.p5, 0, { loop: true, desde: 2.0, dur: r2(P1 - T.p5 + 0.05), fi: 0.15, fin: 0.3, techo: -30 });
consultorio(0, T.p3); consultorio(T.p3b, T.p3c); consultorio(T.p4, T.p4b, -48); consultorio(T.p5, P1);
// P1 · el estetoscopio, los rótulos, la pregunta, el contraplano
s("sfx/k-cloth_1.wav", T.saca, 0, { techo: -42, dur: 0.35, fin: 0.1 });
pop(0.65, -44); pop(0.95, -44);
voz("f1", T.f1, -1);
voz("v2", T.v2, -1);
pop(T.vac, -42);
// P2 · Bruno entra (pasos), le da la ficha (papel), el push-in a la ficha, "Eso lo sabe Inés.", marca el teléfono
pasos(T.p2 - 0.1, T.da - 0.05, 3, -44);
s("sfx/bsb-papel.wav", T.da, 0, { desde: 0.2, dur: 0.5, fin: 0.12, techo: -40 });
whoosh(T.p2f, -46);
voz("f3", T.f3, -1);
s("sfx/k-tick-2.wav", T.alegre + 0.1, 0, { techo: -46 });   // Toto ladea la cabeza
voz("b4", T.b4, -1);
for (let i = 0; i < 3; i++) s("sfx/key-press.mp3", T.marca + i * 0.09, 0, { techo: -42 });
s("sfx/bsb-ring.wav", T.marca + 0.3, 0, { techo: -40, dur: 0.35, fin: 0.08, hp: 300, lp: 3300 });
// P3 · la playa: el celular vibra en la heladerita, atiende, el viento
s("sfx/whoosh.mp3", T.p3 - 0.08, 0, { techo: -44 });
playa(T.p3, T.p3b, -35, -37);
s("sfx/vibra.wav", T.p3 + 0.02, 0, { techo: -35, dur: 0.5, fin: 0.1 });
toque(T.atiende, -40);
voz("i5", T.i5, -1);
whoosh(T.p3b, -46); voz("b6", T.b6, -1);
whoosh(T.p3c, -46); playa(T.p3c, T.p4, -35, -37); voz("i7", T.i7, -1);
// P4 · corte seco a la ficha: sin música; el tic del papel; "Hay una mancha de mate."; P4b el mate en la arena
s("sfx/k-page-turn.wav", T.p4 + 0.05, 0, { techo: -44, dur: 0.3, fin: 0.1 });
voz("f8", T.f8, -1);
playa(T.p4b, T.p5, -40, -38); s("sfx/bsb-bolsa-piso.wav", T.apoya + 0.4, 0, { techo: -44 });
// P5 · la ficha sobre la mesa, "Le hacemos todo de nuevo.", los rótulos, Toto ladra
s("sfx/k-book_place_1.wav", T.deja + 0.2, 0, { techo: -40 });
voz("f9", T.f9, -1);
T.rot.forEach((t) => rotS(t));
s("sfx/ladrido-golden_fs146343_1.wav", T.ladra, 0, { techo: -34, pico: -10 });   // con la música y el piso, -31,5 pasaba el techo
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -46 });
s("sfx/stinger.wav", P1 + 0.03, 0, { techo: -42, dur: 0.6, fin: 0.25 });
s("voice/narrador.wav", P1 + 0.05, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.05 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.3, fin: 0.3, techo: -38, sinDuck: true });
for (const d of [0.12, 0.4, 0.62, 1.2]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -42 });
// ---- parte 2 ----
s("bgm/pizzicato.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(DUR - P2), fi: 0.9, fin: 0.5, techo: -30, duck: [[T.gira - 0.4, T.q3 + 0.8, 0.3]] });
consultorio(P2, T.q4); consultorio(T.q5, T.c);
// Q1 · "¿Es alérgico a algo?" (el mismo audio), "Eso lo sa…", el toque en el celular, "Al pollo."
voz("f1", T.f1b, -1);
voz("v11", T.v11, -1);
toque(T.q1c - 0.05, -40); voz("f12", T.f12, -1);
// Q2 · el inserto de la historia clínica: "Y alegre.", el ladrido, desliza, la fila nueva, $ 2.800 → $ 0
whoosh(T.q2, -46); ding(T.f13 + 0.35, -40);
voz("f13", T.f13, -1);
s("sfx/ladrido-golden_fs146343_2.wav", T.ladra2, 0, { techo: -33, pico: -12 });
s("sfx/whoosh-short.mp3", T.desliza, 0, { techo: -46, vel: 1.3 });
for (let i = 0; i < 5; i++) s("sfx/key-press.mp3", T.desliza + 0.15 + i * 0.08, 0, { techo: -46 });
s("sfx/whoosh-short.mp3", T.gira - 0.05, 0, { techo: -44, vel: 1.4 }); ding(T.gira + 0.25, -36);
// Q3 · Enviar receta: el toque, el envío, el celular de Vero vibra y suena, "¡Ay, ya me llegó!", 40 → 12
toque(T.toca, -36); s("sfx/whoosh-short.mp3", T.enviada, 0, { techo: -46, vel: 1.2 });
whoosh(T.q3i, -46);
s("sfx/vibra.wav", T.vibra2, 0, { techo: -41, dur: 0.4, fin: 0.1 }); s("sfx/notification.mp3", T.vibra2 + 0.1, 0, { techo: -40, dur: 0.35, fin: 0.12 });
voz("v14", T.v14, -1);
rotS(T.min); ding(T.min + 0.35, -38);
// Q4 · la playa, sin viento fuerte: el celular se ilumina SIN sonar (el chiste), lo da vuelta, el sorbo de mate
s("sfx/whoosh.mp3", T.q4 - 0.08, 0, { techo: -46 });
playa(T.q4, T.q5, -44, -37);
s("sfx/k-plastico.wav", T.daVuelta + 0.2, 0, { techo: -44 });
s("sfx/sorbo.wav", T.toma + 0.25, 0, { techo: -40 });
pop(T.mira + 0.1, -44);
// Q5 · la bolsita de premios (papel), Toto olfatea, "Bruno. Pollo no.", la guarda
whoosh(T.q5, -46);
s("sfx/bsb-papel.wav", T.bolsa, 0, { desde: 0.2, dur: 0.6, fin: 0.12, techo: -40 });
s("sfx/bsb-olfateo.wav", T.acerca + 0.15, 0, { dur: 0.38, fin: 0.08, techo: -40 });
voz("f15", T.f15, -1);
s("sfx/bsb-papel.wav", T.guarda - 0.1, 0, { desde: 0.25, dur: 0.4, fin: 0.12, techo: -42 });
// C · Inés a cámara en la playa: olas y viento muy bajos; la tarjeta y la línea chica
s("sfx/whoosh.mp3", T.c - 0.08, 0, { techo: -46 });
playa(T.c, DUR, -48, -42);
voz("i16", T.i16, -1);
pop(T.palabraR - 0.02, -38);
pop(T.cierre + 0.05, -44);
// la cama +4 dB (nunca por encima del techo)
for (const x of S) { const [f, , , o] = x; if (o.voz || o.libre) continue; if (f.startsWith("bgm/")) o.techo = Math.min(TECHO, (o.techo ?? TECHO) + 4); }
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
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-cruda.wav", "-af", "volume=6dB,alimiter=limit=0.5:attack=2:release=60:level=false", "-ar", "48000", "-c:a", "pcm_s16le", "assets/audio/mezcla-lim.wav"]);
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
const IRIS_C = "540px 1000px";   // el iris se abre desde Toto en la mesa (Q1)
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
      <div id="precarga">Inés</div><div id="precarga2">Alergias</div>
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
      // corte seco al cartel; la parte 2 entra por un iris que se abre desde Toto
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
