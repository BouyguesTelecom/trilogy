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

import type { DrawerProps } from "./drawer.types"
import { DrawerContext, type DrawerState } from "./drawerContext.web"

const EMPTY_SNAP_POINTS: number[] = []

/** Drawer presents a modal panel from an edge of the viewport.
 * @param children {ReactNode} Drawer parts
 * @param open {boolean} Controlled visibility
 * @param defaultOpen {boolean} Initial visibility; defaults to false
 * @param onChange {(open: boolean, event?: InteractionEvent) => void} Visibility request; event may be undefined for Native back or gestures
 * @param onClose {(event?: InteractionEvent) => void} Close request; event may be undefined for Native back or gestures
 * @param unClosable {boolean} Prevents backdrop dismissal
 * @param side {DrawerSide | `${DrawerSide}`} Edge; defaults to bottom
 * @param draggable {boolean} Enables drag gestures; defaults to false
 * @param snapPoints {number[]} Viewport fractions greater than zero and at most one; opens at the first valid value
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Drawer: ForwardRefExoticComponent<
  PropsWithChildren<DrawerProps> & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, PropsWithChildren<DrawerProps>>(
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
      side = "bottom",
      draggable = false,
      snapPoints = EMPTY_SNAP_POINTS,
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
    const state = useMemo<DrawerState>(
      () => ({
        open: visible,
        unClosable,
        contentId,
        side,
        draggable,
        snapPoints,
        setOpen,
        triggerRef,
        contentRef,
      }),
      [visible, unClosable, contentId, side, draggable, snapPoints, setOpen]
    )
    const classes = useHashClass(clsx("drawer", className))
    return (
      <DrawerContext.Provider value={state}>
        <div
          ref={ref}
          id={id}
          data-testid={testId}
          className={classes}
          style={style as React.CSSProperties}
        >
          {children}
        </div>
      </DrawerContext.Provider>
    )
  }
)
Drawer.displayName = "Drawer"
