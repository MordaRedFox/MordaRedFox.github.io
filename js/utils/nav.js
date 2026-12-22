// Фиксированная навигация: активная секция и мобильное меню
(function () {
    "use strict";
    const nav = document.getElementById("siteNav");
    if (!nav) return;
    const burger = document.getElementById("navBurger");
    const panel = document.getElementById("navPanel");
    const links = Array.prototype.slice.call(
        nav.querySelectorAll(".site-nav__links a[href^='#']")
    );
    const sections = links
        .map(function (link) {
            return document.querySelector(link.getAttribute("href"));
        })
        .filter(Boolean);
    let ticking = false;
    let activeId = null;

    function isMenuOpen() {
        return nav.classList.contains("is-open");
    }

    function setMenu(open) {
        nav.classList.toggle("is-open", open);
        if (burger) burger.setAttribute("aria-expanded", String(open));
    }

    function setActive(id) {
        if (id === activeId) return;
        activeId = id;
        links.forEach(function (link) {
            const isActive = link.getAttribute("href") === "#" + id;
            link.classList.toggle("is-active", isActive);
            if (isActive) {
                link.setAttribute("aria-current", "true");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    function updateNavState() {
        const scrollY = window.scrollY || window.pageYOffset || 0;
        nav.classList.toggle("is-scrolled", scrollY > 8);
        if (!sections.length) return;
        const line = scrollY + nav.offsetHeight + 32;
        let current = null;
        for (let i = 0; i < sections.length; i++) {
            const top = sections[i].getBoundingClientRect().top + scrollY;
            if (top <= line) current = sections[i].id;
        }
        const atBottom =
            window.innerHeight + scrollY >=
            document.documentElement.scrollHeight - 4;
        if (atBottom) current = sections[sections.length - 1].id;
        setActive(current);
    }

    function onScroll() {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
            updateNavState();
            ticking = false;
        });
    }

    if (burger) {
        burger.addEventListener("click", function () {
            setMenu(!isMenuOpen());
        });
    }
    links.forEach(function (link) {
        link.addEventListener("click", function () {
            setMenu(false);
        });
    });
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && isMenuOpen()) {
            setMenu(false);
            if (burger) burger.focus();
        }
    });
    document.addEventListener("click", function (e) {
        if (!isMenuOpen()) return;
        if (e.target.closest && e.target.closest(".site-nav")) return;
        setMenu(false);
    });
    window.addEventListener("resize", function () {
        if (window.innerWidth > 768 && isMenuOpen()) setMenu(false);
        onScroll();
    }, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("load", updateNavState);
    if (panel) {
        panel.addEventListener("focusout", function (e) {
            if (!isMenuOpen()) return;
            if (e.relatedTarget && panel.contains(e.relatedTarget)) return;
            if (e.relatedTarget && burger && burger.contains(e.relatedTarget)) return;
            setMenu(false);
        });
    }
    updateNavState();
})();
