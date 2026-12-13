// Wait for a deliberate horizontal gesture. Vertical scrolling and pinch zoom stay native.
export function swipe(panel: HTMLElement, move: (step: number) => void) {
  let start: Touch | undefined;
  panel.addEventListener(
    "touchstart",
    (event) => {
      start = event.touches.length === 1 ? event.touches[0] : undefined;
    },
    { passive: true },
  );
  panel.addEventListener("touchcancel", () => {
    start = undefined;
  });
  panel.addEventListener(
    "touchend",
    (event) => {
      const origin = start;
      start = undefined;
      const end = event.changedTouches[0];
      if (!origin || !end || end.identifier !== origin.identifier) return;
      const dx = end.clientX - origin.clientX;
      if (
        Math.abs(dx) <
        Math.max(44, 1.6 * Math.abs(end.clientY - origin.clientY))
      )
        return;
      if (event.cancelable) event.preventDefault();
      move(dx < 0 ? 1 : -1);
    },
    { passive: false },
  );
}
