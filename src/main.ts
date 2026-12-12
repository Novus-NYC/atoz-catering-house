import { stagger } from "animejs";
import { animate, photoSwitcher, reveal } from "./motion";
import { element } from "./dom";

interface KitchenSlide {
  src: string;
  alt: string;
  caption: string;
}
const slides: KitchenSlide[] = [
  {
    src: "assets/885f815586f74d2493ca39e56aa770dd-bfc88fb7490d5fe4.jpg",
    alt: "A chef carrying two freshly plated meals from the kitchen",
    caption: "Ready to serve",
  },
  {
    src: "assets/8f4f45_62c023d537484b22b06dac7d50716688-mv2-f6b2d48aaab87bb7.jpeg",
    alt: "A stack of French toast with berries and butter",
    caption: "French toast & berries",
  },
  {
    src: "assets/8f4f45_9f3399ec06a740839280c699a724c7fa-mv2-e5f86183c3f12070.jpg",
    alt: "Fresh herbs and wooden spoons filled with spices",
    caption: "From the spice shelf",
  },
];

const picture = element<HTMLImageElement>("#gallery-image");
const caption = element("#gallery-caption");
const count = element("#gallery-count");
const controls = element(".gallery-controls");
const seal = element(".seal");
let current = 0;
const changePicture = photoSwitcher(picture);
controls.hidden = false;

const formatNumber = (value: number) => String(value).padStart(2, "0");
controls.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest<HTMLButtonElement>("button[data-step]");
  if (!button) return;
  const direction = Number(button.dataset.step);
  current = (current + direction + slides.length) % slides.length;
  const slide = slides[current];
  const number = current;
  changePicture(slide.src, slide.alt, null, () => {
    caption.textContent = slide.caption;
    count.textContent =
      formatNumber(number + 1) + " / " + formatNumber(slides.length);
    animate(caption, { y: [3, 0], duration: 340, ease: "outCubic" });
    animate(seal, {
      rotate: number * 18 + "deg",
      duration: 560,
      ease: "outCubic",
    });
  });
});

// Only run the opening treatment at the top. Deep links stay still.
if (!window.location.hash && window.scrollY < 20) {
  animate(document.querySelectorAll("h1 span"), {
    y: [14, 0],
    opacity: [0.35, 1],
    duration: 680,
    delay: stagger(95),
    ease: "outCubic",
  });
  animate(seal, {
    rotate: [-23, 0],
    scale: [0.84, 1],
    duration: 920,
    ease: "outExpo",
  });
}

reveal(
  ".kitchen-copy, .menu-grid article, .dietary, .services-intro, .contact-links",
);
