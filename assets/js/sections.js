(() => {
  "use strict";

  const slides = Array.from(document.querySelectorAll(".slide"));
  const progress = document.querySelector(".slider-progress span");
  const current = document.querySelector(".slider-counter b");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (slides.length > 1 && !reduceMotion) {
    let active = 0;
    const duration = 5200;
    const showSlide = (index) => {
      slides.forEach((slide, i) => slide.classList.toggle("is-active", i === index));
      if (current) current.textContent = String(index + 1).padStart(2, "0").replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);
      if (progress) {
        progress.style.transition = "none";
        progress.style.width = "0";
        requestAnimationFrame(() => requestAnimationFrame(() => {
          progress.style.transition = `width ${duration}ms linear`;
          progress.style.width = "100%";
        }));
      }
    };
    showSlide(active);
    window.setInterval(() => {
      active = (active + 1) % slides.length;
      showSlide(active);
    }, duration);
  }

  document.querySelectorAll(".demo-form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const feedback = form.querySelector(".form-feedback");
      if (feedback) feedback.textContent = "این فرم در نسخه نمایشی است؛ اتصال و ارسال اطلاعات در مرحله داینامیک‌سازی انجام می‌شود.";
      form.reset();
    });
  });

  const year = document.getElementById("current-year");
  if (year) year.textContent = new Intl.NumberFormat("fa-IR").format(new Date().getFullYear());
})();