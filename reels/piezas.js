// Piezas y escenas de marca que se repiten entre videos: vidrio, gradas y cierre.
const mezcla = (a, b, k) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], cl(k)))).join(",")})`;
function vidrio(x, y, w, h, o = {}) { // panel centrado con canto, reflejos y brillo
  con({ x, y, r: o.r || 0, s: o.s ?? 1, a: o.a ?? 1 }, () => {
    caja(-w / 2 + 14, -h / 2 + 14, w, h, 14, "rgba(10,50,60,.75)");
    caja(-w / 2, -h / 2, w, h, 14, o.tinte || grad(-w / 2, -h / 2, w / 2, h / 2, "rgba(190,240,245,.55)", "rgba(80,170,185,.35)", "rgba(170,230,240,.5)"), o.borde || "#d7fbff", o.lw || 7);
    g.save(); g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 14); g.clip();
    for (const [d, a, n] of [[-.28, 80, .26], [-.02, 28, .2]]) { g.fillStyle = `rgba(255,255,255,${n})`; g.beginPath(); g.moveTo(w * d, -h / 2); g.lineTo(w * d + a, -h / 2); g.lineTo(w * d + a - h * .45, h / 2); g.lineTo(w * d - h * .45, h / 2); g.fill(); }
    if (o.barrido > 0 && o.barrido < 1) { const q = lerp(-w * 1.2, w * 1.2, o.barrido); g.fillStyle = "rgba(255,255,255,.6)"; g.beginPath(); g.moveTo(q, -h / 2); g.lineTo(q + 120, -h / 2); g.lineTo(q - 180, h / 2); g.lineTo(q - 300, h / 2); g.fill(); }
    g.restore();
  });
}
function dibujaGradas(pe, p) { // pe = tiempo de los escalones, p = tiempo del barandal
  const n = 6, dx = 150, dy = 92, x0 = 95, y0 = 1430, X = (i) => x0 + i * dx, Y = (i) => y0 - i * dy, alto = 330;
  luz(CX, CY, 700, "rgba(60,190,200,.45)");
  for (let i = 0; i < n; i++) { const k = sale((pe - i * .06) / .3), e = (1 - k) * 120; g.globalAlpha = k; g.fillStyle = grad(0, Y(i), 0, 1560, "#8d6e4f", "#2d2118"); g.fillRect(X(i), Y(i) + e, dx + 1, 1560 - Y(i)); caja(X(i) - 12, Y(i) + e - 20, dx + 16, 26, 6, "#d9b98f"); g.globalAlpha = 1; }
  const post = (i) => { const k = sale((p - .45 - i * .09) / .3), x = X(i) + dx / 2, y = Y(i) - 20; if (k <= 0) return; caja(x - 12, y - alto * k, 24, alto * k, 8, grad(x - 12, 0, x + 12, 0, "#6d7985", "#fff", "#7d8995")); caja(x - 28, y - 12, 56, 14, 5, "#c9d3dc"); };
  for (let i = 0; i < n - 1; i++) {
    const k = sale((p - .85 - i * .1) / .35); if (k <= 0) continue; const a = X(i) + dx / 2 + 22, b = a + dx - 44, m = -dy / dx, q = (x) => Y(i) - 20 + (x - X(i) - dx / 2) * m;
    g.save(); g.globalAlpha = k; g.translate(0, -(1 - k) * 160); g.beginPath(); g.moveTo(a, q(a) - 50); g.lineTo(b, q(b) - 50); g.lineTo(b, q(b) - alto + 45); g.lineTo(a, q(a) - alto + 45); g.closePath(); g.fillStyle = grad(a, q(a) - alto, b, q(b), "rgba(200,248,255,.7)", "rgba(70,170,185,.45)"); g.fill(); g.strokeStyle = "#d7fbff"; g.lineWidth = 4; g.stroke();
    g.clip(); g.fillStyle = "rgba(255,255,255,.35)"; g.beginPath(); g.moveTo(a + 35, q(b) - alto); g.lineTo(a + 65, q(b) - alto); g.lineTo(a + 5, q(a)); g.lineTo(a - 25, q(a)); g.fill(); g.restore();
  }
  for (let i = 0; i < n; i++) post(i);
  const k = sale((p - 1.35) / .5), ax = X(0) + dx / 2 - 30, ay = Y(0) - 20 - alto + 18, L = (n - 1) * dx + 60;
  if (k > 0) { const bx = ax + L * k, by = ay - L * k * dy / dx; g.lineCap = "round"; for (const [c, w, o] of [["#59646f", 40, 0], ["#c3cdd6", 30, -2], ["#fff", 9, -8]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(ax, ay + o); g.lineTo(bx, by + o); g.stroke(); } if (k < 1) luz(bx, by, 150, "#fff"); const s = (p - 1.9) / .6; if (s > 0 && s < 1) luz(ax + L * s, ay - L * s * dy / dx, 130, "#fff"); }
}
ESCENAS.gradas = (p) => dibujaGradas(p, p);
ESCENAS.cierre = (p, at) => {
  const m = at("Mauli"), y = 850; luz(CX, y, 720, "rgba(224,165,38,.6)", .8 + .2 * Math.sin(p * 4));
  con({ x: CX, y: y + 8 * Math.sin(p * 2.4), s: pop((p + .05) / .4) }, () => { g.shadowColor = "rgba(0,0,0,.6)"; g.shadowBlur = 60; g.shadowOffsetY = 24; caja(-330, -240, 660, 480, 48, "#fbf7ec"); g.shadowColor = "transparent"; g.drawImage(IMG.logo, -275, -200, 550, 400); });
  const k = at("escribeme"); con({ x: CX, y: 1190, a: k / .2, s: pop(k / .3) }, () => texto("Escríbeme", 0, 0, 104, "#fff", 900));
  con({ x: CX, y: 1330, a: m / .15, s: pop(m / .35) * (1 + .025 * Math.sin(Math.max(0, m) * 6)) }, () => {
    g.shadowColor = "rgba(224,165,38,.8)"; g.shadowBlur = 50; caja(-290, -72, 580, 144, 72, grad(-290, 0, 290, 0, "#e0a526", "#ffcf5a")); g.shadowBlur = 0; texto("MAULI", -40, 5, 84, "#17363a", 900);
    g.beginPath(); g.arc(212, 0, 50, 0, 7); g.fillStyle = "#17363a"; g.fill(); g.beginPath(); g.moveTo(192, -24); g.lineTo(240, 0); g.lineTo(192, 24); g.lineTo(202, 0); g.closePath(); g.fillStyle = "#fff"; g.fill();
  });
  const d = at("mensaje"); con({ x: CX, y: 1460, a: d / .25 }, () => texto("por mensaje directo", 0, 0, 52, "#fff", 800));
};
