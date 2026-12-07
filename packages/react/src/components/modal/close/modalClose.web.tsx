import {
  forwardRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import { useModal } from "../modalContext.web"
import type { ModalCloseProps } from "./modalClose.types"

/** ModalClose requests closing the modal with a default XXL icon.
 * @param children {ReactNode} Optional visible close content
 * @param accessibilityLabel {string} Accessible name; defaults to `Close` for the icon
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ModalClose: ForwardRefExoticComponent<
  ModalCloseProps & RefAttributes<HTMLButtonElement>
> = forwardRef<HTMLButtonElement, ModalCloseProps>(
  ({ id, testId, className, style, accessibilityLabel, children }, ref) => {
    const state = useModal()
    const classes = useHashClass(clsx("modal-close", className))
    const iconClass = useHashClass("modal-close-icon")
    return (
      <button
        ref={ref}
        type="button"
        id={id}
        data-testid={testId}
        className={classes}
        style={style as React.CSSProperties}
        aria-label={accessibilityLabel ?? (children ? undefined : "Close")}
        onClick={(event) => state.setOpen(false, event)}
      >
        {children || (
          <span className={iconClass} aria-hidden="true">
            ×
          </span>
        )}
      </button>
    )
  }
)
ModalClose.displayName = "ModalClose"
