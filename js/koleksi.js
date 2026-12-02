/**
 * Koleksi Category Filter & Accessible Lightbox Modal
 */
document.addEventListener("DOMContentLoaded", () => {
  const gallery = document.getElementById("collection-grid");
  if (!gallery) return;

  const cards = Array.from(gallery.querySelectorAll("[data-collection-card]"));
  const filterButtons = Array.from(document.querySelectorAll("[data-collection-filter]"));
  const countLabel = document.getElementById("collection-count");

  const lightbox = document.getElementById("collection-lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCategory = document.getElementById("lightbox-category");
  const lbTitle = document.getElementById("lightbox-title");
  const lbDesc = document.getElementById("lightbox-desc");
  const lbWaBtn = document.getElementById("lightbox-wa-btn");
  const lbCloseBtn = document.getElementById("lightbox-close");
  const lbPrevBtn = document.getElementById("lightbox-prev");
  const lbNextBtn = document.getElementById("lightbox-next");

  let activeCategory = "Semua";
  let visibleCards = [...cards];
  let currentIndex = 0;
  let lastFocusedTrigger = null;

  function applyCollectionFilter() {
    visibleCards = cards.filter((card) => {
      const cat = card.getAttribute("data-category") || "";
      const match =
        activeCategory === "Semua" ||
        cat.toLowerCase() === activeCategory.toLowerCase();
      card.classList.toggle("is-hidden", !match);
      return match;
    });

    if (countLabel) {
      countLabel.textContent = `Menampilkan ${visibleCards.length} koleksi inspirasi merchandise`;
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.getAttribute("data-collection-filter") || "Semua";
      filterButtons.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle("is-active", isCurrent);
        b.setAttribute("aria-pressed", String(isCurrent));
      });
      applyCollectionFilter();
    });
  });

  function renderLightboxItem(index) {
    if (!visibleCards.length) return;
    currentIndex = (index + visibleCards.length) % visibleCards.length;
    const card = visibleCards[currentIndex];

    const imgSrc = card.getAttribute("data-image") || "";
    const imgAlt = card.getAttribute("data-alt") || "";
    const category = card.getAttribute("data-category") || "";
    const title = card.getAttribute("data-title") || "";
    const desc = card.getAttribute("data-description") || "";

    if (lbImg) {
      lbImg.src = imgSrc;
      lbImg.alt = imgAlt;
    }
    if (lbCategory) lbCategory.textContent = category;
    if (lbTitle) lbTitle.textContent = title;
    if (lbDesc) lbDesc.textContent = desc;
    if (lbWaBtn) {
      lbWaBtn.setAttribute("data-wa-product", title);
      const waText = `Halo, saya tertarik dengan koleksi ${title}. Saya ingin konsultasi mengenai produk ini.`;
      lbWaBtn.href = `https://wa.me/6282131087971?text=${encodeURIComponent(waText)}`;
    }
  }

  function openLightbox(card) {
    if (!lightbox) return;
    lastFocusedTrigger = document.activeElement;
    const idx = visibleCards.indexOf(card);
    renderLightboxItem(idx >= 0 ? idx : 0);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (lbCloseBtn) lbCloseBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  cards.forEach((card) => {
    card.addEventListener("click", () => openLightbox(card));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(card);
      }
    });
  });

  if (lbCloseBtn) lbCloseBtn.addEventListener("click", closeLightbox);
  if (lbPrevBtn) lbPrevBtn.addEventListener("click", () => renderLightboxItem(currentIndex - 1));
  if (lbNextBtn) lbNextBtn.addEventListener("click", () => renderLightboxItem(currentIndex + 1));

  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (!lightbox || !lightbox.classList.contains("is-open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") renderLightboxItem(currentIndex - 1);
    if (event.key === "ArrowRight") renderLightboxItem(currentIndex + 1);
  });

  applyCollectionFilter();
});
