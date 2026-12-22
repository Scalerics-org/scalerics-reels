// ================= CÁMARA =================
const _m = new THREE.Vector3();
let planoActual = "P1";
function catmull(CAM, t) {
  let i = 0; while (i + 1 < CAM.length - 1 && CAM[i + 1][0] <= t) i++;
  const a = CAM[i], b = CAM[i + 1] || a;
  if (b === a || b[0] <= a[0]) return a.slice(1, 8);
  const u = sg(t, a[0], b[0]);
  const p1 = a.slice(1, 8), p2 = b.slice(1, 8);
  const p0 = i > 0 ? CAM[i - 1].slice(1, 8) : p1;
  const p3 = i + 2 < CAM.length ? CAM[i + 2].slice(1, 8) : p2;
  const u2 = u * u, u3 = u2 * u;
  return p1.map((_, j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3));
}
function ponerCam(v, t, quieta = false) {
  const mano = quieta ? 0 : Math.sin(t * 0.9) * 0.003;
  camera.up.set(0, 1, 0);
  camera.position.set(v[0] + mano, v[1] + (quieta ? 0 : Math.sin(t * 0.67) * 0.002), v[2]);
  camera.fov = v[6]; camera.updateProjectionMatrix();
  camera.lookAt(_m.set(v[3], v[4], v[5]));
}
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
// la cámara de frente a una pantalla (plano local del objeto) que llena `llena` del alto del cuadro: [px,py,pz,mx,my,mz,fov]
function vistaPantalla(obj, centroLocal, normalLocal, alto, llena, fov, extra = 0, dy = 0) {
  obj.updateMatrixWorld(true);
  const c = obj.localToWorld(centroLocal.clone()), n = normalLocal.clone().transformDirection(obj.matrixWorld);
  const d = alto / llena / (2 * Math.tan((fov * D2R) / 2)) + extra;
  const up = V3(0, 1, 0).transformDirection(obj.matrixWorld);
  const p = c.clone().add(n.multiplyScalar(d)).addScaledVector(up, dy), m = c.clone().addScaledVector(up, dy);
  return { v: [p.x, p.y, p.z, m.x, m.y, m.z, fov], up };
}
function camPantalla(obj, centroLocal, normalLocal, alto, llena, fov, t, extra = 0, dy = 0) {
  const { v, up } = vistaPantalla(obj, centroLocal, normalLocal, alto, llena, fov, extra, dy);
  ponerCam(v, t, true); camera.up.copy(up); camera.lookAt(v[3], v[4], v[5]);
}
const lerpV = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));

const costura = (() => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: C.navy })); g.add(b); const l = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: C.cr })); l.position.z = 0.001; l.userData.orden = 1; g.add(l); g.userData = { b, l }; return pegarACamara(g, camera, 36); })();
function ponerCostura(on) { costura.visible = on; if (!on) return; const k = halfK(); costura.position.set(0, 0, -1); costura.scale.setScalar(k); costura.userData.b.scale.set(1100, 18, 1); costura.userData.l.scale.set(1100, 6, 1); }
const camA = new THREE.PerspectiveCamera(40, 1080 / 960, 0.02, 200), camB = new THREE.PerspectiveCamera(40, 1080 / 960, 0.02, 200);
scene.add(camA, camB);
function ponerCamX(cam, v) { cam.position.set(v[0], v[1], v[2]); cam.up.set(0, 1, 0); cam.fov = v[6]; cam.updateProjectionMatrix(); cam.lookAt(v[3], v[4], v[5]); cam.updateMatrixWorld(true); }
camera.far = 200; camera.updateProjectionMatrix();
function fin(k) { return r2(T[k] + LEN[k]); }
const bocaVoz = (p, t, t0, env, k = 0.7) => {
  if (env && t >= t0 && t < t0 + env.length / 30) { const i = Math.floor((t - t0) * 30), f = (t - t0) * 30 - i; const e = lerp(env[i] ?? 0, env[i + 1] ?? 0, f); p.boca = { ...(p.boca || {}), abierta: Math.max(p.boca?.abierta ?? 0, cl(e * 1.1 - 0.05) * k), sonrisa: Math.min(p.boca?.sonrisa ?? 0.1, 0.35) }; p.ojos = { ...(p.ojos || {}), abiertos: Math.max(p.ojos?.abiertos ?? 1, 0.85) }; }
};
function aCuerpo(per, w) { per.raiz.updateMatrixWorld(true); const v = per.cuerpo.worldToLocal(w.clone()); return [v.x, v.y, v.z]; }
const giroA = (x, z, wx, wz) => Math.atan2(wx - x, wz - z);
function enMano(obj, per, mira, local, giro = 0, agarre = V3(0, -0.075, -0.015)) {
  per.raiz.updateMatrixWorld(true);
  obj.position.copy(per.cuerpo.localToWorld(local.clone())); obj.lookAt(mira); obj.rotateZ(giro); obj.updateMatrixWorld(true);
  return aCuerpo(per, obj.localToWorld(agarre.clone()));
}
const manoW = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
const LADO = [0.29, -0.06, 0.04], LADO_D = [-0.29, -0.06, 0.04];
function pose(x, y, z, giro, t, extra = {}) {
  return { x, y, z, giro, inclina: 0.03, cabeza: { giro: 0, asiente: 0.04, ladea: 0.02 }, ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0 }, cejas: { alto: 0.15, ang: 0.05 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 1 }, manoI: LADO, codoI: [1, 0.2, -0.2], manoD: LADO_D, codoD: [-1, 0.2, -0.2], dedoI: 0, dedoD: 0, t, ...extra };
}
const cara = (pr, c) => Object.assign(pr, c);
const SONRIE = (k = 0.5) => ({ ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 0.97, feliz: 0.3 * k + 0.1 }, cejas: { alto: 0.25, ang: 0 }, boca: { sonrisa: 0.3 + 0.4 * k, abierta: 0, ancho: 1.05 } });
const CANSADO = { ...CARA.resignado, ojos: { x: 0, y: -0.1, abiertos: 0.62, tension: 0.3 }, cejas: { alto: 0.35, ang: 0.65 }, boca: { sonrisa: -0.35, abierta: 0, ancho: 0.95 } };
const cabezaW = (per) => { per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(0, 0.1, 0)); };
function mateEnMano(per, i = 1) { mate.visible = true; mate.position.copy(manoW(per, i)).add(V3(0, -0.075, 0)); mate.rotation.set(0, per.raiz.rotation.y - Math.PI / 2, 0); }
// el objeto `obj` en la mano `lado` del personaje, a la altura del pecho, mirando a `mira` (tablas, celulares)
function sostener(per, pr, lado, obj, mira, local, escala = 1, agarre) {
  obj.visible = true; obj.scale.setScalar(escala);
  const m = enMano(obj, per, mira, local, 0, agarre); if (lado === "I") { pr.manoI = m; pr.codoI = [1, -0.6, -0.2]; } else { pr.manoD = m; pr.codoD = [-1, -0.6, -0.2]; }
  per.poner(pr); enMano(obj, per, mira, local, 0, agarre);
}
// algo chico en la mano (lapicera, paquete): sigue a la mano
function enLaMano(obj, per, i, off = V3(0, -0.02, 0.03), rot = [0, 0, 0]) { obj.visible = true; obj.position.copy(manoW(per, i)).add(off); obj.rotation.set(per.raiz.rotation.y + rot[0], rot[1], rot[2]); obj.rotation.order = "YXZ"; obj.rotation.set(rot[0], per.raiz.rotation.y + rot[1], rot[2]); }
const TAB_AGARRE = V3(0, -0.12, -0.012);

// señalar: el brazo `lado` ("I" o "D") estirado hacia `obj` (mundo), con el índice; `k` 0..1 sube el brazo desde el costado
function senala(per, pr, lado, obj, k = 1, largo = 0.56, dyMax = 0.25, dedo = true) {
  per.poner(pr); per.raiz.updateMatrixWorld(true);
  const hombro = per.cuerpo.localToWorld(V3(lado === "I" ? 0.2 : -0.2, 0.42, 0.02));
  const dir = obj.clone().sub(hombro); const L = dir.length(); dir.y = Math.max(-dyMax, Math.min(dyMax, dir.y / Math.max(L, 1e-3))) * Math.max(L, 1e-3); dir.normalize();
  const mano = hombro.clone().addScaledVector(dir, Math.min(largo, L - 0.04));
  const reposo = per.cuerpo.localToWorld(V3(...(lado === "I" ? LADO : LADO_D)));
  const m = aCuerpo(per, reposo.lerp(mano, eio(cl(k))));
  if (lado === "I") { pr.manoI = m; pr.codoI = [1, -0.4, -0.3]; pr.dedoI = dedo ? cl(k * 1.4) : 0; } else { pr.manoD = m; pr.codoD = [-1, -0.4, -0.3]; pr.dedoD = dedo ? cl(k * 1.4) : 0; }
  per.poner(pr);
}
