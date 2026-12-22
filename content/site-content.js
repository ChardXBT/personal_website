// Canonical portfolio content. Run `npm run content:sync` after editing so the
// animated list, static page, and no-JavaScript fallback stay synchronized.

function deepFreeze(value) {
  if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
  Object.values(value).forEach(deepFreeze);
  return Object.freeze(value);
}

export const REEL_SIGNOFF = "and cool websites too :)";

// Collector statistics keep their provenance below for auditing; the page
// shows only the headline number per project, without confidence labels.

export const DATA_COLLECTION_PROJECTS = deepFreeze([
  {
    id: "social-code-collector",
    label: "Social Code Collector",
    summary: "Checks social posts, reads image text, removes repeats, and alerts on new codes.",
    scope: "Instagram · Facebook · Discord · OCR · deduplication",
    sourceLabel: "Private source · ChardXBT/social-code-scraper",
    historicalStat: {
      display: "300+ tracked run snapshots",
      unit: "run/state commits",
      kind: "verified lower bound",
      earliestDate: "2026-05-28",
      period: "May 28–December 22, 2026",
      source: "Commit history through 701aa3c",
      method: "Counted 304 commits that record a completed scraper run.",
      discount: "Rounded down to 300+ and did not describe every snapshot as a completed run.",
      confidence: "medium"
    }
  },
  {
    id: "cross-market-price-comparison",
    label: "Cross-Market Price Comparison",
    summary: "Normalizes marketplace prices, caches lookups, ranks value, and exports reviewable results.",
    scope: "Price comparison · normalization · SQLite · export",
    sourceLabel: "Private source · ChardXBT/csgo-price-checker",
    historicalStat: {
      display: "1,900+ listings in the latest saved scan",
      unit: "listing rows",
      kind: "current scope",
      earliestDate: "2026-07-01",
      period: "Saved December 9, 2026 scan export",
      source: "exports/latest_scan.csv at a48c43c",
      method: "Counted 1,996 non-header rows in the latest committed CSV export.",
      discount: "Reported as a current snapshot; overlapping saved exports were not summed.",
      confidence: "high"
    }
  },
  {
    id: "cross-market-arbitrage-scanner",
    label: "Cross-Market Arbitrage Scanner",
    summary: "Compares Skins.com, CS.MONEY, and SkinSwap listings to CSFloat resale prices and ranks the gaps.",
    scope: "Skins.com · CS.MONEY · SkinSwap · CSFloat · ranked reports",
    sourceLabel: "Private source · ChardXBT/cs-market-arbitrage-bot",
    historicalStat: {
      display: "1.3M+ listing checks",
      unit: "listings scanned",
      kind: "verified lower bound",
      earliestDate: "2026-08-02",
      period: "August 2–December 22, 2026",
      source: "reports/history/*/*-candidates.json at cecf7b7",
      method: "Summed source_checks[].listings_scanned across 95 archived scans (1,310,842).",
      discount: "Rounded down; the same listing seen in several scans counts once per scan.",
      confidence: "high"
    }
  },
  {
    id: "skinport-price-monitor",
    label: "Skinport Price Monitor",
    summary: "Checks configured searches, validates listing conditions, and alerts on matches.",
    scope: "Skinport · conditions · source health · alerts",
    sourceLabel: "Private source · ChardXBT/Skinport_skin_finder",
    historicalStat: {
      display: "5,600+ archived checks",
      unit: "Skinport source checks",
      kind: "verified lower bound",
      earliestDate: "2026-06-01",
      period: "June 1–December 21, 2026",
      source: "data/past_run_archive.jsonl at ec95218",
      method: "Counted 5,645 archived check records whose source is Skinport, with duplicate lines dropped.",
      discount: "Rounded down and excluded the current prev_run.json snapshot.",
      confidence: "high"
    }
  },
  {
    id: "csmoney-price-monitor",
    label: "CS.Money Price Monitor",
    summary: "Runs as its own stage inside the Skinport monitor, with its own labels and health checks.",
    scope: "CS.Money · normalization · source isolation · alerts",
    sourceLabel: "Shared codebase · ChardXBT/Skinport_skin_finder",
    historicalStat: {
      display: "28K+ archived checks",
      unit: "CS.Money source checks",
      kind: "verified lower bound",
      earliestDate: "2026-06-01",
      period: "June 1–December 21, 2026",
      source: "data/past_run_archive.jsonl at ec95218",
      method: "Counted 28,101 archived check records whose source is CS.Money, with duplicate lines dropped.",
      discount: "Rounded down, excluded the current snapshot, and did not treat this stage as a separate codebase.",
      confidence: "high"
    }
  },
  {
    id: "steam-market-monitor",
    label: "Steam Market Monitor",
    summary: "Schedules searches, converts prices to USD, filters conditions, and ranks alerts.",
    scope: "Steam · Playwright · FX normalization · scheduled alerts",
    sourceLabel: "Private source · ChardXBT/steam-market-monitor",
    historicalStat: {
      display: "9,200+ archived checks",
      unit: "Steam source checks",
      kind: "verified lower bound",
      earliestDate: "2026-06-01",
      period: "June 1–November 11, 2026",
      source: "data/past_run_archive.jsonl at a3613a6",
      method: "Counted 9,262 completed checks across 84 distinct archived run records.",
      discount: "Rounded down and excluded the current prev_run.json snapshot.",
      confidence: "high"
    }
  },
  {
    id: "buff-market-monitor",
    label: "BUFF Market Monitor",
    summary: "Keeps browser checks recoverable with retries, circuit breakers, archives, and alerts.",
    scope: "BUFF · browser automation · circuit breakers · recovery state",
    sourceLabel: "Private source · ChardXBT/buff-market-monitor",
    historicalStat: {
      display: "45+ substantial archived runs",
      unit: "committed run-log artifacts",
      kind: "verified lower bound",
      earliestDate: "2026-06-02",
      period: "June 2–December 8, 2026",
      source: "data/local-logs tree at 574b4cc",
      method: "Counted 49 committed run logs of at least 50 KB without reading encrypted operational state.",
      discount: "Excluded 28 short, failed, or incomplete log artifacts and did not infer item totals.",
      confidence: "medium"
    }
  }
]);

// Each project picks a `layout` so the detail view is shaped by its story
// instead of one repeated template. `metric` is the single headline proof
// number; everything else stays in plain prose.
export const PROJECTS = deepFreeze([
  {
    id: "appraisals",
    layout: "compare",
    categoryLabel: "Internal tools",
    label: "Property Appraisal Workspace",
    listMetric: "Lookups: 15–20 min → 1–3 min",
    description: "A map-first workspace where an appraisal team finds past reports.",
    provenance: "Public repo · in production at an appraisal office",
    metric: "15–20 min → 1–3 min",
    metricNote: "Time to look up comparable properties and reports",
    compare: { before: "15–20 min", after: "1–3 min", beforeLabel: "Before", afterLabel: "Now" },
    pitch: "I pulled 225+ appraisal reports into one protected, map-first workspace, so researching a property starts from a single search.",
    highlights: [
      "Search by map, address, square footage, or property details",
      "Upload report details, photos, PDFs, and the documents that go with them",
      "Sign-in, row-level security, roles, and signed links keep the records locked down"
    ],
    stack: ["React", "Supabase", "PostgreSQL", "Google Maps", "Leaflet"],
    links: [
      { label: "GitHub", href: "https://github.com/Teamhousing123/appraisal-map" }
    ]
  },
  {
    id: "runway",
    layout: "story",
    categoryLabel: "Creator tools",
    label: "Runway",
    listMetric: "Used on a 280K+ follower channel",
    description: "A research and scheduling tool for a creator, built on their past posts.",
    provenance: "Public repo · the creator’s data stays private",
    metric: "280K+ followers",
    metricNote: "on the channel it makes live posts for",
    metricHref: "https://www.youtube.com/@Qlob",
    pitch: "I built Runway so a creator could actually search their own back catalogue. It indexes 770+ past posts, drafts captions grounded in them, and schedules a post only after a person signs off.",
    story: [
      "It’s used for live posts on a channel with 280K+ followers.",
      "Under the hood it keeps thousands of searchable image and text records, a cache of comparisons between them, and nearly 400 labeled creator preferences. I tested two ranking models and kept the stronger baseline."
    ],
    highlights: [],
    stack: ["Python", "FastAPI", "SQLAlchemy", "SQLite", "Next.js", "TypeScript", "NumPy"],
    links: [
      { label: "GitHub", href: "https://github.com/ChardXBT/Runway" },
      { label: "YouTube", href: "https://www.youtube.com/@Qlob" },
      { label: "TikTok", href: "https://www.tiktok.com/@qlobmakes" },
      { label: "Instagram", href: "https://www.instagram.com/qlobmakes/" }
    ]
  },
  {
    id: "marketplace-operations",
    layout: "ledger",
    categoryLabel: "Trading bots",
    label: "CS Marketplace Operations",
    listMetric: "US$6K in profit",
    description: "Bots that price, buy, list, and sell CS2 items, and pick up where they left off when a trade gets stuck.",
    provenance: "Public architecture and demos · the live system is private",
    metric: "US$6K",
    metricNote: "Profit",
    pitch: "One system does the research and the trading. It’s a small crew of live bots, one per job, across CSFloat, CS.MONEY, Skins.com, Steam, and more. Together they’ve made 1.3M+ listing checks and sold 2,000+ items.",
    ledger: [
      { step: "Price", detail: "Checks live prices and submits bounded offers or purchases" },
      { step: "Hold", detail: "Keeps inventory in sync and reprices open orders" },
      { step: "Sell", detail: "Relists items and confirms each sale" },
      { step: "Recover", detail: "Remembers pending actions and double-checks unclear responses before retrying" }
    ],
    ledgerTotal: { step: "Profit", detail: "US$6K" },
    highlights: [
      "Checks live prices and submits bounded offers or purchases",
      "Keeps inventory in sync, reprices orders, relists items, and confirms sales",
      "Remembers pending actions and double-checks unclear responses before retrying"
    ],
    stack: ["Python", "Node.js", "Playwright", "REST APIs", "GitHub Actions"],
    links: [
      { label: "GitHub", href: "https://github.com/ChardXBT/CS2-Marketplace-Trading-System" }
    ]
  },
  {
    id: "supervisor",
    layout: "runlog",
    categoryLabel: "Bots that watch bots",
    label: "Automation Supervisor",
    listMetric: "35+ workflows, watched overnight",
    description: "The bot that keeps my other bots running, and restarts them when they fall over.",
    provenance: "The recovery pattern is public · the real supervisor is private",
    metric: "35+ workflows",
    metricNote: "Under one supervisor, up from an 8-hour daily run window",
    pitch: "It keeps my workflows on schedule while I sleep, and it doesn’t take a run’s word for it: no fresh proof, no “done”.",
    runlogTitle: "What it does each night",
    runlogNote: "A summary of its loop, not a real log.",
    runlog: [
      { step: "schedule", detail: "line up every workflow so nothing runs twice or fights over the same resources" },
      { step: "launch", detail: "start each run on time" },
      { step: "verify", detail: "count a run as done only with fresh evidence that it finished" },
      { step: "recover", detail: "crash, outage, closed terminal, machine restart: clean up and carry on" },
      { step: "repeat", detail: "until morning" }
    ],
    afterword: "The recovery paths are tested against 80+ fault scenarios.",
    highlights: [
      "Coordinates schedules so nothing runs twice or fights over the same resources",
      "A run only counts as successful with fresh evidence that it finished",
      "Recovers cleanly from crashes, outages, closed terminals, and machine restarts, tested against 80+ fault scenarios"
    ],
    stack: ["Python", "Textual", "Windows ConPTY", "PowerShell", "Automated testing"],
    links: [
      { label: "GitHub", href: "https://github.com/ChardXBT/Supervisor-Public" }
    ]
  },
  {
    id: "data-collection",
    type: "collection",
    layout: "index",
    categoryLabel: "Monitoring & Data Tools",
    reelLabel: "monitoring tools",
    label: "Monitoring & Data Tools",
    listMetric: "43K+ archived checks",
    description: "Seven small collectors that watch social feeds and CS2 marketplaces.",
    provenance: "Private repos · only the counts are public",
    metric: "43K+",
    metricNote: "Archived checks across three run archives",
    pitch: "They pull in social posts and marketplace listings, throw out the duplicates, and ping me when something new turns up. Each source watches its own health, so a broken one doesn’t fail quietly.",
    highlights: [],
    stack: ["Python", "Playwright", "SQLite", "OCR", "Browser automation"],
    links: []
  }
]);

// The kinetic phrases are derived from the clickable category labels so the
// animation and the resolved project list cannot drift apart. A project may
// set `reelLabel` when its label does not read naturally after "I build".
export function reelPhrase(project) {
  return `${project.reelLabel ?? project.categoryLabel.toLowerCase()}.`;
}

export const BUILD_CATEGORIES = deepFreeze(PROJECTS.map(reelPhrase));

export const REEL_ITEMS = deepFreeze([...BUILD_CATEGORIES, REEL_SIGNOFF]);
