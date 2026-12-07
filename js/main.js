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

  // 4. Hero Background Video Autoplay, Readiness & Pause/Play Toggle
  const heroVideo = document.getElementById("hero-bg-video");
  const heroVideoToggle = document.getElementById("hero-video-toggle");
  if (heroVideo && heroVideoToggle) {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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

    if (prefersReduced) {
      heroVideo.pause();
      syncToggleUi(true);
    } else {
      if (heroVideo.readyState >= 2) {
        tryAutoplay();
      } else {
        heroVideo.addEventListener("loadeddata", tryAutoplay, { once: true });
        heroVideo.addEventListener("canplay", tryAutoplay, { once: true });
      }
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
