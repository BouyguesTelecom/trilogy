import {
  forwardRef,
  useCallback,
  useId,
  useMemo,
  useRef,
  useState,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import type { ModalProps } from "./modal.types"
import { ModalContext, type ModalState } from "./modalContext"

/** Modal container for a controlled or uncontrolled dialog.
 * @param children {ReactNode} Trigger and content
 * @param open {boolean} Controlled visibility
 * @param defaultOpen {boolean} Initial uncontrolled visibility; defaults to false
 * @param onChange {(open: boolean, event?: InteractionEvent) => void} Visibility change request; event is undefined for Native hardware back
 * @param onClose {(event?: InteractionEvent) => void} Close request; event is undefined for Native hardware back
 * @param unClosable {boolean} Prevents backdrop dismissal only; defaults to false
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Modal: ForwardRefExoticComponent<
  PropsWithChildren<ModalProps> & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, PropsWithChildren<ModalProps>>(
  (
    {
      children,
      id,
      testId,
      className,
      style,
      open,
      defaultOpen = false,
      onChange,
      onClose,
      unClosable,
    },
    ref
  ) => {
    const [uncontrolled, setUncontrolled] = useState(defaultOpen)
    const visible = open ?? uncontrolled
    const contentId = useId()
    const triggerRef = useRef<HTMLElement | null>(null)
    const contentRef = useRef<HTMLElement | null>(null)
    const setOpen = useCallback(
      (next: boolean, event?: InteractionEvent) => {
        if (open === undefined) setUncontrolled(next)
        if (next !== visible) {
          onChange?.(next, event)
          if (!next) onClose?.(event)
        }
      },
      [open, visible, onChange, onClose]
    )
    const state = useMemo<ModalState>(
      () => ({
        open: visible,
        unClosable,
        contentId,
        setOpen,
        triggerRef,
        contentRef,
      }),
      [visible, unClosable, contentId, setOpen]
    )
    const classes = useHashClass(clsx("modal", className))
    return (
      <ModalContext.Provider value={state}>
        <div
          ref={ref}
          id={id}
          data-testid={testId}
          className={classes}
          style={style as React.CSSProperties}
        >
          {children}
        </div>
      </ModalContext.Provider>
    )
  }
)
Modal.displayName = "Modal"
