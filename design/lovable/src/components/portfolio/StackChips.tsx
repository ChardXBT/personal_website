export function StackChips({ stack }: { stack: string[] }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Built with">
      {stack.map((s) => (
        <li key={s} className="rounded-full border border-border bg-background/60 px-2.5 py-0.5 text-xs font-medium">
          {s}
        </li>
      ))}
    </ul>
  );
}
