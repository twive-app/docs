// Language switcher in the navbar – its only item. The palm theme only has one in the hidden sidebar footer.
// English pages live at the root, German ones under /de – the switcher shows the current language and links to the
// same page in the other one. Mintlify loads every .js file of the repository on every page.
(() => {
    const languages = [
        {code: "en", label: "English", short: "EN"},
        {code: "de", label: "Deutsch", short: "DE"},
    ];

    const current = () => (/^\/de(\/|$)/.test(location.pathname) ? "de" : "en");

    /** The same page in the other language – /de/… without the prefix, everything else with it. */
    const pathIn = (code) => {
        const path = location.pathname.replace(/^\/de(?=\/|$)/, "") || "/";
        const target = code === "de" ? (path === "/" ? "/de" : "/de" + path) : path;
        return target + location.hash;
    };

    const globe = '<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor"'
        + ' stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/>'
        + '<path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>';

    function build(tag, id) {
        const root = document.createElement(tag);
        root.id = id;
        root.className = "language-switcher";

        const button = document.createElement("button");
        button.type = "button";
        button.setAttribute("aria-haspopup", "menu");
        button.setAttribute("aria-expanded", "false");
        button.setAttribute("aria-label", "Language");

        const menu = document.createElement("div");
        menu.setAttribute("role", "menu");
        menu.hidden = true;

        const close = () => {
            menu.hidden = true;
            button.setAttribute("aria-expanded", "false");
        };

        button.addEventListener("click", (event) => {
            event.stopPropagation();
            menu.hidden = !menu.hidden;
            button.setAttribute("aria-expanded", String(!menu.hidden));
        });
        document.addEventListener("click", close);
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") close();
        });

        root.append(button, menu);
        return root;
    }

    function render(root, short) {
        const lang = current();
        const [button, menu] = root.children;
        const language = languages.find((l) => l.code === lang);
        button.innerHTML = globe + "<span>" + (short ? language.short : language.label) + "</span>";
        root.dataset.lang = lang;
        root.dataset.page = location.pathname + location.hash;
        menu.replaceChildren(...languages.map((l) => {
            const link = document.createElement("a");
            link.setAttribute("role", "menuitem");
            link.href = pathIn(l.code);
            link.lang = l.code;
            link.textContent = l.label;
            if (l.code === lang) link.setAttribute("aria-current", "true");
            return link;
        }));
    }

    /**
     * Puts a switcher with this id into `container` (appended, or right before `before`) and shows the current
     * language – it only touches the page when something changed, so the observer below doesn't trigger itself.
     */
    function place(container, before, tag, id, short) {
        if (!container) return;
        const root = document.getElementById(id) ?? build(tag, id);
        if (before ? root.nextElementSibling !== before : root.parentElement !== container) {
            if (before) before.before(root);
            else container.append(root);
        }
        if (root.dataset.page !== location.pathname + location.hash) render(root, short);
    }

    function mount() {
        // Desktop: the only item of the navbar links. Mobile: before the search button.
        place(document.querySelector('#navbar nav[aria-label="Main"] ul'), null, "li", "language-switcher", false);
        const search = document.getElementById("search-bar-entry-mobile");
        place(search?.parentElement, search, "div", "language-switcher-mobile", true);
    }

    mount();
    window.addEventListener("mintlify:navigate", mount);
    window.addEventListener("popstate", mount);
    window.addEventListener("hashchange", mount);
    // The navbar is re-rendered on client navigation – put the switcher back when it disappears.
    new MutationObserver(mount).observe(document.body, {childList: true, subtree: true});
})();
