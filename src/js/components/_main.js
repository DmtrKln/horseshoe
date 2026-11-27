const scrollToSection = () => {
  const section = window.location.hash.slice(1);
  if (section) {
    document.getElementsByClassName(section)[0]?.scrollIntoView();
  }
};

window.addEventListener("load", scrollToSection);
window.addEventListener("hashchange", scrollToSection);

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    if (link.getAttribute("href") === "#") {
      event.preventDefault();
      return;
    }

    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
      return;
    if (link.hash === window.location.hash) scrollToSection();
  });
});

const bannerSwiper = document.querySelector(".bunnert .swiper");

if (bannerSwiper && window.Swiper) {
  new window.Swiper(bannerSwiper, {
    loop: true,
    allowTouchMove: false,
    a11y: false,
    autoplay: { delay: 4000, disableOnInteraction: false },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
      bulletElement: "button",
    },
  });
}

const menuSlider = document.querySelector(".home-menu__slider");

if (menuSlider && window.Swiper) {
  const smallTablet = window.matchMedia("(max-width: 768px)");
  let menuSwiper;

  const updateMenuSlider = () => {
    if (smallTablet.matches) {
      menuSwiper = new window.Swiper(menuSlider, {
        spaceBetween: 16,
        loop: true,
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
          bulletElement: "button",
        },
      });
    } else {
      menuSwiper?.destroy(true, true);
    }
  };

  smallTablet.addEventListener("change", updateMenuSlider);
  updateMenuSlider();
}

const offers = document.querySelector(".home-offers");

if (offers && window.Swiper) {
  new window.Swiper(offers.querySelector(".swiper"), {
    spaceBetween: 24,
    loop: true,
    navigation: {
      prevEl: offers.querySelector(".home-offers__nav button:first-child"),
      nextEl: offers.querySelector(".home-offers__nav button:last-child"),
    },
  });
}

const menuCards = document.querySelector(".menu__slider");
const moreDishes = document.querySelector(".menu__actions > a:first-child");

moreDishes?.addEventListener("click", (event) => {
  if (window.matchMedia("(max-width: 768px)").matches && !menuCards.classList.contains("expanded")) {
    event.preventDefault();
    menuCards.classList.add("expanded");
  }
});

const faqQuestions = document.querySelectorAll(".home-faq__question");

faqQuestions.forEach((question) => {
  question.addEventListener("click", () => {
    const opening = !question.parentElement.classList.contains("active");

    faqQuestions.forEach((item) => {
      item.parentElement.classList.toggle(
        "active",
        opening && item === question,
      );
    });
  });
});
