const header = document.querySelector(".header");
const burger = header?.querySelector(".header__burger");
const mobileMenu = header?.querySelector(".header__mobile");
const banner = document.querySelector(".bunnert");

if (burger && mobileMenu) {
  const setMenuOpen = (open) => {
    header.classList.toggle("menu-open", open);
    mobileMenu.inert = !open;
    document.body.classList.toggle("overflow", open);
  };

  burger.addEventListener("click", () => setMenuOpen(mobileMenu.inert));
  mobileMenu.querySelectorAll("a, button").forEach((item) => {
    item.addEventListener("click", () => setMenuOpen(false));
  });
  header.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !mobileMenu.inert) {
      setMenuOpen(false);
      burger.focus();
    }
  });
  window.matchMedia("(max-width: 1024px)").addEventListener("change", (event) => {
    if (!event.matches) setMenuOpen(false);
  });
  const updateHeader = () => {
    header.classList.toggle("scrolled", window.scrollY >= 10);
    if (banner) header.classList.toggle("white", banner.getBoundingClientRect().bottom <= 0);
  };

  window.addEventListener("scroll", updateHeader, { passive: true });
  window.addEventListener("resize", updateHeader);
  updateHeader();
}
