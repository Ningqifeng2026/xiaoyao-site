# xiaoyao.su

Личный сайт Макса — многостраничный статический сайт на GitHub Pages.
Оформление: бумажный фон (`#f5f1e4`) + синие акценты (`#1b3b5f`, `#2e5c8a`, `#a9c6dc`).
Языки: 中文 / Русский / English (переключатель в шапке, `localStorage` ключ `xy-lang`).

## Структура

Навигация в шапке (6 пунктов, в этом порядке):
`index.html` (главная) → `academic.html` → `tech.html` → `experience.html` → `notes.html` → `about.html`.
У активной страницы в `<nav class="nav">` стоит `aria-current="page"`.

- `index.html` — главная: «逍遥», три раздела-карточки (学术 / 技术 / 经历)
- `academic.html` — 学术: направления (政治哲学 · 法哲学 · 伦理学 · 社会学 · 系统论哲学 · 法律的形式化), философская практика (SSPC и др.), проекты (LEAN-CHINA-LAW, lean4terms), публикации
- `tech.html` — 技术: проекты (拾遗补阙, LEAN-CHINA-LAW, lean4terms, Yasno, oldrus, AnnaSeed), стек, инструменты и навыки, радиолюбительство (BI2TW)
- `experience.html` — 经历: образование, работа и стажировки, организации и мероприятия, сертификаты
- `notes.html` — 笔记: заметки (пока пусто)
- `about.html` — 关于: «逍遥的个人说明书» — кратко, факты, теги, философия, увлечения, как со мной общаться, контакты
- `style.css` — общие стили, бумажная сетка, адаптив (брейкпоинты 860 / 820 / 520 px). Шрифты: китайский — `XY Song` (子集化 Noto Serif SC / 思源宋体 woff2 в `fonts/`, SIL OFL 1.1), латиница — системные (Palatino Linotype / Iowan Old Style…), моно — Cascadia Code / Consolas
- `fonts/` — `noto-serif-sc-400.woff2`, `noto-serif-sc-700.woff2` (подмножество под символы сайта), `OFL.txt` (лицензия). Если добавили новые иероглифы, пересобрать subset (fontTools `pyftsubset --text-file=… --flavor=woff2`)
- `main.js` — переключатель языка 中 / Ру / En (работает на всех страницах)
- `favicon.svg` — синяя печать «逍»
- `CNAME` — `xiaoyao.su`

## Как добавить страницу

1. Скопировать любую страницу, заменить `<title>`, `h1` и содержимое.
2. В `<nav class="nav">` на **всех** страницах добавить ссылку; на новой странице поставить `aria-current="page"`.
3. Если пункт — новая рубрика, добавить карточку `<a class="cat">` в `index.html` (`.cats` — сетка из 3 колонок, на ≤860 px — 1 колонка).
4. Ссылка в шапке идёт на `index.html`; логотип пока — текстовый знак `xiaoyao.su` (`.wordmark`), его можно заменить на картинку.

## Деплой

Push в `main` → GitHub Pages автоматически публикует корень репозитория.
GitHub Pages кэширует ассеты на 10 минут (`Cache-Control: max-age=600`), поэтому после правки `style.css` нужно поднять `?v=…` в `<link rel="stylesheet">` на всех страницах — иначе браузеры увидят старый CSS.

DNS (Beget): A `@` → 185.199.108–111.153; AAAA `@` → 2606:50c0:8000–8003::153; CNAME `www` → `ningqifeng2026.github.io`.
