import {
  Children,
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import { Portal } from "@gorhom/portal"
import {
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  type GestureResponderEvent,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"
import {
  Pressable,
  type PressableRef,
} from "@/components/pressable/pressable.native"

import { themedStyles } from "./fab.styles.native"
import type { FabProps } from "./fab.types"
import { useFab } from "./useFab"

export type FabNativeRef = PressableRef

const styles = StyleSheet.create({
  baseView: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.14)",
  },
  baseIcon: { alignItems: "center", justifyContent: "center" },
  baseLabel: { alignSelf: "stretch", overflow: "hidden" },
  baseLabelContent: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    justifyContent: "center",
  },
  baseMeasure: { position: "absolute", flexDirection: "row", opacity: 0 },
  baseFixedLayer: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
})

const DEFAULT_LONG_PRESS_DELAY = 500
const EXPAND_DURATION = 200

/**
 * Fab floating action button: an icon button that expands to show its label.
 * @param children {ReactNode} Label shown when the Fab is extended
 * @param icon {ReactNode} Always visible content, usually an icon
 * @param extended {boolean} Controls the expansion; defaults to uncontrolled
 * @param defaultExtended {boolean} Initial uncontrolled expansion; defaults to false
 * @param onChange {(extended: boolean, event?: InteractionEvent) => void} Reports an expansion change; `event` is `undefined` when the timeout causes it
 * @param disabled {boolean} Prevents activation; defaults to false
 * @param placement {FabPlacement} Edge offsets (`top`, `right`, `bottom`, `left`) that position the Fab inside the closest positioned parent, or in the screen with `fixed`; the Fab stays in the normal flow by default
 * @param fixed {boolean} Pins the Fab to the screen so it stays in place while the content scrolls; renders it in the overlay portal, so it requires `OverlayPortalProvider` at the application root; applies with `placement`; defaults to false
 * @param delay {number} Long-press duration in milliseconds that expands the label; defaults to 500
 * @param timeout {number} Milliseconds after which an expanded Fab collapses by itself; stays expanded by default until the next tap
 * @param onClick {(event: GestureResponderEvent) => void} Press handler
 * @param accessibilityLabel {string} Accessible name; set it when there is no label
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Fab: ForwardRefExoticComponent<
  PropsWithChildren<FabProps> & RefAttributes<FabNativeRef>
> = forwardRef<FabNativeRef, PropsWithChildren<FabProps>>(
  (
    {
      children,
      icon,
      extended,
      defaultExtended,
      onChange,
      disabled = false,
      placement,
      fixed,
      delay = DEFAULT_LONG_PRESS_DELAY,
      timeout,
      accessibilityLabel,
      onClick,
      id,
      testId,
      style,
    },
    ref
  ) => {
    const {
      extended: isExtended,
      expandNow,
      collapse,
    } = useFab({
      extended,
      defaultExtended,
      onChange,
      timeout,
    })
    const { mode, spacings } = useTrilogyContext()
    const { width: screenWidth } = useWindowDimensions()
    const reducedMotion = useReducedMotion()
    const gap = spacings.spacingSm
    const positioned = placement !== undefined
    const { top, right, bottom, left } = placement ?? {}
    const placementStyle = useMemo<ViewStyle | undefined>(
      () =>
        positioned
          ? { position: "absolute", top, right, bottom, left }
          : undefined,
      [positioned, top, right, bottom, left]
    )
    const [labelWidth, setLabelWidth] = useState(0)
    const progress = useSharedValue(isExtended ? 1 : 0)

    useEffect(() => {
      const target = isExtended ? 1 : 0
      progress.set(
        reducedMotion
          ? target
          : withTiming(target, { duration: EXPAND_DURATION })
      )
    }, [isExtended, progress, reducedMotion])

    const labelStyle = useAnimatedStyle(() => ({
      width: progress.get() * (labelWidth + gap),
      opacity: progress.get(),
    }))
    const labelContentStyle = useMemo<ViewStyle>(
      () => ({ width: labelWidth + gap }),
      [labelWidth, gap]
    )
    const measureStyle = useMemo<ViewStyle>(
      () => ({ width: screenWidth }),
      [screenWidth]
    )
    const label = useMemo(
      () =>
        Children.map(children, (child) =>
          typeof child === "string" || typeof child === "number" ? (
            <Text
              numberOfLines={1}
              style={[
                themedStyles.default[mode].baseText,
                disabled && themedStyles.default[mode].disabledText,
              ]}
            >
              {child}
            </Text>
          ) : (
            child
          )
        ),
      [children, mode, disabled]
    )

    const handleLabelLayout = useCallback(
      ({ nativeEvent: { layout } }: LayoutChangeEvent) => {
        const width = Math.ceil(layout.width)
        setLabelWidth((current) => (current === width ? current : width))
      },
      []
    )
    const handleLongPress = useCallback(
      (event: GestureResponderEvent) => {
        if (!disabled) expandNow(event as unknown as InteractionEvent)
      },
      [disabled, expandNow]
    )
    const handlePress = useCallback(
      (event: GestureResponderEvent) => {
        if (disabled) return
        ;(
          onClick as unknown as
            ((event: GestureResponderEvent) => void) | undefined
        )?.(event)
        if (isExtended) collapse(event as unknown as InteractionEvent)
      },
      [disabled, onClick, isExtended, collapse]
    )

    const button = (
      <Pressable
        ref={ref}
        nativeID={id}
        testID={testId}
        accessible
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityState={{ disabled }}
        disabled={disabled}
        delayLongPress={delay}
        onLongPress={handleLongPress}
        onPress={handlePress}
        style={({ pressed }) => [
          themedStyles.default[mode].baseView,
          styles.baseView,
          placementStyle,
          pressed && !disabled && themedStyles.default[mode].pressed,
          disabled && themedStyles.default[mode].disabled,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {icon != null && (
          <View
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
            style={[themedStyles.default[mode].baseIcon, styles.baseIcon]}
          >
            {icon}
          </View>
        )}
        {label != null && (
          <>
            <Animated.View style={[styles.baseLabel, labelStyle]}>
              <View
                style={[
                  themedStyles.default[mode].baseLabelContent,
                  styles.baseLabelContent,
                  labelContentStyle,
                ]}
              >
                {label}
              </View>
            </Animated.View>
            <View
              pointerEvents="none"
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
              style={[styles.baseMeasure, measureStyle]}
            >
              <View onLayout={handleLabelLayout}>{label}</View>
            </View>
          </>
        )}
      </Pressable>
    )

    if (!fixed) return button
    return (
      <Portal>
        <View pointerEvents="box-none" style={styles.baseFixedLayer}>
          {button}
        </View>
      </Portal>
    )
  }
)
Fab.displayName = "Fab"
