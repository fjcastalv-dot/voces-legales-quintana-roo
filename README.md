# Voces Legales de Quintana Roo

Sitio web de la revista: inicio, hemeroteca con buscador y lector de ediciones.

Es una página estática, sin instalación: abre `index.html` en el navegador.

## Agregar una edición

1. Guarda sus páginas como imágenes en `ediciones/<id>/001.webp`, `002.webp`…
2. Pon el PDF en `ediciones/`.
3. Agrega sus datos en `ediciones.js`, con el número de páginas y la ruta del PDF.

Para que el buscador encuentre palabras dentro de la edición, crea `ediciones/<id>/texto.js` con el mismo formato que el de la Edición 9 y enlázalo en `index.html`.
