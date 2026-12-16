import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { getBackgroundClassName } from '@/objects/atoms/Background'
import { getAlignClassName } from '@/objects/facets/Alignable'
import { has, is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { BoxHeaderProps, BoxHeaderRef } from '@/components/box/header/BoxHeaderProps'

/**
 * BoxHeader Component
 * Header area of a Box.
 * @param children {ReactNode} Header content. A plain string is wrapped in a `p` on Web and a Text on Native.
 * @param variant {TrilogyColor | TrilogyColorValues} Background color of the header. Web: no background class when unset. Native: default `MAIN`.
 * @param verticalAlign {Align | AlignValues | Alignable | AlignableValues} Has no effect: it is not read by the component on either platform.
 * @param testId {string} Test id: `data-testid` on Web, `testID` on Native.
 * @param id {string} Custom id attribute.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param align {Align | AlignValues | Alignable | AlignableValues} Horizontal alignment of the header content (START|CENTER|END); STRETCH adds no class.
 * @param className {string} Additional CSS classes.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label read by screen readers.
 */
const BoxHeader = forwardRef<BoxHeaderRef, BoxHeaderProps>(
  ({ children, className, id, align, variant, testId, ...others }, ref): JSX.Element => {
    const { styled } = useTrilogyContext()
    let alignClass = null
    if (align) {
      alignClass =
        (getAlignClassName(align) === 'aligned-start' && is('justified-start')) ||
        (getAlignClassName(align) === 'aligned-center' && is('justified-center')) ||
        (getAlignClassName(align) === 'aligned-end' && is('justified-end')) ||
        null
    }
    const classes = hashClass(
      styled,
      clsx('box-header', className, variant && has(getBackgroundClassName(variant)), align && alignClass),
    )

    return (
      <div ref={ref} id={id} className={classes} data-testid={testId} {...others}>
        {children && typeof children.valueOf() === 'string' ? <p>{children}</p> : children}
      </div>
    )
  },
)
BoxHeader.displayName = ComponentName.BoxHeader
export default BoxHeader
