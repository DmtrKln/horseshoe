// Слайдер изображений в секции «О компании» (страница about)
const Swiper = window.Swiper;
const aboutSlider = document.querySelector(".about-company__slider");

if (aboutSlider && Swiper) {
  new Swiper(aboutSlider, {
    slidesPerView: 1,
    spaceBetween: 16,
    loop: true,
    pagination: {
      el: ".about-company__pagination",
      clickable: true,
    },
  });
}
