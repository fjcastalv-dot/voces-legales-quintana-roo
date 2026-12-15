const pagina = (ed, n) => `ediciones/${ed.id}/${String(n).padStart(3, '0')}.webp`;

/* Los botones de lectura llevan a la edición completa más reciente */
const ultima = EDICIONES.find(e => e.pdf) ?? EDICIONES[0];
$$('[data-ultima]').forEach(b => { b.textContent = `Leer ${ultima.num.replace('Edición', 'edición')}`; b.dataset.leer = ultima.id; });

/* Hemeroteca */
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
$('#muro').innerHTML = EDICIONES.map((e, i) => `<li data-r data-id="${e.id}" style="--i:${i % 4}">
  <button class="port" data-leer="${e.id}" aria-label="${e.pdf ? 'Leer' : 'Ver'} ${e.num}: ${e.titulo}"><img src="${pagina(e, 1)}" alt="Portada de ${e.num}" loading="lazy"></button>
  <h3>${e.titulo}</h3><p>${e.num}<br>${e.fecha}</p><div class="pags"></div></li>`).join('')
  + Array.from({ length: POR_AGREGAR }, (_, i) => `<li data-r style="--i:${(EDICIONES.length + i) % 4}">
  <span class="port pend"><span>Edición anterior</span><img src="img/logo.webp" alt=""><span>Portada por agregar</span></span>
  <h3>Portada por agregar</h3><p>Edición anterior<br>Fecha por agregar</p></li>`).join('');

/* Busca en los datos de cada edición y dentro del texto de sus páginas */
$('#q').addEventListener('input', ev => {
  const q = norm(ev.target.value.trim()), palabras = q.split(/\s+/).filter(Boolean); let hay = 0;
  $$('#muro li').forEach(li => {
    const e = EDICIONES.find(x => x.id === li.dataset.id);
    let ve = !q, pags = [];
    if (q && e) {
      const datos = norm([e.num, e.titulo, e.fecha, e.buscar].join(' '));
      if (q.length > 2) pags = (window.TEXTOS?.[e.id] ?? []).flatMap((t, i) => t.includes(q) ? [i + 1] : []);
      ve = palabras.every(p => datos.includes(p)) || pags.length > 0;
    }
    li.hidden = !ve; hay += ve; li.classList.add('ve');
    if (e) $('.pags', li).innerHTML = pags.slice(0, 5).map(n => `<button data-leer="${e.id}" data-pag="${n}">Página ${n}</button>`).join('');
  });
  $('#nada').hidden = hay > 0;
});

/* Lector. En computadora las hojas giran; en el celular se deslizan con el dedo (tira con scroll-snap, sin 3D).
   Solo se cargan las páginas cercanas a la que se está leyendo y se sueltan las lejanas. */
const lector = $('#lector'), mesa = $('#mesa'), pliego = $('#pliego'), lupa = $('#lupa');
let ed, pag = 0, total = 0, dedo = false;
const tactil = matchMedia('(pointer:coarse),(max-width:900px)');
function leer(id, n = 1) {
  ed = EDICIONES.find(e => e.id === id); if (!ed) return;
  dedo = tactil.matches; lector.classList.toggle('dedo', dedo);
  const hojas = Array.from({ length: ed.paginas }, (_, i) => `<img data-src="${pagina(ed, i + 1)}" alt="Página ${i + 1} de ${ed.num}" draggable="false">`);
  if (!ed.pdf) hojas.splice(1, 0, null);
  total = hojas.length;
  $('#l-tit').textContent = ed.num; $('#l-sub').textContent = `${ed.titulo} · ${ed.fecha}`;
  $('#l-pdf').hidden = !ed.pdf; if (ed.pdf) $('#l-pdf').href = ed.pdf;
  $('#l-r').max = total;
  pliego.innerHTML = hojas.map((h, i) => `<div class="pg${h ? '' : ' vacia'}" style="z-index:${total - i}">${h ?? '<b>Edición completa por agregar</b><p>Cuando esté el PDF, aquí se podrán leer todas sus páginas.</p>'}</div>`).join('');
  amplia(false); lector.showModal(); document.documentElement.style.overflow = 'hidden';
  history.pushState({ lector: true }, ''); /* el botón Atrás del teléfono cierra la revista, no la página */
  lector.classList.remove('visto'); ir(n - 1, true);
}
function marca(n) {
  pag = Math.max(0, Math.min(total - 1, n));
  $$('.pg', pliego).forEach((e, i) => {
    const lejos = Math.abs(i - pag), img = $('img', e);
    e.classList.toggle('pasada', !dedo && i < pag); e.classList.toggle('lejos', !dedo && lejos > 2);
    if (img && lejos < 3 && !img.getAttribute('src')) img.src = img.dataset.src;
    else if (img && lejos > 5 && img.getAttribute('src')) img.removeAttribute('src');
  });
  $('#l-n').textContent = `${pag + 1} de ${total}`; $('#l-r').value = pag + 1; $('#l-a').disabled = !pag; $('#l-s').disabled = pag === total - 1;
  $('#l-z').disabled = !$('img', $$('.pg', pliego)[pag]);
}
/* Página que de verdad está a la vista, aunque el aviso de scroll no haya llegado */
function alDia() { if (dedo && pliego.clientWidth) { const n = Math.round(pliego.scrollLeft / pliego.clientWidth); if (n !== pag) marca(n); } }
function ir(n, directo) {
  const antes = pag; marca(n);
  if (dedo) { pliego.scrollTo({ left: pag * pliego.clientWidth, behavior: directo || quieto || Math.abs(pag - antes) > 1 || !lupa.hidden ? 'instant' : 'smooth' }); if (!lupa.hidden) enLupa(0, 0); }
  else mesa.scrollTo(0, 0);
}
function amplia(si, x = 0, y = 0) {
  if (si) alDia();
  const hoja = $$('.pg', pliego)[pag]; if (si && dedo && !$('img', hoja)) return;
  lector.classList.toggle('amplia', si); $('#l-z').setAttribute('aria-pressed', si); $('#l-z').textContent = si ? 'Reducir' : 'Ampliar';
  lupa.hidden = !(si && dedo); if (!lupa.hidden) enLupa(x, y); else mesa.scrollTo(0, 0);
}
/* Página ampliada: se recorre con el dedo. Entra la que ya está cargada y enseguida la grande */
function enLupa(x, y) {
  const hoja = $('img', $$('.pg', pliego)[pag]), img = $('img', lupa); if (!hoja) return amplia(false);
  const de = pag; img.src = hoja.dataset.src; img.alt = hoja.alt;
  if (ed.grande) { const g = new Image(); g.src = hoja.dataset.src.replace(/(\d+\.webp)$/, 'grande/$1'); g.decode().then(() => { if (de === pag && !lupa.hidden) img.src = g.src; }).catch(() => {}); }
  lupa.scrollTo(x * lupa.scrollWidth - lupa.clientWidth / 2, y * lupa.scrollHeight - lupa.clientHeight / 2);
}
const alterna = () => amplia(!lector.classList.contains('amplia'));
$('#l-a').onclick = () => ir(pag - 1); $('#l-s').onclick = () => ir(pag + 1); $('#l-z').onclick = alterna; $('#l-x').onclick = () => lector.close();
$('#l-r').oninput = e => ir(e.target.value - 1, true);
lector.addEventListener('close', () => { document.documentElement.style.overflow = ''; amplia(false); pliego.innerHTML = ''; if (history.state?.lector) history.back(); });
addEventListener('popstate', () => { if (lector.open) lector.close(); });
lector.addEventListener('keydown', e => { if (e.target.id === 'l-r') return; if (e.key === 'ArrowRight') ir(pag + 1); if (e.key === 'ArrowLeft') ir(pag - 1); });
/* Celular: la página es la que quedó al centro de la tira */
let ancho = 0;
pliego.addEventListener('scroll', () => {
  if (!dedo || !pliego.clientWidth || pliego.clientWidth !== ancho) return;
  const n = Math.round(pliego.scrollLeft / ancho); if (n !== pag) { marca(n); lector.classList.add('visto'); }
}, { passive: true });
new ResizeObserver(() => { if (pliego.clientWidth === ancho) return; ancho = pliego.clientWidth; if (dedo && lector.open) pliego.scrollTo({ left: pag * ancho, behavior: 'instant' }); }).observe(pliego);
/* Dos toques amplían justo donde se tocó; otros dos regresan */
let toque = 0, tx = 0, ty = 0;
mesa.addEventListener('click', e => {
  if (!dedo) { if (e.target.closest('.pliego') && !deslizo) alterna(); deslizo = false; return; }
  const doble = e.timeStamp - toque < 350 && Math.hypot(e.clientX - tx, e.clientY - ty) < 40; toque = doble ? 0 : e.timeStamp; tx = e.clientX; ty = e.clientY;
  if (!doble) return; lector.classList.add('visto');
  if (!lupa.hidden) return amplia(false);
  const img = $('img', $$('.pg', pliego)[pag]); if (!img) return; const r = img.getBoundingClientRect();
  amplia(true, Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)));
});
/* Computadora con pantalla táctil: deslizar también pasa la hoja */
let x0 = 0, deslizo = false;
pliego.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; deslizo = false; }, { passive: true });
pliego.addEventListener('touchend', e => { if (dedo) return; const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50 && !lector.classList.contains('amplia')) { deslizo = true; ir(pag + (d < 0 ? 1 : -1)); } });
document.addEventListener('click', e => { const b = e.target.closest('[data-leer]'); if (b) leer(b.dataset.leer, +(b.dataset.pag ?? 1)); });

/* Inicio: la luz sigue al cursor; sin cursor, recorre sola los rostros */
const coro = $('#inicio');
let luz = null, meta = null, ultimoMov = -1e9;
coro.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = coro.getBoundingClientRect(); meta = [e.clientX - r.left, e.clientY - r.top]; ultimoMov = performance.now(); }, { passive: true });
function cuadro(t) {
  if (!quieto) requestAnimationFrame(cuadro);
  const w = coro.clientWidth, h = coro.clientHeight; if (scrollY > h) return;
  if (t - ultimoMov > 3500) meta = [w * (.5 + .4 * Math.cos(t * .00032)), h * (.47 + .34 * Math.sin(t * .00051))];
  luz ??= [...meta]; luz[0] += (meta[0] - luz[0]) * .09; luz[1] += (meta[1] - luz[1]) * .09;
  coro.style.setProperty('--mx', luz[0] + 'px'); coro.style.setProperty('--my', luz[1] + 'px');
}
requestAnimationFrame(cuadro);
