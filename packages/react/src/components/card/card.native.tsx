import {
  forwardRef,
  useCallback,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import type { ClickEvent } from "@/interfaces/clickEvent/clickEvent"
import {
  Linking,
  Pressable,
  StyleSheet,
  View,
  type GestureResponderEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { themedStyles } from "./card.styles.native"
import { CardOrientation, type CardProps } from "./card.types"
import { CardOrientationProvider } from "./cardOrientation.native"

export type CardNativeRef = ComponentRef<typeof View>
/** Card Component.
 * @param children {ReactNode} Card sections: CardHeader, CardImage and CardContent
 * @param variant {CardVariant} Surface treatment: `shadow`, `outlined` or `accent-start`; omitted adds none
 * @param orientation {CardOrientation} Layout direction: `vertical` or `horizontal`; defaults to vertical
 * @param borderRadius {CardBorderRadius} Corner radius token (`full`, `lg`, `md`, `sm`, `xs`, `none`); omitted keeps `lg`
 * @param padding {CardPadding} Padding spacing token (`xxxl` to `none`); omitted adds none
 * @param href {string} Link destination
 * @param onClick {(event: ClickEvent) => void} Called with the original activation event
 * @param accessibilityLabel {string} Accessible name for the interactive card
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Card: ForwardRefExoticComponent<
  PropsWithChildren<CardProps> & RefAttributes<CardNativeRef>
> = forwardRef<CardNativeRef, PropsWithChildren<CardProps>>(
  (
    {
      children,
      variant,
      orientation = CardOrientation.vertical,
      borderRadius,
      padding,
      id,
      testId,
      style,
      href,
      onClick,
      accessibilityLabel,
    },
    ref
  ) => {
    const { mode } = useTrilogyContext()
    const handlePress = useCallback(
      (event: GestureResponderEvent) => {
        onClick?.(event as unknown as ClickEvent)
        if (href !== undefined && !event.isDefaultPrevented?.())
          void Linking.openURL(href)
      },
      [onClick, href]
    )
    if (href !== undefined || onClick) {
      return (
        <Pressable
          ref={ref}
          nativeID={id}
          testID={testId}
          accessibilityRole={href !== undefined ? "link" : "button"}
          accessibilityLabel={accessibilityLabel}
          onPress={handlePress}
          style={[
            themedStyles.default[mode].baseView,
            styles.baseView,
            orientation === CardOrientation.vertical
              ? styles.orientationVertical
              : styles.orientationHorizontal,
            variant === "shadow"
              ? styles.variantShadow
              : variant === "outlined"
                ? themedStyles.default[mode].variantOutlined
                : variant === "accent-start"
                  ? themedStyles.default[mode].variantAccentStart
                  : undefined,
            borderRadius &&
              themedStyles.default[mode][
                `borderRadius${borderRadius.charAt(0).toUpperCase()}${borderRadius.slice(1)}` as keyof (typeof themedStyles.default)[typeof mode]
              ],
            padding &&
              themedStyles.default[mode][
                `padding${padding.charAt(0).toUpperCase()}${padding.slice(1)}` as keyof (typeof themedStyles.default)[typeof mode]
              ],
            style as StyleProp<ViewStyle>,
          ]}
        >
          <CardOrientationProvider value={orientation}>
            {children}
          </CardOrientationProvider>
        </Pressable>
      )
    }
    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        style={[
          themedStyles.default[mode].baseView,
          styles.baseView,
          orientation === CardOrientation.vertical
            ? styles.orientationVertical
            : styles.orientationHorizontal,
          variant === "shadow"
            ? styles.variantShadow
            : variant === "outlined"
              ? themedStyles.default[mode].variantOutlined
              : variant === "accent-start"
                ? themedStyles.default[mode].variantAccentStart
                : undefined,
          borderRadius &&
            themedStyles.default[mode][
              `borderRadius${borderRadius.charAt(0).toUpperCase()}${borderRadius.slice(1)}` as keyof (typeof themedStyles.default)[typeof mode]
            ],
          padding &&
            themedStyles.default[mode][
              `padding${padding.charAt(0).toUpperCase()}${padding.slice(1)}` as keyof (typeof themedStyles.default)[typeof mode]
            ],
          style as StyleProp<ViewStyle>,
        ]}
      >
        <CardOrientationProvider value={orientation}>
          {children}
        </CardOrientationProvider>
      </View>
    )
  }
)
Card.displayName = "Card"

const styles = StyleSheet.create({
  baseView: { overflow: "hidden" },
  orientationVertical: { flexDirection: "column" },
  orientationHorizontal: { flexDirection: "row" },
  variantShadow: { boxShadow: "0px 4px 12px rgba(0,0,0,0.14)" },
})
