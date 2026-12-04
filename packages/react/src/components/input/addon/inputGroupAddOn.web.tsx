import {
  forwardRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import type { InputGroupAddOnProps } from "./inputGroupAddOn.types"

export type InputGroupAddOnRef = HTMLDivElement
/**
 * InputGroupAddOn holds prefix or suffix content; interactive children must have their own accessible name.
 * @param children {ReactNode} Prefix or suffix content
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CommonProps["style"]} Consumer style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const InputGroupAddOn: ForwardRefExoticComponent<
  PropsWithChildren<InputGroupAddOnProps> & RefAttributes<InputGroupAddOnRef>
> = forwardRef<InputGroupAddOnRef, PropsWithChildren<InputGroupAddOnProps>>(
  ({ children, id, testId, className, style }, ref) => {
    const classes = useHashClass(clsx("input-group-add-on", className))
    return (
      <div
        ref={ref}
        id={id}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
      >
        {children}
      </div>
    )
  }
)
InputGroupAddOn.displayName = "InputGroupAddOn"
