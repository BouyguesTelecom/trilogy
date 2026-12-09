import {
  Children,
  forwardRef,
  useCallback,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import type { ClickEvent } from "@/interfaces/clickEvent/clickEvent"
import { getConsumerTheme } from "@/utils/getConsumerTheme.native"
import {
  Pressable,
  Text,
  type GestureResponderEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"
import Animated, { useAnimatedStyle } from "react-native-reanimated"

import { useTrilogyContext } from "@/hooks/useTrilogyContext"

import { useAccordionItem } from "../accordionContext"
import { useAccordionProgress } from "../useAccordionProgress.native"
import { styles, themedStyles } from "./accordionHeader.styles.native"
import type { AccordionHeaderProps } from "./accordionHeader.types"

export type AccordionHeaderNativeRef = ComponentRef<typeof Pressable>

/**
 * AccordionHeader Component
 * @param children {ReactNode} Header content
 * @param accessibilityLabel {string} Accessible toggle name
 * @param testId {string} Test identifier
 * @param id {string} Toggle identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const AccordionHeader: ForwardRefExoticComponent<
  PropsWithChildren<AccordionHeaderProps> &
    RefAttributes<AccordionHeaderNativeRef>
> = forwardRef<
  AccordionHeaderNativeRef,
  PropsWithChildren<AccordionHeaderProps>
>(({ children, id, testId, style, accessibilityLabel }, ref) => {
  const state = useAccordionItem()
  const { mode, theme } = useTrilogyContext()
  const { icons, iconSizes } = getConsumerTheme(theme)
  const ExpandIcon = icons.expandIconAccordion
  const progress = useAccordionProgress(state.open)
  const iconRotation = useAnimatedStyle(() => ({
    transform: [{ rotate: `${progress.get() * 180}deg` }],
  }))

  const { toggle } = state

  const iconColor = useMemo(
    () =>
      getConsumerTheme(theme).colors[mode][
        state.disabled ? "colorDisabled" : "colorPrimary"
      ],
    [theme, mode, state.disabled]
  )
  const handlePress = useCallback(
    (event: GestureResponderEvent) => toggle(event as unknown as ClickEvent),
    [toggle]
  )
  const content = useMemo(
    () =>
      Children.map(children, (child) =>
        typeof child === "string" || typeof child === "number" ? (
          <Text
            style={[
              styles.headerText,
              themedStyles[theme][mode].headerText,
              state.disabled && themedStyles[theme][mode].headerDisabledText,
            ]}
          >
            {child}
          </Text>
        ) : (
          child
        )
      ),
    [children, mode, state.disabled, theme]
  )

  return (
    <Pressable
      ref={ref}
      nativeID={id ?? state.headerId}
      testID={testId}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ expanded: state.open, disabled: state.disabled }}
      disabled={state.disabled}
      onPress={handlePress}
      style={[
        themedStyles[theme][mode].headerView,
        styles.headerView,
        style as StyleProp<ViewStyle>,
      ]}
    >
      {content}
      <Animated.View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={[styles.iconView, iconRotation]}
      >
        <ExpandIcon
          size={iconSizes.iconSizeSm}
          strokeWidth={2}
          color={iconColor}
        />
      </Animated.View>
    </Pressable>
  )
})
AccordionHeader.displayName = "AccordionHeader"
