import { Dev } from '@/objects/facets/Dev'
import { VariantProps } from '@/objects/facets/Variant'
import { TouchableOpacity } from 'react-native'
import { IconName, IconNameValues } from '@/components/icon'
import { RadioNativeProps, RadioProps } from '@/components/radio/RadioProps'
import { ReactNode } from 'react'

interface RadioTilePropsCommon extends Dev {
  /** Lays out the tile content horizontally */
  horizontal?: boolean
  /** Icon displayed in the tile */
  icon?: IconName | IconNameValues
  /** Description displayed under the title */
  description?: string | ReactNode
  /** Label of the sticker displayed on the tile */
  sticker?: string
  /** Sticker variant (MAIN|ACCENT|INFO). Default: ACCENT */
  stickerVariant?: VariantProps['variant']
  /** Title of the tile */
  label?: string | ReactNode
}

export interface RadioTileProps extends Omit<RadioProps, 'label'>, RadioTilePropsCommon {}
export interface RadioTileNativeProps extends Omit<RadioNativeProps, 'label'>, RadioTilePropsCommon {}

export type RadioTileRef = HTMLDivElement
export type RadioTileNativeRef = TouchableOpacity
