import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { getBackgroundClassName } from '@/objects/atoms/Background'
import { has } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { BoxFooterProps, BoxFooterRef } from '@/components/box/footer/BoxFooterProps'

/**
 * BoxFooter Component
 * Footer area of a Box.
 * @param children {ReactNode} Footer content. Native wraps a plain string in a Text.
 * @param backgroundColor {TrilogyColor | TrilogyColorValues} Background color of the footer.
 * @param testId {string} Test id: `data-testid` on Web, `testID` on Native.
 * @param id {string} Custom id attribute.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label read by screen readers.
 */
const BoxFooter = forwardRef<BoxFooterRef, BoxFooterProps>(
  ({ className, children, backgroundColor, id, testId, ...others }, ref): JSX.Element => {
    const { styled } = useTrilogyContext()

    return (
      <div
        data-testid={testId}
        ref={ref}
        id={id}
        className={hashClass(
          styled,
          clsx('box-footer', backgroundColor && has(getBackgroundClassName(backgroundColor)), className),
        )}
        {...others}
      >
        {children}
      </div>
    )
  },
)

BoxFooter.displayName = ComponentName.BoxFooter
export default BoxFooter
