import {
  forwardRef,
  useEffect,
  useRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useAnchoredPosition } from "@/hooks/useAnchoredPosition.web"
import { useHashClass } from "@/hooks/useHashClass.web"

import { usePopoverAnchor } from "../popoverAnchorContext.web"
import { usePopover } from "../popoverContext"
import type { PopoverContentProps } from "./popoverContent.types"

/** PopoverContent displays the floating panel.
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
    const { open, contentId, direction, setContentId } = usePopover()
    const anchor = usePopoverAnchor()
    const node = useRef<HTMLDivElement | null>(null)
    const classes = useHashClass(
      clsx(
        "popover-content",
        direction && `popover-content--${direction}`,
        className
      )
    )
    // Une direction forcée est ancrée en CSS : le contenu suit le trigger au scroll.
    const position = useAnchoredPosition(anchor, node, open && !direction, {
      offset: 4,
    })

    useEffect(() => {
      setContentId(id)
      return () => setContentId(undefined)
    }, [id, setContentId])

    if (!open) return null
    return (
      <div
        ref={(el) => {
          node.current = el
          if (typeof ref === "function") ref(el)
          else if (ref) ref.current = el
        }}
        id={id ?? contentId}
        data-testid={testId}
        className={classes}
        style={
          direction
            ? (style as CSSProperties)
            : { ...position.style, ...(style as CSSProperties) }
        }
        role="dialog"
        data-placement={direction ?? position.placement ?? undefined}
      >
        {children}
      </div>
    )
  }
)
PopoverContent.displayName = "PopoverContent"
