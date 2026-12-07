import {
  forwardRef,
  useEffect,
  useRef,
  useState,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"
import { OverlayPortal } from "@/utils/overlayPortal.web"

import { useHashClass } from "@/hooks/useHashClass.web"

import { useModal } from "../modalContext.web"
import type { ModalContentProps } from "./modalContent.types"

const FOCUSABLE =
  'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'
// Matches the exit animation in the modal stylesheet; also handles missing CSS.
const EXIT_DURATION = 250

/** ModalContent renders the centered dialog above an overlay and traps focus while open.
 * @param children {ReactNode} Header, body and footer
 * @param id {string} Dialog identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ModalContent: ForwardRefExoticComponent<
  PropsWithChildren<ModalContentProps> & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, PropsWithChildren<ModalContentProps>>(
  ({ children, id, testId, className, style }, ref) => {
    const state = useModal()
    const node = useRef<HTMLDivElement | null>(null)
    const wasOpen = useRef(state.open)
    const [present, setPresent] = useState(state.open)
    const classes = useHashClass(clsx("modal-content", className))
    const overlayClass = useHashClass("modal-overlay")
    const backdropClass = useHashClass("modal-backdrop")

    useEffect(() => {
      if (state.open) {
        setPresent(true)
        return
      }
      if (!present) return
      if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
        setPresent(false)
        return
      }
      const timer = window.setTimeout(() => setPresent(false), EXIT_DURATION)
      return () => window.clearTimeout(timer)
    }, [state.open, present])

    useEffect(() => {
      if (!state.open) {
        if (wasOpen.current) state.triggerRef.current?.focus()
        wasOpen.current = false
        return
      }
      wasOpen.current = true
      const previousOverflow = document.body.style.overflow
      document.body.style.overflow = "hidden"
      node.current?.focus({ preventScroll: true })
      return () => {
        document.body.style.overflow = previousOverflow
      }
    }, [state.open, state.triggerRef])

    if (!state.open && !present) return null

    const setNode = (element: HTMLDivElement | null) => {
      node.current = element
      state.contentRef.current = element
      if (typeof ref === "function") ref(element)
      else if (ref) ref.current = element
    }

    return (
      <OverlayPortal>
        <div
          className={overlayClass}
          data-state={state.open ? "open" : "closed"}
          aria-hidden={state.open ? undefined : true}
          inert={state.open ? undefined : true}
        >
          <button
            type="button"
            className={backdropClass}
            aria-label="Close modal"
            aria-hidden={state.unClosable || undefined}
            disabled={state.unClosable}
            tabIndex={-1}
            onClick={(event) => state.setOpen(false, event)}
          />
          <div
            ref={setNode}
            id={id || state.contentId}
            data-testid={testId}
            className={classes}
            style={style as React.CSSProperties}
            role="dialog"
            aria-modal="true"
            tabIndex={-1}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.preventDefault()
                state.setOpen(false, event)
                return
              }
              if (event.key !== "Tab") return
              const focusables = Array.from(
                node.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []
              )
              if (!focusables.length) {
                event.preventDefault()
                node.current?.focus()
                return
              }
              const active = document.activeElement
              const leaving = event.shiftKey
                ? active === focusables[0] || active === node.current
                : active === focusables[focusables.length - 1]
              if (!leaving) return
              event.preventDefault()
              focusables[event.shiftKey ? focusables.length - 1 : 0]?.focus()
            }}
          >
            {children}
          </div>
        </div>
      </OverlayPortal>
    )
  }
)
ModalContent.displayName = "ModalContent"
