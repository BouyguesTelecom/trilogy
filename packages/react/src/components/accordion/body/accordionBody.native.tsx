import {
  Children,
  forwardRef,
  useCallback,
  useMemo,
  useState,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import {
  Text,
  View,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"
import Animated, { useAnimatedStyle } from "react-native-reanimated"

import { useTrilogyContext } from "@/hooks/useTrilogyContext"

import { useAccordionItem } from "../accordionContext"
import { useAccordionProgress } from "../useAccordionProgress.native"
import { styles, themedStyles } from "./accordionBody.styles.native"
import type { AccordionBodyProps } from "./accordionBody.types"

export type AccordionBodyNativeRef = ComponentRef<typeof View>

/**
 * AccordionBody Component
 * @param children {ReactNode} Expandable content
 * @param testId {string} Test identifier
 * @param id {string} Element identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const AccordionBody: ForwardRefExoticComponent<
  PropsWithChildren<AccordionBodyProps> & RefAttributes<AccordionBodyNativeRef>
> = forwardRef<AccordionBodyNativeRef, PropsWithChildren<AccordionBodyProps>>(
  ({ children, id, testId, style }, ref) => {
    const state = useAccordionItem()
    const { mode, theme } = useTrilogyContext()
    const progress = useAccordionProgress(state.open)
    const [contentHeight, setContentHeight] = useState(0)

    const collapseStyle = useAnimatedStyle(() => ({
      height: progress.get() * contentHeight,
      opacity: progress.get(),
    }))
    const handleLayout = useCallback(
      ({ nativeEvent: { layout } }: LayoutChangeEvent) => {
        const height = Math.ceil(layout.height)
        setContentHeight((current) => (current === height ? current : height))
      },
      []
    )
    const content = useMemo(
      () =>
        Children.map(children, (child) =>
          typeof child === "string" || typeof child === "number" ? (
            <Text style={themedStyles[theme][mode].bodyText}>{child}</Text>
          ) : (
            child
          )
        ),
      [children, mode, theme]
    )
    return (
      <Animated.View style={[styles.bodyCollapse, collapseStyle]}>
        <View
          ref={ref}
          nativeID={id ?? state.bodyId}
          testID={testId}
          onLayout={handleLayout}
          accessibilityElementsHidden={!state.open}
          importantForAccessibility={
            state.open ? "auto" : "no-hide-descendants"
          }
          style={[
            themedStyles[theme][mode].bodyView,
            styles.bodyView,
            style as StyleProp<ViewStyle>,
          ]}
        >
          {content}
        </View>
      </Animated.View>
    )
  }
)
AccordionBody.displayName = "AccordionBody"
