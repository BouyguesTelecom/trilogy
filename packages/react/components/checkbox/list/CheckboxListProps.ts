import { View } from 'react-native'
import type { CheckboxProps } from '@/components/checkbox/CheckboxProps'
import type { DividerProps } from '@/components/divider/DividerProps'
import { AlignableProps } from '@/objects/facets/Alignable'
import { Dev } from '@/objects/facets/Dev'
import { CommonProps } from '@/objects/facets/CommonProps'
import { ReactElement } from 'react'

type CheckboxListChildrenTypes = ReactElement<CheckboxProps | DividerProps> | undefined

/**
 * Checkbox List Interface
 */
export interface CheckboxListProps {
  /** Checkbox and Divider elements of the group */
  children?: CheckboxListChildrenTypes | CheckboxListChildrenTypes[]
  /** Label of the group; a red `*` is added when a child checkbox is required */
  label?: string
}

/**
 * Checkbox List Web Interface
 */
export interface CheckboxListWebProps extends CheckboxListProps, CommonProps, Dev {
  /** Horizontal alignment of the checkboxes: `START`, `CENTER` or `END` */
  align?: AlignableProps['align']
  /** Additional CSS classes */
  className?: string
  /** Lays the checkboxes out horizontally on mobile */
  horizontalMobile?: boolean
  /** Stacks the checkboxes vertically on desktop */
  verticalDesktop?: boolean
  /** Id of the element that labels the group (`aria-labelledby`) */
  accessibilityLabelledBy?: string
}

export type CheckboxListRef = HTMLDivElement
export type CheckboxListNativeRef = View
