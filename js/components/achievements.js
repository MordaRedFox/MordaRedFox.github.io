// Рендеринг достижений, лайки и пасхалка
const MEME_SONG_URL = "media/sounds/social_credit.mp3";
const ACHIEVEMENTS_VISIBLE_COUNT = 3;
let memeAudio = null;
let animationTimeoutIds = [];
let likesMemory = [];
let achievementsExpanded = false;

function soundEnabled() {
    return !window.portfolioSound || window.portfolioSound.enabled !== false;
}

function prefersReducedMotion() {
    return Boolean(
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
}

function scheduleTimeout(fn, delay) {
    const id = setTimeout(fn, delay);
    animationTimeoutIds.push(id);
    return id;
}

function playMemeSong() {
    if (!soundEnabled()) return;
    if (!memeAudio) {
        memeAudio = new Audio(MEME_SONG_URL);
        memeAudio.volume = 0.6;
    }
    try {
        memeAudio.currentTime = 0;
    } catch (err) {
        /* поток еще не готов - играем с начала */
    }
    const promise = memeAudio.play();
    if (promise && typeof promise.catch === "function") {
        promise.catch(function () { /* автоплей заблокирован */ });
    }
}

function clearSocialCreditParty() {
    animationTimeoutIds.forEach(function (id) { clearTimeout(id); });
    animationTimeoutIds = [];
    document.querySelectorAll(
        ".social-credit-party, .social-credit-toast, .credit-stamp, .approve-card"
    ).forEach(function (el) { el.remove(); });
}

function startSocialCreditParty() {
    clearSocialCreditParty();
    const reduced = prefersReducedMotion();
    const stamp = document.createElement("div");
    stamp.className = "credit-stamp";
    stamp.textContent = "🏅 СОЦИАЛЬНЫЙ КРЕДИТ +1000 🏅";
    document.body.appendChild(stamp);
    scheduleTimeout(function () { stamp.remove(); }, reduced ? 2500 : 6000);
    const toast = document.createElement("div");
    toast.className = "social-credit-toast";
    toast.textContent = "📈 +1000 SOCIAL CREDIT 📈";
    document.body.appendChild(toast);
    scheduleTimeout(function () { toast.remove(); }, reduced ? 2500 : 8000);
    if (reduced) return;
    const partyDiv = document.createElement("div");
    partyDiv.className = "social-credit-party";
    document.body.appendChild(partyDiv);
    const emojis = ["👍", "📈", "🎉", "⭐", "🐉", "🏮", "💯", "🤝", "✨",
        "😻", "🌸", "🍜"];
    for (let i = 0; i < 50; i++) {
        scheduleTimeout(function () {
            const emoji = document.createElement("div");
            emoji.className = "floating-emoji";
            emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            emoji.style.left = (5 + Math.random() * 85) + "%";
            emoji.style.top = (5 + Math.random() * 80) + "%";
            emoji.style.fontSize = (Math.random() * 32 + 22) + "px";
            emoji.style.transform =
                "rotate(" + (Math.random() * 60 - 30) + "deg)";
            partyDiv.appendChild(emoji);
            scheduleTimeout(function () { emoji.remove(); }, 7000);
        }, i * 80);
    }
    const approveMessages = [
        "✅ ОДОБРЕНО ПАРТИЕЙ ✅", "😻 ВЫДАТЬ КОШКО-ЖЕНА 😻",
        "🍜 ВЫДАТЬ МИСКА РИС 🍜", "💯 ВЫСШИЙ БАЛЛ 💯", "🐉 ДУХ ПРЕДКОВ 🐉"
    ];
    const positions = [
        { left: "5%", top: "70%" },
        { left: "75%", top: "15%" },
        { left: "15%", top: "85%" },
        { left: "60%", top: "45%" },
        { left: "30%", top: "60%" }
    ];
    for (let i = 0; i < 5; i++) {
        scheduleTimeout(function () {
            const card = document.createElement("div");
            card.className = "approve-card";
            card.textContent = approveMessages[i % approveMessages.length];
            card.style.position = "fixed";
            card.style.left = positions[i].left;
            card.style.top = positions[i].top;
            document.body.appendChild(card);
            scheduleTimeout(function () { card.remove(); }, 5500);
        }, i * 400);
    }
    scheduleTimeout(function () { partyDiv.remove(); }, 8500);
}

function renderAchievements() {
    const grid = document.getElementById("achievementsGrid");
    if (!grid) return;
    const data = window.achievementsData || [];
    if (data.length === 0) {
        grid.innerHTML =
            '<div class="loading-achievements">' +
            'Пока нет достижений :(</div>';
        return;
    }
    likesMemory = data.map(function (item) { return item.likes || 0; });
    const cardsHTML = data.map(function (item, idx) {
        const orientationClass =
            item.orientation === "portrait" ? "portrait" : "";
        const likeCount = likesMemory[idx] || 0;
        const isHidden = idx >= ACHIEVEMENTS_VISIBLE_COUNT ? " is-hidden" : "";
        const safeTitle = escapeHtml(item.title);
        const safeImage = escapeHtml(item.image);
        return (
            '<article class="achievement-card' + isHidden + '"' +
            ' data-achievement-index="' + idx + '">' +
                '<button type="button" class="achievement-image-button"' +
                ' data-modal-src="' + safeImage + '"' +
                ' data-modal-alt="' + safeTitle + '"' +
                ' aria-label="Открыть диплом в полном размере: ' + safeTitle + '">' +
                    '<img src="' + safeImage + '" alt="' + safeTitle + '"' +
                    ' class="achievement-image ' + orientationClass + '"' +
                    ' loading="lazy" decoding="async">' +
                '</button>' +
                '<div class="achievement-content">' +
                    '<h3 class="achievement-title">' + safeTitle + '</h3>' +
                    '<p class="achievement-description">' +
                        escapeHtml(item.description) + '</p>' +
                    '<div class="achievement-footer">' +
                        '<button type="button" class="like-button"' +
                        ' data-idx="' + idx + '"' +
                        ' aria-label="Нравится: ' + safeTitle + '">' +
                            '<span class="like-badge" aria-hidden="true">' +
                                '<svg viewBox="0 0 24 24" fill="none"' +
                                ' stroke="currentColor" stroke-width="2.2"' +
                                ' stroke-linecap="round" stroke-linejoin="round">' +
                                    '<path d="M7 10v12"/>' +
                                    '<path d="M15 5.88 14 10h5.83a2 2 0 0 1' +
                                    ' 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2' +
                                    ' 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0' +
                                    ' 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/>' +
                                '</svg>' +
                            '</span>' +
                            '<span class="like-count" id="likeCount-' + idx + '"' +
                            ' aria-live="polite">' + likeCount + '</span>' +
                        '</button>' +
                    '</div>' +
                '</div>' +
            '</article>'
        );
    }).join("");
    grid.innerHTML = cardsHTML;
    if (!grid.dataset.likesBound) {
        grid.dataset.likesBound = "true";
        grid.addEventListener("click", function (e) {
            const btn = e.target.closest(".like-button");
            if (!btn || !grid.contains(btn)) return;
            const idx = parseInt(btn.dataset.idx, 10);
            if (isNaN(idx)) return;
            likesMemory[idx] = (likesMemory[idx] || 0) + 1;
            const countSpan = document.getElementById("likeCount-" + idx);
            if (countSpan) countSpan.textContent = String(likesMemory[idx]);
            playMemeSong();
            startSocialCreditParty();
            btn.style.transform = "scale(0.95)";
            setTimeout(function () { btn.style.transform = ""; }, 150);
        });
    }
    ensureAchievementsToggleButton();
    updateAchievementsToggleButton();
    requestAnimationFrame(alignAchievementCards);
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(alignAchievementCards);
    }
}

function ensureAchievementsToggleButton() {
    let btn = document.getElementById("achievementsToggleBtn");
    if (btn) return btn;
    btn = document.createElement("button");
    btn.id = "achievementsToggleBtn";
    btn.type = "button";
    btn.className = "achievements-toggle";
    btn.setAttribute("aria-controls", "achievementsGrid");
    btn.addEventListener("click", toggleAchievements);
    const grid = document.getElementById("achievementsGrid");
    if (grid && grid.parentNode) {
        grid.parentNode.insertBefore(btn, grid.nextSibling);
    }
    return btn;
}

function updateAchievementsToggleButton() {
    const btn = document.getElementById("achievementsToggleBtn");
    if (!btn) return;
    const total = (window.achievementsData || []).length;
    const hiddenCount = total - ACHIEVEMENTS_VISIBLE_COUNT;
    if (hiddenCount <= 0) {
        btn.hidden = true;
        return;
    }
    btn.hidden = false;
    btn.setAttribute("aria-expanded", String(achievementsExpanded));
    if (achievementsExpanded) {
        btn.innerHTML =
            '<span class="achievements-toggle-icon" aria-hidden="true">–</span>' +
            '<span class="achievements-toggle-label">Свернуть</span>';
        btn.classList.add("is-expanded");
    } else {
        btn.innerHTML =
            '<span class="achievements-toggle-icon" aria-hidden="true">+' +
            hiddenCount + '</span>' +
            '<span class="achievements-toggle-label">Показать ещё</span>';
        btn.classList.remove("is-expanded");
    }
}

function toggleAchievements() {
    const wasExpanded = achievementsExpanded;
    achievementsExpanded = !achievementsExpanded;
    document.querySelectorAll(".achievement-card").forEach(function (card, idx) {
        if (idx < ACHIEVEMENTS_VISIBLE_COUNT) return;
        card.classList.toggle("is-hidden", !achievementsExpanded);
    });
    updateAchievementsToggleButton();
    requestAnimationFrame(alignAchievementCards);
    if (wasExpanded) {
        const btn = document.getElementById("achievementsToggleBtn");
        scrollAchievementsToggleIntoCenter(btn);
    }
}

function scrollAchievementsToggleIntoCenter(btn) {
    if (!btn) return;
    requestAnimationFrame(function () {
        requestAnimationFrame(function () {
            btn.scrollIntoView({
                behavior: prefersReducedMotion() ? "auto" : "smooth",
                block: "center",
                inline: "nearest"
            });
        });
    });
}

function alignAchievementCards() {
    const allCards = document.querySelectorAll(".achievement-card");
    if (!allCards.length) return;
    allCards.forEach(function (card) {
        const title = card.querySelector(".achievement-title");
        const desc = card.querySelector(".achievement-description");
        if (title) title.style.minHeight = "";
        if (desc) desc.style.minHeight = "";
    });
    if (window.innerWidth <= 576) return;
    const visibleCards = document.querySelectorAll(
        ".achievement-card:not(.is-hidden)"
    );
    if (!visibleCards.length) return;
    let maxTitleH = 0;
    let maxDescH = 0;
    visibleCards.forEach(function (card) {
        const title = card.querySelector(".achievement-title");
        const desc = card.querySelector(".achievement-description");
        if (title) maxTitleH = Math.max(maxTitleH, title.offsetHeight);
        if (desc) maxDescH = Math.max(maxDescH, desc.offsetHeight);
    });
    visibleCards.forEach(function (card) {
        const title = card.querySelector(".achievement-title");
        const desc = card.querySelector(".achievement-description");
        if (title) title.style.minHeight = maxTitleH + "px";
        if (desc) desc.style.minHeight = maxDescH + "px";
    });
}

let achieveResizeTimer;
window.addEventListener("resize", function () {
    clearTimeout(achieveResizeTimer);
    achieveResizeTimer = setTimeout(alignAchievementCards, 150);
}, { passive: true });

document.addEventListener("DOMContentLoaded", renderAchievements);
