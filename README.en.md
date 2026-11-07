<div align="center">

# 💼 Portfolio of a C++ 17/20 Developer / Data Scientist

## Сменить язык: [Русский](README.md)

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

</div>

---

## 🌟 Project Overview

<div align="justify">

My portfolio website, which contains information about me, my education, skills, achievements, projects, and certifications. It is built with a focus on responsiveness, modern design, and intuitive navigation.

Live preview: https://mordaredfox.github.io/

</div>

---

## 🛠 Technologies

<div align="center">

<table>
    <tr align="center">
        <th><strong>Component</strong></th>
        <th><strong>Description</strong></th>
        <th><strong>Badge</strong></th>
    </tr>
    <tr align="center">
        <td><strong>HTML5</strong></td>
        <td align="left">Semantic markup, accessibility</td>
        <td><img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5"></td>
    </tr>
    <tr align="center">
        <td><strong>CSS3</strong></td>
        <td align="left">Responsive design (mobile from 360px), Flexbox/Grid, gradients, animations</td>
        <td><img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" alt="CSS3"></td>
    </tr>
    <tr align="center">
        <td><strong>JavaScript</strong></td>
        <td align="left">Dynamic loading of projects and achievements, modal window for images</td>
        <td><img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript"></td>
    </tr>
    <tr align="center">
        <td><strong>GitHub Pages</strong></td>
        <td align="left">Static site hosting</td>
        <td><img src="https://img.shields.io/badge/GitHub%20Pages-222222?logo=githubpages&logoColor=white" alt="GitHub Pages"></td>
    </tr>
</table>

</div>

---

## 📁 Project Structure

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

## Typography & Responsive Design

<div align="justify">

The project uses a **unified typographic scale** for all sections of the site. This ensures that fonts, sizes, and hierarchy look consistent across all breakpoints rather than fragmented between blocks.

</div>

### Typography levels

<div align="center">

<table>
    <tr align="center">
        <th><strong>Level</strong></th>
        <th><strong>Purpose</strong></th>
        <th><strong>Example selectors</strong></th>
    </tr>
    <tr align="center">
        <td><strong>H1 - Hero</strong></td>
        <td align="left">Name heading in the hero section</td>
        <td align="left"><code>.hero-title</code></td>
    </tr>
    <tr align="center">
        <td><strong>H2 - Section</strong></td>
        <td align="left">Page section headings (Education, Skills, Achievements, Projects, Certificates)</td>
        <td align="left"><code>.section-title</code></td>
    </tr>
    <tr align="center">
        <td><strong>H2 - About</strong></td>
        <td align="left">"About me" heading (slightly smaller than Section so it doesn't compete)</td>
        <td align="left"><code>.about-info h2</code></td>
    </tr>
    <tr align="center">
        <td><strong>H3 - Card</strong></td>
        <td align="left">Card titles across all sections</td>
        <td align="left"><code>.skills-title</code>, <code>.education-main-info h3</code>, <code>.achievement-title</code>, <code>.certificate-category-title</code>, <code>.project-card h3</code></td>
    </tr>
    <tr align="center">
        <td><strong>H4 - Subsection</strong></td>
        <td align="left">Sub-headings inside cards</td>
        <td align="left"><code>.education-courses-title</code></td>
    </tr>
    <tr align="center">
        <td><strong>Body</strong></td>
        <td align="left">Main description text</td>
        <td align="left"><code>.about-info p</code>, <code>.project-description</code>, <code>.achievement-description</code>, <code>.certificate-description</code>, <code>.education-subtitle</code></td>
    </tr>
</table>

</div>

### Scale by breakpoint

<div align="center">

<table>
    <tr align="center">
        <th><strong>Element</strong></th>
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
        <td><strong>H3 Card</strong> (all cards)</td>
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
        <td><strong>Body</strong> (descriptions)</td>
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

### Hierarchy and ratios

<div align="justify">

- **Section > Card** with a **28–54%** margin at all breakpoints.
- **About H2** is **15% smaller than Section** so it doesn't compete with block headings.
- **All H3 Card** titles are the same size across all sections (skills, education, achievements, certificates, projects).
- **All Body** text is the same size across all descriptions.

</div>

### Decorative elements (not part of the scale)

<div align="center">

<table>
    <tr align="center">
        <th><strong>Element</strong></th>
        <th><strong>Size</strong></th>
        <th><strong>Where</strong></th>
    </tr>
    <tr align="center">
        <td><code>.section-icon</code> (badge in the heading)</td>
        <td align="left"><code>2.25rem → 1.4rem</code> (across breakpoints)</td>
        <td align="left"><code>main.css</code></td>
    </tr>
    <tr align="center">
        <td><code>.skills-icon</code> (category badge)</td>
        <td align="left"><code>2.5rem → 1.75rem</code></td>
        <td align="left"><code>skills.css</code></td>
    </tr>
    <tr align="center">
        <td><code>.skill-tag</code> (technology chip)</td>
        <td align="left"><code>0.8rem → 0.62rem</code></td>
        <td align="left"><code>skills.css</code></td>
    </tr>
    <tr align="center">
        <td><code>.project-stack-tag</code> (stack chip)</td>
        <td align="left"><code>0.7rem → 0.5rem</code></td>
        <td align="left"><code>projects.css</code></td>
    </tr>
    <tr align="center">
        <td><code>.like-count</code> (like counter)</td>
        <td align="left"><code>0.75rem → 0.45rem</code></td>
        <td align="left"><code>achievements.css</code></td>
    </tr>
</table>

</div>

### Breakpoints

<div align="justify">

All sections are synchronized across 7 breakpoints:

</div>

```bash
≤ 1200px  - tablets (landscape)
≤ 992px   - tablets (portrait)
≤ 768px   - large phones / small tablets
≤ 576px   - phones (standard)
≤ 480px   - phones (narrow)
≤ 360px   - phones (very narrow, minimum)
```

---

## ✨ Features
- **Responsiveness** – correct display across all devices (from smartphones to desktops)
- **Modularity** – data regarding achievements, certificates, education, projects, and skills is stored in separate JS files for easy updates
- **Modal window** – allows viewing project screenshots and the avatar in full size
- **Animations** – smooth appearance of cards, hover effects, and gradients

---

## 📩 Contacts
I'm open to constructive criticism and suggestions for code improvement. If you found an error or know how to do something better - please contact me!

[![Telegram](https://img.shields.io/badge/-MordaRedFox-0088cc?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/MordaRedFox)
&nbsp;
[![Email](https://img.shields.io/badge/-mordaredfox@gmail.com-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:mordaredfox@gmail.com)
