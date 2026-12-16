import { FC } from 'react'

import { autoLayoutChildrenHandler, parseChildren } from '@/components/autolayout/AutoLayout.helpers'
import { AutoLayoutProps } from '@/components/autolayout/AutoLayoutProps'
import { DEFAULT_SPACING_MATRIX } from '@/components/autolayout/DefaultSpacingMatrix'
import { ComponentName } from '@/components/enumsComponentsName'
import { Spacer, SpacerSize } from '@/components/spacer'

/**
 * AutoLayout Component
 * Wrapper that spaces its children automatically (Web: renders them in an `autolayout` container).
 * @param children {ReactNode} Child components to lay out
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param edges {EdgeType[]} Edges that get a spacer of `edgeSize` (top|bottom)
 * @param edgeSize {SpacerSize} Size of the spacer added on each edge. Default: SpacerSize.TWO
 * @param noSpace {boolean} Disables the automatic spacing between children
 * @param matrix {SpacingMatrix} Spacing rules applied between children. Default: DEFAULT_SPACING_MATRIX. Deprecated
 */
const AutoLayout: FC<AutoLayoutProps> = ({
  children,
  matrix = DEFAULT_SPACING_MATRIX,
  edges,
  edgeSize = SpacerSize.TWO,
  noSpace,
}): JSX.Element => {
  const hasBottomEdge = edges?.includes('bottom')
  const hasTopEdge = edges?.includes('top')
  return (
    <>
      {hasTopEdge && <Spacer size={edgeSize} />}
      {noSpace
        ? children
        : parseChildren({
            children,
            handleBetweenChildren: (props) => autoLayoutChildrenHandler(matrix, props),
          })}
      {hasBottomEdge && <Spacer size={edgeSize} />}
    </>
  )
}

AutoLayout.displayName = ComponentName.AutoLayout

export default AutoLayout
