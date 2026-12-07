import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { Text, type StyleProp, type TextStyle } from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { themedStyles } from "./title.styles.native"
import { TitleColor, TitleSize, type TitleProps } from "./title.types"

export type TitleNativeRef = ComponentRef<typeof Text>

/**
 * Title Component
 * @param children {ReactNode} Heading content
 * @param size {TitleSize | `${TitleSize}`} Font size: `xs`, `sm`, `base`, `md`, `lg`, `xl`, `xxl`, `xxxl`, or `xxxxl`; defaults to `base`
 * @param color {TitleColor | `${TitleColor}`} Text color; defaults to `primary`
 * @param fontWeight {TitleFontWeight | `${TitleFontWeight}`} Font weight; defaults to `medium` for `xxxl`/`xxxxl`, otherwise `semibold`
 * @param accessibilityLabel {string} Accessible label announced by assistive technology
 * @param id {string} Custom native text identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param markup {TitleMarkup | `${TitleMarkup}`} HTML element: `h1`–`h6`, `p`, `span`, or `div`; defaults to `h1`
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Title: ForwardRefExoticComponent<
  PropsWithChildren<TitleProps> & RefAttributes<TitleNativeRef>
> = forwardRef<TitleNativeRef, PropsWithChildren<TitleProps>>(
  (
    {
      children,
      size = TitleSize.base,
      color,
      fontWeight,
      accessibilityLabel,
      id,
      testId,
      style,
    },
    ref
  ) => {
    const { mode } = useTrilogyContext()
    const safeSize = themedStyles.default[mode][`size_${size}`]
      ? size
      : TitleSize.base

    return (
      <Text
        ref={ref}
        id={id}
        testID={testId}
        nativeID={testId}
        accessibilityRole="header"
        accessibilityLabel={accessibilityLabel}
        style={[
          themedStyles.default[mode][`size_${safeSize}`],
          themedStyles.default[mode][`color_${TitleColor.primary}`],
          color && themedStyles.default[mode][`color_${color}`],
          fontWeight && themedStyles.default[mode][`weight_${fontWeight}`],
          style as StyleProp<TextStyle>,
        ]}
      >
        {children}
      </Text>
    )
  }
)

Title.displayName = "Title"
