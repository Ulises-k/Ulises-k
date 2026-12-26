// Dibuja los cuadros con Chromium y arma el MP4. Uso: node reels/render.js videos/<nombre> [--fotos 1,2.5]
const { chromium } = require("playwright"), fs = require("fs"), path = require("path"), { execFileSync } = require("child_process"), os = require("os");
const dir = path.resolve(process.argv[2]), sal = path.join(dir, "salida"), fi = process.argv.indexOf("--fotos"), FPS = 30;
const G = JSON.parse(fs.readFileSync(path.join(dir, "guion.json"))); // "escenas_de": reutiliza los dibujos de otro video
const D = JSON.parse(fs.readFileSync(path.join(sal, "tiempos.json"))), b64 = (f) => fs.readFileSync(f).toString("base64");
const fuentes = [500, 800, 900].map((w) => `@font-face{font-family:Figtree;font-weight:${w};src:url(data:font/woff2;base64,${b64(path.join(__dirname, `fuentes/figtree-latin-${w}-normal.woff2`))})}`).join("");
const html = `<style>${fuentes}body{margin:0}</style><canvas id=c width=1080 height=1920></canvas>`;
(async () => {
  const nav = await chromium.launch(), N = Math.min(4, os.cpus().length);
  const abrir = async () => {
    const p = await nav.newPage(); p.on("pageerror", (e) => { console.error(e); process.exit(1); });
    await p.setContent(html); await p.addScriptTag({ path: path.join(__dirname, "motor.js") }); await p.addScriptTag({ path: path.join(__dirname, "piezas.js") }); if (G.escenas_de) await p.addScriptTag({ path: path.join(dir, "..", G.escenas_de, "escenas.js") }); await p.addScriptTag({ path: path.join(dir, "escenas.js") });
    await p.evaluate(async ([d, logo]) => { D = d; await Promise.all([500, 800, 900].map((w) => document.fonts.load(`${w} 40px Figtree`))); const i = new Image(); i.src = "data:image/png;base64," + logo; await i.decode(); IMG.logo = i; }, [D, b64(path.join(__dirname, "../assets/logo.png"))]);
    return p;
  };
  const foto = async (p, t, f) => fs.writeFileSync(f, Buffer.from(await p.evaluate((t) => { pintar(t); return cv.toDataURL("image/jpeg", .93).split(",")[1]; }, t), "base64"));
  if (fi > 0) { const p = await abrir(); for (const t of process.argv[fi + 1].split(",")) await foto(p, +t, path.join(sal, `foto-${t}.jpg`)); return nav.close(); }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "reel-")), total = Math.ceil(D.dur * FPS); let sig = 0;
  await Promise.all(Array.from({ length: N }, async () => { const p = await abrir(); while (sig < total) { const i = sig++; await foto(p, i / FPS, path.join(tmp, String(i).padStart(5, "0") + ".jpg")); } }));
  await nav.close();
  const out = path.join(sal, path.basename(dir) + ".mp4");
  execFileSync("ffmpeg", ["-v", "error", "-y", "-framerate", String(FPS), "-i", path.join(tmp, "%05d.jpg"), "-i", path.join(sal, "audio.wav"), "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "44100", "-c:v", "libx264", "-preset", "fast", "-crf", "19", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", out], { stdio: "inherit" });
  fs.rmSync(tmp, { recursive: true }); console.log(out);
})();
