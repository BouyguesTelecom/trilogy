import { View } from 'react-native'
import type { DividerProps } from '@/components/divider/DividerProps'
import type { RadioProps } from '@/components/radio/RadioProps'
import { AlignableProps } from '@/objects/facets/Alignable'
import { Dev } from '@/objects/facets/Dev'
import { CommonProps } from '@/objects/facets/CommonProps'
import { ReactElement } from 'react'

type RadioListChildrenTypes = ReactElement<RadioProps | DividerProps> | undefined

/**
 * Radio List Interface
 */
export interface RadioListProps {
  /** Radios (and dividers) of the list */
  children?: RadioListChildrenTypes | RadioListChildrenTypes[]
  /** Group label shown above the radios */
  label?: string
}

/**
 * Radio List Web Interface
 */
export interface RadioListWebProps extends RadioListProps, CommonProps, Dev {
  /** Aligns the radios (CENTER|START|END, or the deprecated ALIGNED_ values) */
  align?: AlignableProps['align']
  /** Additional CSS classes applied on the radio group element */
  className?: string
  /** Displays the radios horizontally on mobile */
  horizontalMobile?: boolean
  /** Displays the radios vertically on desktop */
  verticalDesktop?: boolean
  /** Id of the element labelling the group, set as `aria-labelledby` */
  accessibilityLabelledBy?: string
}

export type RadioListRef = HTMLDivElement
export type RadioListNativeRef = View
