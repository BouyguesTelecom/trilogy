import { TouchableOpacity } from 'react-native'
import { CheckboxProps } from '@/components/checkbox/CheckboxProps'
import { IconName, IconNameValues } from '@/components/icon'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Dev } from '@/objects/facets/Dev'
import { VariantProps } from '@/objects/facets/Variant'
import { ReactNode } from 'react'

export interface CheckboxTileProps extends Omit<CheckboxProps, 'label'>, CommonProps, Dev {
  /** Horizontal layout of the tile */
  horizontal?: boolean
  /** Icon shown in the tile */
  icon?: IconName | IconNameValues
  /** Description shown under the label */
  description?: string | ReactNode
  /** Text of the sticker shown on the tile */
  sticker?: string
  /** Variant of the sticker: `MAIN`, `ACCENT` or `INFO` */
  stickerVariant?: VariantProps['variant']
  /** Title of the tile */
  label?: string | ReactNode
}

export type CheckboxTileRef = HTMLDivElement
export type CheckboxTileNativeRef = TouchableOpacity
