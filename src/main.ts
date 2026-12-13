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
  toggle.textContent = open ? "Close" : "Menu";
  nav.classList.toggle("expanded", open);
}
toggle.onclick = () => menu(!nav.classList.contains("expanded"));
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
  const caption = element("#gallery-caption");
  document
    .querySelectorAll<HTMLButtonElement>("[data-step]")
    .forEach((button) => {
      button.onclick = () => {
        index =
          (index + Number(button.dataset.step) + dishes.length) % dishes.length;
        const slide = dishes[index];
        let src: string = slide.src;
        if ("files" in slide) {
          // Cover may crop away the sides, so account for the frame height too.
          const width = Math.max(picture.clientWidth, picture.clientHeight * slide.ratio);
          const target = width * window.devicePixelRatio;
          src = slide.files.find((file) => file.width >= target)?.src ?? src;
        }
        show(src, slide.alt, null, () => {
          caption.textContent = slide.caption;
          animate(caption, { y: [5, 0], duration: 360, ease: "outCubic" });
        });
      };
    });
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
  const notes = element<HTMLTextAreaElement>("#notes", form);
  const labels: Record<string, string> = {
    meals: "Age groups, meals per day and delivery location",
    community: "Program, location, headcount and schedule",
    events: "Date, venue, guest count and menu ideas",
    seasoning: "Quantity and preferred date",
    other: "How can we help?",
  };
  const service = new URLSearchParams(location.search).get("service");
  if (service && Object.hasOwn(labels, service)) select.value = service;
  const draft = element("#draft");
  function refresh() {
    element("#notes-label").textContent = labels[select.value];
    draft.hidden = true;
    notes.setCustomValidity("");
  }
  refresh();
  form.oninput = refresh;
  form.onsubmit = (event) => {
    event.preventDefault();
    if (!notes.value.trim()) {
      notes.setCustomValidity("Please include a few details for the kitchen.");
      notes.reportValidity();
      return;
    }
    const name = element<HTMLInputElement>("input", form).value.trim();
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
    delay: stagger(85),
    duration: 730,
    ease: "outCubic",
  });
reveal("[data-reveal]");
