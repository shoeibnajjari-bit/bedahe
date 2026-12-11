(() => {
  "use strict";

  const chips = document.querySelectorAll(".filter-chip");
  const cards = document.querySelectorAll(".product-card");
  const search = document.getElementById("product-search");

  const filterProducts = () => {
    const active = document.querySelector(".filter-chip.active")?.dataset.filter || "all";
    const term = (search?.value || "").trim().toLocaleLowerCase("fa");
    cards.forEach((card) => {
      const categoryMatch = active === "all" || card.dataset.category === active;
      const nameMatch = !term || (card.dataset.name || "").toLocaleLowerCase("fa").includes(term);
      card.classList.toggle("is-hidden", !(categoryMatch && nameMatch));
    });
  };

  chips.forEach((chip) => chip.addEventListener("click", () => {
    chips.forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");
    filterProducts();
  }));
  search?.addEventListener("input", filterProducts);

  const sidebar = document.querySelector(".admin-sidebar");
  const menuToggle = document.querySelector(".admin-menu-toggle");
  menuToggle?.addEventListener("click", () => sidebar?.classList.toggle("is-open"));
  sidebar?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => sidebar.classList.remove("is-open")));

  const toast = document.querySelector(".admin-toast");
  document.querySelectorAll("[data-demo-action]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!toast) return;
      toast.textContent = `«${button.dataset.demoAction}» در نسخه نمایشی است و هنوز به پایگاه داده متصل نیست.`;
      toast.classList.add("show");
      window.clearTimeout(window.__bedaheToastTimer);
      window.__bedaheToastTimer = window.setTimeout(() => toast.classList.remove("show"), 2800);
    });
  });
})();