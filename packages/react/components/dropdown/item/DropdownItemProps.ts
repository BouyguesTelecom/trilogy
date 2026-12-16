import { View } from 'react-native'
import { IconName, IconNameValues } from '@/components/icon/IconNameEnum'
import { ReactNode } from 'react'

/**
 * DropdownItem Interface
 */
export interface DropdownItemProps {
  /** Item content */
  children?: ReactNode
  /** Icon displayed on the left of the content */
  iconName?: IconName | IconNameValues
  /** Marks the item as active/selected */
  active?: boolean
  /** Disables the item */
  disabled?: boolean
  /** Called without argument on click or Enter/Space key press; not called when the item is disabled: `() => void` */
  onSelect?: () => void
}

export type DropdownItemRef = HTMLDivElement | HTMLAnchorElement | HTMLButtonElement
export type DropdownItemNativeRef = View
