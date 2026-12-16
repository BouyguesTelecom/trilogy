import { AlignableProps } from '@/objects/facets/Alignable'
import { Dev } from '@/objects/facets/Dev'
import { StatusProps } from '@/objects/facets/Status'
import { TrilogyColor, TrilogyColorValues } from '@/objects/facets/Color'
import { ReactElement, ReactNode } from 'react'
import { ProgressRadialItemProps } from '@/components/progress/radial/item/ProgressRadialItemProps'
import { CommonProps } from '@/objects/facets/CommonProps'
import { View } from 'react-native'

/**
 * Progress Radial Interface
 */

export interface ProgressRadialProps extends StatusProps, AlignableProps, CommonProps, Dev {
  /** Custom center content, used when `label` and `description` do not apply */
  children?: ReactElement<ProgressRadialItemProps> | ReactNode
  /** Main text at the center of the indicator */
  label?: string | ReactNode
  /** Progress percent (0-100) */
  value?: number
  /** No effect: not read by the component */
  valueColor?: TrilogyColor | TrilogyColorValues
  /** Second progress percent drawn after `value` (dual progress) */
  secondValue?: number
  /** Color of the second progress. Default: the main color */
  secondValueColor?: TrilogyColor | TrilogyColorValues
  /** Secondary text at the center of the indicator */
  description?: string | ReactNode
  /** Draws the progress at 100%, whatever `value` */
  full?: boolean
  /** Displays a filled disk with the label and description instead of a ring */
  disk?: boolean
  /** Displays a loading placeholder instead of the progress */
  skeleton?: boolean
  /** Displays a smaller progress radial */
  small?: boolean
}

export type ProgressRadialRef = HTMLDivElement
export type ProgressRadialNativeRef = View
