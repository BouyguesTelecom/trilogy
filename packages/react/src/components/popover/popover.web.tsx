import {
  forwardRef,
  useCallback,
  useRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type KeyboardEvent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useClickOutside } from "@/hooks/useClickOutside.web"
import { useHashClass } from "@/hooks/useHashClass.web"

import type { PopoverProps } from "./popover.types"
import { PopoverAnchorContext } from "./popoverAnchorContext.web"
import { PopoverContext, usePopoverState } from "./popoverContext"

/** Popover container.
 * @param children {ReactNode} Trigger and content
 * @param open {boolean} Controlled visibility
 * @param defaultOpen {boolean} Initial uncontrolled visibility; defaults to false
 * @param onChange {(open: boolean, event?: InteractionEvent) => void} Visibility change request
 * @param placement {PopoverPlacement} Forces the side of the trigger: `top`, `right`, `bottom` or `left`; automatic by default
 * @param onClick {Function} Trigger activation callback
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Popover: ForwardRefExoticComponent<
  PropsWithChildren<PopoverProps> & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, PropsWithChildren<PopoverProps>>(
  (
    {
      children,
      id,
      testId,
      className,
      style,
      open,
      defaultOpen,
      onChange,
      placement,
      onClick,
    },
    ref
  ) => {
    const state = usePopoverState({
      open,
      defaultOpen,
      onChange,
      placement,
      onClick,
    })
    const { open: isOpen, setOpen } = state
    const root = useRef<HTMLDivElement | null>(null)
    const trigger = useRef<HTMLElement | null>(null)
    const classes = useHashClass(clsx("popover", className))
    const handleClickOutside = useCallback(
      (event: PointerEvent) => setOpen(false, event),
      [setOpen]
    )
    const handleKeyDown = useCallback(
      (event: KeyboardEvent<HTMLDivElement>) => {
        if (event.key !== "Escape" || !isOpen) return
        event.preventDefault()
        setOpen(false, event)
        trigger.current?.focus()
      },
      [isOpen, setOpen]
    )
    const setRoot = useCallback(
      (node: HTMLDivElement | null) => {
        root.current = node
        if (typeof ref === "function") ref(node)
        else if (ref) ref.current = node
      },
      [ref]
    )

    useClickOutside([root, state.contentRef], isOpen, handleClickOutside)

    return (
      <PopoverContext.Provider value={state}>
        <PopoverAnchorContext.Provider value={trigger}>
          <div
            ref={setRoot}
            id={id}
            data-testid={testId}
            className={classes}
            style={style as CSSProperties}
            onKeyDown={handleKeyDown}
          >
            {children}
          </div>
        </PopoverAnchorContext.Provider>
      </PopoverContext.Provider>
    )
  }
)
Popover.displayName = "Popover"
