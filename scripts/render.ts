import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";

const origin = "https://atoz-catering-house-v34a.vercel.app";
const brand = "AtoZ Catering House";

mkdirSync("compiled", { recursive: true });
const fonts = [
  "@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal",
  "@fontsource-variable/fraunces/files/fraunces-latin-wght-normal",
  "@fontsource-variable/fraunces/files/fraunces-latin-wght-italic",
];
for (const [index, font] of fonts.entries()) {
  copyFileSync(
    `node_modules/${font}.woff2`,
    `compiled/${["sans", "display", "italic"][index]}.woff2`,
  );
}

copyFileSync(
  "node_modules/@fontsource-variable/dm-sans/LICENSE",
  "compiled/DM-Sans-LICENSE.txt",
);
copyFileSync(
  "node_modules/@fontsource-variable/fraunces/LICENSE",
  "compiled/Fraunces-LICENSE.txt",
);

const routes = ["", "menus", "services", "kitchen", "contact"];
writeFileSync(
  "robots.txt",
  `User-agent: *
Allow: /
Sitemap: ${origin}/sitemap.xml
`,
);
writeFileSync(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((route) => `  <url><loc>${origin}/${route ? route + "/" : ""}</loc></url>`).join("\n")}
</urlset>
`,
);

export function page(
  slug: string,
  title: string,
  description: string,
  content: string,
) {
  const path = slug ? slug + "/" : "";
  const missing = slug === "404";
  const root = missing ? "/" : slug ? "../" : "./";
  const name = slug ? title + " | " + brand : brand;
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <style>@view-transition { navigation: auto; }</style>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f8f7f1">
  <title>${slug ? name : brand + " | " + title}</title>
  <meta name="description" content="${description}">
  ${
    missing
      ? '<meta name="robots" content="noindex">'
      : `<link rel="canonical" href="${origin}/${path}">
  <script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: name.replaceAll("&amp;", "&"),
    description,
    url: origin + "/" + path,
    about: {
      "@type": "FoodEstablishment",
      name: brand,
      url: origin,
      telephone: "+19178568683",
      address: {
        "@type": "PostalAddress",
        streetAddress: "112-16 Rockaway Beach Boulevard",
        addressLocality: "Rockaway Park",
        addressRegion: "NY",
        postalCode: "11694",
        addressCountry: "US",
      },
    },
  })}</script>`
  }
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${brand}">
  <meta property="og:title" content="${name}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${origin}/${path}">
  <meta property="og:image" content="${origin}/compiled/share.jpg">
  <meta property="og:image:alt" content="AtoZ Catering House: Catering with a little Queens soul. Schools, community programs and events.">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:title" content="${name}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="${origin}/compiled/share.jpg">
  <link rel="icon" href="~/site/favicon.png" type="image/png" sizes="64x64">
  <link rel="apple-touch-icon" href="~/site/apple-touch-icon.png">

  <link rel="preload" href="~/compiled/display.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="~/compiled/site.css">
  <script defer src="~/compiled/site.js"></script>
</head>
<body id="top" data-page="${slug || "home"}">
  <a class="skip" href="#main">Skip to content</a>
  ${content}
</body>
</html>
`;
  if (slug && !missing) mkdirSync(slug, { recursive: true });
  writeFileSync(
    missing ? "404.html" : path + "index.html",
    html.replaceAll("~/", root),
  );
}
