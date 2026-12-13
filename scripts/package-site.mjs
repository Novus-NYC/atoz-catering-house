import { cp, mkdir, rm } from "node:fs/promises";
import { dirname, join } from "node:path";

// Assemble a standalone copy with the original mirrors and their relative URLs.
const files = [
  "index.html",
  "404.html",
  "robots.txt",
  "sitemap.xml",
  "menus",
  "services",
  "kitchen",
  "contact",
  "compiled",
  "site",
  "assets",
  "archived-home.html",
  "blank-page.html",
];
await rm("dist", { recursive: true, force: true });
for (const file of files) {
  const destination = join("dist", file);
  await mkdir(dirname(destination), { recursive: true });
  await cp(file, destination, { recursive: true });
}
