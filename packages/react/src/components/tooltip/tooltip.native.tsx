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
import type { TooltipProps } from "./tooltip.types"
import { TooltipContext, useTooltipState } from "./tooltipContext"
import {
  areTooltipNativeFramesEqual,
  TooltipNativeAnchorContext,
  type TooltipNativeFrame,
} from "./tooltipNativeAnchorContext.native"

const styles = StyleSheet.create({
  root: { alignSelf: "flex-start", position: "relative", zIndex: 1 },
})

/** Tooltip container: opens its content when the trigger is long-pressed. Requires `OverlayPortalProvider` at the application root.
 * @param children {ReactNode} Trigger and content
 * @param open {boolean} Controlled visibility
 * @param defaultOpen {boolean} Initial uncontrolled visibility; defaults to false
 * @param onChange {(open: boolean, event?: InteractionEvent) => void} Visibility change request; the event is `undefined` when a timer, hardware back or a controlled value causes the change
 * @param placement {TooltipPlacement} Side of the trigger: `top`, `right`, `bottom` or `left`; defaults to `bottom`
 * @param delay {number} Long-press duration in milliseconds that opens the content; defaults to 500
 * @param timeout {number} Milliseconds after which the open content closes by itself; stays open by default
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {StyleProp<ViewStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Tooltip: ForwardRefExoticComponent<
  PropsWithChildren<TooltipProps> & RefAttributes<ComponentRef<typeof View>>
> = forwardRef<ComponentRef<typeof View>, PropsWithChildren<TooltipProps>>(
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
      delay,
      timeout,
    },
    ref
  ) => {
    const state = useTooltipState({
      open,
      defaultOpen,
      onChange,
      placement,
      delay,
      timeout,
    })
    const { open: isOpen, setOpen } = state
    const triggerRef = useRef<ComponentRef<typeof View>>(null)
    const [triggerFrame, setTriggerFrameState] =
      useState<TooltipNativeFrame | null>(null)
    const [contentFrame, setContentFrameState] =
      useState<TooltipNativeFrame | null>(null)
    const { registerOutsideTouchHandler } = useOverlayPortalRegistry()

    const setTriggerFrame = useCallback(
      (next: SetStateAction<TooltipNativeFrame | null>) => {
        setTriggerFrameState((current) => {
          const frame = typeof next === "function" ? next(current) : next
          return areTooltipNativeFramesEqual(current, frame) ? current : frame
        })
      },
      []
    )
    const setContentFrame = useCallback(
      (next: SetStateAction<TooltipNativeFrame | null>) => {
        setContentFrameState((current) => {
          const frame = typeof next === "function" ? next(current) : next
          return areTooltipNativeFramesEqual(current, frame) ? current : frame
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
        const contains = (frame: TooltipNativeFrame | null) =>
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
      <TooltipContext.Provider value={state}>
        <TooltipNativeAnchorContext.Provider value={anchorContext}>
          <View
            ref={ref}
            nativeID={id}
            testID={testId}
            style={[styles.root, style as StyleProp<ViewStyle>]}
          >
            {children}
          </View>
        </TooltipNativeAnchorContext.Provider>
      </TooltipContext.Provider>
    )
  }
)
Tooltip.displayName = "Tooltip"
