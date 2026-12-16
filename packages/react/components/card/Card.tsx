import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { createContext, CSSProperties, Ref, forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { CardProps, CardRef } from '@/components/card/CardProps'

export const CardContext = createContext({ horizontal: false })

/**
 * Card Component
 * Container that groups an image and content, optionally clickable or rendered as a link.
 * @param children {ReactNode} Card content, usually CardImage and CardContent.
 * @param flat {boolean} Flat card: adds a plain border instead of the shadow. Web: no effect when `floating` is set.
 * @param floating {boolean} Floating card: transparent background and no shadow. Web: no effect when `flat` is set.
 * @param horizontal {boolean} Lays out the children in a row. Web also vertically centers them.
 * @param reversed {boolean} Reverses the order of the children. Native: no effect when `horizontal` is set.
 * @param active {boolean} Marks the card as active (highlighted border).
 * @param fullheight {boolean} Card takes the full height of its container.
 * @param radius {Radius | `${Radius}`} Border radius (xs|sm|md|lg|full). Web: no radius class when unset. Native: default `lg`.
 * @param skeleton {boolean} Shows a loading skeleton. Native renders a Skeleton around the children instead of the card.
 * @param onClick {(event?: OnClickEvent) => void} Called on click or press; makes the card interactive. Web: on a link, it also stops the event propagation.
 * @param id {string} Custom id attribute. Native: applied only when none of `horizontal`, `reversed` or `skeleton` is set.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param href {string} Link href, renders the card as an anchor.
 * @param testId {string} Test id applied as `data-testid`.
 * @param className {string} Additional CSS classes.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label read by screen readers; applied only when none of `horizontal`, `reversed` or `skeleton` is set.
 */
const Card = forwardRef<CardRef, CardProps>(
  (
    {
      className,
      id,
      flat,
      horizontal,
      floating,
      skeleton,
      onClick,
      reversed,
      href,
      fullheight,
      active,
      testId,
      radius,
      ...others
    },
    ref,
  ) => {
    const { styled } = useTrilogyContext()

    const hoverStyle: CSSProperties = {
      cursor: 'pointer',
    }

    const classes = hashClass(
      styled,
      clsx(
        'card',
        flat && !floating && is('flat'),
        horizontal && [is('horizontal'), is('vcentered')],
        floating && !flat && is('floating'),
        skeleton && is('loading'),
        reversed && is('reversed'),
        className,
        fullheight && is('fullheight'),
        active && is('active'),
        radius && `radius-${radius}`,
      ),
    )

    if (href) {
      return (
        <a
          data-testid={testId}
          ref={ref as Ref<HTMLAnchorElement>}
          id={id}
          href={href}
          onClick={(e) => {
            onClick?.(e)
            e.stopPropagation()
          }}
          {...others}
          className={classes}
        />
      )
    }

    return (
      <div
        data-testid={testId}
        ref={ref as Ref<HTMLDivElement>}
        id={id}
        onClick={onClick && onClick}
        className={classes}
        style={onClick && { ...hoverStyle }}
        {...others}
      />
    )
  },
)

Card.displayName = ComponentName.Card
export default Card
