// Рендеринг раздела навыков и инструментов
function renderSkills() {
    const grid = document.getElementById('skillsGrid');
    if (!grid) return;
    const cfg = window.skillsData || {};
    const categories = Array.isArray(cfg) ? cfg : (cfg.categories || []);
    if (!Array.isArray(categories) || categories.length === 0) {
        grid.innerHTML =
            '<div class="loading-skills">' +
            'Навыки пока не загружены</div>';
        return;
    }
    grid.innerHTML = categories.map(renderSkillCategory).join('');
    requestAnimationFrame(function () {
        if (typeof window.alignSkills === 'function') {
            window.alignSkills();
        }
        window.dispatchEvent(new CustomEvent('skillsRendered'));
    });
}

function renderSkillCategory(category) {
    const title = escapeHtml(category.title || '');
    const groups = normalizeGroups(category);
    const iconSvg = renderIcon(category.icon);
    const groupsHtml = groups.map(function (group) {
        const labelHtml = group.name
            ? '<div class="skills-group-label">' +
                escapeHtml(group.name) + '</div>'
            : '';
        const chipsHtml = group.skills.map(renderSkillChip).join('');
        return (
            '<div class="skills-group">' +
                labelHtml +
                '<div class="skills-group-list">' + chipsHtml + '</div>' +
            '</div>'
        );
    }).join('');
    return (
        '<div class="skills-category">' +
            '<div class="skills-header">' +
                '<div class="skills-icon" aria-hidden="true">' +
                    iconSvg + '</div>' +
                '<h3 class="skills-title">' + title + '</h3>' +
            '</div>' +
            '<div class="skills-groups">' + groupsHtml + '</div>' +
        '</div>'
    );
}

function normalizeGroups(category) {
    const groups = Array.isArray(category.groups) ? category.groups : [];
    return groups.map(function (g) {
        const rawSkills = Array.isArray(g.skills) ? g.skills : [];
        return {
            name: String(g.name || '').trim(),
            skills: rawSkills.map(normalizeSkill)
        };
    });
}

function normalizeSkill(skill) {
    if (typeof skill === 'string') {
        return { name: skill, icon: null, svg: null };
    }
    if (skill && typeof skill === 'object') {
        return {
            name: String(skill.name || ''),
            icon: skill.icon || null,
            svg: skill.svg || null
        };
    }
    return { name: '', icon: null, svg: null };
}

function getSkillIcon(skill) {
    if (skill.icon) {
        const url = resolveTechLogo(skill.icon);
        if (url) return { type: 'img', src: url };
    }
    if (skill.svg) {
        return { type: 'svg', icon: skill.svg };
    }
    return null;
}

function resolveTechLogo(key) {
    const logos = (window.skillsData && window.skillsData.techLogos) || {};
    return logos[key] || null;
}

function renderSkillChip(skill) {
    const escaped = escapeHtml(skill.name);
    const iconCfg = getSkillIcon(skill);
    if (!iconCfg) {
        return '<span class="skill-tag">' + escaped + '</span>';
    }
    if (iconCfg.type === 'img') {
        return (
            '<span class="skill-tag skill-tag--with-icon">' +
                '<img class="skill-tag-icon" src="' +
                    iconCfg.src +
                    '" alt="" loading="lazy" ' +
                    'onerror="this.parentElement.classList.remove(' +
                    '\'skill-tag--with-icon\');this.remove();">' +
                escaped +
            '</span>'
        );
    }
    if (iconCfg.type === 'svg') {
        return (
            '<span class="skill-tag skill-tag--with-icon">' +
                '<span class="skill-tag-svg" aria-hidden="true">' +
                    renderIcon(iconCfg.icon) +
                '</span>' +
                escaped +
            '</span>'
        );
    }
    return '<span class="skill-tag">' + escaped + '</span>';
}

function renderIcon(name) {
    const icons = (window.skillsData && window.skillsData.icons) || {};
    return icons[name] || icons.code || '';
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

document.addEventListener('DOMContentLoaded', renderSkills);
