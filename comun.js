/* Encabezado, menú y aparición: lo usan el despacho y la revista */
const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)];
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
/* Aparición al bajar */
const revela = () => $$('[data-r]:not(.ve)').forEach(e => { const r = e.getBoundingClientRect(); if (r.width && r.top < innerHeight * .94) e.classList.add('ve'); });
let espera = 0;
addEventListener('scroll', () => { $('#cab').classList.toggle('baja', scrollY > 40); espera ||= setTimeout(() => { espera = 0; revela(); }, 80); }, { passive: true });
addEventListener('resize', revela); addEventListener('load', revela); revela();

/* Menú móvil */
const menu = abre => { $('#hoja').classList.toggle('abre', abre); $('#menu').setAttribute('aria-expanded', abre); $('#menu').textContent = abre ? 'Cerrar' : 'Menú'; };
$('#menu').onclick = () => menu(!$('#hoja').classList.contains('abre'));
$('#hoja').onclick = e => { if (e.target.closest('a,button')) menu(false); };
addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
