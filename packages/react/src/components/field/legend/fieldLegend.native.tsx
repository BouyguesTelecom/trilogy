import {
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { Text, type StyleProp, type TextStyle } from "react-native"

import { useFieldLegendStyles } from "./fieldLegend.styles.native"
import type { FieldLegendProps } from "./fieldLegend.types"

export type FieldLegendNativeRef = ComponentRef<typeof Text>
type Props = PropsWithChildren<FieldLegendProps>

/**
 * FieldLegend names a `FieldSet`. It is bold, like a label, and it is the first child of the set.
 * @param children {ReactNode} Text of the legend
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const FieldLegend: ForwardRefExoticComponent<
  Props & RefAttributes<FieldLegendNativeRef>
> = forwardRef<FieldLegendNativeRef, Props>(
  ({ id, testId, style, children }, ref) => {
    const styles = useFieldLegendStyles()
    const rootStyle = useMemo(
      () => [styles.root.view, style as StyleProp<TextStyle>],
      [styles, style]
    )

    return (
      <Text ref={ref} nativeID={id} testID={testId} style={rootStyle}>
        {children}
      </Text>
    )
  }
)
FieldLegend.displayName = "FieldLegend"
