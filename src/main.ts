import { swipe } from "./swipe";
import { stagger } from "animejs";
import { animate, photoSwitcher, reveal } from "./motion";
import { element } from "./dom";
import { dishes } from "./dishes";

const routes = ["menus", "contact", "kitchen", "services"];
const legacy = location.hash.slice(1);
if (document.body.dataset.page === "home" && routes.includes(legacy))
  location.replace(legacy + "/");

const toggle = element<HTMLButtonElement>(".toggle");
const nav = element("#navigation");
function menu(open: boolean) {
  toggle.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("expanded", open);
}
toggle.onclick = () => {
  const open = !nav.classList.contains("expanded");
  menu(open);
  // The links come before the button in the HTML, so start at the first one.
  if (open) element("a", nav).focus();
};
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("expanded")) {
    menu(false);
    toggle.focus();
  }
});
document.addEventListener("click", (event) => {
  if (event.target instanceof Element && !event.target.closest(".toggle"))
    menu(false);
});
document.addEventListener("focusin", (event) => {
  if (event.target instanceof Element && !event.target.closest(".mast"))
    menu(false);
});
matchMedia("(max-width:760px)").addEventListener("change", () => menu(false));
window.addEventListener("pageshow", () => menu(false));

const picture = document.querySelector<HTMLImageElement>("#gallery-image");
if (picture) {
  let index = 0;
  const show = photoSwitcher(picture);
  const caption = element<HTMLAnchorElement>("#gallery-caption");
  const destinations = ["services/", "services/#institutional", "menus/#seasoning"];
  let angle = 0;
  const turn = (step: number) => {
    index = (index + step + dishes.length) % dishes.length;
    const slide = dishes[index];
    let src: string = slide.src;
    if ("files" in slide) {
      // Cover may crop away the sides, so account for the frame height too.
      const width = Math.max(
        picture.clientWidth,
        picture.clientHeight * slide.ratio,
      );
      const target = width * window.devicePixelRatio;
      src = slide.files.find((file) => file.width >= target)?.src ?? src;
    }
    show(src, slide.alt, null, () => {
      caption.textContent = slide.caption;
      caption.href = destinations[index];
      element("#plate-count").textContent = `${index + 1} / ${dishes.length}`;
      angle += step * 45;
      animate(".seal svg:first-child", {
        rotate: angle,
        duration: 610,
        ease: "outCubic",
      });
      animate(caption, { y: [5, 0], duration: 360, ease: "outCubic" });
    });
  };
  document
    .querySelectorAll<HTMLButtonElement>("[data-step]")
    .forEach((button) => {
      button.onclick = () => turn(Number(button.dataset.step));
    });
  const frame = element<HTMLElement>(".hero-photo");
  swipe(frame, turn);
  frame.onkeydown = (event) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      turn(event.key === "ArrowRight" ? 1 : -1);
    }
  };
  animate(".seal", {
    scale: [0.8, 1],
    rotate: [-23, -10],
    duration: 1050,
    ease: "outExpo",
  });
}
const form = document.querySelector<HTMLFormElement>("#inquiry");
if (form) {
  const select = element<HTMLSelectElement>("select", form);
  const nameField = element<HTMLInputElement>("input", form);
  const notes = element<HTMLTextAreaElement>("#notes", form);
  const labels: Record<string, string> = {
    meals: "Age groups, meals per day and delivery location",
    seniors: "Location, meal needs and delivery schedule",
    truck: "Date, location and guest count",
    space: "Date, guest count and indoor or outdoor space",
    dining: "How can we help with your visit?",
    events: "Date, venue, guest count and menu ideas",
    seasoning: "Quantity and preferred date",
    other: "How can we help?",
  };
  const service = new URLSearchParams(location.search).get("service");
  if (service && Object.hasOwn(labels, service)) select.value = service;
  const meal = new URLSearchParams(location.search).get("meal");
  const topics = new Map([
    ["breakfast", "breakfast"],
    ["lunch", "lunch or dinner"],
    ["school", "school meals"],
  ]);
  const topic = topics.get(meal ?? "");
  if (topic && service === "meals" && !notes.value)
    notes.value = "I’m interested in " + topic + ". ";
  const draft = element("#draft");
  function refresh() {
    element("#notes-label").textContent = labels[select.value];
    draft.hidden = true;
    nameField.setCustomValidity("");
    notes.setCustomValidity("");
  }
  refresh();
  form.oninput = refresh;
  form.onsubmit = (event) => {
    event.preventDefault();
    if (!nameField.value.trim()) {
      nameField.setCustomValidity("Please enter your name.");
      nameField.reportValidity();
      return;
    }
    if (!notes.value.trim()) {
      notes.setCustomValidity("Please include a few details for the kitchen.");
      notes.reportValidity();
      return;
    }
    const name = nameField.value.trim();
    const subject = select.selectedOptions[0].textContent || "Catering inquiry";
    const message = `Hello AtoZ,\n\nI’m interested in the following service: ${subject}.\n\n${notes.value.trim()}\n\nThank you,\n${name}`;
    element("p", draft).textContent = message;
    element<HTMLAnchorElement>("a", draft).href =
      `mailto:atozcateringhouse@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    draft.hidden = false;
    element("h2", draft).focus();
  };
}

if (!location.hash && scrollY < 20)
  animate("h1 > span,h1 > em,.page-title h1,.lead,.actions", {
    opacity: [0.6, 1],
    y: [16, 0],
    delay: stagger(65),
    duration: 730,
    ease: "outCubic",
  });
reveal("[data-reveal]");
