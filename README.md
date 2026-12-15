# AtoZ Catering House

Run `npm ci` followed by `npm run dev` to preview changes at `http://127.0.0.1:5170`. The development server rebuilds TypeScript and Tailwind as you edit. Refresh the browser to see your changes.

Edit the pages in `scripts/pages.ts`, the shared HTML and social metadata in `scripts/render.ts`, interactions in `src/main.ts`, and Tailwind styles in `src/styles.css`. The animation code in `src/motion.ts` respects reduced-motion preferences.

The site uses the existing kitchen, delivery and spice photos from the original Wix site. The header and footer use the client's logo from the supplied presentation.

The contact form prepares a draft for the visitor to send via email.

Run `npm run build` to generate all page directories, type-check TypeScript, compile assets and package the standalone site in `dist/`. Commit the generated HTML and `compiled/` assets with source changes.
