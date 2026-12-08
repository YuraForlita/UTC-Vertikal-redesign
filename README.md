# UTC VERTIKAL — новий сайт (робоча версія)

Редизайн корпоративного сайту [utc-vertikal.com](https://utc-vertikal.com/).
Тут ведемо розробку; коли дійдемо до фінальної версії — переносимо код у репозиторій
[`UTC-Vertikal`](https://github.com/YuraForlita/UTC-Vertikal), до якого прив'язаний домен.

## Стек

Чистий статичний HTML / CSS / JS — без фреймворків і збірки.
Легкий: без blur, тіней, відео й важкої анімації. Lighthouse — 100 у всіх категоріях.

```
index.html, privacy.html          — українська версія (основна)
en/index.html, en/privacy.html    — англійська версія
assets/css/style.css              — усі стилі, кольори — у :root
assets/js/main.js                 — мобільне меню і форма (більше JS немає)
assets/img/brands/*.webp          — логотипи брендів (прозорий фон)
assets/img/og-image.png           — прев'ю посилання для месенджерів і соцмереж
sitemap.xml, robots.txt, favicon.svg
```

## Як переглянути

```
python3 -m http.server 8000
```

і відкрити http://localhost:8000.

## Як редагувати

- **Тексти** — прямо в HTML. Українська та англійська — окремі файли: правку в одному повторіть в іншому.
- **Новий бренд** — скопіюйте блок `<article class="brand">` у `index.html` і `en/index.html`,
  логотип покладіть у `assets/img/brands/<назва>.webp` (прозорий фон, ширина до 360 px).
- **Колір акценту** — `--accent` у `assets/css/style.css`.
- **Кнопка B2B** — у хедері всіх 4 сторінок є коментар: замінити `<span class="nav__b2b is-soon">`
  на `<a class="nav__b2b" href="https://…">` і прибрати «скоро».

## Безпека

- Content-Security-Policy (meta): скрипти лише з власного домену, стилі — власні + Google Fonts.
  Якщо додаєте аналітику, карту чи інший сторонній сервіс — домен треба дописати в CSP усіх сторінок.
- Жодних inline-скриптів і inline-стилів; контент не вставляється через `innerHTML`.
- Сайт не ставить cookies.

## Автоперевірки (GitHub Actions)

На кожен push у `main` і на pull request: валідація HTML (`html-validate`), CSS (`stylelint`),
внутрішні посилання та якорі (`lychee`), Lighthouse (доступність, SEO, best practices ≥ 90).
Конфіги: `.htmlvalidate.json`, `.stylelintrc.json`, `lighthouserc.json`.

## Перед перенесенням у бойовий репозиторій

- [ ] Погодити тексти й цифри з керівництвом; вичитати англійську
- [ ] Політика конфіденційності: проставити дату редакції, за потреби — показати юристу
- [ ] Старі `about.html`, `brands.html`, `contacts.html` — замінити на сторінки-редіректи на якорі
- [ ] **Не видаляти `CNAME`** у бойовому репозиторії — від нього залежить домен
