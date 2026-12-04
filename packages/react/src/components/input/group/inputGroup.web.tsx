import {
  forwardRef,
  useMemo,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import { InputGroupContext } from "../inputGroupContext"
import type { InputGroupProps } from "./inputGroup.types"

export type InputGroupRef = HTMLDivElement
/**
 * InputGroup lays out one Input with leading or trailing InputGroupAddOn children.
 * @param children {ReactNode} Input and optional add-ons
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CommonProps["style"]} Consumer style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const InputGroup: ForwardRefExoticComponent<
  PropsWithChildren<InputGroupProps> & RefAttributes<InputGroupRef>
> = forwardRef<InputGroupRef, PropsWithChildren<InputGroupProps>>(
  ({ children, id, testId, className, style }, ref) => {
    const classes = useHashClass(clsx("input-group", className))
    const context = useMemo(() => ({ setState: () => {} }), [])
    return (
      <InputGroupContext.Provider value={context}>
        <div
          ref={ref}
          id={id}
          data-testid={testId}
          className={classes}
          style={style as CSSProperties}
        >
          {children}
        </div>
      </InputGroupContext.Provider>
    )
  }
)
InputGroup.displayName = "InputGroup"
