// ================= POSES =================
const NADA = { ...CARA.neutra, ojos: { abiertos: 0.9, tension: 0.12, feliz: 0 }, cejas: { alto: 0.05, ang: 0.1 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.95 } };
const bocaVoz = (p, t, t0, env, k = 0.7) => {
  p.boca = { ...(p.boca || { sonrisa: 0.1, abierta: 0, ancho: 1 }) }; p.ojos = { ...(p.ojos || { abiertos: 1 }) };
  if (env && t >= t0 && t < t0 + env.length / 30) { const i = Math.floor((t - t0) * 30), f = (t - t0) * 30 - i; const e = lerp(env[i] ?? 0, env[i + 1] ?? 0, f); p.boca.abierta = Math.max(p.boca.abierta ?? 0, cl(e * 1.1 - 0.05) * k); }
  { const h = sg(t, t0 - 0.12, t0) * (1 - sg(t, t0 + env.length / 30, t0 + env.length / 30 + 0.15)); if (h > 0) p.boca.sonrisa = lerp(p.boca.sonrisa ?? 0, Math.min(p.boca.sonrisa ?? 0, 0.08), h); }
  if (t >= t0 - 0.05 && t < t0 + env.length / 30 + 0.05) p.ojos.abiertos = Math.max(p.ojos.abiertos ?? 1, 0.85);
};
function aCuerpo(per, w) { per.raiz.updateMatrixWorld(true); const v = per.cuerpo.worldToLocal(w.clone()); return [v.x, v.y, v.z]; }
const aC = (giro = 0, asiente = 0, ladea = 0.03) => ({ cabeza: { giro, asiente, ladea }, ojos: { x: giro * 0.6, y: 0.05 } });
const sube = (t, a, d = 0.3) => eio(sg(t, a, a + d));
const sube2 = (t, a, b) => eio(sg(t, a, b));
const mundo = (o, v) => { o.updateMatrixWorld(true); return o.localToWorld(v.clone()); };
const caraHacia = (per, w) => { per.raiz.updateMatrixWorld(true); const v = per.raiz.worldToLocal(w.clone()); return Math.atan2(v.x, v.z); };
// el celular en la mano de un personaje: entre las dos manos, mirando a `mira`
function celEnManos(cel, per, mira, alto = 0.07, adelante = 0.07) {
  per.raiz.updateMatrixWorld(true);
  const a = per.brazos[0].mano.getWorldPosition(new THREE.Vector3()), b = per.brazos[1].mano.getWorldPosition(new THREE.Vector3());
  cel.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(0, alto, 0));
  cel.position.add(mira.clone().sub(cel.position).setY(0).normalize().multiplyScalar(adelante));
  cel.lookAt(mira);
}
const cabezaW = (per) => { per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(0, 0.25, 0.1)); };
// cada boca se mueve solo con su voz: el que no habla queda con la boca cerrada (la sonrisa muy alta se dibuja abierta)
function callada(pr) { if (pr.boca && !((pr.boca.abierta ?? 0) > 0.02)) pr.boca = { ...pr.boca, abierta: 0, sonrisa: Math.min(pr.boca.sonrisa ?? 0, 0.6) }; else if (pr.boca) pr.boca = { ...pr.boca }; return pr; }
const manoW = (per, i) => per.brazos[i].mano.getWorldPosition(new THREE.Vector3());
const _q = new THREE.Quaternion(), _e = new THREE.Euler();
const MANO_I0 = [0.29, -0.06, 0.06], MANO_D0 = [-0.29, -0.06, 0.06];
const pie = (x, y, z, giro, extra = {}) => ({ x, y, z, giro, sentado: 0, inclina: 0.02, ...aC(0, 0.04), ...NADA, manoI: MANO_I0.slice(), codoI: [1, -0.6, -0.2], manoD: MANO_D0.slice(), codoD: [-1, -0.6, -0.2], dedoI: 0, dedoD: 0, ...extra });
const cara = (o) => ({ ojos: { abiertos: 1, x: 0, y: 0, feliz: 0, ...(o.ojos || {}) }, cejas: { alto: 0.1, ang: 0, ...(o.cejas || {}) }, boca: { sonrisa: 0.2, abierta: 0, ancho: 1, ...(o.boca || {}) } });
const sonr = (s = 0.5, f = 0.25) => cara({ ojos: { feliz: f }, cejas: { alto: 0.25 }, boca: { sonrisa: s, ancho: 1.05 } });
