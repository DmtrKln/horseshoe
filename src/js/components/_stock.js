const Swiper = window.Swiper;
const stockCards = document.querySelector(".stock__cards");

if (stockCards && Swiper) {
  new Swiper(stockCards, {
    slidesPerView: 1,
    spaceBetween: 16,
    watchOverflow: true,
    navigation: {
      prevEl: ".stock__arrow-left",
      nextEl: ".stock__arrow-right",
    },
    pagination: {
      el: ".stock__pagination",
      clickable: true,
      bulletClass: "stock__bullet",
      bulletActiveClass: "stock__bullet--active",
      renderBullet: (index, className) =>
        `<span class="${className}">${index + 1}</span>`,
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
        spaceBetween: 24,
      },
      993: {
        slidesPerView: 3,
        spaceBetween: 24,
      },
      1200: {
        slidesPerView: 4,
        spaceBetween: 24,
      },
    },
  });
}
