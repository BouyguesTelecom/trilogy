import { Accessibility } from '@/objects/facets/Accessibility'
import { Dev } from '@/objects/facets/Dev'
import { View } from 'react-native'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Pager } from '@/components/pagination/PaginationEnum'
import { MouseEvent as ReactMouseEvent } from 'react'

/**
 * Pagination Interface
 */
export interface PaginationProps extends Accessibility, Dev, CommonProps {
  /** Total number of pages */
  length: number
  /** Initially active page. Default: 1 */
  defaultPage?: number
  /** Called with the pager and the click event (`Pager & MouseEvent<HTMLAnchorElement>`) when the page changes */
  onClick?: (event: Pager & ReactMouseEvent<HTMLAnchorElement>) => void
  /** Builds the `href` of each arrow and page link from its target page number */
  href?: (page: number) => string
}

export interface PaginationNativeProps extends Omit<PaginationProps, 'onClick'> {
  /** Called with the pager (`currentPage`, `length`, `endPage`, `pages`) when the page changes */
  onClick?: (event: Pager) => void
}

export type PaginationRef = HTMLElement
export type PaginationNativeRef = View
