import {
  Children,
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { Text, View, type StyleProp, type ViewStyle } from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { useCardBackground } from "../cardBackground.native"
import { themedStyles } from "./cardHeader.styles.native"
import type { CardHeaderProps } from "./cardHeader.types"

export type CardHeaderNativeRef = ComponentRef<typeof View>
/** CardHeader Component.
 * @param children {ReactNode} Header content
 * @param background {BackgroundColors} Optional semantic background
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const CardHeader: ForwardRefExoticComponent<
  PropsWithChildren<CardHeaderProps> & RefAttributes<CardHeaderNativeRef>
> = forwardRef<CardHeaderNativeRef, PropsWithChildren<CardHeaderProps>>(
  ({ children, background, id, testId, style }, ref) => {
    const { mode } = useTrilogyContext()
    const color = useCardBackground(background)
    const backgroundStyle = useMemo(
      () => (color ? { backgroundColor: color } : undefined),
      [color]
    )
    const content = useMemo(
      () =>
        Children.map(children, (child) =>
          typeof child === "string" || typeof child === "number" ? (
            <Text style={themedStyles.default[mode].baseText}>{child}</Text>
          ) : (
            child
          )
        ),
      [children, mode]
    )
    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        style={[
          themedStyles.default[mode].baseView,
          backgroundStyle,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {content}
      </View>
    )
  }
)
CardHeader.displayName = "CardHeader"
