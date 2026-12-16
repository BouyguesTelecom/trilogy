import { Icon, IconName } from '@/components/icon'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { useEffect, useState, forwardRef, useCallback } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { PaginationProps, PaginationRef } from '@/components/pagination/PaginationProps'

/**
 * Pagination Component
 * Page navigation with previous/next arrows and a sliding window of page numbers.
 * @param length {number} Total number of pages
 * @param defaultPage {number} Initially active page. Default: 1. Web: changing it moves to that page; Native: read on mount only.
 * @param onClick {(event: Pager) => void} Called with the pager (`currentPage`, `length`, `endPage`, `pages`) when the page changes. Web: the argument is also the click event (`Pager & MouseEvent<HTMLAnchorElement>`) and is not called for a disabled arrow; Native: the argument is the pager only.
 * @param testId {string} Test id (Web: `data-testid`; Native: `testID`)
 * @param id {string} Custom id attribute
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param href {(page: number) => string} Builds the `href` of each arrow and page link from its target page number (SEO links)
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label set on the root view
 */
const Pagination = forwardRef<PaginationRef, PaginationProps>(
  ({ className, id, length, defaultPage = 1, onClick, href, testId, ...others }, ref): JSX.Element => {
    const [currentPage, setCurrentPage] = useState<number>(defaultPage)
    const { styled } = useTrilogyContext()
    const classes = hashClass(styled, clsx('pagination', className))

    const getPages = useCallback(
      (page: number) => {
        let startPage = 1
        let endPage = 5
        if (length <= 5) {
          startPage = 1
          endPage = length
        } else {
          if (page <= 3) {
            startPage = 1
            endPage = 4
          } else if (page + 3 >= length) {
            startPage = length - 3
            endPage = length
          } else {
            startPage = page - 1
            endPage = page + 1
          }
        }
        const pages = [...Array(endPage + 1 - startPage).keys()].map((i) => startPage + i)
        return {
          endPage,
          pages,
        }
      },
      [length],
    )

    const [pages, setPages] = useState(() => getPages(defaultPage).pages)
    const isFirstPage = currentPage === 1
    const isLastPage = currentPage === length

    useEffect(() => {
      setCurrentPage(defaultPage)
      setPages(getPages(defaultPage).pages)
    }, [defaultPage])

    return (
      <nav ref={ref} id={id} className={classes} data-testid={testId} {...others}>
        <a
          className={hashClass(styled, clsx('pagination-previous'))}
          {...(currentPage === 1 ? { 'aria-disabled': true } : {})}
          onClick={(e) => {
            if (isFirstPage) {
              e.preventDefault()
              return
            }
            const nextPage = currentPage - 1
            const nextPages = getPages(nextPage)
            if (onClick) onClick(Object.assign(e, nextPages, { currentPage: nextPage, length }))
            if (currentPage !== 1) {
              setCurrentPage(nextPage)
              setPages(nextPages.pages)
            }
          }}
          href={href?.(currentPage - 1)}
        >
          <Icon name={IconName.ARROW_LEFT} />
        </a>
        <ul className={hashClass(styled, clsx('pagination-list'))}>
          {!pages.includes(1) && (
            <li>
              <span className={hashClass(styled, clsx('pagination-ellipsis'))}>…</span>
            </li>
          )}
          {pages.map((pageNumber) => (
            <li key={pageNumber}>
              <a
                className={hashClass(styled, clsx('pagination-link'))}
                {...(currentPage === pageNumber ? { 'aria-current': true } : {})}
                aria-label={`Aller à la page ${pageNumber}`}
                onClick={(e) => {
                  const nextPages = getPages(pageNumber)
                  if (onClick) onClick(Object.assign(e, nextPages, { currentPage: pageNumber, length }))
                  setCurrentPage(pageNumber)
                  setPages(nextPages.pages)
                }}
                href={href?.(pageNumber)}
              >
                {pageNumber}
              </a>
            </li>
          ))}
          {!pages.includes(length) && (
            <li>
              <span className={hashClass(styled, clsx('pagination-ellipsis'))}>…</span>
            </li>
          )}
        </ul>
        <a
          className={hashClass(styled, clsx('pagination-next'))}
          {...(currentPage === Math.max(length) ? { 'aria-disabled': true } : {})}
          onClick={(e) => {
            if (isLastPage) {
              e.preventDefault()
              return
            }
            const nextPage = currentPage + 1
            const nextPages = getPages(nextPage)
            if (onClick) onClick(Object.assign(e, nextPages, { currentPage: nextPage, length }))
            if (currentPage !== Math.max(length)) {
              setCurrentPage(currentPage + 1)
              setPages(nextPages.pages)
            }
          }}
          href={href?.(currentPage + 1)}
        >
          <Icon name={IconName.ARROW_RIGHT} />
        </a>
      </nav>
    )
  },
)

Pagination.displayName = ComponentName.Pagination
export default Pagination
