export type PaginationEntry = number | "ellipsis-start" | "ellipsis-end"

export type PaginationPagesOptions = {
  showFirst?: boolean
  showLast?: boolean
}

/**
 * Returns the visible entries of a pagination: a window of page numbers and an
 * ellipsis where pages are hidden. Up to 5 pages are all shown; beyond, the
 * first (or last) 4 pages are shown near the edges and 3 pages around the
 * current one in the middle. `showFirst` and `showLast` keep the first and the
 * last page visible; a gap of a single page shows that page, not an ellipsis.
 */
export const getPaginationPages = (
  page: number,
  pageCount: number,
  { showFirst = false, showLast = false }: PaginationPagesOptions = {}
): PaginationEntry[] => {
  if (pageCount < 1) return []
  if (pageCount <= 5) {
    return Array.from({ length: pageCount }, (_, index) => index + 1)
  }
  const first = page <= 3 ? 1 : page >= pageCount - 2 ? pageCount - 3 : page - 1
  const last = page <= 3 ? 4 : page >= pageCount - 2 ? pageCount : page + 1
  const entries: PaginationEntry[] = []
  if (first > 1) {
    if (showFirst) entries.push(1)
    if (showFirst && first === 3) entries.push(2)
    else entries.push("ellipsis-start")
  }
  for (let value = first; value <= last; value++) entries.push(value)
  if (last < pageCount) {
    if (showLast && last === pageCount - 2) entries.push(pageCount - 1)
    else entries.push("ellipsis-end")
    if (showLast) entries.push(pageCount)
  }
  return entries
}
