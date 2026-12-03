import {
  forwardRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type ReactNode,
  type RefAttributes,
} from "react"
import type { ClickEvent } from "@/interfaces/clickEvent/clickEvent"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import type { PaginationProps } from "./pagination.types"
import { usePagination } from "./usePagination"

const defaultPageLabel = (value: number): string => `Page ${value}`

type PaginationControlProps = {
  arrow?: boolean
  current?: boolean
  disabled?: boolean
  link?: boolean
  href?: string
  label: string
  onSelect: (event: ClickEvent) => void
  children: ReactNode
}

const PaginationControl = ({
  arrow = false,
  current = false,
  disabled = false,
  link = false,
  href,
  label,
  onSelect,
  children,
}: PaginationControlProps) => {
  const classes = useHashClass(
    clsx(
      arrow ? "pagination-arrow" : "pagination-item",
      current && "pagination-item--current",
      disabled && "pagination-arrow--disabled"
    )
  )
  if (link) {
    return disabled ? (
      <span
        className={classes}
        role="link"
        aria-disabled="true"
        aria-label={label}
      >
        {children}
      </span>
    ) : (
      <a
        className={classes}
        href={href}
        aria-label={label}
        aria-current={current ? "page" : undefined}
        onClick={onSelect}
      >
        {children}
      </a>
    )
  }
  return (
    <button
      type="button"
      className={classes}
      disabled={disabled}
      aria-label={label}
      aria-current={current ? "page" : undefined}
      onClick={onSelect}
    >
      {children}
    </button>
  )
}

/**
 * Pagination navigation with previous/next controls and a window of pages.
 * @param pageCount {number} Total number of pages; nothing is rendered below 1
 * @param page {number} Controls the current page (1-based)
 * @param defaultPage {number} Initial page when uncontrolled; defaults to 1
 * @param onPageChange {(page: number, event: ClickEvent) => void} Reports a requested page change
 * @param showFirst {boolean} Keeps the first page visible; defaults to false
 * @param showLast {boolean} Keeps the last page visible; defaults to false
 * @param previousContent {ReactNode} Content of the previous control; defaults
to `<`
 * @param nextContent {ReactNode} Content of the next control; defaults to `>`
 * @param label {string} Accessible name of the navigation; defaults to
`Pagination`
 * @param previousLabel {string} Accessible name of the previous control;
defaults to `Previous page`
 * @param nextLabel {string} Accessible name of the next control; defaults to
`Next page`
 * @param pageLabel {(page: number) => string} Accessible name of a page;
defaults to `Page <number>`
 * @param id {string} Navigation identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style overrid
e
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param getHref {(page: number) => string} Builds a page destination; renders
anchors instead of buttons
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Pagination: ForwardRefExoticComponent<
  PaginationProps & RefAttributes<HTMLElement>
> = forwardRef<HTMLElement, PaginationProps>(
  (
    {
      pageCount,
      page,
      defaultPage,
      onPageChange,
      showFirst,
      showLast,
      previousContent,
      nextContent,
      getHref,
      label = "Pagination",
      previousLabel = "Previous page",
      nextLabel = "Next page",
      pageLabel = defaultPageLabel,
      id,
      testId,
      className,
      style,
    },
    ref
  ) => {
    const classes = useHashClass(clsx("pagination", className))
    const listClass = useHashClass("pagination-list")
    const ellipsisClass = useHashClass("pagination-ellipsis")
    const state = usePagination({
      pageCount,
      page,
      defaultPage,
      onPageChange,
      showFirst,
      showLast,
    })
    if (state.count < 1) return null
    const hrefOf = (value: number) => getHref?.(value)
    const isFirst = state.page <= 1
    const isLast = state.page >= state.count
    return (
      <nav
        ref={ref}
        id={id}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
        aria-label={label}
      >
        <ul className={listClass}>
          <li>
            <PaginationControl
              arrow
              disabled={isFirst}
              link={Boolean(getHref)}
              href={isFirst ? undefined : hrefOf(state.page - 1)}
              label={previousLabel}
              onSelect={(event) => state.select(state.page - 1, event)}
            >
              {previousContent ?? "<"}
            </PaginationControl>
          </li>
          {state.entries.map((entry) =>
            typeof entry === "number" ? (
              <li key={entry}>
                <PaginationControl
                  current={entry === state.page}
                  link={Boolean(getHref)}
                  href={hrefOf(entry)}
                  label={pageLabel(entry)}
                  onSelect={(event) => state.select(entry, event)}
                >
                  {entry}
                </PaginationControl>
              </li>
            ) : (
              <li key={entry}>
                <span className={ellipsisClass} aria-hidden="true">
                  …
                </span>
              </li>
            )
          )}
          <li>
            <PaginationControl
              arrow
              disabled={isLast}
              link={Boolean(getHref)}
              href={isLast ? undefined : hrefOf(state.page + 1)}
              label={nextLabel}
              onSelect={(event) => state.select(state.page + 1, event)}
            >
              {nextContent ?? ">"}
            </PaginationControl>
          </li>
        </ul>
      </nav>
    )
  }
)
Pagination.displayName = "Pagination"
