import {
  forwardRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { theme } from "@/constants/theme"
import { clsx } from "@/utils/clsx"
import { getBackgroundThemeKey } from "@/utils/getBackgroundThemeKey"
import { getTextColorFromBackground } from "@/utils/getTextColorFromBackground"

import { useHashClass } from "@/hooks/useHashClass.web"

import { BadgePlacement, BadgeSize, type BadgeProps } from "./badge.types"

export type BadgeRef = HTMLSpanElement | HTMLButtonElement

/** Badge Component.
 * @param children {ReactNode} Optional element to wrap and decorate with the badge
 * @param label {ReactNode} Content displayed inside the badge
 * @param placement {BadgePlacement | `${BadgePlacement}`} Corner when wrapping content; defaults to `top-right`
 * @param size {BadgeSize} Fixed size: `default` (24px high) or `small` (16px high); defaults to `default`
 * @param background {BackgroundColors} Semantic background color; defaults to `secondary`; the text is the default color on a light background, white otherwise
 * @param onClick {(event: ClickEvent) => void} Called with the original click event when the badge is activated
 * @param accessibilityLabel {string} Accessible name, especially for icon-only interactive badges
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * @param ref {Ref<BadgeRef>} Reference to the badge element: a button when interactive, otherwise a span
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Badge: ForwardRefExoticComponent<
  PropsWithChildren<BadgeProps> & RefAttributes<BadgeRef>
> = forwardRef<BadgeRef, PropsWithChildren<BadgeProps>>(
  (
    {
      children,
      label,
      placement = BadgePlacement.topRight,
      size = BadgeSize.default,
      background = "secondary",
      onClick,
      accessibilityLabel,
      id,
      testId,
      className,
      style,
    },
    ref
  ) => {
    // Web has no JS theme mode, so the text color is computed from the light theme colors.
    const textColor = getTextColorFromBackground(
      theme.colors.light[getBackgroundThemeKey(background)]
    )
    const classes = useHashClass(
      clsx(
        "badge",
        `badge--${size}`,
        background === "background" ? "bg" : `bg-${background}`,
        `text-${textColor}`,
        className
      )
    )
    const containerClasses = useHashClass(
      clsx("badge-container", `badge-container--${placement}`)
    )
    const badge = onClick ? (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type="button"
        id={id}
        data-testid={children == null ? testId : undefined}
        className={classes}
        style={style as CSSProperties}
        aria-label={accessibilityLabel}
        onClick={onClick}
      >
        {label}
      </button>
    ) : (
      <span
        ref={ref as React.Ref<HTMLSpanElement>}
        id={id}
        data-testid={children == null ? testId : undefined}
        className={classes}
        style={style as CSSProperties}
        aria-label={accessibilityLabel}
      >
        {label}
      </span>
    )
    return children == null ? (
      badge
    ) : (
      <span className={containerClasses} data-testid={testId}>
        {children}
        {badge}
      </span>
    )
  }
)
Badge.displayName = "Badge"
