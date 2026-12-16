import { Accessibility } from '@/objects/facets/Accessibility'
import { AlignableProps } from '@/objects/facets/Alignable'
import { BackgroundProps } from '@/objects/atoms/Background'
import { Clickable } from '@/objects/facets/Clickable'
import { Dev } from '@/objects/facets/Dev'
import { Fullwidth } from '@/objects/facets/Fullwidth'
import { JustifiableProps } from '@/objects/facets/Justifiable'
import { Loadable } from '@/objects/facets/Loadable'
import { ReactNode } from 'react'

type Styles = { [key: string]: any }

export enum ViewMarkup {
  BUTTON = 'button',
  INPUT = 'input',
  A = 'a',
  SPAN = 'span',
  DIV = 'div',
  P = 'p',
  UL = 'ul',
  LI = 'li',
  LABEL = 'label',
  MAIN = 'main',
  SUMMARY = 'summary',
  DETAILS = 'details',
  OL = 'ol',
  DL = 'dl',
  DT = 'dt',
  DD = 'dd',
  DIALOG = 'dialog',
}

export type ViewMarkupValues = `${ViewMarkup}`

/**
 * View Interface
 */
export interface ViewProps
  extends Loadable,
    Clickable,
    JustifiableProps,
    Fullwidth,
    AlignableProps,
    BackgroundProps,
    Accessibility, Dev {
  /** View content */
  children?: ReactNode
  /** Additional CSS classes */
  className?: string
  /** Custom inline style */
  style?: Styles
  /** Enables flex layout (Native: flex 1 instead of 0) */
  flexable?: boolean
  /** Positions the view absolutely at the bottom */
  bottom?: boolean
  /** Custom id attribute (Native: also used as testID and nativeID) */
  id?: string
  /** HTML tag (BUTTON|INPUT|A|SPAN|DIV|P|UL|LI|LABEL|MAIN|SUMMARY|DETAILS|OL|DL|DT|DD|DIALOG). Default: div. */
  markup?: ViewMarkup | ViewMarkupValues
}

export type ViewRef = any
export type ViewNativeRef = any
