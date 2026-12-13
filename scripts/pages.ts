import { drawing, stamp } from "./illustrations";
import { page } from "./render";
import { chef, delivery, dishes, fruit, spices } from "../src/dishes";

const brand = `<a class="brand" href="~/" aria-label="AtoZ Catering House home"><svg viewBox="0 0 252 84" aria-hidden="true"><use href="~/site/atoz.svg#logo"></use></svg></a>`;
const links = [
  ["menus", "Menus"],
  ["services", "Services"],
  ["kitchen", "Our kitchen"],
];
const contact = `<a href="mailto:atozcateringhouse@gmail.com">atozcateringhouse@gmail.com</a>
<a href="tel:+19178568683">917-856-8683</a>
<address>199-21 Murdock Avenue<br>St. Albans, NY 11412</address>`;

function render(
  slug: string,
  title: string,
  description: string,
  content: string,
) {
  const navigation = links
    .map(
      ([route, text]) =>
        `<a href="~/${route}/" ${slug === route ? 'aria-current="page"' : ""}>${text}</a>`,
    )
    .join("\n");
  page(
    slug,
    title,
    description,
    `<header class="mast">
  <div class="wrap flex items-center justify-between">
    ${brand}
    <button class="toggle" aria-controls="navigation" aria-expanded="false">Menu</button>
    <nav id="navigation" aria-label="Main navigation">${navigation}<a class="mobile-only" href="~/contact/">Contact</a></nav>
    <a class="button" href="~/contact/" ${slug === "contact" ? 'aria-current="page"' : ""}>Plan catering <span aria-hidden="true">↗</span></a>
  </div>
</header>
<main id="main">${content}</main>
<footer><div class="wrap">
  <div class="foot-grid grid">
    <div>${brand}<p>St. Albans, Queens · Since 2008</p></div>
    <nav aria-label="Footer">${navigation}<a href="~/contact/">Contact</a></nav>
    <div class="details">${contact}</div>
  </div>
  <div class="foot-tail"><details><summary>Business identity notice</summary><p>AtoZ Catering House does not sell ice cream or operate ice cream trucks. If someone uses our name to offer these services, please contact our kitchen directly.</p></details><a href="https://novusnyc.org">Made by Novus</a></div>
</div></footer>`,
  );
}

const credentials = `<ul class="credentials"><li>Minority &amp; women owned</li><li>CACFP approved vendor</li><li>DOE approved vendor</li></ul>`;
function photoTag(
  photo: typeof chef,
  alt: string,
  sizes: string,
  lazy = false,
) {
  const srcset = photo.files
    .map(({ width, src }) => `~/${src} ${width}w`)
    .join(", ");
  return `<img width="${photo.files.at(-1)!.width}" height="${Math.round(photo.files.at(-1)!.width / photo.ratio)}" src="~/${photo.src}" alt="${alt}" srcset="${srcset}" sizes="${sizes}"${lazy ? ' loading="lazy"' : ""}>`;
}

const splitSizes = "(max-width: 760px) 100vw, max(50vw, min(65vw, 1020px))";
const seasoning = `<section class="seasoning split" id="seasoning">
  ${photoTag(spices, dishes[2].alt, splitSizes, true)}
  <div data-reveal><h2>Our house jerk seasoning</h2><p>Fresh Caribbean herbs and traditional Jamaican spices give our mild blend its flavor. Try it on chicken, pork or seafood. We take small and large orders.</p>
  <a class="link" href="~/contact/?service=seasoning">Ask about seasoning ↗</a></div>
</section>`;

render(
  "",
  "Catering in Queens, New York",
  "Scratch-made meals for New York schools, community programs and celebrations. Based in St. Albans, Queens since 2008.",
  `
<section class="hero split">
  <div class="intro">
    <p class="eyebrow">St. Albans, Queens</p>
    <h1><span>Catering</span> <span>with a little</span> <em>Queens soul.<svg aria-hidden="true" viewBox="0 0 276 17"><path d="M3 14 Q118 -3 273 7 Q209 6 148 13"/></svg></em></h1>
    <p class="lead">Home-cooked meals for New York’s schools, community programs and celebrations.</p>
    <div class="actions"><a class="button" href="~/menus/">Explore menus <span aria-hidden="true">→</span></a><a class="link" href="~/services/">Our services</a></div>
  </div>
  <figure class="hero-photo relative">
    <div class="image-box"><img id="gallery-image" width="1254" height="1254" srcset="~/site/jerk-896.avif 896w, ~/site/jerk-1254.avif 1254w" sizes="(max-width:760px) 100vw, max(50vw, 500px)" src="~/${dishes[0].src}" fetchpriority="high" alt="${dishes[0].alt}"></div>
    ${stamp}
    <figcaption><div class="plate-note"><span id="plate-count" aria-hidden="true">01 / 04</span><a id="gallery-caption" aria-live="polite" href="~/menus/">${dishes[0].caption}</a></div>
    <div class="controls"><button data-step="-1" aria-label="Previous kitchen photo">←</button><button data-step="1" aria-label="Next kitchen photo">→</button></div></figcaption>
  </figure>
</section>
${credentials}
<section class="wrap block-pad home-services">
  <div data-reveal><h2>Who’s at<br>your table?</h2><p>From a classroom of little eaters to a room full of relatives, we plan around the people you’re feeding.</p></div>
  <div class="choices" data-reveal>
    <a href="~/services/#schools">${drawing("schools")}Schools &amp; daycare <span>↗</span></a>
    <a href="~/services/#community">${drawing("community")}Community programs <span>↗</span></a>
    <a href="~/services/#events">${drawing("events")}Private &amp; corporate events <span>↗</span></a>
  </div>
</section>`,
);

const menuItems = [
  [
    "Breakfast",
    "Start with French toast, butter and fresh berries. Tell us what time your group sits down for breakfast.",
    dishes[1].src,
    "French toast with berries",
  ],
  [
    "Lunch &amp; dinner",
    "Ask for mild jerk chicken with rice and peas, plantains and a side of mixed greens with seasonal fruit.",
    "site/mixed-greens.webp",
    "Mixed greens with strawberries, mandarins and olives",
  ],
  [
    "Little appetites",
    "Ask about wraps, sliced fruit and vegetables for school lunch. We also make baby food with organic ingredients and no preservatives.",
    "site/school-lunch.webp",
    "School lunches with fresh fruit and vegetables",
  ],
];

function menuPhoto(src: string, alt: string) {
  const base = src.replace(/\.webp$/, "");
  return `<img src="~/${src}" alt="${alt}" width="1448" height="1086"
    srcset="~/${base}-640.webp 640w, ~/${base}-960.webp 960w, ~/${src} 1448w"
    sizes="(max-width: 760px) 89vw, min(27.67vw, 473px)">`;
}

render(
  "menus",
  "Menus & dietary options",
  "Plan a breakfast, lunch, dinner or snack menu with the St. Albans kitchen. Explore dietary options for your group.",
  `
<div class="wrap block-pad">
  <header class="page-title"><h1>On the menu</h1><p>Every menu starts with your group. Here are a few ways to fill a plate.</p></header>
  <section aria-label="Meal ideas" class="plates grid">${menuItems.map(([title, copy, src, alt], i) => `<article data-reveal><div class="serving">${menuPhoto(src, alt)}</div><h2>${title}</h2><p>${copy}</p><a class="link" href="~/contact/?service=meals&amp;meal=${["breakfast", "lunch", "school"][i]}">Ask about ${["breakfast", "lunch or dinner", "school meals"][i]} ↗</a></article>`).join("")}</section>
</div>
<section class="green"><div class="wrap block-pad home-services">
  <h2>Dietary options</h2>
  <div data-reveal><p>We offer halal-certified, vegetarian, gluten-free and organic menus. Pious, Ltd. prepares certified kosher meals under the supervision of the Five Towns &amp; Far Rockaway VAAD.</p><p>Share your group’s dietary needs with the kitchen when you inquire.</p>
  <a href="~/contact/?service=meals" class="button">Plan your menu ↗</a></div>
</div></section>
${seasoning}`,
);

const services = [
  [
    "schools",
    "Schools &amp; daycare",
    "We cook and deliver daily meals for daycare centers, charter schools, DOE schools and CACFP programs. On-site meal service is also available.",
    "Tell us your age groups, meal periods and daily headcount.",
    "meals",
    fruit,
    "Fruit and vegetables arranged in a rainbow-colored heart",
  ],
  [
    "community",
    "Community programs",
    "We deliver daily meals to senior centers. For DHS residential programs, a professional chef and kitchen staff can manage your kitchen and cook on site.",
    "Let us know your location, service schedule and whether you need on-site staff.",
    "community",
    delivery,
    "Loading boxes for delivery",
  ],
  [
    "events",
    "Private &amp; corporate events",
    "Bring everyone together at home, at the office or in an event space. We’ll plan a menu for your family celebration or company gathering.",
    "Start with your date, venue and estimated guest count.",
    "events",
    chef,
    dishes[3].alt,
  ],
] as const;
render(
  "services",
  "Catering services",
  "Daily meal delivery, on-site kitchen management and special event catering across New York.",
  `
<header class="page-title wrap"><h1>Catering services</h1><p>Choose daily delivery, a staffed kitchen or a meal for one special occasion.</p></header>
<div class="wrap services">${services
    .map(
      ([
        id,
        title,
        copy,
        tip,
        service,
        photo,
        alt,
      ]) => `<section id="${id}" class="service" data-reveal>
${photoTag(photo, alt, "(max-width: 760px) 100vw, min(40vw, 676px)", id !== "schools")}<div>${drawing(id)}<h2>${title}</h2><p>${copy}</p><p>${tip}</p><a class="link" href="~/contact/?service=${service}">Start an inquiry ↗</a></div>
</section>`,
    )
    .join("")}</div>`,
);

render(
  "kitchen",
  "Our kitchen",
  "Meet the St. Albans catering kitchen cooking for New Yorkers since 2008. Learn about our roots and house seasoning.",
  `
<section class="split kitchen"><div class="intro"><h1>Rooted in <em>St. Albans.</em></h1>
<p>We opened AtoZ Catering House in 2008 in Queens. Our kitchen cooks for New Yorkers at every age, from a baby’s first foods to lunches at the neighborhood senior center.</p>
<p>For residential programs, our chefs can cook on site. For schools and daycare centers, we prepare meals each day and deliver them to your door.</p>
<p>We’re a minority- and women-owned business certified by the New York &amp; New Jersey Minority Supplier Development Council.</p>
<a class="link" href="~/services/">See who we serve ↗</a></div>
${photoTag(chef, dishes[3].alt, splitSizes)}</section>
${credentials}${seasoning}`,
);

render(
  "contact",
  "Contact the kitchen",
  "Plan catering with AtoZ in St. Albans. Call 917-856-8683 or prepare a menu request for the kitchen.",
  `
<section class="wrap block-pad home-services contact">
<div><h1>Let’s <em>talk food.</em></h1><p>Call our Queens kitchen or draft a request here. You’ll review it and send it from your email app.</p><div class="details">${contact}</div></div>
<form id="inquiry">
  <div class="ticket"><span>Kitchen inquiry</span><span>St. Albans, NY</span></div>
  <label>Your name<input name="name" autocomplete="name" required maxlength="80" pattern=".*\\S.*"></label>
  <label>What are you planning?<select name="service">
    <option value="meals">School or daycare meals</option><option value="community">Community meal service</option><option value="events">A special event</option><option value="seasoning">A jerk seasoning order</option><option value="other">Other catering request</option>
  </select></label>
  <label id="notes-label" for="notes">Tell us about your group</label><textarea required id="notes" name="notes" rows="5" maxlength="900"></textarea>
  <button class="button" type="submit">Prepare email →</button>
  <div id="draft" hidden><h2 tabindex="-1">Your request</h2><p></p><a class="link">Open email app ↗</a></div>
</form></section>`,
);

render(
  "404",
  "Page not found",
  "Find catering menus and services in Queens.",
  `
<section class="missing wrap">
  <p>404</p><div><h1>Off the <em>menu.</em></h1>
  <p>We couldn’t find that page. Take a look at what the kitchen is serving.</p>
  <a class="button" href="~/menus/">Explore menus <span>→</span></a></div>
</section>`,
);
