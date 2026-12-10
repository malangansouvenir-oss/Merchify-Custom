/**
 * Global Navigation, WhatsApp Integration, FAQ Accordion, & Reveal Animations
 */

const WHATSAPP_NUMBER = "6282131087971";

function contactWhatsApp(productName = "") {
  const message = productName
    ? `Halo, saya tertarik dengan ${productName}. Saya ingin konsultasi mengenai produk ini.`
    : "Halo, saya ingin konsultasi mengenai layanan merchandise custom. Bisa mendapatkan informasi produk dan harga?";

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

window.contactWhatsApp = contactWhatsApp;

document.addEventListener("DOMContentLoaded", () => {
  // 0. Sticky Header Scroll State on Home Page
  const siteHeader = document.querySelector(".site-header");
  if (siteHeader && document.body.classList.contains("page-home")) {
    const syncHeaderScroll = () => {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 40);
    };
    syncHeaderScroll();
    window.addEventListener("scroll", syncHeaderScroll, { passive: true });
  }

  // 1. Mobile Navigation Drawer
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const mobileNav = document.querySelector("[data-mobile-nav]");

  if (menuToggle && mobileNav) {
    const closeMenu = () => {
      mobileNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileNav.classList.contains("is-open")) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  // 2. Dynamic WhatsApp Buttons ([data-wa-product])
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-wa-product]");
    if (!trigger) return;
    event.preventDefault();
    const productName = trigger.getAttribute("data-wa-product") || "";
    contactWhatsApp(productName);
  });

  // 3. FAQ Accordion (Exclusive Single Open per group)
  document.querySelectorAll(".faq-list").forEach((group) => {
    const items = Array.from(group.querySelectorAll(".faq-item"));
    let activeIndex = null;

    items.forEach((item, idx) => {
      const button = item.querySelector(".faq-question");
      if (!button) return;
      item.classList.remove("is-open");
      button.setAttribute("aria-expanded", "false");

      button.addEventListener("click", () => {
        if (activeIndex === idx) {
          item.classList.remove("is-open");
          button.setAttribute("aria-expanded", "false");
          activeIndex = null;
        } else {
          items.forEach((other, oIdx) => {
            if (oIdx !== idx) {
              other.classList.remove("is-open");
              const otherBtn = other.querySelector(".faq-question");
              if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
            }
          });
          item.classList.add("is-open");
          button.setAttribute("aria-expanded", "true");
          activeIndex = idx;
        }
      });
    });
  });

  // 4. Hero Background Video Responsive Source, Autoplay & Pause/Play Toggle
  const heroVideo = document.getElementById("hero-bg-video");
  const heroVideoToggle = document.getElementById("hero-video-toggle");
  if (heroVideo && heroVideoToggle) {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobileMq = window.matchMedia("(max-width: 767px)");
    const syncToggleUi = (isPaused) => {
      heroVideoToggle.textContent = isPaused ? "Putar Video" : "Jeda Video";
      heroVideoToggle.setAttribute("aria-pressed", isPaused ? "true" : "false");
    };

    const tryAutoplay = () => {
      if (prefersReduced) {
        heroVideo.pause();
        syncToggleUi(true);
        return;
      }
      heroVideo.muted = true;
      const playPromise = heroVideo.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => syncToggleUi(false))
          .catch(() => syncToggleUi(true));
      }
    };

    const applyResponsiveVideoSource = () => {
      const desktopSrc = heroVideo.dataset.srcDesktop || "assets/videos/hero-intro.mp4";
      const mobileSrc = heroVideo.dataset.srcMobile || desktopSrc;
      const targetSrc = mobileMq.matches ? mobileSrc : desktopSrc;
      if (heroVideo.getAttribute("src") === targetSrc) return;
      heroVideo.setAttribute("src", targetSrc);
      heroVideo.load();
      if (!prefersReduced) {
        heroVideo.addEventListener("canplay", tryAutoplay, { once: true });
      }
    };

    applyResponsiveVideoSource();
    if (typeof mobileMq.addEventListener === "function") {
      mobileMq.addEventListener("change", applyResponsiveVideoSource);
    }

    if (prefersReduced) {
      heroVideo.pause();
      syncToggleUi(true);
    }

    heroVideoToggle.addEventListener("click", () => {
      if (heroVideo.paused) {
        heroVideo.play().then(() => syncToggleUi(false)).catch(() => syncToggleUi(true));
      } else {
        heroVideo.pause();
        syncToggleUi(true);
      }
    });
  }

  // 5. Intersection Observer for subtle reveal animations
  const revealElements = document.querySelectorAll(".reveal");
  if (revealElements.length > 0) {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealElements.forEach((el) => el.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
      );
      revealElements.forEach((el) => observer.observe(el));
    }
  }
});

// Single-open FAQ accordion
document.querySelectorAll('.faq-list details, details.faq-item').forEach((el) => {
  el.addEventListener('toggle', () => {
    if (!el.open) return;
    const parent = el.closest('.faq-list') || el.parentElement;
    if (!parent) return;
    parent.querySelectorAll('details[open]').forEach((other) => {
      if (other !== el) other.open = false;
    });
  });
});

// Exclusive Single-Open FAQ Accordion with smooth height & opacity animation
(() => {
  document.querySelectorAll('.faq-list').forEach((group) => {
    const items = Array.from(group.querySelectorAll('details.faq-item'));
    let activeIndex = -1;

    const closeItem = (item) => {
      const answer = item.querySelector('.faq-answer');
      const summary = item.querySelector('summary');
      if (item._faqTimer) {
        clearTimeout(item._faqTimer);
        item._faqTimer = null;
      }
      if (summary) summary.setAttribute('aria-expanded', 'false');
      if (answer) {
        answer.style.maxHeight = answer.scrollHeight + 'px';
        requestAnimationFrame(() => {
          answer.style.maxHeight = '0px';
          answer.style.opacity = '0';
        });
        item._faqTimer = setTimeout(() => {
          item.removeAttribute('open');
          item._faqTimer = null;
        }, 320);
      } else {
        item.removeAttribute('open');
      }
    };

    const openItem = (item) => {
      const answer = item.querySelector('.faq-answer');
      const summary = item.querySelector('summary');
      if (item._faqTimer) {
        clearTimeout(item._faqTimer);
        item._faqTimer = null;
      }
      item.setAttribute('open', '');
      if (summary) summary.setAttribute('aria-expanded', 'true');
      if (answer) {
        answer.style.maxHeight = '0px';
        answer.style.opacity = '0';
        requestAnimationFrame(() => {
          answer.style.maxHeight = answer.scrollHeight + 'px';
          answer.style.opacity = '1';
        });
      }
    };

    items.forEach((item, idx) => {
      const summary = item.querySelector('summary');
      if (!summary) return;
      summary.setAttribute('aria-expanded', 'false');
      item.removeAttribute('open');

      summary.addEventListener('click', (e) => {
        e.preventDefault();
        if (activeIndex === idx) {
          closeItem(item);
          activeIndex = -1;
        } else {
          items.forEach((other, oIdx) => {
            if (oIdx !== idx && (other.hasAttribute('open') || activeIndex === oIdx)) {
              closeItem(other);
            }
          });
          openItem(item);
          activeIndex = idx;
        }
      });
    });
  });
})();

// Separate click toggle for Katalog mega dropdown arrow button
(() => {
  const mega = document.querySelector('.nav-item--mega');
  const toggleBtn = document.querySelector('.nav-mega-toggle');
  if (!mega || !toggleBtn) return;

  toggleBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    const isOpen = mega.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', (e) => {
    if (!mega.contains(e.target)) {
      mega.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    }
  });
})();

// Privacy Policy Active TOC Indicator
(() => {
  const tocLinks = document.querySelectorAll('.privacy-toc__link');
  const sections = document.querySelectorAll('.privacy-section[id]');
  if (tocLinks.length === 0 || sections.length === 0 || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          tocLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-20% 0px -65% 0px' }
  );
  sections.forEach((sec) => observer.observe(sec));
})();

// Cara Order Interactive Stepper (Beranda)
(() => {
  const stepper = document.querySelector('[data-order-stepper]');
  if (!stepper) return;

  const steps = [
    {
      num: '01',
      title: 'Pilih Produk',
      desc: 'Tentukan jenis barang dan perkiraan jumlah yang dibutuhkan dari halaman Catalog.'
    },
    {
      num: '02',
      title: 'Kirim Logo & Diskusi',
      desc: 'Kirim logo atau konsep acara lewat WhatsApp untuk pilih bahan dan teknik cetak.'
    },
    {
      num: '03',
      title: 'Cek Mockup & Deal',
      desc: 'Pastikan tampilan preview desain, jumlah, dan estimasi pengerjaan sudah sesuai.'
    },
    {
      num: '04',
      title: 'Produksi & Kirim',
      desc: 'Barang kami produksi, dicek kerapiannya, lalu dikirim ke alamat Anda.'
    }
  ];

  const tabs = Array.from(stepper.querySelectorAll('.order-stepper__tab'));
  const body = document.getElementById('order-step-body');
  const numEl = document.getElementById('order-step-num');
  const progressEl = document.getElementById('order-step-progress');
  const titleEl = document.getElementById('order-step-title');
  const descEl = document.getElementById('order-step-desc');
  const prevBtn = document.getElementById('order-prev');
  const nextBtn = document.getElementById('order-next');
  const ctaBtn = document.getElementById('order-cta');
  let current = 0;

  const renderStep = (index) => {
    current = Math.max(0, Math.min(steps.length - 1, index));
    const step = steps[current];

    tabs.forEach((tab, i) => {
      const isActive = i === current;
      tab.classList.toggle('is-active', isActive);
      tab.classList.toggle('is-completed', i < current);
      tab.setAttribute('aria-selected', String(isActive));
    });

    if (body) body.classList.add('is-switching');
    window.setTimeout(() => {
      if (numEl) numEl.textContent = step.num;
      if (progressEl) progressEl.textContent = `Langkah ${current + 1} dari ${steps.length}`;
      if (titleEl) titleEl.textContent = step.title;
      if (descEl) descEl.textContent = step.desc;
      if (body) body.classList.remove('is-switching');
    }, 120);

    if (prevBtn) prevBtn.disabled = current === 0;
    const isLast = current === steps.length - 1;
    if (nextBtn) nextBtn.classList.toggle('is-hidden', isLast);
    if (ctaBtn) ctaBtn.classList.toggle('is-hidden', !isLast);
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => renderStep(i));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = (i + 1) % steps.length;
        tabs[next].focus();
        renderStep(next);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = (i - 1 + steps.length) % steps.length;
        tabs[prev].focus();
        renderStep(prev);
      }
    });
  });

  if (prevBtn) prevBtn.addEventListener('click', () => renderStep(current - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => renderStep(current + 1));
})();

// Galeri Saka Dynamic Renderer & Lightbox (Beranda)
(() => {
  const container = document.querySelector('[data-gallery-container]');
  const lb = document.getElementById('home-gallery-lightbox');
  const data = Array.isArray(window.SAKA_GALLERY_DATA) ? window.SAKA_GALLERY_DATA : [];
  if (!container || data.length === 0) return;

  data.forEach((entry, idx) => {
    const variant = (idx % 8) + 1;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `editorial-gallery__item editorial-gallery__item--${variant} reveal is-visible`;
    btn.setAttribute('data-gallery-item', '');
    btn.dataset.index = String(idx);
    btn.dataset.src = entry.image || '';
    btn.dataset.caption = entry.description || entry.title || '';
    btn.setAttribute('aria-label', `Perbesar foto ${entry.title || entry.alt || 'Galeri Saka'}`);

    const img = document.createElement('img');
    img.src = entry.image || '';
    img.alt = entry.alt || entry.title || 'Foto Galeri Saka';
    img.loading = 'lazy';
    img.addEventListener('error', () => {
      btn.remove();
    });

    const caption = document.createElement('span');
    caption.className = 'editorial-gallery__caption';
    caption.textContent = entry.title || '';

    btn.appendChild(img);
    if (entry.title) btn.appendChild(caption);
    container.appendChild(btn);
  });

  if (!lb) return;
  const imgEl = document.getElementById('gallery-lb-img');
  const capEl = document.getElementById('gallery-lb-caption');
  const closeBtn = document.getElementById('gallery-lb-close');
  const prevBtn = document.getElementById('gallery-lb-prev');
  const nextBtn = document.getElementById('gallery-lb-next');
  let activeIdx = 0;
  let touchStartX = 0;

  const getItems = () => Array.from(container.querySelectorAll('[data-gallery-item]'));

  const show = (idx) => {
    const items = getItems();
    if (items.length === 0) return;
    activeIdx = (idx + items.length) % items.length;
    const item = items[activeIdx];
    if (imgEl) {
      imgEl.src = item.dataset.src || '';
      imgEl.alt = item.dataset.caption || 'Foto Galeri Saka';
    }
    if (capEl) capEl.textContent = item.dataset.caption || '';
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    lb.hidden = true;
    document.body.style.overflow = '';
  };

  container.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-gallery-item]');
    if (!btn) return;
    const items = getItems();
    const idx = items.indexOf(btn);
    if (idx !== -1) show(idx);
  });

  if (closeBtn) closeBtn.addEventListener('click', close);
  if (prevBtn) prevBtn.addEventListener('click', () => show(activeIdx - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => show(activeIdx + 1));

  lb.addEventListener('click', (e) => {
    if (e.target === lb) close();
  });

  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(activeIdx - 1);
    else if (e.key === 'ArrowRight') show(activeIdx + 1);
  });

  lb.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  lb.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 45) show(dx > 0 ? activeIdx - 1 : activeIdx + 1);
  }, { passive: true });
})();

// Testimoni Pelanggan Dynamic Renderer (Beranda)
(() => {
  const container = document.querySelector('[data-testimonials-container]');
  const raw = Array.isArray(window.SAKA_TESTIMONIALS_DATA) ? window.SAKA_TESTIMONIALS_DATA : [];
  if (!container || raw.length === 0) return;

  const items = raw
    .filter((item) => item && item.isActive !== false)
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  items.forEach((item, idx) => {
    const variant = (idx % 6) + 1;
    const card = document.createElement('article');
    card.className = `testimonial-card testimonial-card--${variant} reveal is-visible`;

    const media = document.createElement('div');
    media.className = 'testimonial-card__media';
    const img = document.createElement('img');
    img.src = item.productImage || '';
    img.alt = `${item.productName || 'Produk'} - ${item.customerName || 'Pelanggan Saka'}`;
    img.loading = 'lazy';
    media.appendChild(img);

    const body = document.createElement('div');
    body.className = 'testimonial-card__body';

    const quote = document.createElement('span');
    quote.className = 'testimonial-card__quote-mark';
    quote.setAttribute('aria-hidden', 'true');
    quote.textContent = '“';
    body.appendChild(quote);

    const review = document.createElement('p');
    review.className = 'testimonial-card__review';
    review.textContent = item.review || '';
    body.appendChild(review);

    if (typeof item.rating === 'number' && item.rating > 0) {
      const stars = document.createElement('div');
      stars.className = 'testimonial-card__stars';
      stars.setAttribute('aria-label', `${item.rating} dari 5 bintang`);
      stars.textContent = '★'.repeat(Math.min(5, item.rating));
      body.appendChild(stars);
    }

    const meta = document.createElement('div');
    meta.className = 'testimonial-card__meta';

    const customer = document.createElement('h3');
    customer.className = 'testimonial-card__customer';
    customer.textContent = item.customerName || '';
    meta.appendChild(customer);

    const product = document.createElement('p');
    product.className = 'testimonial-card__product';
    product.textContent = item.productName || '';
    meta.appendChild(product);

    if (item.productDescription) {
      const desc = document.createElement('p');
      desc.className = 'testimonial-card__desc';
      desc.textContent = item.productDescription;
      meta.appendChild(desc);
    }

    body.appendChild(meta);
    card.appendChild(media);
    card.appendChild(body);
    container.appendChild(card);
  });
})();

// Mobile Bottom Sheet Picker for #review-product
(() => {
  const selectEl = document.getElementById('review-product');
  if (!selectEl) return;

  const isMobile = () => window.matchMedia('(max-width: 767px)').matches;
  let backdrop = null;

  const closeSheet = () => {
    if (!backdrop) return;
    backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
    window.setTimeout(() => {
      if (backdrop) backdrop.hidden = true;
    }, 220);
  };

  const buildSheet = () => {
    if (backdrop) return backdrop;
    backdrop = document.createElement('div');
    backdrop.id = 'review-product-sheet';
    backdrop.className = 'review-sheet-backdrop';
    backdrop.hidden = true;
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', 'Pilih Produk');

    const sheet = document.createElement('div');
    sheet.className = 'review-sheet';

    const header = document.createElement('div');
    header.className = 'review-sheet__header';

    const title = document.createElement('h3');
    title.className = 'review-sheet__title';
    title.textContent = 'Pilih Produk';

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'review-sheet__close';
    closeBtn.setAttribute('aria-label', 'Tutup pilihan produk');
    closeBtn.innerHTML = '&times;';
    closeBtn.addEventListener('click', closeSheet);

    header.appendChild(title);
    header.appendChild(closeBtn);

    const list = document.createElement('div');
    list.className = 'review-sheet__list';

    Array.from(selectEl.options).forEach((opt) => {
      if (!opt.value) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'review-sheet__option';
      btn.dataset.value = opt.value;
      btn.textContent = opt.textContent;
      btn.addEventListener('click', () => {
        selectEl.value = opt.value;
        selectEl.dispatchEvent(new Event('change', { bubbles: true }));
        closeSheet();
      });
      list.appendChild(btn);
    });

    sheet.appendChild(header);
    sheet.appendChild(list);
    backdrop.appendChild(sheet);
    document.body.appendChild(backdrop);

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeSheet();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && backdrop && !backdrop.hidden) closeSheet();
    });

    return backdrop;
  };

  const openSheet = () => {
    const el = buildSheet();
    const currentVal = selectEl.value;
    el.querySelectorAll('.review-sheet__option').forEach((btn) => {
      btn.classList.toggle('is-selected', btn.dataset.value === currentVal);
    });
    el.hidden = false;
    document.body.style.overflow = 'hidden';
    window.requestAnimationFrame(() => el.classList.add('is-open'));
  };

  selectEl.addEventListener('mousedown', (e) => {
    if (!isMobile()) return;
    e.preventDefault();
    selectEl.blur();
    openSheet();
  });

  selectEl.addEventListener('touchstart', (e) => {
    if (!isMobile()) return;
    e.preventDefault();
    selectEl.blur();
    openSheet();
  }, { passive: false });
})();
