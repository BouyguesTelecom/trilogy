import {
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { View, type StyleProp, type ViewStyle } from "react-native"

import { useFieldContentStyles } from "./fieldContent.styles.native"
import type { FieldContentProps } from "./fieldContent.types"

export type FieldContentNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<FieldContentProps>

/**
 * FieldContent groups the label, the description and the error of a field in a column, next to the control. In a horizontal `Field` it shrinks to wrap its text next to the control.
 * @param children {ReactNode} A `FieldLabel`, a `FieldDescription`, a `FieldError`
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const FieldContent: ForwardRefExoticComponent<
  Props & RefAttributes<FieldContentNativeRef>
> = forwardRef<FieldContentNativeRef, Props>(
  ({ id, testId, style, children }, ref) => {
    const styles = useFieldContentStyles()
    const rootStyle = useMemo(
      () => [styles.root.view, style as StyleProp<ViewStyle>],
      [styles, style]
    )

    return (
      <View ref={ref} nativeID={id} testID={testId} style={rootStyle}>
        {children}
      </View>
    )
  }
)
FieldContent.displayName = "FieldContent"
