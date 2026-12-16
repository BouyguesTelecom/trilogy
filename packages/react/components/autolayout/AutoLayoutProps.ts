import { ReactNode } from 'react'

import { SpacingMatrix } from '@/components/autolayout/SpacingMatrix'
import { SpacerSize } from '@/components/spacer'

type EdgeType = 'bottom' | 'top'

type AutoLayoutProps = {
  /** Child components to lay out */
  children: ReactNode
  /** Edges that get a spacer of `edgeSize` (top|bottom) */
  edges?: EdgeType[]
  /** Size of the spacer added on each edge. Default: SpacerSize.TWO */
  edgeSize?: SpacerSize
  /** Disables the automatic spacing between children */
  noSpace?: boolean
  /**
   * Spacing rules applied between children. Default: DEFAULT_SPACING_MATRIX
   * @deprecated
   */
  matrix?: SpacingMatrix
}

export type { AutoLayoutProps, EdgeType }
