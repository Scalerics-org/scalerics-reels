// Genera todo dist-sidra desde un solo lugar (correr desde la carpeta del reel): `node gen.mjs`
//   - assets/tiempos3d.js: los beats (T), la duración, dónde termina la parte 1 y arranca la 2, las envolventes de las voces
//     (bocas) y CORTE (el silencio interno de las líneas en dos tiempos)
//   - compositions/*.html: la capa plana de arriba (DISTRIBUIDORAS del cuadro 0, los chips de fecha, el marco de la
//     llamada de Héctor, el cartel "Un sistema de reservas más tarde…", "Comentá RESERVA" y la línea chica final); las
//     burbujas y los rótulos son 3D pegados a la cámara
//   - index.html: fondo + cartel (debajo) + canvas 3D + escenas + una sola pista de audio premezclada
//   - assets/audio/mezcla.wav: ambiente, música, SFX y voces mezclados con ffmpeg (techo por efecto)
// Esqueleto de reels/dist-armado. LIMPIO=1: sin capa plana ni burbujas (fondo de la portada). MEDIR=1: además stems voz /
// resto. SINAUDIO=1: no rehace la mezcla. VER=cam:px,py,pz,mx,my,mz,fov: una cámara fija.
import fs from "node:fs";
import { execSync, execFileSync } from "node:child_process";

const r2 = (n) => Math.round(n * 100) / 100;
const durWav = (f) => r2(Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString()));

// ================= LOS BEATS (segundos del video final) =================
// Voces (assets/voice, ver partes/procesar.sh). Parte 1: h1 Héctor "Rubén, ¿me apartás un pallet de sidra?" · r1 Rubén
// "Héctor. Es tuyo." · g1 Graciela "Nico, ¿y la sidra de las fiestas?" · n1 Nico "Tuya, Graciela. Palabra." · m1 Marta
// "Darío, ¿esa sidra es de alguien?" · d1 Darío "Ahora es suya." · r2 "Darío, cargá la de Héctor." · d2 "¿Héctor? Es de
// Marta." · n2 "De Graciela." · n3 "Tranquilo, jefe. Le queda un costado." · h2 "Rubén, ¿y mi sidra?" · r3 "Héctor…" · h3
// "Conseguí en otro lado." · h4 "¿Te vendo?" · nar "Un sistema de reservas más tarde." · Parte 2 (h1, r1, g1, m1 y h2 son
// el MISMO archivo): n4 "Esa es de Héctor. Te reservo otra." · d3 "De Héctor. De los cuatro lados." · r4 "En el camión.
// ¿Te vendo pan dulce?" · h5 "Mandame dos cajas." · r5 "Comentá reserva y te mando cómo funciona para tu distribuidora."
const VOCES = ["h1", "r1", "g1", "n1", "r2", "d2", "n2", "n3", "h2", "h3", "h4", "n4", "d3", "r4", "h5", "r5"];   // (recorte) sin m1, d1 ni r3
const LEN = Object.fromEntries([...VOCES, "nar"].map((v) => [v, durWav(`assets/voice/${v === "nar" ? "narrador" : v}.wav`)]));
const T = {};
const ALIAS = { h1b: "h1", r1b: "r1", h2b: "h2" };
const fin = (k) => r2(T[k] + LEN[ALIAS[k] ?? k]);
function silencios(k) {
  const txt = execSync(`ffmpeg -hide_banner -i assets/voice/${k}.wav -af silencedetect=n=-38dB:d=0.1 -f null - 2>&1`).toString();
  const ini = [...txt.matchAll(/silence_start: ([\d.]+)/g)].map((m) => +m[1]), fn = [...txt.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);
  const L = []; ini.forEach((a, i) => { const b = fn[i]; if (b !== undefined && a > 0.05 && b < LEN[k] - 0.05) L.push([a, b]); });
  return L;
}
const corteVoz = (k) => { const L = silencios(k); if (!L.length) return r2(LEN[k] * 0.45); const s = L.reduce((m, x) => (x[1] - x[0] > m[1] - m[0] ? x : m)); return r2(s[1] - 0.02); };
const CORTE = { n3: corteVoz("n3"), r1: corteVoz("r1"), d3: corteVoz("d3"), r4: corteVoz("r4"), h2: corteVoz("h2") };
const CON_H5 = (process.env.CON_H5 ?? "1") === "1";   // (recorte) "Mandame dos cajas." solo si entra en el objetivo
// ---- parte 1 ----
// P1 · 1 de diciembre: el pallet de sidra en el pasillo; Rubén con el celular al oído escribe HÉCTOR a fibra en el cartón
// del costado de adelante; arriba a la derecha, el recuadro de la llamada (Héctor en la vereda del súper)
T.h1 = 0.08; T.r1 = r2(fin("h1") + 0.02);
T.esc1 = r2(T.r1 - 0.25); T.esc1f = r2(T.r1 + 1.05); T.pega1 = r2(fin("r1") - 0.45);
T.p2 = r2(fin("r1") + 0.08);   // (r3) cola de P1 más corta   // (r1) el cartón HÉCTOR entero a la vista antes del corte
// P2 · 3 de diciembre, pantalla partida: arriba Graciela en la rotisería; abajo Nico de espaldas contra el costado
// izquierdo, el celular al hombro; pega GRACIELA sin darse vuelta
T.g1 = r2(T.p2 + 0.06); T.n1 = r2(fin("g1") + 0.02); T.pega2 = r2(T.n1 + 0.95);
T.p3 = r2(fin("n1") + 0.06);
// P3 · 9 de diciembre, el muelle, MUDO (recorte): Marta señala, Darío mira su costado liso, escribe MARTA ("Ahora es
// suya." como burbuja sin voz) y lo pega · la órbita de 270° (MARTA → HÉCTOR → GRACIELA → liso) y "1 pallet · 100 cajas"
T.m1 = r2(T.p3 + 0.02); T.mira3 = r2(T.p3 + 0.2); T.d1 = r2(T.p3 + 0.5);
T.esc3 = r2(T.p3 + 0.5); T.esc3f = r2(T.p3 + 1.05); T.pega3 = r2(T.p3 + 1.18);
T.orb0 = r2(T.p3 + 1.3); T.orb1 = r2(T.orb0 + 1.55); T.rotUno = r2(T.orb1 - 0.6);   // (r3) 0,3 s quieto en cada cartón (órbita 1,55 s)   // (r2) 0,5 s quieto en cada cartón   // (r1) órbita con pausa en cada cartón
T.p4 = r2(T.orb1 + 0.4);
// P4 · 23 de diciembre, 7:00: los tres llegan cada uno por su costado · "Darío, cargá la de Héctor." / "¿Héctor? Es de
// Marta." / "De Graciela." · la grúa (rótulo "Prometidas: 300 cajas · Hay: 100") · Nico rodea hasta el costado liso ·
// P4n "Tranquilo, jefe. Le queda un costado."
T.r2 = r2(T.p4 + 0.1); T.d2 = r2(fin("r2") + 0.03); T.n2 = r2(fin("d2") + 0.03); T.p4d = r2(T.d2 - 0.06); T.p4c = r2(T.n2 - 0.06);
T.grua0 = r2(fin("n2") - 0.05); T.rotProm = r2(T.grua0 + 0.02); T.grua1 = r2(T.grua0 + 0.85);
T.rodea0 = r2(T.grua0 + 0.25); T.rodea1 = r2(T.grua1 - 0.12);
T.p4n = r2(T.grua1); T.n3 = r2(T.grua1 + 0.4);
T.p5 = r2(fin("n3") + 0.1);
// P5 · pantalla partida: arriba Héctor sentado en las cajas grises de otro proveedor; abajo Rubén junto al pallet ·
// P5h · Héctor solo (push-in): "¿Te vendo?" y la palmada en la caja · el rótulo de la plata
T.vibra1 = r2(T.p5 - 0.22); T.h2 = r2(T.p5 + 0.08); T.h3 = r2(fin("h2") + 0.45);   // (r1) el silencio de Rubén
T.p5h = r2(fin("h3") + 0.06); T.h4 = r2(fin("h3") + 0.55); T.palma = r2(T.h4 - 0.2);   // (r1) la palmada en la pausa, antes de "¿Te vendo?"
T.rotPlata = r2(fin("h4") - 0.05);   // (r3) entra al terminar "¿Te vendo?"
const P1 = r2(T.rotPlata + 1.15);
const NAR0 = -0.1;
const MAS_NAR = (() => { const txt = execSync(`ffmpeg -hide_banner -i assets/voice/narrador.wav -af silencedetect=n=-38dB:d=0.06 -f null - 2>&1`).toString(); const fn = [...txt.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]).filter((x) => x < LEN.nar - 0.3); return fn.length ? fn.at(-1) : LEN.nar * 0.72; })();
const P2 = r2(P1 + Math.max(2.05, NAR0 + LEN.nar + 0.02));
// ---- parte 2 ----
// Q1 · 1 de diciembre (callback de P1, el mismo audio): Rubén con el celular en la mano · Q1i el celular a pantalla:
// Disponible 100 → Reservar → Súper Héctor · 100 → Reservado ✓ · Disponible 0 · Q1p el pallet: la etiqueta impresa
T.q1 = P2; T.h1b = r2(P2 + 0.08);
T.q1i = r2(fin("h1b")); T.r1b = r2(T.q1i + 0.1); T.toca1 = r2(T.q1i + 0.4); T.ok1 = r2(T.q1i + 1.0);
T.q1p = r2(Math.max(T.ok1 + 0.55, fin("r1b") + 0.03)); T.etq = r2(T.q1p + 0.1); T.rotRes = r2(T.q1p + 0.15);
T.q2 = r2(T.rotRes + 1.2);
// Q2 · 3 de diciembre: directo al celular de Nico (Disponible 0 · Reservado: Súper Héctor) → "Esa es de Héctor. Te
// reservo otra." → Reservar a pedido ✓
T.n4 = r2(T.q2 + 0.12); T.q2i = r2(T.q2 + 0.8);   // (r1) Q2: Nico con el celular, empieza a hablar; Q2i el celular
T.toca2 = r2(fin("n4") - 0.3); T.ok2 = r2(T.toca2 + 0.3); T.rotVe = r2(T.q2i + 0.1);
T.q3 = r2(Math.max(fin("n4") + 0.2, T.ok2 + 0.55));
// Q3 · 9 de diciembre, el muelle: Darío con la tablet le dice a Marta "De Héctor. De los cuatro lados." señalando la
// etiqueta · Q3i el celular de Rubén: Faltan 200 → Pedir al proveedor → Pedido ✓ · Llega el 15
T.m1b = r2(T.q3); T.senala = r2(T.q3 + 0.05); T.d3 = r2(T.q3 + 0.12);
T.q3i = r2(fin("d3") + 0.05); T.toca3 = r2(T.q3i + 0.8); T.ok3 = r2(T.toca3 + 0.25); T.rotAvisa = r2(T.q3i + 0.1);
T.q4 = r2(T.ok3 + 0.65);
// Q4 · 23 de diciembre, 7:00 (sin voz): la grúa sobre los tres pallets etiquetados · Q4m el panel de reservas de fiestas
T.q4m = r2(T.q4 + 0.85); T.cuenta = r2(T.q4m + 0.05);
T.q5 = r2(T.q4m + 1.7);
// Q5 · pantalla partida: arriba Héctor en su vereda (el camión de Rubén estaciona atrás); abajo Rubén en la oficina con el
// mate (el mismo audio de Héctor) · "Mandame dos cajas." (o el puño arriba, mudo) · Q5i el celular: Pan dulce × 2 ✓
T.vibra2 = r2(T.q5 - 0.2); T.h2b = r2(T.q5 + 0.08); T.r4 = r2(fin("h2b") + 0.04); T.camion = r2(T.q5 + 0.1);
if (CON_H5) { T.h5 = r2(fin("r4") + 0.2); T.q5i = r2(fin("h5") + 0.02); } else { T.pulgar = r2(fin("r4") + 0.15); T.q5i = r2(T.pulgar + 0.6); }
T.toca5 = r2(T.q5i + 0.1);
// C · Rubén a cámara frente a los pallets etiquetados: "Comentá RESERVA y te mando cómo funciona para tu distribuidora."
T.c = r2(T.q5i + 1.15); T.r5 = r2(T.c + 0.05);   // (r3) cierre ~3,0 s (r5 con atempo 1,17)   // (r2) Pan dulce × 2 ✓ legible
T.palabra = r2(T.r5 - 0.02);
const DUR = Math.ceil((Math.ceil((T.r5 + LEN.r5 + 0.08) * 30) / 30) * 1e4) / 1e4;
T.cierre = r2(Math.max(T.r5 + 1.2, DUR - 1.8));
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

// P1 · el rubro: "DISTRIBUIDORAS" enorme arriba (navy en el recuadro verde de selección, caja navy con borde crema), entero
// desde el cuadro 0, y el chip "1 de diciembre." debajo; se van con el corte a la rotisería
{
  const id = "s00-rubro", ini = 0, dur = r2(T.p2);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 16px; right: 16px; top: 60px; padding: 16px 0 22px; border-radius: 36px; background: ${NAVY}; border: 6px solid ${CR}; box-shadow: 12px 14px 0 rgba(3,6,12,0.6); text-align: center; }
    P .tx { font: 900 104px/1.12 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 18px; }
    P .sel b { position: absolute; inset: -10px 0 -6px; background: ${G}; border: 7px solid ${CR}; border-radius: 10px; }
    P .sel em { position: relative; font-style: normal; }${CHIP}
    P .chip { top: 278px; }`,
    html: `      <div class="caja"><div class="tx"><span class="sel"><b></b><em>DISTRIBUIDORAS</em></span></div></div>
      <div class="chip">1 de diciembre.</div>`,
    js: `      tl.fromTo(q(".caja"), { scale: 1 }, { scale: 1.03, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 0.25);`,
  });
}
// el marco de la llamada (P1 y Q1): el 3D dibuja a Héctor adentro (tres.js, INSET); acá el borde y el nombre
const INSET = { x: 610, y: 440, w: 420, h: 420 };
for (const [id, ini0, fin0, chip] of [["s01-llamada", 0, fin("h1") + 0.12, false], ["s12-llamada", T.q1, T.q1i, true]]) {
  const ini = r2(ini0), dur = r2(fin0 - ini0);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .marco { position: absolute; left: ${INSET.x - 9}px; top: ${INSET.y - 9}px; width: ${INSET.w + 18}px; height: ${INSET.h + 18}px; border-radius: 34px; border: 9px solid ${CR}; box-shadow: 12px 14px 0 rgba(3,6,12,0.6), inset 0 0 0 3px ${NAVY}; }
    P .nom { position: absolute; left: ${INSET.x + 20}px; top: ${INSET.y + INSET.h - 40}px; padding: 10px 22px 14px; border-radius: 18px; background: ${NAVY}; border: 5px solid ${G}; font: 800 44px/1 "Lexend", sans-serif; color: ${CR}; white-space: nowrap; }${CHIP}
    P .chip { top: 96px; }`,
    html: `      <div class="marco"></div><div class="nom">Súper Héctor</div>${chip ? `\n      <div class="chip">1 de diciembre.</div>` : ""}`,
    js: `      // (r1) sin entrada: el marco está desde el primer cuadro, junto con la cabeza 3D de Héctor
      tl.to([q(".marco"), q(".nom")], { scale: 0.7, opacity: 0, duration: 0.1, ease: "power2.in" }, ${r2(dur - 0.1)});${chip ? `\n      tl.fromTo(q(".chip"), { scale: 0.9, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.14, ease: "back.out(1.6)", immediateRender: true }, 0);` : ""}`,
  });
}
// los chips de fecha (arriba a la izquierda)
const CHIPS = [
  ["s02-chip", T.p2, T.p2 + 1.5, "3 de diciembre."],
  ["s03-chip", T.p3, T.p3 + 1.5, "9 de diciembre."],
  ["s04-chip", T.p4, T.p4 + 1.7, "23 de diciembre, 7:00."],
  ["s05-chip", T.p5, T.p5 + 1.3, "23 de diciembre."],
  ["s13-chip", fin("h1b") + 0.04, T.q1p, "1 de diciembre."],
  ["s14-chip", T.q2, T.q2 + 1.5, "3 de diciembre."],
  ["s15-chip", T.q3, T.q3 + 1.5, "9 de diciembre."],
  ["s16-chip", T.q4, T.q4m, "23 de diciembre, 7:00."],
  ["s17-chip", T.q5, T.q5 + 1.3, "23 de diciembre."],
];
for (const [id, ini0, fin0, txt] of CHIPS) {
  const ini = r2(ini0), dur = r2(fin0 - ini0);
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `${CHIP}
    P .chip { top: ${id === "s05-chip" ? 990 : 96}px; }`,   // (r3) P5: en la mitad de abajo, no tapa AUTOSERVICIO
    html: `      <div class="chip">${txt}</div>`,
    js: `      tl.fromTo(q(".chip"), { scale: 0.9, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.14, ease: "back.out(1.6)", immediateRender: true }, 0);`,
  });
}
// el chip de Q1 entra después del marco de la llamada (que ya trae el suyo)
ESC.splice(ESC.findIndex((e) => e[0] === "s13-chip"), 1);

// el cartel "Un sistema de reservas más tarde…" (time card de dibujito, de marca, hecho de cero). Va DEBAJO del canvas. No
// dice "Scalerics".
{
  const id = "cartel", dur = r2(P2 - P1);
  ESC.push([id, P1, dur, "abajo"]);
  const palabraL = (w) => [...w].map((ch) => `<span class="l">${ch}</span>`).join("");
  const lin = (cls, ws) => `<span class="linea ${cls}">${ws.map(palabraL).join('<span class="esp"></span>')}</span>`;
  const MAS = r2(Math.min(NAR0 + MAS_NAR - 0.04, 0.95));   // (recorte) con el cartel de 2,1 s, "más tarde…" entra antes para leerse   // "más tarde…" entra cuando el narrador dice "más"
  escena(id, dur, {
    css: `
    P .fondo { position: absolute; inset: -200px; background: ${G}; }
    P svg.manchas { position: absolute; left: -200px; top: -200px; width: 1480px; height: 2320px; }
    P .texto { position: absolute; left: 0; right: 0; top: 620px; text-align: center; transform: rotate(-4deg); }
    P .linea { display: block; font: 900 138px/1.1 "Lexend", sans-serif; letter-spacing: -0.01em; white-space: nowrap; }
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
        ${lin("a", ["de", "reservas"])}
        ${lin("c", ["más", "tarde…"])}
      </div>`,
    js: `      tl.fromTo(q(".giraA"), { rotation: -6, scale: 1.1 }, { rotation: 8, scale: 1, duration: ${dur}, ease: "sine.inOut", immediateRender: true }, 0);
      qa(".bu").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -220 - i * 30, duration: ${dur}, ease: "none", immediateRender: true }, 0));
      const letras = qa(".l");
      const nA = qa(".linea.a .l").length;
      letras.forEach((l, i) => {
        const t0 = i < nA ? i * 0.025 : ${MAS} + (i - nA) * 0.03;
        tl.fromTo(l, { scale: 0, y: 80, rotation: (i % 2 ? 1 : -1) * 25 }, { scale: 1, y: 0, rotation: 0, duration: 0.32, ease: "back.out(2.6)", immediateRender: true }, t0);
        for (let k = 0; k < 6; k++) {
          const s = k % 2 ? 1 : -1;
          tl.to(l, { y: s * (8 + (i % 3) * 3), rotation: s * (i % 2 ? 4 : -4), duration: 0.17 + (i % 4) * 0.02, ease: "sine.inOut" }, t0 + 0.34 + k * 0.2);
        }
      });
      tl.to(q(".texto"), { scale: 0.5, opacity: 0, duration: 0.07, ease: "power2.in" }, ${r2(dur - 0.27)});   // se va con el iris`,
  });
}

// C · "Comentá RESERVA" + "y te mando cómo funciona para tu distribuidora", debajo de la cara de Rubén
{
  const id = "s10-palabra", ini = T.palabra, dur = Math.ceil((DUR - T.palabra) * 100) / 100;
  ESC.push([id, ini, dur, "arriba"]);
  escena(id, dur, {
    css: `
    P .caja { position: absolute; left: 90px; right: 90px; top: 1130px; padding: 14px 10px 22px; border-radius: 40px; background: ${CR}; border: 9px solid ${NAVY}; box-shadow: 14px 16px 0 ${NAVY}; text-align: center; transform-origin: 50% 0%; }
    P .a { font: 800 84px/1.1 "Lexend", sans-serif; letter-spacing: -0.02em; color: ${NAVY}; }
    P .tx { font: 900 132px/1.12 "Lexend", sans-serif; letter-spacing: -0.035em; color: ${NAVY}; white-space: nowrap; }
    P .sel { position: relative; display: inline-block; padding: 0 22px; margin-top: 6px; }
    P .sel b { position: absolute; inset: 6px 0 -4px; background: ${G}; border: 8px solid ${NAVY}; border-radius: 12px; }
    P .sel em { position: relative; font-style: normal; }
    P .c { margin-top: 10px; font: 700 50px/1.2 "Lexend", sans-serif; color: ${NAVY}; white-space: nowrap; } P .c + .c { margin-top: 0; }`,
    html: `      <div class="caja"><div class="a">Comentá</div><div class="tx"><span class="sel"><b></b><em>RESERVA</em></span></div><div class="c">y te mando cómo funciona</div><div class="c">para tu distribuidora</div></div>`,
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
    P .caja { position: absolute; left: 70px; right: 70px; top: 1610px; padding: 12px 18px 16px; border-radius: 30px; background: ${NAVY}; border: 5px solid ${G}; text-align: center; box-shadow: 0 10px 0 rgba(3,6,12,0.45); }
    P .a { font: 700 50px/1.2 "Lexend", sans-serif; color: ${CR}; letter-spacing: -0.015em; white-space: nowrap; }
    P .b { margin-top: 8px; font: 800 60px/1 "Lexend", sans-serif; color: ${G}; letter-spacing: -0.02em; }`,
    html: `      <div class="caja"><div class="a">Lo que prometés,</div><div class="a">reservado con nombre</div><div class="b">scalerics.com</div></div>`,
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
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.3), r2(t + LEN[f] + 0.4)]); };
const tel = { tel: true };   // la voz del otro lado del teléfono (cuando no se lo ve)
const vibra = (t, techo = -40, dur = 0.6) => s("sfx/vibra.wav", t, 0, { techo, dur, fin: 0.12 });
const noti = (t, techo = -38) => { s("sfx/vibra.wav", t - 0.2, 0, { techo: techo - 2, dur: 0.5, fin: 0.1 }); s("sfx/notification.mp3", t - 0.05, 0, { techo, dur: 0.35, fin: 0.12 }); };
const ding = (t, techo = -39) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -40) => s("sfx/click-soft.mp3", t, 0, { techo });
let nWh = 0; const whoosh = (t, techo = -44) => s("sfx/whoosh-short.mp3", t, 0, { techo, vel: [1.0, 0.86, 1.18, 0.93, 1.1][nWh++ % 5] });
const pasos = (a, b, techo = -44, cada = 0.3) => { for (let t = a, i = 0; t < b; t += cada, i++) s(`sfx/paso-${i % 5}.wav`, t, 0, { techo }); };
const calle = (a, b, techo = -44) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 2.0, dur: r2(b - a), fi: 0.06, fin: 0.08, techo, lp: 2200 });
const rotiseria = (a, b, techo = -47) => s("sfx/chisporroteo.wav", a, 0, { loop: true, desde: 1.0, dur: r2(b - a), fi: 0.05, fin: 0.06, techo, lp: 3000 });
const oficina = (a, b, techo = -48) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 6.0, dur: r2(b - a), fi: 0.06, fin: 0.06, techo, lp: 900 });
const deposito = (a, b, techo = -47) => s("sfx/calle-tramo.wav", a, 0, { loop: true, desde: 3.0, dur: r2(b - a), fi: 0.06, fin: 0.06, techo, lp: 700 });
const fibra = (a, b, techo = -42) => s("sfx/bsb-fibron.wav", a, 0, { desde: 0.8, dur: r2(Math.min(1.85, b - a)), fi: 0.03, fin: 0.08, techo });
const cinta = (t, techo = -42) => { s("sfx/bsb-cinta.wav", t - 0.25, 0, { techo, dur: 0.4, fin: 0.1 }); pop(t + 0.02, -42); };
const imprime = (t, techo = -44) => s("sfx/k-tick-1.wav", t, 0, { techo });
// ---- parte 1 ----
s("bgm/pizzicato-lleno.wav", 0, 0, { dur: r2(T.p4 + 0.02), fin: 0.1, techo: -40 });
deposito(0, T.p2 + 0.02);
voz("h1", T.h1, -1, tel); voz("r1", T.r1, -1);
fibra(T.esc1, T.esc1f); cinta(T.pega1);
// P2: la rotisería arriba, el depósito abajo
whoosh(T.p2 - 0.04, -46); whoosh(T.q2 - 0.03, -48); whoosh(T.p5h - 0.03, -46); whoosh(T.q3 - 0.03, -46); whoosh(T.p4d - 0.03, -48); whoosh(T.p4c - 0.03, -48); rotiseria(T.p2, T.p3); deposito(T.p2, T.p3, -49);
voz("g1", T.g1, -1); voz("n1", T.n1, 0);
cinta(T.pega2);
// P3: el muelle, la zorra, Marta, el cartón de Darío y la órbita
deposito(T.p3, T.p5, -48);
s("sfx/bsb-rueditas.wav", T.p3, 0, { desde: 7.6, dur: 0.7, fi: 0.03, fin: 0.25, techo: -46, vel: 0.85, lp: 2600 });
s("sfx/k-cloth_1.wav", T.m1, 0, { techo: -46 });
fibra(T.esc3, T.esc3f, -43); cinta(T.pega3);
whoosh(T.orb0, -42); pop(T.rotUno, -44);
// P4: pasos de los tres, la grúa, el rótulo rojo, silencio antes del remate
pasos(T.p4 - 0.1, T.r2 + 0.3, -45, 0.2);
s("sfx/k-metal-pesado-0.wav", T.p4 + 0.15, 0, { techo: -46, vel: 0.8, lp: 1800 });
voz("r2", T.r2, -1); voz("d2", T.d2, 0); voz("n2", T.n2, 0);
whoosh(T.grua0, -42); s("sfx/glitch-1.mp3", T.rotProm, 0, { techo: -44, dur: 0.22, fin: 0.06 }); pop(T.rotProm + 0.02, -44);
pasos(T.rodea0, T.rodea1, -46, 0.22);
voz("n3", T.n3, 0);
// P5: vibra el celular; Héctor en la vereda; la palmada en la caja; stinger después del remate del remate
vibra(T.vibra1, -42, 0.45);
calle(T.p5, P1 + 0.02, -47);
s("bgm/pizzicato-lleno.wav", T.p5, 0, { desde: 12.0, dur: r2(T.h3 - 0.2 - T.p5), fi: 0.1, fin: 0.25, techo: -42 });
voz("h2", T.h2, -1); voz("h3", T.h3, -1);
voz("h4", T.h4, 0);
s("sfx/bsb-palmada.wav", T.palma, 0, { desde: 0.27, dur: 0.4, fin: 0.1, techo: -40 }); s("sfx/k-book_place_1.wav", T.palma + 0.01, 0, { techo: -42 });
s("sfx/stinger.wav", fin("h4") + 0.06, 0, { techo: -33, dur: 0.7, fin: 0.25 });
pop(T.rotPlata, -44);
// ---- cartel ----
s("sfx/whoosh.mp3", P1 - 0.04, 0, { techo: -39, vel: 0.8 });
s("voice/narrador.wav", P1 + NAR0, -1, { voz: true, fin: 0.04 }); VOZ.push([r2(P1 + NAR0 - 0.3), r2(P1 + NAR0 + LEN.nar + 0.45)]);
s("bgm/pizzicato.wav", P1, 0, { desde: 4.0, dur: r2(P2 - P1), fi: 0.15, fin: 0.3, techo: -40, sinDuck: true });
for (const d of [0.12, 0.4, MAS_NAR + NAR0, MAS_NAR + NAR0 + 0.25]) pop(P1 + d + 0.02, -44);
s("sfx/whoosh.mp3", P2 - 0.28, 0, { techo: -38, vel: 1.15 });
// ---- parte 2 ----
s("bgm/pizzicato-lleno.wav", P2, 0, { loop: true, desde: 1.0, dur: r2(T.c - P2 + 0.1), fi: 0.4, fin: 0.1, techo: -37 });
s("bgm/pizzicato-lleno.wav", T.c - 0.05, 0, { desde: 8.0, dur: r2(DUR - T.c + 0.05), fi: 0.1, fin: 0.6, techo: -38 });
// Q1: la llamada, el celular (Reservar, Reservado ✓), la etiqueta impresa en los costados
deposito(P2, T.q2, -48);
voz("h1", T.h1b, -1, tel);
whoosh(T.q1i - 0.03, -46); toque(T.toca1); noti(T.ok1, -42);
voz("r1", T.r1b, -1);
whoosh(T.q1p - 0.03, -46); for (let i = 0; i < 2; i++) { imprime(T.etq + i * 0.16); pop(T.etq + i * 0.16 + 0.02, -43); }
pop(T.rotRes, -44);
// Q2: la rotisería arriba; el celular de Nico
deposito(T.q2, T.q3, -49);
whoosh(T.q2i - 0.03, -46); voz("n4", T.n4, 0);
toque(T.toca2); ding(T.ok2, -42); pop(T.rotVe, -44);
// Q3: el muelle; el celular de Rubén (Faltan 200 → Pedido ✓)
deposito(T.q3, T.q5, -48);
voz("d3", T.d3, 0);
whoosh(T.q3i - 0.03, -46); s("sfx/glitch-1.mp3", T.q3i + 0.1, 0, { techo: -42, dur: 0.3, fin: 0.08 }); vibra(T.q3i, -44, 0.4);
toque(T.toca3); ding(T.ok3, -41); pop(T.rotAvisa, -44);
// Q4: la grúa sobre los tres pallets, el panel
whoosh(T.q4 + 0.05, -42); pasos(T.q4 + 0.1, T.q4m - 0.1, -46, 0.24);
whoosh(T.q4m - 0.02, -46); s("sfx/k-tick-1.wav", T.cuenta + 0.12, 0, { techo: -44 }); s("sfx/k-tick-1.wav", T.cuenta + 0.28, 0, { techo: -44 }); s("sfx/cero.mp3", T.cuenta + 0.4, 0, { techo: -40 });
// Q5: la vereda (el camión estaciona), la oficina; el celular
vibra(T.vibra2, -42, 0.4); calle(T.q5, T.q5i, -47.5); oficina(T.q5, T.q5i, -49);
s("sfx/bsb-camion.wav", T.camion, 0, { techo: -42, desde: 1.0, dur: 1.6, fi: 0.2, fin: 0.5, lp: 2500 });
voz("h2", T.h2b, -1); voz("r4", T.r4, 0); if (CON_H5) voz("h5", T.h5, -1); else pop(T.pulgar, -44);
whoosh(T.q5i - 0.03, -46); toque(T.toca5); noti(T.toca5 + 0.3, -43);
// C: Rubén a cámara
deposito(T.c, DUR, -48);
voz("r5", T.r5, -1);
pop(T.palabra + 0.02, -42);
pop(T.cierre + 0.05, -44);
// pop suave en la entrada de cada burbuja
for (const t of [T.r1, T.g1, T.n1, T.d1, T.r2, T.d2, T.n2, T.n3, T.h2, T.h3, T.r1b, T.d3, T.h2b, T.r4, ...(CON_H5 ? [T.h5] : [])]) pop(t - 0.04, -46);
// la cama se agacha bajo la voz
for (const x of S) if (x[0].startsWith("bgm/") && !x[3].sinDuck) { x[3].duck = [...(x[3].duck || []), ...VOZ.filter(([a, b]) => a >= x[1] - 0.5 && b <= x[1] + (x[3].dur ?? 99) + 0.5).map(([a, b]) => [a, b, 0.35])]; }
// los tramos SIN voz: la cama más abajo (k = HUECO_K) para que los efectos manden y los huecos queden ≤ -31 LUFS
const HUECO_K = Number(process.env.HUECO_K ?? 0.6);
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
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", "assets/audio/mezcla-bus.wav", "-af", `volume=${gan}dB,alimiter=limit=0.675:attack=1:release=50:level=false,atrim=duration=${DUR}`, "-ar", "48000", "-c:a", "pcm_s16le", "assets/audio/mezcla.wav"]);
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
const ROT = r2(P1), IRIS = r2(P2 - 0.26);
const IRIS_C = "560px 1250px";   // el iris abre sobre el pallet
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
      <div id="precarga">Distribuidoras</div><div id="precarga2">HÉCTOR</div>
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
      tl.fromTo("#capa3d", { clipPath: "circle(90px at ${IRIS_C})" }, { clipPath: "circle(1900px at ${IRIS_C})", duration: 0.25, ease: "power1.in", immediateRender: false }, ${IRIS});
      tl.set("#capa3d", { clipPath: "none" }, ${r2(P2 - 0.02)});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
console.log(`listo: ${ESC.length} escenas, ${S.length} sonidos, ${DUR} s · P1 ${P1} · P2 ${P2} · cierre ${T.c} (${r2(DUR - T.c)} s) · parte 2 ${r2(DUR - P2)} s (${Math.round((100 * (DUR - P2)) / DUR)} %)`);
console.log(JSON.stringify(LEN));
