import {
  forwardRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass"

import type { ControlProps } from "./control.types"

export type ControlRef = HTMLDivElement

/** Control frames a form field and its optional add-ons.
 * @param children {ReactNode} Control content
 * @param status {ControlStatus | `${ControlStatus}`} Validation status
 * @param disabled {boolean} Disabled border state
 * @param focused {boolean} Focused state on Native
 * @param counter {boolean} Reserves and identifies a textarea counter
 * @param accessibilityLabel {string} Accessible label
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CommonProps["style"]} Consumer style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Control: ForwardRefExoticComponent<
  PropsWithChildren<ControlProps> & RefAttributes<ControlRef>
> = forwardRef<ControlRef, PropsWithChildren<ControlProps>>(
  (
    {
      children,
      status,
      disabled,
      counter,
      id,
      testId,
      accessibilityLabel,
      className,
      style,
    },
    ref
  ) => {
    const classes = useHashClass(clsx("control", className))
    return (
      <div
        ref={ref}
        id={id}
        data-testid={testId}
        aria-label={accessibilityLabel}
        className={classes}
        style={style as CSSProperties}
        data-status={status}
        data-disabled={disabled || undefined}
        data-counter={counter || undefined}
      >
        {children}
      </div>
    )
  }
)

Control.displayName = "Control"
