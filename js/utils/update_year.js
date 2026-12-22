// Обновляет год в футере. единственный источник правды - <span id="current-year">
(function () {
    "use strict";
    function updateYear() {
        const yearSpan = document.getElementById("current-year");
        if (yearSpan) {
            yearSpan.textContent = String(new Date().getFullYear());
        }
    }
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", updateYear);
    } else {
        updateYear();
    }
})();
