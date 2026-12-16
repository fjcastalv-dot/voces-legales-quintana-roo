/* EDICIONES DE LA REVISTA, de la más reciente a la más antigua.
   Para completar una edición: guarda sus páginas en ediciones/<id>/001.webp, 002.webp…,
   pon el PDF en ediciones/ y llena "paginas" y "pdf".
   "grande: true" si además están en ediciones/<id>/grande/ a 2000 px de ancho: son las que se ven al ampliar en el celular.
   Sin "pdf", el sitio muestra solo la portada y avisa que falta la edición completa. */
const EDICIONES = [
  { id: 'edicion-10', num: 'Edición 10', fecha: 'Diciembre-enero', titulo: 'Cuando el Derecho no basta',
    paginas: 1 },
  { id: 'edicion-9', num: 'Edición 9', fecha: 'Septiembre-octubre', titulo: 'Visión 2026',
    paginas: 37, grande: true, pdf: 'ediciones/Voces-Legales-Edicion-9.pdf' },
  { id: 'aniversario', num: 'Edición de aniversario', fecha: 'Agosto de 2026', titulo: 'Un año dando voz',
    paginas: 2 },
];
/* Espacios reservados para ediciones anteriores que aún no tienen portada ni PDF */
const POR_AGREGAR = 5;
