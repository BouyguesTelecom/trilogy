import {
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import {
  Pressable,
  Modal as RNModal,
  StyleSheet,
  useWindowDimensions,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native"
import {
  GestureDetector,
  GestureHandlerRootView,
  usePanGesture,
} from "react-native-gesture-handler"
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated"
import {
  initialWindowMetrics,
  SafeAreaInsetsContext,
} from "react-native-safe-area-context"
import { scheduleOnRN } from "react-native-worklets"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { DrawerPanContext, useDrawerNative } from "../drawerContext.native"
import { themedStyles } from "./drawerContent.styles.native"
import type { DrawerContentProps } from "./drawerContent.types"

const styles = StyleSheet.create({
  overlayView: { flex: 1 },
  backdropView: StyleSheet.absoluteFill,
  panelView: { position: "absolute", overflow: "hidden" },
  panelBottom: { bottom: 0, left: 0, right: 0, maxHeight: "90%" },
  panelTop: { top: 0, left: 0, right: 0, maxHeight: "90%" },
  panelLeft: { top: 0, bottom: 0, left: 0, width: "90%", maxWidth: 480 },
  panelRight: { top: 0, bottom: 0, right: 0, width: "90%", maxWidth: 480 },
})

/** DrawerContent renders the drawer panel and backdrop.
 * @param children {ReactNode} Drawer content
 * @param id {string} Panel identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const DrawerContent: ForwardRefExoticComponent<
  PropsWithChildren<DrawerContentProps> &
    RefAttributes<ComponentRef<typeof View>>
> = forwardRef<
  ComponentRef<typeof View>,
  PropsWithChildren<DrawerContentProps>
>(({ children, id, testId, style }, ref) => {
  const state = useDrawerNative()
  const { mode } = useTrilogyContext()
  const { width, height } = useWindowDimensions()
  const side = state.side ?? "bottom"
  const vertical = side === "top" || side === "bottom"
  const sign = side === "bottom" || side === "right" ? 1 : -1
  const dimension = vertical ? height : width
  const insets =
    useContext(SafeAreaInsetsContext) ?? initialWindowMetrics?.insets
  const topInset = insets?.top ?? 0
  const bottomInset = insets?.bottom ?? 0
  const safeAreaStyle = useMemo<ViewStyle>(
    () => ({
      paddingLeft: side === "right" ? 0 : (insets?.left ?? 0),
      paddingRight: side === "left" ? 0 : (insets?.right ?? 0),
    }),
    [side, insets?.left, insets?.right]
  )
  const pointsKey = state.snapPoints
    .filter((point) => Number.isFinite(point) && point > 0 && point <= 1)
    .join(",")
  const validPoints = useMemo(
    () => (pointsKey ? pointsKey.split(",").map(Number) : []),
    [pointsKey]
  )
  const initialSnap = validPoints[0]
  const points = useMemo(
    () => [...validPoints].sort((a, b) => a - b),
    [validPoints]
  )
  const offset = useSharedValue(dimension)
  const snap = useSharedValue(initialSnap ?? 1)
  const startSnap = useSharedValue(1)
  const gestureOpen = useSharedValue(state.open)
  const reducedMotion = useReducedMotion()
  const [present, setPresent] = useState(state.open)
  const [settledSnap, setSettledSnap] = useState(initialSnap)
  const [bodyAtTop, setBodyAtTop] = useState(true)
  const openRef = useRef(state.open)
  const initializedOpen = useRef(false)
  const resetFrame = useRef<number | null>(null)
  openRef.current = state.open
  const setOpen = state.setOpen
  const closeFromGesture = useCallback(() => {
    setOpen(false)
    if (state.controlled) {
      if (resetFrame.current !== null) cancelAnimationFrame(resetFrame.current)
      resetFrame.current = requestAnimationFrame(() => {
        resetFrame.current = null
        if (!openRef.current) return
        snap.set(
          reducedMotion
            ? startSnap.get()
            : withTiming(startSnap.get(), { duration: 250 })
        )
        offset.set(reducedMotion ? 0 : withTiming(0, { duration: 250 }))
      })
    }
  }, [setOpen, state.controlled, snap, startSnap, offset, reducedMotion])
  useEffect(
    () => () => {
      if (resetFrame.current !== null) cancelAnimationFrame(resetFrame.current)
    },
    []
  )
  useLayoutEffect(() => {
    gestureOpen.set(state.open)
    if (state.open && !initializedOpen.current) {
      if (resetFrame.current !== null) {
        cancelAnimationFrame(resetFrame.current)
        resetFrame.current = null
      }
      offset.set(dimension)
      snap.set(initialSnap ?? 1)
      setSettledSnap(initialSnap)
    } else if (!state.open && initializedOpen.current) {
      cancelAnimation(snap)
    }
    initializedOpen.current = state.open
  }, [state.open, initialSnap, dimension, offset, snap, gestureOpen])
  useEffect(() => {
    if (state.open) {
      setPresent(true)
      if (points.length && !points.includes(snap.get())) {
        snap.set(initialSnap ?? 1)
        setSettledSnap(initialSnap)
      }
      offset.set(reducedMotion ? 0 : withTiming(0, { duration: 250 }))
      return
    }
    if (!present) return
    if (reducedMotion) {
      setPresent(false)
      return
    }
    offset.set(withTiming(dimension, { duration: 250 }))
    const timer = setTimeout(() => setPresent(false), 250)
    return () => clearTimeout(timer)
  }, [
    state.open,
    present,
    points,
    initialSnap,
    reducedMotion,
    dimension,
    offset,
    snap,
  ])
  const animatedStyle = useAnimatedStyle(() => {
    const displacement = offset.get() * sign
    const remaining = points.length ? dimension * (1 - snap.get()) : dimension
    return {
      paddingTop:
        side === "bottom" ? Math.max(0, topInset - remaining) : topInset,
      paddingBottom:
        side === "top" ? Math.max(0, bottomInset - remaining) : bottomInset,
      ...(points.length
        ? vertical
          ? { height: dimension * snap.get(), maxHeight: dimension }
          : { width: dimension * snap.get(), maxWidth: dimension }
        : {}),
      transform: vertical
        ? [{ translateY: displacement }]
        : [{ translateX: displacement }],
    }
  })
  const bottomAtMaximum =
    side === "bottom" &&
    state.draggable &&
    points.length > 0 &&
    settledSnap === points[points.length - 1]
  const pan = usePanGesture({
    enabled: state.draggable && state.open,
    minDistance: vertical && !(bottomAtMaximum && bodyAtTop) ? 0 : undefined,
    activeOffsetX: vertical ? undefined : [-10, 10],
    activeOffsetY: bottomAtMaximum && bodyAtTop ? 10 : undefined,
    failOffsetY: !vertical
      ? [-10, 10]
      : bottomAtMaximum && bodyAtTop
        ? -10
        : undefined,
    onBegin: () => {
      "worklet"
      if (!gestureOpen.get()) return
      startSnap.set(snap.get())
    },
    onUpdate: (event) => {
      "worklet"
      if (!gestureOpen.get()) return
      const movement =
        (vertical ? event.translationY : event.translationX) * sign
      if (points.length && dimension > 0) {
        const projected = startSnap.get() - movement / dimension
        snap.set(
          Math.max(points[0], Math.min(points[points.length - 1], projected))
        )
        offset.set(Math.max(0, (points[0] - projected) * dimension))
      } else offset.set(Math.max(0, movement))
    },
    onDeactivate: (event) => {
      "worklet"
      if (!gestureOpen.get()) return
      const movement =
        (vertical ? event.translationY : event.translationX) * sign
      if (points.length) {
        const current = snap.get()
        if (offset.get() > (points[0] * dimension) / 2) {
          scheduleOnRN(closeFromGesture)
          return
        }
        offset.set(reducedMotion ? 0 : withTiming(0, { duration: 250 }))
        const target = points.reduce((best, point) =>
          Math.abs(point - current) < Math.abs(best - current) ? point : best
        )
        snap.set(reducedMotion ? target : withTiming(target, { duration: 250 }))
        scheduleOnRN(setSettledSnap, target)
      } else if (movement > dimension / 3) {
        scheduleOnRN(closeFromGesture)
      } else offset.set(reducedMotion ? 0 : withTiming(0, { duration: 250 }))
    },
    onFinalize: (event) => {
      "worklet"
      if (!event.canceled || !gestureOpen.get()) return
      snap.set(
        reducedMotion
          ? startSnap.get()
          : withTiming(startSnap.get(), { duration: 250 })
      )
      offset.set(reducedMotion ? 0 : withTiming(0, { duration: 250 }))
    },
  })
  const panContext = useMemo(
    () => ({
      pan,
      bodyWaitsForPan:
        side === "bottom" &&
        state.draggable &&
        points.length > 0 &&
        (settledSnap !== points[points.length - 1] || bodyAtTop),
      setBodyAtTop,
    }),
    [pan, side, state.draggable, points, settledSnap, bodyAtTop]
  )
  if (!state.open && !present) return null
  return (
    <RNModal
      transparent
      visible
      animationType="none"
      presentationStyle="overFullScreen"
      statusBarTranslucent
      onRequestClose={() => state.setOpen(false)}
    >
      <GestureHandlerRootView style={styles.overlayView}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close drawer"
          accessible={!state.unClosable}
          disabled={state.unClosable}
          onPress={(event) =>
            state.setOpen(false, event as unknown as InteractionEvent)
          }
          style={[styles.backdropView, themedStyles.default[mode].backdropView]}
        />
        <GestureDetector gesture={pan}>
          <Animated.View
            ref={ref}
            nativeID={id || state.contentId}
            testID={testId}
            role="dialog"
            accessibilityViewIsModal
            accessibilityActions={
              state.draggable && points.length
                ? [{ name: "increment" }, { name: "decrement" }]
                : undefined
            }
            onAccessibilityAction={(event) => {
              if (!state.draggable || !points.length) return
              const index = points.reduce(
                (best, point, i) =>
                  Math.abs(point - snap.get()) <
                  Math.abs(points[best] - snap.get())
                    ? i
                    : best,
                0
              )
              const next =
                event.nativeEvent.actionName === "increment"
                  ? index + 1
                  : event.nativeEvent.actionName === "decrement"
                    ? index - 1
                    : index
              const value =
                points[Math.max(0, Math.min(points.length - 1, next))]
              snap.set(
                reducedMotion ? value : withTiming(value, { duration: 250 })
              )
              setSettledSnap(value)
            }}
            style={[
              styles.panelView,
              themedStyles.default[mode].panelView,
              side === "bottom" && styles.panelBottom,
              side === "bottom" && themedStyles.default[mode].panelBottom,
              side === "top" && styles.panelTop,
              side === "top" && themedStyles.default[mode].panelTop,
              side === "left" && styles.panelLeft,
              side === "right" && styles.panelRight,
              animatedStyle,
              safeAreaStyle,
              style as StyleProp<ViewStyle>,
            ]}
          >
            <DrawerPanContext.Provider value={panContext}>
              {children}
            </DrawerPanContext.Provider>
          </Animated.View>
        </GestureDetector>
      </GestureHandlerRootView>
    </RNModal>
  )
})
DrawerContent.displayName = "DrawerContent"
