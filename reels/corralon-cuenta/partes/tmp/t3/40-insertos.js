const INS_T = { g: new THREE.Group() }; crearFondoInserto(INS_T.g);
const TAB = crearCelInserto(Math.round(TW * 0.94), Math.round(TH * 0.94), 540, 1000, 36, { funda: 0x0b1220 }); INS_T.g.add(TAB.g);
{ const at = new THREE.Mesh(rbox(560 / PXK, 46 / PXK, 0.005, 16 / PXK, 2), new THREE.MeshBasicMaterial({ color: 0x2c4268 })); at.position.set(0, (960 - 1720) / PXK, -0.034); INS_T.g.add(at); }
const INS_C = { g: new THREE.Group() }; crearFondoInserto(INS_C.g);
const CEL = crearCelInserto(CW, CH, 540, 1000, 34, { camara: true, funda: 0x1f3254 }); INS_C.g.add(CEL.g);
// el celular de Mónica en su obra: cielo, el muro de ladrillo y la tierra detrás (no el mostrador del corralón)
const INS_O = { g: new THREE.Group() };
{
  const g = INS_O.g;
  const cie = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ color: 0xdde4e2 })); cie.position.z = -0.06; g.add(cie);
  const ladT = lienzo(512, 256, (x, w, h) => { x.fillStyle = "#d8d2c0"; x.fillRect(0, 0, w, h); for (let f = 0; f < 4; f++) for (let c = -1; c < 4; c++) { x.fillStyle = (f + c) % 3 ? "#b5694f" : "#a45d45"; x.fillRect(c * 128 + (f % 2) * 64 + 6, f * 64 + 6, 116, 52); } });
  ladT.wrapS = ladT.wrapT = THREE.RepeatWrapping; ladT.repeat.set(3.5, 4.5);
  const mu = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 1150 / PXK), new THREE.MeshBasicMaterial({ map: ladT, toneMapped: false })); mu.position.set(0, (960 - 1215) / PXK, -0.059); g.add(mu);
  const ti = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 340 / PXK), new THREE.MeshBasicMaterial({ color: 0xcfc9b6 })); ti.position.set(0, (960 - 1880) / PXK, -0.058); g.add(ti);
  for (const x of [-430, 430]) { const ca = new THREE.Mesh(new THREE.PlaneGeometry(30 / PXK, 1300 / PXK), new THREE.MeshBasicMaterial({ color: 0x1f3254 })); ca.position.set(x / PXK, (960 - 400) / PXK, -0.0585); g.add(ca); }
  const tb = new THREE.Mesh(new THREE.PlaneGeometry(1000 / PXK, 26 / PXK), new THREE.MeshBasicMaterial({ color: 0x1f3254 })); tb.position.set(0, (960 - 240) / PXK, -0.0584); g.add(tb);
}
const CELO = crearCelInserto(CW, CH, 540, 1000, 34, { camara: true, funda: 0x1f3254 }); INS_O.g.add(CELO.g);
for (const I of [INS_T, INS_C, INS_O]) { pegarACamara(I.g, camera, 10); I.g.visible = false; }
let claveTab = "", claveTab3 = "", claveCel = "";
const q = (v, n = 8) => Math.round(cl(v) * n) / n;
function estadoTab(t, pa) {
  if (pa === "Q1t") return { k: "aut", letras: Math.round(sg(t, T.busca, T.busca + 0.32) * 4), encontrado: t >= T.encontrado ? 1 : 0 };
  if (pa === "Q1f") return { k: "ret", firma: q(sg(t, T.firmaT, T.firmaT + 0.7), 14), flash: t >= T.foto && t < T.foto + 0.24 ? q(1 - (t - T.foto) / 0.24, 4) : 0, foto: t >= T.foto ? 1 : 0, registrado: t >= T.registrado ? 1 : 0 };
  if (pa === "Q3t") return { k: "no", pide: t >= T.pide ? 1 : 0 };
  return null;
}
function dibujarTab(x, e) {
  if (e.k === "aut") dibujarAutorizados(x, TW, TH, e); else if (e.k === "ret") dibujarRetiro(x, TW, TH, e); else if (e.k === "no") dibujarNoEsta(x, TW, TH, e); else dibujarReposoT(x, TW, TH);
}
function dibujarTabInserto(t, pa) {
  const e = estadoTab(t, pa); if (!e) return; const k = JSON.stringify(e); if (k === claveTab) return; claveTab = k;
  const x = TAB.tex.userData.x;
  x.save(); x.setTransform(TAB.IW / TW, 0, 0, TAB.IH / TH, 0, 0); dibujarTab(x, e); x.restore(); TAB.tex.needsUpdate = true;
}
// la tablet 3D del mostrador (parte 2): en reposo; en Q3b "Rechazado" (mirando a Gustavo y a la cámara)
function ponerTablet3D(t) {
  const e = t >= T.q3b && t < T.q4 ? { k: "no", rechazado: 1 } : t >= T.q1t && t < T.q2 ? { k: "ret", firma: 1, foto: 1, registrado: 1 } : { k: "rep" };
  const k = JSON.stringify(e); if (k === claveTab3) return; claveTab3 = k;
  dibujarTab(tabT.userData.x, e); tabT.needsUpdate = true;
}
function dibujarCelInserto(t, pa) {
  let I = CEL, k, f;
  if (pa === "Q2c") { I = CELO; const e = { llega: q(sg(t, T.llega, T.llega + 0.3), 6) }; k = pa + JSON.stringify(e); f = (x) => dibujarAviso(x, CW, CH, e); }
  else if (pa === "Q3c") { I = CELO; const e = { pulsa: t >= T.noRec - 0.06 ? 1 : 0, no: t >= T.noAut ? 1 : 0 }; k = pa + JSON.stringify(e); f = (x) => dibujarAutoriza(x, CW, CH, e); }
  else if (pa === "Q4c") { const e = { n: Math.min(4, Math.floor((t - T.q4c) / 0.1) + 2), pulsa: t >= T.pagar - 0.06 ? 1 : 0, pagado: t >= T.pagado ? 1 : 0 }; k = pa + JSON.stringify(e); f = (x) => dibujarEstado(x, CW, CH, e); }
  else return;
  if (k === claveCel) return; claveCel = k;
  f(I.tex.userData.x); I.tex.needsUpdate = true;
}
