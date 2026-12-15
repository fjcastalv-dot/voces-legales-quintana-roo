/* EDICIONES DE LA REVISTA, de la más reciente a la más antigua.
   Para completar una edición: guarda sus páginas en ediciones/<id>/001.webp, 002.webp…,
   pon el PDF en ediciones/ y llena "paginas" y "pdf".
   "grande: true" si además están en ediciones/<id>/grande/ a 2000 px de ancho: son las que se ven al ampliar en el celular.
   Sin "pdf", el sitio muestra solo la portada y avisa que falta la edición completa. */
const EDICIONES = [
  { id: 'edicion-10', num: 'Edición 10', fecha: 'Diciembre-enero', titulo: 'Cuando el Derecho no basta',
    buscar: 'La perspectiva de género en la justicia administrativa. Magistrada Nayeli del Carmen Solís Poot. Materia fiscal y tributaria',
    paginas: 1 },
  { id: 'edicion-9', num: 'Edición 9', fecha: 'Septiembre-octubre', titulo: 'Visión 2026',
    buscar: 'La Universidad Tecnológica de Cancún consolida su liderazgo, innovación y apertura al mundo. Rector Mtro. Enrique Baños Abedun de Lima. Inteligencia artificial en la función jurisdiccional',
    paginas: 37, grande: true, pdf: 'ediciones/Voces-Legales-Edicion-9.pdf' },
  { id: 'aniversario', num: 'Edición de aniversario', fecha: 'Agosto de 2026', titulo: 'Un año dando voz',
    buscar: 'A quienes fortalecen el Estado de Derecho',
    paginas: 2 },
];
/* Espacios reservados para ediciones anteriores que aún no tienen portada ni PDF */
const POR_AGREGAR = 5;
