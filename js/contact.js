/**
 * Contact Form Validation & WhatsApp Message Composer
 */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const feedback = document.getElementById("form-feedback");

  const fields = {
    name: document.getElementById("contact-name"),
    email: document.getElementById("contact-email"),
    whatsapp: document.getElementById("contact-whatsapp"),
    product: document.getElementById("contact-product"),
    quantity: document.getElementById("contact-quantity"),
    message: document.getElementById("contact-message")
  };

  function setError(fieldEl, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (fieldEl) fieldEl.classList.toggle("is-invalid", Boolean(message));
    if (errorEl) errorEl.textContent = message || "";
  }

  function validateForm() {
    let isValid = true;

    const nameVal = fields.name.value.trim();
    if (nameVal.length < 2) {
      setError(fields.name, "error-name", "Mohon isi nama lengkap minimal 2 karakter.");
      isValid = false;
    } else {
      setError(fields.name, "error-name", "");
    }

    const emailVal = fields.email.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(emailVal)) {
      setError(fields.email, "error-email", "Mohon masukkan alamat email yang valid.");
      isValid = false;
    } else {
      setError(fields.email, "error-email", "");
    }

    const waRaw = fields.whatsapp.value.trim().replace(/[\s\-()]/g, "");
    const waRegex = /^(\+?62|0)8[1-9][0-9]{7,11}$/;
    if (!waRegex.test(waRaw)) {
      setError(fields.whatsapp, "error-whatsapp", "Gunakan nomor WhatsApp Indonesia yang valid (contoh: 081234567890).");
      isValid = false;
    } else {
      setError(fields.whatsapp, "error-whatsapp", "");
    }

    const productVal = fields.product.value.trim();
    if (!productVal) {
      setError(fields.product, "error-product", "Mohon pilih kebutuhan produk merchandise.");
      isValid = false;
    } else {
      setError(fields.product, "error-product", "");
    }

    const qtyVal = Number(fields.quantity.value);
    if (!Number.isFinite(qtyVal) || qtyVal < 1) {
      setError(fields.quantity, "error-quantity", "Mohon isi perkiraan jumlah pesanan minimal 1.");
      isValid = false;
    } else {
      setError(fields.quantity, "error-quantity", "");
    }

    const msgVal = fields.message.value.trim();
    if (msgVal.length < 10) {
      setError(fields.message, "error-message", "Mohon tuliskan detail kebutuhan Anda (minimal 10 karakter).");
      isValid = false;
    } else {
      setError(fields.message, "error-message", "");
    }

    return isValid;
  }

  Object.values(fields).forEach((el) => {
    if (!el) return;
    el.addEventListener("input", () => {
      if (el.classList.contains("is-invalid")) {
        validateForm();
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!validateForm()) {
      if (feedback) {
        feedback.className = "form-feedback form-feedback--error is-visible";
        feedback.textContent = "Mohon periksa kembali kolom yang masih belum sesuai sebelum melanjutkan ke WhatsApp.";
      }
      return;
    }

    const composedMessage = [
      "Halo, saya ingin konsultasi mengenai merchandise custom.",
      "",
      `Nama: ${fields.name.value.trim()}`,
      `Email: ${fields.email.value.trim()}`,
      `Nomor WhatsApp: ${fields.whatsapp.value.trim()}`,
      `Kebutuhan Produk: ${fields.product.value.trim()}`,
      `Jumlah Pesanan: ${fields.quantity.value.trim()} pcs`,
      `Pesan: ${fields.message.value.trim()}`
    ].join("\n");

    const waUrl = `https://wa.me/6282131087971?text=${encodeURIComponent(composedMessage)}`;

    if (feedback) {
      feedback.className = "form-feedback form-feedback--success is-visible";
      feedback.innerHTML = `Data formulir telah divalidasi dan pesan WhatsApp Anda siap dikirim. Jika jendela WhatsApp tidak terbuka otomatis, <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:600;">klik di sini untuk membuka WhatsApp</a> dan tekan tombol Kirim.`;
    }

    window.open(waUrl, "_blank", "noopener,noreferrer");
  });
});
