import React from "react";

/** Inline: **bold** and `code`. Everything else is plain text (no HTML injection). */
function inline(text: string, key: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    out.push(tok.startsWith("**") ? <strong key={`${key}-${i++}`}>{tok.slice(2, -2)}</strong> : <code key={`${key}-${i++}`}>{tok.slice(1, -1)}</code>);
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/**
 * Minimal markdown for the blog data: ## / ### headings (rendered one level below the page h1),
 * fenced code, - / * lists, 1. lists, paragraphs.
 */
/** Split on blank lines, but keep fenced code blocks (which may contain blank lines) in one piece. */
function splitBlocks(src: string): string[] {
  const blocks: string[] = [];
  let cur: string[] = [];
  let inFence = false;
  const flush = () => {
    if (cur.length) blocks.push(cur.join("\n"));
    cur = [];
  };
  for (const line of src.trim().split("\n")) {
    if (/^\s*```/.test(line)) inFence = !inFence;
    if (!inFence && line.trim() === "" && !/^\s*```/.test(line)) flush();
    else cur.push(line);
  }
  flush();
  return blocks;
}

const isTableRow = (l: string) => /^\s*\|.*\|\s*$/.test(l);
const isSeparator = (l: string) => /^\s*\|(\s*:?-{3,}:?\s*\|)+\s*$/.test(l);
const cells = (l: string) => l.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());

export function renderMarkdown(src: string): React.ReactNode[] {
  const blocks = splitBlocks(src);
  // shift headings so the shallowest one in the post becomes an h2 (the page title is the h1)
  const levels = blocks.map((b) => /^(#{1,6})\s/.exec(b.trim())?.[1].length ?? 9);
  const shift = Math.min(...levels) - 2;
  const H = (n: number, k: string, text: string) => {
    const lvl = Math.min(6, Math.max(2, n - shift));
    const Tag = `h${lvl}` as "h2" | "h3" | "h4" | "h5" | "h6";
    return <Tag key={k}>{inline(text, k)}</Tag>;
  };
  return blocks.map((raw, idx) => {
    const b = raw.trim();
    const k = `b${idx}`;
    if (b.startsWith("```")) {
      const lines = b.split("\n");
      const end = lines[lines.length - 1].trim() === "```" ? -1 : undefined;
      return <pre key={k}><code>{lines.slice(1, end).join("\n")}</code></pre>;
    }
    const hm = /^(#{1,6})\s+([\s\S]*)$/.exec(b);
    if (hm) return H(hm[1].length, k, hm[2]);
    const lines = b.split("\n");
    if (lines.length >= 2 && lines.every(isTableRow) && isSeparator(lines[1])) {
      const head = cells(lines[0]);
      return (
        <div key={k} className="table-wrap">
          <table>
            <thead>
              <tr>{head.map((c, j) => <th key={j} scope="col">{inline(c, `${k}h${j}`)}</th>)}</tr>
            </thead>
            <tbody>
              {lines.slice(2).map((l, r) => (
                <tr key={r}>{cells(l).map((c, j) => <td key={j}>{inline(c, `${k}r${r}c${j}`)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    if (lines.every((l) => /^\s*[*-]\s+/.test(l))) {
      return <ul key={k}>{lines.map((l, j) => <li key={j}>{inline(l.replace(/^\s*[*-]\s+/, ""), `${k}${j}`)}</li>)}</ul>;
    }
    if (lines.every((l) => /^\s*\d+[.)]\s+/.test(l))) {
      return <ol key={k}>{lines.map((l, j) => <li key={j}>{inline(l.replace(/^\s*\d+[.)]\s+/, ""), `${k}${j}`)}</li>)}</ol>;
    }
    // a paragraph followed by list lines (e.g. "With every PR:\n* a\n* b")
    const firstList = lines.findIndex((l) => /^\s*[*-]\s+/.test(l));
    if (firstList > 0 && lines.slice(firstList).every((l) => /^\s*[*-]\s+/.test(l))) {
      return (
        <React.Fragment key={k}>
          <p>{inline(lines.slice(0, firstList).join(" "), `${k}p`)}</p>
          <ul>{lines.slice(firstList).map((l, j) => <li key={j}>{inline(l.replace(/^\s*[*-]\s+/, ""), `${k}${j}`)}</li>)}</ul>
        </React.Fragment>
      );
    }
    return <p key={k}>{lines.map((l, j) => <React.Fragment key={j}>{j > 0 && <br />}{inline(l, `${k}${j}`)}</React.Fragment>)}</p>;
  });
}
