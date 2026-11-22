import { createFileRoute } from "@tanstack/react-router";
import { NotFoundPage } from "@/components/portfolio/NotFoundPage";

// Prerendered, then copied to /404.html by scripts/static-build.mjs, so Cloudflare Pages serves it for unknown paths.
export const Route = createFileRoute("/page-not-found")({
  head: () => ({
    meta: [
      { title: "Page not found — Eric Song" },
      { name: "description", content: "The link might be old, or the page moved." },
      { property: "og:title", content: "Page not found — Eric Song" },
      { property: "og:description", content: "The link might be old, or the page moved." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: NotFoundPage,
});
