/* EDICIONES DE LA REVISTA, de la más reciente a la más antigua.
   Para completar una edición: guarda sus páginas en ediciones/<id>/001.webp, 002.webp…,
   pon el PDF en ediciones/ y llena "paginas" y "pdf".
   "grande: true" si además están en ediciones/<id>/grande/ a 2000 px de ancho: son las que se ven al ampliar en el celular.
   Si la portada no trae fecha, se omite "fecha".
   Sin "pdf", el sitio muestra solo la portada y avisa que falta la edición completa. */
const EDICIONES = [
  { id: 'edicion-10', num: 'Edición 10', fecha: 'Noviembre-diciembre', titulo: 'Cuando el Derecho no basta',
    paginas: 39, grande: true, pdf: 'ediciones/Voces-Legales-Edicion-10.pdf' },
  { id: 'edicion-9', num: 'Edición 9', fecha: 'Septiembre-octubre', titulo: 'Visión 2026',
    paginas: 37, grande: true, pdf: 'ediciones/Voces-Legales-Edicion-9.pdf' },
  { id: 'aniversario', num: 'Edición de aniversario', fecha: 'Agosto de 2026', titulo: 'Un año dando voz',
    paginas: 2 },
  { id: 'edicion-7', num: 'Edición 7', fecha: 'Mayo-junio', titulo: 'Grupo Lomas: 45 años construyendo',
    paginas: 29, grande: true, pdf: 'ediciones/Voces-Legales-Edicion-7.pdf' },
  { id: 'edicion-6', num: 'Edición 6', fecha: 'Marzo-abril', titulo: 'La Universidad Judicial y la reforma judicial',
    paginas: 17, grande: true, pdf: 'ediciones/Voces-Legales-Edicion-6.pdf' },
  { id: 'edicion-5', num: 'Edición 5', fecha: 'Enero-febrero', titulo: 'Seguridad ciudadana y justicia restaurativa',
    paginas: 28, grande: true, pdf: 'ediciones/Voces-Legales-Edicion-5.pdf' },
  { id: 'edicion-4', num: 'Edición 4', fecha: 'Noviembre-diciembre', titulo: 'Primeros pasos de la nueva Corte',
    paginas: 33, grande: true, pdf: 'ediciones/Voces-Legales-Edicion-4.pdf' },
  { id: 'edicion-3', num: 'Edición 3', fecha: 'Septiembre-octubre', titulo: 'Entre derechos y la brecha tecnológica',
    paginas: 17, grande: true, pdf: 'ediciones/Voces-Legales-Edicion-3.pdf' },
  { id: 'edicion-2', num: 'Edición 2', titulo: 'La nueva era del Registro Público de la Propiedad',
    paginas: 20, grande: true, pdf: 'ediciones/Voces-Legales-Edicion-2.pdf' },
  { id: 'edicion-1', num: 'Edición 1', titulo: 'Nuevo paradigma de la justicia en México',
    paginas: 20, grande: true, pdf: 'ediciones/Voces-Legales-Edicion-1.pdf' },
];
/* Espacios reservados para ediciones anteriores que aún no tienen portada ni PDF */
const POR_AGREGAR = 0;
