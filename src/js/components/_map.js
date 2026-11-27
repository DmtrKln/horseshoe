if (document.querySelector(".map")) {
  const mapContainer = document.querySelectorAll(".map");

  mapContainer.forEach((mapEl) => {
    const overlay = mapEl.querySelector(".contact__overlay");

    function lockMap() {
      overlay.classList.remove("hidden");
    }

    function unlockMap() {
      overlay.classList.add("hidden");
    }

    overlay.addEventListener("click", unlockMap);

    document.addEventListener("click", (e) => {
      if (!mapEl.contains(e.target)) {
        lockMap();
      }
    });

    mapEl.addEventListener("mouseleave", () => {
      if (window.innerWidth >= 768) {
        lockMap();
      }
    });
  });
}
