import { FC } from 'react'

import { AutoLayoutProps } from '@/components/autolayout/AutoLayoutProps'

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
const AutoLayout: FC<AutoLayoutProps> = ({ children }): JSX.Element => {
  return <div className={'autolayout'}>{children}</div>
}

export default AutoLayout
