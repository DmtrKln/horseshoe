const bookNow = document.querySelector(".bunnert__book-now");

document.addEventListener("click", (events) => {
  const bunnertBookBtn = events.target.closest(".bunnert__book-btn");
  if (bunnertBookBtn) {
    bookNow.classList.toggle("active");
  } else if (!events.target.closest(".bunnert__book-now")) {
    bookNow.classList.remove("active");
  }
});

const closeAllDropdowns = () => {
  document
    .querySelectorAll(".bunnert__dropdown.active")
    .forEach((d) => d.classList.remove("active"));
  document
    .querySelectorAll(".bunnert__book-now-column.open")
    .forEach((c) => c.classList.remove("open"));
};

document.querySelectorAll(".bunnert__book-now-column").forEach((column) => {
  const trigger = column.querySelector(".bunnert__field");
  const dropdown = column.querySelector(".bunnert__dropdown");
  const valueSpan = trigger?.querySelector("span");
  if (!trigger || !dropdown) return;

  trigger.addEventListener("click", () => {
    const isOpen = dropdown.classList.contains("active");
    closeAllDropdowns();
    if (!isOpen) {
      dropdown.classList.add("active");
      column.classList.add("open");
    }
  });

  dropdown.addEventListener("click", (e) => {
    const li = e.target.closest("li");
    const day = e.target.closest(".bunnert__calendar-day");

    if (li) {
      const text = li.querySelector("span")?.textContent.trim();
      if (text && valueSpan) valueSpan.textContent = text;
      dropdown
        .querySelectorAll("li")
        .forEach((x) => x.classList.remove("selected"));
      li.classList.add("selected");
      closeAllDropdowns();
    } else if (day) {
      const text = day.getAttribute("data-date");
      if (text && valueSpan) valueSpan.textContent = text;
      dropdown
        .querySelectorAll(".bunnert__calendar-day")
        .forEach((x) => x.classList.remove("selected"));
      day.classList.add("selected");
      closeAllDropdowns();
    }
  });
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".bunnert__book-now-column")) {
    closeAllDropdowns();
  }
});

if (document.querySelector(".slider__wrapp")) {
  new Swiper(".slider__wrapp", {
    loop: true,
    spaceBetween: 100,
    slidesPerView: 1,
    pagination: {
      el: ".slider__pagination",
      clickable: true,
      bulletClass: "slider__bullet",
      bulletActiveClass: "slider__bullet--active",
      renderBullet: (index, className) =>
        `<span class="${className}">${index + 1}</span>`,
    },
  });
}

Fancybox.bind("[data-fancybox]", {
  Toolbar: {
    display: ["counter", "zoom", "colose"],
  },
  Thumbs: {
    autoStart: false,
  },
});
