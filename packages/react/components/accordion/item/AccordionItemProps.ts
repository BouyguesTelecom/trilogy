import { View } from 'react-native'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Dev } from '@/objects/facets/Dev'
import { MouseEvent as ReactMouseEvent, ReactNode, TouchEvent as ReactTouchEvent } from 'react'

export type TargetElement = HTMLElement & {
  active?: boolean
  id?: string
}

/**
 * OnClickEvent type
 */
export type OnClickEvent = ReactMouseEvent<HTMLElement> | ReactTouchEvent<HTMLElement> | { target: TargetElement }

export interface OnClickCallback {
  (e: OnClickEvent): void
}

/**
 * AccordionItem Interface
 */
export interface AccordionItemProps extends CommonProps, Dev {
  /** Item content (AccordionHeader and AccordionBody components) */
  children: ReactNode | Array<ReactNode>
  /** Open state of the item (Web: `open` attribute of the `<details>`; Native: initial state, kept in sync when it changes) */
  open?: boolean
  /** Called when the item is clicked or pressed, never when `disabled` */
  onClick?: OnClickCallback
  /** Prevents opening and click handling, and applies the disabled style */
  disabled?: boolean
}

export type AccordionItemRef = HTMLDetailsElement
export type AccordionItemNativeRef = View
