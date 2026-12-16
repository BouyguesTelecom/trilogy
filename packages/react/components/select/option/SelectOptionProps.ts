import { ClickEvent } from '@/events/OnClickEvent'
import { IconName, IconNameValues } from '@/components/icon'
import { Accessibility } from '@/objects/facets/Accessibility'
import { Dev } from '@/objects/facets/Dev'
import { CommonProps } from '@/objects/facets/CommonProps'
import { TouchableOpacity } from 'react-native'

/**
 * Select Option Interface
 */
export interface SelectOptionProps<T extends string | number = string> extends Accessibility, Dev, CommonProps {
  /** Option text, takes precedence over `label` */
  children?: string
  /** Option text when `children` is not set; on Web also `aria-label` of the native `<option>` */
  label?: string
  /** Value of the option, read by the parent Select */
  value?: T
  /** Disables the option */
  disabled?: boolean
  /** Called when the option is clicked; on Web only called by the native `<option>` */
  onClick?: ClickEvent
  /** Icon displayed in the option; on Web only with the custom or multiple dropdown */
  iconName?: IconName | IconNameValues
}

export type SelectOptionRef = HTMLOptionElement | HTMLLIElement
export type SelectOptionNativeRef = TouchableOpacity
