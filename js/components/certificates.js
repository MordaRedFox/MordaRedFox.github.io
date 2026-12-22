// Рендеринг сертификатов
if (typeof pdfjsLib !== 'undefined') {
    pdfjsLib.GlobalWorkerOptions.workerSrc =
        'js/vendor/pdfjs/pdf.worker.min.js';
}

function renderCertificates() {
    const container = document.getElementById("certificatesContainer");
    if (!container) return;
    const data = window.certificatesData || {};
    const categoryKeys = Object.keys(data);
    if (categoryKeys.length === 0) {
        container.innerHTML =
            '<div class="loading-certificates">' +
            'Сертификаты пока не загружены</div>';
        return;
    }
    let html = "";

    categoryKeys.forEach(function (category, catIdx) {
        const items = data[category];
        if (!items || items.length === 0) return;
        const panelId = "certPanel-" + catIdx;
        html +=
            '<section class="certificate-category collapsed">' +
                '<button type="button" class="certificate-category-header"' +
                ' aria-expanded="false" aria-controls="' + panelId + '">' +
                    '<span class="certificate-category-title">' +
                        escapeHtml(category) + '</span>' +
                    '<span class="certificate-category-toggle"' +
                    ' aria-hidden="true">▶</span>' +
                '</button>' +
                '<div class="certificates-grid-wrapper" id="' + panelId + '">' +
                    '<div class="certificates-grid">';
        items.forEach(function (item) {
            const safeFile = escapeHtml(item.file);
            const safeTitle = escapeHtml(item.title);
            html +=
                '<article class="certificate-card" data-pdf="' + safeFile + '">' +
                    '<button type="button" class="certificate-pdf-icon"' +
                    ' aria-label="Открыть PDF: ' + safeTitle + '">' +
                        '<svg class="certificate-pdf-placeholder"' +
                        ' viewBox="0 0 24 24" fill="none" stroke="currentColor"' +
                        ' stroke-width="1.5" stroke-linecap="round"' +
                        ' stroke-linejoin="round" aria-hidden="true">' +
                            '<rect x="3" y="3" width="18" height="18"' +
                            ' rx="2" ry="2"/>' +
                            '<circle cx="8.5" cy="8.5" r="1.5"/>' +
                            '<polyline points="21 15 16 10 5 21"/>' +
                            '<line x1="3" y1="3" x2="21" y2="21"/>' +
                        '</svg>' +
                    '</button>' +
                    '<div class="certificate-content">' +
                        '<h3 class="certificate-title">' + safeTitle + '</h3>' +
                        '<p class="certificate-description">' +
                            escapeHtml(item.description) + '</p>' +
                        '<div class="certificate-footer">' +
                            '<a href="' + safeFile + '" target="_blank"' +
                            ' rel="noopener noreferrer" class="certificate-link">' +
                                '<span class="certificate-link-badge"' +
                                ' aria-hidden="true">' +
                                    '<svg viewBox="0 0 24 24" fill="none"' +
                                    ' stroke="currentColor" stroke-width="2.4"' +
                                    ' stroke-linecap="round"' +
                                    ' stroke-linejoin="round">' +
                                        '<path d="M14 2H6a2 2 0 0 0-2 2v16' +
                                        ' a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>' +
                                        '<polyline points="14 2 14 8 20 8"/>' +
                                    '</svg>' +
                                '</span>' +
                                '<span>Открыть PDF</span>' +
                            '</a>' +
                        '</div>' +
                    '</div>' +
                '</article>';
        });
        html += '</div></div></section>';
    });
    container.innerHTML = html;
    container.addEventListener("click", function (e) {
        const header = e.target.closest(".certificate-category-header");
        if (header && container.contains(header)) {
            toggleCategory(header);
            return;
        }
        const icon = e.target.closest(".certificate-pdf-icon");
        if (icon && container.contains(icon)) {
            const card = icon.closest(".certificate-card");
            if (!card) return;
            const pdfUrl = card.dataset.pdf;
            if (pdfUrl) window.open(pdfUrl, "_blank", "noopener");
        }
    });
    requestAnimationFrame(alignCertificateCards);
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(alignCertificateCards);
    }
}

function toggleCategory(header) {
    const category = header.closest(".certificate-category");
    if (!category) return;
    const wrapper = category.querySelector(".certificates-grid-wrapper");
    if (!wrapper) return;
    const toggle = category.querySelector(".certificate-category-toggle");
    const isOpen = category.classList.contains("open");
    if (isOpen) {
        wrapper.style.maxHeight = wrapper.scrollHeight + "px";
        void wrapper.offsetHeight;
        category.classList.remove("open");
        category.classList.add("collapsed");
        header.setAttribute("aria-expanded", "false");
        if (toggle) toggle.textContent = "▶";
        wrapper.style.maxHeight = "0";
        setTimeout(function () {
            if (!category.classList.contains("open")) {
                wrapper.style.maxHeight = "";
            }
        }, 450);
    } else {
        const savedTransition = wrapper.style.transition;
        wrapper.style.transition = "none";
        category.classList.add("open");
        category.classList.remove("collapsed");
        wrapper.style.maxHeight = "none";
        void wrapper.offsetHeight;
        const fullHeight = wrapper.offsetHeight;
        category.classList.remove("open");
        category.classList.add("collapsed");
        wrapper.style.maxHeight = "";
        void wrapper.offsetHeight;
        wrapper.style.transition = savedTransition;
        category.classList.add("open");
        category.classList.remove("collapsed");
        header.setAttribute("aria-expanded", "true");
        void wrapper.offsetHeight;
        wrapper.style.maxHeight = fullHeight + "px";
        if (toggle) toggle.textContent = "▼";
        setTimeout(function () {
            if (category.classList.contains("open")) {
                wrapper.style.maxHeight = "none";
            }
        }, 450);
        renderPreviewsInCategory(category);
    }
}

function alignCertificateCards() {
    const cards = document.querySelectorAll(".certificate-card");
    if (!cards.length) return;
    cards.forEach(function (card) {
        const title = card.querySelector(".certificate-title");
        const desc = card.querySelector(".certificate-description");
        if (title) title.style.minHeight = "";
        if (desc) desc.style.minHeight = "";
    });
    if (window.innerWidth <= 576) return;
    let maxTitleH = 0;
    let maxDescH = 0;
    cards.forEach(function (card) {
        const title = card.querySelector(".certificate-title");
        const desc = card.querySelector(".certificate-description");
        if (title) maxTitleH = Math.max(maxTitleH, title.offsetHeight);
        if (desc) maxDescH = Math.max(maxDescH, desc.offsetHeight);
    });
    cards.forEach(function (card) {
        const title = card.querySelector(".certificate-title");
        const desc = card.querySelector(".certificate-description");
        if (title) title.style.minHeight = maxTitleH + "px";
        if (desc) desc.style.minHeight = maxDescH + "px";
    });
}

function renderPreviewsInCategory(category) {
    if (!category) return;
    category.querySelectorAll(".certificate-card").forEach(function (card) {
        renderPdfPreview(card);
    });
}

async function renderPdfPreview(card) {
    if (typeof pdfjsLib === 'undefined') return;
    if (!card) return;
    const pdfUrl = card.dataset.pdf;
    const iconBox = card.querySelector(".certificate-pdf-icon");
    if (!pdfUrl || !iconBox) return;
    if (iconBox.dataset.rendered === "true" ||
        iconBox.dataset.rendering === "true") {
        return;
    }
    iconBox.dataset.rendering = "true";
    try {
        const pdf = await pdfjsLib.getDocument(pdfUrl).promise;
        const page = await pdf.getPage(1);
        const unscaled = page.getViewport({ scale: 1 });
        const viewport = page.getViewport({ scale: 320 / unscaled.width });
        const canvas = document.createElement("canvas");
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        canvas.className = "certificate-pdf-preview";
        await page.render({
            canvasContext: canvas.getContext("2d"),
            viewport: viewport
        }).promise;
        iconBox.replaceChildren(canvas);
        iconBox.dataset.rendered = "true";
        pdf.destroy();
    } catch (err) {
        console.warn("PDF preview failed:", pdfUrl, err);
    } finally {
        delete iconBox.dataset.rendering;
    }
}

let certResizeTimer;
window.addEventListener("resize", function () {
    clearTimeout(certResizeTimer);
    certResizeTimer = setTimeout(alignCertificateCards, 150);
}, { passive: true });

document.addEventListener("DOMContentLoaded", renderCertificates);
