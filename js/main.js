/* ============================================================
   Marisquería La Perla del Golfo — JavaScript
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Menú hamburguesa (móvil) ---------- */
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      const open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    });

    // Cerrar el menú al hacer clic en un enlace (en móvil)
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Abrir menú');
      });
    });
  }

  /* ---------- Resaltado del enlace activo según scroll ---------- */
  const navLinks = Array.from(document.querySelectorAll('.navbar__link'));
  const sections = navLinks
    .map(function (l) { return document.querySelector(l.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (l) {
            l.classList.toggle('is-active', l.getAttribute('href') === '#' + entry.target.id);
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Filtro del menú ---------- */
  const chips = document.querySelectorAll('.chip');
  const dishes = document.querySelectorAll('.dish');
  const emptyMsg = document.getElementById('menuEmpty');

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('chip--active'); });
      chip.classList.add('chip--active');

      const filter = chip.dataset.filter;
      let visible = 0;
      dishes.forEach(function (dish) {
        const show = filter === 'all' || dish.dataset.category === filter;
        dish.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      if (emptyMsg) emptyMsg.hidden = visible !== 0;
    });
  });

  /* ---------- Lightbox de galería ---------- */
  const items = Array.from(document.querySelectorAll('.gallery__item'));
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbCaption = document.getElementById('lightboxCaption');
  const lbClose = document.getElementById('lightboxClose');
  const lbPrev = document.getElementById('lightboxPrev');
  const lbNext = document.getElementById('lightboxNext');
  let current = 0;

  function showImage(index) {
    current = (index + items.length) % items.length;
    const item = items[current];
    lbImg.src = item.dataset.src;
    lbImg.alt = item.dataset.caption || '';
    lbCaption.textContent = item.dataset.caption || '';
  }

  function openLightbox(index) {
    showImage(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (items[current]) items[current].focus();
  }

  items.forEach(function (item, i) {
    item.addEventListener('click', function () { openLightbox(i); });
  });

  if (lightbox) {
    lbClose.addEventListener('click', closeLightbox);
    lbPrev.addEventListener('click', function () { showImage(current - 1); });
    lbNext.addEventListener('click', function () { showImage(current + 1); });
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showImage(current - 1);
      else if (e.key === 'ArrowRight') showImage(current + 1);
    });
  }

  /* ---------- Validación del formulario de reservación ---------- */
  const form = document.getElementById('reservaForm');
  const status = document.getElementById('formStatus');

  function setError(input, message) {
    const errEl = form.querySelector('.field__error[data-for="' + input.id + '"]');
    if (errEl) errEl.textContent = message || '';
    input.classList.toggle('is-invalid', Boolean(message));
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      let valid = true;

      const nombre = form.nombre;
      const telefono = form.telefono;
      const fecha = form.fecha;
      const personas = form.personas;

      if (!nombre.value.trim()) { setError(nombre, 'Por favor escribe tu nombre.'); valid = false; }
      else setError(nombre, '');

      const telDigits = telefono.value.replace(/\D/g, '');
      if (telDigits.length < 10) { setError(telefono, 'Ingresa un teléfono de al menos 10 dígitos.'); valid = false; }
      else setError(telefono, '');

      if (!fecha.value) { setError(fecha, 'Elige una fecha.'); valid = false; }
      else setError(fecha, '');

      const n = parseInt(personas.value, 10);
      if (!n || n < 1) { setError(personas, 'Indica cuántas personas.'); valid = false; }
      else setError(personas, '');

      if (!valid) {
        status.textContent = 'Revisa los campos marcados.';
        status.classList.remove('is-ok');
        return;
      }

      // Sin backend: abrimos WhatsApp con los datos prellenados.
      // Para recibir las reservaciones por correo, ver el README (Formspree / Netlify Forms).
      const msg =
        '¡Hola! Quiero reservar una mesa.%0A' +
        'Nombre: ' + encodeURIComponent(nombre.value.trim()) + '%0A' +
        'Teléfono: ' + encodeURIComponent(telefono.value.trim()) + '%0A' +
        'Fecha: ' + encodeURIComponent(fecha.value) + '%0A' +
        'Personas: ' + encodeURIComponent(personas.value) +
        (form.notas.value.trim() ? '%0ANotas: ' + encodeURIComponent(form.notas.value.trim()) : '');

      status.textContent = '¡Gracias! Te llevamos a WhatsApp para confirmar tu reservación…';
      status.classList.add('is-ok');
      window.open('https://wa.me/528330000000?text=' + msg, '_blank', 'noopener');
      form.reset();
    });
  }

  /* ---------- Animaciones al hacer scroll ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { obs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Año del footer ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
