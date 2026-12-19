// Twenty-four small scallops around the kitchen seal.
const edge = Array.from({ length: 48 }, (_, i) => {
  const angle = (Math.PI * i) / 24;
  const r = i % 2 ? 47 : 53;
  return [50 + r * Math.cos(angle), 50 + r * Math.sin(angle)];
});
const scallops = edge.map(([x, y], i) => {
  const [nx, ny] = edge[(i + 1) % edge.length];
  return [x, y, (x + nx) / 2, (y + ny) / 2].map((n) => n.toFixed(2)).join(" ");
});
export const stamp = `<div class="seal" role="img" aria-label="Cooking since 2008">
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <path fill="var(--color-butter)" d="M${scallops.at(-1)!.split(" ").slice(2).join(" ")} Q${scallops.join(" ")}Z"/>
    <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" stroke-width=".85"/>
    <circle cx="50" cy="50" r="39.5" fill="none" stroke="currentColor" stroke-dasharray=".8 2.6"/>
  </svg>
  <small aria-hidden="true">Cooking since</small><span aria-hidden="true">2008</span>
  <svg class="stamp-heart" viewBox="0 0 20 16" aria-hidden="true"><path fill="currentColor" d="M10 16C6 13 1 10 1 5a5 5 0 0 1 9-2 5 5 0 0 1 9 2c0 5-5 8-9 11"/></svg>
</div>`;

const drawings = {
  schools:
    '<path d="M25 17C4 5 5 33 16 42c3 2 6-1 9-1s6 3 9 1c11-9 12-37-9-25ZM25 16q0-7-6-11M27 12Q27 3 39 4Q36 13 27 12ZM14 26q0-4 4-5"/>',
  community:
    '<path d="M3 24h44c-2 10-10 17-22 17S5 34 3 24Zm13 20h18M6 29h38M25 19c-4-4-10-7-10-11 0-6 7-6 10-2 3-4 10-4 10 2 0 4-6 7-10 11ZM6 11l4 4m34-4-4 4"/>',
  events:
    '<path d="M5 31h40l-6 6H11ZM9 27a16 16 0 0 1 32 0ZM22 10a3 3 0 1 1 6 0M15 22q1-4 5-5M5 10l4 4m36-4-4 4M12 4l3 4m23-4-3 4M17 41h16"/>',
};
export function drawing(key: keyof typeof drawings) {
  return `<svg aria-hidden="true" class="dish-mark" viewBox="0 0 50 50" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${drawings[key]}</svg>`;
}

// Drawn icons keep arrows out of link names and stop phones showing emoji.
const arrows = {
  out: "M3.5 12.5l9-9M5.5 3.5h7v7",
  right: "M2 8h12M9 3l5 5-5 5",
  left: "M14 8H2M7 3L2 8l5 5",
};
export function arrow(direction: keyof typeof arrows) {
  return `<svg aria-hidden="true" class="arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${arrows[direction]}"/></svg>`;
}
