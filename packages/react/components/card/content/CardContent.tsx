import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { CardContentProps, CardContentRef } from '@/components/card/content/CardContentProps'

/**
 * CardContent Component
 * Content area of a Card.
 * @param children {ReactNode} Card content.
 * @param testId {string} Test id: `data-testid` on Web, `testID` on Native.
 * @param id {string} Custom id attribute.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label read by screen readers.
 */
const CardContent = forwardRef<CardContentRef, CardContentProps>(
  ({ children, className, id, testId, ...others }, ref): JSX.Element => {
    const { styled } = useTrilogyContext()
    return (
      <div data-testid={testId} ref={ref} id={id} className={hashClass(styled, clsx('card-content', className))} {...others}>
        {children}
      </div>
    )
  },
)

CardContent.displayName = ComponentName.CardContent
export default CardContent
