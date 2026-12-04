const G_FINAL = (() => { try { return Number(fs.readFileSync("assets/audio/ganancia.txt", "utf8")) || 8.5; } catch { return 8.5; } })();
const TECHO = r2(-31 - Math.max(8.5, G_FINAL) - 2.5);   // -2,5: margen para dos efectos que se pisan en la misma ventana (puerta + chirrido + notificación)
const esCama = (f) => f.startsWith("bgm/") || /ventilador/.test(f);
const S = [];
const s = (f, t, db, o = {}) => S.push([f, r2(t), db, o]);
const pop = (t, techo = -40) => s("sfx/pop.mp3", t, 0, { desde: 0.11, techo });
const VOZ = [];
const voz = (f, t, db = -1, o = {}) => { s(`voice/${f}.wav`, t, db, { voz: true, fin: 0.04, ...o }); VOZ.push([r2(t - 0.3), r2(t + LEN[f] + 0.4)]); };
const noti = (t, techo = -38) => { s("sfx/vibra.wav", t - 0.2, 0, { techo: techo - 2, dur: 0.5, fin: 0.1 }); s("sfx/notification.mp3", t - 0.05, 0, { techo, dur: 0.35, fin: 0.12 }); };
const ding = (t, techo = -39) => s("sfx/cero.mp3", t, 0, { techo });
const toque = (t, techo = -38) => s("sfx/click-soft.mp3", t, 0, { techo });
const tic = (t, techo = -41) => s("sfx/k-tick-1.wav", t, 0, { techo });
const whoosh = (t, techo = -40) => s("sfx/whoosh-short.mp3", t, 0, { techo: Math.max(techo, -40) });   // (ronda 1, C8) solo en las transiciones grandes y audibles; los cortes plano/contraplano van secos
const tecla = (t, techo = -43) => s("sfx/key-press.mp3", t, 0, { desde: 0.1, techo, dur: 0.15, fin: 0.05 });
const pasos = (a, b, techo = -44, cada = 0.3) => { for (let t = a, i = 0; t < b; t += cada, i++) s(`sfx/paso-${i % 5}.wav`, t, 0, { techo }); };
const papel = (t, techo = -40, dur = 0.6) => s("sfx/papel.wav", t, 0, { desde: 0.38, techo, dur, fin: 0.12 });   // (r2) el archivo tiene 0,4 s mudos al principio
const ladrillo = (t, techo = -44, k = 0) => s(k % 2 ? "sfx/bsb-ladrillo2.wav" : "sfx/bsb-ladrillo.wav", t, 0, { techo, fin: 0.08 });   // ladrillo sobre la pila (BigSoundBank #1022, CC0)
const calle = (a, b, techo = -44) => s("sfx/calle-tramo.wav", a, 0, { loop: true, dur: r2(b - a), fi: 0.1, fin: 0.12, techo, lp: 2400 });
const metal = (t, techo = -42, k = 0) => s(["sfx/k-metal-liviano-2.wav", "sfx/k-metal-medio-1.wav", "sfx/k-metal-medio-3.wav"][k % 3], t, 0, { techo });   // puerta de locker
const candado = (t, techo = -40) => s("sfx/k-metal-click.wav", t, 0, { techo });
const MUS = (t0, t1, o = {}) => s("bgm/spinning.mp3", t0, 0, { desde: 8 + (t0 % 30), dur: r2(t1 - t0), fi: 0.15, fin: 0.15, techo: -40, ...o });
