import { ToasterAlertFloat, ToasterAlertPosition } from '@/components/alert/AlertProps'
import { IconName, IconNameValues } from '@/components/icon'
import { Accessibility } from '@/objects/facets/Accessibility'
import { StatusProps } from '@/objects/facets/Status'
import { AlertMarkup, AlertMarkupValues } from '@/components/alert/AlertEnum'

/**
 * Toast parameters accepted by `show()`
 */
export interface ToastProps extends StatusProps, Accessibility {
  /** Toast title */
  title: string
  /** Custom id attribute */
  id?: string
  /** Toast description */
  description?: string
  /** Icon displayed in the toast */
  iconName?: IconName | IconNameValues
  /** Called without arguments when the toast is clicked or pressed */
  onClick?: () => void
  /** Called without arguments when the close icon is clicked or pressed, which also closes the toast on Native */
  closable?: () => void
  /** Called without arguments when the toast is hidden */
  onHide?: () => void
  /** Title tag (p|h2|h3|h4|h5|h6) */
  markup?: AlertMarkup | AlertMarkupValues
}

interface ToastConfig {
  /** Vertical position of the toast (top|bottom). Default: top on Web, bottom on Native */
  position?: ToasterAlertPosition
  /** Horizontal position of the toast (right|left). Default: left */
  float?: ToasterAlertFloat
  /** Display duration in ms. Default: 5000 */
  duration?: number
  /** Offset from the screen edge. Default: 0 px on Web, 10 on Native */
  offset?: number
}

export type ToasterShowContext = (params: ToastConfig & ToastProps) => void
