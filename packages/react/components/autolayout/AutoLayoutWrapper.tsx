import { FC, ReactNode } from 'react'

import AutoLayout from '@/components/autolayout/AutoLayout'
import type { SpacingMatrix } from '@/components/autolayout/SpacingMatrix'

/**
 * AutoLayoutWrapper Component
 * Wraps its children in an AutoLayout, or renders them as is when disabled.
 * @param children {ReactNode} Child components to lay out
 * @param autolayout {boolean | SpacingMatrix} Enables the automatic layout (`false` renders children as is), or passes a spacing matrix to AutoLayout, which uses it on Native only. Default: true
 */
const AutoLayoutWrapper: FC<{
  autolayout: boolean | SpacingMatrix
  children: ReactNode
}> = ({ autolayout = true, children }) => {
  if (autolayout === true) {
    return <AutoLayout>{children}</AutoLayout>
  } else if (autolayout) {
    return <AutoLayout matrix={autolayout}>{children}</AutoLayout>
  } else {
    return <>{children}</>
  }
}

export default AutoLayoutWrapper
