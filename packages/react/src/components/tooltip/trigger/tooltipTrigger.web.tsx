import {
  forwardRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"

import { useHashClass } from "@/hooks/useHashClass.web"

import { useTooltip } from "../tooltipContext"
import type { TooltipTriggerProps } from "./tooltipTrigger.types"

/** TooltipTrigger is the element the tooltip describes; it receives `aria-describedby` while the content is open.
 * @param children {ReactNode} Text rendered in a focusable element, or a single element the tooltip describes
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const TooltipTrigger: ForwardRefExoticComponent<
  TooltipTriggerProps & RefAttributes<HTMLElement>
> = forwardRef<HTMLElement, TooltipTriggerProps>(({ children }, ref) => {
  const { open, contentId } = useTooltip()
  const classes = useHashClass("tooltip-trigger")

  const setRef = (node: HTMLElement | null) => {
    if (typeof ref === "function") ref(node)
    else if (ref) ref.current = node
  }

  if (typeof children === "string" || typeof children === "number") {
    return (
      <span
        ref={setRef}
        className={classes}
        tabIndex={0}
        aria-describedby={open ? contentId : undefined}
      >
        {children}
      </span>
    )
  }

  // Un wrapper évite de cloner children, opaque côté client sous Next.js (RSC).
  // La callback ref inline est rappelée à chaque rendu, ce qui garde aria-describedby à jour.
  return (
    <span
      ref={(node) => {
        const target = node?.firstElementChild as HTMLElement | null
        if (target) {
          if (open) target.setAttribute("aria-describedby", contentId)
          else target.removeAttribute("aria-describedby")
        }
        setRef(target)
      }}
      style={{ display: "contents" }}
    >
      {children}
    </span>
  )
})
TooltipTrigger.displayName = "TooltipTrigger"
