import {
  forwardRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import { useDrawer } from "../drawerContext.web"
import type { DrawerCloseProps } from "./drawerClose.types"

export const DrawerClose: ForwardRefExoticComponent<
  DrawerCloseProps & RefAttributes<HTMLButtonElement>
> = forwardRef<HTMLButtonElement, DrawerCloseProps>(
  ({ id, testId, className, style, accessibilityLabel, children }, ref) => {
    const state = useDrawer()
    const classes = useHashClass(clsx("drawer-close", className))
    const iconClass = useHashClass("drawer-close-icon")
    return (
      <button
        ref={ref}
        type="button"
        id={id}
        data-testid={testId}
        className={classes}
        style={style as React.CSSProperties}
        aria-label={accessibilityLabel ?? (children ? undefined : "Close")}
        onClick={(event) => state.setOpen(false, event)}
      >
        {children || (
          <span className={iconClass} aria-hidden="true">
            ×
          </span>
        )}
      </button>
    )
  }
)
DrawerClose.displayName = "DrawerClose"
