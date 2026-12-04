import {
  forwardRef,
  useMemo,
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

import { useLabelStyles } from "./label.styles.native"
import { LabelSize, type LabelProps } from "./label.types"

export type LabelNativeRef = ComponentRef<typeof NativeText>
type Props = PropsWithChildren<LabelProps>

/**
 * Label names a form control. It is bold and in the primary text color; only its size changes.
 * @param children {ReactNode} Text of the label
 * @param size {LabelSize | `${LabelSize}`} Font size: `xs`, `sm`, `base`, `md`, `lg`, `xl`, `xxl`, `xxxl`, or `xxxxl`; defaults to `base`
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
    const styles = useLabelStyles()
    const safeSize = styles.sizes[size] ? size : LabelSize.base
    const textStyle = useMemo(
      () => [
        styles.text.view,
        styles.sizes[safeSize],
        style as StyleProp<TextStyle>,
      ],
      [styles, safeSize, style]
    )

    return (
      <NativeText
        ref={ref}
        nativeID={id}
        testID={testId}
        accessibilityRole="text"
        accessibilityLabel={accessibilityLabel}
        style={textStyle}
      >
        {children}
      </NativeText>
    )
  }
)
Label.displayName = "Label"
