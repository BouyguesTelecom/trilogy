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

import { useTrilogyContext } from "@/hooks/useTrilogyContext"

import { themedStyles } from "./label.styles.native"
import { LabelSize, type LabelProps } from "./label.types"

export type LabelNativeRef = ComponentRef<typeof NativeText>
type Props = PropsWithChildren<LabelProps>

/**
 * Label names a form control. It is bold and in the primary text color; only its size changes.
 * @param children {ReactNode} Text of the label
 * @param size {LabelSize | `${LabelSize}`} Optional font-size override: `xs`, `sm`, `base`, `md`, `lg`, `xl`, `xxl`, `xxxl`, or `xxxxl`; defaults to base typography when omitted
 * @param accessibilityLabel {string} Accessible label announced by assistive technology
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Label: ForwardRefExoticComponent<
  Props & RefAttributes<LabelNativeRef>
> = forwardRef<LabelNativeRef, Props>(
  (
    { children, size = LabelSize.base, accessibilityLabel, id, testId, style },
    ref
  ) => {
    const { mode, theme } = useTrilogyContext()
    const safeSize = Object.values(LabelSize).includes(size as LabelSize)
      ? size
      : LabelSize.base
    return (
      <NativeText
        ref={ref}
        nativeID={id}
        testID={testId}
        accessibilityRole="text"
        accessibilityLabel={accessibilityLabel}
        style={[
          themedStyles[theme][mode].text,
          themedStyles[theme][mode][
            `size${safeSize.charAt(0).toUpperCase()}${safeSize.slice(1)}` as keyof (typeof themedStyles.default)[typeof mode]
          ],
          style as StyleProp<TextStyle>,
        ]}
      >
        {children}
      </NativeText>
    )
  }
)
Label.displayName = "Label"
