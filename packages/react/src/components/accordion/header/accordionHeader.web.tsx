import {
  forwardRef,
  useCallback,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type KeyboardEvent,
  type MouseEvent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import { useAccordionItem } from "../accordionContext"
import type { AccordionHeaderProps } from "./accordionHeader.types"

/**
 * AccordionHeader Component, rendered as a `summary` element on Web.
 * @param children {ReactNode} Header content
 * @param expandIcon {ReactNode} Optional decorative icon rotated when open
 * @param accessibilityLabel {string} Accessible toggle name
 * @param testId {string} Test identifier
 * @param id {string} Toggle identifier; generated when omitted
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * @param ref {Ref<HTMLElement>} Reference to the summary element
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const AccordionHeader: ForwardRefExoticComponent<
  PropsWithChildren<AccordionHeaderProps> & RefAttributes<HTMLElement>
> = forwardRef<HTMLElement, PropsWithChildren<AccordionHeaderProps>>(
  (
    { children, expandIcon, id, testId, className, style, accessibilityLabel },
    ref
  ) => {
    const state = useAccordionItem()
    const classes = useHashClass(clsx("accordion-header", className))
    const iconClasses = useHashClass("accordion-header-icon")
    const handleClick = useCallback(
      (event: MouseEvent<HTMLElement>) => {
        if (state.disabled) event.preventDefault()
      },
      [state.disabled]
    )
    const handleKeyDown = useCallback(
      (event: KeyboardEvent<HTMLElement>) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          if (!state.disabled) event.currentTarget.click()
        }
      },
      [state.disabled]
    )
    return (
      <summary
        ref={ref}
        id={id ?? state.headerId}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
        role="button"
        aria-label={accessibilityLabel}
        aria-expanded={state.open}
        aria-controls={state.bodyId}
        aria-disabled={state.disabled || undefined}
        tabIndex={state.disabled ? -1 : 0}
        onKeyDown={handleKeyDown}
        onClick={handleClick}
      >
        {children}
        {expandIcon != null && (
          <span
            className={iconClasses}
            aria-hidden="true"
            data-open={state.open || undefined}
          >
            {expandIcon}
          </span>
        )}
      </summary>
    )
  }
)
AccordionHeader.displayName = "AccordionHeader"
