(function () {
  'use strict';

  /* Mobile menu */
  var toggle = document.querySelector('.nav__toggle');
  var menu = document.getElementById('menu');
  if (toggle && menu) {
    var close = function () {
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    };
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) { close(); toggle.focus(); }
    });
  }

  /* Contact form → mailto (поки немає обробника на сервері) */
  var form = document.getElementById('contact-form');
  if (form) {
    var en = document.documentElement.lang === 'en';
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var name = String(d.get('name') || '').trim();
      var contact = String(d.get('contact') || '').trim();
      var message = String(d.get('message') || '').trim();
      var subject = (en ? 'Partnership request — ' : 'Заявка на співпрацю — ') + name;
      var body = (en ? 'Name / company: ' : 'Ім’я / компанія: ') + name + '\n' +
                 (en ? 'Contact: ' : 'Контакт: ') + contact + '\n\n' + message;
      window.location.href = 'mailto:' + form.getAttribute('data-to') +
        '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }
})();
