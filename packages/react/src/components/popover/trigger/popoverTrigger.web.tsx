import {
  forwardRef,
  type ForwardRefExoticComponent,
  type MouseEvent,
  type RefAttributes,
} from "react"

import { useHashClass } from "@/hooks/useHashClass.web"

import { usePopoverAnchor } from "../popoverAnchorContext.web"
import { usePopover } from "../popoverContext"
import type { PopoverTriggerProps } from "./popoverTrigger.types"

/** PopoverTrigger toggles its popover content.
 * @param children {ReactNode} Text rendered in a button, or a single element used as the trigger
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const PopoverTrigger: ForwardRefExoticComponent<
  PopoverTriggerProps & RefAttributes<HTMLElement>
> = forwardRef<HTMLElement, PopoverTriggerProps>(({ children }, ref) => {
  const { open, contentId, onClick, setOpen } = usePopover()
  const anchor = usePopoverAnchor()
  const classes = useHashClass("popover-trigger")

  const setAnchor = (node: HTMLElement | null) => {
    anchor.current = node
    if (typeof ref === "function") ref(node)
    else if (ref) ref.current = node
  }
  const toggle = (event: MouseEvent<HTMLElement>) => setOpen(!open, event)

  if (typeof children === "string" || typeof children === "number") {
    return (
      <button
        ref={setAnchor}
        type="button"
        className={classes}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={contentId}
        onClick={(event) => {
          onClick?.(event)
          toggle(event)
        }}
      >
        {children}
      </button>
    )
  }

  // Un wrapper évite de cloner children, opaque côté client sous Next.js (RSC) et donc source d'écart d'hydratation.
  // La callback ref inline est rappelée à chaque rendu, ce qui garde aria-expanded à jour.
  return (
    <span
      ref={(node) => {
        const target = node?.firstElementChild as HTMLElement | null
        if (target) {
          target.setAttribute("aria-haspopup", "dialog")
          target.setAttribute("aria-expanded", String(open))
          target.setAttribute("aria-controls", contentId)
        }
        setAnchor(target)
      }}
      style={{ display: "contents" }}
      // Capture : s'exécute avant le onClick de l'enfant, qui peut arrêter la propagation.
      onClickCapture={(event) => {
        const target = event.currentTarget.firstElementChild
        if (target?.matches(':disabled, [aria-disabled="true"]')) return
        onClick?.(event)
        toggle(event)
      }}
    >
      {children}
    </span>
  )
})
PopoverTrigger.displayName = "PopoverTrigger"
