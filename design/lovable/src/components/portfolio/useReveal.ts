import { useEffect } from "react";

// Hides below-the-fold .reveal elements after hydration and fades them in on scroll.
// Content is visible without JS and under prefers-reduced-motion.
export function useReveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset["reveal"] = "shown";
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const el of els) {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.dataset["reveal"] = "hidden";
        io.observe(el);
      }
    }
    return () => io.disconnect();
  }, []);
}
