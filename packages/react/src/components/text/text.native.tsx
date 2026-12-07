import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import {
  Text as NativeText,
  type StyleProp,
  type TextStyle,
} from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { themedStyles } from "./text.styles.native"
import {
  TextColor,
  TextFontWeight,
  TextSize,
  type TextProps,
} from "./text.types"

export type TextNativeRef = ComponentRef<typeof NativeText>

/**
 * Text Component
 * @param children {ReactNode} Text content
 * @param size {TextSize | `${TextSize}`} Font size: `xs`, `sm`, `base`, `md`, `lg`, `xl`, `xxl`, `xxxl`, or `xxxxl`; defaults to `base`
 * @param color {TextColor | `${TextColor}`} Text color; defaults to `primary`
 * @param fontWeight {TextFontWeight | `${TextFontWeight}`} Font weight: `regular`, `medium`, `semibold`, or `bold`; defaults to `regular`
 * @param accessibilityLabel {string} Accessible label announced by assistive technology
 * @param role {TextRole | `${TextRole}`} Announces the text when it appears: `alert` (urgent) or `status` (polite); unset by default
 * @param id {string} Custom native text identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param markup {TextMarkup | `${TextMarkup}`} HTML element: `h1`–`h6`, `p`, `span`, or `div`; defaults to `p`
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Text: ForwardRefExoticComponent<
  PropsWithChildren<TextProps> & RefAttributes<TextNativeRef>
> = forwardRef<TextNativeRef, PropsWithChildren<TextProps>>(
  (
    {
      children,
      size = TextSize.base,
      color,
      fontWeight,
      accessibilityLabel,
      id,
      testId,
      style,
      role,
    },
    ref
  ) => {
    const { mode } = useTrilogyContext()
    const safeSize = themedStyles.default[mode][`size_${size}`]
      ? size
      : TextSize.base

    return (
      <NativeText
        ref={ref}
        id={id}
        testID={testId}
        nativeID={testId}
        role={role}
        accessibilityRole={role ? undefined : "text"}
        accessibilityLabel={accessibilityLabel}
        style={[
          themedStyles.default[mode][`size_${safeSize}`],
          themedStyles.default[mode][`color_${TextColor.primary}`],
          themedStyles.default[mode][`weight_${TextFontWeight.regular}`],
          color && themedStyles.default[mode][`color_${color}`],
          fontWeight && themedStyles.default[mode][`weight_${fontWeight}`],
          style as StyleProp<TextStyle>,
        ]}
      >
        {children}
      </NativeText>
    )
  }
)

Text.displayName = "Text"
