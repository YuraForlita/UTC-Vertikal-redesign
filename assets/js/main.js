(function () {
  'use strict';

  var LANG_KEY = 'utc-lang';
  var lang = 'ua';
  try { lang = localStorage.getItem(LANG_KEY) || 'ua'; } catch (e) {}

  /* ---------- Brands ---------- */
  var grid = document.getElementById('brand-grid');
  function renderBrands() {
    if (!grid || typeof BRANDS === 'undefined') return;
    grid.innerHTML = BRANDS.map(function (b) {
      return '<article class="brand">' +
        '<div class="brand__logo"><img src="assets/img/brands/' + b.id + '.jpg" alt="' + b.name + '" width="500" height="350" loading="lazy" decoding="async"></div>' +
        '<div class="brand__head"><h3 class="brand__name">' + b.name + '</h3><span class="brand__country">' + b.country[lang] + '</span></div>' +
        '<p class="brand__desc">' + b.desc[lang] + '</p>' +
        '</article>';
    }).join('');
  }

  /* ---------- i18n ---------- */
  var nodes = document.querySelectorAll('[data-i18n]');
  var original = {};
  nodes.forEach(function (n) { original[n.getAttribute('data-i18n')] = n.innerHTML; });

  function applyLang(next) {
    lang = next === 'en' ? 'en' : 'ua';
    document.documentElement.lang = lang === 'en' ? 'en' : 'uk';
    nodes.forEach(function (n) {
      var key = n.getAttribute('data-i18n');
      n.innerHTML = lang === 'en' && I18N_EN[key] ? I18N_EN[key] : original[key];
    });
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-lang') === lang);
    });
    renderBrands();
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  }

  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
  });

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector('.nav__toggle');
  var menu = document.getElementById('menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) { menu.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); }
    });
  }

  /* ---------- Contact form → mailto (поки немає бекенду) ---------- */
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var subject = 'Заявка на співпрацю — ' + (d.get('name') || '');
      var body = 'Ім’я / компанія: ' + d.get('name') + '\nКонтакт: ' + d.get('contact') + '\n\n' + (d.get('message') || '');
      window.location.href = 'mailto:office@utc-vertikal.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }

  applyLang(lang);
})();
