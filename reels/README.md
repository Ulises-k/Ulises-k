# Reels Mauli
Videos verticales animados (1080×1920) con voz, subtítulos palabra por palabra, efectos y música.

## Hacer un video
1. Copia `videos/vidrio-templado/` con otro nombre.
2. Cambia `guion.json`: texto, color, palabra clave y sonidos de cada escena.
3. Dibuja cada escena en `escenas.js` (mismo `id` que en el guion).
4. Genera:
```
pip install -r reels/requirements.txt
python3 reels/voz.py reels/videos/<nombre>
node reels/render.js reels/videos/<nombre>
```
El MP4 queda en `videos/<nombre>/salida/`. Requiere ffmpeg y Playwright con Chromium.
`--fotos 1,5.2` saca imágenes de prueba en esos segundos. La primera vez se descargan los modelos de voz.

## Receta del estilo
- Primeros 2 s: afirmación o pregunta que intriga, con acción en pantalla.
- Una idea y un dibujo por frase. Cambio de escena cada 2 a 4 s.
- Fondo oscuro con un color distinto por escena.
- Palabra actual en blanco, anteriores en gris, palabra clave con marco.
- Números grandes, sellos y comparaciones.
- Cierre en bucle (`"bucle": true`): la última frase queda abierta y la completa la primera. El último dibujo es igual al primer cuadro.
- Sin logo ni marca, salvo que se pida.

`"escenas_de": "otro-video"` en el guion reutiliza los dibujos de otro video (ver `como-cotizar-10s`).

`piezas.js` guarda lo que se repite (vidrio, gradas, cierre). En el guion, `decir` corrige la pronunciación y `tomas` cuántas voces prueba por frase.

Efectos y música se sintetizan en `voz.py`. Fuente Figtree (OFL).
