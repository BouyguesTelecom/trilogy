import { View } from 'react-native'
import { AlignableProps } from '@/objects/facets/Alignable'
import { CommonProps } from '@/objects/facets/CommonProps'
import { GridItemSize, GridSize } from '@/objects/facets/Grid'
import { Dev } from '@/objects/facets/Dev'
import { ReactNode } from 'react'

export interface CheckboxTilesProps extends AlignableProps, CommonProps, Dev {
  /** CheckboxTile elements of the group */
  children: ReactNode;
  /** Id of the element that labels the group */
  accessibilityLabelledBy?: string;
  /** Number of columns of the grid (1-12), or per breakpoint */
  numberCols?: GridSize | GridItemSize
}

export type CheckboxTilesRef = HTMLDivElement
export type CheckboxTilesNativeRef = View
