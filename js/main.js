/* FLAT – scripts du site (aucune dépendance)
   1. Active le mode « JS » (utilisé par le CSS) dès le chargement
   2. Thème clair / sombre (choix mémorisé dans le navigateur)
   3. Menu mobile, lien actif, retour en haut, animations d'apparition */

(function () {
    "use strict";

    // 1. Le CSS n'applique certains styles (menu replié, animations) que si le JS fonctionne
    var root = document.documentElement;
    root.classList.add("js");

    // Applique tout de suite le thème mémorisé, avant l'affichage, pour éviter un flash
    try {
        var saved = localStorage.getItem("theme");
        if (saved === "dark" || saved === "light") { root.setAttribute("data-theme", saved); }
    } catch (e) { /* stockage indisponible : on suit le thème du système */ }

    document.addEventListener("DOMContentLoaded", function () {
        initYear();
        initTheme();
        initMenu();
        initActiveLink();
        initBackToTop();
        initReveal();
    });

    /* ---------- Thème clair / sombre ---------- */
    function initTheme() {
        var btn = document.querySelector(".theme-toggle");
        if (!btn) { return; }
        var media = window.matchMedia("(prefers-color-scheme: dark)");

        function isDark() {
            var attr = root.getAttribute("data-theme");
            return attr ? attr === "dark" : media.matches;
        }
        function refresh() { btn.setAttribute("aria-pressed", String(isDark())); }

        btn.addEventListener("click", function () {
            var next = isDark() ? "light" : "dark";
            root.setAttribute("data-theme", next);
            try { localStorage.setItem("theme", next); } catch (e) { /* ignoré */ }
            refresh();
        });
        media.addEventListener("change", refresh);
        refresh();
    }

    /* ---------- Année du copyright ---------- */
    function initYear() {
        var el = document.getElementById("year");
        if (el) { el.textContent = new Date().getFullYear(); }
    }

    /* ---------- Menu mobile ---------- */
    function initMenu() {
        var toggle = document.querySelector(".nav-toggle");
        var nav = document.getElementById("site-nav");
        if (!toggle || !nav) { return; }

        function setOpen(open) {
            nav.classList.toggle("is-open", open);
            toggle.setAttribute("aria-expanded", String(open));
            toggle.setAttribute("aria-label", open ? "Close the menu" : "Open the menu");
        }

        toggle.addEventListener("click", function () {
            setOpen(toggle.getAttribute("aria-expanded") !== "true");
        });
        nav.addEventListener("click", function (e) {
            if (e.target.closest("a")) { setOpen(false); }
        });
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && nav.classList.contains("is-open")) {
                setOpen(false);
                toggle.focus();
            }
        });
        window.matchMedia("(min-width: 861px)").addEventListener("change", function (e) {
            if (e.matches) { setOpen(false); }
        });
    }

    /* ---------- Lien actif dans le menu ---------- */
    function initActiveLink() {
        if (!("IntersectionObserver" in window)) { return; }
        var links = document.querySelectorAll('.site-nav a[href^="#"]:not(.btn)');
        var map = {};
        links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) { return; }
                links.forEach(function (a) { a.removeAttribute("aria-current"); });
                var link = map[entry.target.id];
                if (link) { link.setAttribute("aria-current", "true"); }
            });
        }, { rootMargin: "-45% 0px -50% 0px" });

        Object.keys(map).forEach(function (id) {
            var section = document.getElementById(id);
            if (section) { observer.observe(section); }
        });
    }

    /* ---------- Bouton « retour en haut » ---------- */
    function initBackToTop() {
        var btn = document.querySelector(".to-top");
        if (!btn) { return; }
        function update() { btn.hidden = window.scrollY < 600; }
        window.addEventListener("scroll", update, { passive: true });
        update();
    }

    /* ---------- Animations d'apparition au scroll ---------- */
    function initReveal() {
        var items = document.querySelectorAll(".reveal");
        var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!("IntersectionObserver" in window) || reduce) {
            items.forEach(function (el) { el.classList.add("is-visible"); });
            return;
        }
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        items.forEach(function (el) { observer.observe(el); });
    }
})();
