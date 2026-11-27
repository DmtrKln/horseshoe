const Swiper = window.Swiper;
const projectsSlider = document.querySelector(".projects__slider");

if (projectsSlider && Swiper) {
  new Swiper(projectsSlider, {
    slidesPerView: 1,
    spaceBetween: 24,
    watchOverflow: true,
    loop: true,
    navigation: {
      prevEl: ".projects__arrow--prev",
      nextEl: ".projects__arrow--next",
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
      },
      993: {
        slidesPerView: 3,
      },
    },
  });
}
