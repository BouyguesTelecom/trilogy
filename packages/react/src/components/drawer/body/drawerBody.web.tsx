import {
  forwardRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import type { DrawerBodyProps } from "./drawerBody.types"

/** DrawerBody contains the drawer's scrollable body.
 * @param children {ReactNode} Body content
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const DrawerBody: ForwardRefExoticComponent<
  PropsWithChildren<DrawerBodyProps> & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, PropsWithChildren<DrawerBodyProps>>(
  ({ children, id, testId, className, style }, ref) => {
    const classes = useHashClass(clsx("drawer-body", className))
    return (
      <div
        ref={ref}
        id={id}
        data-testid={testId}
        className={classes}
        style={style as React.CSSProperties}
      >
        {children}
      </div>
    )
  }
)
DrawerBody.displayName = "DrawerBody"
