function renderAppLayout(activePage) {
  const data = typeof getSchoolData === "function" ? getSchoolData() : { schoolName: "Funto Academy", term: "First Term", session: "2026/2027" };

  const navItems = [
    { id: "home", label: "Portal Home", icon: "bi-house-door-fill", href: "index.html" },
    { id: "admin", label: "Admin Dashboard", icon: "bi-shield-lock-fill", href: "admin.html" },
    { id: "teacher", label: "Teacher Upload", icon: "bi-pencil-square", href: "teacher.html" },
    { id: "parent", label: "Parent Results", icon: "bi-file-earmark-check-fill", href: "parent.html" }
  ];

  const linksHtml = navItems
    .map(
      item => `
      <a href="${item.href}" class="sidebar-link ${activePage === item.id ? "active" : ""}">
        <i class="bi ${item.icon}"></i>
        <span>${item.label}</span>
      </a>`
    )
    .join("");

  // 1. Inject Sidebar ONLY on inner pages (not on landing page)
  const navMount = document.getElementById("app-navigation");
  if (navMount && activePage !== "home") {
    navMount.innerHTML = `
      <aside class="app-sidebar d-none d-lg-flex flex-column no-print">
        <div class="sidebar-brand p-3 border-bottom border-secondary border-opacity-25">
          <a href="index.html" class="text-white text-decoration-none fw-bold d-flex align-items-center gap-2 fs-5">
            <span class="brand-icon-box"><i class="bi bi-mortarboard-fill"></i></span>
            <span>FuntoSchool</span>
          </a>
        </div>

        <nav class="flex-grow-1 p-3 d-flex flex-column gap-1">
          <div class="sidebar-section-label">QUICK NAVIGATION</div>
          ${linksHtml}
        </nav>

        <div class="p-3 border-top border-secondary border-opacity-25">
          <button class="btn btn-warning btn-sm w-100 fw-semibold rounded-3" onclick="resetDemoData()">
            <i class="bi bi-arrow-counterclockwise me-1"></i> Reset Demo Data
          </button>
        </div>
      </aside>

      <div class="offcanvas offcanvas-start bg-dark text-white no-print" tabindex="-1" id="mobileSidebar">
        <div class="offcanvas-header border-bottom border-secondary border-opacity-25">
          <h5 class="offcanvas-title fw-bold d-flex align-items-center gap-2">
            <span class="brand-icon-box"><i class="bi bi-mortarboard-fill"></i></span>
            <span>FuntoSchool</span>
          </h5>
          <button type="button" class="btn-close btn-close-white" data-bs-dismiss="offcanvas"></button>
        </div>
        <div class="offcanvas-body d-flex flex-column justify-content-between">
          <nav class="d-flex flex-column gap-1">
            ${linksHtml}
          </nav>
          <button class="btn btn-warning btn-sm w-100 fw-semibold mt-4" onclick="resetDemoData()">
            <i class="bi bi-arrow-counterclockwise me-1"></i> Reset Demo Data
          </button>
        </div>
      </div>
    `;
  }

  // 2. Inject Top School Logo Header
  const headerMount = document.getElementById("app-header");
  if (headerMount) {
    const mobileMenuBtn = activePage !== "home"
      ? `<button class="btn btn-outline-dark btn-sm d-lg-none" type="button" data-bs-toggle="offcanvas" data-bs-target="#mobileSidebar">
           <i class="bi bi-list fs-5"></i>
         </button>`
      : "";

    const resetBtn = activePage === "home"
      ? `<button class="btn btn-outline-secondary btn-sm rounded-3" onclick="resetDemoData()">
           <i class="bi bi-arrow-counterclockwise me-1"></i> Reset Demo
         </button>`
      : "";

    headerMount.innerHTML = `
      <header class="bg-white border-bottom py-3 px-4 sticky-top shadow-sm no-print">
        <div class="d-flex align-items-center justify-content-between">
          <div class="d-flex align-items-center gap-3">
            ${mobileMenuBtn}
            <a href="index.html" class="text-decoration-none text-dark d-flex align-items-center gap-2">
              <div class="school-logo-badge">
                <i class="bi bi-mortarboard-fill"></i>
              </div>
              <div>
                <div class="fw-bold lh-1" style="font-size: 1.05rem;">${data.schoolName}</div>
                <small class="text-muted" style="font-size: 0.75rem;">Excellence in Character & Learning</small>
              </div>
            </a>
          </div>

          <div class="d-flex align-items-center gap-2">
            <span class="badge bg-light text-dark border rounded-pill px-3 py-2 d-none d-sm-inline-block">
              <i class="bi bi-calendar3 me-1 text-primary"></i> ${data.term} • ${data.session}
            </span>
            ${resetBtn}
          </div>
        </div>
      </header>
    `;
  }

  // 3. Inject Bottom Copyright Footer ("Built by FNT")
  const footerMount = document.getElementById("app-footer");
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="app-footer bg-white border-top py-3 px-4 mt-auto no-print">
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 small text-muted">
          <div>&copy; 2026 <strong>${data.schoolName}</strong>. All rights reserved.</div>
          <div>Built by <strong class="text-dark">FNT</strong></div>
        </div>
      </footer>
    `;
  }
}