import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { BUILD_PHRASES, DATA_COLLECTION_PROJECTS, PROJECTS, REEL_SIGNOFF } from "@/content/site-content";
import { parseProjectHash } from "@/lib/project-hash";
import { ProjectSheet } from "@/components/portfolio/ProjectSheet";
import { StackChips } from "@/components/portfolio/StackChips";
import { ThemeToggle } from "@/components/portfolio/ThemeToggle";
import { BuildReel } from "@/components/portfolio/BuildReel";
import { useReveal } from "@/components/portfolio/useReveal";

const DESC = "Eric Song studies math at U of T and builds internal tools, creator tools, trading bots, and monitoring tools.";

const SHORT = "Math student at U of T who builds internal tools, creator tools, trading bots, and monitoring tools.";
const OG = "https://ericsong.tech/assets/images/eric-song-og.jpg?v=20260913-1";
const OG_ALT = "Eric Song, Mathematics and Statistics at the University of Toronto in Toronto, Canada";
// Copied from the live index.html JSON-LD.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": "https://ericsong.tech/#website", url: "https://ericsong.tech/", name: "Eric Song", alternateName: "ericsong.tech" },
    {
      "@type": "ProfilePage", "@id": "https://ericsong.tech/#profile", url: "https://ericsong.tech/", name: "Eric Song Portfolio",
      dateCreated: "2026-04-02T22:24:14-04:00", dateModified: "2026-10-31T12:00:00-04:00",
      isPartOf: { "@id": "https://ericsong.tech/#website" }, mainEntity: { "@id": "https://ericsong.tech/#person" },
    },
    {
      "@type": "Person", "@id": "https://ericsong.tech/#person", name: "Eric Song", url: "https://ericsong.tech/",
      description: "University of Toronto mathematics and statistics student who builds internal tools, automation, and trading bots.",
      email: "mailto:ericy.song@mail.utoronto.ca",
      sameAs: ["https://github.com/ChardXBT", "https://www.linkedin.com/in/ericyuchensong/"],
      affiliation: { "@type": "CollegeOrUniversity", name: "University of Toronto", url: "https://www.utoronto.ca/" },
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Eric Song | Portfolio" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Eric Song | Portfolio" },
      { property: "og:description", content: SHORT },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://ericsong.tech/" },
      { property: "og:image", content: OG },
      { property: "og:image:secure_url", content: OG },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1730" },
      { property: "og:image:height", content: "909" },
      { property: "og:image:alt", content: OG_ALT },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Eric Song | Portfolio" },
      { name: "twitter:description", content: SHORT },
      { name: "twitter:image", content: OG },
      { name: "twitter:image:alt", content: OG_ALT },
    ],
    links: [{ rel: "canonical", href: "https://ericsong.tech/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(JSON_LD) }],
  }),
  component: Index,
});

// From humans.txt "Last updated" in the repo.
const LAST_UPDATED = "2026-10-31";
const EMAIL = "ericy.song@mail.utoronto.ca";
const RESUME = "https://ericsong.tech/documents/resume/eric-song-resume.pdf";
const ext = { target: "_blank", rel: "noreferrer" } as const;
const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>;
const ids = PROJECTS.map((p) => p.id);

const CONTACTS = [
  { label: "Email", note: EMAIL, cta: "Say hi, I don’t bite", href: `mailto:${EMAIL}`, external: false },
  { label: "GitHub", note: "Code and demos", cta: "Poke around", href: "https://github.com/ChardXBT", external: true },
  { label: "LinkedIn", note: "Me, but in a button-up shirt", cta: "Let’s connect!", href: "https://www.linkedin.com/in/ericyuchensong/", external: true },
  { label: "Resume", note: "One-page PDF", cta: "Open me", href: RESUME, external: true },
];

function Index() {
  useReveal();
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => setOpenId(parseProjectHash(window.location.hash, ids));
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const close = useCallback(() => {
    setOpenId(null);
    if (parseProjectHash(window.location.hash, ids)) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }, []);

  const open = PROJECTS.find((p) => p.id === openId) ?? null;

  return (
    <>
      <a href="#work" className="sr-only z-50 rounded bg-foreground px-4 py-2 text-background focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to work
      </a>
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
        <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#top" className="font-display text-lg font-semibold">Eric Song</a>
          <div className="flex items-center gap-1">
            <ul className="flex items-center text-sm font-medium">
              {[["Work", "#work"], ["About", "#about"], ["Contact", "#contact"]].map(([l, h]) => (
                <li key={h}><a href={h} className="inline-flex min-h-11 items-center rounded-full px-3 hover:bg-accent">{l}</a></li>
              ))}
            </ul>
            <ThemeToggle />
          </div>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-5">
        <section aria-labelledby="hello" className="py-16 sm:py-24">
          <p className="text-sm font-semibold tracking-[0.2em] text-accent-ink">HELLO!</p>
          <h1 id="hello" className="mt-3 text-5xl font-semibold leading-[1.05] sm:text-7xl">I’m Eric Song.</h1>
          <p className="mt-5 max-w-2xl text-xl leading-relaxed sm:text-2xl">
            I study Math at the <span className="font-semibold text-uoft">University of Toronto</span>.
          </p>
          <p className="sr-only">
            I build {BUILD_PHRASES.map((p) => p.replace(/\.$/, "")).join(", ")}, {REEL_SIGNOFF}
          </p>
          <BuildReel />
          <ul className="mt-8 flex flex-wrap gap-2">
            <li><a href="#work" className="inline-flex min-h-11 items-center rounded-full bg-primary px-5 font-medium text-primary-foreground hover:opacity-90">Things I’ve built</a></li>
            {CONTACTS.map((c) => (
              <li key={c.label}>
                <a href={c.href} {...(c.external ? ext : {})} className="inline-flex min-h-11 items-center rounded-full border border-border px-4 font-medium hover:bg-accent">
                  {c.label}{c.external && <NewTab />}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="work" aria-labelledby="work-title" className="py-12">
          <h2 id="work-title" className="text-3xl font-semibold sm:text-4xl">Things I’ve built</h2>
          <p className="mt-2 text-muted-foreground">
            I build {BUILD_PHRASES.join(" ")}
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((p) => (
              <li key={p.id} className="reveal">
                <a
                  href={`#project=${p.id}`}
                  aria-haspopup="dialog"
                  className="group flex h-full flex-col rounded-xl border border-border bg-card p-5 shadow-card transition-transform hover:-translate-y-0.5"
                >
                  <span className="text-sm font-medium text-accent-ink">{p.categoryLabel}</span>
                  <h3 className="mt-1 text-2xl font-semibold group-hover:underline group-hover:underline-offset-4">{p.label}</h3>
                  <span className="mt-2 font-medium">{p.listMetric}</span>
                  <span className="mt-1 text-sm text-muted-foreground">{p.description}</span>
                  <span className="mt-auto pt-2"><StackChips stack={p.stack} /></span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="collectors" aria-labelledby="collectors-title" className="reveal py-12">
          <p className="text-sm font-medium text-accent-ink">The collectors</p>
          <h2 id="collectors-title" className="mt-1 text-3xl font-semibold sm:text-4xl">Monitoring &amp; Data Tools</h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Seven small collectors that watch social feeds and marketplaces, throw out the duplicates, and ping me when something new turns up.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {DATA_COLLECTION_PROJECTS.map((c) => (
              <li key={c.id} className="rounded-xl border border-border bg-card p-4">
                <h3 className="text-lg font-semibold">{c.label}</h3>
                <p className="mt-1 text-sm">{c.summary}</p>
                <p className="mt-2 text-sm font-medium text-accent-ink">{c.historicalStat.display}</p>
                <p className="mt-1 text-xs text-muted-foreground">{c.sourceLabel}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="about" aria-labelledby="about-title" className="reveal py-12">
          <p className="text-sm text-muted-foreground">Toronto · University of Toronto</p>
          <h2 id="about-title" className="mt-1 text-3xl font-semibold sm:text-4xl">Eric Song</h2>
          <p className="mt-3 text-lg font-medium">Math &amp; stats student at U of T.</p>
          <p className="mt-2 max-w-2xl leading-relaxed">
            Mostly I build software that saves someone time: a map tool for an appraisal team, research tools for a creator, and a small fleet of bots that trade, scrape, and keep an eye on each other. I also have a{" "}
            <a href="https://erics.tech" {...ext} className="font-medium text-accent-ink underline underline-offset-4">blog<NewTab /></a>{" "}
            (it’s pretty casual).
          </p>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="reveal pb-20 pt-12">
          <h2 id="contact-title" className="text-3xl font-semibold sm:text-4xl">
            Let’s talk{" "}
            <span className="text-base font-normal text-muted-foreground">
              (<a href="https://calendly.com/ericy-song-mail/30min" {...ext} className="text-accent-ink underline underline-offset-4">book a chat<span className="sr-only"> (30-minute call, opens in a new tab)</span></a>)
            </span>
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CONTACTS.map((c) => (
              <li key={c.label}>
                <a href={c.href} {...(c.external ? ext : {})} className="flex h-full flex-col rounded-xl border border-border bg-card p-4 hover:bg-accent">
                  <span className="font-display text-xl font-semibold">{c.label}</span>
                  <span className="break-words text-sm text-muted-foreground">{c.note}</span>
                  <span className="mt-3 text-sm font-medium text-accent-ink">{c.cta}{c.external && <NewTab />}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
        <noscript>
          <section aria-labelledby="noscript-title" className="pb-12">
            <h2 id="noscript-title" className="text-2xl font-semibold">Project details</h2>
            {PROJECTS.map((p) => (
              <article key={p.id} id={`project=${p.id}`} className="mt-6 rounded-xl border border-border bg-card p-5">
                <p className="text-sm text-muted-foreground">{p.provenance}</p>
                <h3 className="text-xl font-semibold">{p.label}</h3>
                <p className="mt-1">{p.description}</p>
                <p className="mt-2 font-medium">{p.metric} — {p.metricNote}</p>
                <p className="mt-2">{p.pitch}</p>
                {p.story?.map((t) => <p key={t} className="mt-2">{t}</p>)}
                {p.highlights.length > 0 && <ul className="mt-2 list-disc pl-5">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>}
                <p className="mt-2 text-sm">Built with: {p.stack.join(", ")}</p>
                {p.links.length > 0 && (
                  <ul className="mt-2 flex flex-wrap gap-3">
                    {p.links.map((l) => <li key={l.href}><a href={l.href} className="text-accent-ink underline">{l.label}</a></li>)}
                  </ul>
                )}
              </article>
            ))}
          </section>
        </noscript>
      </main>

      <footer className="border-t border-border">
        <p className="mx-auto max-w-6xl px-5 py-6 text-sm text-muted-foreground">
          © Eric Song · Toronto, Canada · Last updated <time dateTime={LAST_UPDATED}>October 31, 2026</time>
        </p>
      </footer>

      <ProjectSheet project={open} onClose={close} />
    </>
  );
}
