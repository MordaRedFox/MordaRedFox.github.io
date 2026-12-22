// Рендеринг карточек проектов
const PROJECTS_VISIBLE_COUNT = 3;
let projectsExpanded = false;
const LANG_MAP = {
    "Python": { cls: "python", logo: "media/icons/languages/python.svg" },
    "C++": { cls: "cpp", logo: "media/icons/languages/cpp.svg" },
    "C#": { cls: "csharp", logo: "media/icons/languages/csharp.svg" },
    "Java": { cls: "java", logo: "media/icons/languages/java.svg" },
    "JavaScript": { cls: "javascript", logo: "media/icons/languages/javascript.svg" },
    "Go": { cls: "go", logo: "media/icons/languages/go.svg" },
    "SQL": { cls: "sql", logo: "media/icons/languages/sql.svg" }
};

function renderLangBadge(language) {
    const info = LANG_MAP[language];
    if (!info) return '';
    const safeLang = escapeHtml(language);
    return (
        '<span class="lang-badge lang-badge--' + info.cls + '"' +
        ' title="' + safeLang + '">' +
            '<img class="lang-badge__logo" src="' + escapeHtml(info.logo) + '"' +
            ' alt="' + safeLang + '" loading="lazy" decoding="async"' +
            ' width="24" height="24">' +
            '<span class="lang-badge__name">' + safeLang + '</span>' +
        '</span>'
    );
}

function renderProjectCards() {
    const grid = document.getElementById("projectsGrid");
    if (!grid) return;
    const projects = window.projectsData || [];
    if (projects.length === 0) {
        grid.innerHTML = '<div class="loading">Проекты не загружены</div>';
        return;
    }
    grid.innerHTML = projects.map(function (project, idx) {
        const stackHtml = (project.stack || []).map(function (t) {
            return '<span class="project-stack-tag">' + escapeHtml(t) + '</span>';
        }).join('');
        const langCls = (
            LANG_MAP[project.language] && LANG_MAP[project.language].cls
        ) || 'default';
        const safeUrl = escapeHtml(project.url);
        const stackBlock = stackHtml
            ? '<div class="project-stack-wrap">' +
                  '<span class="project-stack-label">Технологический стек:</span>' +
                  '<div class="project-stack">' + stackHtml + '</div>' +
              '</div>'
            : '';
        return (
            '<article class="project-card project-card--' + langCls +
            (idx >= PROJECTS_VISIBLE_COUNT ? ' is-hidden' : '') + '">' +
                '<div class="project-header">' +
                    '<span class="project-category">' +
                        escapeHtml(project.category || 'Project') + '</span>' +
                    renderLangBadge(project.language) +
                '</div>' +
                '<h3>' +
                    '<a href="' + safeUrl + '" target="_blank"' +
                    ' rel="noopener noreferrer">' +
                        escapeHtml(project.name) + '</a>' +
                '</h3>' +
                '<p class="project-description">' +
                    escapeHtml(project.shortDesc) + '</p>' +
                stackBlock +
                '<div class="project-meta">' +
                    '<span class="project-link">' +
                        '<a href="' + safeUrl + '" target="_blank"' +
                        ' rel="noopener noreferrer">Подробнее →</a>' +
                    '</span>' +
                '</div>' +
            '</article>'
        );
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
    btn.setAttribute("aria-controls", "projectsGrid");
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
    if (hiddenCount <= 0) {
        btn.hidden = true;
        return;
    }
    btn.hidden = false;
    btn.setAttribute("aria-expanded", String(projectsExpanded));
    if (projectsExpanded) {
        btn.innerHTML =
            '<span class="projects-toggle-icon" aria-hidden="true">−</span>' +
            '<span class="projects-toggle-label">Свернуть</span>';
        btn.classList.add("is-expanded");
    } else {
        btn.innerHTML =
            '<span class="projects-toggle-icon" aria-hidden="true">+' +
            hiddenCount + '</span>' +
            '<span class="projects-toggle-label">Показать ещё</span>';
        btn.classList.remove("is-expanded");
    }
}

function toggleProjects() {
    const wasExpanded = projectsExpanded;
    projectsExpanded = !projectsExpanded;
    document.querySelectorAll(".project-card").forEach(function (card, idx) {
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
    requestAnimationFrame(function () {
        requestAnimationFrame(function () {
            btn.scrollIntoView({
                behavior: prefersReducedMotion ? "auto" : "smooth",
                block: "center",
                inline: "nearest"
            });
        });
    });
}

document.addEventListener("DOMContentLoaded", renderProjectCards);
