# Julieta Vargas Abogados y Voces Legales de Quintana Roo

- `index.html`: el despacho (`despacho.css`, `despacho.js`). Servicios y testimonios se editan al inicio de `despacho.js`.
- `revista.html`: la revista, con hemeroteca, buscador y lector de ediciones (`revista.js`, `ediciones.js`).
- `estilos.css` y `comun.js` sirven a las dos páginas.

Es un sitio estático, sin instalación: abre `index.html` en el navegador.

## Agregar una edición

1. Guarda sus páginas como imágenes en `ediciones/<id>/001.webp`, `002.webp`…
2. Pon el PDF en `ediciones/`.
3. Agrega sus datos en `ediciones.js`, con el número de páginas y la ruta del PDF.

Para que el buscador encuentre palabras dentro de la edición, crea `ediciones/<id>/texto.js` con el mismo formato que el de la Edición 9 y enlázalo en `revista.html`.
