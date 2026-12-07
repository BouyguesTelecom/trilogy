import {
  Children,
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { useAccordionItem } from "../accordionContext"
import { themedStyles } from "./accordionBody.styles.native"
import type { AccordionBodyProps } from "./accordionBody.types"

export type AccordionBodyNativeRef = ComponentRef<typeof View>

const styles = StyleSheet.create({
  bodyView: { flexDirection: "column" },
  bodyHidden: { display: "none" },
})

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
    const { mode } = useTrilogyContext()
    const content = useMemo(
      () =>
        Children.map(children, (child) =>
          typeof child === "string" || typeof child === "number" ? (
            <Text style={themedStyles.default[mode].bodyText}>{child}</Text>
          ) : (
            child
          )
        ),
      [children, mode]
    )
    return (
      <View
        ref={ref}
        nativeID={id ?? state.bodyId}
        testID={testId}
        accessibilityElementsHidden={!state.open}
        importantForAccessibility={state.open ? "auto" : "no-hide-descendants"}
        style={[
          themedStyles.default[mode].bodyView,
          styles.bodyView,
          !state.open && styles.bodyHidden,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {content}
      </View>
    )
  }
)
AccordionBody.displayName = "AccordionBody"
