import { TouchableOpacity } from 'react-native'
import { ClickEvent } from '@/events/OnClickEvent'
import { Accessibility } from '@/objects/facets/Accessibility'
import { Clickable } from '@/objects/facets/Clickable'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Dev } from '@/objects/facets/Dev'
import { ReactNode } from 'react'

/**
 * Chips Interface
 */
export interface ChipsProps extends Clickable, Accessibility, Dev, CommonProps {
  /** Chips content */
  children: string | ReactNode
  /** Called when the chips is pressed: `(e?: OnClickEvent) => void`; `e` is the click event on Web and the press event on Native */
  onClick?: ClickEvent
  /** Renders the chips as selected (`aria-pressed` on Web); on Native also shows a check icon when the parent ChipsList is `multiple` */
  active?: boolean
  /** Disables the chips */
  disabled?: boolean
}

export type ChipsRef = HTMLButtonElement
export type ChipsNativeRef = TouchableOpacity
