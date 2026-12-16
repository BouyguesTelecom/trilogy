import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { getBackgroundClassName } from '@/objects/atoms/Background'
import { getColorClassName } from '@/objects/facets/Color'
import { has, is } from '@/services/classify'
import clsx from 'clsx'
import { CSSProperties, RefObject, forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { BoxProps, BoxRef } from '@/components/box/BoxProps'

/**
 * Box Component
 * Surface that groups related content, optionally clickable, usually composed of BoxHeader, BoxContent and BoxFooter.
 * @param children {ReactNode} Box content.
 * @param backgroundColor {TrilogyColor | TrilogyColorValues} Background color of the box.
 * @param backgroundSrc {string} Source of the background image.
 * @param inverted {boolean} Applies the inverted color scheme to the box.
 * @param highlighted {TrilogyColor | TrilogyColorValues} Adds a left highlight border with the given color.
 * @param shadowless {boolean} Removes the box shadow.
 * @param flat {boolean} Flat box: removes the shadow and adds a plain border.
 * @param active {boolean} Marks the box as active (highlighted border). Native also shifts the header up to cover the border.
 * @param radius {Radius | `${Radius}`} Border radius (xs|sm|md|lg|full). Web: no radius class when unset. Native: default `lg`.
 * @param padding {Padding | `${Padding}`} Inner padding (none|xxs|xs|sm|md|lg|xl|xxl|xxxl). Web: applied as a class on the box. Native: shared with BoxHeader, BoxContent and BoxFooter, default `md`.
 * @param headerOffset {boolean} Offsets the box so its header overlaps above it.
 * @param fullheight {boolean} Box takes the full height of its container.
 * @param skeleton {boolean} Shows a loading skeleton. Native renders a Skeleton around the children instead of the box.
 * @param onClick {(event?: OnClickEvent) => void} Called on press; makes the box interactive (pointer cursor on Web, touchable on Native).
 * @param accessibilityLabel {string} Has no effect: it is not forwarded to the rendered element on either platform.
 * @param testId {string} Test id: `data-testid` on Web, `testID` on Native (default `NotSpecified`).
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param href {string} Link href, renders the box as an anchor.
 * @param blank {boolean} Opens the link in a new tab when `href` is set.
 * @param id {string} Custom id attribute.
 * @param className {string} Additional CSS classes.
 */
const Box = forwardRef<BoxRef, BoxProps>(
  (
    {
      inverted,
      children,
      className,
      id,
      onClick,
      skeleton,
      href,
      blank,
      backgroundColor,
      highlighted,
      shadowless,
      backgroundSrc,
      flat,
      headerOffset,
      fullheight,
      active,
      testId,
      radius,
      padding,
      ...others
    },
    ref,
  ): JSX.Element => {
    const { styled } = useTrilogyContext()

    const classes = hashClass(
      styled,
      clsx(
        'box',
        shadowless && is('shadowless'),
        className,
        backgroundColor && has(getBackgroundClassName(backgroundColor)),
        backgroundSrc && has('background'),
        inverted && is('inverted'),
        skeleton && is('loading'),
        highlighted && `${is('highlighted')} ${is(getColorClassName(highlighted))}`,
        flat && is('flat'),
        headerOffset && is('offset-header'),
        fullheight && is('fullheight'),
        active && is('active'),
        radius && `radius-${radius}`,
        padding && `padding-${padding}`,
      ),
    )

    const Tag = href ? 'a' : 'div'

    const hoverStyle: CSSProperties = {
      cursor: 'pointer',
    }

    return (
      <Tag
        data-testid={testId}
        ref={ref as RefObject<HTMLAnchorElement> & RefObject<HTMLDivElement>}
        id={id}
        style={onClick && { ...hoverStyle }}
        href={href}
        {...(href &&
          blank && {
            target: '_blank',
          })}
        onClick={(e) => {
          onClick?.(e)
        }}
        className={classes}
        {...others}
        {...(backgroundSrc && {
          style: {
            backgroundImage: `url(${backgroundSrc})`,
          },
        })}
      >
        {children}
      </Tag>
    )
  },
)
Box.displayName = ComponentName.Box
export default Box
