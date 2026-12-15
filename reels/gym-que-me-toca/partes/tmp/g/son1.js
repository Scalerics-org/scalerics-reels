// ================= SONIDO: una pista premezclada =================
// [archivo, inicio en el reel, ganancia dB, opciones: { desde, dur, fin (fundido de salida s), fi (fundido de entrada),
//  voz: true (sin techo), loop: true, lp (pasabajos), hp (pasaaltos), vel (cambio de velocidad/tono, asetrate),
//  duck: [[a, b, k]] (baja la cama k en fundidos de 0,4 s), techo, pico }]
// Techo por efecto ANTES de la ganancia final: en el final, ningún efecto ni la cama pasan -31 LUFS.
const G_FINAL = (() => { try { return Number(fs.readFileSync("assets/audio/ganancia.txt", "utf8")) || 8.5; } catch { return 8.5; } })();
const TECHO = r2(-31 - Math.max(8.5, G_FINAL) - 2.5);   // -2,5: margen para dos efectos que se pisan en la misma ventana
const esCama = (f) => f.startsWith("bgm/") || /lluvia|ventilador/.test(f);
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(t), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.3), r2(t + (o.dur ?? LEN[f]) + 0.4)]); };
const noti = (t, techo = -40, full = false) => s("sfx/notification.mp3", t - 0.05, 0, { techo, dur: 0.35, fin: 0.12, full });
const vibra = (t, techo = -42) => s("sfx/vibra.wav", t, 0, { techo, dur: 0.5, fin: 0.1 });
const ding = (t, techo = -39) => s("sfx/cero.mp3", t, 0, { techo, full: true });
const toque = (t, techo = -41) => s("sfx/click-soft.mp3", t, 0, { techo, full: true });
const tic = (t, techo = -41) => s("sfx/k-tick-1.wav", t, 0, { techo });
const whoosh = (t, techo = -40) => s("sfx/whoosh-short.mp3", t, 0, { techo: Math.max(techo, -40) });
const tecla = (t, techo = -43) => s("sfx/key-press.mp3", t, 0, { desde: 0.1, techo, dur: 0.15, fin: 0.05 });
const pasos = (a, b, techo = -44, cada = 0.3) => { for (let t = a, i = 0; t < b; t += cada, i++) s(`sfx/paso-${i % 5}.wav`, t, 0, { techo, hp: 200 }); };
const MUS = (t0, t1, o = {}) => s("bgm/spinning.mp3", t0, 0, { desde: 8 + (t0 % 30), dur: r2(t1 - t0), fi: 0.15, fin: 0.15, techo: -40, ...o });
const lluvia = (f, a, b, techo, o = {}) => s(`sfx/${f}.wav`, a, 0, { loop: true, desde: (a * 1.7) % 8, dur: r2(b - a), fi: 0.12, fin: 0.15, techo, ...o });
