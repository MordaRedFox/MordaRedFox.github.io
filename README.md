<div align="center">

# Портфолио C++ 17/20 разработчика / Data Scientist

## Change language: [English](README.en.md)

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

</div>

---

## Обзор проекта

<div align="justify">

Мой сайт-портфолио: информация обо мне, образовании, навыках, достижениях, проектах, сертификатах и отдельная лента событий - таймлайн. Реализован на чистых HTML/CSS/JS без фреймворков и сборщиков, с акцентом на адаптивность, доступность и современный дизайн. Все внешние библиотеки и ассеты лежат в репозитории - сайт не обращается к CDN.

Посмотреть онлайн: https://mordaredfox.github.io/

---

## Технологии

<div align="center">

<table>
    <tr align="center">
        <th><strong>Компонент</strong></th>
        <th><strong>Описание</strong></th>
        <th><strong>Бейдж</strong></th>
    </tr>
    <tr align="center">
        <td><strong>HTML5</strong></td>
        <td align="left">Семантическая разметка (<code>main</code>, <code>article</code>, <code>figure</code>), ARIA-атрибуты, <code>&lt;picture&gt;</code>, Open Graph и Twitter Card</td>
        <td><img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5"></td>
    </tr>
    <tr align="center">
        <td><strong>CSS3</strong></td>
        <td align="left">Адаптив от 360px, Flexbox/Grid, CSS-переменные, градиенты, маски, <code>:focus-visible</code>, <code>prefers-reduced-motion</code></td>
        <td><img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" alt="CSS3"></td>
    </tr>
    <tr align="center">
        <td><strong>JavaScript</strong></td>
        <td align="left">Рендеринг всех секций из данных, Web Animations API, Pointer Events, делегирование событий, модальное окно</td>
        <td><img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript"></td>
    </tr>
    <tr align="center">
        <td><strong>AVIF</strong></td>
        <td align="left">Основной формат растровых изображений с PNG-fallback через <code>&lt;picture&gt;</code></td>
        <td><img src="https://img.shields.io/badge/AVIF-2B2D42?logo=avif&logoColor=white" alt="AVIF"></td>
    </tr>
    <tr align="center">
        <td><strong>pdf.js</strong></td>
        <td align="left">Превью первой страницы сертификатов прямо в карточке (вендорится локально)</td>
        <td><img src="https://img.shields.io/badge/pdf.js-FF0000?logo=adobeacrobatreader&logoColor=white" alt="pdf.js"></td>
    </tr>
    <tr align="center">
        <td><strong>GitHub Pages</strong></td>
        <td align="left">Хостинг статического сайта, без сборки и серверной логики</td>
        <td><img src="https://img.shields.io/badge/GitHub%20Pages-222222?logo=githubpages&logoColor=white" alt="GitHub Pages"></td>
    </tr>
</table>

</div>

---

## Структура проекта

```bash
portfolio/
├── css/
│   ├── achievements.css     # карточки достижений + эффект «Социальный кредит»
│   ├── binary.css           # двоичный фон и его адаптив
│   ├── certificates.css
│   ├── education.css
│   ├── main.css             # токены, сброс, hero, about, section-title, футер, скроллбар, a11y
│   ├── modal.css            # общее модальное окно изображений
│   ├── nav.css              # липкая навигация, бургер, мобильная панель, контакты
│   ├── projects.css         # таймлайн проектов с цветными полосами по языку
│   ├── skills.css
│   └── timeline.css         # страница таймлайна и фотокарусель
│
├── js/
│   ├── components/
│   │   ├── achievements.js
│   │   ├── certificates.js
│   │   ├── education.js
│   │   ├── image_modal.js   # единая модалка: аватар, дипломы, фото таймлайна
│   │   ├── projects.js
│   │   ├── skills.js
│   │   └── timeline.js
│   │
│   ├── data/
│   │   ├── achievements_data.js
│   │   ├── certificates_data.js
│   │   ├── education_data.js
│   │   ├── projects_data.js
│   │   ├── skills_data.js
│   │   └── timeline_data.js
│   │
│   ├── utils/
│   │   ├── binary.js        # бесконечный параллакс фона
│   │   ├── escape_html.js   # единая функция экранирования для всех компонентов
│   │   ├── nav.js           # активная секция, мобильное меню
│   │   └── update_year.js   # год в футере
│   │
│   └── vendor/pdfjs/
│       ├── pdf.min.js
│       └── pdf.worker.min.js
│
├── media/
│   ├── achievements/
│   ├── certificates/
│   ├── icons/
│   ├── main/
│   ├── sounds/
│   └── timeline/
│
├── index.html
├── LICENSE
├── README.en.md
├── README.md
└── timeline.html

```

---

## Архитектура

<div align="justify">

Сайт построен по схеме **данные → компонент → стили**. Контент полностью отделен от логики рендеринга: чтобы добавить проект или событие, достаточно отредактировать один файл в `js/data/`, не трогая разметку и компоненты.

Скрипты классические (не ES-модули), данные экспортируются через `window.*`. Благодаря этому сайт работает даже при открытии `index.html` через `file://` - без локального сервера и без CORS-ограничений, которые возникли бы при `fetch` + JSON.

</div>

<div align="center">

<table>
    <tr align="center">
        <th><strong>Слой</strong></th>
        <th><strong>Что делает</strong></th>
    </tr>
    <tr align="left">
        <td><code>js/data/</code></td>
        <td>«База данных» сайта: массивы и объекты с контентом, без логики</td>
    </tr>
    <tr align="left">
        <td><code>js/components/</code></td>
        <td>Рендеринг секций, обработчики, карусели, модальное окно</td>
    </tr>
    <tr align="left">
        <td><code>js/utils/</code></td>
        <td>Общие утилиты: экранирование, фон, навигация, год в футере</td>
    </tr>
    <tr align="left">
        <td><code>js/vendor/</code></td>
        <td>Сторонние библиотеки, скачанные в репозиторий</td>
    </tr>
</table>

</div>

---

## Изображения: AVIF + PNG

<div align="justify">

Все растровые изображения отдаются в **AVIF**, а PNG остается резервным вариантом для браузеров без поддержки AVIF. Выбор делает сам браузер через `<picture>` - JavaScript в проверке поддержки не участвует.

</div>

```html
<picture>
    <source type="image/avif" srcset="media/achievements/avif/it_marathon.avif">
    <img src="media/achievements/png/it_marathon.png" alt="…" loading="lazy" decoding="async">
</picture>
```

<div align="center">

<table>
    <tr align="center">
        <th><strong>Группа</strong></th>
        <th><strong>Основной</strong></th>
        <th><strong>Fallback</strong></th>
    </tr>
    <tr align="left">
        <td>Дипломы</td>
        <td><code>media/achievements/avif/&lt;имя&gt;.avif</code></td>
        <td><code>media/achievements/png/&lt;имя&gt;.png</code></td>
    </tr>
    <tr align="left">
        <td>Фото событий</td>
        <td><code>media/timeline/avif/&lt;событие&gt;/&lt;n&gt;.avif</code></td>
        <td><code>media/timeline/png/&lt;событие&gt;/&lt;n&gt;.png</code></td>
    </tr>
    <tr align="left">
        <td>Аватар</td>
        <td><code>media/main/avif/me.avif</code></td>
        <td><code>media/main/png/me.png</code></td>
    </tr>
</table>

</div>

**Правила соглашения:**

- Базовое имя и разрешение у пары **совпадают**, различается только каталог и расширение. Путь к AVIF выводится из пути к PNG автоматически.
- В данных указывается **только путь к PNG** - компонент сам подставляет AVIF-вариант.
- Регистр важен: GitHub Pages отдает файлы с Linux-сервера.
- Обертка `<picture>` получает `display: contents`, чтобы не становиться flex/grid-элементом и не ломать `aspect-ratio`, `height: 100%` и размеры модалки.
- Если AVIF не загрузился, модалка и таймлайн снимают `<source>` и повторяют запрос на PNG - браузер сам по себе на `img.src` не откатывается.

**Что не конвертируется:**

<div align="center">

<table>
    <tr align="center">
        <th><strong>Группа</strong></th>
        <th><strong>Причина</strong></th>
    </tr>
    <tr align="left">
        <td>Фавиконки, <code>apple-touch-icon</code>, иконки манифеста</td>
        <td>iOS и Windows требуют PNG/ICO</td>
    </tr>
    <tr align="left">
        <td>SVG-логотипы технологий и языков</td>
        <td>Вектор: легче растра и масштабируется без потерь</td>
    </tr>
    <tr align="left">
        <td>PDF сертификатов</td>
        <td>Рендерятся через pdf.js</td>
    </tr>
    <tr align="left">
        <td><code>og:image</code> / <code>twitter:image</code></td>
        <td>Кроулеры Telegram, VK, LinkedIn и X не рендерят AVIF - превью ссылки осталось бы пустым, поэтому там указан <code>png/me.png</code></td>
    </tr>
</table>

</div>

---

## Навигация и контакты

<div align="justify">

Фиксированный хедер с якорями по секциям. Активная секция подсвечивается при скролле, отступ под хедер считается через `scroll-padding-top` и `scroll-margin-top` - без ручных расчетов в JS. На экранах ≤768px меню сворачивается в бургер и закрывается по Escape, клику вне панели, потере фокуса и выбору пункта.

Контакты живут только в навигации: почта с полным адресом, Telegram и GitHub. На широких экранах у Telegram и GitHub есть подписи, на ≤1200px они превращаются в иконки с `title` и `aria-label`, а в мобильном меню снова получают подписи и полную ширину. В `timeline.html` те же контакты, а ссылки на разделы ведут на `index.html#…`.

Без JavaScript навигация остается статичной и раскрытой (`html:not(.has-js)`), а `<noscript>` показывает предупреждение и способы связи.

</div>

---

## Модальное окно

<div align="justify">

Один модуль `image_modal.js` обслуживает все изображения сайта: аватар, сканы дипломов и фотографии таймлайна. Триггер - любой элемент с `data-modal-src`; опциональный `data-modal-src-avif` задает AVIF-источник для полноразмерного просмотра, `data-modal-alt` - подпись под изображением.

</div>

- Закрытие по **Escape**, клику по фону и крестику
- **Блокировка скролла** body с компенсацией ширины скроллбара (`--scrollbar-comp`), чтобы контент не дергался
- **Focus-trap** внутри окна и возврат фокуса на элемент, который его открыл
- `role="dialog"`, `aria-modal`, подпись через `aria-labelledby`
- Спиннер на время загрузки и понятное сообщение при ошибке

---

## Таймлайн

<div align="justify">

Отдельная страница с лентой событий: конференции, хакатоны, чемпионаты, форумы и экскурсии. События сортируются по полю `timestamp` - новые сверху. У каждой карточки дата или диапазон дат, тег категории, локация, описание и одно фото либо карусель.

Карусель написана без библиотек: стрелки, точки-индикаторы, свайп на Pointer Events, переключение клавишами ←/→ и скрытый `aria-live`-счетчик «Фото N из M». Захват указателя берется только после реального горизонтального сдвига больше 8px - иначе браузер перенаправил бы `click` на контейнер, и фото не открывалось бы в модалке. Вертикальный жест отдается странице через `touch-action: pan-y`.

</div>

```js
// js/data/timeline_data.js
{
    id: "space-technologies-2026",
    title: "IV Международная конференция «Космические технологии»",
    date: "9 июня 2026",        // строка для показа: дата или диапазон
    timestamp: "2026-06-09",    // ключ сортировки, YYYY-MM-DD
    tag: "Конференция",
    location: "Москва, РТУ МИРЭА",
    description: "…",
    photos: [
        "media/timeline/png/space-technologies-2026/1.png",
        "media/timeline/png/space-technologies-2026/2.png"
    ]
}
```

<div align="justify">

Одна строка в `photos` - одиночное изображение, несколько - карусель. Достижения описываются похоже: `image`, `title`, `description`, `orientation` (`portrait` меняет пропорции кадра на 3:4), `likes`.

Счетчик лайков — локальный и живет в памяти сессии: бэкенда у статического сайта нет, общий для всех посетителей счетчик невозможен без внешнего сервиса.

</div>

---

## Типографика и адаптив

<div align="justify">

В проекте используется **единая типографическая шкала** для всех секций сайта. Это гарантирует, что шрифты, размеры и иерархия выглядят согласованно на всех брейкпоинтах, а не разрозненно между блоками.

</div>

### Уровни типографики

<div align="center">

<table>
    <tr align="center">
        <th><strong>Уровень</strong></th>
        <th><strong>Назначение</strong></th>
        <th><strong>Примеры селекторов</strong></th>
    </tr>
    <tr align="center">
        <td><strong>H1 - Hero</strong></td>
        <td align="left">Заголовок имени в hero-секции</td>
        <td align="left"><code>.hero-title</code></td>
    </tr>
    <tr align="center">
        <td><strong>H1 - Page</strong></td>
        <td align="left">Заголовок страницы таймлайна</td>
        <td align="left"><code>.timeline-page-title</code></td>
    </tr>
    <tr align="center">
        <td><strong>H2 - Section</strong></td>
        <td align="left">Заголовки секций главной страницы</td>
        <td align="left"><code>.section-title</code></td>
    </tr>
    <tr align="center">
        <td><strong>H2 - About</strong></td>
        <td align="left">Заголовок «Обо мне» (чуть меньше Section, чтобы не спорить)</td>
        <td align="left"><code>.about-info h2</code></td>
    </tr>
    <tr align="center">
        <td><strong>H3 - Card</strong></td>
        <td align="left">Названия карточек во всех секциях</td>
        <td align="left"><code>.skills-title</code>, <code>.education-main-info h3</code>, <code>.achievement-title</code>, <code>.certificate-category-title</code>, <code>.project-card h3</code></td>
    </tr>
    <tr align="center">
        <td><strong>H2 - Event</strong></td>
        <td align="left">Заголовок события на таймлайне (визуально - уровень Card)</td>
        <td align="left"><code>.timeline-card-title</code></td>
    </tr>
    <tr align="center">
        <td><strong>H4 - Subsection</strong></td>
        <td align="left">Подзаголовки внутри карточек</td>
        <td align="left"><code>.education-courses-title</code></td>
    </tr>
    <tr align="center">
        <td><strong>Body</strong></td>
        <td align="left">Основной текст описаний</td>
        <td align="left"><code>.about-info p</code>, <code>.project-description</code>, <code>.achievement-description</code>, <code>.certificate-description</code>, <code>.education-subtitle</code></td>
    </tr>
</table>

</div>

### Шкала по брейкпоинтам

<div align="center">

<table>
    <tr align="center">
        <th><strong>Элемент</strong></th>
        <th><strong>Base</strong></th>
        <th><strong>≤1200</strong></th>
        <th><strong>≤992</strong></th>
        <th><strong>≤768</strong></th>
        <th><strong>≤576</strong></th>
        <th><strong>≤480</strong></th>
        <th><strong>≤360</strong></th>
    </tr>
    <tr align="center">
        <td><strong>H1</strong> (hero-title)</td>
        <td><code>3rem</code></td>
        <td><code>2.7rem</code></td>
        <td><code>2.4rem</code></td>
        <td><code>2rem</code></td>
        <td><code>1.6rem</code></td>
        <td><code>1.4rem</code></td>
        <td><code>1.2rem</code></td>
    </tr>
    <tr align="center">
        <td><strong>H2 Section</strong> (section-title)</td>
        <td><code>2rem</code></td>
        <td><code>1.9rem</code></td>
        <td><code>1.8rem</code></td>
        <td><code>1.6rem</code></td>
        <td><code>1.45rem</code></td>
        <td><code>1.3rem</code></td>
        <td><code>1.15rem</code></td>
    </tr>
    <tr align="center">
        <td><strong>H2 About</strong> (about-info h2)</td>
        <td><code>1.75rem</code></td>
        <td><code>1.65rem</code></td>
        <td><code>1.55rem</code></td>
        <td><code>1.4rem</code></td>
        <td><code>1.3rem</code></td>
        <td><code>1.15rem</code></td>
        <td><code>1rem</code></td>
    </tr>
    <tr align="center">
        <td><strong>H3 Card</strong></td>
        <td><code>1.3rem</code></td>
        <td><code>1.25rem</code></td>
        <td><code>1.2rem</code></td>
        <td><code>1.15rem</code></td>
        <td><code>1.1rem</code></td>
        <td><code>1rem</code></td>
        <td><code>0.9rem</code></td>
    </tr>
    <tr align="center">
        <td><strong>H4 Subsection</strong> (courses title)</td>
        <td><code>1.1rem</code></td>
        <td><code>1.05rem</code></td>
        <td><code>1rem</code></td>
        <td><code>0.95rem</code></td>
        <td><code>0.9rem</code></td>
        <td><code>0.85rem</code></td>
        <td><code>0.8rem</code></td>
    </tr>
    <tr align="center">
        <td><strong>Body</strong> (описания)</td>
        <td><code>0.95rem</code></td>
        <td><code>0.9rem</code></td>
        <td><code>0.85rem</code></td>
        <td><code>0.82rem</code></td>
        <td><code>0.78rem</code></td>
        <td><code>0.74rem</code></td>
        <td><code>0.7rem</code></td>
    </tr>
</table>

</div>

### Страница таймлайна

<div align="center">

<table>
    <tr align="center">
        <th><strong>Элемент</strong></th>
        <th><strong>Base</strong></th>
        <th><strong>≤1200</strong></th>
        <th><strong>≤992</strong></th>
        <th><strong>≤768</strong></th>
        <th><strong>≤576</strong></th>
        <th><strong>≤480</strong></th>
        <th><strong>≤360</strong></th>
    </tr>
    <tr align="center">
        <td><code>.timeline-page-title</code></td>
        <td><code>2.4rem</code></td>
        <td><code>2.2rem</code></td>
        <td><code>2rem</code></td>
        <td><code>1.8rem</code></td>
        <td><code>1.6rem</code></td>
        <td><code>1.5rem</code></td>
        <td><code>1.3rem</code></td>
    </tr>
    <tr align="center">
        <td><code>.timeline-card-title</code></td>
        <td><code>1.3rem</code></td>
        <td><code>1.25rem</code></td>
        <td><code>1.2rem</code></td>
        <td><code>1.15rem</code></td>
        <td><code>1.1rem</code></td>
        <td><code>1rem</code></td>
        <td><code>0.95rem</code></td>
    </tr>
    <tr align="center">
        <td><code>.timeline-card-description</code></td>
        <td><code>0.95rem</code></td>
        <td><code>0.9rem</code></td>
        <td><code>0.88rem</code></td>
        <td><code>0.85rem</code></td>
        <td><code>0.8rem</code></td>
        <td><code>0.75rem</code></td>
        <td><code>0.7rem</code></td>
    </tr>
</table>

</div>

### Иерархия и соотношения

<div align="justify">

- **Section > Card** с запасом **28–54%** на всех брейкпоинтах.
- **About H2** - на **15% меньше Section**, чтобы не конкурировать с заголовками блоков.
- **H3 Card** одинакового размера в навыках, образовании, достижениях, проектах и заголовках категорий сертификатов.
- **Body** одинакового размера во всех описаниях главной страницы.
- Исключение: `.certificate-title` - заголовок карточки внутри аккордеона, вынесен в отдельную ступень `1.1rem → 0.88rem`, чтобы плотная сетка сертификатов не выглядела перегруженной.

</div>

### Декоративные элементы (не входят в шкалу)

<div align="center">

<table>
    <tr align="center">
        <th><strong>Элемент</strong></th>
        <th><strong>Размер</strong></th>
        <th><strong>Где</strong></th>
    </tr>
    <tr align="center">
        <td><code>.section-icon</code> (бейдж в заголовке)</td>
        <td align="left"><code>2.25rem → 1.4rem</code></td>
        <td align="left"><code>main.css</code></td>
    </tr>
    <tr align="center">
        <td><code>.skills-icon</code> (бейдж категории)</td>
        <td align="left"><code>2.5rem → 1.75rem</code></td>
        <td align="left"><code>skills.css</code></td>
    </tr>
    <tr align="center">
        <td><code>.skill-tag</code> (чип технологии)</td>
        <td align="left"><code>0.8rem → 0.62rem</code></td>
        <td align="left"><code>skills.css</code></td>
    </tr>
    <tr align="center">
        <td><code>.project-stack-tag</code> (чип стека)</td>
        <td align="left"><code>0.7rem → 0.5rem</code></td>
        <td align="left"><code>projects.css</code></td>
    </tr>
    <tr align="center">
        <td><code>.like-count</code> (счётчик лайков)</td>
        <td align="left"><code>0.75rem → 0.45rem</code></td>
        <td align="left"><code>achievements.css</code></td>
    </tr>
    <tr align="center">
        <td><code>.timeline-carousel-btn</code> (стрелки карусели)</td>
        <td align="left"><code>2.4rem → 1.6rem</code></td>
        <td align="left"><code>timeline.css</code></td>
    </tr>
</table>

</div>

### Брейкпоинты

<div align="justify">

Все секции и обе страницы синхронизированы по **6 брейкпоинтам**:

</div>

```bash
≤ 1200px  - планшеты (ландшафт)
≤ 992px   - планшеты (портрет)
≤ 768px   - большие телефоны / маленькие планшеты
≤ 576px   - телефоны (стандарт)
≤ 480px   - телефоны (узкие)
≤ 360px   - телефоны (очень узкие, минимум)
```

---

## Особенности

- **Две страницы** - основное портфолио и лента событий, связанные общей навигацией, стилями и модалкой
- **Адаптивность** - корректное отображение от 360px до широких десктопов, 6 синхронных брейкпоинтов
- **Модульность** - контент вынесен в `js/data/`, обновление не требует правки разметки и компонентов
- **Без зависимостей от CDN** - pdf.js, SVG-иконки, шрифты и звуки лежат в репозитории
- **Без сборки** - чистые HTML/CSS/JS, работает и по `file://`
- **AVIF с PNG-fallback** - быстрая загрузка изображений без потери совместимости
- **Единое модальное окно** - аватар, дипломы и фото событий с Escape, focus-trap и блокировкой скролла
- **Фотокарусель без библиотек** - свайп, стрелки, точки, клавиатура
- **Превью PDF** - первая страница сертификата рендерится при раскрытии категории
- **Доступность** - клавиатура, ARIA, видимый фокус, reduced-motion, noscript

---

## Контакты

Я открыт для конструктивной критики и предложений по улучшению кода. Если вы нашли ошибку или знаете, как сделать что-то лучше - пожалуйста, свяжитесь со мной!

[![Telegram](https://img.shields.io/badge/-MordaRedFox-0088cc?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/MordaRedFox)
&nbsp;
[![Email](https://img.shields.io/badge/-mordaredfox@gmail.com-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:mordaredfox@gmail.com)
