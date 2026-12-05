function microTachado(x, cx, cy, r, activo) {
  x.fillStyle = activo ? "#efeee5" : "#1f3254"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
  const c = activo ? "#16243d" : "#efeee5";
  x.fillStyle = c; x.beginPath(); x.roundRect(cx - r * 0.17, cy - r * 0.55, r * 0.34, r * 0.62, r * 0.17); x.fill();
  x.strokeStyle = c; x.lineWidth = r * 0.11; x.lineCap = "round"; x.beginPath(); x.arc(cx, cy - r * 0.1, r * 0.34, 0.2, Math.PI - 0.2); x.stroke(); x.beginPath(); x.moveTo(cx, cy + r * 0.24); x.lineTo(cx, cy + r * 0.46); x.stroke();
  if (activo) { x.strokeStyle = "#c7655b"; x.lineWidth = r * 0.16; x.beginPath(); x.moveTo(cx - r * 0.5, cy - r * 0.5); x.lineTo(cx + r * 0.5, cy + r * 0.5); x.stroke(); }
}
// ---- la llamada de don Alberto: seg < 0 = entrante; mute = el micrófono silenciado ----
function pantLlamada(x, w, h, seg, mute = false, toque = -1) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.textAlign = "center"; x.textBaseline = "middle";
  avatar(x, AVATAR.alberto, w / 2, 320, 150);
  x.fillStyle = "#efeee5"; ajustar(x, "Don Alberto", 900, 76, w - 50); x.fillText("Don Alberto", w / 2, 560);
  x.fillStyle = "#b9cde0"; x.font = F(700, 50); x.fillText("propietario", w / 2, 636);
  if (seg < 0) {
    x.fillStyle = "#5ce611"; x.font = F(800, 54); x.fillText("Llamada entrante", w / 2, 740);
    x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2 - 140, 960, 78, 0, 7); x.fill();
    x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2 + 140, 960, 78, 0, 7); x.fill();
    x.strokeStyle = "#efeee5"; x.lineWidth = 18; x.lineCap = "round"; for (const cx of [w / 2 - 140, w / 2 + 140]) { x.beginPath(); x.arc(cx, 978, 38, Math.PI * 1.15, Math.PI * 1.85); x.stroke(); }
    if (toque >= 0) { x.strokeStyle = "rgba(239,238,229,0.85)"; x.lineWidth = 10; x.beginPath(); x.arc(w / 2 + 140, 960, 84 + toque * 14, 0, 7); x.stroke(); x.fillStyle = "rgba(239,238,229,0.45)"; x.beginPath(); x.arc(w / 2 + 140, 960, 40, 0, 7); x.fill(); }   // (r1) el toque en el verde
    return;
  }
  x.fillStyle = "#efeee5"; x.font = F(800, 54); x.fillText(`${Math.floor(seg / 60)}:${String(seg % 60).padStart(2, "0")}`, w / 2, 740);
  const cs = [w / 2 - 190, w / 2, w / 2 + 190];
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cs[0], 930, 74, 0, 7); x.fill(); parlante(x, cs[0], 930, 54);
  microTachado(x, cs[1], 930, 74, mute);
  x.fillStyle = "#c7655b"; x.beginPath(); x.arc(cs[2], 930, 74, 0, 7); x.fill();
  x.strokeStyle = "#efeee5"; x.lineWidth = 18; x.lineCap = "round"; x.beginPath(); x.arc(cs[2], 950, 36, Math.PI * 1.15, Math.PI * 1.85); x.stroke();
  x.fillStyle = "#efeee5"; x.font = F(700, 34); x.fillText("altavoz", cs[0], 1048); x.fillStyle = mute ? "#c7655b" : "#efeee5"; x.fillText(mute ? "silenciado" : "silenciar", cs[1], 1048); x.fillStyle = "#efeee5"; x.fillText("colgar", cs[2], 1048);
}
function pantHora(x, w, h, hora, dia) { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 150); x.fillText(hora, w / 2, 400); x.font = F(700, 52); x.fillStyle = "#b9cde0"; x.fillText(dia, w / 2, 520); }
