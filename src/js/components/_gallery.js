// Галерея на странице «О нас»:
// - Fancybox (лайтбокс по клику) на всех разрешениях
// - Swiper только на мобилке (<=576px), на десктопе — обычная CSS-сетка
const Fancybox = window.Fancybox;
const Swiper = window.Swiper;

// биндим все галереи с data-fancybox (группы: "gallery", "works" и т.д.)
if (Fancybox) {
  Fancybox.bind("[data-fancybox]", {});
}

const gallerySlider = document.querySelector(".gallery__slider");

if (gallerySlider && Swiper) {
  let swiper = null;
  const mq = window.matchMedia("(max-width: 576px)");

  const toggleSwiper = (e) => {
    if (e.matches) {
      if (!swiper) {
        swiper = new Swiper(gallerySlider, {
          slidesPerView: 1,
          spaceBetween: 12,
          pagination: {
            el: ".gallery__pagination",
            clickable: true,
          },
        });
      }
    } else if (swiper) {
      swiper.destroy(true, true);
      swiper = null;
    }
  };

  toggleSwiper(mq);
  mq.addEventListener("change", toggleSwiper);
}
