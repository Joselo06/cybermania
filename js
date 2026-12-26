/* ============================================================
   CYBERMANIA · JavaScript del sitio estático
   ============================================================ */

(function () {
  'use strict';

  /* ==========================================================
     EDITA AQUÍ TUS DATOS DE CONTACTO REALES
     Deja vacío lo que no quieras mostrar: se oculta solo.
     ========================================================== */
  var CONFIG = {
    whatsapp: '',   // Solo números con código de país. Ejemplo: '50255555555'
    telefono: '',   // Ejemplo: '+502 5555 5555'
    correo: '',     // Ejemplo: 'ventas@tu-dominio.com'
    direccion: '',  // Ejemplo: 'Zona 1, Ciudad de Guatemala'
    horario: '',    // Ejemplo: 'Lunes a sábado de 9:00 a 18:00'
    facebook: '',   // Enlace completo a tu página de Facebook
    instagram: ''   // Enlace completo a tu perfil de Instagram
  };

  /* ---------- Utilidades ---------- */
  function esc(text) {
    return String(text == null ? '' : text)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function waLink(message) {
    var digits = String(CONFIG.whatsapp || '').replace(/\D/g, '');
    var text = encodeURIComponent(message || 'Hola CYBERMANIA, quiero más información.');
    return digits ? 'https://wa.me/' + digits + '?text=' + text : 'https://wa.me/?text=' + text;
  }

  var ICONS = {
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>'
  };

  var ICON_MENU = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>';
  var ICON_CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

  /* ---------- Menú móvil ---------- */
  function initMenu() {
    var toggle = document.getElementById('menuToggle');
    var nav = document.getElementById('nav');
    if (!toggle || !nav) return;

    function close() {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.innerHTML = ICON_MENU;
    }

    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.innerHTML = open ? ICON_CLOSE : ICON_MENU;
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', close);
    });
  }

  /* ---------- Sombra del encabezado al desplazar ---------- */
  function initHeader() {
    var header = document.getElementById('siteHeader');
    if (!header) return;
    function onScroll() {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Animación de entrada ---------- */
  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Filtro de productos ---------- */
  function applyFilter(value) {
    var cards = document.querySelectorAll('.product-card');
    cards.forEach(function (card) {
      var category = card.getAttribute('data-category');
      var isOffer = card.getAttribute('data-offer') === '1';
      var show = value === 'all' || (value === 'ofertas' ? isOffer : category === value);
      card.hidden = !show;
    });

    document.querySelectorAll('.filter').forEach(function (btn) {
      var active = btn.getAttribute('data-filter') === value;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  function initFilters() {
    document.querySelectorAll('.filter').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.getAttribute('data-filter'));
      });
    });

    document.querySelectorAll('[data-filter-jump]').forEach(function (link) {
      link.addEventListener('click', function () {
        applyFilter(link.getAttribute('data-filter-jump'));
      });
    });
  }

  /* ---------- Botón "Consultar" de cada producto ---------- */
  function initConsult() {
    document.querySelectorAll('.consult').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var name = btn.getAttribute('data-product') || '';
        if (CONFIG.whatsapp) {
          window.open(waLink('Hola CYBERMANIA, quiero consultar por: ' + name), '_blank', 'noopener');
        } else {
          var target = document.getElementById('contacto');
          if (target) target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  /* ---------- Contacto y pie de página desde CONFIG ---------- */
  function initContact() {
    var channels = document.getElementById('contactChannels');
    var cta = document.getElementById('waCta');
    var note = document.getElementById('contactNote');

    if (channels) {
      var items = [];
      if (CONFIG.telefono) {
        items.push('<a href="tel:' + esc(CONFIG.telefono.replace(/[^+\d]/g, '')) + '">' + ICONS.phone + '<span>' + esc(CONFIG.telefono) + '</span></a>');
      }
      if (CONFIG.whatsapp) {
        items.push('<a href="' + waLink('Hola CYBERMANIA, quiero más información.') + '" target="_blank" rel="noopener">' + ICONS.whatsapp + '<span>WhatsApp ' + esc(CONFIG.whatsapp) + '</span></a>');
      }
      if (CONFIG.correo) {
        items.push('<a href="mailto:' + esc(CONFIG.correo) + '">' + ICONS.mail + '<span>' + esc(CONFIG.correo) + '</span></a>');
      }
      if (CONFIG.direccion) {
        items.push('<span>' + ICONS.pin + '<span>' + esc(CONFIG.direccion) + '</span></span>');
      }
      if (CONFIG.horario) {
        items.push('<span>' + ICONS.clock + '<span>' + esc(CONFIG.horario) + '</span></span>');
      }
      channels.innerHTML = items.join('');
    }

    if (cta) {
      if (CONFIG.whatsapp) {
        cta.href = waLink('Hola CYBERMANIA, quiero hablar con un asesor.');
        cta.target = '_blank';
        cta.rel = 'noopener';
        cta.hidden = false;
      } else {
        cta.hidden = true;
      }
    }

    if (note) {
      var hasAny = Boolean(CONFIG.telefono || CONFIG.whatsapp || CONFIG.correo || CONFIG.direccion);
      note.hidden = hasAny;
    }

    var footerContact = document.getElementById('footerContact');
    if (footerContact) {
      var rows = [];
      if (CONFIG.telefono) rows.push('<a href="tel:' + esc(CONFIG.telefono.replace(/[^+\d]/g, '')) + '">' + esc(CONFIG.telefono) + '</a>');
      if (CONFIG.whatsapp) rows.push('<a href="' + waLink('Hola CYBERMANIA, quiero información.') + '" target="_blank" rel="noopener">WhatsApp ' + esc(CONFIG.whatsapp) + '</a>');
      if (CONFIG.correo) rows.push('<a href="mailto:' + esc(CONFIG.correo) + '">' + esc(CONFIG.correo) + '</a>');
      if (CONFIG.direccion) rows.push('<span>' + esc(CONFIG.direccion) + '</span>');
      if (CONFIG.horario) rows.push('<span>' + esc(CONFIG.horario) + '</span>');
      footerContact.innerHTML = rows.join('');
    }

    var footerWa = document.getElementById('footerWa');
    if (footerWa) {
      if (CONFIG.whatsapp) {
        footerWa.href = waLink('Hola CYBERMANIA, necesito atención personalizada.');
        footerWa.target = '_blank';
        footerWa.rel = 'noopener';
        footerWa.hidden = false;
      } else {
        footerWa.hidden = true;
      }
    }

    var socials = document.getElementById('footerSocials');
    if (socials) {
      var links = [];
      if (CONFIG.facebook) links.push('<a href="' + esc(CONFIG.facebook) + '" target="_blank" rel="noopener">Facebook</a>');
      if (CONFIG.instagram) links.push('<a href="' + esc(CONFIG.instagram) + '" target="_blank" rel="noopener">Instagram</a>');
      socials.innerHTML = links.join('');
    }
  }

  /* ---------- Año en el pie de página ---------- */
  function initYear() {
    var year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  /* ---------- Inicio ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    initMenu();
    initHeader();
    initReveal();
    initFilters();
    initConsult();
    initContact();
    initYear();
  });
})();
