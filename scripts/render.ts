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

export function page(
  slug: string,
  title: string,
  description: string,
  content: string,
) {
  const path = slug ? slug + "/" : "";
  const root = slug ? "../" : "./";
  const name = slug ? title + " | " + brand : brand;
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#fff8e8">
  <title>${slug ? name : brand + " | " + title}</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${origin}/${path}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${brand}">
  <meta property="og:title" content="${name}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${origin}/${path}">
  <meta property="og:image" content="${origin}/compiled/share.jpg">
  <meta property="og:image:alt" content="Jerk chicken with rice, peas and plantains">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="${origin}/compiled/share.jpg">
  <link rel="icon" href="~/site/mark.svg?v=2" type="image/svg+xml">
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
  if (slug) mkdirSync(slug, { recursive: true });
  writeFileSync(path + "index.html", html.replaceAll("~/", root));
}
