import {
  forwardRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import type { DrawerHeaderProps } from "./drawerHeader.types"

export const DrawerHeader: ForwardRefExoticComponent<
  PropsWithChildren<DrawerHeaderProps> & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, PropsWithChildren<DrawerHeaderProps>>(
  ({ children, id, testId, className, style }, ref) => {
    const classes = useHashClass(clsx("drawer-header", className))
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
DrawerHeader.displayName = "DrawerHeader"
