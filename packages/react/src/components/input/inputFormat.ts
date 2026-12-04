const SIGNIFICANT = /[\p{L}\p{N}]/u

/** Position in `formatted` that keeps as many letters and digits before it as `caret` had in `raw`. */
export function getFormattedCaret(
  raw: string,
  caret: number,
  formatted: string
): number {
  let wanted = 0
  for (const char of raw.slice(0, caret)) {
    if (SIGNIFICANT.test(char)) wanted += 1
  }
  if (wanted === 0) return 0
  let seen = 0
  let index = 0
  for (const char of formatted) {
    index += char.length
    if (SIGNIFICANT.test(char)) {
      seen += 1
      if (seen === wanted) return index
    }
  }
  return formatted.length
}
