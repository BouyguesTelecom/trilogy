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
import type { PopoverProps } from "./popover.types"
import { PopoverContext, usePopoverState } from "./popoverContext"
import {
  arePopoverNativeFramesEqual,
  PopoverNativeAnchorContext,
  type PopoverNativeFrame,
} from "./popoverNativeAnchorContext.native"

const styles = StyleSheet.create({
  root: { alignSelf: "flex-start", position: "relative", zIndex: 1 },
})

/** Popover container. Requires `OverlayPortalProvider` at the application root.
 * @param children {ReactNode} Trigger and content
 * @param open {boolean} Controlled visibility
 * @param defaultOpen {boolean} Initial uncontrolled visibility; defaults to false
 * @param onChange {(open: boolean, event?: InteractionEvent) => void} Visibility change request; the event is `undefined` when a timer, hardware back or a controlled value causes the change
 * @param placement {PopoverPlacement} Forces the side of the trigger: `top`, `right`, `bottom` or `left`; automatic by default
 * @param onClick {Function} Trigger activation callback
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {StyleProp<ViewStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Popover: ForwardRefExoticComponent<
  PropsWithChildren<PopoverProps> & RefAttributes<ComponentRef<typeof View>>
> = forwardRef<ComponentRef<typeof View>, PropsWithChildren<PopoverProps>>(
  (
    {
      children,
      id,
      testId,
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
    const triggerRef = useRef<ComponentRef<typeof View>>(null)
    const [triggerFrame, setTriggerFrameState] =
      useState<PopoverNativeFrame | null>(null)
    const [contentFrame, setContentFrameState] =
      useState<PopoverNativeFrame | null>(null)
    const { registerOutsideTouchHandler } = useOverlayPortalRegistry()

    const setTriggerFrame = useCallback(
      (next: SetStateAction<PopoverNativeFrame | null>) => {
        setTriggerFrameState((current) => {
          const frame = typeof next === "function" ? next(current) : next
          return arePopoverNativeFramesEqual(current, frame) ? current : frame
        })
      },
      []
    )
    const setContentFrame = useCallback(
      (next: SetStateAction<PopoverNativeFrame | null>) => {
        setContentFrameState((current) => {
          const frame = typeof next === "function" ? next(current) : next
          return arePopoverNativeFramesEqual(current, frame) ? current : frame
        })
      },
      []
    )
    const anchorContext = useMemo(
      () => ({
        triggerRef,
        triggerFrame,
        setTriggerFrame,
        contentFrame,
        setContentFrame,
      }),
      [contentFrame, setContentFrame, setTriggerFrame, triggerFrame]
    )

    useEffect(() => {
      if (!isOpen) return
      const handleOutsideTouch = ({
        pageX,
        pageY,
        event,
      }: OverlayOutsideTouch) => {
        const contains = (frame: PopoverNativeFrame | null) =>
          frame !== null &&
          pageX >= frame.x &&
          pageX <= frame.x + frame.width &&
          pageY >= frame.y &&
          pageY <= frame.y + frame.height
        if (contains(triggerFrame) || contains(contentFrame)) return
        setOpen(false, event)
      }
      return registerOutsideTouchHandler(handleOutsideTouch)
    }, [
      contentFrame,
      isOpen,
      registerOutsideTouchHandler,
      setOpen,
      triggerFrame,
    ])

    useEffect(() => {
      if (!isOpen) return
      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        () => {
          setOpen(false)
          return true
        }
      )
      return () => subscription.remove()
    }, [isOpen, setOpen])

    return (
      <PopoverContext.Provider value={state}>
        <PopoverNativeAnchorContext.Provider value={anchorContext}>
          <View
            ref={ref}
            nativeID={id}
            testID={testId}
            style={[styles.root, style as StyleProp<ViewStyle>]}
          >
            {children}
          </View>
        </PopoverNativeAnchorContext.Provider>
      </PopoverContext.Provider>
    )
  }
)
Popover.displayName = "Popover"
