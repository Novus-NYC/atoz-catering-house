import { animate as runAnimation, type JSAnimation } from "animejs";

const preference = matchMedia("(prefers-reduced-motion: reduce)");
const running = new Set<JSAnimation>();
export const enabled = () => !preference.matches;

export function animate(
  targets: Parameters<typeof runAnimation>[0],
  options: Parameters<typeof runAnimation>[1],
) {
  if (!enabled()) return;
  const animation = runAnimation(targets, {
    ...options,
    onComplete(instance) {
      running.delete(instance);
      options.onComplete?.(instance);
    },
  });
  running.add(animation);
  return animation;
}

preference.addEventListener("change", () => {
  if (preference.matches)
    [...running].forEach((animation) => animation.complete());
});

// The solid base stays in flow. Each decoded frame dissolves over the current
// composite, so changing direction halfway through a blend needs no reset.
export function photoSwitcher(base: HTMLImageElement) {
  let request = 0;
  const layers: HTMLImageElement[] = [];
  return async function showPhoto(
    src: string,
    alt: string,
    position?: string | null,
    onReady?: () => void,
  ) {
    const ticket = ++request;
    const commit = () => {
      base.removeAttribute("srcset");
      base.src = src;
      base.alt = alt;
      if (position) base.style.objectPosition = position;
    };
    if (!enabled()) {
      commit();
      onReady?.();
      return;
    }
    const next = new Image();
    next.alt = "";
    next.src = src;
    try {
      await next.decode();
    } catch {
      return;
    }
    if (ticket !== request || !base.isConnected) return;
    onReady?.();
    if (!enabled()) {
      commit();
      return;
    }
    next.className = "photo-blend";
    next.setAttribute("aria-hidden", "true");
    next.style.objectPosition =
      position || getComputedStyle(base).objectPosition;
    next.style.opacity = "0";
    (layers.at(-1) || base).after(next);
    layers.push(next);
    animate(next, {
      clipPath: ["circle(0% at 50% 50%)", "circle(72% at 50% 50%)"],
      opacity: 1,
      duration: 590,
      ease: "outCubic",
      onComplete() {
        const index = layers.indexOf(next);
        if (index < 0) return;
        commit();
        layers.splice(0, index + 1).forEach((layer) => layer.remove());
      },
    });
  };
}

export function reveal(selector: string) {
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        animate(target, {
          opacity: [0.55, 1],
          y: [12, 0],
          duration: 560,
          ease: "outCubic",
        });
      }
    },
    { threshold: 0.1 },
  );
  document.querySelectorAll(selector).forEach((el) => observer.observe(el));
}
