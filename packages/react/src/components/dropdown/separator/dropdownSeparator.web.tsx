import {
  forwardRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import type { DropdownSeparatorProps } from "./dropdownSeparator.types"

/** DropdownSeparator separates groups of menu items.
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const DropdownSeparator: ForwardRefExoticComponent<
  DropdownSeparatorProps & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, DropdownSeparatorProps>(
  ({ id, testId, className, style }, ref) => {
    const classes = useHashClass(clsx("dropdown-separator", className))
    return (
      <div
        ref={ref}
        id={id}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
        role="separator"
      />
    )
  }
)
DropdownSeparator.displayName = "DropdownSeparator"
