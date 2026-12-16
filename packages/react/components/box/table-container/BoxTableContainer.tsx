import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { BoxTableContainerProps, BoxTableContainerRef } from '@/components/box/table-container/BoxTableContainerProps'

/**
 * BoxTableContainer Component
 * Box-styled wrapper for a table.
 * @param children {string | ReactNode} Table content.
 * @param testId {string} Test id: `data-testid` on Web, `testID` on Native.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label read by screen readers.
 */
const BoxTableContainer = forwardRef<BoxTableContainerRef, BoxTableContainerProps>(
  ({ className, testId, ...others }, ref): JSX.Element => {
    const { styled } = useTrilogyContext()

    return (
      <div
        ref={ref}
        data-testid={testId}
        className={hashClass(styled, clsx('box table-container', className))}
        {...others}
      />
    )
  },
)
BoxTableContainer.displayName = ComponentName.BoxTableContainer
export default BoxTableContainer
