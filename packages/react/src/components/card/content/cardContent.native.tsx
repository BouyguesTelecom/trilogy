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

import { CardOrientation } from "../card.types"
import { useCardBackground } from "../cardBackground.native"
import { useCardOrientation } from "../cardOrientation.native"
import { useCardContentStyles } from "./cardContent.styles.native"
import type { CardContentProps } from "./cardContent.types"

export type CardContentNativeRef = ComponentRef<typeof View>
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
    const styles = useCardContentStyles()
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
            <Text style={styles.base.text}>{child}</Text>
          ) : (
            child
          )
        ),
      [children, styles.base.text]
    )
    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        style={[
          styles.base.view,
          padding && styles.padding[padding],
          orientation === CardOrientation.horizontal && styles.horizontal.view,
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
