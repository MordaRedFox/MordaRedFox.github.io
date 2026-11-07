// Рендеринг карточек проектов
const PROJECTS_VISIBLE_COUNT = 3;
let projectsExpanded = false;
const LANG_MAP = {
    "Python": {
        cls: "python",
        logo: "media/icons/languages/python.svg"
    },
    "C++": {
        cls: "cpp",
        logo: "media/icons/languages/cpp.svg"
    },
    "C#": {
        cls: "csharp",
        logo: "media/icons/languages/csharp.svg"
    },
    "Java": {
        cls: "java",
        logo: "media/icons/languages/java.svg"
    },
    "JavaScript": {
        cls: "javascript",
        logo: "media/icons/languages/javascript.svg"
    },
    "Go": {
        cls: "go",
        logo: "media/icons/languages/go.svg"
    },
    "SQL": {
        cls: "sql",
        logo: "media/icons/languages/sql.svg"
    }
};

function renderLangBadge(language) {
    const info = LANG_MAP[language];
    if (!info) return '';
    return `<span class="lang-badge lang-badge--${info.cls}" ` +
        `title="${escapeHtml(language)}">\n` +
        `        <img class="lang-badge__logo" src="${info.logo}" ` +
        `alt="${escapeHtml(language)}" loading="lazy" width="24" ` +
        `height="24">\n` +
        `        <span class="lang-badge__name">` +
        `${escapeHtml(language)}</span>\n` +
        `    </span>`;
}

function renderProjectCards() {
    const grid = document.getElementById("projectsGrid");
    if (!grid) return;
    const projects = window.projectsData || [];
    if (projects.length === 0) {
        grid.innerHTML = '<div class="loading">Проекты не загружены</div>';
        return;
    }
    grid.innerHTML = projects.map((project, idx) => {
        const stackHtml = (project.stack || [])
            .map(t => `<span class="project-stack-tag">` +
                `${escapeHtml(t)}</span>`)
            .join('');
        const langCls = (
            LANG_MAP[project.language] &&
            LANG_MAP[project.language].cls
        ) || 'default';
        return `\n        <div class="project-card project-card--` +
            `${langCls}` +
            `${idx >= PROJECTS_VISIBLE_COUNT ? ' is-hidden' : ''}` +
            `">\n` +
            `            <div class="project-header">\n` +
            `                <span class="project-category">` +
            `${escapeHtml(project.category || 'Project')}</span>\n` +
            `                ${renderLangBadge(project.language)}\n` +
            `            </div>\n` +
            `            <h3>\n` +
            `                <a href="${project.url}" target="_blank" ` +
            `rel="noopener noreferrer">` +
            `${escapeHtml(project.name)}</a>\n` +
            `            </h3>\n` +
            `            <p class="project-description" ` +
            `style="text-align: justify;">` +
            `${escapeHtml(project.shortDesc)}</p>\n` +
            `            ${stackHtml ? `<div class="project-stack-wrap">\n` +
            `                <span class="project-stack-label">` +
            `Технологический стек:</span>\n` +
            `                <div class="project-stack">` +
            `${stackHtml}</div>\n` +
            `            </div>` : ''}\n` +
            `            <div class="project-meta">\n` +
            `                <span class="project-link">\n` +
            `                    <a href="${project.url}" target="_blank" ` +
            `rel="noopener noreferrer">Подробнее →</a>\n` +
            `                </span>\n` +
            `            </div>\n` +
            `        </div>`;
    }).join('');
    ensureProjectsToggleButton();
    updateProjectsToggleButton();
}

function ensureProjectsToggleButton() {
    let btn = document.getElementById("projectsToggleBtn");
    if (btn) return btn;
    btn = document.createElement("button");
    btn.id = "projectsToggleBtn";
    btn.type = "button";
    btn.className = "projects-toggle";
    btn.addEventListener("click", toggleProjects);
    const grid = document.getElementById("projectsGrid");
    if (grid) grid.appendChild(btn);
    return btn;
}

function updateProjectsToggleButton() {
    const btn = document.getElementById("projectsToggleBtn");
    if (!btn) return;
    const total = (window.projectsData || []).length;
    const hiddenCount = total - PROJECTS_VISIBLE_COUNT;
    if (hiddenCount <= 0) { btn.style.display = "none"; return; }
    btn.style.display = "";
    if (projectsExpanded) {
        btn.innerHTML =
            '<span class="projects-toggle-icon">-</span>' +
            '<span class="projects-toggle-label">Свернуть</span>';
        btn.classList.add("is-expanded");
    } else {
        btn.innerHTML =
            '<span class="projects-toggle-icon">+' + hiddenCount + '</span>' +
            '<span class="projects-toggle-label">Показать ещё</span>';
        btn.classList.remove("is-expanded");
    }
}

function toggleProjects() {
    const wasExpanded = projectsExpanded;
    projectsExpanded = !projectsExpanded;
    document.querySelectorAll(".project-card").forEach((card, idx) => {
        if (idx < PROJECTS_VISIBLE_COUNT) return;
        card.classList.toggle("is-hidden", !projectsExpanded);
    });
    updateProjectsToggleButton();
    if (wasExpanded) {
        const btn = document.getElementById("projectsToggleBtn");
        scrollProjectsToggleIntoCenter(btn);
    }
}

function scrollProjectsToggleIntoCenter(btn) {
    if (!btn) return;
    const prefersReducedMotion = window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            btn.scrollIntoView({
                behavior: prefersReducedMotion
                    ? "auto"
                    : "smooth",
                block: "center",
                inline: "nearest"
            });
        });
    });
}

function escapeHtml(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        if (m === '"') return '&quot;';
        if (m === "'") return '&#39;';
        return m;
    });
}

document.addEventListener("DOMContentLoaded", () => {
    renderProjectCards();
});
let resizeTimer;
window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
});
