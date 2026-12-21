// Tiempos por palabra de la locución, con la ortografía del guion (para subtítulos y escenas).
// Transcribe con Speech-to-Text de Google (whisper no anda en la nube: Hugging Face está bloqueado)
// y alinea lo que oyó contra el guion; las palabras que no oyó bien se interpolan.
// Uso: node herramientas/tiempos.mjs <locucion.wav> <guion.txt> <palabras.json>
//
// Speech-to-Text se cobra por segundo mandado. Cada respuesta queda guardada por el hash del audio
// y del pedido (en $STT_CACHE, o en la carpeta temporal de la máquina): volver a correrlo sobre el
// mismo audio con el mismo guion no llama a Google y da exactamente lo mismo. El 1 al 15-12-2026 la
// rutina hizo 7.707 llamadas (345 min, US$ 6,86), casi todas tomas cortas medidas más de una vez.
// Cada tramo queda anotado en reels/<slug>/stt-uso.tsv y hay un tope por reel: ver stt-uso.mjs.
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execSync } from "node:child_process";
import { llamar } from "./google.mjs";
import { abrirRegistro, TOPE_SEG } from "./stt-uso.mjs";

const CACHE = process.env.STT_CACHE || path.join(os.tmpdir(), "scalerics-stt");
const BYTES_POR_SEGUNDO = 16000 * 2; // LINEAR16 mono a 16 kHz
const SIN_TOPE = 3; // código de salida cuando el reel ya gastó su tope

// Devuelve la respuesta de Speech-to-Text para un tramo, de la caché si ya se pidió igual.
async function reconocer(pcm, config, uso, registro) {
  const clave = crypto.createHash("sha256").update(JSON.stringify(config)).update(pcm).digest("hex");
  const archivo = path.join(CACHE, clave + ".json");
  try {
    const guardada = JSON.parse(fs.readFileSync(archivo, "utf8"));
    uso.cache++;
    registro.anotar(0, "cache");
    return guardada;
  } catch {
    // no estaba (o quedó a medio escribir): se pide de nuevo
  }
  const seg = Math.ceil(pcm.length / BYTES_POR_SEGUNDO);
  if (!registro.alcanza(seg)) {
    // "oyó:" a stdout para que quede en medidas.tsv aunque el que llama filtre la salida
    console.log(`oyó: (SIN MEDIR: el reel ya gastó ${registro.usados()} s de Speech-to-Text y el tope es ${TOPE_SEG} s; ver ${registro.archivo})`);
    console.error("Tope de Speech-to-Text del reel: no midas variantes ni recortes, elegí con lo ya medido (partes/rec/medidas.tsv). " +
      "Si de verdad hace falta más, corré con STT_TOPE_SEG=<segundos> y anotá por qué en NOTAS-constructor.md.");
    process.exit(SIN_TOPE);
  }
  const j = await llamar("https://speech.googleapis.com/v1/speech:recognize", {
    config,
    audio: { content: pcm.toString("base64") },
  });
  uso.segundos += seg;
  registro.anotar(seg, "google");
  try {
    fs.mkdirSync(CACHE, { recursive: true });
    const tmp = `${archivo}.${process.pid}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(j));
    fs.renameSync(tmp, archivo);
  } catch (e) {
    console.error("no se pudo guardar en la caché de Speech-to-Text:", e.message);
  }
  return j;
}

const [audio, guion, salida] = process.argv.slice(2);
if (!salida) {
  console.error("uso: node herramientas/tiempos.mjs <locucion.wav> <guion.txt> <palabras.json>");
  process.exit(1);
}

const G = fs.readFileSync(guion, "utf8").split(/\s+/).filter(Boolean);
const norm = (t) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");
const dur = Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 "${audio}"`, { encoding: "utf8" }));

// Speech-to-Text síncrono acepta hasta 1 minuto: tramos de 50 s con 5 s de solape.
const TRAMO = 50, SOLAPE = 5;
const frases = [...new Set(G.map((g) => g.replace(/[^\p{L}\p{N}]/gu, "")).filter(Boolean))].slice(0, 500);
const oidas = [];
const uso = { segundos: 0, cache: 0 };
const registro = abrirRegistro(audio, CACHE);
for (let desde = 0; desde < dur; desde += TRAMO) {
  const tmp = path.join(os.tmpdir(), `tramo-${process.pid}-${desde}.raw`);
  execSync(`ffmpeg -hide_banner -loglevel error -y -ss ${desde} -t ${TRAMO + SOLAPE} -i "${audio}" -ac 1 -ar 16000 -f s16le "${tmp}"`);
  const pcm = fs.readFileSync(tmp);
  fs.unlinkSync(tmp);
  const j = await reconocer(pcm, {
    encoding: "LINEAR16",
    sampleRateHertz: 16000,
    languageCode: "es-UY",
    enableWordTimeOffsets: true,
    speechContexts: [{ phrases: frases }],
  }, uso, registro);
  const seg = (s) => Number(String(s ?? "0s").replace("s", ""));
  for (const r of j.results ?? []) {
    for (const w of r.alternatives?.[0]?.words ?? []) {
      const ini = desde + seg(w.startTime);
      // del solape, quedarse con lo que oyó el tramo siguiente
      if (desde + TRAMO < dur && ini >= desde + TRAMO) continue;
      oidas.push({ t: w.word, ini, fin: desde + seg(w.endTime) });
    }
  }
}
console.log("oyó:", oidas.map((w) => w.t).join(" "));
console.log(`Speech-to-Text: ${uso.segundos} s cobrados` + (uso.cache ? `, ${uso.cache} tramo(s) de la caché (gratis)` : "") +
  (registro.reel ? ` · el reel lleva ${registro.usados()} de ${TOPE_SEG} s` : ""));

// Speech-to-Text pega el silencio de una pausa al principio de la palabra que sigue: si dentro
// de una palabra termina un silencio, la palabra en realidad arranca ahí.
const finesDeSilencio = [...execSync(`ffmpeg -hide_banner -i "${audio}" -af silencedetect=noise=-35dB:d=0.12 -f null - 2>&1`, { encoding: "utf8", shell: true })
  .matchAll(/silence_end: ([\d.]+)/g)].map((m) => Number(m[1]));
for (const w of oidas) {
  const dentro = finesDeSilencio.filter((b) => b > w.ini && b < w.fin - 0.05);
  if (dentro.length) w.ini = Math.max(...dentro);
}

// Alineación por subsecuencia común más larga entre guion y lo oído.
const a = G.map(norm), b = oidas.map((w) => norm(w.t));
const L = Array.from({ length: a.length + 1 }, () => new Int32Array(b.length + 1));
for (let i = a.length - 1; i >= 0; i--)
  for (let k = b.length - 1; k >= 0; k--)
    L[i][k] = a[i] && a[i] === b[k] ? L[i + 1][k + 1] + 1 : Math.max(L[i + 1][k], L[i][k + 1]);
const st = Array(G.length).fill(null), en = Array(G.length).fill(null);
for (let i = 0, k = 0; i < a.length && k < b.length; ) {
  if (a[i] && a[i] === b[k]) { st[i] = oidas[k].ini; en[i] = oidas[k].fin; i++; k++; }
  else if (L[i + 1][k] >= L[i][k + 1]) i++;
  else k++;
}
for (let i = 0; i < G.length; ) {
  if (st[i] !== null) { i++; continue; }
  let j = i;
  while (j < G.length && st[j] === null) j++;
  const desde = i > 0 ? en[i - 1] : 0, hasta = j < G.length ? st[j] : Math.min(dur, desde + 0.35 * (j - i));
  for (let k = i; k < j; k++) {
    st[k] = desde + ((hasta - desde) * (k - i)) / (j - i);
    en[k] = desde + ((hasta - desde) * (k - i + 1)) / (j - i);
  }
  console.log("interpolado:", G.slice(i, j).join(" "));
  i = j;
}
const r3 = (x) => Math.round(x * 1000) / 1000;
fs.writeFileSync(salida, JSON.stringify(G.map((t, i) => ({ id: i, text: t, start: r3(st[i]), end: r3(en[i]) }))));
console.log(`${G.length} palabras → ${salida} (voz de ${dur.toFixed(2)} s)`);
