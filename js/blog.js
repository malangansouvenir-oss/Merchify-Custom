/**
 * Blog Search & Category Filter
 * Operates progressively over crawlable HTML article cards.
 */
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("blog-grid");
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll("[data-article-card]"));
  const searchInput = document.getElementById("blog-search");
  const filterButtons = Array.from(document.querySelectorAll("[data-blog-filter]"));
  const countLabel = document.getElementById("blog-count");
  const emptyState = document.getElementById("blog-empty");
  const resetButton = document.getElementById("blog-reset");

  let activeCategory = "Semua";
  let searchQuery = "";

  function updatePills() {
    filterButtons.forEach((btn) => {
      const isActive = btn.getAttribute("data-blog-filter") === activeCategory;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  function applyBlogFilters() {
    const query = searchQuery.trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const category = card.getAttribute("data-category") || "";
      const title = (card.getAttribute("data-title") || "").toLowerCase();
      const excerpt = (card.getAttribute("data-excerpt") || "").toLowerCase();

      const matchesCategory =
        activeCategory === "Semua" ||
        category.toLowerCase() === activeCategory.toLowerCase();

      const matchesQuery =
        !query ||
        title.includes(query) ||
        excerpt.includes(query) ||
        category.toLowerCase().includes(query);

      const isVisible = matchesCategory && matchesQuery;
      card.classList.toggle("is-hidden", !isVisible);
      if (isVisible) visibleCount += 1;
    });

    if (countLabel) {
      countLabel.textContent = `Menampilkan ${visibleCount} artikel edukasi & inspirasi`;
    }

    if (emptyState) {
      emptyState.classList.toggle("is-hidden", visibleCount > 0);
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.getAttribute("data-blog-filter") || "Semua";
      updatePills();
      applyBlogFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      searchQuery = event.target.value;
      applyBlogFilters();
    });
  }

  if (resetButton) {
    resetButton.addEventListener("click", () => {
      activeCategory = "Semua";
      searchQuery = "";
      if (searchInput) searchInput.value = "";
      updatePills();
      applyBlogFilters();
    });
  }

  updatePills();
  applyBlogFilters();
});
