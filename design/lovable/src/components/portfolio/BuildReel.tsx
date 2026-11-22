import { useEffect, useState } from "react";
import { BUILD_PHRASES, REEL_SIGNOFF } from "@/content/site-content";

// Calm echo of the live site's "I build …" reel: one slow pass through the
// category phrases, landing on the sign-off. Static under reduced motion.
const ITEMS = [...BUILD_PHRASES, REEL_SIGNOFF];

export function BuildReel() {
  const [i, setI] = useState(ITEMS.length - 1);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setI(0);
    let n = 0;
    const t = setInterval(() => {
      n += 1;
      setI(n);
      if (n >= ITEMS.length - 1) clearInterval(t);
    }, 1400);
    return () => clearInterval(t);
  }, []);
  return (
    <p aria-hidden="true" className="mt-6 font-display text-2xl sm:text-3xl">
      I build{" "}
      <span key={i} className="reel-word text-accent-ink">{ITEMS[i]}</span>
    </p>
  );
}
