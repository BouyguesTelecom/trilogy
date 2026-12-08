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

import { useTrilogyContext } from "@/hooks/useTrilogyContext"

import { useCardBackground } from "../cardBackground.native"
import { themedStyles } from "./cardFooter.styles.native"
import type { CardFooterProps } from "./cardFooter.types"

export type CardFooterNativeRef = ComponentRef<typeof View>
/** CardFooter Component.
 * @param children {ReactNode} Footer content
 * @param background {BackgroundColors} Optional semantic background; the top border takes the same color
 * @param padding {CardFooterPadding} Padding token (`xxxl` to `none`); omitted keeps `md`
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const CardFooter: ForwardRefExoticComponent<
  PropsWithChildren<CardFooterProps> & RefAttributes<CardFooterNativeRef>
> = forwardRef<CardFooterNativeRef, PropsWithChildren<CardFooterProps>>(
  ({ children, background, padding, id, testId, style }, ref) => {
    const { mode, theme } = useTrilogyContext()
    const color = useCardBackground(background)
    const backgroundStyle = useMemo(
      () =>
        color ? { backgroundColor: color, borderTopColor: color } : undefined,
      [color]
    )
    const content = useMemo(
      () =>
        Children.map(children, (child) =>
          typeof child === "string" || typeof child === "number" ? (
            <Text style={themedStyles[theme][mode].baseText}>{child}</Text>
          ) : (
            child
          )
        ),
      [children, mode, theme]
    )
    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        style={[
          themedStyles[theme][mode].baseView,
          padding &&
            themedStyles[theme][mode][
              `padding${padding.charAt(0).toUpperCase()}${padding.slice(1)}` as keyof (typeof themedStyles.default)[typeof mode]
            ],
          backgroundStyle,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {content}
      </View>
    )
  }
)
CardFooter.displayName = "CardFooter"
