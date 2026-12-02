/**
 * Interactive Buyer Reviews (Ulasan Pembeli)
 * Stores submitted buyer reviews in localStorage and supports forwarding to WhatsApp admin.
 */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("review-form");
  const listEl = document.getElementById("reviews-list");
  const countEl = document.getElementById("reviews-count");
  if (!form || !listEl) return;

  const STORAGE_KEY = "mc_buyer_reviews_v1";
  const WA_NUM = "6282131087971";

  const nameInput = document.getElementById("review-name");
  const productSelect = document.getElementById("review-product");
  const textInput = document.getElementById("review-text");
  const ratingInput = document.getElementById("review-rating");
  const starButtons = Array.from(document.querySelectorAll("[data-star-value]"));
  const feedbackEl = document.getElementById("review-feedback");

  function escapeText(value) {
    const div = document.createElement("div");
    div.textContent = String(value ?? "");
    return div.innerHTML;
  }

  function loadReviews() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveReviews(reviews) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }

  function setRating(value) {
    if (ratingInput) ratingInput.value = String(value);
    starButtons.forEach((btn) => {
      const starVal = Number(btn.getAttribute("data-star-value"));
      const active = starVal <= value;
      btn.classList.toggle("is-selected", active);
      btn.setAttribute("aria-checked", String(starVal === value));
    });
  }

  starButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = Number(btn.getAttribute("data-star-value") || 5);
      setRating(val);
      const errRating = document.getElementById("error-review-rating");
      if (errRating) errRating.textContent = "";
    });
  });

  function renderStars(count) {
    const safeCount = Math.max(1, Math.min(5, Number(count) || 5));
    return "★".repeat(safeCount) + "☆".repeat(5 - safeCount);
  }

  function renderReviews() {
    const reviews = loadReviews();

    if (countEl) {
      countEl.textContent =
        reviews.length === 0
          ? "Belum ada ulasan pembeli tersimpan"
          : `Menampilkan ${reviews.length} ulasan pembeli`;
    }

    if (reviews.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state" style="padding:36px 24px;">
          <h3 style="font-size:1.18rem;">Belum Ada Ulasan yang Dipublikasikan</h3>
          <p style="margin-bottom:0;font-size:0.92rem;">Sudah pernah memesan merchandise custom kami? Tulis ulasan pengalaman Anda melalui formulir di samping.</p>
        </div>`;
      return;
    }

    listEl.innerHTML = reviews
      .map(
        (rev) => `
        <article class="review-card">
          <div class="review-card__top">
            <div>
              <div class="review-card__author">${escapeText(rev.name)}</div>
              <div class="review-card__meta">Produk: ${escapeText(rev.product)} · ${escapeText(rev.dateLabel)}</div>
            </div>
            <div class="review-stars" aria-label="Rating ${rev.rating} dari 5 bintang">${renderStars(rev.rating)}</div>
          </div>
          <p class="review-card__text">${escapeText(rev.comment)}</p>
          <div class="review-card__footer">
            <span>Ulasan pembeli tersimpan</span>
            <button type="button" class="review-delete-btn" data-delete-review="${escapeText(rev.id)}">Hapus</button>
          </div>
        </article>`
      )
      .join("");
  }

  listEl.addEventListener("click", (event) => {
    const delBtn = event.target.closest("[data-delete-review]");
    if (!delBtn) return;
    const id = delBtn.getAttribute("data-delete-review");
    const updated = loadReviews().filter((r) => String(r.id) !== String(id));
    saveReviews(updated);
    renderReviews();
  });

  function setError(el, errId, msg) {
    const errEl = document.getElementById(errId);
    if (el) el.classList.toggle("is-invalid", Boolean(msg));
    if (errEl) errEl.textContent = msg || "";
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let valid = true;
    const nameVal = nameInput.value.trim();
    const productVal = productSelect.value.trim();
    const ratingVal = Number(ratingInput.value);
    const textVal = textInput.value.trim();

    if (nameVal.length < 2) {
      setError(nameInput, "error-review-name", "Mohon isi nama atau instansi Anda (minimal 2 karakter).");
      valid = false;
    } else {
      setError(nameInput, "error-review-name", "");
    }

    if (!productVal) {
      setError(productSelect, "error-review-product", "Mohon pilih produk yang pernah Anda pesan.");
      valid = false;
    } else {
      setError(productSelect, "error-review-product", "");
    }

    if (!Number.isFinite(ratingVal) || ratingVal < 1 || ratingVal > 5) {
      setError(null, "error-review-rating", "Mohon pilih rating 1 sampai 5 bintang.");
      valid = false;
    } else {
      setError(null, "error-review-rating", "");
    }

    if (textVal.length < 10) {
      setError(textInput, "error-review-text", "Mohon tulis ulasan minimal 10 karakter.");
      valid = false;
    } else {
      setError(textInput, "error-review-text", "");
    }

    if (!valid) {
      if (feedbackEl) {
        feedbackEl.className = "form-feedback form-feedback--error is-visible";
        feedbackEl.textContent = "Mohon lengkapi kolom ulasan yang masih belum sesuai.";
      }
      return;
    }

    const now = new Date();
    const dateLabel = now.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });

    const newReview = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: nameVal,
      product: productVal,
      rating: ratingVal,
      comment: textVal,
      dateLabel
    };

    const existing = loadReviews();
    existing.unshift(newReview);
    saveReviews(existing);
    renderReviews();

    const waText = [
      "Halo, saya ingin mengirimkan ulasan pembeli Merchandise Custom:",
      `Nama/Instansi: ${nameVal}`,
      `Produk: ${productVal}`,
      `Rating: ${ratingVal}/5`,
      `Ulasan: ${textVal}`
    ].join("\n");
    const waHref = `https://wa.me/${WA_NUM}?text=${encodeURIComponent(waText)}`;

    form.reset();
    setRating(5);

    if (feedbackEl) {
      feedbackEl.className = "form-feedback form-feedback--success is-visible";
      feedbackEl.innerHTML = `Terima kasih! Ulasan Anda sudah ditampilkan di halaman ini. Untuk verifikasi &amp; publikasi resmi oleh admin, Anda juga dapat <a href="${waHref}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:600;">kirim salinan ulasan via WhatsApp</a>.`;
    }
  });

  setRating(5);
  renderReviews();
});
