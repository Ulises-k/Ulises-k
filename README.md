# Cotizador Mauli

App web para crear cotizaciones y generarlas en PDF. Funciona sin internet y sin instalar nada.

## Cómo usar
1. Abre `index.html` en el navegador (PC o celular).
2. Llena: cliente, materiales, productos (medidas × precio por metro), tiempo de entrega, garantía.
3. Agrega imágenes de referencia del trabajo.
4. **Descargar PDF** → baja el archivo listo para enviar.
   **Imprimir** → alternativa: "Guardar como PDF" desde el navegador.

## Qué se puede editar
- Nombre, dirección y teléfono del cliente, fecha y N° de cotización.
- Descripción de materiales (agregar / quitar filas).
- Productos: nombre, cantidad, descripción, medidas, unidad, precio por metro. El total se calcula solo.
- Anticipo (%), tiempo estimado de entrega, validez, garantía y observaciones.
- Imágenes de referencia con pie de foto.
- Datos de la empresa y logo (se guardan para siempre).

## Precios por zona y costo interno
- Botones para agregar acero o vidrio, a nivel de piso o reforzado, con el precio de lista.
- **Mi costo y ganancia** calcula tubos, piezas, refuerzo, vidrio, varillas, taller e instalación por día (mínimo 1). No sale en el PDF.
- Cantidad = número de tramos: cada tramo suma 2 bases y 2 cobertores en los extremos.
- Postes: 1 por metro si no se escribe otra cantidad. Los extras de base y anclas son estimados y se editan ahí.
- El respaldo `.json` incluye los costos: no enviarlo a clientes.

## Guardado
- Todo se guarda automáticamente en el navegador.
- **Guardar** agrega la cotización a "Guardadas" (abrir, duplicar, borrar).
- **Exportar respaldo** descarga un `.json` para pasarlo a otro dispositivo.

## Archivos
- `index.html`, `styles.css`, `app.js` — la app.
- `logo.js` — logo por defecto embebido.
- `vendor/html2pdf.bundle.min.js` — librería para crear el PDF (MIT).
- `manifest.webmanifest`, `sw.js`, `icons/` — permiten instalarla como app y usarla sin internet.



## APK para Android
- Descarga directa: https://github.com/Ulises-k/Ulises-k/releases/download/apk/Cotizador-Mauli.apk
- Se compila solo en GitHub Actions con cada cambio (`.github/workflows/android-apk.yml`).
- El código nativo está en `android/`: WebView con galería, cámara, guardar en Descargas y compartir.
- `android/debug.keystore` es una llave de prueba (contraseña pública `android`) para que las versiones nuevas se instalen encima. No sirve para Play Store.

## Versión web instalable
- https://ulises-k.github.io/Ulises-k/
- Android (Chrome): botón **Instalar app**. iPhone (Safari): Compartir → **Agregar a pantalla de inicio**.

## Modelador 3D (`modelador/`)
App de modelado 3D en el navegador, estilo "empujar y tirar". Abre `modelador/index.html`.
- Web: https://ulises-k.github.io/Ulises-k/modelador/ (cuando el cambio esté en la rama publicada)
- Dibujo: línea, rectángulo (con esquinas redondeadas), círculo, polígono, sobre el suelo o sobre cualquier cara.
- Volumen: empujar/tirar (huecos al empujar hacia adentro), equidistancia para marcos.
- Edición: mover/copiar con matriz (`5x`, `/5`), rotar, escalar, medidas exactas en el panel Info.
- Medidas exactas: escribe el valor y Enter (ej. `120;60`). Unidades mm / cm / m.
- Medir, cotas, materiales, etiquetas con visibilidad, lista de objetos, unir/separar, deshacer.
- Bloques paramétricos: caja, cilindro, pirámide, librero, gabinete con puertas, mesa, escalera, muro.
- Vistas (iso, planta, frente, lado), perspectiva/paralela, rayos X, alambre, sombras con hora del sol, plano de sección.
- Exporta: proyecto `.json`, OBJ, STL (mm) y PNG con cotas y cajetín. Importa OBJ.
- `modelador/three.min.js`: three.js r128 (MIT, ver `three.LICENSE`). Funciona sin internet.
