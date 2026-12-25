// Рендеринг таймлайна событий
(function () {
    "use strict";
    const ICON_CALENDAR =
        '<svg viewBox="0 0 24 24" aria-hidden="true">' +
            '<rect x="3" y="4" width="18" height="18" rx="2"/>' +
            '<line x1="16" y1="2" x2="16" y2="6"/>' +
            '<line x1="8" y1="2" x2="8" y2="6"/>' +
            '<line x1="3" y1="10" x2="21" y2="10"/>' +
        '</svg>';
    const ICON_PIN =
        '<svg viewBox="0 0 24 24" aria-hidden="true">' +
            '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>' +
            '<circle cx="12" cy="10" r="3"/>' +
        '</svg>';
    const ICON_EXTERNAL =
        '<svg viewBox="0 0 24 24" aria-hidden="true">' +
            '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8' +
            ' a2 2 0 0 1 2-2h6"/>' +
            '<polyline points="15 3 21 3 21 9"/>' +
            '<line x1="10" y1="14" x2="21" y2="3"/>' +
        '</svg>';
    const ICON_CHEVRON_LEFT =
        '<svg viewBox="0 0 24 24" aria-hidden="true">' +
            '<polyline points="15 18 9 12 15 6"/>' +
        '</svg>';
    const ICON_CHEVRON_RIGHT =
        '<svg viewBox="0 0 24 24" aria-hidden="true">' +
            '<polyline points="9 18 15 12 9 6"/>' +
        '</svg>';
    const DRAG_THRESHOLD = 8;

    function safe(value) {
        if (typeof window.escapeHtml === "function") {
            return window.escapeHtml(value);
        }
        return String(value == null ? "" : value);
    }

    // media/timeline/png/<событие>/1.png -> media/timeline/avif/<событие>/1.avif
    // Если путь не подпадает под соглашение - возвращаем "" и работаем как раньше
    function avifFromPng(src) {
        if (typeof src !== "string") return "";
        if (!/\/png\/.+\.png$/i.test(src)) return "";
        return src.replace(/^(.*)\/png\/(.+)\.png$/i, "$1/avif/$2.avif");
    }

    function sortItems(items) {
        return items.slice().sort(function (a, b) {
            const left = String(a.timestamp || "");
            const right = String(b.timestamp || "");
            if (left === right) return 0;
            return right.localeCompare(left);
        });
    }

    function renderMeta(item) {
        const locationHtml = item.location
            ? '<span class="timeline-meta-item">' +
                  ICON_PIN +
                  '<span>' + safe(item.location) + '</span>' +
              '</span>'
            : '';
        const linkHtml = item.linkUrl
            ? '<a class="timeline-meta-link" href="' + safe(item.linkUrl) + '"' +
              ' target="_blank" rel="noopener noreferrer">' +
                  ICON_EXTERNAL +
                  '<span>' + safe(item.linkLabel || 'Подробнее') + '</span>' +
              '</a>'
            : '';
        if (!locationHtml && !linkHtml) return '';
        return '<div class="timeline-card-meta">' +
            locationHtml + linkHtml +
        '</div>';
    }

    function renderPhotoButton(src, alt, ariaLabel, loading) {
        const safeSrc = safe(src);
        const safeAvif = safe(avifFromPng(src));
        const safeAlt = safe(alt);
        return (
            '<button type="button" class="timeline-photo-button"' +
            ' data-modal-src="' + safeSrc + '"' +
            (safeAvif ? ' data-modal-src-avif="' + safeAvif + '"' : '') +
            ' data-modal-alt="' + safeAlt + '"' +
            ' aria-label="' + safe(ariaLabel) + '">' +
                '<picture>' +
                    (safeAvif
                        ? '<source type="image/avif" srcset="' + safeAvif + '">'
                        : '') +
                    '<img src="' + safeSrc + '" alt="' + safeAlt + '"' +
                    ' loading="' + loading + '" decoding="async" draggable="false">' +
                '</picture>' +
            '</button>'
        );
    }

    function renderSinglePhoto(src, altBase) {
        return (
            '<div class="timeline-media">' +
                renderPhotoButton(
                    src,
                    altBase,
                    'Открыть изображение в полном размере: ' + altBase,
                    'lazy'
                ) +
            '</div>'
        );
    }

    function renderCarousel(photos, altBase) {
        const total = photos.length;
        const slides = photos.map(function (src, i) {
            return (
                '<div class="timeline-slide">' +
                    renderPhotoButton(
                        src,
                        altBase + ' — фото ' + (i + 1),
                        'Открыть фото ' + (i + 1) + ' из ' + total +
                            ' в полном размере',
                        i === 0 ? 'eager' : 'lazy'
                    ) +
                '</div>'
            );
        }).join('');
        const dots = photos.map(function (_, i) {
            return (
                '<button type="button"' +
                ' class="timeline-carousel-dot' +
                    (i === 0 ? ' is-active' : '') + '"' +
                ' data-carousel-dot="' + i + '"' +
                ' aria-label="Показать фото ' + (i + 1) + ' из ' + total + '"' +
                (i === 0 ? ' aria-current="true"' : '') + '></button>'
            );
        }).join('');
        return (
            '<div class="timeline-media">' +
                '<div class="timeline-carousel" data-carousel>' +
                    '<div class="timeline-carousel-viewport"' +
                    ' data-carousel-viewport>' +
                        '<div class="timeline-carousel-track"' +
                        ' data-carousel-track>' +
                            slides +
                        '</div>' +
                    '</div>' +

                    '<button type="button"' +
                    ' class="timeline-carousel-btn timeline-carousel-btn--prev"' +
                    ' data-carousel-prev aria-label="Предыдущее фото">' +
                        ICON_CHEVRON_LEFT +
                    '</button>' +

                    '<button type="button"' +
                    ' class="timeline-carousel-btn timeline-carousel-btn--next"' +
                    ' data-carousel-next aria-label="Следующее фото">' +
                        ICON_CHEVRON_RIGHT +
                    '</button>' +

                    '<div class="timeline-carousel-dots"' +
                    ' data-carousel-dots>' +
                        dots +
                    '</div>' +

                    '<div class="visually-hidden" data-carousel-status' +
                    ' aria-live="polite">Фото 1 из ' + total + '</div>' +
                '</div>' +
            '</div>'
        );
    }

    function renderMedia(item) {
        const photos = Array.isArray(item.photos)
            ? item.photos.filter(Boolean)
            : [];
        if (!photos.length) return '';
        const altBase = item.title || 'Событие';
        if (photos.length === 1) {
            return renderSinglePhoto(photos[0], altBase);
        }
        return renderCarousel(photos, altBase);
    }

    function renderItem(item, idx) {
        const delay = Math.min(idx * 0.07, 0.42).toFixed(2);
        return (
            '<article class="timeline-item"' +
            ' style="animation-delay:' + delay + 's">' +
                '<span class="timeline-dot" aria-hidden="true"></span>' +
                '<div class="timeline-card">' +
                    '<div class="timeline-card-top">' +
                        '<span class="timeline-date-badge">' +
                            ICON_CALENDAR +
                            '<span>' +
                                safe(item.date || 'Дата не указана') +
                            '</span>' +
                        '</span>' +
                        (item.tag
                            ? '<span class="timeline-tag">' +
                                  safe(item.tag) +
                              '</span>'
                            : '') +
                    '</div>' +

                    '<h2 class="timeline-card-title">' +
                        safe(item.title || 'Без названия') +
                    '</h2>' +

                    '<p class="timeline-card-description">' +
                        safe(item.description || '') +
                    '</p>' +

                    renderMedia(item) +
                    renderMeta(item) +
                '</div>' +
            '</article>'
        );
    }

    function handleBrokenImages(root) {
        root.querySelectorAll('.timeline-photo-button img')
            .forEach(function (img) {
                img.addEventListener('error', function onError() {
                    const btn = img.closest('.timeline-photo-button');
                    if (!btn) return;
                    // Если не загрузился AVIF - повторяем попытку на PNG,
                    // убрав <source>: браузер сам не откатывается на img.src
                    const picture = img.closest('picture');
                    const source = picture
                        ? picture.querySelector('source[type="image/avif"]')
                        : null;
                    const fallback = btn.dataset.modalSrc;
                    if (source && fallback) {
                        source.remove();
                        btn.removeAttribute('data-modal-src-avif');
                        img.removeAttribute('src');
                        img.src = fallback;
                        return;
                    }
                    img.removeEventListener('error', onError);
                    btn.removeAttribute('data-modal-src');
                    btn.removeAttribute('data-modal-src-avif');
                    btn.removeAttribute('data-modal-alt');
                    btn.setAttribute('aria-disabled', 'true');
                    btn.classList.add('timeline-photo--error');
                    const text = document.createElement('span');
                    text.className = 'timeline-photo-error-text';
                    text.textContent = 'Изображение недоступно';
                    btn.replaceChildren(text);
                });
            });
    }

    function initCarousel(carousel) {
        const viewport = carousel.querySelector('[data-carousel-viewport]');
        const track = carousel.querySelector('[data-carousel-track]');
        const prev = carousel.querySelector('[data-carousel-prev]');
        const next = carousel.querySelector('[data-carousel-next]');
        const status = carousel.querySelector('[data-carousel-status]');
        const dots = Array.prototype.slice.call(
            carousel.querySelectorAll('[data-carousel-dot]')
        );
        if (!viewport || !track) return;
        const slides = Array.prototype.slice.call(track.children);
        if (slides.length <= 1) return;
        let index = 0;
        let pointerId = null;
        let pending = false;
        let dragging = false;
        let startX = 0;
        let startY = 0;
        let currentX = 0;
        let suppressClick = false;

        function updateDots() {
            dots.forEach(function (dot, i) {
                const active = i === index;
                dot.classList.toggle('is-active', active);
                if (active) {
                    dot.setAttribute('aria-current', 'true');
                } else {
                    dot.removeAttribute('aria-current');
                }
            });
        }

        function updateStatus() {
            if (status) {
                status.textContent =
                    'Фото ' + (index + 1) + ' из ' + slides.length;
            }
        }

        function applyTransform(percent) {
            track.style.transform = 'translateX(' + percent + '%)';
        }

        function go(i) {
            index = ((i % slides.length) + slides.length) % slides.length;
            track.style.transition = '';
            applyTransform(-index * 100);
            updateDots();
            updateStatus();
        }

        if (prev) {
            prev.addEventListener('click', function () {
                go(index - 1);
            });
        }
        if (next) {
            next.addEventListener('click', function () {
                go(index + 1);
            });
        }
        dots.forEach(function (dot, i) {
            dot.addEventListener('click', function () {
                go(i);
            });
        });
        carousel.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                go(index - 1);
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                go(index + 1);
            }
        });
        viewport.addEventListener('dragstart', function (e) {
            e.preventDefault();
        });
        viewport.addEventListener('pointerdown', function (e) {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            pending = true;
            dragging = false;
            pointerId = e.pointerId;
            startX = e.clientX;
            startY = e.clientY;
            currentX = 0;
            suppressClick = false;
        });
        viewport.addEventListener('pointermove', function (e) {
            if (!pending || e.pointerId !== pointerId) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            if (!dragging) {
                if (Math.abs(dy) > DRAG_THRESHOLD &&
                    Math.abs(dy) > Math.abs(dx)) {
                    pending = false;
                    return;
                }
                if (Math.abs(dx) <= DRAG_THRESHOLD) return;
                dragging = true;
                carousel.classList.add('is-dragging');
                track.style.transition = 'none';
                try {
                    viewport.setPointerCapture(pointerId);
                } catch (err) {
                    /* старые браузеры - свайп все равно работает */
                }
            }
            currentX = dx;
            applyTransform(
                -index * 100 + (currentX / viewport.offsetWidth) * 100
            );
        });

        function finishPointer(e) {
            if (e && pointerId !== null && e.pointerId !== pointerId) return;
            if (!pending && !dragging) return;
            const wasDragging = dragging;
            pending = false;
            dragging = false;
            if (wasDragging) {
                try {
                    viewport.releasePointerCapture(pointerId);
                } catch (err) {
                    /* захват уже снят */
                }
                carousel.classList.remove('is-dragging');
                track.style.transition = '';
                const threshold = viewport.offsetWidth * 0.15;
                if (currentX <= -threshold) {
                    go(index + 1);
                } else if (currentX >= threshold) {
                    go(index - 1);
                } else {
                    go(index);
                }
                suppressClick = true;
            }
            currentX = 0;
            pointerId = null;
        }

        viewport.addEventListener('pointerup', finishPointer);
        viewport.addEventListener('pointercancel', finishPointer);
        viewport.addEventListener('lostpointercapture', finishPointer);
        viewport.addEventListener('click', function (e) {
            if (!suppressClick) return;
            e.preventDefault();
            e.stopPropagation();
            suppressClick = false;
        }, true);
        updateDots();
        updateStatus();
    }

    function initCarousels(root) {
        root.querySelectorAll('[data-carousel]').forEach(initCarousel);
    }

    function renderTimeline() {
        const container = document.getElementById('timelineContainer');
        if (!container) return;
        const raw = window.timelineData || [];
        if (!Array.isArray(raw) || raw.length === 0) {
            container.innerHTML =
                '<div class="loading-timeline">' +
                'События пока не добавлены' +
                '</div>';
            return;
        }

        const items = sortItems(raw);
        container.innerHTML =
            '<div class="timeline-list">' +
                items.map(renderItem).join('') +
            '</div>';
        handleBrokenImages(container);
        initCarousels(container);
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', renderTimeline);
    } else {
        renderTimeline();
    }
})();
