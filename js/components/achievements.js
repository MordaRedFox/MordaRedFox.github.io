// Рендеринг достижений, лайки и одноразовый эффект «Социальный кредит»
const MEME_SONG_URL = "media/sounds/social_credit.mp3";
const ACHIEVEMENTS_VISIBLE_COUNT = 3;
const SC_GAIN = 1000;
const SC_APPROVE_TEXTS = [
    "✅ ОДОБРЕНО ПАРТИЕЙ",
    "😻 ВЫДАТЬ КОШКО-ЖЕНУ",
    "🍜 ВЫДАТЬ МИСКА РИС",
    "💯 ВЫСШИЙ БАЛЛ ЛОЯЛЬНОСТИ",
    "🐉 ДУХ ПРЕДКОВ",
    "🏮 ПАРТИЯ ГОРДИТСЯ ТОБОЙ",
    "📈 ПЯТИЛЕТКА ПЕРЕВЫПОЛНЕНА",
    "🚩 ОБРАЗЦОВЫЙ ГРАЖДАНИН",
    "🔔 УВЕДОМЛЕНИЕ: ВЫ МОЛОДЕЦ",
    "🧧 ПРЕМИЯ ВЫДАНА",
    "🥢 ПАЕК УВЕЛИЧЕН",
    "⭐ ЗВЕЗДА НА ПОГОНЫ",
    "📜 ГРАМОТА ОТ ПРЕДСЕДАТЕЛЯ",
    "🛡 СТАТУС: НАДЕЖНЫЙ",
    "🏅 ЗНАК «УДАРНИК ТРУДА»",
    "🎊 СОЦРЕЙТИНГ: ОТЛИЧНО",
    "🐼 ПАНДА ОДОБРЯЕТ"
];
const SC_BANNER_CHIPS = ["ОДОБРЕНО", "ЗАЧТЕНО", "ПРИНЯТО", "УТВЕРЖДЕНО"];
const SC_BURST_EMOJI = ["👍", "💯", "⭐", "✨", "🪙"];
const SC_RAIN_EMOJI = ["🍚", "🍜", "😻", "🐈", "🏮", "🐉",
    "💯", "👍", "🧧", "⭐", "🥢", "🪙"];
// Геометрия плашек: запас на пружину (scale 1.05) и на вертикальный ход анимации
const SC_CARD_TILT = 5;
const SC_CARD_SCALE = 1.06;
const SC_CARD_TRAVEL_UP = 14;
const SC_CARD_TRAVEL_DOWN = 18;

// AVIF лежит рядом с PNG: media/achievements/png/x.png -> media/achievements/avif/x.avif
// Если путь не подпадает под соглашение - возвращаем "" и работаем как раньше
function avifFromPng(path) {
    if (typeof path !== "string") return "";
    if (!/\/png\/[^/]+\.png$/i.test(path)) return "";
    return path.replace(/\/png\/([^/]+)\.png$/i, "/avif/$1.avif");
}

let memeAudio = null;
let likesMemory = [];
let achievementsExpanded = false;
let scLayer = null;
let scTimers = [];
let scShakeEl = null;

function soundEnabled() {
    return !window.portfolioSound || window.portfolioSound.enabled !== false;
}

function prefersReducedMotion() {
    return Boolean(
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
}

function scSchedule(fn, delay) {
    const id = setTimeout(fn, delay);
    scTimers.push(id);
    return id;
}

function scAnimate(el, keyframes, options) {
    if (!el || typeof el.animate !== "function") return null;
    try {
        return el.animate(keyframes, options);
    } catch (err) {
        return null;
    }
}

function rand(min, max) {
    return min + Math.random() * (max - min);
}

function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
}

function shuffled(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = copy[i];
        copy[i] = copy[j];
        copy[j] = tmp;
    }
    return copy;
}

function formatCredit(value) {
    return Math.round(value).toLocaleString("ru-RU");
}

function rotatedBounds(w, h, deg, scale) {
    const rad = Math.abs(deg) * Math.PI / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    return {
        w: (w * cos + h * sin) * scale,
        h: (w * sin + h * cos) * scale
    };
}

function rectsOverlap(a, b) {
    return a.x1 < b.x2 && a.x2 > b.x1 && a.y1 < b.y2 && a.y2 > b.y1;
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
        promise.catch(function () { /* автоплей заблокирован - не критично */ });
    }
}

function clearSocialCreditEffect() {
    scTimers.forEach(function (id) { clearTimeout(id); });
    scTimers = [];
    if (scLayer) {
        if (typeof scLayer.getAnimations === "function") {
            scLayer.getAnimations({ subtree: true }).forEach(function (a) {
                a.cancel();
            });
        }
        scLayer.remove();
        scLayer = null;
    }
    if (scShakeEl) {
        scShakeEl.classList.remove("sc-shake");
        scShakeEl = null;
    }
}

function ensureScLayer() {
    clearSocialCreditEffect();
    scLayer = document.createElement("div");
    scLayer.className = "sc-layer";
    scLayer.setAttribute("aria-hidden", "true");
    document.body.appendChild(scLayer);
    return scLayer;
}

function spawnShockwave(layer, x, y, big) {
    const wave = document.createElement("div");
    wave.className = "sc-shockwave";
    wave.style.left = x + "px";
    wave.style.top = y + "px";
    layer.appendChild(wave);
    const size = big ? Math.min(window.innerWidth * 0.9, 620) : 120;
    scAnimate(wave, [
        { width: "14px", height: "14px", opacity: 0.9 },
        { width: size + "px", height: size + "px", opacity: 0 }
    ], {
        duration: big ? 850 : 550,
        delay: big ? 240 : 0,
        easing: "cubic-bezier(0.17, 0.84, 0.44, 1)",
        fill: "forwards"
    });
}

function spawnFlash(layer) {
    const flash = document.createElement("div");
    flash.className = "sc-flash";
    layer.appendChild(flash);
    scAnimate(flash, [
        { opacity: 0 },
        { opacity: 1, offset: 0.25 },
        { opacity: 0 }
    ], { duration: 520, delay: 220, easing: "ease-out", fill: "forwards" });
}

function shakeScreen() {
    const el = document.querySelector(".container");
    if (!el) return;
    el.classList.remove("sc-shake");
    void el.offsetWidth;
    el.classList.add("sc-shake");
    scShakeEl = el;
    scSchedule(function () {
        el.classList.remove("sc-shake");
        if (scShakeEl === el) scShakeEl = null;
    }, 650);
}

function spawnStamp(layer, reduced) {
    const stamp = document.createElement("div");
    stamp.className = "sc-stamp";
    const main = document.createElement("span");
    main.className = "sc-stamp-main";
    main.textContent = "партия одобряет";
    stamp.appendChild(main);
    const sub = document.createElement("span");
    sub.className = "sc-stamp-sub";
    sub.textContent = "социальный кредит +" + formatCredit(SC_GAIN);
    stamp.appendChild(sub);
    layer.appendChild(stamp);
    if (reduced) {
        scAnimate(stamp, [{ opacity: 0 }, { opacity: 1 }],
            { duration: 200, fill: "forwards" });
        scSchedule(function () {
            scAnimate(stamp, [{ opacity: 1 }, { opacity: 0 }],
                { duration: 250, fill: "forwards" });
            scSchedule(function () { stamp.remove(); }, 300);
        }, 2400);
        return;
    }
    scAnimate(stamp, [
        { opacity: 0,
          transform: "translate(-50%, -50%) rotate(-24deg) scale(2.6)",
          filter: "blur(8px)" },
        { opacity: 1,
          transform: "translate(-50%, -50%) rotate(-4deg) scale(0.92)",
          filter: "blur(0px)", offset: 0.55 },
        { opacity: 1,
          transform: "translate(-50%, -50%) rotate(-7deg) scale(1.05)",
          offset: 0.78 },
        { opacity: 1,
          transform: "translate(-50%, -50%) rotate(-6deg) scale(1)",
          filter: "blur(0px)" }
    ], {
        duration: 560,
        easing: "cubic-bezier(0.22, 0.9, 0.24, 1)",
        fill: "forwards"
    });
    scSchedule(function () {
        scAnimate(stamp, [
            { opacity: 1,
              transform: "translate(-50%, -50%) rotate(-6deg) scale(1)" },
            { opacity: 0,
              transform: "translate(-50%, calc(-50% + 16px)) rotate(-6deg) scale(0.88)" }
        ], { duration: 380, easing: "ease-in", fill: "forwards" });
        scSchedule(function () { stamp.remove(); }, 420);
    }, 3600);
}

function spawnBanner(layer, reduced) {
    const banner = document.createElement("div");
    banner.className = "sc-banner";
    const gainEl = document.createElement("span");
    gainEl.className = "sc-banner-gain";
    gainEl.textContent = "+" + formatCredit(SC_GAIN);
    banner.appendChild(gainEl);
    const title = document.createElement("span");
    title.className = "sc-banner-title";
    title.textContent = "СОЦИАЛЬНЫЙ КРЕДИТ";
    banner.appendChild(title);
    const chip = document.createElement("span");
    chip.className = "sc-banner-chip";
    chip.textContent = pick(SC_BANNER_CHIPS);
    banner.appendChild(chip);
    layer.appendChild(banner);
    if (reduced) {
        scAnimate(banner, [{ opacity: 0 }, { opacity: 1 }],
            { duration: 200, fill: "forwards" });
        scSchedule(function () {
            scAnimate(banner, [{ opacity: 1 }, { opacity: 0 }],
                { duration: 250, fill: "forwards" });
            scSchedule(function () { banner.remove(); }, 300);
        }, 2400);
        return;
    }
    scAnimate(banner, [
        { opacity: 0,
          transform: "translateX(-50%) translateY(-26px) scale(0.7)" },
        { opacity: 1,
          transform: "translateX(-50%) translateY(4px) scale(1.04)",
          offset: 0.6 },
        { opacity: 1,
          transform: "translateX(-50%) translateY(0) scale(1)" }
    ], {
        duration: 620,
        delay: 260,
        easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        fill: "both"
    });
    scSchedule(function () {
        scAnimate(banner, [
            { opacity: 1,
              transform: "translateX(-50%) translateY(0) scale(1)" },
            { opacity: 0,
              transform: "translateX(-50%) translateY(-18px) scale(0.92)" }
        ], { duration: 340, easing: "ease-in", fill: "forwards" });
        scSchedule(function () { banner.remove(); }, 380);
    }, 3100);
}

function spawnBurst(layer, x, y) {
    for (let i = 0; i < 14; i++) {
        const p = document.createElement("span");
        p.className = "sc-burst-item";
        p.textContent = pick(SC_BURST_EMOJI);
        p.style.left = x + "px";
        p.style.top = y + "px";
        p.style.fontSize = rand(15, 26).toFixed(1) + "px";
        layer.appendChild(p);
        const angle = (Math.PI * 2 * i) / 14 + rand(-0.25, 0.25);
        const dist = rand(70, 150);
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist - rand(10, 40);
        const rot = rand(-160, 160);
        scAnimate(p, [
            { opacity: 1, transform: "translate(-50%, -50%) scale(0.4) rotate(0deg)" },
            { opacity: 1,
              transform: "translate(calc(-50% + " + (dx * 0.8).toFixed(1) + "px)," +
                  " calc(-50% + " + (dy * 0.8).toFixed(1) + "px)) scale(1.15)" +
                  " rotate(" + (rot * 0.7).toFixed(1) + "deg)",
              offset: 0.6 },
            { opacity: 0,
              transform: "translate(calc(-50% + " + dx.toFixed(1) + "px)," +
                  " calc(-50% + " + (dy + 46).toFixed(1) + "px)) scale(0.7)" +
                  " rotate(" + rot.toFixed(1) + "deg)" }
        ], {
            duration: rand(750, 1150),
            easing: "cubic-bezier(0.17, 0.84, 0.44, 1)",
            fill: "forwards"
        });
    }
}

function spawnFloatScore(layer, x, y) {
    const el = document.createElement("span");
    el.className = "sc-float-score";
    el.textContent = "+" + formatCredit(SC_GAIN);
    el.style.left = x + "px";
    el.style.top = (y - 14) + "px";
    layer.appendChild(el);
    scAnimate(el, [
        { opacity: 0, transform: "translate(-50%, -50%) scale(0.6)" },
        { opacity: 1, transform: "translate(-50%, -110%) scale(1.1)", offset: 0.25 },
        { opacity: 0, transform: "translate(-50%, -260%) scale(1)" }
    ], { duration: 1200, easing: "cubic-bezier(0.17, 0.84, 0.44, 1)", fill: "forwards" });
}

function spawnRain(layer) {
    const count = 26;
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = 0; i < count; i++) {
        scSchedule(function () {
            if (!scLayer) return;
            const item = document.createElement("span");
            item.className = "sc-rain-item";
            item.textContent = pick(SC_RAIN_EMOJI);
            item.style.left = (rand(0.02, 0.96) * w).toFixed(1) + "px";
            item.style.fontSize = rand(20, 38).toFixed(1) + "px";
            layer.appendChild(item);
            const drift = rand(-90, 90);
            const rot = rand(-260, 260);
            const dur = rand(2600, 4200);
            scAnimate(item, [
                { transform: "translate(0, -8vh) rotate(0deg)", opacity: 0 },
                { opacity: 1, offset: 0.07 },
                { transform: "translate(" + (drift * 0.5).toFixed(1) + "px, " +
                      (h * 0.5).toFixed(1) + "px) rotate(" + (rot * 0.5).toFixed(1) + "deg)",
                  opacity: 1, offset: 0.55 },
                { transform: "translate(" + drift.toFixed(1) + "px, " +
                      (h + 90).toFixed(1) + "px) rotate(" + rot.toFixed(1) + "deg)",
                  opacity: 0.9 }
            ], { duration: dur, easing: "linear", fill: "forwards" });
            scSchedule(function () { item.remove(); }, dur + 120);
        }, i * 85 + rand(0, 60));
    }
}

function spawnApproveCards(layer, reduced) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const target = reduced ? 4 : (vw <= 576 ? 6 : vw <= 992 ? 9 : 12);
    const texts = shuffled(SC_APPROVE_TEXTS).slice(0, target);
    const pad = vw <= 576 ? 8 : 14;
    const gap = vw <= 576 ? 12 : 18;
    const half = gap / 2;
    const cols = vw <= 576 ? 2 : vw <= 992 ? 3 : 4;
    const rows = vw <= 576 ? 5 : 4;
    const slots = [];
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            slots.push({
                x1: (c * vw) / cols,
                y1: (r * vh) / rows,
                x2: ((c + 1) * vw) / cols,
                y2: ((r + 1) * vh) / rows,
                used: false
            });
        }
    }
    const order = shuffled(slots);
    let cursor = 0;
    const blocked = [];
    const placed = [];
    const stamp = layer.querySelector(".sc-stamp");
    if (stamp) {
        const sb = rotatedBounds(stamp.offsetWidth, stamp.offsetHeight, 8, 1.06);
        blocked.push({
            x1: vw / 2 - sb.w / 2 - gap,
            y1: vh / 2 - sb.h / 2 - gap,
            x2: vw / 2 + sb.w / 2 + gap,
            y2: vh / 2 + sb.h / 2 + gap
        });
    }
    const banner = layer.querySelector(".sc-banner");
    if (banner) {
        const bw = banner.offsetWidth * 1.06;
        const bh = banner.offsetHeight * 1.06 + 30;
        const bt = parseFloat(window.getComputedStyle(banner).top) || vh * 0.14;
        const bc = bt + banner.offsetHeight / 2;
        blocked.push({
            x1: vw / 2 - bw / 2 - gap,
            y1: bc - bh / 2 - gap,
            x2: vw / 2 + bw / 2 + gap,
            y2: bc + bh / 2 + gap
        });
    }

    function isFree(rect) {
        for (let i = 0; i < blocked.length; i++) {
            if (rectsOverlap(rect, blocked[i])) return false;
        }
        for (let i = 0; i < placed.length; i++) {
            if (rectsOverlap(rect, placed[i])) return false;
        }
        return true;
    }

    function place(bw, bh) {
        const minCx = pad + bw / 2;
        const maxCx = vw - pad - bw / 2;
        const minCy = pad + bh / 2;
        const maxCy = vh - pad - bh / 2;
        if (maxCx < minCx || maxCy < minCy) return null;
        for (let s = 0; s < order.length; s++) {
            const index = (cursor + s) % order.length;
            const slot = order[index];
            if (slot.used) continue;
            const sx1 = Math.max(minCx, slot.x1 + pad);
            const sx2 = Math.min(maxCx, slot.x2 - pad);
            const sy1 = Math.max(minCy, slot.y1 + pad);
            const sy2 = Math.min(maxCy, slot.y2 - pad);
            if (sx2 < sx1 || sy2 < sy1) continue;
            for (let attempt = 0; attempt < 24; attempt++) {
                const cx = rand(sx1, sx2);
                const cy = rand(sy1, sy2);
                const rect = {
                    x1: cx - bw / 2 - half,
                    y1: cy - bh / 2 - half,
                    x2: cx + bw / 2 + half,
                    y2: cy + bh / 2 + half
                };
                if (!isFree(rect)) continue;
                slot.used = true;
                cursor = (index + 1) % order.length;
                placed.push(rect);
                return { cx: cx, cy: cy };
            }
        }
        return null;
    }

    texts.forEach(function (text, i) {
        const appearDelay = reduced ? 200 + i * 130 : 650 + i * 145;
        const hold = reduced ? 2200 : 2700;
        scSchedule(function () {
            if (!scLayer) return;
            const card = document.createElement("div");
            card.className = "sc-card" +
                (i % 4 === 3 ? " sc-card--red" : "") +
                (i % 5 === 0 ? " sc-card--lg" : "");
            card.textContent = text;
            card.style.left = "-9999px";
            card.style.top = "0px";
            layer.appendChild(card);
            const w = card.offsetWidth;
            const h = card.offsetHeight;
            const tilt = rand(-SC_CARD_TILT, SC_CARD_TILT);
            const bounds = rotatedBounds(w, h, tilt, SC_CARD_SCALE);
            const spot = place(bounds.w, bounds.h + SC_CARD_TRAVEL_UP + SC_CARD_TRAVEL_DOWN);
            if (!spot) {
                card.remove();
                return;
            }
            card.style.left = (spot.cx - w / 2).toFixed(1) + "px";
            card.style.top = (spot.cy - h / 2).toFixed(1) + "px";
            if (reduced) {
                scAnimate(card, [{ opacity: 0 }, { opacity: 1 }],
                    { duration: 200, fill: "forwards" });
            } else {
                scAnimate(card, [
                    { opacity: 0,
                      transform: "translateY(" + SC_CARD_TRAVEL_DOWN + "px)" +
                          " scale(0.7) rotate(" + tilt + "deg)" },
                    { opacity: 1,
                      transform: "translateY(-3px) scale(1.05) rotate(" + tilt + "deg)",
                      offset: 0.65 },
                    { opacity: 1,
                      transform: "translateY(0) scale(1) rotate(" + tilt + "deg)" }
                ], {
                    duration: 520,
                    easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
                    fill: "forwards"
                });
            }
            scSchedule(function () {
                scAnimate(card, [
                    { opacity: 1 },
                    { opacity: 0, transform: "translateY(-12px) scale(0.9)" }
                ], { duration: 320, easing: "ease-in", fill: "forwards" });
                scSchedule(function () { card.remove(); }, 360);
            }, hold);
        }, appearDelay);
    });
}

function startSocialCreditParty(originEl) {
    const reduced = prefersReducedMotion();
    const layer = ensureScLayer();
    let x = window.innerWidth / 2;
    let y = window.innerHeight * 0.7;
    if (originEl && originEl.getBoundingClientRect) {
        const rect = originEl.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
    }
    spawnBanner(layer, reduced);
    spawnStamp(layer, reduced);
    spawnApproveCards(layer, reduced);
    if (!reduced) {
        spawnFlash(layer);
        spawnShockwave(layer, x, y, false);
        spawnBurst(layer, x, y);
        spawnFloatScore(layer, x, y);
        spawnRain(layer);
        scSchedule(function () {
            shakeScreen();
            spawnShockwave(layer, window.innerWidth / 2, window.innerHeight / 2, true);
        }, 260);
    }
    scSchedule(clearSocialCreditEffect, reduced ? 3400 : 6600);
}

document.addEventListener("visibilitychange", function () {
    if (document.hidden) clearSocialCreditEffect();
});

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
        const safeAvif = escapeHtml(avifFromPng(item.image));
        return (
            '<article class="achievement-card' + isHidden + '"' +
            ' data-achievement-index="' + idx + '">' +
                '<button type="button" class="achievement-image-button"' +
                ' data-modal-src="' + safeImage + '"' +
                (safeAvif ? ' data-modal-src-avif="' + safeAvif + '"' : '') +
                ' data-modal-alt="' + safeTitle + '"' +
                ' aria-label="Открыть диплом в полном размере: ' + safeTitle + '">' +
                    '<picture>' +
                        (safeAvif
                            ? '<source type="image/avif" srcset="' + safeAvif + '">'
                            : '') +
                        '<img src="' + safeImage + '" alt="' + safeTitle + '"' +
                        ' class="achievement-image ' + orientationClass + '"' +
                        ' loading="lazy" decoding="async">' +
                    '</picture>' +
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
            startSocialCreditParty(btn);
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
