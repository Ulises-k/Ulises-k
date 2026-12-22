// Un dibujo por escena. p = segundos en la escena; at("palabra") = segundos desde que se dice.
function martillo(ang) { // pivote abajo a la derecha; la cabeza pega en (522,1062) con ang=0
  con({ x: 1010, y: 1440, r: ang }, () => {
    g.rotate(-.76);
    g.shadowColor = "rgba(0,0,0,.6)"; g.shadowBlur = 40; g.shadowOffsetY = 20;
    caja(-30, -560, 60, 720, 28, grad(-30, 0, 30, 0, "#7a431d", "#d08a4a", "#8a4e23"));
    caja(-34, -90, 68, 250, 30, grad(-34, 0, 34, 0, "#111820", "#3b4a58", "#141b22"));
    caja(-150, -650, 260, 130, 22, grad(0, -650, 0, -520, "#f3f7fa", "#93a1ad", "#4b5763"));
    caja(-186, -666, 56, 162, 14, grad(0, -666, 0, -504, "#fff", "#a9b6c1", "#5a6672"));
    g.beginPath(); g.moveTo(106, -646); g.quadraticCurveTo(210, -640, 240, -540); g.quadraticCurveTo(180, -570, 106, -560); g.closePath(); g.fillStyle = grad(0, -646, 0, -540, "#e4ebf0", "#66727e"); g.fill();
  });
}
const vaiven = (t, golpes) => { // ángulo del martillo: cae acelerando y rebota
  let a = .75; for (const h of golpes) { const d = t - h; if (d < 0) return d > -.22 ? a * (1 - Math.pow(1 + d / .22, 2)) : a; a = .75 * sale(d / .4); } return a;
};
ESCENAS.golpe = (p, at) => {
  const h = [Math.max(.3, p - at("vidrio")), p - at("golpes")], d = Math.min(...h.map((x) => (p >= x ? p - x : 9)));
  const tiembla = d < .5 ? Math.sin(d * 75) * 13 * Math.exp(-d * 9) : 0;
  luz(CX - 60, CY, 620, "rgba(70,190,210,.5)");
  vidrio(430 + tiembla, 1010, 600, 800, { r: tiembla * .0009, barrido: (p - h[1] - .3) / .7 });
  if (d < .25) luz(522, 1062, 260, "#fff", 1 - d / .25); onda(522, 1062, d);
  for (let i = 0; i < 16 && d < .5; i++) { const a = azar(i) * 6.28, r = 60 + 330 * sale(d / .5) * (.5 + azar(i + 9)); g.strokeStyle = `rgba(255,225,150,${1 - d / .5})`; g.lineWidth = 6; g.beginPath(); g.moveTo(522 + Math.cos(a) * r, 1062 + Math.sin(a) * r); g.lineTo(522 + Math.cos(a) * (r + 34), 1062 + Math.sin(a) * (r + 34)); g.stroke(); }
  martillo(vaiven(p, h)); sello("NI UN RASGUÑO", 480, 1500, "#35d07f", at("golpes") - .45, 70);
};
ESCENAS.nombre = (p, at) => { luz(CX, CY, 700, "rgba(224,165,38,.5)"); vidrio(CX, CY + 20, 620, 820, { r: .03 * Math.sin(p * 2), s: 1.05, barrido: p / .9 }); sello("TEMPLADO", CX, CY + 20, "#ffc93c", at("templado"), 128); onda(CX, CY, at("templado") - .12, "255,201,60", 620); };
function llama(x, y, h, t, i) { const w = h * .42, m = Math.sin(t * 9 + i * 2) * w * .35; g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w, y - h * .5, x + m, y - h); g.quadraticCurveTo(x + w, y - h * .5, x + w, y); g.fill(); }
ESCENAS.horno = (p, at) => {
  const k = sale((p + .1) / 1.6), y0 = 640;
  caja(130, y0, 820, 800, 44, grad(130, 0, 950, 0, "#2b333c", "#66727e", "#2b333c"), "#8d99a5", 6);
  caja(185, y0 + 55, 710, 640, 26, grad(0, y0, 0, y0 + 700, "#2a0a04", "#7d1f06", "#ff7a18"));
  luz(CX, y0 + 480, 620, "rgba(255,120,20,.9)", .5 + .4 * k);
  g.save(); g.beginPath(); g.roundRect(185, y0 + 55, 710, 640, 26); g.clip();
  const llamas = (c, e) => { g.fillStyle = c; for (let i = 0; i < 9; i++) llama(215 + i * 82, y0 + 705, (200 + 90 * azar(i) + 40 * Math.sin(p * 11 + i * 3)) * e * (.6 + .5 * k), p, i); };
  llamas("rgba(255,90,20,.85)", 1);
  vidrio(CX, y0 + 350, 340, 450, { tinte: mezcla([120, 200, 210], [255, 120, 30], k), borde: mezcla([215, 251, 255], [255, 235, 150], k) });
  llamas("rgba(255,205,70,.9)", .55); g.restore();
  for (let i = 0; i < 5; i++) caja(300 + i * 104, y0 + 728, 64, 26, 13, i / 5 < k ? "#ff8a1f" : "#1a2027");
  contador("+" + Math.round(600 * sale((at("600") + 1) / 1.1)), "°C", CX, 1500, (p - .15) / .3);
};
ESCENAS.aire = (p, at) => {
  const t = at("enfrian"), k = cl(t / 1.0);
  luz(CX, CY, 640, k < .5 ? "rgba(255,120,30,.7)" : "rgba(60,170,255,.7)", Math.abs(k - .5) * 2);
  vidrio(CX, CY + 20, 400, 700, { tinte: mezcla([255, 120, 30], [120, 210, 240], k), borde: mezcla([255, 235, 150], [225, 250, 255], k) });
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) {
    const y = CY - 270 + i * 145;
    if (t > 0) for (let j = 0; j < 4; j++) { const f = (t * 2.6 + j / 4 + azar(i) ) % 1, x = CX + s * lerp(390, 205, f); g.strokeStyle = `rgba(200,238,255,${.9 * Math.sin(Math.PI * f)})`; g.lineWidth = 9; g.lineCap = "round"; g.beginPath(); g.moveTo(x, y + (j - 1.5) * 15); g.lineTo(x + s * 60, y + (j - 1.5) * 13); g.stroke(); }
    con({ x: CX + s * 460, y, sx: s }, () => { caja(-6, -46, 130, 92, 14, grad(0, -46, 0, 46, "#dfe7ee", "#7f8d9a", "#46525e")); g.beginPath(); g.moveTo(-6, -40); g.lineTo(-58, -20); g.lineTo(-58, 20); g.lineTo(-6, 40); g.fillStyle = "#5d6b78"; g.fill(); });
  }
  for (let i = 0; i < 14 && t > .1; i++) { const f = (t * .7 + azar(i)) % 1; luz(CX - 190 + 380 * azar(i + 3), CY - 330 - 160 * f, 80, "rgba(220,240,255,.5)", (1 - f) * .7); }
  etiqueta("ENFRIADO DE GOLPE", CX, 1500, "#5cc4ff", at("golpe") / .25, 46);
};
ESCENAS.barras = (p, at) => {
  const b = 1390, k = sale(at("resiste") / 1.3), h1 = 170 * sale(p / .4), h2 = 170 + 510 * k;
  g.fillStyle = "rgba(255,255,255,.35)"; g.fillRect(150, b, 780, 6);
  caja(210, b - h1, 260, h1, 18, grad(0, b - 170, 0, b, "#8b95a5", "#4a5363")); texto("×1", 340, b - h1 / 2, 84, "#fff", 900);
  luz(740, b - h2 / 2, 460, "rgba(60,200,220,.6)", k); const h = h2 * sale(p / .4);
  caja(610, b - h, 260, h, 18, grad(0, b - h, 0, b, "#9df3ff", "#1f8ea6"), "#d7fbff", 5);
  texto("×" + Math.min(4, 1 + Math.floor(k * 3.05)), 740, b - h / 2, 84 + 76 * k, "#fff", 900); onda(740, b - h, at("veces") - .1, "157,243,255", 340);
  etiqueta("NORMAL", 340, b + 75, "#8b95a5", p / .3, 42); etiqueta("TEMPLADO", 740, b + 75, "#5fe0f0", (p - .1) / .3, 42);
};
function trozo(pts, cx, cy, x, y, r, fill, lw) { con({ x, y, r }, () => { g.beginPath(); pts.forEach(([a, b], i) => (i ? g.lineTo(a - cx, b - cy) : g.moveTo(a - cx, b - cy))); g.closePath(); g.fillStyle = fill; g.fill(); g.strokeStyle = "rgba(230,253,255,.95)"; g.lineWidth = lw; g.stroke(); }); }
ESCENAS.romper = (p, at) => {
  const t = at("rompe") - .12, suelo = 1400, w = 370, h = 560, y0 = 730;
  g.fillStyle = "rgba(255,255,255,.3)"; g.fillRect(80, suelo + 8, 920, 5);
  g.strokeStyle = "rgba(255,255,255,.18)"; g.lineWidth = 4; g.setLineDash([16, 16]); g.beginPath(); g.moveTo(CX, 690); g.lineTo(CX, suelo); g.stroke(); g.setLineDash([]);
  const izq = 95, der = 615;
  if (t < 0) { vidrio(izq + w / 2, y0 + h / 2, w, h); vidrio(der + w / 2, y0 + h / 2, w, h); }
  else {
    const c = [izq + w * .5, y0 + h * .45], bor = []; // cuñas largas desde el punto de impacto
    [[0, 0], [.35, 0], [.75, 0], [1, 0], [1, .3], [1, .7], [1, 1], [.65, 1], [.25, 1], [0, 1], [0, .62], [0, .28]].forEach(([a, b]) => bor.push([izq + w * a, y0 + h * b]));
    bor.forEach((q, i) => {
      const r = bor[(i + 1) % 12], pts = [c, q, r], x = (c[0] + q[0] + r[0]) / 3, y = (c[1] + q[1] + r[1]) / 3, d = Math.max(0, t - .1 - .12 * azar(i));
      const fin = suelo - 75 - 70 * azar(i + 4), ny = Math.min(fin, y + 1500 * d * d), f = cl((ny - y) / (fin - y));
      trozo(pts, x, y, lerp(x, izq + 110 + (w - 180) * azar(i + 30), f), ny, f * (azar(i + 60) - .5) * 1.7, "rgba(150,215,225,.55)", 4);
    });
    const N = 15, M = 23, a = w / N, b = h / M;
    for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) {
      const s = j * N + i, x = der + (i + .5) * a, y = y0 + (j + .5) * b, d = Math.max(0, t - .1 - .16 * Math.hypot(i / N - .5, j / M - .45) - .1 * azar(s));
      const nx = x + (azar(s + 500) - .5) * 190, mont = 150 * Math.exp(-Math.pow((nx - der - w / 2) / 150, 2)), fin = suelo - 10 - azar(s + 900) * mont;
      const ny = Math.min(fin, y + 1300 * d * d), f = cl((ny - y) / Math.max(1, fin - y));
      const z = (n) => (azar(s * 4 + n) - .5) * 9, P = [[-a / 2 + z(0) * f, -b / 2 + z(1) * f], [a / 2 + z(2) * f, -b / 2], [a / 2, b / 2 + z(3) * f], [-a / 2, b / 2]];
      trozo(P, 0, 0, lerp(x, nx, f), ny, f * azar(s + 77) * 6, azar(s) > .5 ? "rgba(150,225,235,.75)" : "rgba(95,190,205,.75)", 2);
    }
    for (const x of [izq + w / 2, der + w / 2]) { luz(x, y0 + h * .45, 280, "#fff", 1 - t / .2); onda(x, y0 + h * .45, t, "255,255,255", 280); }
  }
  etiqueta("NORMAL", izq + w / 2, 1490, "#ff5a4f", p / .3, 42); etiqueta("TEMPLADO", der + w / 2, 1490, "#35d07f", p / .3, 42);
  equis(izq + w / 2, 960, 80, at("cuchillas")); visto(der + w / 2, 960, 90, at("granitos"));
};
ESCENAS.borde = (p, at) => {
  const t = at("borde"), k = cl((at("punto") + .1) / .4), z = .5 + .5 * Math.sin(p * 9);
  con({ x: CX, y: CY + 20, s: 1 + .06 * sale(t / .4) }, () => {
    vidrio(0, 0, 580, 780, { r: 0 }); g.save(); g.shadowColor = "#ff2d20"; g.shadowBlur = 30 + 40 * z; g.setLineDash([2720 * k, 3000]); caja(-290, -390, 580, 780, 14, null, "#ff4436", 15); g.restore();
    if (t > 0) { const f = sale(t / .3); g.strokeStyle = "#fff"; g.lineWidth = 6; g.lineCap = "round"; for (let r = 0; r < 6; r++) { g.beginPath(); let x = 290, y = -120, a = 2.1 + r * .42; g.moveTo(x, y); for (let i = 0; i < 4; i++) { a += (azar(r * 9 + i) - .5) * .7; x += Math.cos(a) * 46 * f; y += Math.sin(a) * 46 * f; g.lineTo(x, y); } g.stroke(); } luz(290, -120, 260, "#ff6a50", 1 - t / .5); onda(290, -120, t, "255,110,90", 340); }
  });
  con({ x: 905 + 26 * z, y: 870, a: k * 2 }, () => { g.fillStyle = "#ffc93c"; g.beginPath(); g.moveTo(-60, 0); g.lineTo(10, -62); g.lineTo(10, -24); g.lineTo(110, -24); g.lineTo(110, 24); g.lineTo(10, 24); g.lineTo(10, 62); g.fill(); });
  sello("PUNTO DÉBIL", CX, 1470, "#ff5a4f", t, 84);
};
ESCENAS.vuelta = (p, at, dur) => { // los granitos vuelven a armar el vidrio y termina igual que el primer cuadro
  const t = at("todos"), fin = dur - .5, T = Math.max(.6, fin - (p - t) - .35), x0 = 130, y0 = 610, w = 600, h = 800, N = 18, M = 24, a = w / N, b = h / M, suelo = 1500;
  luz(CX - 60, CY, 620, "rgba(70,190,210,.5)");
  const listo = cl((p - (fin - .35)) / .3);
  if (listo < 1) for (let j = M - 1; j >= 0; j--) for (let i = 0; i < N; i++) {
    const s = j * N + i, x = x0 + (i + .5) * a, y = y0 + (j + .5) * b, px = 430 + (azar(s + 500) + azar(s + 300) - 1) * 390, py = suelo - azar(s + 900) * 230 * Math.exp(-Math.pow((px - 430) / 190, 2));
    const k0 = cl((t / T - .55 * (1 - j / M) - .12 * azar(s)) / .33), k = k0 * k0 * (3 - 2 * k0);
    con({ a: 1 - listo }, () => trozo([[-a / 2, -b / 2], [a / 2, -b / 2], [a / 2, b / 2], [-a / 2, b / 2]], 0, 0, lerp(px, x, k) + Math.sin(k * Math.PI) * 120 * (azar(s + 5) - .5), lerp(py, y, k), (1 - k) * azar(s + 77) * 6, azar(s) > .5 ? "rgba(150,225,235,.7)" : "rgba(95,190,205,.7)", 2));
  }
  if (listo > 0) con({ a: listo }, () => vidrio(430, 1010, w, h)); luz(430, 1010, 520, "#fff", listo < 1 ? listo * .7 : .7 * (1 - cl((p - fin + .05) / .3)));
  const m = sale((p - fin + .5) / .4); con({ x: 520 * (1 - m) }, () => martillo(.75));
};
