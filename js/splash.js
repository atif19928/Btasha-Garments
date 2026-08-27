// ===== SPLASH / PAGE LOADER LOGIC =====
// ONLY refresh → splash → redirect to home
// Link click → simple loader → navigate (NO splash)

(function () {
    var splash = document.getElementById("splash");
    var loader = document.getElementById("pageLoader");

    var isReload = performance.getEntriesByType("navigation").length > 0 &&
                   performance.getEntriesByType("navigation")[0].type === "reload";

    var isRoot = !window.location.pathname.includes("/html/");
    var homePath = isRoot ? "nav.html" : "../nav.html";

    // RELOAD → show splash, redirect to home
    if (isReload) {
        if (splash) splash.classList.remove("hidden");
        setTimeout(function () { window.location.href = homePath; }, 2500);
        return;
    }

    // Everything else → splash stays hidden
    if (splash) splash.classList.add("hidden");

    // Link click → simple loader → navigate
    document.addEventListener("click", function (e) {
        var link = e.target.closest("a[href]");
        if (!link) return;
        var href = link.getAttribute("href");
        if (!href || href.startsWith("#") || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) return;

        e.preventDefault();
        if (splash) splash.classList.add("hidden");
        if (loader) loader.classList.add("active");
        setTimeout(function () { window.location.href = href; }, 600);
    });
})();
