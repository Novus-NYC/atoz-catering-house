import { arrow, drawing, stamp } from "./illustrations";
import { page } from "./render";
import { chef, delivery, dishes, spices } from "../src/dishes";

const brand = `<a class="brand" href="~/" aria-label="AtoZ Catering House home"><img src="~/site/client-logo.png" width="160" height="97" alt="AtoZ Catering House"></a>`;
const links = [
  ["", "Home"],
  ["menus", "Menus"],
  ["services", "Services"],
  ["kitchen", "Our kitchen"],
];
const contact = `<a href="mailto:atozcateringhouse@gmail.com">atozcateringhouse@gmail.com</a>
<a href="tel:+19178568683">917-856-8683</a>
<address><a href="https://www.google.com/maps/search/?api=1&amp;query=112-16+Rockaway+Beach+Boulevard%2C+Rockaway+Park%2C+NY+11694">112-16 Rockaway Beach Boulevard<br>Rockaway Park, NY 11694</a></address>`;

function render(
  slug: string,
  title: string,
  description: string,
  content: string,
) {
  const navigation = links
    .map(
      ([route, text]) =>
        `<a href="~/${route && route + "/"}" ${slug === route ? 'aria-current="page"' : ""}>${text}</a>`,
    )
    .join("\n");
  page(
    slug,
    title,
    description,
    `<header class="mast">
  <div class="wrap flex items-center justify-between">
    ${brand}
    <nav id="navigation" aria-label="Main navigation">${navigation}<a class="mobile-only" href="~/contact/">Contact</a></nav>
    <a class="button" href="~/contact/" ${slug === "contact" ? 'aria-current="page"' : ""}>Plan catering</a>
    <button class="toggle" aria-label="Menu" aria-controls="navigation" aria-expanded="false"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path class="bars" d="M3 6h18M3 12h18M3 18h18"/><path class="cross" d="M5 5l14 14M19 5L5 19"/></svg></button>
  </div>
</header>
<main id="main">${content}</main>
<footer><div class="wrap">
  <div class="foot-grid grid">
    <div>${brand}<p>Rockaway Park, Queens · Since 2008</p></div>
    <nav aria-label="Footer">${navigation}<a href="~/contact/">Contact</a></nav>
    <div class="details">${contact}</div>
  </div>
  <div class="foot-tail"><details><summary>Business identity notice</summary><p>AtoZ Catering House does not sell ice cream or operate ice cream trucks. If someone uses our name to offer these services, please contact our kitchen directly.</p></details><span>© 2026 AtoZ Catering House</span><a href="https://novusnyc.org">Made by Novus</a></div>
</div></footer>`,
  );
}

// Screen readers say some acronyms as words (DOE as "dough"), so give them other text.
const spoken = (shown: string, read: string) =>
  `<span aria-hidden="true">${shown}</span><span class="sr-only">${read}</span>`;
const doe = spoken("DOE", "Department of Education");
const cacfp = spoken("CACFP", "Child and Adult Care Food Program");
// For the services page, which already spells out the full name.
const cacfpLetters = spoken("CACFP", "C A C F P");
const credentials = `<ul class="credentials"><li>Minority &amp; women owned</li><li><span>${cacfp} approved vendor</span></li><li><span>${doe} approved vendor</span></li></ul>`;
function srcset(photo: Pick<typeof chef, "files">) {
  return photo.files.map(({ width, src }) => `~/${src} ${width}w`).join(", ");
}

function photoTag(
  photo: typeof chef,
  alt: string,
  sizes: string,
  lazy = false,
) {
  return `<img width="${photo.files.at(-1)!.width}" height="${Math.round(photo.files.at(-1)!.width / photo.ratio)}" src="~/${photo.src}" alt="${alt}" srcset="${srcset(photo)}" sizes="${sizes}"${lazy ? ' loading="lazy"' : ""}>`;
}

function stockPhoto(name: string, alt: string) {
  const sources = [640, 1150]
    .map((width) => `~/site/${name}-${width}.webp ${width}w`)
    .join(", ");
  return `<figure class="service-photo"><img src="~/site/${name}-stock.jpg" srcset="${sources}" sizes="(max-width: 760px) 89vw, 40vw" alt="${alt}" width="1400" height="933" loading="lazy"><figcaption>Illustrative photo</figcaption></figure>`;
}

// The hero crops its photo, so it needs a wider file than its frame.
const heroSizes =
  "(max-width: 760px) 128vw, max(750px, 50vw, min(72vw, 1275px))";
const splitSizes = "(max-width: 760px) 100vw, max(50vw, min(65vw, 1020px))";
const seasoning = `<section class="seasoning split" id="seasoning">
  ${photoTag(spices, dishes[2].alt, splitSizes, true)}
  <div data-reveal><h2>Our house jerk seasoning</h2><p>Fresh Caribbean herbs and traditional Jamaican spices give our mild blend its flavor. Try it on chicken, pork or seafood. We take small and large orders.</p>
  <a class="link" href="~/contact/?service=seasoning">Ask about seasoning</a></div>
</section>`;

render(
  "",
  "Catering in Queens, New York",
  "Scratch-made meals for New York schools, community programs and celebrations. Based in Rockaway Park, Queens since 2008.",
  `
<section class="hero split">
  <div class="intro">
    <p class="eyebrow">Rockaway Park, Queens</p>
    <h1><span>Catering</span> <span>with a little</span> <em>Queens soul.<svg aria-hidden="true" viewBox="0 0 276 17"><path d="M3 14 Q118 -3 273 7 Q209 6 148 13"/></svg></em></h1>
    <p class="lead">Scratch-cooked meals for schools, daycares, senior centers and community programs, with catering for gatherings of every kind.</p>
    <div class="actions"><a class="button" href="~/services/#institutional">Institutional catering</a><a class="link" href="~/services/">Our services</a></div>
  </div>
  <figure class="hero-photo relative">
    <div class="image-box"><img id="gallery-image" width="3000" height="2000" src="~/${dishes[0].src}" srcset="${srcset(dishes[0])}" sizes="${heroSizes}" fetchpriority="high" alt="${dishes[0].alt}"></div>
    ${stamp}
    <figcaption><div class="plate-note"><span id="plate-count" aria-hidden="true">1 / 3</span><a id="gallery-caption" aria-live="polite" href="~/services/">${dishes[0].caption}</a></div>
    <div class="controls"><button data-step="-1" aria-label="Previous kitchen photo">${arrow("left")}</button><button data-step="1" aria-label="Next kitchen photo">${arrow("right")}</button></div></figcaption>
  </figure>
</section>
${credentials}
<section class="wrap block-pad home-services">
  <div data-reveal><p class="eyebrow">Our main service</p><h2>Meals for the communities you serve.</h2><p>Institutional catering is at the heart of our kitchen. We support schools, daycares, senior centers, shelters and private programs with meals planned for their communities.</p><a class="link" href="~/services/#institutional">Explore institutional catering</a></div>
  <div class="choices" data-reveal>
    <a href="~/services/#seniors">${drawing("community")}Senior meal delivery <span>${arrow("right")}</span></a>
    <a href="~/services/#events">${drawing("events")}Corporate &amp; private catering <span>${arrow("right")}</span></a>
    <a href="~/services/#food-truck">${drawing("events")}Special events food truck <span>${arrow("right")}</span></a>
    <a href="~/services/#event-space">${drawing("events")}Event space &amp; catering <span>${arrow("right")}</span></a>
    <a href="~/services/#dine-in">${drawing("community")}Dine-in restaurant <span>${arrow("right")}</span></a>
  </div>
</section>`,
);

render(
  "menus",
  "Menus & dietary options",
  "Explore institutional and event catering menus with AtoZ Catering House.",
  `
<div class="wrap block-pad">
  <header class="page-title"><h1>Menus for your table</h1><p>Our institutional catering menus are distinct from the menus we plan for events, private and corporate catering, and food truck service.</p></header>
  <div class="menu-groups">
    <section><p class="eyebrow">Schools &amp; community programs</p><h2>Institutional menus</h2><p>Our on-staff registered dietitian plans menus around USDA meal patterns, allergies and special diets. Tell us about your program, age groups and meal schedule.</p><a class="link" href="~/contact/?service=meals">Ask about institutional menus</a></section>
    <section><p class="eyebrow">Gatherings &amp; celebrations</p><h2>Event &amp; catering menus</h2><p>Planning a corporate or private gathering, food truck event or catered celebration in our event space? Contact us to discuss a menu for your occasion.</p><a class="link" href="~/contact/?service=events">Ask about event menus</a></section>
  </div>
</div>
<section class="green"><div class="wrap block-pad home-services"><h2>Dietary options</h2><div><p>We offer halal-certified, vegetarian, gluten-free and organic menus. Kosher meals for ${cacfp} childcare and adult care programs are sourced from local compliant, certified facilities.</p><p>Share your group’s dietary needs with the kitchen when you inquire.</p><a href="~/contact/?service=meals" class="button">Plan your menu</a></div></div></section>
${seasoning}`,
);

render(
  "services",
  "Catering services",
  "Institutional meals, senior meal delivery, event catering and more from AtoZ Catering House.",
  `
<header class="page-title wrap"><h1>Food for every community</h1><p>Institutional catering is our main business. We also offer services for seniors, celebrations and dining together.</p></header>
<div class="wrap services">
<section id="institutional" class="institutional block-pad" data-reveal>
  <div><p class="eyebrow">Our main service</p><h2>Institutional catering</h2><p>We prepare meals for Child and Adult Care Food Program (${cacfpLetters}) daycares and senior centers, National School Lunch Program (NSLP) charter schools, ${doe} programs, DHS homeless shelters and private programs. AtoZ is a ${doe}, ${cacfpLetters}, NSLP and DHS vendor.</p><p>Our on-staff registered dietitian plans menus with USDA meal patterns and special dietary needs in mind. For ${cacfpLetters} and NSLP programs, we also help prepare for administrative reviews each month.</p><a class="button" href="~/contact/?service=meals">Discuss your program</a><a class="link" href="~/menus/">Explore institutional menus</a></div>
  ${stockPhoto("institutional", "A bowl of rice and vegetables")}
</section>
<section class="institutional-details block-pad" aria-label="Institutional meal support">
  <div><p class="eyebrow">Fresh from scratch</p><h2>Real food for growing minds</h2><p>Our kitchen cooks fresh from scratch each day, using whole, minimally processed ingredients. Menus feature seasonal fruits and vegetables, whole grains and lean proteins, with fewer additives and meals students want to eat.</p><p>Anita, RDN, CCMS, our on-staff registered dietitian and certified culinary medicine specialist, plans menus to meet or exceed USDA meal patterns, support healthy growth, energy and focus, accommodate allergies and special diets, and encourage lifelong healthy eating habits.</p></div>
  <div><p class="eyebrow">Review-ready support</p><h2>Prepared every month</h2><p>We help ${cacfpLetters} and NSLP programs prepare for administrative reviews with:</p><ul><li>Menu and meal pattern documentation</li><li>Production records and nutrient analysis</li><li>Standardized recipes and product specifications</li><li>Allergy and special diet records</li><li>Monthly compliance check-ins</li></ul><a class="link" href="~/contact/?service=meals">Schedule a tasting or consultation</a></div>
</section>
<section id="seniors" class="service" data-reveal>${photoTag(delivery, "Loading boxes for delivery", "(max-width: 760px) 100vw, 40vw", true)}<div>${drawing("community")}<h2>Senior meal prep &amp; delivery</h2><p>We offer meal preparation and delivery services to seniors in our communities. Contact us to discuss your needs and location.</p><a class="link" href="~/contact/?service=seniors">Ask about senior meals</a></div></section>
<section id="events" class="service" data-reveal>${photoTag(chef, dishes[0].alt, "(max-width: 760px) 100vw, 40vw", true)}<div>${drawing("events")}<h2>Corporate &amp; private catering</h2><p>Bring people together for a company gathering or private celebration. We’ll discuss a menu for your occasion.</p><a class="link" href="~/contact/?service=events">Plan your gathering</a></div></section>
<section id="food-truck" class="service" data-reveal>${stockPhoto("food-truck", "A food truck at an outdoor event")}<div>${drawing("events")}<h2>Special events food truck</h2><p>Bring our food truck on-site for your special event. Tell us your date, location and guest count.</p><a class="link" href="~/contact/?service=truck">Ask about the food truck</a></div></section>
<section id="event-space" class="service" data-reveal>${stockPhoto("event-space", "A table set for an event")}<div>${drawing("events")}<h2>Event space &amp; catering</h2><p>Gather in our indoor or outdoor event space with catering services for your occasion.</p><a class="link" href="~/contact/?service=space">Ask about event space</a></div></section>
<section id="dine-in" class="service" data-reveal>${stockPhoto("dining", "A restaurant dining room")}<div>${drawing("community")}<h2>Full-service dine-in restaurant</h2><p>Join us for a meal at our Rockaway Park restaurant. Contact us for dining details.</p><a class="link" href="~/contact/?service=dining">Ask about dining</a></div></section>
</div>`,
);

render(
  "kitchen",
  "Our kitchen",
  "Meet the Rockaway Park catering kitchen cooking for New Yorkers since 2008. Learn about our roots and house seasoning.",
  `
<section class="split kitchen"><div class="intro"><h1>Rooted in <em>Queens.</em></h1>
<p>We opened AtoZ Catering House in 2008 in Queens. Our kitchen cooks for New Yorkers at every age, from a baby’s first foods to lunches at the neighborhood senior center.</p>
<p>For residential programs, our chefs can cook on site. For schools and daycare centers, we prepare meals each day and deliver them to your door.</p>
<p>We’re a minority- and women-owned business certified by the New York &amp; New Jersey Minority Supplier Development Council.</p>
<a class="link" href="~/services/">See who we serve</a></div>
${photoTag(chef, dishes[0].alt, splitSizes)}</section>
${credentials}
<section class="wrap block-pad team" aria-labelledby="team-heading"><p class="eyebrow">The people behind the meals</p><h2 id="team-heading">Meet our team</h2><p>Our kitchen, office and delivery teams work together to support the programs we serve.</p><ul class="team-grid">
  <li><strong>Devon &amp; Taffarie</strong><span>Head chef / kitchen supervisor · Full-time</span></li>
  <li><strong>Yvette</strong><span>Business manager &amp; delivery coordinator · Full-time</span></li>
  <li><strong>Jaleesa &amp; Renee</strong><span>Business office · Part-time</span></li>
  <li><strong>Kai</strong><span>Quality control manager · Full-time</span></li>
  <li><strong>Anita, RDN, CCMS</strong><span>Registered dietitian nutritionist and certified culinary medicine specialist · Full-time</span></li>
  <li><strong>Miska, Mark, Jeremy &amp; Ricardo</strong><span>Coordinators</span></li>
</ul></section>${seasoning}`,
);

render(
  "contact",
  "Contact the kitchen",
  "Plan catering with AtoZ in Rockaway Park. Call 917-856-8683 or prepare a menu request for the kitchen.",
  `
<section class="wrap block-pad home-services contact">
<div><h1>Let’s <em>talk food.</em></h1><p>Call our Queens kitchen to schedule a menu tasting or consultation, or draft a request here. You’ll review it and send it from your email app.</p><div class="details">${contact}</div></div>
<form id="inquiry">
  <div class="ticket"><span>Kitchen inquiry</span><span>Rockaway Park, NY</span></div>
  <p>All fields are required.</p>
  <label>Your name<input name="name" autocomplete="name" required maxlength="80"></label>
  <label>What are you planning?<select name="service">
    <option value="meals">Institutional catering</option><option value="seniors">Senior meal prep and delivery</option><option value="events">Corporate or private catering</option><option value="truck">Special events food truck</option><option value="space">Event space with catering</option><option value="dining">Dine-in restaurant</option><option value="seasoning">A jerk seasoning order</option><option value="other">Other catering request</option>
  </select></label>
  <label id="notes-label" for="notes">Tell us about your group</label><textarea required id="notes" name="notes" rows="5" maxlength="900"></textarea>
  <button class="button" type="submit">Prepare email</button>
  <div id="draft" hidden><h2 tabindex="-1">Your request</h2><p></p><a class="link">Open email app ${arrow("out")}</a></div>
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
  <a class="button" href="~/menus/">Explore menus</a></div>
</section>`,
);
