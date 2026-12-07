import {
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
  type SetStateAction,
} from "react"
import {
  BackHandler,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native"

import {
  useOverlayPortalRegistry,
  type OverlayOutsideTouch,
} from "../overlayPortalProvider/overlayPortalProviderContext.native"
import type { DropdownProps } from "./dropdown.types"
import { DropdownContext, useDropdownState } from "./dropdownContext"
import {
  areDropdownNativeFramesEqual,
  DropdownNativeAnchorContext,
  type DropdownNativeFrame,
} from "./dropdownNativeAnchorContext.native"

const styles = StyleSheet.create({
  root: { alignSelf: "flex-start", position: "relative", zIndex: 1 },
})

/** Dropdown container.
 * @param children {ReactNode} Trigger and menu
 * @param open {boolean} Controlled visibility
 * @param defaultOpen {boolean} Initial uncontrolled visibility; defaults to false
 * @param onChange {(open: boolean, event?: InteractionEvent) => void} Visibility change request; the event is `undefined` when a timer, hardware back or a controlled value causes the change
 * @param scrollLock {boolean} Locks background scrolling while open; defaults to false
 * @param onClick {Function} Trigger activation callback
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {StyleProp<ViewStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Dropdown: ForwardRefExoticComponent<
  PropsWithChildren<DropdownProps> & RefAttributes<ComponentRef<typeof View>>
> = forwardRef<ComponentRef<typeof View>, PropsWithChildren<DropdownProps>>(
  (
    {
      children,
      id,
      testId,
      style,
      open,
      defaultOpen,
      onChange,
      onClick,
      scrollLock,
    },
    ref
  ) => {
    const state = useDropdownState({
      open,
      defaultOpen,
      onChange,
      onClick,
      scrollLock: scrollLock ?? false,
    })
    const anchorRef = useRef<ComponentRef<typeof View>>(null)
    const [triggerFrame, setTriggerFrameState] =
      useState<DropdownNativeFrame | null>(null)
    const [menuFrame, setMenuFrameState] = useState<DropdownNativeFrame | null>(
      null
    )

    const setTriggerFrame = useCallback(
      (next: SetStateAction<DropdownNativeFrame | null>) => {
        setTriggerFrameState((current) => {
          const frame = typeof next === "function" ? next(current) : next
          if (areDropdownNativeFramesEqual(current, frame)) {
            return current
          }
          return frame
        })
      },
      []
    )

    const setMenuFrame = useCallback(
      (next: SetStateAction<DropdownNativeFrame | null>) => {
        setMenuFrameState((current) => {
          const frame = typeof next === "function" ? next(current) : next
          if (areDropdownNativeFramesEqual(current, frame)) {
            return current
          }
          return frame
        })
      },
      []
    )

    const anchorContext = useMemo(
      () => ({
        triggerRef: anchorRef,
        triggerFrame,
        setTriggerFrame,
        menuFrame,
        setMenuFrame,
      }),
      [menuFrame, setMenuFrame, triggerFrame, setTriggerFrame]
    )
    const { registerOutsideTouchHandler } = useOverlayPortalRegistry()

    const { open: isOpen, scrollLock: stateScrollLock, setOpen } = state

    useEffect(() => {
      if (!isOpen) return
      const handleOutsideTouch = ({
        pageX,
        pageY,
        event,
      }: OverlayOutsideTouch) => {
        if (stateScrollLock) return
        const contains = (frame: DropdownNativeFrame | null) =>
          frame !== null &&
          pageX >= frame.x &&
          pageX <= frame.x + frame.width &&
          pageY >= frame.y &&
          pageY <= frame.y + frame.height
        if (contains(triggerFrame) || contains(menuFrame)) return
        setOpen(false, event)
      }
      return registerOutsideTouchHandler(handleOutsideTouch)
    }, [
      menuFrame,
      registerOutsideTouchHandler,
      isOpen,
      stateScrollLock,
      setOpen,
      triggerFrame,
    ])
    useEffect(() => {
      if (!isOpen) return
      const handleHardwareBack = () => {
        setOpen(false)
        return true
      }
      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        handleHardwareBack
      )
      return () => subscription.remove()
    }, [isOpen, setOpen])
    return (
      <DropdownContext.Provider value={state}>
        <DropdownNativeAnchorContext.Provider value={anchorContext}>
          <View
            ref={ref}
            nativeID={id}
            testID={testId}
            style={[styles.root, style as StyleProp<ViewStyle>]}
          >
            {children}
          </View>
        </DropdownNativeAnchorContext.Provider>
      </DropdownContext.Provider>
    )
  }
)
Dropdown.displayName = "Dropdown"
