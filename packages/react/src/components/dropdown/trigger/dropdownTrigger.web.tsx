import {
  forwardRef,
  type ForwardRefExoticComponent,
  type MouseEvent,
  type RefAttributes,
} from "react"

import { useDropdown } from "../dropdownContext"
import type { DropdownTriggerProps } from "./dropdownTrigger.types"

/** DropdownTrigger toggles its menu.
 * @param children {ReactElement} Single element used as the trigger
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param None. {—}
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param None. {—}
 */
export const DropdownTrigger: ForwardRefExoticComponent<
  DropdownTriggerProps & RefAttributes<HTMLElement>
> = forwardRef<HTMLElement, DropdownTriggerProps>((props, ref) => {
  const state = useDropdown()

  return (
    <span
      ref={(node) => {
        const target = node?.firstElementChild as HTMLElement | null
        if (!target) return
        state.triggerRef.current = target
        target.setAttribute("aria-haspopup", "menu")
        target.setAttribute("aria-expanded", String(state.open))
        target.setAttribute("aria-controls", state.menuId)
        if (typeof ref === "function") ref(target)
        else if (ref) ref.current = target
      }}
      style={{ display: "contents" }}
      // Capture : Button arrête la propagation de son clic, un onClick de bubbling ne serait jamais appelé.
      onClickCapture={(event: MouseEvent<HTMLSpanElement>) => {
        const target = event.currentTarget.firstElementChild
        if (target?.matches(':disabled, [aria-disabled="true"]')) return
        state.onClick?.(event as unknown as MouseEvent<HTMLElement>)
        state.setOpen(!state.open)
      }}
    >
      {props.children}
    </span>
  )
})
DropdownTrigger.displayName = "DropdownTrigger"
