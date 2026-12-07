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

import { CardOrientation } from "../card.types"
import { useCardBackground } from "../cardBackground.native"
import { useCardOrientation } from "../cardOrientation.native"
import { themedStyles } from "./cardContent.styles.native"
import type { CardContentProps } from "./cardContent.types"

export type CardContentNativeRef = ComponentRef<typeof View>
const styles = StyleSheet.create({ horizontalView: { flex: 1, minWidth: 0 } })
/** CardContent Component.
 * @param children {ReactNode} Card content
 * @param background {BackgroundColors} Optional semantic background
 * @param padding {CardContentPadding} Padding token (`xxxl` to `none`); omitted keeps `md`
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const CardContent: ForwardRefExoticComponent<
  PropsWithChildren<CardContentProps> & RefAttributes<CardContentNativeRef>
> = forwardRef<CardContentNativeRef, PropsWithChildren<CardContentProps>>(
  ({ children, background, padding, id, testId, style }, ref) => {
    const { mode } = useTrilogyContext()
    const color = useCardBackground(background)
    const orientation = useCardOrientation()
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
          padding &&
            themedStyles.default[mode][
              `padding${padding.charAt(0).toUpperCase()}${padding.slice(1)}` as keyof (typeof themedStyles.default)[typeof mode]
            ],
          orientation === CardOrientation.horizontal && styles.horizontalView,
          backgroundStyle,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {content}
      </View>
    )
  }
)
CardContent.displayName = "CardContent"
