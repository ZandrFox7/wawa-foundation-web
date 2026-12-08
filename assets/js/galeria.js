/* ==========================================================
   Galería de Wawa Foundation Perú
   PARA AGREGAR FOTOS: copia tus imágenes en assets/img/fotos/
   y añade (o edita) una línea en FOTOS:
     { src: 'assets/img/fotos/recital-junio-01.jpg', titulo: 'Recital de junio', cat: 'recitales' },
   - src vacío ('') = se muestra un espacio reservado.
   - tam: 'wide' (ancha) o 'tall' (alta) es opcional.
   - cat debe ser una de las claves de CATEGORIAS.
   ========================================================== */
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
  const filtros = document.getElementById('filters');
  const masBtn = document.getElementById('load-more');
  const contador = document.getElementById('g-count');
  if (!grid) return;

  const POR_PAGINA = 12;
  const tonos = ['', 'ph--y', 'ph--m', 'ph--o'];
  let cat = 'todas', visibles = POR_PAGINA, lista = [];

  filtros.innerHTML = Object.entries(CATEGORIAS).map(([k, v]) => {
    const n = k === 'todas' ? FOTOS.length : FOTOS.filter(f => f.cat === k).length;
    return `<button class="filter${k === cat ? ' is-active' : ''}" type="button" data-cat="${k}" aria-pressed="${k === cat}">${v} <small>(${n})</small></button>`;
  }).join('');

  const media = (f, i) => f.src
    ? `<div class="ph"><img src="${f.src}" alt="${f.titulo}" loading="lazy"></div>`
    : `<div class="ph ${tonos[i % 4]}" data-label="${f.titulo}"></div>`;

  function render() {
    lista = FOTOS.filter(f => cat === 'todas' || f.cat === cat);
    grid.innerHTML = lista.slice(0, visibles).map((f, i) => `
      <figure class="g-item ${f.tam || ''} is-in" style="animation-delay:${(i % POR_PAGINA) * 40}ms" data-i="${i}" tabindex="0" role="button" aria-label="Ver ${f.titulo}">
        ${media(f, i)}
        <figcaption class="g-cap"><span><small>${CATEGORIAS[f.cat]}</small><b>${f.titulo}</b></span></figcaption>
      </figure>`).join('');
    masBtn.hidden = visibles >= lista.length;
    contador.textContent = `Mostrando ${Math.min(visibles, lista.length)} de ${lista.length} fotos`;
  }

  filtros.addEventListener('click', e => {
    const b = e.target.closest('.filter');
    if (!b) return;
    cat = b.dataset.cat; visibles = POR_PAGINA;
    filtros.querySelectorAll('.filter').forEach(x => { x.classList.toggle('is-active', x === b); x.setAttribute('aria-pressed', x === b); });
    render();
  });
  masBtn.addEventListener('click', () => { visibles += POR_PAGINA; render(); });

  /* ---- Lightbox ---- */
  const I = window.WAWA_ICONS;
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.innerHTML = `<button class="lightbox__close" type="button" aria-label="Cerrar">${I.close}</button>
    <button class="lightbox__nav prev" type="button" aria-label="Anterior" style="rotate:180deg">${I.chev}</button>
    <div class="lightbox__box"></div>
    <button class="lightbox__nav next" type="button" aria-label="Siguiente">${I.chev}</button>
    <p class="lightbox__cap"></p>`;
  document.body.appendChild(lb);
  let idx = 0;
  const show = (i) => {
    idx = (i + lista.length) % lista.length;
    const f = lista[idx];
    lb.querySelector('.lightbox__box').innerHTML = f.src ? `<img src="${f.src}" alt="${f.titulo}">` : `<div class="ph ${tonos[idx % 4]}" data-label="${f.titulo}"></div>`;
    lb.querySelector('.lightbox__cap').textContent = `${f.titulo} · ${CATEGORIAS[f.cat]} (${idx + 1}/${lista.length})`;
  };
  const open = (i) => { show(i); lb.classList.add('open'); document.body.style.overflow = 'hidden'; lb.querySelector('.lightbox__close').focus(); };
  const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
  grid.addEventListener('click', e => { const it = e.target.closest('.g-item'); if (it) open(+it.dataset.i); });
  grid.addEventListener('keydown', e => { const it = e.target.closest('.g-item'); if (it && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(+it.dataset.i); } });
  lb.querySelector('.lightbox__close').onclick = close;
  lb.querySelector('.prev').onclick = () => show(idx - 1);
  lb.querySelector('.next').onclick = () => show(idx + 1);
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') show(idx + 1);
    if (e.key === 'ArrowLeft') show(idx - 1);
  });
  // gesto de deslizar en móvil
  let x0 = null;
  lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); x0 = null; });

  render();
})();
