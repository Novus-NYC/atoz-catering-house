# AtoZ Catering House

Run `npm ci` followed by `npm run dev` to preview changes at `http://127.0.0.1:5170`. The development server rebuilds TypeScript and Tailwind as you edit. Refresh the browser to see your changes.

Edit the pages in `scripts/pages.ts`, the shared HTML and social metadata in `scripts/render.ts`, interactions in `src/main.ts`, and Tailwind styles in `src/styles.css`. The animation code in `src/motion.ts` respects reduced-motion preferences.

The cover and social image illustrate the jerk chicken with generated artwork. The three menu photos in `site/` are AI reconstructions of the low-resolution Wix uploads. Each has a 1448px WebP plus 640px and 960px variants for the menu. The home gallery uses the full-size French toast image. The original files remain in `assets/`.

The chef, delivery and spice photos in `site/` use full-size Wix sources. The fruit heart is an AI reconstruction of the archived 299px image. Keep the widths in `src/dishes.ts` in sync with the responsive files. The header and footer share the vector logo in `site/atoz.svg`. The icon in `site/mark.svg` also appears in the Apple touch icon.

The contact form prepares a draft for the visitor to send via email.

Run `npm run build` to generate all page directories, type-check TypeScript, compile assets and package the standalone site in `dist/`. Commit the generated HTML and `compiled/` assets with source changes.
