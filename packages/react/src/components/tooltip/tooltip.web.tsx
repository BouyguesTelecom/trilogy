import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  type CSSProperties,
  type FocusEvent,
  type ForwardRefExoticComponent,
  type KeyboardEvent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import type { TooltipProps } from "./tooltip.types"
import { TooltipAnchorContext } from "./tooltipAnchorContext.web"
import { TooltipContext, useTooltipState } from "./tooltipContext"

/** Tooltip container: opens its content when the trigger is hovered or focused.
 * @param children {ReactNode} Trigger and content
 * @param open {boolean} Controlled visibility
 * @param defaultOpen {boolean} Initial uncontrolled visibility; defaults to false
 * @param onOpenChange {(open: boolean, event?: InteractionEvent) => void} Visibility change request; the event is `undefined` when a timer, hardware back or a controlled value causes the change
 * @param placement {TooltipPlacement} Side of the trigger: `top`, `right`, `bottom` or `left`; defaults to `bottom`
 * @param delay {number} Milliseconds before the content opens after a hover or focus; no delay by default
 * @param timeout {number} Milliseconds after which the open content closes by itself; stays open by default
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Tooltip: ForwardRefExoticComponent<
  PropsWithChildren<TooltipProps> & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, PropsWithChildren<TooltipProps>>(
  (
    {
      children,
      id,
      testId,
      className,
      style,
      open,
      defaultOpen,
      onOpenChange,
      placement,
      delay,
      timeout,
    },
    ref
  ) => {
    const state = useTooltipState({
      open,
      defaultOpen,
      onOpenChange,
      placement,
      delay,
      timeout,
    })
    const { open: isOpen, setOpen } = state
    const classes = useHashClass(clsx("tooltip", className))
    const anchor = useRef<HTMLDivElement | null>(null)
    // A stable callback keeps the anchor attached while the content's layout effect measures it.
    const setRoot = useCallback(
      (node: HTMLDivElement | null) => {
        anchor.current = node
        if (typeof ref === "function") ref(node)
        else if (ref) ref.current = node
      },
      [ref]
    )
    const pending = useRef<ReturnType<typeof setTimeout> | null>(null)
    const cancel = useCallback(() => {
      if (pending.current) clearTimeout(pending.current)
      pending.current = null
    }, [])
    const show = useCallback(
      (event?: InteractionEvent) => {
        cancel()
        if (!delay) return setOpen(true, event)
        pending.current = setTimeout(() => {
          pending.current = null
          setOpen(true)
        }, delay)
      },
      [cancel, delay, setOpen]
    )
    const hide = useCallback(
      (event?: InteractionEvent) => {
        cancel()
        setOpen(false, event)
      },
      [cancel, setOpen]
    )
    useEffect(() => cancel, [cancel])
    const handleBlur = useCallback(
      (event: FocusEvent<HTMLDivElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null))
          hide(event)
      },
      [hide]
    )
    const handleKeyDown = useCallback(
      (event: KeyboardEvent<HTMLDivElement>) => {
        if (event.key === "Escape" && isOpen) hide(event)
      },
      [isOpen, hide]
    )

    return (
      <TooltipContext.Provider value={state}>
        <TooltipAnchorContext.Provider value={anchor}>
          <div
            ref={setRoot}
            id={id}
            data-testid={testId}
            className={classes}
            style={style as CSSProperties}
            onMouseEnter={show}
            onMouseLeave={hide}
            onFocus={show}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
          >
            {children}
          </div>
        </TooltipAnchorContext.Provider>
      </TooltipContext.Provider>
    )
  }
)
Tooltip.displayName = "Tooltip"
