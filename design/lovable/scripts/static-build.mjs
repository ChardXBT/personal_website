// Builds a plain static site for Cloudflare Pages into dist/client:
// index.html + 404.html + /assets, plus the repo's _headers and _redirects.
// 1. vite build (prerenders "/" and "/page-not-found").
// 2. Copies page-not-found/index.html to 404.html.
// 3. Writes public/_headers with sha256 hashes of every inline <script> in the
//    built HTML filled into the CSP (they change per build), and public/_redirects.
// 4. If this folder sits inside the portfolio repo (design/lovable/), copies the
//    repo's documents/ folder so /resume.pdf and the other redirects resolve.
import { execSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const out = "dist/client";
execSync("vite build", { stdio: "inherit" });

// Inside Lovable's sandbox the build lands in dist/client; elsewhere (a local
// checkout, Cloudflare Pages CI) the Nitro step writes it to .output/public.
if (!existsSync(`${out}/index.html`) && existsSync(".output/public/index.html")) {
  rmSync(out, { recursive: true, force: true });
  cpSync(".output/public", out, { recursive: true });
}

cpSync(`${out}/page-not-found/index.html`, `${out}/404.html`);
rmSync(`${out}/page-not-found`, { recursive: true });

const hashes = new Set();
for (const file of ["index.html", "404.html"]) {
  const html = readFileSync(`${out}/${file}`, "utf8");
  for (const m of html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/type="application\/ld\+json"/.test(m[1]) || !m[2]) continue; // data, not executed
    // The HTML parser turns NUL bytes into U+FFFD before the browser hashes the script.
    const text = m[2].replaceAll("\0", "\uFFFD");
    hashes.add(`'sha256-${createHash("sha256").update(text).digest("base64")}'`);
  }
}
const headers = readFileSync("public/_headers", "utf8").replace("__INLINE_SCRIPT_HASHES__", [...hashes].join(" "));
writeFileSync(`${out}/_headers`, headers);
cpSync("public/_redirects", `${out}/_redirects`);

const docs = "../../documents";
if (existsSync(docs)) cpSync(docs, `${out}/documents`, { recursive: true });

for (const leftover of ["../server", "../nitro.json"]) rmSync(`${out}/${leftover}`, { recursive: true, force: true });
console.log(`Static site ready in ${out} (${hashes.size} inline script hashes in CSP)`);
