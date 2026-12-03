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

  // 3. FAQ Accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const button = item.querySelector(".faq-question");
    if (!button) return;
    button.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");
      item.classList.toggle("is-open", willOpen);
      button.setAttribute("aria-expanded", String(willOpen));
    });
  });

  // 4. Hero Background Video Pause/Play Toggle & Reduced Motion Support
  const heroVideo = document.getElementById("hero-bg-video");
  const heroVideoToggle = document.getElementById("hero-video-toggle");
  if (heroVideo && heroVideoToggle) {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      heroVideo.pause();
      heroVideoToggle.textContent = "Putar Video";
      heroVideoToggle.setAttribute("aria-pressed", "true");
    }

    heroVideoToggle.addEventListener("click", () => {
      if (heroVideo.paused) {
        heroVideo.play().catch(() => {});
        heroVideoToggle.textContent = "Jeda Video";
        heroVideoToggle.setAttribute("aria-pressed", "false");
      } else {
        heroVideo.pause();
        heroVideoToggle.textContent = "Putar Video";
        heroVideoToggle.setAttribute("aria-pressed", "true");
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
