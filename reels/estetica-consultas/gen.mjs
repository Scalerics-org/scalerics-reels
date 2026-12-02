// Genera todo estetica-consultas desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, y las envolventes de
//     las voces (bocas)
//   - compositions/*.html: la capa plana de arriba (CENTROS DE ESTÉTICA y los chips de hora, el cartel "Un agente de IA
//     más tarde…", la tarjeta "Comentá RESERVAS" y la línea chica final); las burbujas, los rótulos y los insertos son
//     3D pegados a la cámara (assets/tres.js)
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Formato completo (como estetica-sesiones / contable-consultas): parte 1 (0 a P1), el cartel (P1 a P2, HTML debajo
// del canvas) y la parte 2 (P2 a DUR, la solución funcionando, con el cierre adentro).
// LIMPIO=1 node gen.mjs: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además escribe stems voz / resto.
// SINAUDIO=1: no rehace la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: cámara fija (portada).
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/voces.md y partes/procesar.sh): c1 Carolina "Lore, ¿arrancamos?" (P1, P4 y Q2: el
// mismo audio) · l1 "Ya va. Contesto las de ayer." · l2 "Hola, linda. Sale mil novecientos. ¿Te reservo?" · j1 Jimena
// (audio) "Lore, ya me hice las pestañas en otro lado. ¿Te gustan?" · l3 "Divinas." · j2 (audio) "¡Gracias! ¿Y el
// láser? Contestame rápido, eh." · l4 "Arrancamos." · nar "Un agente de IA más tarde." · l5 "Ya arrancamos." · j3
// "Divinas. ¿Y el láser?" · l6 "Ya te contestó." · j4 "Ah. Rápido, eh." · l7 "Comentá RESERVAS y te mando cómo
// funciona para tu centro."
const VOCES = ["c1", "l1", "l2", "j1", "l3", "j2", "l4", "l5", "j3", "l6", "j4", "l7"];
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const T = {};
// ---- parte 1 ----
// P1 · cuadro 0: el gabinete; Carolina en la camilla con los parches, Lorena con guantes y el celular · "Lore,
// ¿arrancamos?" · "Ya va. Contesto las de ayer."
T.c1 = 0.2; T.l1 = r2(T.c1 + LEN.c1 + 0.06);
// P2 · el celular de Lorena (inserto): el chat de Sofía (su consulta del domingo) · la respuesta se escribe con la voz ·
// enviar · "Ya reservé, gracias." y los avisos de Pato y Mónica. El rótulo "Sin contestar: 14" arriba.
T.p2 = r2(T.l1 + LEN.l1 + 0.02); T.tocaS = r2(T.p2 - 1); T.chatS = T.p2; T.l2 = r2(T.p2 + 0.1);
T.envia = r2(T.l2 + LEN.l2 + 0.02); T.r1 = r2(T.envia + 0.28); T.r2 = r2(T.r1 + 0.3); T.r3 = r2(T.r2 + 0.3);
// P3 · el chat de Jimena: llega la foto y el audio · "Lore, ya me hice las pestañas en otro lado. ¿Te gustan?"
T.p3 = r2(T.r3 + 0.35); T.foto = r2(T.p3 - 0.01); T.j1 = r2(T.p3 + 0.22);
// P3b · primer plano de Lorena mirando la foto: pausa · "Divinas." · el rótulo de la plata
T.p3b = r2(T.j1 + 2.1);   /* (r1) el corte a Lorena mientras sigue el audio: escucha y mira la foto */ T.l3 = r2(T.j1 + LEN.j1 + 0.62); T.rotPlata = r2(T.l3);   /* (r3) entra con "Divinas." y sigue en P4 */
// P4 · plano medio: el segundo audio ("Contestame rápido, eh.") · Lorena mete el celular en el cajón · "Arrancamos." ·
// el cajón vibra (Sin contestar 1, 2, 3) · Vale lo mira
T.p4 = r2(T.l3 + LEN.l3 + 0.45); T.j2 = r2(T.p4 + 0.3);   // (r2) la notificación del audio antes de la voz
// (r3) baja la mano por delante, abre, deja el celular adentro, cierra (golpe) y RECIÉN AHÍ, girada hacia Carolina, "Arrancamos."
T.abre = [r2(T.j2 + LEN.j2 + 0.5), r2(T.j2 + LEN.j2 + 0.75)];   // (r4) antes camina al costado del carrito
T.mete = [r2(T.abre[1] + 0.05), r2(T.abre[1] + 0.4)]; T.cierra = [r2(T.mete[1] + 0.15), r2(T.mete[1] + 0.4)];
T.l4 = r2(T.cierra[1] + 0.3);
T.vib = [r2(T.l4 + LEN.l4 + 0.05), r2(T.l4 + LEN.l4 + 0.37), r2(T.l4 + LEN.l4 + 0.69)];
T.c1b = 1e6;   // (sin el segundo "¿arrancamos?" en P4: el reel quedaba largo)
const P1 = r2(T.vib[2] + 0.1);    // termina la parte 1 (arranca el cartel)
const P2 = r2(P1 + Math.max(2.3, LEN.nar + 0.15));
// ---- parte 2 ----
// Q1 · domingo 21:14, el living de Lorena: el celular se prende en la mesita · inserto del chat del agente con Sofía
// (precio, promo, huecos, toca un hueco, la seña, pagada) · la bandeja del agente (Pato, Mónica, Jimena: reservado) ·
// la agenda de la semana que se llena
T.q1 = P2; T.prende = r2(P2 + 0.3); T.q1i = r2(P2 + 1.45);   // (r1) el chip del domingo ~1,4 s
T.mS = r2(T.q1i + 0.05); T.escribe = r2(T.q1i + 0.2); T.resp = r2(T.q1i + 0.55); T.rotAg = r2(T.q1i + 0.7); T.tocaH = r2(T.q1i + 1.6); T.sena = r2(T.q1i + 1.8);
T.tocaP = r2(T.q1i + 2.15); T.paga = r2(T.q1i + 2.35);
T.q1b = 1e6; T.prende2 = 1e6;
T.q1j = r2(T.q1i + 2.95); T.filas = [0, 1, 2, 3].map((i) => r2(T.q1j - 0.19 + i * 0.12));
T.q1k = r2(T.q1j + 1.4); T.bloques = [...Array(9)].map((_, i) => r2(T.q1k + 0.1 + i * 0.09)); T.rotSena = r2(T.q1k + 0.25);
// Q2 · lunes 17:40, el mismo cuadro 0: "Lore, ¿arrancamos?" (el mismo audio) · "Ya arrancamos." (Lorena ya está con el
// microcepillo) · la tablet del carrito: Contestó 14 · Reservó 9 · Para vos (1) · la consulta delicada
T.q2 = r2(T.q1k + 1.5); T.c1c = r2(T.q2 + 0.15); T.l5 = r2(T.c1c + LEN.c1 + 0.06);
T.q2i = r2(T.l5 + LEN.l5 + 0.1); T.panel = [0, 1, 2].map((i) => r2(T.q2i - 0.19 + i * 0.12)); T.paraVos = r2(T.q2i + 0.3); T.rotDel = r2(T.q2i + 0.95);
// Q3 · sábado 11:30: Jimena en la camilla de Lorena con el espejo · "Divinas. ¿Y el láser?" · "Ya te contestó." ·
// vibra · inserto de su celular (su "¿Y el láser?" de las 11:18 y la respuesta del agente, toca Jue 16:00, seña paga) ·
// "Ah. Rápido, eh."
T.q3 = r2(T.q2i + 2.25); T.j3 = r2(T.q3 + 0.2); T.l6 = r2(T.j3 + LEN.j3 + 0.08); T.guantes = [r2(T.l6 - 0.1), r2(T.l6 + 0.6)];
T.vibraJ = r2(T.l6 + LEN.l6 + 0.05); T.q3i = r2(T.vibraJ + 0.15); T.tocaJ = r2(T.q3i + 1.1); T.pagaJ = r2(T.q3i + 1.3);
T.q3b = r2(T.q3i + 1.9); T.j4 = r2(T.q3b + 0.12);
// C · Lorena a cámara: "Comentá RESERVAS…" · la tarjeta desde el primer cuadro · la línea chica el último tramo
T.c = r2(T.j4 + LEN.j4 + 0.35); T.l7 = r2(T.c + 0.15); T.palabra = r2(T.l7 + 0.32);
const DUR = Math.ceil((Math.ceil((T.l7 + LEN.l7 + 0.05) * 30) / 30) * 1e4) / 1e4;   // (r1) cierre ≤ 3 s de tarjeta   // múltiplo de un cuadro
T.cierre = r2(T.palabra + 0.9);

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

// P1 · el rubro: "CENTROS DE ESTÉTICA" enorme arriba (navy sobre crema, ESTÉTICA en el recuadro verde) y el chip
// "Lunes, 17:40." debajo, enteros desde el cuadro 0; se van con el corte al celular
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p2);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 40px; right: 40px; top: 70px; padding: 20px 10px 30px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; }
    P .tx { font: 900 118px/1.06 "Lexend", sans-serif; letter-spacing: -0.03em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; margin-top: 8px; }
    P .sel b { position: absolute; inset: -14px 0 -6px; background: ${G}; border: 7px solid ${NAVY}; border-radius: 10px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 418px; }`,
    html: `      <div class="caja"><div class="tx">CENTROS DE</div><div class="tx"><span class="sel"><b></b><em>ESTÉTICA</em></span></div></div>
      <div class="chip">Lunes, 17:40.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// los chips de hora de la parte 2 (arriba a la izquierda), solo en los planos 3D
const CHIPS = [
  ["s11-chip", T.q1, T.q1i, "Domingo, 21:14."],
    ["s13-chip", T.q2, T.q2i, "Lunes, 17:40."],
  ["s14-chip", T.q3, T.q3i, "Sábado, 11:30."],
];
for (const [id, ini0, fin, txt] of CHIPS) {
  const ini = r2(ini0), dur = r2(fin - ini0);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: 70px; }`,
    html: `      <div class="chip">${txt}</div>`,
    js: `      tl.fromTo(q(".chip"), { scale: 0.92, transformOrigin: "0% 0%" }, { scale: 1, duration: 0.1, ease: "back.out(1.6)", immediateRender: true }, 0);`,
  });
}

// el cartel "Un agente de IA más tarde…" (time card de dibujito, de marca, hecho de cero; el de inmobiliaria-disponible).
// Va DEBAJO del canvas. No dice "Scalerics".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabraC = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabraC).join('<span class="esp"></span>')}</span>`;
  const MAS = 1.0;   // "más tarde…" entra cuando el narrador dice "más"
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 640px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 146px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; }
    P .linea.c { font-size: 132px; margin-top: 26px; }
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
        ${lin("a", ["Un", "agente"])}
        ${lin("b", ["de", "IA"])}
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
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.08, ease: "power2.in" }, ${r2(dur - 0.06)});`,
  });
}


// C · la tarjeta de cierre abajo de la cara de Lorena: "Comentá" / RESERVAS (recuadro verde) / "y te mando cómo funciona
// para tu centro"; desde el primer cuadro de C, con un pop en la palabra
{
  const id = "s05-palabra", ini = T.c, dur = r2(DUR - T.c + 0.05);   // (r4) la tarjeta desde el corte   // (r1) la tarjeta entra con la palabra
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 110px; right: 110px; top: 930px; padding: 14px 10px 20px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 100%; }
    P .a { font: 800 88px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 124px/1.08 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; margin-top: 6px; }
    P .sel b { position: absolute; inset: 8px 0 -6px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 14px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 18px; font: 700 48px/1.2 "Lexend", sans-serif; color: ${NAVY}; letter-spacing: -0.01em; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>RESERVAS</em></span></div><div class="c">y te mando cómo funciona<br>para tu centro</div></div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 0.4, y: 80 }, { scale: 1, y: 0, duration: 0.3, ease: "back.out(1.8)", immediateRender: true }, 0);
      tl.fromTo(q(".sel"), { scale: 1 }, { scale: 1.08, duration: 0.14, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, ${r2(T.palabra - T.c)});`,
  });
}
// la línea chica final (abajo de la tarjeta, nunca sobre la cara): qué es y la web
{
  const id = "s09-cierre", ini = T.cierre, dur = r2(DUR - T.cierre + 0.05);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 110px; right: 110px; top: 1385px; padding: 14px 22px 18px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 42px/1.2 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.01em; }
    P .b { margin-top: 8px; font: 800 62px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Un agente de IA que contesta</div><div class="a">y reserva con seña por vos</div><div class="b">scalerics.com</div></div>`,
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
const TECHO = -33;   // (r2) con la ganancia final (~+1,7) cada efecto queda en ~-31/-32 LUFS momentánea
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(t), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.6), r2(t + LEN[f] + 0.95)]); };
const vibra = (t, techo = -38, o = {}) => s("sfx/vibra.wav", t, 0, { techo, dur: 0.4, fin: 0.1, ...o });
const noti = (t, techo = -38) => s("sfx/notification.mp3", t, 0, { techo, dur: 0.35, fin: 0.12 });
const ding = (t, techo = -38) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -36) => s("sfx/click-soft.mp3", t, 0, { techo });
const tic = (t, techo = -42, k = 0) => s(["sfx/k-tick-1.wav", "sfx/k-tick-2.wav", "sfx/k-tick-4.wav"][k % 3], t, 0, { techo, hp: 900 });
const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t, 0, { techo });
const tela = (t, techo = -40, k = 1) => s(`sfx/k-cloth_${k}.wav`, t, 0, { techo, dur: 0.35, fin: 0.1 });
const tecla = (t, techo = -44) => s("sfx/key-press.mp3", t, 0, { techo, dur: 0.12, fin: 0.04 });
// ---- parte 1 ----
// la cama spa (el pizzicato de siempre); en la pausa antes de "Divinas." baja un poco (no se corta)
s("bgm/pizzicato.wav", 0, 0, { loop: true, dur: r2(P1 + 0.02), fin: 0.1, techo: -26.5, duck: [[T.j1 + LEN.j1 - 0.1, T.l3 + LEN.l3 + 0.1, 0.3]] });
// P1 · "Lore, ¿arrancamos?", tecleo, "Ya va. Contesto las de ayer."
voz("c1", T.c1, -1);
for (let k = 0; k < 4; k++) tecla(T.l1 + 0.1 + k * 0.32, -34);
voz("l1", T.l1, -1);
// P2 · el celular: whoosh, la respuesta que se escribe (tecleo), enviar, las respuestas
whoosh(T.p2 - 0.04, -32);
voz("l2", T.l2, -1);
for (let k = 0; k < 6; k++) tecla(T.l2 + 0.15 + k * ((LEN.l2 - 0.3) / 6), -34);
s("sfx/whoosh-short.mp3", T.envia, 0, { techo: -31, vel: 1.3 });
noti(T.r1, -32); noti(T.r2, -31); noti(T.r3, -31);
// P3 · el chat de Jimena: la foto y el audio (con filtro de celular, procesado en procesar.sh)
whoosh(T.p3 - 0.04, -33); noti(T.foto, -31);
voz("j1", T.j1, -1);
whoosh(T.p3b - 0.04, -36);
// P3b · la pausa (nada encima) · "Divinas." · el rótulo de la plata
voz("l3", T.l3, -1);
pop(T.rotPlata + 0.03, -33);
// P4 · el segundo audio, el cajón que se abre, el celular adentro, "Arrancamos.", el cajón que se cierra, vibra adentro
noti(T.p4 + 0.02, -31);
voz("j2", T.j2, -1);
s("sfx/bsb-cajon-abre.wav", T.abre[0] - 0.1, 0, { desde: 0.4, dur: 0.55, fin: 0.12, techo: -31 });   // (r2) con el clac, antes de "Arrancamos."
s("sfx/k-plastico.wav", T.mete[1] - 0.05, 0, { techo: -34, dur: 0.3, fin: 0.1 });
voz("l4", T.l4, -1);
s("sfx/bsb-cajon-cierra.wav", T.cierra[1] - 0.37, 0, { desde: 0.55, dur: 0.65, fin: 0.2, techo: -31 });   // (r2) con el golpe
T.vib.forEach((v, i) => { vibra(v, -32 + i, { lp: 1400 }); pop(v + 0.05, -36); });
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -34 });
s("sfx/stinger.wav", P1 + 0.03, 0, { techo: -34, dur: 0.6, fin: 0.25 });
s("voice/narrador.wav", P1 + 0.02, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 - 0.3), r2(P1 + 0.02 + LEN.nar + 0.4)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -28, sinDuck: true });
for (const d of [0.12, 0.4, 0.9, 1.4]) pop(P1 + d + 0.02, -38);
s("sfx/whoosh.mp3", P2 - 0.2, 0, { techo: -35 });
// ---- parte 2 ----
s("bgm/pizzicato.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(DUR - P2), fi: 0.6, fin: 0.5, techo: -24.5 });
// Q1 · el living de noche: vibra en la mesita, el chat del agente (llega, "escribiendo…" con tecleo, contesta, toques,
// la seña, pagada), la bandeja (un tic por fila), la agenda (un tic por bloque)
vibra(T.prende - 0.05, -32); whoosh(T.q1i - 0.04, -33);
noti(T.mS, -32); for (let k = 0; k < 3; k++) tecla(T.escribe + k * 0.11, -35); noti(T.resp, -31); pop(T.rotAg, -34);
toque(T.tocaH, -31); pop(T.sena, -33); toque(T.tocaP, -31); ding(T.paga, -31);
whoosh(T.q1j - 0.04, -34); T.filas.forEach((f, i) => tic(f, -33, i));
whoosh(T.q1k - 0.04, -34); T.bloques.forEach((b, i) => tic(b, -35 + (i % 3), i)); pop(T.rotSena, -34); ding(T.bloques[8] + 0.1, -32);
// Q2 · el chip (tic) · el mismo "Lore, ¿arrancamos?" · "Ya arrancamos." · el panel (tic por fila) · Para vos
tic(T.q2 - 0.1, -38, 1);
voz("c1", T.c1c, -1);
voz("l5", T.l5, -1, { fi: 0.04 });
whoosh(T.q2i - 0.04, -34); T.panel.forEach((f, i) => tic(f, -34, i)); ding(T.panel[1] + 0.25, -35); toque(T.paraVos, -32); pop(T.rotDel, -34);
// Q3 · el chip (tic) · "Divinas. ¿Y el láser?" · "Ya te contestó." (los guantes) · vibra · el chat · toque · seña paga ·
// Q3b (tic) · "Ah. Rápido, eh."
tic(T.q3, -36, 2);
voz("j3", T.j3, -1);
tela(T.guantes[0], -31, 2); s("sfx/k-plastico.wav", T.guantes[1] - 0.1, 0, { techo: -32, dur: 0.3, fin: 0.1 });
voz("l6", T.l6, -1);
whoosh(T.q3i + 0.15, -37);   // (r2) sin notificación; después de la cola de "Ya te contestó.": la respuesta es de las 10:52
toque(T.tocaJ, -31); ding(T.pagaJ, -31);
tic(T.q3b, -36, 0);
voz("j4", T.j4, -1);
// C · Lorena a cámara: whoosh, el pop de RESERVAS y de la línea chica
s("sfx/whoosh-short.mp3", T.c - 0.05, 0, { techo: -32 });
voz("l7", T.l7, -1);
pop(T.palabra + 0.02, -31);
pop(T.cierre + 0.05, -32);
// en los tramos sin voz (la demo de la interfaz) los SFX +4 dB (nunca por encima del techo)
for (const x of S) { const [f, t0, , o] = x; if (o.voz || o.loop || f.startsWith("bgm/")) continue;
  if (en(t0, T.q1, T.c1c - 0.3) || en(t0, T.q2i, T.j3 - 0.3) || en(t0, T.q3i + 0.2, T.j4 - 0.3)) o.techo = Math.min(TECHO, (o.techo ?? TECHO) + 4); }
// la cama +6 dB (con su duck)
// (r2) la música NO va con el techo de -31 (ese es por efecto): en los huecos sin voz queda en ~-24/-26 LUFS momentánea
for (const x of S) { const [f, , , o] = x; if (f.startsWith("bgm/")) o.musica = true; }
// la música: duck debajo de cada voz (~0,6) para que la voz quede ≥ 6 LU arriba
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => a >= x[1] - 0.5 && b <= x[1] + x[3].dur + 0.5).map(([a, b]) => [a, b, 0.35])]; }
// (r2) la música baja ~4,5 dB alrededor de cada toque, ding y pop de la seña que vende (que se oigan)
// (r2) la cola de "Ya te contestó." llega al inserto Q3i (música sin voz): un poco más de duck ahí
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck && T.l6 > x[1] && T.l6 < x[1] + x[3].dur) x[3].duck.push([r2(T.l6 - 0.3), r2(T.l6 + LEN.l6 + 0.5), 0.3]);
const VENDE = [T.tocaH, T.sena, T.tocaP, T.paga, ...T.panel, T.paraVos, T.tocaJ, T.pagaJ];
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) x[3].duck = [...x[3].duck, ...VENDE.filter((v) => v > x[1] && v < x[1] + x[3].dur).map((v) => [r2(v - 0.35), r2(v + 0.7), 0.4])];
function en(t, a, b) { return t >= a && t < b; }

// SFX: el archivo que no existe en assets falla acá, no en el render
for (const x of S) if (!fs.existsSync(`assets/${x[0]}`)) throw new Error(`falta assets/${x[0]}`);
for (const x of S) if (x[1] < 0) throw new Error(`tiempo negativo: ${x[0]} ${x[1]}`);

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
const ganancia = ([f, , db, o]) => { if (o.voz) return db; const L = lufsTramo(f, o); return r2(Math.min(db, (o.musica ? o.techo : Math.min(o.techo ?? TECHO, TECHO)) - 6 - L.M, (o.musica ? -6 : (o.pico ?? PICO)) - L.pk)); };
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
    // (r3) los ducks que se pisan: manda el mayor (antes se multiplicaban y la música caía 18 dB)
    const dk = (o.duck || []).filter((d) => d[2]).map(([a0, b0, k]) => `${k}*clip((t-${r2(a0 - ini)})/0.4,0,1)*clip((${r2(b0 - ini)}-t)/0.4,0,1)`);
    if (dk.length) c += `,volume='1-${dk.reduce((acc, e) => `max(${acc},${e})`)}':eval=frame`;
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
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-cruda.wav", "-af", "volume=6dB,acompressor=threshold=-18dB:ratio=1.5:attack=30:release=400:makeup=1", "-ar", "48000", "-c:a", "pcm_f32le", "assets/audio/mezcla-bus.wav"]);
  if (process.env.MEDIR) {
    mezcla(S.filter((x) => x[3].voz), "assets/audio/stem-voz.wav", DUR);
    mezcla(S.filter((x) => !x[3].voz), "assets/audio/stem-resto.wav", DUR);
    mezcla(S.filter((x) => x[3].musica), "assets/audio/stem-musica.wav", DUR);
    mezcla(S.filter((x) => !x[3].voz && !x[3].musica), "assets/audio/stem-sfx.wav", DUR);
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
const IRIS_C = "540px 1000px";   // el iris se abre desde el living (Q1)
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
      <div id="precarga">Lorena</div><div id="precarga2">Jimena</div>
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
      // corte seco al cartel; la parte 2 entra por un iris que se abre desde la camilla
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
