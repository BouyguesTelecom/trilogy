import { useCallback, useMemo, useState } from "react"
import type { ClickEvent } from "@/interfaces/clickEvent/clickEvent"

import { getPaginationPages, type PaginationEntry } from "./paginationPages"

type UsePaginationOptions = {
  pageCount: number
  page?: number
  defaultPage?: number
  onPageChange?: (page: number, event: ClickEvent) => void
  showFirst?: boolean
  showLast?: boolean
}

type UsePaginationResult = {
  count: number
  page: number
  entries: PaginationEntry[]
  select: (page: number, event: ClickEvent) => void
}

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max)

/** Shared controlled/uncontrolled page state of Web and Native paginations. */
export const usePagination = ({
  pageCount,
  page,
  defaultPage = 1,
  onPageChange,
  showFirst,
  showLast,
}: UsePaginationOptions): UsePaginationResult => {
  const count = Math.max(0, Math.floor(pageCount) || 0)
  const [innerPage, setInnerPage] = useState(defaultPage)
  const controlled = page !== undefined
  const current = clamp(controlled ? page : innerPage, 1, Math.max(count, 1))
  const entries = useMemo(
    () => getPaginationPages(current, count, { showFirst, showLast }),
    [current, count, showFirst, showLast]
  )
  const select = useCallback(
    (next: number, event: ClickEvent) => {
      const target = clamp(next, 1, Math.max(count, 1))
      if (target === current) return
      if (!controlled) setInnerPage(target)
      onPageChange?.(target, event)
    },
    [controlled, count, current, onPageChange]
  )
  return { count, page: current, entries, select }
}
