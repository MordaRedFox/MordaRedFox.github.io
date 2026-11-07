<div align="center">

# 💼 Портфолио C++ 17/20 разработчика / Data Scientist

## Change language: [English](README.en.md)

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

</div>

---

## 🌟 Обзор проекта

<div align="justify">

Мой сайт-портфолио, который содержит информацию обо мне, об образовании, о навыках, достижениях, проектах, моих сертификатах. Реализован с акцентом на адаптивность, современный дизайн и удобную навигацию.

Посмотреть онлайн: https://mordaredfox.github.io/

</div>

---

## 🛠 Технологии

<div align="center">

<table>
    <tr align="center">
        <th><strong>Компонент</strong></th>
        <th><strong>Описание</strong></th>
        <th><strong>Бейдж</strong></th>
    </tr>
    <tr align="center">
        <td><strong>HTML5</strong></td>
        <td align="left">Семантическая разметка, доступность</td>
        <td><img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5"></td>
    </tr>
    <tr align="center">
        <td><strong>CSS3</strong></td>
        <td align="left">Адаптивный дизайн (мобильные устройства от 360px), Flexbox/Grid, градиенты, анимации</td>
        <td><img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" alt="CSS3"></td>
    </tr>
    <tr align="center">
        <td><strong>JavaScript</strong></td>
        <td align="left">Динамическая загрузка проектов и достижений, модальное окно для изображений</td>
        <td><img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript"></td>
    </tr>
    <tr align="center">
        <td><strong>GitHub Pages</strong></td>
        <td align="left">Хостинг статического сайта</td>
        <td><img src="https://img.shields.io/badge/GitHub%20Pages-222222?logo=githubpages&logoColor=white" alt="GitHub Pages"></td>
    </tr>
</table>

</div>

---

## 📁 Структура проекта

```bash
portfolio/
├── css/
│   ├── achievements.css
│   ├── binary.css
│   ├── certificates.css
│   ├── education.css
│   ├── main.css
│   ├── project.css
│   └── skills.css
│
├── js/
│   ├── components/
│   │   ├── achievements.js
│   │   ├── avatar_modal.js
│   │   ├── certificates.js
│   │   ├── education.js
│   │   ├── projects.js
│   │   └── skills.js
│   │
│   ├── data/
│   │   ├── achievements_data.js
│   │   ├── certificates_data.js
│   │   ├── education_data.js
│   │   ├── projects_data.js
│   │   └── skills_data.js
│   │
│   ├── utils/
│   │   ├── binary.js
│   │   └── update_year.js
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
│   └── sounds/
│
├── index.html
├── LICENSE
├── README.en.md
└── README.md
```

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
        <td><strong>H2 - Section</strong></td>
        <td align="left">Заголовки секций страницы (Образование, Навыки, Достижения, Проекты, Сертификаты)</td>
        <td align="left"><code>.section-title</code></td>
    </tr>
    <tr align="center">
        <td><strong>H2 - About</strong></td>
        <td align="left">Заголовок "Обо мне" (чуть меньше Section, чтобы не спорить)</td>
        <td align="left"><code>.about-info h2</code></td>
    </tr>
    <tr align="center">
        <td><strong>H3 - Card</strong></td>
        <td align="left">Названия карточек во всех секциях</td>
        <td align="left"><code>.skills-title</code>, <code>.education-main-info h3</code>, <code>.achievement-title</code>, <code>.certificate-category-title</code>, <code>.project-card h3</code></td>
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
        <td><strong>H3 Card</strong> (все карточки)</td>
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

### Иерархия и соотношения

<div align="justify">

- **Section > Card** с запасом **28–54%** на всех брейкпоинтах.
- **About H2** - на **15% меньше Section**, чтобы не конкурировать с заголовками блоков.
- **Все H3 Card** одинакового размера во всех секциях (навыки, образование, достижения, сертификаты, проекты).
- **Все Body** одинакового размера во всех описаниях.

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
        <td align="left"><code>2.25rem → 1.4rem</code> (по брейкпоинтам)</td>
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
        <td><code>.like-count</code> (счетчик лайков)</td>
        <td align="left"><code>0.75rem → 0.45rem</code></td>
        <td align="left"><code>achievements.css</code></td>
    </tr>
</table>

</div>

### Брейкпоинты

<div align="justify">

Все секции синхронизированы по 7 брейкпоинтам:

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

## ✨ Особенности
- **Адаптивность** – корректное отображение на всех устройствах (от смартфонов до десктопов)
- **Модульность** – данные достижений, сертификатов, образования, проектов и навыков вынесены в отдельные JS-файлы для легкого обновления
- **Модальное окно** – просмотр скриншотов проектов и аватарки в полноразмерном режиме
- **Анимации** – плавное появление карточек, hover-эффекты, градиенты

---

## 📩 Контакты
Я открыт для конструктивной критики и предложений по улучшению кода. Если вы нашли ошибку или знаете, как сделать что-то лучше - пожалуйста, свяжитесь со мной!

[![Telegram](https://img.shields.io/badge/-MordaRedFox-0088cc?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/MordaRedFox)
&nbsp;
[![Email](https://img.shields.io/badge/-mordaredfox@gmail.com-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:mordaredfox@gmail.com)
