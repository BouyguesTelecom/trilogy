import { View } from 'react-native'
import { IconName, IconNameValues } from '@/components/icon/IconNameEnum'
import { ClickEvent } from '@/events/OnClickEvent'
import { Accessibility } from '@/objects/facets/Accessibility'
import { Clickable } from '@/objects/facets/Clickable'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Dev } from '@/objects/facets/Dev'
import { StatusProps } from '@/objects/facets/Status'
import { AlertMarkup, AlertMarkupValues } from '@/components/alert/AlertEnum'
import { ReactNode } from 'react'

export enum ToasterAlertPosition {
  TOP = 'top',
  BOTTOM = 'bottom',
}
export enum ToasterAlertFloat {
  RIGHT = 'right',
  LEFT = 'left',
}

export interface ToasterStatusProps extends StatusProps, Clickable, Accessibility, Dev {
  /** Application content wrapped by `ToasterAlertProvider` (Web `ToasterAlert`: custom toast content replacing the default layout) */
  children?: ReactNode
  /** Additional CSS classes of the toast */
  className?: string
  /** Extra content displayed below the description */
  toasterChildren?: ReactNode
  /** Icon displayed in the toast */
  iconName?: IconName | IconNameValues
  /** Toast title */
  title?: string | ReactNode
  /** Toast description */
  description?: string | ReactNode
  /** No effect: not read by any implementation */
  deletable?: ClickEvent | boolean
  /** Called with the click event when the close icon is clicked or pressed, which also closes the toast on Native */
  closable?: ClickEvent
  /** Vertical position of the toast (top|bottom). Default: top on Web, bottom on Native */
  position?: ToasterAlertPosition
  /** Horizontal position of the toast (right|left). Default: left */
  float?: ToasterAlertFloat
  /** Display duration in ms. Default: 5000 */
  duration?: number
  /** Offset from the screen edge. Default: 0 px on Web, 10 on Native */
  offset?: number
  /** Shows the toast, hides it when `false` */
  display?: boolean
  /** Called without arguments when the toast is shown */
  onShow?: () => void
  /** Called without arguments when the toast is hidden */
  onHide?: () => void
  /** Title tag (p|h2|h3|h4|h5|h6) */
  markup?: AlertMarkup | AlertMarkupValues
}

/**
 * Alert Interface
 */
export interface AlertProps extends StatusProps, Clickable, Accessibility, Dev, CommonProps {
  /** Custom icon. Default: icon matching `status`, or the info icon */
  iconName?: IconName | IconNameValues
  /** Alert title (Web: a string is rendered as a Title with the `markup` tag; Native: always rendered as text) */
  title?: string | ReactNode
  /** Alert description (a string is rendered as text) */
  description?: string | ReactNode
  /** Shows the alert, renders an empty element when `false`. Default: true */
  display?: boolean
  /** No effect: not read by any implementation */
  toaster?: boolean
  /** Banner style (Web: `is-banner` class; Native: no border, no radius, centered text) */
  banner?: boolean
  /** Title tag (p|h2|h3|h4|h5|h6) applied to a string title */
  markup?: AlertMarkup | AlertMarkupValues
}

export type AlertRef = HTMLDivElement
export type AlertNativeRef = View
