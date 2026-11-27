document.querySelectorAll(".home-request__map").forEach((map) => {
  const overlay = map.querySelector("button");
  const frame = map.querySelector("iframe");

  const setMapActive = (active) => {
    map.classList.toggle("is-active", active);
    frame.tabIndex = active ? 0 : -1;
  };

  overlay.addEventListener("click", (event) => {
    setMapActive(true);
    if (event.detail === 0) frame.focus();
  });

  document.addEventListener("click", (event) => {
    if (!map.contains(event.target)) setMapActive(false);
  });

  map.addEventListener("mouseleave", () => {
    if (window.matchMedia("(min-width: 768px)").matches) setMapActive(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && map.classList.contains("is-active")) {
      setMapActive(false);
      overlay.focus();
    }
  });
});
