import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import { BackHandler, View, type StyleProp, type ViewStyle } from "react-native"

import type { DrawerProps } from "./drawer.types"
import {
  DrawerNativeContext,
  type DrawerNativeState,
} from "./drawerContext.native"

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
  PropsWithChildren<DrawerProps> & RefAttributes<ComponentRef<typeof View>>
> = forwardRef<ComponentRef<typeof View>, PropsWithChildren<DrawerProps>>(
  (
    {
      children,
      id,
      testId,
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
    const triggerRef = useRef<ComponentRef<typeof View> | null>(null)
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
    useEffect(() => {
      if (!visible) return
      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        () => {
          setOpen(false)
          return true
        }
      )
      return () => subscription.remove()
    }, [visible, setOpen])
    const state = useMemo<DrawerNativeState>(
      () => ({
        open: visible,
        controlled: open !== undefined,
        unClosable,
        contentId,
        side,
        draggable,
        snapPoints,
        setOpen,
        triggerRef,
      }),
      [
        visible,
        open,
        unClosable,
        contentId,
        side,
        draggable,
        snapPoints,
        setOpen,
      ]
    )
    return (
      <DrawerNativeContext.Provider value={state}>
        <View
          ref={ref}
          nativeID={id}
          testID={testId}
          style={style as StyleProp<ViewStyle>}
        >
          {children}
        </View>
      </DrawerNativeContext.Provider>
    )
  }
)
Drawer.displayName = "Drawer"
