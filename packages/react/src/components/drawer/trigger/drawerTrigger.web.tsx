import {
  forwardRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"

import { useDrawer } from "../drawerContext.web"
import type { DrawerTriggerProps } from "./drawerTrigger.types"

export const DrawerTrigger: ForwardRefExoticComponent<
  DrawerTriggerProps & RefAttributes<HTMLElement>
> = forwardRef<HTMLElement, DrawerTriggerProps>(({ children }, ref) => {
  const state = useDrawer()
  const toggle = (event: React.MouseEvent<HTMLElement>) =>
    state.setOpen(!state.open, event)
  if (typeof children === "string")
    return (
      <button
        ref={(node) => {
          state.triggerRef.current = node
          if (typeof ref === "function") ref(node)
          else if (ref) ref.current = node
        }}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={state.open}
        onClick={toggle}
      >
        {children}
      </button>
    )
  return (
    <span
      ref={(node) => {
        const target = node?.firstElementChild as HTMLElement | null
        if (target) {
          state.triggerRef.current = target
          target.setAttribute("aria-haspopup", "dialog")
          target.setAttribute("aria-expanded", String(state.open))
        }
        if (typeof ref === "function") ref(target)
        else if (ref) ref.current = target
      }}
      onClickCapture={toggle as React.MouseEventHandler<HTMLSpanElement>}
    >
      {children}
    </span>
  )
})
DrawerTrigger.displayName = "DrawerTrigger"
