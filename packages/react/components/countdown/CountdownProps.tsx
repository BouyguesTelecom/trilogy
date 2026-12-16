import { type View } from 'react-native'
import { ClickEvent } from '@/events/OnClickEvent'
import { CommonProps } from '@/objects/facets/CommonProps'
import { CountdownFormat } from '@/components/countdown/CountdownEnum'
import { Dev } from '@/objects/facets/Dev'

/**
 * Countdown Interface
 */
export interface CountdownProps extends CommonProps, Dev {
  /** Date to reach before the end of the countdown. Web: only read on first render; Native: follows changes of the prop */
  deadline: Date
  /** Units displayed (dd-hh-mm-ss|hh-mm-ss|mm-ss|ss|dd|dd-hh|dd-hh-mm). Default: all units; units with a non-zero value are always displayed */
  format?: CountdownFormat
  /** Called with `null` as event when the countdown reaches zero: `(e?: OnClickEvent) => void` */
  event?: ClickEvent
  /** Smaller countdown */
  small?: boolean
  /** Not read by the component, so it has no effect */
  inverted?: boolean
}

export type CountdownRef = HTMLUListElement
export type CountdownNativeRef = View
