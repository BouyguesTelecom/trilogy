import {
  forwardRef,
  type ForwardRefExoticComponent,
  type ReactElement,
  type RefAttributes,
} from "react"

import { useModal } from "../modalContext.web"
import type { ModalTriggerProps } from "./modalTrigger.types"

export const ModalTrigger: ForwardRefExoticComponent<
  ModalTriggerProps & RefAttributes<HTMLElement>
> = forwardRef<HTMLElement, ModalTriggerProps>(({ children }, ref) => {
  const state = useModal()
  const toggle = (event: React.MouseEvent<HTMLElement>) =>
    state.setOpen(!state.open, event)

  if (typeof children === "string") {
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
  }

  return (
    <span
      ref={(node) => {
        const target = node?.firstElementChild as HTMLElement | null
        if (target) {
          target.setAttribute("aria-haspopup", "dialog")
          target.setAttribute("aria-expanded", String(state.open))
          state.triggerRef.current = target
        }
        if (typeof ref === "function") ref(target)
        else if (ref) ref.current = target
      }}
      onClickCapture={toggle as React.MouseEventHandler<HTMLSpanElement>}
    >
      {children as ReactElement}
    </span>
  )
})
ModalTrigger.displayName = "ModalTrigger"
