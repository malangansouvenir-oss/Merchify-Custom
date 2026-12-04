/**
 * Catalog Filter, Search, Sort, & Pagination
 * Operates progressively over the initial crawlable HTML cards.
 */
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("catalog-grid");
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll("[data-product-card]"));
  const searchInput = document.getElementById("catalog-search");
  const sortSelect = document.getElementById("catalog-sort");
  const filterButtons = Array.from(document.querySelectorAll("[data-category-filter]"));
  const countLabel = document.getElementById("catalog-count");
  const emptyState = document.getElementById("catalog-empty");
  const resetButton = document.getElementById("catalog-reset");
  const paginationWrap = document.getElementById("catalog-pagination");

  const ITEMS_PER_PAGE = 8;
  let activeCategory = "Semua";
  let searchQuery = "";
  let sortMode = "default";
  let currentPage = 1;

  // Read category query parameter if navigated from mega dropdown or links
  const catSelect = document.getElementById("catalog-category-select");
  const params = new URLSearchParams(window.location.search);
  const initialCategory = params.get("kategori") || params.get("category");
  if (initialCategory && catSelect) {
    const matchedOpt = Array.from(catSelect.options).find(
      (opt) => opt.value.toLowerCase() === initialCategory.toLowerCase()
    );
    if (matchedOpt) {
      activeCategory = matchedOpt.value;
      catSelect.value = matchedOpt.value;
    }
  }
  if (catSelect) {
    catSelect.addEventListener("change", () => {
      activeCategory = catSelect.value;
      currentPage = 1;
      applyFilters();
    });
  }

  function updateFilterPills() {
    filterButtons.forEach((btn) => {
      const isMatch = btn.getAttribute("data-category-filter") === activeCategory;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });
  }

  function renderPagination(totalPages) {
    if (!paginationWrap) return;
    paginationWrap.innerHTML = "";
    if (totalPages <= 1) return;

    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "page-btn";
    prevBtn.textContent = "Sebelumnya";
    prevBtn.disabled = currentPage === 1;
    prevBtn.addEventListener("click", () => {
      currentPage -= 1;
      applyFilters();
      grid.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    paginationWrap.appendChild(prevBtn);

    for (let page = 1; page <= totalPages; page += 1) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `page-btn${page === currentPage ? " is-active" : ""}`;
      btn.textContent = String(page);
      btn.setAttribute("aria-label", `Halaman ${page}`);
      if (page === currentPage) btn.setAttribute("aria-current", "page");
      btn.addEventListener("click", () => {
        currentPage = page;
        applyFilters();
        grid.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      paginationWrap.appendChild(btn);
    }

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "page-btn";
    nextBtn.textContent = "Berikutnya";
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.addEventListener("click", () => {
      currentPage += 1;
      applyFilters();
      grid.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    paginationWrap.appendChild(nextBtn);
  }

  function applyFilters() {
    const query = searchQuery.trim().toLowerCase();

    const filtered = cards.filter((card) => {
      const category = card.getAttribute("data-category") || "";
      const tags = (card.getAttribute("data-tags") || "").split(",");
      const name = (card.getAttribute("data-name") || "").toLowerCase();
      const desc = (card.getAttribute("data-desc") || "").toLowerCase();

      const matchesCategory =
        activeCategory === "Semua" ||
        category.toLowerCase() === activeCategory.toLowerCase() ||
        tags.some((t) => t.trim().toLowerCase() === activeCategory.toLowerCase());

      const matchesQuery =
        !query ||
        name.includes(query) ||
        desc.includes(query) ||
        category.toLowerCase().includes(query);

      return matchesCategory && matchesQuery;
    });

    filtered.sort((a, b) => {
      const nameA = a.getAttribute("data-name") || "";
      const nameB = b.getAttribute("data-name") || "";
      const minA = Number(a.getAttribute("data-min-order") || 0);
      const minB = Number(b.getAttribute("data-min-order") || 0);
      const orderA = Number(a.getAttribute("data-index") || 0);
      const orderB = Number(b.getAttribute("data-index") || 0);

      if (sortMode === "az") return nameA.localeCompare(nameB, "id");
      if (sortMode === "za") return nameB.localeCompare(nameA, "id");
      if (sortMode === "min-asc") return minA - minB;
      return orderA - orderB;
    });

    // Reorder DOM nodes to match sorting
    filtered.forEach((card) => grid.appendChild(card));

    const totalItems = filtered.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE));
    if (currentPage > totalPages) currentPage = 1;

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;

    cards.forEach((card) => card.classList.add("is-hidden"));
    filtered.slice(startIndex, endIndex).forEach((card) => card.classList.remove("is-hidden"));

    if (countLabel) {
      countLabel.textContent = `Menampilkan ${totalItems} produk merchandise custom`;
    }

    if (emptyState) {
      emptyState.classList.toggle("is-hidden", totalItems > 0);
    }

    renderPagination(totalPages);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.getAttribute("data-category-filter") || "Semua";
      currentPage = 1;
      updateFilterPills();
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      searchQuery = event.target.value;
      currentPage = 1;
      applyFilters();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", (event) => {
      sortMode = event.target.value;
      currentPage = 1;
      applyFilters();
    });
  }

  if (resetButton) {
    resetButton.addEventListener("click", () => {
      activeCategory = "Semua";
      searchQuery = "";
      sortMode = "default";
      currentPage = 1;
      if (searchInput) searchInput.value = "";
      if (sortSelect) sortSelect.value = "default";
      updateFilterPills();
      applyFilters();
    });
  }

  updateFilterPills();
  applyFilters();
});

// Sync category dropdown with filter pills
(() => {
  const catSelect = document.getElementById('catalog-category-select');
  if (!catSelect) return;
  catSelect.addEventListener('change', () => {
    const val = catSelect.value;
    const pill = document.querySelector(`[data-category-filter="${val}"]`) || document.querySelector('[data-category-filter="Semua"]');
    if (pill) pill.click();
  });
})();

// Direct category dropdown filter (without horizontal pills)
(() => {
  const catSelect = document.getElementById('catalog-category-select');
  const grid = document.getElementById('catalog-grid');
  const countEl = document.getElementById('catalog-count');
  const emptyEl = document.getElementById('catalog-empty');
  if (!catSelect || !grid) return;

  catSelect.addEventListener('change', () => {
    const val = catSelect.value;
    const cards = Array.from(grid.querySelectorAll('.product-card'));
    let visible = 0;
    cards.forEach((card) => {
      const cat = card.getAttribute('data-category') || '';
      const match = val === 'Semua' || cat.toLowerCase() === val.toLowerCase();
      card.style.display = match ? '' : 'none';
      if (match) visible++;
    });
    if (countEl) countEl.textContent = `Menampilkan ${visible} produk merchandise custom`;
    if (emptyEl) emptyEl.classList.toggle('is-hidden', visible > 0);
  });
})();

// Apply ?kategori=... from URL query parameter on load
(() => {
  const catSelect = document.getElementById('catalog-category-select');
  if (!catSelect) return;
  const params = new URLSearchParams(window.location.search);
  const kat = params.get('kategori');
  if (kat) {
    const matchOpt = Array.from(catSelect.options).find(
      (o) => o.value.toLowerCase() === kat.toLowerCase()
    );
    if (matchOpt) {
      catSelect.value = matchOpt.value;
      catSelect.dispatchEvent(new Event('change'));
    }
  }
})();
