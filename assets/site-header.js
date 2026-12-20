(() => {
    const pages = [
        { href: "index.html", label: "Department Home" },
        { href: "department_calendar.html", label: "Academic Calendar" },
        { href: "faculty.html", label: "Faculty Directory" },
        { href: "labs.html", label: "Laboratories" },
        { href: "placement.html", label: "Placements & Careers" },
        { href: "student_portal.html", label: "Student Portal" },
        { href: "alumni.html", label: "Alumni Network" },
        { href: "consultancy.html", label: "Consultancy Services" },
        { href: "bvisor.html", label: "Bvisor Startup" },
        { href: "magazine.html", label: "Civiverse Magazine" },
        { href: "erace.html", label: "ERACE Association" },
        { href: "faceatp.html", label: "FACEAT&P Chapter" },
        { href: "civiliic.html", label: "Innovation Cell (IIC)" },
        { href: "livic.html", label: "Civerse 2025 Release" },
        { href: "trail.html", label: "Civerse 2025 Experience" },
    ];

    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const primaryPages = new Set([
        "index.html",
        "department_calendar.html",
        "faculty.html",
        "labs.html",
        "placement.html",
    ]);

    const header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML = `
        <div class="site-header-inner">
            <a class="site-brand" href="index.html">
                <img src="assets/favilogo.png" alt="" width="44" height="44">
                <span class="site-brand-copy">
                    <strong>PET Engineering College</strong>
                    <span>Department of Civil Engineering</span>
                </span>
            </a>
            <nav class="site-navigation" aria-label="Main navigation">
                ${pages.filter(page => primaryPages.has(page.href)).map(page =>
                    `<a class="site-nav-link" href="${page.href}">${page.label}</a>`
                ).join("")}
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

    document.addEventListener("click", event => {
        if (!header.contains(event.target)) {
            header.querySelectorAll("details[open]").forEach(menu => {
                menu.open = false;
            });
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            header.querySelectorAll("details[open]").forEach(menu => {
                menu.open = false;
            });
        }
    });
})();
