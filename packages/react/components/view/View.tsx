import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { getAlignClassName } from '@/objects/facets/Alignable'
import { getBackgroundClassName } from '@/objects/atoms/Background'
import { getJustifyClassName } from '@/objects/facets/Justifiable'
import { getLoadingClassName } from '@/objects/facets/Loadable'
import { has, is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { ViewMarkup, ViewMarkupValues, ViewProps, ViewRef } from '@/components/view/ViewProps'

/**
 * View Component
 * Generic layout container, equivalent of a div on Web and a View on Native.
 * @param children {ReactNode} View content
 * @param backgroundColor {TrilogyColor} Background color
 * @param backgroundSrc {string} Background image source (Web: replaces the style prop)
 * @param fullwidth {boolean} Makes the view take the full width. Default: true.
 * @param flexable {boolean} Enables flex layout (Native: flex 1 instead of 0)
 * @param justify {Justify} Main-axis alignment of the content (CENTER|START|END|SPACE_BETWEEN|SPACE_AROUND|SPACE_EVENLY)
 * @param align {Align} Cross-axis alignment of the content (CENTER|START|END|STRETCH)
 * @param style {Object} Custom inline style
 * @param onClick {(event?: OnClickEvent) => void} Called on click (Native: on press of a wrapper around the children); the event may be undefined.
 * @param id {string} Custom id attribute (Native: also used as testID and nativeID)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param markup {ViewMarkup} HTML tag (BUTTON|INPUT|A|SPAN|DIV|P|UL|LI|LABEL|MAIN|SUMMARY|DETAILS|OL|DL|DT|DD|DIALOG). Default: div.
 * @param loading {Loading} Loading state (LOADING|LOADED), or true for the loading style
 * @param inverted {boolean} Uses the inverted color style
 * @param className {string} Additional CSS classes
 * @param testId {string} Test id for test integration (data-testid)
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param bottom {boolean} Positions the view absolutely at the bottom
 * @param accessibilityLabel {string} Accessibility label
 */
const View = forwardRef<ViewRef, ViewProps>(
  (
    {
      children,
      style,
      className,
      loading,
      onClick,
      backgroundColor,
      backgroundSrc,
      inverted,
      fullwidth = true,
      markup,
      flexable,
      justify,
      align,
      testId,
      ...others
    },
    ref,
  ): JSX.Element => {
    const { styled } = useTrilogyContext()

    const isCorrectMarkup = (stringMarkup: ViewMarkup | ViewMarkupValues) => {
      if (stringMarkup in ViewMarkup || Object.values(ViewMarkup).includes(stringMarkup as ViewMarkup)) return true
    }

    const Tag: any = markup && isCorrectMarkup(markup) ? markup : 'div'

    const classes = hashClass(
      styled,
      clsx(
        typeof loading === 'string' && is(getLoadingClassName(loading)),
        typeof loading === 'boolean' ? is('loading') : is('loaded'),
        backgroundColor && has(getBackgroundClassName(backgroundColor)),
        backgroundSrc && has('background'),
        (inverted && is('inverted')) || is('base'),
        fullwidth && is('fullwidth'),
        flexable && is('flex'),
        typeof justify === 'string' && is(getJustifyClassName(justify)),
        typeof align === 'string' && is(getAlignClassName(align)),
        className,
      ),
    )

    return (
      <Tag
        ref={ref}
        onClick={onClick}
        style={style}
        className={classes}
        data-testid={testId}
        {...(backgroundSrc && {
          style: {
            backgroundImage: `url(${backgroundSrc})`,
            backgroundSize: 'cover',
            backgroundPosition: '50%',
          },
        })}
        {...others}
      >
        {children}
      </Tag>
    )
  },
)

export default View
