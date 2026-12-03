import type { ReactNode } from "react"
import type { ClickEvent } from "@/interfaces/clickEvent/clickEvent"
import type { CommonProps } from "@/interfaces/commonProps"

export interface PaginationProps extends CommonProps {
  /** Total number of pages. Nothing is rendered below 1. */
  pageCount: number
  /** Controls the current page (1-based). */
  page?: number
  /** Initial page when uncontrolled; defaults to 1. */
  defaultPage?: number
  /** Reports a requested page change with the next page, then the click or press event that caused it. */
  onPageChange?: (page: number, event: ClickEvent) => void
  /** Keeps the first page visible when the window moves away from it. Default: `false`. */
  showFirst?: boolean
  /** Keeps the last page visible when the window is away from it. Default: `false`. */
  showLast?: boolean
  /** Content of the previous control, for example an icon or a text. Defaults to `<`. */
  previousContent?: ReactNode
  /** Content of the next control, for example an icon or a text. Defaults to `>`. */
  nextContent?: ReactNode
  /** Builds the link destination of a page; renders anchors instead of buttons on Web. Ignored on Native. */
  getHref?: (page: number) => string
  /** Accessible name of the navigation; defaults to `Pagination`. */
  label?: string
  /** Accessible name of the previous page control; defaults to `Previous page`. */
  previousLabel?: string
  /** Accessible name of the next page control; defaults to `Next page`. */
  nextLabel?: string
  /** Builds the accessible name of a page control; defaults to `Page <number>`. */
  pageLabel?: (page: number) => string
}
