/* Encabezado, menú y aparición: lo usan el despacho y la revista */
const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)];
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
/* Aparición al bajar */
const revela = () => $$('[data-r]:not(.ve)').forEach(e => { const r = e.getBoundingClientRect(); if (r.width && r.top < innerHeight * .94) e.classList.add('ve'); });
let espera = 0;
addEventListener('scroll', () => { $('#cab').classList.toggle('baja', scrollY > 40); espera ||= setTimeout(() => { espera = 0; revela(); }, 80); }, { passive: true });
addEventListener('resize', revela); addEventListener('load', revela); revela();

/* Paso entre apartados. Cerca: baja con suavidad. Lejos: el destino entra deslizándose, sin recorrer todo lo de en medio. */
let viaje = 0;
const desliza = y => {
  const de = scrollY, t0 = performance.now(), dura = 1100, yo = ++viaje;
  const paso = t => {
    if (yo !== viaje) return;
    const p = Math.min(1, (t - t0) / dura), e = p < .5 ? 8 * p ** 4 : 1 - (-2 * p + 2) ** 4 / 2;
    scrollTo(0, de + (y - de) * e); if (p < 1) requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
};
['wheel', 'touchstart', 'keydown'].forEach(n => addEventListener(n, () => viaje++, { passive: true }));
const ve = async meta => {
  const alto = () => Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, meta.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0) - (parseFloat(getComputedStyle(meta).scrollMarginTop) || 0)));
  const y = alto(), lejos = Math.abs(y - scrollY), raiz = document.documentElement;
  const llega = () => { viaje++; scrollTo(0, alto()); dispatchEvent(new Event('scroll')); revela(); };
  if (quieto) llega();
  else if (lejos < innerHeight * 1.5) { if (lejos > 2) desliza(y); }
  else if (!document.startViewTransition) { llega(); $('main').animate({ opacity: [0, 1] }, 700); }
  else {
    const mio = ++viaje;
    const fotos = $$('img', meta).map(i => { i.loading = 'eager'; return i.decode().catch(() => {}); });
    await Promise.race([Promise.all(fotos), new Promise(r => setTimeout(r, 300))]);
    if (mio !== viaje) return;
    raiz.style.setProperty('--d', y > scrollY ? 1 : -1); raiz.classList.add('salto');
    const t = document.startViewTransition(() => { raiz.classList.add('llegando'); llega(); });
    ve.ultimo = t; t.ready.catch(() => {});
    t.finished.catch(() => {}).then(() => { if (ve.ultimo === t) raiz.classList.remove('salto', 'llegando'); });
  }
};
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'), meta = a && document.getElementById(a.hash.slice(1));
  if (!meta || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault(); if (location.hash !== a.hash) history.pushState(null, '', a.hash);
  ve(meta); meta.tabIndex = -1; meta.focus({ preventScroll: true });
});

/* Menú móvil */
const menu = abre => { $('#hoja').classList.toggle('abre', abre); $('#menu').setAttribute('aria-expanded', abre); $('#menu').textContent = abre ? 'Cerrar' : 'Menú'; };
$('#menu').onclick = () => menu(!$('#hoja').classList.contains('abre'));
$('#hoja').onclick = e => { if (e.target.closest('a,button')) menu(false); };
addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
