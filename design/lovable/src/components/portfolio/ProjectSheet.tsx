import { useEffect, useRef } from "react";
import { DATA_COLLECTION_PROJECTS, type Project } from "@/content/site-content";
import { StackChips } from "./StackChips";

export function ProjectSheet({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) d.showModal();
    if (!project && d.open) d.close();
  }, [project]);

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby="sheet-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {project && (
        <article className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-accent-ink">{project.categoryLabel}</p>
              <h2 id="sheet-title" className="mt-1 text-3xl font-semibold sm:text-4xl">
                {project.label}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="grid size-11 shrink-0 place-items-center rounded-full border border-border text-xl hover:bg-accent"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">{project.provenance}</p>
          <p className="mt-5 text-lg leading-relaxed">{project.description}</p>

          {project.compare ? (
            <dl className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-muted p-4">
                <dt className="text-sm text-muted-foreground">{project.compare.beforeLabel}</dt>
                <dd className="font-display text-2xl">{project.compare.before}</dd>
              </div>
              <div className="rounded-lg bg-primary p-4 text-primary-foreground">
                <dt className="text-sm">{project.compare.afterLabel}</dt>
                <dd className="font-display text-2xl">{project.compare.after}</dd>
              </div>
              <p className="col-span-2 text-sm text-muted-foreground">{project.metricNote}</p>
            </dl>
          ) : (
            <p className="mt-6 rounded-lg bg-muted p-4">
              {project.metricHref ? (
                <a href={project.metricHref} target="_blank" rel="noreferrer" className="font-display text-3xl text-accent-ink underline-offset-4 hover:underline">
                  {project.metric}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                <span className="font-display text-3xl text-accent-ink">{project.metric}</span>
              )}
              <span className="mt-1 block text-sm text-muted-foreground">{project.metricNote}</span>
            </p>
          )}

          <p className="mt-6 leading-relaxed">{project.pitch}</p>
          {project.story?.map((s) => (
            <p key={s} className="mt-3 leading-relaxed">{s}</p>
          ))}

          {project.ledger ? (
            <ol className="mt-6 divide-y divide-border rounded-lg border border-border">
              {[...project.ledger, ...(project.ledgerTotal ? [project.ledgerTotal] : [])].map((l) => (
                <li key={l.step} className="grid grid-cols-[6rem_1fr] gap-3 p-3 text-sm">
                  <span className="font-semibold">{l.step}</span>
                  <span>{l.detail}</span>
                </li>
              ))}
            </ol>
          ) : project.runlog ? (
            <section className="mt-6" aria-labelledby="runlog-title">
              <h3 id="runlog-title" className="text-lg font-semibold">{project.runlogTitle}</h3>
              <p className="text-sm text-muted-foreground">{project.runlogNote}</p>
              <ol className="mt-3 space-y-1 rounded-lg bg-muted p-4 font-mono text-sm">
                {project.runlog.map((r) => (
                  <li key={r.step}>
                    <span className="font-semibold text-accent-ink">{r.step}</span> — {r.detail}
                  </li>
                ))}
              </ol>
              {project.afterword && <p className="mt-3">{project.afterword}</p>}
            </section>
          ) : project.highlights.length > 0 ? (
            <ul className="mt-6 list-disc space-y-2 pl-5">
              {project.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
          ) : null}

          {project.type === "collection" && (
            <ul className="mt-6 space-y-3">
              {DATA_COLLECTION_PROJECTS.map((c) => (
                <li key={c.id} className="rounded-lg border border-border p-3">
                  <p className="font-semibold">{c.label}</p>
                  <p className="text-sm">{c.summary}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{c.sourceLabel}</p>
                </li>
              ))}
            </ul>
          )}

          <h3 className="mt-8 text-lg font-semibold">Built with</h3>
          <StackChips stack={project.stack} />

          {project.links.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {project.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-full bg-foreground px-4 text-sm font-medium text-background hover:opacity-90">
                    {l.label} <span aria-hidden="true">&nbsp;↗</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </article>
      )}
    </dialog>
  );
}
