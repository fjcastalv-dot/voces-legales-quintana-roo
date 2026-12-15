const SERVICIOS = [
  ['Estrategia legal', 'sala', 'Nos apasiona ofrecer soluciones integrales, con beneficios tangibles para nuestros clientes. Cada estrategia la diseñamos a la medida de sus requerimientos, tanto en resultados como en presupuestos.'],
  ['Asesoría y representación', 'acuerdo', 'Respaldamos y acompañamos los asuntos legales de nuestros clientes con un alto grado de personalización. Nuestro equipo de profesionales está en constante capacitación para ofrecer lo más novedoso.'],
  ['Auditoría y dictámenes', 'justicia', 'Nuestros expertos en las distintas materias legales nos ofrecen confianza y prestigio en cada proyecto.'],
  ['Tramitología', 'balanza', 'El trabajo en equipo y el conocimiento son indispensables para alcanzar cualquier objetivo. Gestionamos trámites en general.'],
];
const TESTIMONIOS = [
  ['Jhon Buitrago', 'Empresario inmobiliario', 'Son profesionales y éticos, en especial Julieta Vargas, una empresaria exitosa con valores y entrega en su trabajo. Desde hace 5 años mis asuntos legales dejaron de ser un obstáculo para mi crecimiento; ahora dedico más tiempo a desarrollar otros negocios.'],
  ['María Bernardina', 'Diseñadora', 'Plantearon objetivos reales a mi proyecto y lograron superar las expectativas. Son honestos y muy profesionales.'],
  ['Daniel Franco', 'Ingeniero civil', 'Lograron lo que muchos no podían, darle solución a mi asunto legal. Desde un principio me hablaron con la verdad, con expectativas reales y lo lograron.'],
];

/* Logo del encabezado: solo cuando el logo grande ya salió de la pantalla */
const conLogo = () => $('#cab').classList.toggle('con-logo', $('.emblema').getBoundingClientRect().bottom < 90);
addEventListener('scroll', conLogo, { passive: true }); addEventListener('resize', conLogo); conLogo();

/* Servicios */
const templo = $('#templo');
templo.innerHTML = SERVICIOS.map(([t, f, d]) => `<li><img src="img/despacho/${f}.webp" alt="" loading="lazy"><button aria-expanded="false"><b>${t}</b><span>${d}</span></button></li>`).join('');
const abreServicio = b => $$('li', templo).forEach(li => { const si = li.contains(b); li.classList.toggle('act', si); $('button', li).setAttribute('aria-expanded', si); });
const mide = () => $$('span', templo).forEach(s => s.style.setProperty('--h', s.scrollHeight + 14 + 'px'));
templo.addEventListener('click', e => { const b = e.target.closest('button'); if (b) abreServicio(b); });
templo.addEventListener('focusin', e => abreServicio(e.target));
templo.addEventListener('pointerover', e => { if (e.pointerType === 'mouse') { const li = e.target.closest('li'); if (li) abreServicio($('button', li)); } });
mide(); addEventListener('load', mide); addEventListener('resize', mide); abreServicio($('button', templo));

/* Testimonios: la cita se dice palabra por palabra */
$('#quien').innerHTML = TESTIMONIOS.map(([n, c], i) => `<button data-i="${i}"><b>${n}</b>${c}</button>`).join('');
const cita = i => {
  $$('#quien button').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  $('#cita').innerHTML = `“${TESTIMONIOS[i][2]}”`.split(' ').map((p, n) => `<span style="--n:${n}">${p} </span>`).join('');
};
$('#quien').addEventListener('click', e => { const b = e.target.closest('button'); if (b) cita(+b.dataset.i); }); cita(0);

/* En el celular cada testimonio es una tarjeta que se desliza, con su nombre junto a la cita */
const tira = $('#voces');
tira.innerHTML = TESTIMONIOS.map(([n, c, t]) => `<li><p${t.length < 170 ? ' class="corta"' : ''}>${t}</p><div><b>${n}</b>${c}</div></li>`).join('');
$('#avance').innerHTML = TESTIMONIOS.map(([n], i) => `<button aria-label="Testimonio de ${n}" data-i="${i}"></button>`).join('');
const avance = () => { const c = [...tira.children], m = tira.scrollLeft + tira.clientWidth / 2, d = c.map(l => Math.abs(l.offsetLeft - tira.offsetLeft + l.offsetWidth / 2 - m)), k = d.indexOf(Math.min(...d)); $$('#avance button').forEach((b, i) => b.setAttribute('aria-current', i === k)); };
tira.addEventListener('scroll', avance, { passive: true }); addEventListener('resize', avance); avance();
$('#avance').onclick = e => { const b = e.target.closest('button'); if (b) { const l = tira.children[b.dataset.i]; tira.scrollTo({ left: l.offsetLeft - tira.offsetLeft - (tira.clientWidth - l.offsetWidth) / 2, behavior: quieto ? 'instant' : 'smooth' }); } };

/* Metodología y abanico de portadas, al ritmo del desplazamiento */
const base = $('.columna'), llena = document.createElement('div'); llena.className = 'llena'; llena.setAttribute('aria-hidden', 'true'); base.after(llena);
const pasos = $$('#metodo li'), abanico = $('.abanico');
const avanza = () => {
  const r = base.getBoundingClientRect(), linea = innerHeight * .62;
  llena.style.setProperty('--p', Math.max(0, Math.min(1, (linea - r.top) / r.height)));
  pasos.forEach(li => li.classList.toggle('paso', li.getBoundingClientRect().top + 90 < linea));
  const a = abanico.getBoundingClientRect(); abanico.style.setProperty('--a', Math.max(0, Math.min(1, (innerHeight * .9 - a.top) / (innerHeight * .6))));
};
addEventListener('scroll', avanza, { passive: true }); addEventListener('resize', avanza); avanza();

/* La frase se enciende y la rueda gira con el desplazamiento */
const credo = $('#credo'), rueda = $('#rueda'), giros = $$('article', rueda);
$('h2', credo).innerHTML = $('h2', credo).textContent.split(' ').map(p => `<span>${p}</span>`).join(' ');
const voces = $$('span', credo), tope = (x, a, b) => Math.max(a, Math.min(b, x));
const recorre = s => { const r = s.getBoundingClientRect(); return tope(-r.top / (r.height - innerHeight), 0, 1); };
const gira = () => {
  const p = recorre(credo) * 1.25 * voces.length + .6; voces.forEach((v, i) => v.classList.toggle('on', p > i));
  const k = tope(recorre(rueda) * 4.3 - .15, 0, 4), cerca = Math.round(k), d = k - cerca;
  const x = cerca + Math.sign(d) * Math.pow(Math.abs(d) * 2, 2.4) / 2; /* se detiene un momento en cada palabra */
  giros.forEach((g, i) => {
    const t = $('h3', g); t.style.transform = `translateY(${(i - x) * 1.12}em)`; t.style.opacity = Math.max(innerWidth < 901 && i > x ? 0 : .13, 1 - Math.abs(i - x) * 1.5);
    g.classList.toggle('on', i === cerca);
  });
};
addEventListener('scroll', gira, { passive: true }); addEventListener('resize', gira); gira();

/* Contacto: arma el correo, la persona lo envía */
$('#forma').addEventListener('submit', e => {
  e.preventDefault(); const d = new FormData(e.target);
  location.href = `mailto:info@julietavargas.com?subject=${encodeURIComponent('Consulta de ' + d.get('nombre'))}&body=${encodeURIComponent(`${d.get('mensaje')}\n\n${d.get('nombre')}\n${d.get('correo')}`)}`;
  $('#aviso').textContent = 'Revisa tu programa de correo y presiona enviar. Si no se abrió, escríbenos a info@julietavargas.com.';
});
