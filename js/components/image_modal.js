// Единое модальное окно изображений: аватар, дипломы, фото таймлайна
// и любые [data-modal-src]. Escape, блокировка скролла, focus-trap,
// возврат фокуса, подпись и загрузка.
// Опциональный AVIF-источник берется из data-modal-src-avif
(function () {
    "use strict";
    const FOCUSABLE =
        'a[href], button:not([disabled]), input:not([disabled]), ' +
        'select:not([disabled]), textarea:not([disabled]), ' +
        '[tabindex]:not([tabindex="-1"])';
    let modal = null;
    let modalImg = null;
    let modalSource = null;
    let caption = null;
    let closeBtn = null;
    let lastFocused = null;
    let isOpen = false;

    function cache() {
        if (modal) return true;
        modal = document.getElementById("imageModal");
        modalImg = document.getElementById("modalImage");
        modalSource = document.getElementById("modalImageAvif");
        caption = document.getElementById("modalCaption");
        closeBtn = document.getElementById("modalClose");
        return Boolean(modal && modalImg);
    }

    function lockScroll() {
        const comp = window.innerWidth - document.documentElement.clientWidth;
        document.documentElement.style.setProperty(
            "--scrollbar-comp",
            (comp > 0 ? comp : 0) + "px"
        );
        document.body.classList.add("modal-open");
    }

    function unlockScroll() {
        document.body.classList.remove("modal-open");
        document.documentElement.style.removeProperty("--scrollbar-comp");
    }

    function open(src, alt, trigger, avifSrc) {
        if (!cache() || !src) return;
        lastFocused = trigger || document.activeElement;
        const text = alt && String(alt).trim() ? String(alt) : "Просмотр изображения";
        if (caption) caption.textContent = text;
        modalImg.alt = text;
        modal.classList.add("is-loading");
        modal.hidden = false;
        isOpen = true;
        lockScroll();
        if (modalSource) {
            if (avifSrc) {
                modalSource.setAttribute("srcset", avifSrc);
            } else {
                modalSource.removeAttribute("srcset");
            }
        }
        if (modalImg.getAttribute("src") !== src) {
            modalImg.src = src;
        } else if (modalImg.complete) {
            modal.classList.remove("is-loading");
        }
        if (closeBtn) closeBtn.focus();
    }

    function close() {
        if (!cache() || !isOpen) return;
        isOpen = false;
        modal.hidden = true;
        modal.classList.remove("is-loading");
        unlockScroll();
        if (lastFocused && document.contains(lastFocused) &&
            typeof lastFocused.focus === "function") {
            lastFocused.focus();
        }
        lastFocused = null;
    }

    function trapFocus(e) {
        const focusable = Array.prototype.slice
            .call(modal.querySelectorAll(FOCUSABLE))
            .filter(function (el) {
                return el.offsetParent !== null || el === document.activeElement;
            });
        if (!focusable.length) {
            e.preventDefault();
            return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        } else if (!modal.contains(document.activeElement)) {
            e.preventDefault();
            first.focus();
        }
    }

    document.addEventListener("click", function (e) {
        const target = e.target;
        if (!target || !target.closest) return;
        const trigger = target.closest("[data-modal-src]");
        if (trigger) {
            const src = trigger.dataset.modalSrc;
            const alt = trigger.dataset.modalAlt || trigger.alt;
            const avif = trigger.dataset.modalSrcAvif || "";
            open(src, alt, trigger, avif);
            return;
        }
        if (!isOpen || !cache()) return;
        if (target.closest(".modal-close")) {
            close();
            return;
        }
        if (!target.closest(".modal-figure")) {
            close();
        }
    });
    document.addEventListener("keydown", function (e) {
        if (!isOpen || !cache()) return;
        if (e.key === "Escape") {
            e.preventDefault();
            close();
            return;
        }
        if (e.key === "Tab") trapFocus(e);
    });
    document.addEventListener("DOMContentLoaded", function () {
        if (!cache()) return;
        modalImg.addEventListener("load", function () {
            modal.classList.remove("is-loading");
        });
        modalImg.addEventListener("error", function () {
            // AVIF не загрузился - пробуем PNG, сняв <source>
            if (modalSource && modalSource.hasAttribute("srcset")) {
                modalSource.removeAttribute("srcset");
                const fallback = modalImg.getAttribute("src");
                if (fallback) {
                    modalImg.removeAttribute("src");
                    modalImg.src = fallback;
                    return;
                }
            }
            modal.classList.remove("is-loading");
            if (caption) caption.textContent = "Не удалось загрузить изображение";
        });
    });
    window.imageModal = { open: open, close: close };
})();
