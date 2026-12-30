type MediaRange = { type: string; q: number };

function parseAccept(accept: string): MediaRange[] {
  return accept.split(",").map((part) => {
    const [type, ...params] = part.split(";").map((value) => value.trim().toLowerCase());
    const q = params.find((param) => param.startsWith("q="));
    const quality = q ? Number(q.slice(2)) : 1;
    return { type, q: Number.isFinite(quality) ? quality : 0 };
  });
}

/**
 * True when the client names text/markdown and does not prefer HTML over it (RFC 9110 quality values).
 * A tie goes to Markdown: browsers never name it, so whoever does can read it.
 */
export function prefersMarkdown(accept: string | null): boolean {
  const ranges = parseAccept(accept ?? "");
  const quality = (...types: string[]) =>
    types.map((type) => ranges.find((range) => range.type === type)?.q).find((q) => q !== undefined) ?? 0;

  const markdown = quality("text/markdown");
  return markdown > 0 && markdown >= quality("text/html", "text/*", "*/*");
}
