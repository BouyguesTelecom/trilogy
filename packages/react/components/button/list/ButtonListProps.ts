import { ButtonListDirectionEnum, ButtonListDirectionEnumValues } from '@/components/button/list/ButtonListEnum'
import { View } from 'react-native'
import type { ButtonProps } from '@/components/button/ButtonProps'
import type { DividerProps } from '@/components/divider/DividerProps'
import { AlignableProps } from '@/objects/facets/Alignable'
import { Dev } from '@/objects/facets/Dev'
import { CommonProps } from '@/objects/facets/CommonProps'
import { ReactElement } from 'react'

type ButtonListChildrenTypes = ReactElement<ButtonProps | DividerProps> | undefined

/**
 * Button List Interface
 */
export interface ButtonListProps extends Dev {
  /** Buttons or dividers of the list */
  children?: ButtonListChildrenTypes | ButtonListChildrenTypes[]
}

/**
 * Button List Web Interface
 */
export interface ButtonListWebProps extends ButtonListProps, CommonProps {
  /** Layout direction (row|column). `column` stacks the buttons vertically */
  direction?: ButtonListDirectionEnum | ButtonListDirectionEnumValues
  /** Horizontal justification of the buttons (START|CENTER|END, or the deprecated ALIGNED_START|ALIGNED_CENTER|ALIGNED_END). Any other value justifies to the start */
  align?: AlignableProps['align']
}

export type ButtonListRef = HTMLDivElement
export type ButtonListNativeRef = View
