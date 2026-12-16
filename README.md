# Plano 3D del departamento

Aplicación web para probar distribuciones de muebles y decoración en un modelo 3D del departamento.

**Abrila acá:** https://carlos-illobre.github.io/plano3d/

- **Plano:** armá los ambientes con sus medidas y agregá puertas, ventanas y aberturas.
- **3D:** girá alrededor del depto para ver cómo queda.
- **Recorrido:** caminá por adentro con W A S D o los botones de flecha.
- **Muebles:** agregalos desde el catálogo, movelos, giralos y cambiales medida y color. La app avisa si algo choca con otro mueble o con una pared.
- **Distribuciones:** guardá varias versiones y comparalas. Exportá e importá el proyecto como texto.
- **Lista:** superficie total, muebles y presupuesto según los precios que cargues.

Los datos se guardan en el navegador (localStorage). Arranca con un ejemplo de 52 m²: reemplazalo con las medidas reales desde la pestaña Proyecto, con "Depto vacío nuevo".

No necesita compilación: es `index.html` + `app.js`, con Three.js desde CDN.
