(() => {
    const pages = [
        {
            href: "index.html",
            label: "Department Home",
            category: "Overview",
            keywords: "home overview vision mission about bvisor calendar peo leadership map"
        },
        {
            href: "curriculum.html",
            label: "Admissions & Curriculum",
            category: "Academics",
            keywords: "admissions syllabus curriculum semester b.e. civil eligibility subjects po peo vision mission anna university"
        },
        {
            href: "department_calendar.html",
            label: "Academic Calendar",
            category: "Academics",
            keywords: "calendar schedule events semester dates 2026 2027 export ics"
        },
        {
            href: "faculty.html",
            label: "Faculty Directory",
            category: "People",
            keywords: "faculty professors staff hod usman reshma ruban petchimuthu email scholar orcid"
        },
        {
            href: "labs.html",
            label: "Laboratories",
            category: "Facilities",
            keywords: "labs laboratories testing concrete soil hydraulics surveying highway cad environmental strength materials"
        },
        {
            href: "calculators.html",
            label: "Civil Calculators",
            category: "Tools",
            keywords: "calculator tool concrete mix m15 m20 m25 cement sand aggregate steel rebar weight beam moment shear slab unit converter environmental bod water demand tank sizing filter sedimentation rainwater harvesting cpheeo"
        },
        {
            href: "placement.html",
            label: "Placements & Careers",
            category: "Careers",
            keywords: "placement career jobs recruiters training interview salary"
        },
        {
            href: "student_portal.html",
            label: "Student Portal",
            category: "Students",
            keywords: "student portal handbook roadmap is codes formulas lab safety ppe survey report writing citation ethics sustainability gate ese tnpsc ssc je resume cover letter revit etabs qgis nptel mit"
        },
        {
            href: "alumni.html",
            label: "Alumni Network",
            category: "Community",
            keywords: "alumni graduates network mentorship support association"
        },
        {
            href: "consultancy.html",
            label: "Consultancy Services",
            category: "Industry",
            keywords: "consultancy testing structural audit material cube test clients industry"
        },
        {
            href: "bvisor.html",
            label: "Bvisor Startup",
            category: "Innovation",
            keywords: "bvisor startup structural consultants al mussiver bim design"
        },
        {
            href: "magazine.html",
            label: "Civiverse Magazine",
            category: "Publications",
            keywords: "magazine civiverse civerse flipbook pdf revit portfolio editorial committee"
        },
        {
            href: "erace.html",
            label: "ERACE Association",
            category: "Student Bodies",
            keywords: "erace association symposium workshop seminar student events"
        },
        {
            href: "faceatp.html",
            label: "FACEAT&P Chapter",
            category: "Student Bodies",
            keywords: "faceatp chapter professional body student events 2016"
        },
        {
            href: "civiliic.html",
            label: "Innovation Cell (IIC)",
            category: "Innovation",
            keywords: "iic innovation cell repository idea submission trl yukti startup mentorship patent sih smart india hackathon msme dst sathi nidhi prayas tnscst kapila startuptn tanseed seed fund aim jalsathi grants"
        },
        {
            href: "livic.html",
            label: "Civerse 2025 Release",
            category: "Publications",
            keywords: "civerse 2025 launch release magazine event"
        },
        {
            href: "contact.html",
            label: "Contact & Inquiry",
            category: "Contact",
            keywords: "contact inquiry email phone address vallioor tirunelveli map office reach us"
        },
    ];

    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const primaryPages = new Set([
        "index.html",
        "curriculum.html",
        "faculty.html",
        "labs.html",
        "calculators.html",
        "contact.html",
    ]);

    const header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML = `
        <div class="site-header-inner">
            <a class="site-brand" href="index.html">
                <img src="assets/favilogo.png" alt="PETEC Civil logo" width="44" height="44" decoding="async">
                <span class="site-brand-copy">
                    <strong>PET Engineering College</strong>
                    <span>Department of Civil Engineering</span>
                </span>
            </a>
            <nav class="site-navigation" aria-label="Main navigation">
                ${pages.filter(page => primaryPages.has(page.href)).map(page =>
                    `<a class="site-nav-link" href="${page.href}">${page.label}</a>`
                ).join("")}
                <button type="button" class="site-search-trigger" aria-haspopup="dialog" aria-controls="site-search-dialog" aria-label="Search site pages (Ctrl+K or /)">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <circle cx="11" cy="11" r="7"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                    <span class="site-search-label">Search</span>
                    <kbd class="site-search-kbd">/</kbd>
                </button>
                <details class="site-page-menu">
                    <summary>All pages <span aria-hidden="true">⌄</span></summary>
                    <div class="site-page-panel">
                        ${pages.map(page =>
                            `<a href="${page.href}">${page.label}</a>`
                        ).join("")}
                    </div>
                </details>
            </nav>
        </div>`;

    const dialog = document.createElement("div");
    dialog.id = "site-search-dialog";
    dialog.className = "site-search-backdrop";
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.setAttribute("aria-labelledby", "site-search-title");
    dialog.hidden = true;
    dialog.innerHTML = `
        <div class="site-search-modal">
            <div class="site-search-head">
                <label id="site-search-title" for="site-search-input" class="site-search-sr">Search department pages</label>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="11" cy="11" r="7"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <input id="site-search-input" type="search" placeholder="Search pages, labs, calculators, syllabus, contact…" autocomplete="off">
                <button type="button" class="site-search-close" aria-label="Close search">Esc</button>
            </div>
            <ul class="site-search-results" role="listbox" aria-label="Matching pages"></ul>
            <div class="site-search-foot">
                <span>↑↓ Navigate</span>
                <span>↵ Open</span>
                <span>Esc Close</span>
            </div>
        </div>`;

    const body = document.body;
    body.classList.add("site-shell");
    body.querySelectorAll(":scope > nav").forEach(nav => nav.remove());

    Array.from(body.children).forEach(element => {
        if (
            element.tagName === "DIV" &&
            element.classList.contains("hidden") &&
            element.classList.contains("md:flex") &&
            element.classList.contains("border-b")
        ) {
            element.remove();
        }
    });

    header.querySelectorAll("a[href]").forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.setAttribute("aria-current", "page");
        }
    });

    body.insertBefore(header, body.firstChild);
    body.appendChild(dialog);

    // Quick search logic
    const trigger = header.querySelector(".site-search-trigger");
    const closeBtn = dialog.querySelector(".site-search-close");
    const input = dialog.querySelector("#site-search-input");
    const resultsList = dialog.querySelector(".site-search-results");
    let activeIndex = 0;
    let filtered = pages;

    function escapeHtml(str) {
        return str.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    }

    function renderResults(query) {
        const q = query.trim().toLowerCase();
        filtered = q
            ? pages.filter(p =>
                p.label.toLowerCase().includes(q) ||
                p.category.toLowerCase().includes(q) ||
                p.keywords.toLowerCase().includes(q) ||
                p.href.toLowerCase().includes(q)
            )
            : pages;
        activeIndex = 0;
        if (!filtered.length) {
            resultsList.innerHTML = `<li class="site-search-empty">No pages match &ldquo;${escapeHtml(query)}&rdquo;.</li>`;
            return;
        }
        resultsList.innerHTML = filtered.map((p, i) => `
            <li role="option" aria-selected="${i === activeIndex}">
                <a href="${p.href}" class="${i === activeIndex ? "is-active" : ""}" data-idx="${i}">
                    <span class="site-search-item-label">${escapeHtml(p.label)}</span>
                    <span class="site-search-item-cat">${escapeHtml(p.category)}</span>
                </a>
            </li>
        `).join("");
    }

    function setActive(index) {
        if (!filtered.length) return;
        activeIndex = (index + filtered.length) % filtered.length;
        resultsList.querySelectorAll("li[role='option']").forEach((li, i) => {
            li.setAttribute("aria-selected", String(i === activeIndex));
            const a = li.querySelector("a");
            if (a) a.classList.toggle("is-active", i === activeIndex);
        });
        const currentEl = resultsList.querySelectorAll("li[role='option']")[activeIndex];
        if (currentEl) currentEl.scrollIntoView({ block: "nearest" });
    }

    function openSearch() {
        header.querySelectorAll("details[open]").forEach(menu => { menu.open = false; });
        dialog.hidden = false;
        input.value = "";
        renderResults("");
        requestAnimationFrame(() => input.focus());
    }

    function closeSearch() {
        dialog.hidden = true;
        trigger.focus();
    }

    trigger.addEventListener("click", openSearch);
    closeBtn.addEventListener("click", closeSearch);
    dialog.addEventListener("click", event => {
        if (event.target === dialog) closeSearch();
    });
    input.addEventListener("input", () => renderResults(input.value));
    input.addEventListener("keydown", event => {
        if (event.key === "ArrowDown") {
            event.preventDefault();
            setActive(activeIndex + 1);
        } else if (event.key === "ArrowUp") {
            event.preventDefault();
            setActive(activeIndex - 1);
        } else if (event.key === "Enter" && filtered[activeIndex]) {
            event.preventDefault();
            window.location.href = filtered[activeIndex].href;
        }
    });

    document.addEventListener("click", event => {
        if (!header.contains(event.target)) {
            header.querySelectorAll("details[open]").forEach(menu => {
                menu.open = false;
            });
        }
    });

    document.addEventListener("keydown", event => {
        const tag = (document.activeElement && document.activeElement.tagName || "").toLowerCase();
        const isTyping = tag === "input" || tag === "textarea" || tag === "select" || (document.activeElement && document.activeElement.isContentEditable);

        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
            event.preventDefault();
            if (dialog.hidden) openSearch();
            else closeSearch();
            return;
        }
        if (event.key === "/" && !isTyping && dialog.hidden) {
            event.preventDefault();
            openSearch();
            return;
        }
        if (event.key === "Escape") {
            if (!dialog.hidden) {
                closeSearch();
            }
            header.querySelectorAll("details[open]").forEach(menu => {
                menu.open = false;
            });
        }
    });
})();
