// ================= POSES =================
// la mano que señala: desde el hombro hacia `objetivo`, a `alcance` m (en el espacio del cuerpo)
function senalar(per, pr, objetivo, alcance = 0.5, hombro = 0.95) {
  per.poner({ ...pr }); per.raiz.updateMatrixWorld(true);
  const pc = per.raiz.position.clone().add(V3(0, hombro, 0)), d = objetivo.clone().sub(pc).normalize();
  return aCuerpo(per, pc.addScaledVector(d, alcance));
}
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
