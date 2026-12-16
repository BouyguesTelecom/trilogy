import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { getBackgroundClassName } from '@/objects/atoms/Background'
import { has } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { BoxContentProps, BoxContentRef } from '@/components/box/content/BoxContentProps'

/**
 * BoxContent Component
 * Main content area of a Box.
 * @param children {ReactNode} Content of the box. Native wraps a plain string in a Text.
 * @param backgroundColor {TrilogyColor | TrilogyColorValues} Background color of the content area.
 * @param backgroundSrc {string} Source of the background image.
 * @param inverted {boolean} Has no effect: it is not read by the component on either platform.
 * @param testId {string} Test id: `data-testid` on Web, `testID` on Native.
 * @param id {string} Custom id attribute.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label read by screen readers.
 */
const BoxContent = forwardRef<BoxContentRef, BoxContentProps>(
  ({ children, className, id, backgroundColor, backgroundSrc, testId, ...others }, ref): JSX.Element => {
    const { styled } = useTrilogyContext()

    const classes = hashClass(
      styled,
      clsx(
        'box-content',
        backgroundColor && has(getBackgroundClassName(backgroundColor)),
        backgroundSrc && has('background'),
        className,
      ),
    )
    return (
      <div
        data-testid={testId}
        ref={ref}
        id={id}
        className={classes}
        {...(backgroundSrc && {
          style: {
            backgroundImage: `url(${backgroundSrc})`,
          },
        })}
        {...others}
      >
        {children}
      </div>
    )
  },
)

BoxContent.displayName = ComponentName.BoxContent
export default BoxContent
