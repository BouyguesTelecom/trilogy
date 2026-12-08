import {
  forwardRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass"

import type { HelpProps } from "./help.types"

export type HelpRef = HTMLParagraphElement

/** Help displays supporting or validation text below a form control.
 * @param children {ReactNode} Supporting or validation text
 * @param status {HelpStatus | `${HelpStatus}`} Semantic validation color: `success`, `warning`, or `error`
 * @param disabled {boolean} Uses the disabled text color; defaults to false
 * @param accessibilityLabel {string} Accessible label when the visible content needs clarification
 * @param id {string} Element identifier, for example when referenced by a control description
 * @param testId {string} Test identifier
 * @param style {CommonProps["style"]} Consumer style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Help: ForwardRefExoticComponent<
  PropsWithChildren<HelpProps> & RefAttributes<HelpRef>
> = forwardRef<HelpRef, PropsWithChildren<HelpProps>>(
  (
    {
      children,
      id,
      testId,
      accessibilityLabel,
      className,
      style,
      status,
      disabled,
    },
    ref
  ) => {
    const classes = useHashClass(
      clsx(
        "help",
        status && `help--${status}`,
        disabled && "help--disabled",
        className
      )
    )
    return (
      <p
        ref={ref}
        id={id}
        data-testid={testId}
        aria-label={accessibilityLabel}
        className={classes}
        style={style as CSSProperties}
      >
        {children}
      </p>
    )
  }
)

Help.displayName = "Help"
