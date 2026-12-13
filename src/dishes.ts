function photo(name: string, widths: number[], ratio: number, extension = "webp") {
  const files = widths.map((width) => ({
    width,
    src: `site/${name}-${width}.${extension}`,
  }));
  return { src: files.at(-1)!.src, files, ratio };
}

export const fruit = photo("fruit-heart", [640, 960, 1448], 4 / 3);
export const delivery = photo("delivery", [640, 960, 1600, 2048], 5974 / 3987);
const wide = [640, 960, 1600, 2400, 3000];
export const spices = photo("spices", wide, 4917 / 3445, "avif");
export const chef = photo("chef", wide, 3 / 2);

export const dishes = [
  {
    src: "site/jerk.webp",
    alt: "Jerk chicken with plantains, rice and peas on a gingham table",
    caption: "Jerk chicken, rice & peas",
  },
  {
    src: "site/french-toast.webp",
    alt: "A stack of French toast with berries and butter",
    caption: "French toast & berries",
  },
  {
    ...spices,
    alt: "Fresh herbs and wooden spoons filled with spices",
    caption: "From the spice shelf",
  },
  {
    ...chef,
    alt: "A chef carrying two freshly plated meals from the kitchen",
    caption: "Ready to serve",
  },
] as const;
