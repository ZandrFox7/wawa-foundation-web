/* ==========================================================
   Galería de Wawa Foundation Perú
   PARA AGREGAR FOTOS: copia tus imágenes en assets/img/fotos/
   y añade (o edita) una línea en FOTOS:
     { src: 'assets/img/fotos/recital-junio-01.jpg', titulo: 'Recital de junio', cat: 'recitales' },
   - src vacío ('') = espacio reservado: no se muestra en la web
     hasta que pongas la foto (o cambia MOSTRAR_ESPACIOS a true).
   - El diseño (foto grande, ancha, etc.) se arma solo según el orden.
   - cat debe ser una de las claves de CATEGORIAS.
   ========================================================== */
const MOSTRAR_ESPACIOS = false;

const CATEGORIAS = {
  todas: 'Todas',
  clases: 'Clases',
  kinder: 'Kinder musical',
  violin: 'Violín',
  recitales: 'Recitales',
  comunidad: 'Comunidad'
};

const FOTOS = [
  { src: 'assets/img/fotos/concierto-orquesta-1.jpg', titulo: 'Concierto Wawa',            cat: 'recitales', tam: 'wide' },
  { src: 'assets/img/fotos/clase-flauta.jpg',         titulo: 'Clase de flauta',           cat: 'clases' },
  { src: 'assets/img/fotos/artista-invitada.jpg',     titulo: 'Invitada especial',         cat: 'comunidad', tam: 'tall' },
  { src: 'assets/img/fotos/ensayo-violines.jpg',      titulo: 'Ensayo de violines',        cat: 'violin' },
  { src: 'assets/img/fotos/concierto-navidad.jpg',    titulo: 'Melodías de la Infancia',   cat: 'recitales', tam: 'wide' },
  { src: 'assets/img/fotos/concierto-final.jpg',      titulo: 'Saludo final',              cat: 'recitales' },
  { src: 'assets/img/fotos/orquesta-navidad.jpg',     titulo: 'Orquesta en Navidad',       cat: 'violin' },
  { src: 'assets/img/fotos/concierto-orquesta-2.jpg', titulo: 'Orquesta y coro',           cat: 'recitales', tam: 'wide' },
  // Espacios reservados: reemplaza src por tus fotos
  { src: '', titulo: 'Wawitas en el kinder',       cat: 'kinder' },
  { src: '', titulo: 'Juegos de ritmo',            cat: 'kinder' },
  { src: '', titulo: 'Clase grupal',               cat: 'clases', tam: 'tall' },
  { src: '', titulo: 'Familias en el recital',     cat: 'comunidad' },
  { src: '', titulo: 'Arco y postura',             cat: 'violin' },
  { src: '', titulo: 'Canto y movimiento',         cat: 'kinder' },
  { src: '', titulo: 'Voluntarios Wawa',           cat: 'comunidad' },
  { src: '', titulo: 'Lectura musical',            cat: 'clases' }
];

(function () {
  const grid = document.getElementById('gallery');
  const tabs = document.getElementById('filters');
  const masBtn = document.getElementById('load-more');
  const contador = document.getElementById('g-count');
  if (!grid) return;

  const POR_PAGINA = 12;
  const fotos = FOTOS.filter(f => f.src || MOSTRAR_ESPACIOS);
  let cat = 'todas', visibles = POR_PAGINA, lista = [];

  // solo categorías que tienen fotos
  const cats = Object.entries(CATEGORIAS).filter(([k]) => k === 'todas' || fotos.some(f => f.cat === k));
  tabs.insertAdjacentHTML('beforeend', cats.map(([k, v]) =>
    `<button class="gal__tab${k === cat ? ' is-active' : ''}" type="button" role="tab" data-cat="${k}" aria-selected="${k === cat}">${v}</button>`).join(''));
  const ind = tabs.querySelector('.gal__ind');
  const moverInd = () => {
    const b = tabs.querySelector('.is-active');
    if (!b || !ind) return;
    ind.style.width = b.offsetWidth + 'px';
    ind.style.transform = `translateX(${b.offsetLeft}px)`;
  };

  // patrón editorial: 1 grande + 4 pequeñas, luego 1 ancha + 2 pequeñas
  const forma = i => ({ 0: 'big', 5: 'wide' })[i % 8] || '';
  const pad = n => String(n).padStart(2, '0');
  const media = f => f.src
    ? `<img src="${f.src}" alt="${f.titulo}" loading="lazy" decoding="async">`
    : `<div class="ph" data-label="${f.titulo}"></div>`;

  function render(animar) {
    lista = fotos.filter(f => cat === 'todas' || f.cat === cat);
    const pintar = () => {
      grid.innerHTML = lista.slice(0, visibles).map((f, i) => `
        <figure class="g-item ${forma(i)}" data-cat="${f.cat}" style="--i:${i % POR_PAGINA}" data-i="${i}" tabindex="0" role="button" aria-label="Ampliar: ${f.titulo}">
          ${media(f)}
          <figcaption class="g-cap"><small>${CATEGORIAS[f.cat]}</small><b>${f.titulo}</b></figcaption><span class="g-zoom" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span>
        </figure>`).join('');
      requestAnimationFrame(() => grid.classList.remove('is-out'));
      masBtn.hidden = visibles >= lista.length;
      contador.textContent = `${lista.length} ${lista.length === 1 ? 'foto' : 'fotos'}`;
    };
    if (animar) { grid.classList.add('is-out'); setTimeout(pintar, 380); } else pintar();
  }

  tabs.addEventListener('click', e => {
    const b = e.target.closest('.gal__tab');
    if (!b || b.dataset.cat === cat) return;
    cat = b.dataset.cat; visibles = POR_PAGINA;
    tabs.querySelectorAll('.gal__tab').forEach(x => { x.classList.toggle('is-active', x === b); x.setAttribute('aria-selected', x === b); });
    moverInd();
    b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    render(true);
  });
  masBtn.addEventListener('click', () => { visibles += POR_PAGINA; render(false); });
  addEventListener('resize', moverInd);
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(moverInd);

  /* ---- Visor de fotos ---- */
  const I = window.WAWA_ICONS;
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Visor de fotos');
  lb.innerHTML = `
    <div class="lb__top"><span class="lb__n"></span><p class="lb__cap"><small></small><b></b></p><button class="lb__btn lb__close" type="button" aria-label="Cerrar">${I.close}</button></div>
    <figure class="lb__stage">
      <button class="lb__btn lb__side prev" type="button" aria-label="Anterior"><span style="display:grid;rotate:180deg">${I.chev}</span></button>
      <div class="lb__img"></div>
      <button class="lb__btn lb__side next" type="button" aria-label="Siguiente">${I.chev}</button>
    </figure>
    <div class="lb__thumbs" role="tablist" aria-label="Miniaturas"></div>`;
  document.body.appendChild(lb);
  const box = lb.querySelector('.lb__img');
  let idx = 0, ultimoFoco = null;
  const show = (i) => {
    idx = (i + lista.length) % lista.length;
    const f = lista[idx];
    box.classList.add('is-swap');
    setTimeout(() => {
      box.innerHTML = media(f);
      const img = box.querySelector('img');
      const listo = () => box.classList.remove('is-swap');
      if (img && !img.complete) img.onload = listo; else listo();
    }, 220);
    lb.querySelector('.lb__n').textContent = `${pad(idx + 1)} / ${pad(lista.length)}`;
    lb.querySelector('.lb__cap small').textContent = CATEGORIAS[f.cat];
    lb.querySelector('.lb__cap b').textContent = f.titulo;
    lb.querySelector('.lb__cap small').dataset.cat = f.cat;
    const th = lb.querySelector('.lb__thumbs');
    if (th.dataset.n !== String(lista.length) || th.dataset.c !== cat) {
      th.innerHTML = lista.map((t, k) => t.src ? `<button type="button" class="lb__th" data-k="${k}" aria-label="${t.titulo}"><img src="${t.src}" alt="" loading="lazy"></button>` : '').join('');
      th.dataset.n = String(lista.length); th.dataset.c = cat;
    }
    th.querySelectorAll('.lb__th').forEach(b => b.classList.toggle('is-on', +b.dataset.k === idx));
    const on = th.querySelector('.is-on'); if (on) th.scrollTo({ left: on.offsetLeft - th.clientWidth / 2 + on.clientWidth / 2, behavior: 'smooth' });
  };
  const open = (i) => { ultimoFoco = document.activeElement; box.innerHTML = ''; show(i); lb.classList.add('open'); document.documentElement.classList.add('lb-open'); lb.querySelector('.lb__close').focus({ preventScroll: true }); };
  const close = () => { lb.classList.remove('open'); document.documentElement.classList.remove('lb-open'); if (ultimoFoco) ultimoFoco.focus({ preventScroll: true }); };
  grid.addEventListener('click', e => { const it = e.target.closest('.g-item'); if (it) open(+it.dataset.i); });
  grid.addEventListener('keydown', e => { const it = e.target.closest('.g-item'); if (it && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(+it.dataset.i); } });
  lb.querySelector('.lb__close').onclick = close;
  lb.querySelector('.lb__thumbs').addEventListener('click', e => { const b = e.target.closest('.lb__th'); if (b) show(+b.dataset.k); });
  lb.querySelector('.prev').onclick = () => show(idx - 1);
  lb.querySelector('.next').onclick = () => show(idx + 1);
  lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb__stage')) close(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') show(idx + 1);
    if (e.key === 'ArrowLeft') show(idx - 1);
  });
  let x0 = null;
  lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); x0 = null; });

  render(false);
  moverInd();
  // abrir una foto directo desde Inicio: galeria.html#foto=nombre.jpg
  const m = location.hash.match(/foto=([^&]+)/);
  if (m) { const k = lista.findIndex(f => f.src.endsWith(decodeURIComponent(m[1]))); if (k >= 0) setTimeout(() => open(k), 600); }
})();
