/* Seasonal "Merry Christmas" decorations.
 *
 * Active Dec 1 – Jan 1 (visitor's local time). Everything is decorative:
 * pointer-events are off, nothing shifts layout, and motion is skipped for
 * visitors who prefer reduced motion.
 *
 * On Christmas Day itself the navbar also says "Merry Christmas!".
 *
 * Preview outside the season with ?xmas=1, or turn it off with ?xmas=0.
 * Preview the Christmas Day greeting with ?xmasday=1.
 */
(function () {
    // extra_javascript is included twice by the templates; only run once.
    if (window.__nashmeshHoliday) return;
    window.__nashmeshHoliday = true;

    function inSeason(d) {
        var m = d.getMonth(), day = d.getDate();
        return m === 11 || (m === 0 && day === 1);
    }

    var override = /[?&]xmas=(0|1)\b/.exec(window.location.search);
    var active = override ? override[1] === "1" : inSeason(new Date());
    if (!active) return;

    var dayOverride = /[?&]xmasday=(0|1)\b/.exec(window.location.search);
    var today = new Date();
    var isChristmasDay = dayOverride ? dayOverride[1] === "1"
        : (today.getMonth() === 11 && today.getDate() === 25);

    // Set immediately (script runs in <head>) so CSS applies without a flash.
    document.documentElement.classList.add("holiday-xmas");

    var reduceMotion = window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function addLights() {
        var nav = document.querySelector(".nashmesh-navbar");
        if (!nav || nav.querySelector(".holiday-lights")) return;
        var lights = document.createElement("div");
        lights.className = "holiday-lights";
        lights.setAttribute("aria-hidden", "true");
        nav.appendChild(lights);
    }

    function addHat() {
        var brand = document.querySelector(".nashmesh-brand");
        if (!brand || brand.querySelector(".holiday-hat")) return;
        var hat = document.createElement("span");
        hat.className = "holiday-hat";
        hat.setAttribute("aria-hidden", "true");
        brand.appendChild(hat);
    }

    // Two copies: one in the bar for the hamburger layout, one above the
    // links for the two-row desktop layout. CSS shows whichever fits.
    function addNavGreeting() {
        if (!isChristmasDay || document.querySelector(".holiday-nav-greeting")) return;
        var inner = document.querySelector(".nashmesh-navbar-inner");
        var list = document.querySelector(".nashmesh-nav-list");
        function make(variant) {
            var el = document.createElement("div");
            el.className = "holiday-nav-greeting holiday-nav-greeting--" + variant;
            var text = document.createElement("span");
            text.className = "holiday-nav-greeting-text";
            text.textContent = "Merry Christmas!";
            el.appendChild(text);
            return el;
        }
        if (inner) inner.appendChild(make("bar"));
        if (list) list.insertBefore(make("menu"), list.firstChild);
    }

    function addGreeting() {
        var tagline = document.querySelector(".nashme-footer-tagline");
        if (!tagline || document.querySelector(".holiday-greeting")) return;
        var p = document.createElement("p");
        p.className = "holiday-greeting";
        p.textContent = "Merry Christmas & happy holidays from NashMesh";
        tagline.insertAdjacentElement("afterend", p);
    }

    function addSnow() {
        if (reduceMotion || document.querySelector(".holiday-snow")) return;
        // Keep the full-screen map clear.
        if (document.body.classList.contains("map-fullscreen-page")) return;

        var small = window.innerWidth < 768;
        var count = small ? 14 : 30;
        var snow = document.createElement("div");
        snow.className = "holiday-snow";
        snow.setAttribute("aria-hidden", "true");

        for (var i = 0; i < count; i++) {
            var flake = document.createElement("span");
            var size = 2 + Math.random() * (small ? 3 : 4);       // px
            var fall = 11 + Math.random() * 14;                    // s
            flake.style.left = (Math.random() * 100).toFixed(2) + "vw";
            flake.style.width = flake.style.height = size.toFixed(1) + "px";
            flake.style.opacity = (0.25 + Math.random() * 0.45).toFixed(2);
            flake.style.setProperty("--fall", fall.toFixed(1) + "s");
            flake.style.setProperty("--sway", (2 + Math.random() * 3).toFixed(1) + "s");
            flake.style.setProperty("--drift", ((Math.random() * 40) - 20).toFixed(0) + "px");
            // Negative delay so flakes are already mid-fall on page load.
            flake.style.animationDelay = (-Math.random() * fall).toFixed(1) + "s, 0s";
            snow.appendChild(flake);
        }
        document.body.appendChild(snow);
    }

    function init() {
        addLights();
        addHat();
        addNavGreeting();
        addGreeting();
        addSnow();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
