// Deep links keep the live site's format: #project=<id>
export function parseProjectHash(hash: string, ids: readonly string[]): string | null {
  const m = /^#project=([\w-]+)$/.exec(decodeURIComponent(hash));
  const id = m?.[1];
  return id && ids.includes(id) ? id : null;
}
