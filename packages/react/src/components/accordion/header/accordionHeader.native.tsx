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
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type GestureResponderEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { useAccordionItem } from "../accordionContext"
import { themedStyles } from "./accordionHeader.styles.native"
import type { AccordionHeaderProps } from "./accordionHeader.types"

export type AccordionHeaderNativeRef = ComponentRef<typeof Pressable>

const styles = StyleSheet.create({
  headerText: { flexShrink: 1 },
  headerView: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  iconView: { marginLeft: "auto", flexShrink: 0 },
  iconOpen: { transform: [{ rotate: "180deg" }] },
})

/**
 * AccordionHeader Component
 * @param children {ReactNode} Header content
 * @param expandIcon {ReactNode} Optional decorative icon rotated when open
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
>(({ children, expandIcon, id, testId, style, accessibilityLabel }, ref) => {
  const state = useAccordionItem()
  const { mode } = useTrilogyContext()
  const { toggle } = state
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
              themedStyles.default[mode].headerText,
              state.disabled && themedStyles.default[mode].headerDisabledText,
            ]}
          >
            {child}
          </Text>
        ) : (
          child
        )
      ),
    [children, mode, state.disabled]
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
        themedStyles.default[mode].headerView,
        styles.headerView,
        style as StyleProp<ViewStyle>,
      ]}
    >
      {content}
      {expandIcon != null && (
        <View
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          style={[styles.iconView, state.open && styles.iconOpen]}
        >
          {expandIcon}
        </View>
      )}
    </Pressable>
  )
})
AccordionHeader.displayName = "AccordionHeader"
