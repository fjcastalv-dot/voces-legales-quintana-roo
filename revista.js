const pagina = (ed, n) => `ediciones/${ed.id}/${String(n).padStart(3, '0')}.webp`;

/* Los botones de lectura llevan a la edición completa más reciente */
const ultima = EDICIONES.find(e => e.pdf) ?? EDICIONES[0];
$$('[data-ultima]').forEach(b => { b.textContent = `Leer ${ultima.num.replace('Edición', 'edición')}`; b.dataset.leer = ultima.id; });

/* Hemeroteca */
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
$('#muro').innerHTML = EDICIONES.map((e, i) => `<li data-r data-id="${e.id}" style="--i:${i % 4}">
  <button class="port" data-leer="${e.id}" aria-label="${e.pdf ? 'Leer' : 'Ver'} ${e.num}: ${e.titulo}"><img src="${pagina(e, 1)}" alt="Portada de ${e.num}" loading="lazy"></button>
  <h3>${e.titulo}</h3><p>${e.num} · ${e.fecha}</p><div class="pags"></div></li>`).join('')
  + Array.from({ length: POR_AGREGAR }, (_, i) => `<li data-r style="--i:${(EDICIONES.length + i) % 4}">
  <span class="port pend"><span>Edición anterior</span><img src="img/logo.webp" alt=""><span>Portada por agregar</span></span>
  <h3>Portada por agregar</h3><p>Edición anterior · Fecha por agregar</p></li>`).join('');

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

/* Lector */
const lector = $('#lector'); let ed, pag = 0, total = 0;
const salta = () => $('#mesa').scrollTo(0, 0);
function leer(id, n = 1) {
  ed = EDICIONES.find(e => e.id === id); if (!ed) return;
  const hojas = Array.from({ length: ed.paginas }, (_, i) => `<img data-src="${pagina(ed, i + 1)}" alt="Página ${i + 1} de ${ed.num}">`);
  if (!ed.pdf) hojas.splice(1, 0, null);
  total = hojas.length;
  $('#l-tit').textContent = ed.num; $('#l-sub').textContent = `${ed.titulo} · ${ed.fecha}`;
  $('#l-pdf').hidden = !ed.pdf; if (ed.pdf) $('#l-pdf').href = ed.pdf;
  $('#pliego').innerHTML = hojas.map((h, i) => `<div class="pg${h ? '' : ' vacia'}" style="z-index:${total - i}">${h ?? '<b>Edición completa por agregar</b><p>Cuando esté el PDF, aquí se podrán leer todas sus páginas.</p>'}</div>`).join('');
  amplia(false); ir(n - 1); lector.showModal(); document.documentElement.style.overflow = 'hidden';
}
function ir(n) {
  pag = Math.max(0, Math.min(total - 1, n));
  $$('.pg').forEach((e, i) => {
    e.classList.toggle('pasada', i < pag);
    const img = $('img[data-src]', e); if (img && Math.abs(i - pag) < 3) { img.src = img.dataset.src; img.removeAttribute('data-src'); }
  });
  $('#l-n').textContent = `${pag + 1} de ${total}`; $('#l-a').disabled = !pag; $('#l-s').disabled = pag === total - 1; salta();
}
function amplia(si) { lector.classList.toggle('amplia', si); $('#l-z').setAttribute('aria-pressed', si); $('#l-z').textContent = si ? 'Reducir' : 'Ampliar'; salta(); }
const alterna = () => amplia(!lector.classList.contains('amplia'));
$('#l-a').onclick = () => ir(pag - 1); $('#l-s').onclick = () => ir(pag + 1); $('#l-z').onclick = alterna; $('#l-x').onclick = () => lector.close();
lector.addEventListener('close', () => { document.documentElement.style.overflow = ''; });
lector.addEventListener('keydown', e => { if (e.key === 'ArrowRight') ir(pag + 1); if (e.key === 'ArrowLeft') ir(pag - 1); });
/* Deslizar para pasar página; un toque amplía */
let x0 = 0, deslizo = false;
$('#pliego').addEventListener('touchstart', e => { x0 = e.touches[0].clientX; deslizo = false; }, { passive: true });
$('#pliego').addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50 && !lector.classList.contains('amplia')) { deslizo = true; ir(pag + (d < 0 ? 1 : -1)); } });
$('#pliego').onclick = () => { if (!deslizo) alterna(); deslizo = false; };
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
