import {
  forwardRef,
  useCallback,
  type CSSProperties,
  type ElementType,
  type ForwardRefExoticComponent,
  type KeyboardEvent,
  type PropsWithChildren,
  type Ref,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import type { LinkProps } from "./link.types"

export type LinkRef = HTMLAnchorElement

/**
 * Link navigates to a destination. It can stand alone or sit inside a text.
 * @param children {ReactNode} Link content: text, optionally with an icon
 * @param size {TextSize | `${TextSize}`} Text size; inherits the surrounding text by default
 * @param color {TextColor | `${TextColor}`} Link color; defaults to `primary`
 * @param href {string} Link destination
 * @param to {string} Router destination handed to `routerLink`; used as `href` without `routerLink`
 * @param routerLink {ElementType} Router link component receiving `to`
 * @param onClick {(event: ClickEvent) => void} Activation handler; `preventDefault()` cancels the navigation
 * @param accessibilityLabel {string} Accessible name when the content is only an icon
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param blank {boolean} Opens the destination in a new tab with `target="_blank"` and `rel="noopener noreferrer"`; defaults to false
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Link: ForwardRefExoticComponent<
  PropsWithChildren<LinkProps> & RefAttributes<LinkRef>
> = forwardRef<LinkRef, PropsWithChildren<LinkProps>>(
  (
    {
      children,
      size,
      color,
      href,
      to,
      routerLink,
      blank,
      accessibilityLabel,
      onClick,
      id,
      testId,
      className,
      style,
    },
    ref
  ) => {
    const classes = useHashClass(
      clsx(
        "link",
        size && `link--size-${size}`,
        color && `link--color-${color}`,
        className
      )
    )
    const Component: ElementType = routerLink && to ? routerLink : "a"
    const destination = href ?? to
    // Without destination the anchor is no link: expose it as one only when it is actionable.
    const actionable = !destination && !!onClick

    const handleKeyDown = useCallback(
      (event: KeyboardEvent<HTMLAnchorElement>) => {
        if (event.key === "Enter") event.currentTarget.click()
      },
      []
    )

    return (
      <Component
        ref={ref as Ref<any>}
        id={id}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
        href={Component === "a" ? destination : undefined}
        to={Component === routerLink ? to : undefined}
        target={blank ? "_blank" : undefined}
        rel={blank ? "noopener noreferrer" : undefined}
        role={actionable ? "link" : undefined}
        tabIndex={actionable ? 0 : undefined}
        aria-label={accessibilityLabel}
        onClick={onClick}
        onKeyDown={actionable ? handleKeyDown : undefined}
      >
        {children}
      </Component>
    )
  }
)
Link.displayName = "Link"
