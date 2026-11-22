// Redesigned copy of the live 404.html.
export function NotFoundPage() {
  return (
    <main aria-labelledby="page-title" className="flex min-h-screen items-center bg-background px-5">
      <div className="mx-auto w-full max-w-2xl">
        <p className="text-sm font-semibold tracking-[0.2em] text-accent-ink">404 · Page not found</p>
        <h1 id="page-title" className="mt-3 text-4xl font-semibold sm:text-6xl">Hmm, that page isn’t here.</h1>
        <p className="mt-4 text-lg text-muted-foreground">The link might be old, or the page moved. Happens to the best of us.</p>
        <a href="/" className="mt-8 inline-flex min-h-11 items-center rounded-full bg-primary px-5 font-medium text-primary-foreground hover:opacity-90">← Back home</a>
      </div>
    </main>
  );
}

