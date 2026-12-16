import { View } from 'react-native'
import { AlignableProps } from '@/objects/facets/Alignable'
import { Dev } from '@/objects/facets/Dev'
import { CommonProps } from '@/objects/facets/CommonProps'
import { GridItemSize, GridSize } from '@/objects/facets/Grid'
import { ReactNode } from 'react'

export interface RadioTilesProps extends AlignableProps, CommonProps, Dev {
  /** RadioTile elements of the group */
  children: ReactNode;
  /** Id of the element labelling the group, set as `aria-labelledby` */
  accessibilityLabelledBy?: string;
  /** Number of grid columns, as a number (1-12) or per breakpoint */
  numberCols?: GridSize | GridItemSize
}

export type RadioTilesRef = HTMLDivElement
export type RadioTilesNativeRef = View
