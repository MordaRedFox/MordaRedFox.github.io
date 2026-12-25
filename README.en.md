<div align="center">

# C++ 17/20 Developer / Data Scientist Portfolio

## Сменить язык: [Русский](README.md)

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

</div>

---

## Project Overview

<div align="justify">

My portfolio website: information about me, my education, skills, achievements, projects, and certificates, plus a separate event feed - the timeline. Built with pure HTML/CSS/JS, without frameworks or bundlers, with an emphasis on responsiveness, accessibility, and modern design. All external libraries and assets are kept in the repository - the site makes no requests to CDNs.

View online: https://mordaredfox.github.io/

---

## Technologies

<div align="center">

<table>
    <tr align="center">
        <th><strong>Component</strong></th>
        <th><strong>Description</strong></th>
        <th><strong>Badge</strong></th>
    </tr>
    <tr align="center">
        <td><strong>HTML5</strong></td>
        <td align="left">Semantic markup (<code>main</code>, <code>article</code>, <code>figure</code>), ARIA attributes, <code>&lt;picture&gt;</code>, Open Graph and Twitter Card</td>
        <td><img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5"></td>
    </tr>
    <tr align="center">
        <td><strong>CSS3</strong></td>
        <td align="left">Responsive from 360px, Flexbox/Grid, CSS variables, gradients, masks, <code>:focus-visible</code>, <code>prefers-reduced-motion</code></td>
        <td><img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" alt="CSS3"></td>
    </tr>
    <tr align="center">
        <td><strong>JavaScript</strong></td>
        <td align="left">Data-driven rendering of all sections, Web Animations API, Pointer Events, event delegation, modal window</td>
        <td><img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript"></td>
    </tr>
    <tr align="center">
        <td><strong>AVIF</strong></td>
        <td align="left">Primary raster image format with a PNG fallback via <code>&lt;picture&gt;</code></td>
        <td><img src="https://img.shields.io/badge/AVIF-2B2D42?logo=avif&logoColor=white" alt="AVIF"></td>
    </tr>
    <tr align="center">
        <td><strong>pdf.js</strong></td>
        <td align="left">First-page preview of certificates right inside the card (vendored locally)</td>
        <td><img src="https://img.shields.io/badge/pdf.js-FF0000?logo=adobeacrobatreader&logoColor=white" alt="pdf.js"></td>
    </tr>
    <tr align="center">
        <td><strong>GitHub Pages</strong></td>
        <td align="left">Static site hosting, no build step and no server-side logic</td>
        <td><img src="https://img.shields.io/badge/GitHub%20Pages-222222?logo=githubpages&logoColor=white" alt="GitHub Pages"></td>
    </tr>
</table>

</div>

---

## Project Structure

```bash
portfolio/
├── css/
│   ├── achievements.css     # achievement cards + the "Social Credit" effect
│   ├── binary.css           # binary background and its responsive styles
│   ├── certificates.css
│   ├── education.css
│   ├── main.css             # tokens, reset, hero, about, section-title, footer, scrollbar, a11y
│   ├── modal.css            # shared image modal
│   ├── nav.css              # sticky navigation, burger menu, mobile panel, contacts
│   ├── projects.css         # project timeline with per-language color stripes
│   ├── skills.css
│   └── timeline.css         # timeline page and photo carousel
│
├── js/
│   ├── components/
│   │   ├── achievements.js
│   │   ├── certificates.js
│   │   ├── education.js
│   │   ├── image_modal.js   # single modal: avatar, diplomas, timeline photos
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
│   │   ├── binary.js        # infinite background parallax
│   │   ├── escape_html.js   # single escaping function for all components
│   │   ├── nav.js           # active section, mobile menu
│   │   └── update_year.js   # footer year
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

## Architecture

<div align="justify">

The site is built around a **data → component → styles** flow. Content is completely separated from rendering logic: to add a project or an event, it is enough to edit a single file in `js/data/` without touching the markup or the components.

The scripts are classic ones (not ES modules); data is exported via `window.*`. As a result, the site works even when `index.html` is opened via `file://` - no local server and none of the CORS restrictions that would arise with `fetch` + JSON.

</div>

<div align="center">

<table>
    <tr align="center">
        <th><strong>Layer</strong></th>
        <th><strong>What it does</strong></th>
    </tr>
    <tr align="left">
        <td><code>js/data/</code></td>
        <td>The site's "database": arrays and objects with content, no logic</td>
    </tr>
    <tr align="left">
        <td><code>js/components/</code></td>
        <td>Section rendering, event handlers, carousels, modal window</td>
    </tr>
    <tr align="left">
        <td><code>js/utils/</code></td>
        <td>Shared utilities: escaping, background, navigation, footer year</td>
    </tr>
    <tr align="left">
        <td><code>js/vendor/</code></td>
        <td>Third-party libraries downloaded into the repository</td>
    </tr>
</table>

</div>

---

## Images: AVIF + PNG

<div align="justify">

All raster images are served as **AVIF**, while PNG remains the fallback for browsers without AVIF support. The choice is made by the browser itself via `<picture>` - JavaScript takes no part in support detection.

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
        <th><strong>Group</strong></th>
        <th><strong>Primary</strong></th>
        <th><strong>Fallback</strong></th>
    </tr>
    <tr align="left">
        <td>Diplomas</td>
        <td><code>media/achievements/avif/&lt;name&gt;.avif</code></td>
        <td><code>media/achievements/png/&lt;name&gt;.png</code></td>
    </tr>
    <tr align="left">
        <td>Event photos</td>
        <td><code>media/timeline/avif/&lt;event&gt;/&lt;n&gt;.avif</code></td>
        <td><code>media/timeline/png/&lt;event&gt;/&lt;n&gt;.png</code></td>
    </tr>
    <tr align="left">
        <td>Avatar</td>
        <td><code>media/main/avif/me.avif</code></td>
        <td><code>media/main/png/me.png</code></td>
    </tr>
</table>

</div>

**Convention rules:**

- The base name and resolution of a pair **match**; only the directory and extension differ. The AVIF path is derived from the PNG path automatically.
- The data specifies **only the PNG path** - the component swaps in the AVIF variant on its own.
- Case matters: GitHub Pages serves files from a Linux server.
- The `<picture>` wrapper gets `display: contents` so it does not become a flex/grid item and does not break `aspect-ratio`, `height: 100%`, or the modal's dimensions.
- If the AVIF fails to load, the modal and the timeline remove the `<source>` and retry with the PNG - the browser does not fall back to `img.src` on its own.

**What is not converted:**

<div align="center">

<table>
    <tr align="center">
        <th><strong>Group</strong></th>
        <th><strong>Reason</strong></th>
    </tr>
    <tr align="left">
        <td>Favicons, <code>apple-touch-icon</code>, manifest icons</td>
        <td>iOS and Windows require PNG/ICO</td>
    </tr>
    <tr align="left">
        <td>SVG logos of technologies and languages</td>
        <td>Vector: lighter than raster and scales losslessly</td>
    </tr>
    <tr align="left">
        <td>Certificate PDFs</td>
        <td>Rendered via pdf.js</td>
    </tr>
    <tr align="left">
        <td><code>og:image</code> / <code>twitter:image</code></td>
        <td>Telegram, VK, LinkedIn, and X crawlers do not render AVIF - the link preview would stay empty, so <code>png/me.png</code> is specified there</td>
    </tr>
</table>

</div>

---

## Navigation and Contacts

<div align="justify">

A fixed header with anchor links to the sections. The active section is highlighted on scroll; the offset under the header is handled by `scroll-padding-top` and `scroll-margin-top` - no manual calculations in JS. On screens ≤768px the menu collapses into a burger and closes on Escape, a click outside the panel, focus loss, or selecting an item.

Contacts live only in the navigation: email with the full address, Telegram, and GitHub. On wide screens Telegram and GitHub have labels; at ≤1200px they turn into icons with `title` and `aria-label`, and in the mobile menu they regain their labels and full width. `timeline.html` has the same contacts, while its section links point to `index.html#…`.

Without JavaScript the navigation remains static and expanded (`html:not(.has-js)`), and `<noscript>` shows a warning and the ways to get in touch.

</div>

---

## Modal Window

<div align="justify">

A single module, `image_modal.js`, serves all images on the site: the avatar, diploma scans, and timeline photos. The trigger is any element with `data-modal-src`; the optional `data-modal-src-avif` sets the AVIF source for full-size viewing, and `data-modal-alt` sets the caption under the image.

</div>

- Closes on **Escape**, a click on the backdrop, or the close button
- **Body scroll locking** with scrollbar width compensation (`--scrollbar-comp`) so the content does not shift
- **Focus-trap** inside the window and focus return to the element that opened it
- `role="dialog"`, `aria-modal`, labeling via `aria-labelledby`
- A spinner during loading and a clear message on error

---

## Timeline

<div align="justify">

A separate page with an event feed: conferences, hackathons, championships, forums, and excursions. Events are sorted by the `timestamp` field - newest first. Each card has a date or a date range, a category tag, a location, a description, and either a single photo or a carousel.

The carousel is written without libraries: arrows, dot indicators, swipe via Pointer Events, ←/→ keyboard navigation, and a hidden `aria-live` counter "Photo N of M". Pointer capture is taken only after an actual horizontal movement greater than 8px - otherwise the browser would retarget the `click` to the container and the photo would not open in the modal. The vertical gesture is handed off to the page via `touch-action: pan-y`.

</div>

```js
// js/data/timeline_data.js
{
    id: "space-technologies-2026",
    title: "IV Международная конференция «Космические технологии»",
    date: "9 июня 2026",        // display string: date or range
    timestamp: "2026-06-09",    // sort key, YYYY-MM-DD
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

One entry in `photos` means a single image; several mean a carousel. Achievements are described in a similar way: `image`, `title`, `description`, `orientation` (`portrait` changes the frame ratio to 3:4), `likes`.

The like counter is local and lives in session memory: a static site has no backend, so a counter shared across all visitors is impossible without an external service.

</div>

---

## Typography and Responsiveness

<div align="justify">

The project uses a **unified typographic scale** across all sections of the site. This guarantees that fonts, sizes, and hierarchy look consistent at every breakpoint instead of drifting apart between blocks.

</div>

### Typography Levels

<div align="center">

<table>
    <tr align="center">
        <th><strong>Level</strong></th>
        <th><strong>Purpose</strong></th>
        <th><strong>Example selectors</strong></th>
    </tr>
    <tr align="center">
        <td><strong>H1 - Hero</strong></td>
        <td align="left">The name heading in the hero section</td>
        <td align="left"><code>.hero-title</code></td>
    </tr>
    <tr align="center">
        <td><strong>H1 - Page</strong></td>
        <td align="left">The timeline page heading</td>
        <td align="left"><code>.timeline-page-title</code></td>
    </tr>
    <tr align="center">
        <td><strong>H2 - Section</strong></td>
        <td align="left">Section headings on the main page</td>
        <td align="left"><code>.section-title</code></td>
    </tr>
    <tr align="center">
        <td><strong>H2 - About</strong></td>
        <td align="left">The "About Me" heading (slightly smaller than Section so it does not compete)</td>
        <td align="left"><code>.about-info h2</code></td>
    </tr>
    <tr align="center">
        <td><strong>H3 - Card</strong></td>
        <td align="left">Card titles in all sections</td>
        <td align="left"><code>.skills-title</code>, <code>.education-main-info h3</code>, <code>.achievement-title</code>, <code>.certificate-category-title</code>, <code>.project-card h3</code></td>
    </tr>
    <tr align="center">
        <td><strong>H2 - Event</strong></td>
        <td align="left">Event heading on the timeline (visually - Card level)</td>
        <td align="left"><code>.timeline-card-title</code></td>
    </tr>
    <tr align="center">
        <td><strong>H4 - Subsection</strong></td>
        <td align="left">Subheadings inside cards</td>
        <td align="left"><code>.education-courses-title</code></td>
    </tr>
    <tr align="center">
        <td><strong>Body</strong></td>
        <td align="left">Main description text</td>
        <td align="left"><code>.about-info p</code>, <code>.project-description</code>, <code>.achievement-description</code>, <code>.certificate-description</code>, <code>.education-subtitle</code></td>
    </tr>
</table>

</div>

### Scale Across Breakpoints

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

### Timeline Page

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

### Hierarchy and Ratios

<div align="justify">

- **Section > Card** with a margin of **28–54%** at all breakpoints.
- **About H2** is **15% smaller than Section** so it does not compete with block headings.
- **H3 Card** is the same size in skills, education, achievements, projects, and certificate category titles.
- **Body** is the same size in all descriptions on the main page.
- Exception: `.certificate-title` - the card title inside the accordion, given its own step of `1.1rem → 0.88rem` so the dense certificate grid does not look overloaded.

</div>

### Decorative Elements (outside the scale)

<div align="center">

<table>
    <tr align="center">
        <th><strong>Element</strong></th>
        <th><strong>Size</strong></th>
        <th><strong>Where</strong></th>
    </tr>
    <tr align="center">
        <td><code>.section-icon</code> (heading badge)</td>
        <td align="left"><code>2.25rem → 1.4rem</code></td>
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
    <tr align="center">
        <td><code>.timeline-carousel-btn</code> (carousel arrows)</td>
        <td align="left"><code>2.4rem → 1.6rem</code></td>
        <td align="left"><code>timeline.css</code></td>
    </tr>
</table>

</div>

### Breakpoints

<div align="justify">

All sections and both pages are synchronized across **6 breakpoints**:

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

## Features

- **Two pages** - the main portfolio and the event feed, connected by shared navigation, styles, and modal
- **Responsiveness** - correct rendering from 360px up to wide desktops, 6 synchronized breakpoints
- **Modularity** - content lives in `js/data/`; updates require no changes to markup or components
- **No CDN dependencies** - pdf.js, SVG icons, fonts, and sounds are stored in the repository
- **No build step** - pure HTML/CSS/JS, works over `file://` too
- **AVIF with PNG fallback** - fast image loading without losing compatibility
- **Single modal window** - avatar, diplomas, and event photos with Escape, focus-trap, and scroll locking
- **Library-free photo carousel** - swipe, arrows, dots, keyboard
- **PDF previews** - the first page of a certificate is rendered when its category is expanded
- **Accessibility** - keyboard, ARIA, visible focus, reduced-motion, noscript

---

## Contacts

I'm open to constructive criticism and suggestions for code improvement. If you found an error or know how to do something better - please contact me!

[![Telegram](https://img.shields.io/badge/-MordaRedFox-0088cc?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/MordaRedFox)
&nbsp;
[![Email](https://img.shields.io/badge/-mordaredfox@gmail.com-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:mordaredfox@gmail.com)
