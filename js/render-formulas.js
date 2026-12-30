/* Renders the global slide-out Formula Sheet drawer */
(function () {
  const { esc } = window.ChemRenderHelpers;
  let activeFilter = "all";

  window.ChemRenderFormulas = function (filterKey) {
    if (filterKey) activeFilter = filterKey;
    const sheet = (window.CHEM_DATA && window.CHEM_DATA.formulaSheet) || [];
    const filtersEl = document.getElementById("drawer-filters");
    const bodyEl = document.getElementById("drawer-body");
    if (!filtersEl || !bodyEl) return;

    filtersEl.innerHTML = [
      `<button type="button" class="filter-pill ${activeFilter === "all" ? "active" : ""}" data-fs="all">All</button>`,
      ...sheet.map(
        (g) =>
          `<button type="button" class="filter-pill ${activeFilter === g.id ? "active" : ""}" data-fs="${esc(g.id)}">${esc(g.shortLabel)}</button>`
      ),
    ].join("");

    filtersEl.querySelectorAll("[data-fs]").forEach((btn) => {
      btn.addEventListener("click", () => window.ChemRenderFormulas(btn.dataset.fs));
    });

    const visible = activeFilter === "all" ? sheet : sheet.filter((g) => g.id === activeFilter);
    bodyEl.innerHTML = visible
      .map(
        (g) => `
        <div class="formula-group">
          <h3 class="formula-group-title">${esc(g.title)}</h3>
          ${(g.items || [])
            .map(
              (it) =>
                `<div class="formula-item"><span class="formula-item-label">${esc(it.label)}:</span> ${esc(it.content)}</div>`
            )
            .join("")}
          ${(g.tables || [])
            .map(
              (t) => `
              <div style="margin-top:14px;">
                ${t.title ? `<div style="font-size:12.5px;font-weight:600;color:var(--text-secondary);margin-bottom:8px;">${esc(t.title)}</div>` : ""}
                ${window.ChemRenderHelpers.renderTable(t.headers, t.rows)}
              </div>`
            )
            .join("")}
        </div>
      `
      )
      .join("");

    if (window.ChemRenderMath) window.ChemRenderMath(bodyEl);
  };
})();
