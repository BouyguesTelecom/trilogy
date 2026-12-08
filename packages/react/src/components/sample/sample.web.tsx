import {
  forwardRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass"

import type { SampleProps } from "./sample.types"

export type SampleRef = HTMLParagraphElement

/** Sample displays secondary example text below a form label.
 * @param children {ReactNode} Example or supplementary text
 * @param accessibilityLabel {string} Accessible label when the visible content needs clarification
 * @param id {string} Element identifier, for example when referenced by a control description
 * @param testId {string} Test identifier
 * @param style {CommonProps["style"]} Consumer style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Sample: ForwardRefExoticComponent<
  PropsWithChildren<SampleProps> & RefAttributes<SampleRef>
> = forwardRef<SampleRef, PropsWithChildren<SampleProps>>(
  ({ children, id, testId, accessibilityLabel, className, style }, ref) => {
    const classes = useHashClass(clsx("sample", className))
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

Sample.displayName = "Sample"
