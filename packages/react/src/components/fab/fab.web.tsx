import {
  forwardRef,
  useCallback,
  type CSSProperties,
  type FocusEvent,
  type ForwardRefExoticComponent,
  type KeyboardEvent,
  type MouseEvent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import type { FabProps } from "./fab.types"
import { useFab } from "./useFab"

/**
 * Fab floating action button: an icon button that expands to show its label.
 * @param children {ReactNode} Label shown when the Fab is extended
 * @param icon {ReactNode} Always visible content, usually an icon
 * @param extended {boolean} Controls the expansion; defaults to uncontrolled
 * @param defaultExtended {boolean} Initial uncontrolled expansion; defaults to false
 * @param onExtendedChange {(extended: boolean, event?: InteractionEvent) => void} Expansion change request with the next value, then the causing event; `event` is `undefined` when a timer causes it
 * @param disabled {boolean} Prevents activation; defaults to false
 * @param placement {FabPlacement} Edge offsets in pixels (`top`, `right`, `bottom`, `left`) that position the Fab inside the closest positioned parent, or in the viewport with `fixed`; the Fab stays in the normal flow by default
 * @param fixed {boolean} Pins the Fab to the viewport with `position: fixed` so it stays in place while the page scrolls; applies with `placement`; defaults to false
 * @param delay {number} Milliseconds before the label expands after a hover or focus; no delay by default
 * @param timeout {number} Milliseconds after which an expanded Fab collapses by itself; stays expanded by default until the pointer leaves or focus moves away
 * @param onClick {(event: ClickEvent) => void} Activation handler
 * @param accessibilityLabel {string} Accessible name; set it when there is no label
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Fab: ForwardRefExoticComponent<
  PropsWithChildren<FabProps> & RefAttributes<HTMLButtonElement>
> = forwardRef<HTMLButtonElement, PropsWithChildren<FabProps>>(
  (
    {
      children,
      icon,
      extended,
      defaultExtended,
      onExtendedChange,
      disabled = false,
      placement,
      fixed,
      delay,
      timeout,
      accessibilityLabel,
      onClick,
      id,
      testId,
      className,
      style,
    },
    ref
  ) => {
    const {
      extended: isExtended,
      expand,
      collapse,
    } = useFab({
      extended,
      defaultExtended,
      onExtendedChange,
      delay,
      timeout,
    })
    const classes = useHashClass(
      clsx(
        "fab",
        isExtended && "fab--extended",
        placement && "fab--placed",
        placement && fixed && "fab--fixed",
        className
      )
    )
    const iconClass = useHashClass("fab-icon")
    const labelClass = useHashClass("fab-label")
    const labelTextClass = useHashClass("fab-label-text")

    const handleEnter = useCallback(
      (
        event: MouseEvent<HTMLButtonElement> | FocusEvent<HTMLButtonElement>
      ) => {
        if (!disabled) expand(event)
      },
      [disabled, expand]
    )
    const handleBlur = useCallback(
      (event: FocusEvent<HTMLButtonElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null))
          collapse(event)
      },
      [collapse]
    )
    const handleKeyDown = useCallback(
      (event: KeyboardEvent<HTMLButtonElement>) => {
        if (event.key === "Escape" && isExtended) collapse(event)
      },
      [isExtended, collapse]
    )
    const handleClick = useCallback(
      (event: MouseEvent<HTMLButtonElement>) => {
        if (disabled) return
        onClick?.(event)
      },
      [disabled, onClick]
    )

    return (
      <button
        ref={ref}
        id={id}
        data-testid={testId}
        type="button"
        className={classes}
        style={
          placement
            ? {
                top: placement.top,
                right: placement.right,
                bottom: placement.bottom,
                left: placement.left,
                ...(style as CSSProperties),
              }
            : (style as CSSProperties)
        }
        disabled={disabled}
        aria-label={accessibilityLabel}
        onClick={handleClick}
        onMouseEnter={handleEnter}
        onMouseLeave={collapse}
        onFocus={handleEnter}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
      >
        {icon != null && (
          <span className={iconClass} aria-hidden="true">
            {icon}
          </span>
        )}
        {children != null && (
          <span className={labelClass}>
            <span className={labelTextClass}>{children}</span>
          </span>
        )}
      </button>
    )
  }
)
Fab.displayName = "Fab"
