document.querySelectorAll(".nav-toggle").forEach((toggle) => {
  const links = toggle.closest(".site-nav")?.querySelector(".site-nav__links");
  if (!links) return;

  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen);
  });
});
