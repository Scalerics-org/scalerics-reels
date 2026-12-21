// Registro y tope de lo que se le manda a Speech-to-Text, por reel.
//
// Cada tramo que pasa por tiempos.mjs deja una línea en reels/<slug>/stt-uso.tsv (va a git con el
// reel): fecha, audio, segundos cobrados y si salió de Google o de la caché. Así se ve qué se midió y
// cuánto costó. Si el audio no está dentro de reels/<slug>/, la línea va a stt-uso.tsv de la caché.
//
// Tope: STT_TOPE_SEG segundos cobrados por reel (300 por defecto, 5 min). Medir una vez todas las tomas
// de un reel costó entre 18 y 214 s (mediana 121) en los 82 reels hechos por tomas. Por qué hace falta: del
// 15 al 17-12-2026, con la caché ya puesta, se cobraron ~630 s por reel en ~234 llamadas.
import fs from "node:fs";
import path from "node:path";

export const TOPE_SEG = Number(process.env.STT_TOPE_SEG || 300);

// La carpeta reels/<slug> que contiene al audio, o null si el audio no está en un reel.
function carpetaDelReel(audio) {
  let d = path.dirname(path.resolve(audio));
  while (d !== path.dirname(d)) {
    if (path.basename(path.dirname(d)) === "reels") return d;
    d = path.dirname(d);
  }
  return null;
}

// Segundos ya cobrados según un stt-uso.tsv (0 si no existe).
function segundosUsados(archivo) {
  if (!fs.existsSync(archivo)) return 0;
  return fs.readFileSync(archivo, "utf8").split("\n")
    .map((l) => Number(l.split("\t")[2]))
    .filter((n) => Number.isFinite(n))
    .reduce((a, b) => a + b, 0);
}

export function abrirRegistro(audio, carpetaCache) {
  const reel = carpetaDelReel(audio);
  const archivo = reel ? path.join(reel, "stt-uso.tsv") : path.join(carpetaCache, "stt-uso.tsv");
  const nombre = reel ? path.relative(reel, path.resolve(audio)) : path.resolve(audio);
  return {
    reel,
    archivo,
    // ¿Se puede cobrar este tramo sin pasar el tope del reel? Fuera de un reel no hay tope.
    alcanza: (seg) => !reel || segundosUsados(archivo) + seg <= TOPE_SEG,
    usados: () => segundosUsados(archivo),
    anotar(seg, origen) {
      try {
        fs.mkdirSync(path.dirname(archivo), { recursive: true });
        const linea = [new Date().toISOString(), nombre.replaceAll("\\", "/"), seg, origen].join("\t");
        fs.appendFileSync(archivo, linea + "\n");
      } catch (e) {
        console.error("no se pudo anotar en el registro de Speech-to-Text:", e.message);
      }
    },
  };
}
