import {
  forwardRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import type { DropdownGroupProps } from "./dropdownGroup.types"

/** DropdownGroup groups menu items.
 * @param children {ReactNode} Menu items
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const DropdownGroup: ForwardRefExoticComponent<
  PropsWithChildren<DropdownGroupProps> & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, PropsWithChildren<DropdownGroupProps>>(
  ({ children, id, testId, className, style }, ref) => {
    const classes = useHashClass(clsx("dropdown-group", className))
    return (
      <div
        ref={ref}
        id={id}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
        role="group"
      >
        {children}
      </div>
    )
  }
)
DropdownGroup.displayName = "DropdownGroup"
