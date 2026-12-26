// Un dibujo por escena. p = segundos en la escena; at("palabra") = segundos desde que se dice.
const duda = (k) => con({ x: 330, y: 800, s: k }, () => { g.shadowColor = "rgba(255,201,60,.7)"; g.shadowBlur = 40; texto("?", 0, 0, 260, "#ffc93c", 900); });
function paso(n, p) { con({ x: 130, y: 620, s: pop((p + .02) / .3) }, () => { g.beginPath(); g.arc(0, 0, 66, 0, 7); g.fillStyle = "#ffc93c"; g.fill(); texto(n, 0, 4, 84, "#17212b", 900); }); }
function telefono(x, y, w, h, o, fn) {
  con({ x, y, r: o.r || 0, s: o.s ?? 1, a: o.a ?? 1 }, () => {
    g.shadowColor = "rgba(0,0,0,.6)"; g.shadowBlur = 60; caja(-w / 2, -h / 2, w, h, 64, "#0c1016", "#7d8995", 6); g.shadowBlur = 0;
    g.save(); g.beginPath(); g.roundRect(-w / 2 + 16, -h / 2 + 16, w - 32, h - 32, 50); g.clip(); g.fillStyle = grad(0, -h / 2, 0, h / 2, "#1b2330", "#10151d"); g.fillRect(-w / 2, -h / 2, w, h); fn(); g.restore();
    caja(-70, -h / 2 + 30, 140, 30, 15, "#05070a");
  });
}
function globo(s, y, mio, t, w) { // mensaje de chat
  const x = mio ? 235 - w / 2 : -235 + w / 2; con({ x, y: y + 30 * (1 - sale(t / .2)), s: pop(t / .28), a: t / .1 }, () => { caja(-w / 2, -44, w, 88, 34, mio ? grad(-w / 2, 0, w / 2, 0, "#7a45e6", "#4a6cff") : "#313b49"); texto(s, 0, 2, 37, "#fff", 800); });
}
ESCENAS.gancho = (p, at) => {
  luz(CX, CY, 700, "rgba(60,190,200,.45)"); const t = at("pasamanos");
  dibujaGradas(9, t < 0 ? 0 : .42 + t * 1.75); duda(1 - sale(t / .2)); visto(330, 800, 100, at("facil") - .15);
};
ESCENAS.escribes = (p, at) => {
  const t = at("escribes"), c = at("cuentas"), i = at("idea"); luz(CX, 1020, 640, "rgba(150,90,255,.5)");
  telefono(CX, 1060 + 500 * (1 - pop((p + .08) / .35)), 560, 960, { r: .02 * Math.sin(p * 2) }, () => {
    g.fillStyle = "#232c3a"; g.fillRect(-280, -480, 560, 160); g.beginPath(); g.arc(-190, -372, 38, 0, 7); g.fillStyle = "#ffc93c"; g.fill(); caja(-130, -390, 200, 20, 10, "#8c98a6"); caja(-130, -358, 120, 14, 7, "#4f5b69");
    globo("¡Hola! Quiero un", -240, true, t, 370); globo("pasamanos", -138, true, t - .12, 270);
    con({ x: 85, y: 60, s: pop((c) / .3) }, () => { caja(-150, -120, 300, 240, 30, "#d8e6ea"); for (let k = 0; k < 5; k++) { g.fillStyle = "#8d6e4f"; g.fillRect(-120 + k * 48, 60 - k * 34, 49, 40 + k * 34); } g.strokeStyle = "#17363a"; g.lineWidth = 7; g.setLineDash([16, 11]); g.beginPath(); g.moveTo(-112, -20); g.lineTo(112, -108); g.stroke(); g.setLineDash([]); });
    globo("¡Me gusta tu idea!", 250, false, i, 400);
    caja(-245, 370, 490, 76, 38, "#232c3a"); texto("Mensaje...", -210, 410, 34, "#7d8998", 500, "left"); g.beginPath(); g.arc(205, 408, 30, 0, 7); g.fillStyle = "#4a6cff"; g.fill();
  }); paso("1", p);
};
ESCENAS.acuerdo = (p, at) => {
  const d = at("dia"), h = at("hora"); luz(CX, 1000, 640, "rgba(80,170,255,.5)");
  con({ x: 480, y: 1010, r: -.03, s: pop((p + .08) / .35) }, () => {
    g.shadowColor = "rgba(0,0,0,.6)"; g.shadowBlur = 50; caja(-340, -330, 680, 680, 34, "#fbf7ec"); g.shadowBlur = 0; caja(-340, -330, 680, 140, [34, 34, 0, 0], "#e2473c"); texto("TU VISITA", 0, -258, 72, "#fff", 900);
    for (const x of [-190, 190]) caja(x - 13, -372, 26, 84, 13, "#3b4652");
    for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) { const el = j === 1 && i === 3, k = el ? sale(d / .2) : 0; caja(-292 + i * 120, -150 + j * 118, 104, 100, 16, el && d > 0 ? mezcla([221, 226, 222], [255, 201, 60], k) : "#dde2de"); }
    visto(-292 + 3 * 120 + 48, -150 + 118 + 50, 36, d);
  });
  con({ x: 800, y: 1370, s: pop((p - .15) / .35) * (1 + .12 * Math.exp(-Math.max(0, h) * 7) * (h > 0 ? 1 : 0)) }, () => {
    g.shadowColor = "rgba(0,0,0,.6)"; g.shadowBlur = 40; g.beginPath(); g.arc(0, 0, 170, 0, 7); g.fillStyle = "#fff"; g.fill(); g.shadowBlur = 0; g.strokeStyle = "#17363a"; g.lineWidth = 18; g.stroke();
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.lineWidth = 8; g.beginPath(); g.moveTo(Math.cos(a) * 130, Math.sin(a) * 130); g.lineTo(Math.cos(a) * 145, Math.sin(a) * 145); g.stroke(); }
    const giro = Math.PI * 2 * 2 * (1 - sale((p) / (p - h + .05))); g.lineCap = "round"; for (const [L, a, w, c] of [[78, -.52 - giro / 12, 18, "#17363a"], [112, -Math.PI / 2 - giro, 12, "#e2473c"]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * L, Math.sin(a) * L); g.stroke(); }
    g.beginPath(); g.arc(0, 0, 13, 0, 7); g.fillStyle = "#17363a"; g.fill();
  }); onda(800, 1370, h, "92,196,255", 330); paso("2", p);
};
ESCENAS.visita = (p, at) => {
  const c = at("casa"), v = at("veo"), t = at("tomo"), k = sale(v / .35);
  if (k < 1) con({ x: CX, y: 1080, s: (1 + 1.5 * k) * pop((p + .08) / .35), a: 1 - k }, () => { // casa y pin
    luz(0, 0, 560, "rgba(255,201,60,.45)"); g.fillStyle = "#c9552f"; g.beginPath(); g.moveTo(-360, -60); g.lineTo(0, -330); g.lineTo(360, -60); g.closePath(); g.fill(); caja(-285, -62, 570, 400, 12, "#f4ead2"); caja(-70, 110, 140, 228, 10, "#6b4329"); g.beginPath(); g.arc(42, 230, 10, 0, 7); g.fillStyle = "#ffc93c"; g.fill();
    for (const x of [-230, 120]) { caja(x, 0, 110, 110, 10, "#9fe0ee", "#fff", 8); } caja(-380, 336, 760, 16, 8, "#5b7a4a");
    if (c > -.12) { const f = sale((c + .12) / .2); con({ x: 0, y: -390 - 400 * (1 - f), s: 1 }, () => { g.beginPath(); g.moveTo(0, 105); g.bezierCurveTo(-30, 40, -88, 10, -88, -48); g.arc(0, -48, 88, Math.PI, 0); g.bezierCurveTo(88, 10, 30, 40, 0, 105); g.fillStyle = "#ff3b30"; g.fill(); g.beginPath(); g.arc(0, -48, 34, 0, 7); g.fillStyle = "#fff"; g.fill(); }); }
  });
  if (k > 0) con({ a: k }, () => {
    dibujaGradas(9, 0); const f = sale(t / .8), ax = 165, ay = 1352, bx = 945, by = 875, a = Math.atan2(by - ay, bx - ax), L = Math.hypot(bx - ax, by - ay);
    con({ x: ax, y: ay, r: a }, () => { // cinta métrica sobre la línea de las gradas
      if (f > 0) { caja(0, -26, L * f, 46, 4, grad(0, -26, 0, 20, "#ffdf6b", "#e0a01a")); g.save(); g.beginPath(); g.rect(0, -26, L * f, 46); g.clip(); g.strokeStyle = "#2a2205"; for (let i = 0; i < L / 20; i++) { g.lineWidth = i % 5 ? 3 : 5; g.beginPath(); g.moveTo(i * 20, -26); g.lineTo(i * 20, i % 5 ? -10 : 2); g.stroke(); } g.restore(); caja(L * f - 6, -34, 14, 64, 4, "#cfd8df"); }
      con({ x: -10, y: -4, r: -a, s: pop((v - .1) / .3) }, () => { caja(-74, -74, 148, 148, 34, "#e2473c", "#8f1d1d", 8); g.beginPath(); g.arc(0, 0, 42, 0, 7); g.fillStyle = "#2b333c"; g.fill(); });
    });
    etiqueta("LARGO", 330, 850, "#ffc93c", at("medidas") / .25, 50); etiqueta("ALTO", 700, 720, "#5cc4ff", (at("medidas") - .12) / .25, 50); visto(850, 1480, 70, at("medidas") - .25);
  });
  paso("3", p);
};
ESCENAS.cotiza = (p, at) => {
  const m = at("mando"), f = sale((m + .15) / .6), e = at("escrito"); luz(CX, 1050, 640, "rgba(70,220,140,.45)");
  telefono(CX, 1080, 600, 1000, { s: pop((p + .08) / .35) }, () => { g.fillStyle = "#1f3b2d"; g.fillRect(-300, -500, 600, 150); caja(-60, -410, 230, 20, 10, "#8fc7a8"); g.beginPath(); g.arc(-190, -395, 38, 0, 7); g.fillStyle = "#ffc93c"; g.fill(); });
  con({ x: lerp(-420, CX, f), y: lerp(620, 1130, f) - 130 * Math.sin(Math.PI * f), r: lerp(-.7, -.02, f), s: .92 }, () => {
    g.shadowColor = "rgba(0,0,0,.5)"; g.shadowBlur = 40; caja(-245, -350, 490, 700, 20, "#fbf7ec"); g.shadowBlur = 0; caja(-245, -350, 490, 110, [20, 20, 0, 0], "#3a4658"); texto("COTIZACIÓN", 0, -292, 56, "#fff", 900);
    ["Material", "Medidas", "Garantía", "Total"].forEach((s, i) => { const y = -170 + i * 108, k = cl((m - .45 - i * .13) / .2); texto(s, -205, y, 42, "#17363a", 800, "left"); caja(-205, y + 32, 300 * k, 14, 7, "#c3cbc6"); visto(180, y, 24, m - .5 - i * .13); });
  });
  sello("LISTA", CX, 1430, "#35d07f", e, 110); paso("4", p);
};
ESCENAS.vuelta = (p, at, dur) => { // el barandal se recoge y queda igual que el primer cuadro
  const e = at("escribeme"), h = at("hoy"), fin = dur - p, T = Math.max(.4, dur - (p - h) - .2), k = cl(h / T); luz(CX, CY, 700, "rgba(60,190,200,.45)");
  dibujaGradas(9, h < 0 ? 2.7 : k >= 1 ? 0 : lerp(1.9, .42, k)); duda(pop((.45 - fin) / .3));
  con({ x: CX, y: 1660, s: pop(e / .3) * (1 - sale((.4 - fin) / .25)) }, () => { g.shadowColor = "rgba(120,90,255,.8)"; g.shadowBlur = 50; caja(-300, -70, 600, 140, 70, grad(-300, 0, 300, 0, "#7a45e6", "#4a6cff")); g.shadowBlur = 0; texto("Escríbeme", -45, 4, 78, "#fff", 900); g.beginPath(); g.arc(222, 0, 48, 0, 7); g.fillStyle = "#fff"; g.fill(); g.beginPath(); g.moveTo(204, -22); g.lineTo(248, 0); g.lineTo(204, 22); g.lineTo(213, 0); g.closePath(); g.fillStyle = "#4a6cff"; g.fill(); });
};
