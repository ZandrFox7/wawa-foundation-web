/* ==========================================================
   Wawa Foundation Perú · main.js
   Datos de contacto como CONSTANTES: cámbialos aquí y se
   actualizan en todas las páginas (header, menú móvil, barra
   de redes, botón de WhatsApp y footer).
   ========================================================== */
const WAWA = Object.freeze({
  nombre: 'Wawa Foundation Perú',
  lema: 'alma, corazón y vida',
  telefono: '986 572 751',
  telefonoIntl: '51986572751',          // para tel: y wa.me (Perú +51)
  correo: 'wawa.peruong@gmail.com',
  whatsappMsg: '¡Hola Wawa Foundation! Quisiera más información 🎶',
  dominio: 'wawafoundationperu.toca.pe',
  inscripciones: 'https://docs.google.com/forms/d/e/1FAIpQLScy9DgUTia2OkfOqU6a0IhD6PmPfmTmHAk5NGi8npMIRWJtFA/viewform',   // enlace oficial de inscripciones (de beacons.ai/wawafoundation)
  creditos: { nombre: 'toca.pe', url: 'https://toca.pe' },
  redes: [
    { id: 'facebook',  nombre: 'Facebook',  url: 'https://www.facebook.com/wawafoundation/?locale=es_LA' },
    { id: 'instagram', nombre: 'Instagram', url: 'https://www.instagram.com/wawa.foundation/' },
    { id: 'youtube',   nombre: 'YouTube',   url: 'https://www.youtube.com/@WawaFoundationPeru' },
    { id: 'x',         nombre: 'X',         url: 'https://x.com/wawafoundation' }
  ],
  paginas: [
    { href: 'index.html',     txt: 'Inicio',    ico: 'home' },
    { href: 'nosotros.html',  txt: 'Nosotros',  ico: 'users' },
    { href: 'programas.html', txt: 'Programas', ico: 'music' },
    { href: 'galeria.html',   txt: 'Galería',   ico: 'image' },
    { href: 'apoya.html',     txt: 'Apoya',     ico: 'heart' },
    { href: 'contacto.html',  txt: 'Contacto',  ico: 'chat' }
  ]
});

const waLink = (msg = WAWA.whatsappMsg) => `https://wa.me/${WAWA.telefonoIntl}?text=${encodeURIComponent(msg)}`;
const telLink = `tel:+${WAWA.telefonoIntl}`;
const mailLink = `mailto:${WAWA.correo}`;

/* ---------- íconos SVG ---------- */
const I = {
  facebook: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.3V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.3-.6.6-.6z"/></svg>',
  instagram: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
  youtube: '<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.3-1.2.4-2.5.4-3.8s-.1-2.6-.4-3.8zM10 15.2V8.8l5.2 3.2z"/></svg>',
  x: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z"/></svg>',
  whatsapp: '<svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.7.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.2-.6-.4zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.2A11.8 11.8 0 0 0 1.8 17.8L.1 24l6.3-1.7A11.8 11.8 0 0 0 23.8 12c0-3.2-1.2-6.1-3.4-8.4z"/></svg>',
  phone: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  mail: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
  home: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>',
  users: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 15c3 0 6 2 6 5"/></svg>',
  music: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
  image: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/></svg>',
  heart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
  chat: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z"/></svg>',
  chev: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
  close: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  up: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>',
  arrow: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  pin: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>'
};
window.WAWA_ICONS = I;

const firma = (txt) => `<a class="sig" href="${WAWA.creditos.url}" target="_blank" rel="noopener">${txt} <b>toca</b><i>.pe</i></a>`;
const actual = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
const esActual = (href) => href === actual || (actual === '' && href === 'index.html');
const redesHTML = (tip = false) => WAWA.redes.map(r =>
  `<a href="${r.url}" target="_blank" rel="noopener" data-red="${r.id}" aria-label="${r.nombre}">${I[r.id]}${tip ? `<span class="tip">${r.nombre}</span>` : ''}</a>`).join('');

/* ---------- HEADER ---------- */
function renderHeader() {
  const el = document.getElementById('site-header');
  if (!el) return;
  el.className = 'header';
  el.innerHTML = `
  <div class="container header__in">
    <a class="brand" href="index.html" aria-label="${WAWA.nombre} – inicio">
      <img src="assets/img/logo.png" alt="Logo de ${WAWA.nombre}" width="128" height="63">
    </a>
    ${firma('web por')}
    <nav class="nav" aria-label="Principal">
      ${WAWA.paginas.filter(p => p.href !== 'apoya.html').map(p =>
        `<a href="${p.href}"${esActual(p.href) ? ' class="is-active" aria-current="page"' : ''}>${p.txt}</a>`).join('')}
    </nav>
    <div class="header__cta">
      <a class="call" href="${telLink}"><span class="call__ico">${I.phone}</span><span><small>Llámanos</small><b>${WAWA.telefono}</b></span></a>
      <a class="mail-btn" href="${mailLink}" aria-label="Escríbenos un correo">${I.mail}</a>
      <a class="btn btn--sm" href="apoya.html">${I.heart} Donar</a>
      <a class="btn btn--sm btn--dark btn-call-m" href="${telLink}">${I.phone}<span>Llamar</span></a>
      <button class="burger" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="drawer"><span></span></button>
    </div>
  </div>`;
}

/* ---------- MENÚ MÓVIL ---------- */
function renderDrawer() {
  const wrap = document.createElement('div');
  wrap.innerHTML = `
  <div class="drawer-bg" data-close></div>
  <aside class="drawer" id="drawer" aria-label="Menú" aria-hidden="true">
    <div class="drawer__top">
      <img src="assets/img/logo.png" alt="${WAWA.nombre}">
      <button class="drawer__close" type="button" data-close aria-label="Cerrar menú">${I.close}</button>
    </div>
    <div class="drawer__body">
      <p class="drawer__label">MENÚ</p>
      <nav class="drawer__nav">
        ${WAWA.paginas.map(p => `<a href="${p.href}"${esActual(p.href) ? ' class="is-active" aria-current="page"' : ''}><span class="ico">${I[p.ico]}</span>${p.txt}<span class="chev">${I.chev}</span></a>`).join('')}
      </nav>
    </div>
    <div class="drawer__card">
      <h4>¿Quieres que tu hijo toque música?</h4>
      <p>Escríbenos y te contamos sobre inscripciones y horarios.</p>
      <a class="btn btn--yellow btn--sm" href="${waLink()}" target="_blank" rel="noopener">${I.chat} Escríbenos por WhatsApp</a>
      <div class="mini-grid">
        <a class="mini" href="${telLink}"><span class="ico">${I.phone}</span><span><small>Llámanos</small><b>${WAWA.telefono}</b></span></a>
        <a class="mini" href="${mailLink}"><span class="ico">${I.mail}</span><span><small>Correo</small><b>Escríbenos</b></span></a>
      </div>
      <div class="socials">${redesHTML()}</div>
    </div>
    <p class="drawer__sig">${firma('Web creada por')}</p>
  </aside>`;
  document.body.append(...wrap.children);

  const btn = document.querySelector('.burger');
  const drawer = document.getElementById('drawer');
  const abrir = (v) => {
    document.body.classList.toggle('menu-open', v);
    btn && btn.setAttribute('aria-expanded', v);
    drawer.setAttribute('aria-hidden', !v);
    if (v) drawer.querySelector('.drawer__close').focus();
  };
  btn && btn.addEventListener('click', () => abrir(true));
  document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => abrir(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') abrir(false); });
}

/* ---------- REDES FIJAS + WHATSAPP + SUBIR ---------- */
function renderFloating() {
  const wrap = document.createElement('div');
  wrap.innerHTML = `
  <div class="social-rail" aria-label="Síguenos en redes"><span class="social-rail__label">SÍGUENOS</span>${redesHTML(true)}</div>
  <a class="wa-fab" href="${waLink()}" target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp">${I.whatsapp}<span class="tip tip--left">WhatsApp · ${WAWA.telefono}</span></a>
  <button class="to-top" type="button" aria-label="Volver arriba">${I.up}<span class="tip tip--left">Volver arriba</span></button>
  <div class="progress" aria-hidden="true"></div>`;
  document.body.append(...wrap.children);
  document.querySelector('.to-top').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---------- FOOTER ---------- */
function renderFooter() {
  const el = document.getElementById('site-footer');
  if (!el) return;
  // Foto de fondo de la franja parallax: data-parallax-img en <footer>, o la foto por defecto
  const img = el.dataset.parallaxImg || 'assets/img/fotos/concierto-final.jpg';
  el.innerHTML = `
  <section class="px-band" aria-label="Únete a Wawa">
    <div class="px-band__bg" data-px="0.25" style="background-image:url('${img}')"></div>
    <div class="container px-band__in reveal">
      <div>
        <span class="px-band__tag">La música es un viaje, no un destino</span>
        <h2>Sé parte de la orquesta Wawa</h2>
      </div>
      <div class="px-band__btns">
        <a class="btn btn--yellow" href="${WAWA.inscripciones}" target="_blank" rel="noopener">Inscripciones ${I.arrow}</a>
        <a class="btn btn--white" href="apoya.html">Quiero apoyar</a>
      </div>
    </div>
  </section>
  <div class="ft">
    <div class="ft__stripe" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
    <div class="container">
      <div class="ft__top">
        <div class="ft__brand">
          <img class="ft__logo" src="assets/img/logo-blanco.png" alt="${WAWA.nombre}" width="170">
          <p>Organización sin fines de lucro que transforma vidas a través de la música. Inspirados en El Sistema de José Antonio Abreu.</p>
          <div class="ft__social">${redesHTML()}</div>
        </div>
        <nav class="ft__col" aria-label="Mapa del sitio">
          <h4>Navegación</h4>
          <ul>${WAWA.paginas.map(p => `<li><a href="${p.href}">${p.txt}</a></li>`).join('')}</ul>
        </nav>
        <div class="ft__col">
          <h4>Programas</h4>
          <ul>
            <li><a href="programas.html#kinder">Kinder musical</a></li>
            <li><a href="programas.html#violin">Violín y orquesta</a></li>
            <li><a href="programas.html#recital">Recitales</a></li>
            <li><a href="${WAWA.inscripciones}" target="_blank" rel="noopener">Inscripciones</a></li>
          </ul>
        </div>
        <div class="ft__col">
          <h4>Contacto</h4>
          <ul class="ft__contact">
            <li><a href="${telLink}">${I.phone}<span>${WAWA.telefono}</span></a></li>
            <li><a href="${mailLink}">${I.mail}<span>${WAWA.correo}</span></a></li>
            <li><a href="${waLink()}" target="_blank" rel="noopener">${I.chat}<span>WhatsApp</span></a></li>
            <li><a href="contacto.html#t-mapa">${I.pin}<span>I.E. 1173 Julio César Tello, Lima</span></a></li>
          </ul>
        </div>
      </div>
      <div class="ft__bottom">
        <span>© ${new Date().getFullYear()} ${WAWA.nombre}. Todos los derechos reservados.</span>
        ${firma('Web creada por')}
      </div>
    </div>
  </div>`;
}

/* ---------- Rellena datos en el contenido (data-wawa="tel|mail|wa") ---------- */
function fillData() {
  document.querySelectorAll('[data-wawa]').forEach(el => {
    const t = el.dataset.wawa;
    if (t === 'tel') { el.href = telLink; if (!el.textContent.trim()) el.textContent = WAWA.telefono; }
    if (t === 'mail') { el.href = mailLink; if (!el.textContent.trim()) el.textContent = WAWA.correo; }
    if (t === 'wa') { el.href = waLink(el.dataset.msg || WAWA.whatsappMsg); el.target = '_blank'; el.rel = 'noopener'; }
    if (t === 'redes') el.innerHTML = redesHTML();
  });
  document.querySelectorAll('[data-wawa-text]').forEach(el => {
    el.textContent = { tel: WAWA.telefono, mail: WAWA.correo }[el.dataset.wawaText] || '';
  });
}

/* ---------- Efectos de scroll ---------- */
function scrollFx() {
  const header = document.getElementById('site-header');
  const bar = document.querySelector('.progress');
  const up = document.querySelector('.to-top');
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    const h = document.documentElement.scrollHeight - innerHeight;
    header && header.classList.toggle('is-scrolled', y > 30);
    bar && (bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`);
    up && up.classList.toggle('show', y > 600);
    document.querySelectorAll('[data-parallax]').forEach(el => {
      el.style.translate = `0 ${y * parseFloat(el.dataset.parallax)}px`;
    });
    // parallax relativo a la sección (antes del footer)
    document.querySelectorAll('[data-px]').forEach(el => {
      const box = el.parentElement.getBoundingClientRect();
      if (box.bottom < 0 || box.top > innerHeight) return;
      const centro = box.top + box.height / 2 - innerHeight / 2;
      const lim = box.height * 0.18;
      const off = Math.max(-lim, Math.min(lim, centro * parseFloat(el.dataset.px)));
      el.style.transform = `translate3d(0, ${off}px, 0)`;
    });
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();

  // aparición al hacer scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } });
  }, { threshold: .15, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // contadores
  const cio = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, fin = parseInt(el.dataset.count, 10), pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
      const t0 = performance.now(), dur = 1600;
      const step = (t) => {
        const p = Math.min((t - t0) / dur, 1), v = Math.round(fin * (1 - Math.pow(1 - p, 3)));
        el.textContent = pre + v + suf;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      cio.unobserve(el);
    });
  }, { threshold: .6 });
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));
}

/* ---------- Formulario de contacto (sin servidor) ---------- */
function toast(msg) {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 3800);
}
function contactForm() {
  const f = document.getElementById('contact-form');
  if (!f) return;
  const valida = () => {
    let ok = true;
    f.querySelectorAll('[required]').forEach(el => {
      const bad = !el.value.trim();
      el.closest('.ff').classList.toggle('is-invalid', bad);
      if (bad && ok) { el.focus(); ok = false; }
    });
    return ok;
  };
  f.querySelectorAll('[required]').forEach(el => el.addEventListener('input', () => el.closest('.ff').classList.remove('is-invalid')));
  const datos = () => {
    const d = Object.fromEntries(new FormData(f));
    return {
      asunto: `${d.motivo || 'Consulta'} – ${d.nombre || ''}`.trim(),
      cuerpo: `Nombre: ${d.nombre}\nTeléfono: ${d.telefono || '-'}\nMotivo: ${d.motivo}\n\n${d.mensaje}`
    };
  };
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!valida()) return;
    const { asunto, cuerpo } = datos();
    toast('Abriendo tu correo con el mensaje listo ✉️');
    location.href = `${mailLink}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
  });
  const wa = document.getElementById('form-wa');
  wa && wa.addEventListener('click', () => {
    if (!valida()) return;
    const { cuerpo } = datos();
    toast('Abriendo WhatsApp con tu mensaje 💬');
    window.open(waLink(`¡Hola Wawa Foundation!\n${cuerpo}`), '_blank', 'noopener');
  });
}

/* ---------- Loader + transición entre páginas ----------
   - El loader (logo + barras) aparece en cada página, pero se va apenas el
     contenido está listo: no espera a que carguen todas las fotos.
   - Al hacer clic en un enlace interno el mismo loader vuelve a cubrir la
     pantalla y la página siguiente arranca ya cubierta: no hay salto en blanco. */
function loader() {
  const root = document.documentElement;
  const l = document.getElementById('loader');
  if (!l) return;
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let hecho = false, saliendo = false;
  const t0 = performance.now();
  const ocultar = () => {
    if (hecho || saliendo) return; hecho = true;
    const espera = Math.max(0, 450 - (performance.now() - t0)); // que se alcance a ver el logo
    setTimeout(() => requestAnimationFrame(() => {
      l.classList.add('is-done');
      document.body.classList.add('is-loaded');
    }), espera);
  };
  // esperar a que la hoja de Google Fonts cargue y sus letras estén listas,
  // así el texto no "salta" cuando el loader ya se fue
  const hojaFuentes = () => new Promise(r => {
    const k = document.querySelector('link[href*="fonts.googleapis"][media="print"]');
    if (!k || k.sheet) return r();
    k.addEventListener('load', r, { once: true }); k.addEventListener('error', r, { once: true });
  });
  const letras = () => document.fonts
    ? Promise.all([document.fonts.load('800 1em "Baloo 2"'), document.fonts.load('400 1em Nunito')]).catch(() => {})
    : Promise.resolve();
  const listo = () => Promise.race([hojaFuentes().then(letras), new Promise(r => setTimeout(r, 1400))])
    .then(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))).then(ocultar);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', listo); else listo();
  setTimeout(ocultar, 2500);

  // salida: el loader vuelve a entrar y luego se cambia de página
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || reduce || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !/\.html$|\/$/.test(url.pathname)) return;
    if (url.pathname === location.pathname) return; // misma página o ancla
    e.preventDefault();
    if (saliendo) return;          // doble clic: ya se está cambiando de página
    saliendo = true; hecho = true;  // que la carga pendiente no lo esconda a medias
    l.classList.add('is-leaving');
    l.classList.remove('is-done');
    setTimeout(() => { location.href = url.href; }, 380);
    // si la navegación se cancela, no dejar la pantalla tapada
    setTimeout(() => { if (document.visibilityState === 'visible' && saliendo) restaurar(); }, 6000);
  });
  // al volver con "atrás", la página viene de caché: quitar el loader
  function restaurar() { saliendo = false; hecho = true; l.classList.remove('is-leaving'); l.classList.add('is-done'); document.body.classList.add('is-loaded'); }
  addEventListener('pageshow', e => { if (e.persisted) restaurar(); });
  // precarga la página siguiente al pasar el mouse o tocar un enlace
  const pre = new Set();
  const precargar = e => {
    const a = e.target.closest && e.target.closest('a[href$=".html"]');
    if (!a || pre.has(a.href)) return;
    pre.add(a.href);
    const k = document.createElement('link'); k.rel = 'prefetch'; k.href = a.href; document.head.appendChild(k);
  };
  document.addEventListener('pointerover', precargar, { passive: true });
  document.addEventListener('touchstart', precargar, { passive: true });
}

/* ---------- Cursor con palpitación (solo mouse) ---------- */
function cursor() {
  if (!matchMedia('(pointer:fine)').matches || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const dot = document.createElement('div'), ring = document.createElement('div');
  dot.className = 'cur-dot'; ring.className = 'cur-ring';
  document.body.append(ring, dot);
  document.documentElement.classList.add('has-cursor');
  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
  const zoom = () => parseFloat(getComputedStyle(document.documentElement).zoom) || 1; // ajuste Windows 125/150%
  addEventListener('mousemove', e => { const z = zoom(); mx = e.clientX / z; my = e.clientY / z; dot.style.transform = `translate(${mx}px,${my}px)`; document.documentElement.classList.add('cur-on'); }, { passive: true });
  document.addEventListener('mouseleave', () => document.documentElement.classList.remove('cur-on'));
  const loop = () => { rx += (mx - rx) * .12; ry += (my - ry) * .12; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); };
  loop();
  const sel = 'a,button,summary,label,select,.g-item,.filter';
  document.addEventListener('mouseover', e => { if (e.target.closest(sel)) document.documentElement.classList.add('cur-hover'); });
  document.addEventListener('mouseout', e => { if (e.target.closest(sel)) document.documentElement.classList.remove('cur-hover'); });
  addEventListener('mousedown', () => document.documentElement.classList.add('cur-down'));
  addEventListener('mouseup', () => document.documentElement.classList.remove('cur-down'));
}

/* ---------- Scroll suave con la rueda del mouse ---------- */
function smoothWheel() {
  /* Scroll con inercia (tipo Lenis, como toca.pe): la rueda fija un destino y la página
     se desliza hacia él con frenado suave. Va por tiempo, no por cuadros, así se siente
     igual en pantallas de 60 Hz y de 144 Hz. */
  if (!matchMedia('(pointer:fine)').matches || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const root = document.documentElement;
  root.style.scrollBehavior = 'auto';             // el motor propio reemplaza al smooth nativo
  const SUAVIDAD = 5.2;                           // menor = más deslizamiento
  let actual = scrollY, destino = scrollY, corriendo = false, previo = 0;
  const max = () => root.scrollHeight - innerHeight;
  const paso = t => {
    const dt = Math.min(0.05, (t - previo) / 1000 || 0.016); previo = t;
    actual += (destino - actual) * (1 - Math.exp(-SUAVIDAD * dt));
    if (Math.abs(destino - actual) < 0.3) { actual = destino; corriendo = false; }
    window.scrollTo(0, actual);
    if (corriendo) requestAnimationFrame(paso);
  };
  const arrancar = () => { if (!corriendo) { corriendo = true; previo = performance.now(); requestAnimationFrame(paso); } };
  addEventListener('wheel', e => {
    if (e.ctrlKey || e.defaultPrevented) return;                         // zoom del navegador
    if (document.body.classList.contains('menu-open') || document.body.style.overflow === 'hidden' || root.classList.contains('lb-open')) return;
    for (let n = e.target; n && n !== document.body; n = n.parentElement) {   // cajas con scroll propio
      if (n.scrollHeight > n.clientHeight + 2 && /(auto|scroll)/.test(getComputedStyle(n).overflowY)) return;
    }
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;               // gesto horizontal
    e.preventDefault();
    const d = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
    if (!corriendo) actual = destino = scrollY;
    destino = Math.max(0, Math.min(max(), destino + d));
    arrancar();
  }, { passive: false });
  // enlaces internos (#ancla) también se deslizan con el mismo motor
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href*="#"]');
    if (!a) return;
    const url = new URL(a.href, location.href);
    if (url.pathname !== location.pathname || !url.hash || url.hash === '#') return;
    const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (!el) return;
    e.preventDefault();
    const off = parseFloat(getComputedStyle(root).scrollPaddingTop) || 90;
    if (!corriendo) actual = scrollY;
    destino = Math.max(0, Math.min(max(), el.getBoundingClientRect().top + scrollY - off));
    history.replaceState(null, '', url.hash);
    arrancar();
  });
  addEventListener('scroll', () => { if (!corriendo) actual = destino = scrollY; }, { passive: true });
  ['keydown', 'mousedown', 'touchstart'].forEach(ev => addEventListener(ev, e => {
    if (ev === 'mousedown' && e.target.closest && e.target.closest('a')) return;
    corriendo = false; destino = actual = scrollY;
  }, { passive: true }));
  addEventListener('resize', () => { destino = Math.min(destino, max()); }, { passive: true });
}

/* ---------- Acordeón de preguntas: uno abierto a la vez ----------
   La animación la hace CSS (grid-template-rows 0fr -> 1fr): suave y sin saltos. */
function accordion() {
  document.querySelectorAll('.faq').forEach(faq => {
    const items = [...faq.querySelectorAll('.faq-item')];
    items.forEach(it => it.querySelector('.faq-q').addEventListener('click', () => {
      const abrir = !it.classList.contains('is-open');
      items.forEach(x => { x.classList.remove('is-open'); x.querySelector('.faq-q').setAttribute('aria-expanded', 'false'); });
      if (abrir) { it.classList.add('is-open'); it.querySelector('.faq-q').setAttribute('aria-expanded', 'true'); }
    }));
  });
}

/* ---------- Título del hero palabra por palabra ---------- */
function splitWords() {
  document.querySelectorAll('.hero h1, .page-hero h1').forEach(h => {
    let i = 0;
    h.innerHTML = h.textContent.trim().split(/\s+/).map(w => `<span class="w"><span style="--i:${i++}">${w}</span></span>`).join(' ');
    h.classList.add('split-words');
  });
}

/* ---------- Botones magnéticos e inclinación 3D (solo mouse) ---------- */
function pointerFx() {
  if (!matchMedia('(pointer:fine)').matches || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  document.querySelectorAll('.btn:not(.btn--sm)').forEach(b => {
    b.classList.add('is-magnet');
    b.addEventListener('mousemove', e => {
      const r = b.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * .08, y = (e.clientY - r.top - r.height / 2) * .14;
      b.style.transform = `translate(${x}px, ${y - 3}px)`;
    });
    b.addEventListener('mouseleave', () => { b.style.transform = ''; });
  });
  document.querySelectorAll('.prog, .give, .value').forEach(c => {
    c.addEventListener('mousemove', e => {
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = `perspective(900px) rotateX(${-y * 3}deg) rotateY(${x * 3.5}deg) translateY(-5px)`;
    });
    c.addEventListener('mouseleave', () => { c.style.transform = ''; });
  });
}

document.documentElement.classList.remove('no-js');
splitWords();
loader();
renderHeader();
renderDrawer();
renderFloating();
renderFooter();
fillData();
scrollFx();
contactForm();
cursor();
smoothWheel();
accordion();
pointerFx();
