import {
  forwardRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import type { DrawerFooterProps } from "./drawerFooter.types"

/** DrawerFooter contains actions at the bottom of the drawer.
 * @param children {ReactNode} Footer content
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const DrawerFooter: ForwardRefExoticComponent<
  PropsWithChildren<DrawerFooterProps> & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, PropsWithChildren<DrawerFooterProps>>(
  ({ children, id, testId, className, style }, ref) => {
    const classes = useHashClass(clsx("drawer-footer", className))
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
DrawerFooter.displayName = "DrawerFooter"
