import {
  forwardRef,
  useCallback,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type MouseEvent,
  type PropsWithChildren,
  type RefAttributes,
  type SyntheticEvent,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import {
  AccordionItemContext,
  useAccordionItemState,
} from "../accordionContext"
import type { AccordionItemProps } from "./accordionItem.types"

/**
 * AccordionItem Component, rendered as a `details` element on Web.
 * @param children {ReactNode} Header and expandable body
 * @param open {boolean} Controlled open state
 * @param defaultOpen {boolean} Initial uncontrolled open state; defaults to false
 * @param onClick {(event: ClickEvent) => void} Called with the original click event when the enabled item is clicked
 * @param disabled {boolean} Prevents activation; defaults to false
 * @param testId {string} Test identifier
 * @param id {string} Element identifier on Web
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * @param ref {Ref<HTMLDetailsElement>} Reference to the details element
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const AccordionItem: ForwardRefExoticComponent<
  PropsWithChildren<AccordionItemProps> & RefAttributes<HTMLDetailsElement>
> = forwardRef<HTMLDetailsElement, PropsWithChildren<AccordionItemProps>>(
  (
    {
      children,
      id,
      testId,
      className,
      style,
      open,
      defaultOpen,
      onClick,
      disabled,
    },
    ref
  ) => {
    const state = useAccordionItemState({
      open,
      defaultOpen,
      onClick,
      disabled,
    })
    const classes = useHashClass(clsx("accordion-item", className))
    const { syncOpen } = state
    const handleClick = useCallback(
      (event: MouseEvent<HTMLDetailsElement>) => {
        if (!disabled) onClick?.(event)
      },
      [disabled, onClick]
    )
    const handleToggle = useCallback(
      (event: SyntheticEvent<HTMLDetailsElement>) => {
        if (event.target !== event.currentTarget) return
        const element = event.currentTarget
        if (open !== undefined) {
          if (element.open !== open) element.open = open
        } else {
          syncOpen(element.open)
        }
      },
      [open, syncOpen]
    )
    return (
      <AccordionItemContext.Provider value={state}>
        <details
          ref={ref}
          id={id}
          data-testid={testId}
          data-disabled={state.disabled || undefined}
          open={state.open}
          onClick={handleClick}
          onToggle={handleToggle}
          className={classes}
          style={style as CSSProperties}
        >
          {children}
        </details>
      </AccordionItemContext.Provider>
    )
  }
)
AccordionItem.displayName = "AccordionItem"
