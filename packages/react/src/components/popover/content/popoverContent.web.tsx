import {
  forwardRef,
  useEffect,
  useRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type KeyboardEvent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"
import { OverlayPortal } from "@/utils/overlayPortal.web"

import { useAnchoredPosition } from "@/hooks/useAnchoredPosition.web"
import { useAnchorPoint } from "@/hooks/useAnchorPoint.web"
import { useHashClass } from "@/hooks/useHashClass.web"

import { usePopoverAnchor } from "../popoverAnchorContext.web"
import { usePopover } from "../popoverContext"
import type { PopoverContentProps } from "./popoverContent.types"

const FOCUSABLE =
  'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'

/** PopoverContent displays the floating panel in a portal on `document.body`.
 * @param children {ReactNode} Panel content
 * @param id {string} Panel identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const PopoverContent: ForwardRefExoticComponent<
  PropsWithChildren<PopoverContentProps> & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, PropsWithChildren<PopoverContentProps>>(
  ({ children, id, testId, className, style }, ref) => {
    const { open, contentId, placement, setContentId, setOpen, contentRef } =
      usePopover()
    const anchor = usePopoverAnchor()
    const node = useRef<HTMLDivElement | null>(null)
    const wasOpen = useRef(open)
    const classes = useHashClass(
      clsx(
        "popover-content",
        placement && `popover-content--${placement}`,
        className
      )
    )
    const point = useAnchorPoint(anchor, open && !!placement, placement ?? "", {
      offset: 4,
    })
    const position = useAnchoredPosition(anchor, node, open && !placement, {
      offset: 4,
    })

    useEffect(() => {
      setContentId(id)
      return () => setContentId(undefined)
    }, [id, setContentId])

    // The panel sits at the end of the document: move the focus into it when it opens.
    useEffect(() => {
      if (open && !wasOpen.current) node.current?.focus({ preventScroll: true })
      wasOpen.current = open
    }, [open])

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.key !== "Tab" || !node.current) return
      const focusables = Array.from(
        node.current.querySelectorAll<HTMLElement>(FOCUSABLE)
      )
      const active = document.activeElement
      const leaving = event.shiftKey
        ? !focusables.length ||
          active === focusables[0] ||
          active === node.current
        : !focusables.length || active === focusables[focusables.length - 1]
      if (!leaving) return
      event.preventDefault()
      setOpen(false, event)
      anchor.current?.focus()
    }

    if (!open) return null
    return (
      <OverlayPortal anchor={anchor}>
        <div
          ref={(el) => {
            node.current = el
            contentRef.current = el
            if (typeof ref === "function") ref(el)
            else if (ref) ref.current = el
          }}
          id={id ?? contentId}
          data-testid={testId}
          className={classes}
          style={{
            ...(placement ? point : position.style),
            ...(style as CSSProperties),
          }}
          role="dialog"
          tabIndex={-1}
          data-placement={placement ?? position.placement ?? undefined}
          onKeyDown={handleKeyDown}
        >
          {children}
        </div>
      </OverlayPortal>
    )
  }
)
PopoverContent.displayName = "PopoverContent"
