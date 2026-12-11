// Escape untrusted text (logs, user input, AI output) for inline Markdown so it
// cannot inject links, HTML, tables or new block structure into the export.
export function escapeMarkdown(value: unknown): string {
  return String(value ?? '')
    .replace(/[\\`|[\]<>&*_#]/g, ch => `\\${ch}`)
    .replace(/\r?\n/g, ' ')
}

// Wrap raw text in a code fence longer than any backtick run inside it,
// so the content stays verbatim and cannot close the fence early.
export function codeFence(value: string): string {
  const longestRun = Math.max(0, ...(value.match(/`+/g) ?? []).map(run => run.length))
  const fence = '`'.repeat(Math.max(3, longestRun + 1))
  return `${fence}\n${value}\n${fence}`
}
