const Swiper = window.Swiper;
const reviewsSlider = document.querySelector(".reviews__cards");

if (reviewsSlider && Swiper) {
  const arrows = document.querySelectorAll(".reviews__arrow");

  new Swiper(reviewsSlider, {
    slidesPerView: 1,
    spaceBetween: 16,
    navigation: {
      prevEl: arrows[0],
      nextEl: arrows[1],
    },
    pagination: {
      el: ".reviews__pagination",
      clickable: true,
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
        spaceBetween: 24,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 24,
      },
    },
  });
}
