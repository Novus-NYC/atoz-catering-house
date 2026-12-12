(() => {
  "use strict";
  const { animate, photoSwitcher, reveal } = window.siteMotion;
  const slides = [
    {
      src: "assets/885f815586f74d2493ca39e56aa770dd-bfc88fb7490d5fe4.jpg",
      alt: "A chef carrying two freshly plated meals from the kitchen",
      caption: "Ready to serve"
    },
    {
      src: "assets/8f4f45_62c023d537484b22b06dac7d50716688-mv2-f6b2d48aaab87bb7.jpeg",
      alt: "A stack of French toast with berries and butter",
      caption: "French toast & berries"
    },
    {
      src: "assets/8f4f45_9f3399ec06a740839280c699a724c7fa-mv2-e5f86183c3f12070.jpg",
      alt: "Fresh herbs and wooden spoons filled with spices",
      caption: "From the spice shelf"
    }
  ];

  const picture = document.querySelector("#gallery-image");
  const caption = document.querySelector("#gallery-caption");
  const count = document.querySelector("#gallery-count");
  const controls = document.querySelector(".gallery-controls");
  const seal = document.querySelector(".seal");
  let current = 0;
  const changePicture = photoSwitcher(picture);
  controls.hidden = false;

  const formatNumber = value => String(value).padStart(2, "0");
  controls.addEventListener("click", event => {
    const button = event.target.closest("button[data-step]");
    if (!button) return;
    const direction = Number(button.dataset.step);
    current = (current + direction + slides.length) % slides.length;
    const slide = slides[current];
    const number = current;
    changePicture(slide.src, slide.alt, null, () => {
      caption.textContent = slide.caption;
      count.textContent = formatNumber(number + 1) + " / " + formatNumber(slides.length);
      animate(caption, { y: [3, 0], duration: 340, ease: "outCubic" });
      animate(seal, { rotate: (number * 18) + "deg", duration: 560, ease: "outCubic" });
    });
  });

  // Only run the opening treatment at the top. Deep links stay still.
  if (!window.location.hash && window.scrollY < 20) {
    animate(document.querySelectorAll("h1 span"), {
      y: [14, 0], opacity: [0.35, 1], duration: 680,
      delay: (_element, index) => index * 95, ease: "outCubic"
    });
    animate(seal, { rotate: [-23, 0], scale: [0.84, 1], duration: 920, ease: "outExpo" });
  }

  reveal(".kitchen-copy, .menu-grid article, .dietary, .services-intro, .contact-links");
})();
