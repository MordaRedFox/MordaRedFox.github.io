// Рендеринг карточки образования
function renderEducation() {
    const container = document.getElementById('educationContainer');
    if (!container) return;
    const data = window.educationData || {};
    const hasUniversity = data.university && data.university.name;
    const hasCourses = Array.isArray(data.courses) && data.courses.length > 0;
    if (!hasUniversity && !hasCourses) {
        container.innerHTML =
            '<div class="loading-education">' +
            'Образование пока не загружено</div>';
        return;
    }
    let html = '<div class="education-main">';
    if (hasUniversity) {
        html += renderUniversityTop(data.university);
    }
    if (hasCourses) {
        html += renderCourses(data.coursesTitle || 'Курсы', data.courses);
    }
    html += '</div>';
    container.innerHTML = html;
}

function renderUniversityTop(uni) {
    const logoHtml = uni.logo
        ? (
            '<img class="education-logo-image" ' +
                'src="' + escapeHtml(uni.logo) + '" ' +
                'alt="' + escapeHtml(uni.logoAlt || uni.name) +
                '" ' +
                'onerror="this.style.display=\'none\'">'
        )
        : '';
    const titleHtml = renderLink(uni.name, uni.nameUrl, 'h3');
    const subtitleHtml = uni.subtitle
        ? '<p class="education-subtitle">' +
            renderLink(uni.subtitle, uni.subtitleUrl) +
            '</p>'
        : '';
    const metaHtml = Array.isArray(uni.meta) && uni.meta.length
        ? '<div class="education-meta">' +
            uni.meta.map(function (item) {
                return '<span class="education-meta-item">' +
                    escapeHtml(item) +
                    '</span>';
            }).join('') +
          '</div>'
        : '';
    const detailsHtml = Array.isArray(uni.details) && uni.details.length
        ? '<div class="education-details">' +
            uni.details.map(function (d) {
                return (
                    '<div class="education-detail">' +
                        '<span class="education-detail-label">' +
                            escapeHtml(d.label) +
                            '</span>' +
                        '<span class="education-detail-value">' +
                            renderLink(d.value, d.url) +
                            '</span>' +
                    '</div>'
                );
            }).join('') +
          '</div>'
        : '';
    return (
        '<div class="education-top">' +
            logoHtml +
            '<div class="education-main-info">' +
                titleHtml +
                subtitleHtml +
                metaHtml +
                detailsHtml +
            '</div>' +
        '</div>'
    );
}

function renderCourses(title, courses) {
    const cardsHtml = courses.map(renderCourse).join('');

    return (
        '<div class="education-courses">' +
            '<h3 class="education-courses-title">' +
                escapeHtml(title) + '</h3>' +
            '<div class="education-courses-grid">' +
                cardsHtml + '</div>' +
        '</div>'
    );
}

function renderCourse(course) {
    const nameHtml = '<div class="education-course-name">' +
        escapeHtml(course.name || '') +
        '</div>';
    const orgHtml = course.org
        ? '<span class="education-course-org">' +
            escapeHtml(course.org) +
            '</span>'
        : '';
    const tagHtml = course.tag
        ? '<span class="education-course-tag">' +
            escapeHtml(course.tag) +
            '</span>'
        : '';
    const metaHtml = (orgHtml || tagHtml)
        ? '<div class="education-course-meta">' + orgHtml + tagHtml + '</div>'
        : '';
    return '<div class="education-course">' + nameHtml + metaHtml + '</div>';
}

function renderLink(text, url, tag) {
    const safeText = escapeHtml(text || '');
    let inner = safeText;
    if (url) {
        inner = '<a class="text-link" href="' + escapeHtml(url) + '" ' +
                'target="_blank" rel="noopener noreferrer">' + safeText + '</a>';
    }
    if (tag) {
        return '<' + tag + '>' + inner + '</' + tag + '>';
    }
    return inner;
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

document.addEventListener('DOMContentLoaded', renderEducation);
